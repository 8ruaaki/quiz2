const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");
const QUESTIONS = require("./questions.js");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  pingInterval: 10000,
  pingTimeout: 20000,
});

// 静的ファイルとして index.html のみ公開（questions.js はサーバー側で秘密保持）
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Render のヘルスチェック用
app.get("/health", (req, res) => {
  res.status(200).json({ ok: true, questions: QUESTIONS.length });
});

const rooms = new Map();
const MAX_PLAYERS = 40;
const ROOM_TTL_MS = 60 * 60 * 1000; // 1時間非アクティブで削除
const GRACE_MS = 400; // 通信遅延許容

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateRoomCode() {
  for (let i = 0; i < 50; i++) {
    const code = String(1000 + Math.floor(Math.random() * 9000));
    if (!rooms.has(code)) return code;
  }
  return String(Date.now()).slice(-5);
}

function sanitizeName(name) {
  const cleaned = String(name || "").trim().slice(0, 12);
  return cleaned || "プレイヤー";
}

function buildQuestionList(category, count) {
  let pool = QUESTIONS;
  if (category === "geo") pool = QUESTIONS.filter((q) => q.cat === "geo");
  if (category === "history") pool = QUESTIONS.filter((q) => q.cat === "history");
  const shuffled = shuffle(pool);
  const limit = count === "all" ? shuffled.length : Math.min(Number(count) || 10, shuffled.length);

  return shuffled.slice(0, limit).map((q) => {
    const indexed = q.choices.map((text, idx) => ({ text, isCorrect: idx === q.ans }));
    const mixed = shuffle(indexed);
    return {
      id: q.id,
      cat: q.cat,
      sub: q.sub,
      q: q.q,
      choices: mixed.map((x) => x.text),
      correctIndex: mixed.findIndex((x) => x.isCorrect),
      exp: q.exp,
    };
  });
}

function getPlayersPublic(room) {
  return Array.from(room.players.values())
    .sort((a, b) => b.score - a.score || b.correctCount - a.correctCount || a.joinedAt - b.joinedAt)
    .map((p, idx) => ({
      id: p.id,
      name: p.name,
      score: p.score,
      streak: p.streak,
      correctCount: p.correctCount,
      connected: p.connected,
      answered: p.currentAnswer !== null,
      rank: idx + 1,
      isHost: p.id === room.hostPlayerId,
    }));
}

function getCounts(room) {
  const activePlayers = Array.from(room.players.values()).filter((p) => p.connected);
  const answeredCount = Array.from(room.players.values()).filter((p) => p.currentAnswer !== null).length;
  return {
    totalPlayers: room.players.size,
    connectedPlayers: activePlayers.length,
    answeredCount,
  };
}

function broadcastLobby(room) {
  room.updatedAt = Date.now();
  io.to(room.code).emit("lobby_update", {
    roomCode: room.code,
    phase: room.phase,
    settings: room.settings,
    players: getPlayersPublic(room),
  });
}

function clearRoundTimer(room) {
  if (room.timer) {
    clearTimeout(room.timer);
    room.timer = null;
  }
}

function startQuestion(room, index) {
  clearRoundTimer(room);
  room.phase = "question";
  room.qIndex = index;
  room.updatedAt = Date.now();

  const q = room.quizList[index];
  const durationMs = room.settings.timeLimit * 1000;
  room.qStartedAt = Date.now();
  room.qEndsAt = room.qStartedAt + durationMs;

  for (const p of room.players.values()) {
    p.currentAnswer = null;
    p.currentElapsed = null;
    p.lastEarned = 0;
    p.lastCorrect = false;
  }

  const payload = {
    index,
    total: room.quizList.length,
    id: q.id,
    cat: q.cat,
    sub: q.sub,
    q: q.q,
    choices: q.choices,
    timeLimit: room.settings.timeLimit,
    startedAt: room.qStartedAt,
    endsAt: room.qEndsAt,
    serverNow: Date.now(),
    showQuestionOnPlayers: room.settings.showQuestionOnPlayers,
    counts: getCounts(room),
  };

  io.to(room.code).emit("question_start", payload);

  room.timer = setTimeout(() => {
    if (room.phase === "question" && room.qIndex === index) {
      finishQuestion(room);
    }
  }, durationMs + GRACE_MS);
}

function finishQuestion(room) {
  if (room.phase !== "question") return;
  clearRoundTimer(room);
  room.phase = "reveal";
  room.updatedAt = Date.now();

  const q = room.quizList[room.qIndex];
  const durationMs = room.settings.timeLimit * 1000;
  const dist = [0, 0, 0, 0];

  for (const p of room.players.values()) {
    if (p.currentAnswer !== null && p.currentAnswer >= 0 && p.currentAnswer <= 3) {
      dist[p.currentAnswer]++;
    }
    if (p.currentAnswer === q.correctIndex) {
      p.streak += 1;
      p.correctCount += 1;
      const ratio = Math.max(0, Math.min(1, 1 - (p.currentElapsed || 0) / durationMs));
      const speedBonus = Math.round(500 * ratio);
      const streakBonus = p.streak >= 2 ? Math.min(200, (p.streak - 1) * 50) : 0;
      const earned = 500 + speedBonus + streakBonus;
      p.score += earned;
      p.lastEarned = earned;
      p.lastCorrect = true;
    } else {
      p.streak = 0;
      p.lastEarned = 0;
      p.lastCorrect = false;
      p.mistakes.push({
        q: q.q,
        sub: q.sub,
        correctText: q.choices[q.correctIndex],
        yourText: p.currentAnswer !== null ? q.choices[p.currentAnswer] : "時間切れ",
        exp: q.exp,
      });
    }
  }

  const leaderboard = getPlayersPublic(room);
  const baseReveal = {
    index: room.qIndex,
    total: room.quizList.length,
    q: q.q,
    choices: q.choices,
    correctIndex: q.correctIndex,
    exp: q.exp,
    dist,
    leaderboard,
    isLast: room.qIndex + 1 >= room.quizList.length,
  };

  // 個別結果も含めて送信
  for (const socketId of io.sockets.adapter.rooms.get(room.code) || []) {
    const s = io.sockets.sockets.get(socketId);
    if (!s) continue;
    const pid = s.data.playerId;
    const p = pid ? room.players.get(pid) : null;
    s.emit("question_reveal", {
      ...baseReveal,
      you: p
        ? {
            choice: p.currentAnswer,
            correct: p.lastCorrect,
            earned: p.lastEarned,
            score: p.score,
            streak: p.streak,
          }
        : null,
    });
  }
}

function finishGame(room) {
  clearRoundTimer(room);
  room.phase = "finished";
  room.updatedAt = Date.now();
  const leaderboard = getPlayersPublic(room);

  for (const socketId of io.sockets.adapter.rooms.get(room.code) || []) {
    const s = io.sockets.sockets.get(socketId);
    if (!s) continue;
    const pid = s.data.playerId;
    const p = pid ? room.players.get(pid) : null;
    s.emit("game_over", {
      leaderboard,
      total: room.quizList.length,
      mistakes: p ? p.mistakes : [],
    });
  }
}

function resetGameToLobby(room) {
  clearRoundTimer(room);
  room.phase = "lobby";
  room.qIndex = -1;
  room.quizList = [];
  for (const p of room.players.values()) {
    p.score = 0;
    p.streak = 0;
    p.correctCount = 0;
    p.currentAnswer = null;
    p.currentElapsed = null;
    p.lastEarned = 0;
    p.lastCorrect = false;
    p.mistakes = [];
  }
  broadcastLobby(room);
}

io.on("connection", (socket) => {
  // ルーム作成（司会者）
  socket.on("create_room", (data, cb) => {
    try {
      const code = generateRoomCode();
      const playerId = String(data?.playerId || socket.id);
      const hostPlays = Boolean(data?.hostPlays);
      const settings = {
        category: ["all", "geo", "history"].includes(data?.category) ? data.category : "all",
        count: data?.count === "all" ? "all" : Math.max(1, Math.min(130, Number(data?.count) || 10)),
        timeLimit: [10, 15, 20, 30].includes(Number(data?.timeLimit)) ? Number(data.timeLimit) : 20,
        showQuestionOnPlayers: data?.showQuestionOnPlayers !== false,
      };

      const room = {
        code,
        hostPlayerId: playerId,
        hostSocketId: socket.id,
        settings,
        phase: "lobby",
        players: new Map(),
        quizList: [],
        qIndex: -1,
        qStartedAt: 0,
        qEndsAt: 0,
        timer: null,
        updatedAt: Date.now(),
      };

      if (hostPlays) {
        room.players.set(playerId, {
          id: playerId,
          socketId: socket.id,
          name: sanitizeName(data?.name || "ホスト"),
          score: 0,
          streak: 0,
          correctCount: 0,
          currentAnswer: null,
          currentElapsed: null,
          lastEarned: 0,
          lastCorrect: false,
          mistakes: [],
          connected: true,
          joinedAt: Date.now(),
        });
      }

      rooms.set(code, room);
      socket.join(code);
      socket.data.roomCode = code;
      socket.data.playerId = playerId;
      socket.data.isHost = true;

      cb?.({ ok: true, roomCode: code, isHost: true, hostPlays, settings, players: getPlayersPublic(room) });
      broadcastLobby(room);
    } catch (e) {
      cb?.({ ok: false, error: "ルーム作成に失敗しました。" });
    }
  });

  // ルーム参加・再接続（プレイヤー）
  socket.on("join_room", (data, cb) => {
    const code = String(data?.roomCode || "").trim();
    const room = rooms.get(code);
    if (!room) {
      return cb?.({ ok: false, error: "そのルーム番号が見つかりません。" });
    }

    const playerId = String(data?.playerId || socket.id);
    const existing = room.players.get(playerId);
    const isHost = playerId === room.hostPlayerId;

    if (!existing && !isHost && room.players.size >= MAX_PLAYERS) {
      return cb?.({ ok: false, error: "このルームは満員です（最大40人）。" });
    }

    if (existing) {
      existing.socketId = socket.id;
      existing.connected = true;
      if (data?.name) existing.name = sanitizeName(data.name);
    } else if (!isHost) {
      room.players.set(playerId, {
        id: playerId,
        socketId: socket.id,
        name: sanitizeName(data?.name),
        score: 0,
        streak: 0,
        correctCount: 0,
        currentAnswer: null,
        currentElapsed: null,
        lastEarned: 0,
        lastCorrect: false,
        mistakes: [],
        connected: true,
        joinedAt: Date.now(),
      });
    }

    if (isHost) {
      room.hostSocketId = socket.id;
    }

    socket.join(code);
    socket.data.roomCode = code;
    socket.data.playerId = playerId;
    socket.data.isHost = isHost;
    room.updatedAt = Date.now();

    const syncPayload = {
      ok: true,
      roomCode: code,
      isHost,
      hostPlays: room.players.has(room.hostPlayerId),
      phase: room.phase,
      settings: room.settings,
      players: getPlayersPublic(room),
    };

    if (room.phase === "question" && room.quizList[room.qIndex]) {
      const q = room.quizList[room.qIndex];
      const p = room.players.get(playerId);
      syncPayload.currentQuestion = {
        index: room.qIndex,
        total: room.quizList.length,
        id: q.id,
        cat: q.cat,
        sub: q.sub,
        q: q.q,
        choices: q.choices,
        timeLimit: room.settings.timeLimit,
        startedAt: room.qStartedAt,
        endsAt: room.qEndsAt,
        serverNow: Date.now(),
        showQuestionOnPlayers: room.settings.showQuestionOnPlayers,
        alreadyAnswered: p ? p.currentAnswer : null,
        counts: getCounts(room),
      };
    }

    cb?.(syncPayload);
    if (room.phase === "lobby") {
      broadcastLobby(room);
    } else {
      io.to(room.code).emit("answer_count", getCounts(room));
    }
  });

  // 設定変更（ホストのみ）
  socket.on("update_settings", (data, cb) => {
    const room = rooms.get(socket.data.roomCode);
    if (!room || socket.data.playerId !== room.hostPlayerId || room.phase !== "lobby") {
      return cb?.({ ok: false });
    }
    if (["all", "geo", "history"].includes(data?.category)) room.settings.category = data.category;
    if (data?.count === "all") {
      room.settings.count = "all";
    } else if (Number(data?.count)) {
      room.settings.count = Math.max(1, Math.min(130, Number(data.count)));
    }
    if ([10, 15, 20, 30].includes(Number(data?.timeLimit))) {
      room.settings.timeLimit = Number(data.timeLimit);
    }
    if (typeof data?.showQuestionOnPlayers === "boolean") {
      room.settings.showQuestionOnPlayers = data.showQuestionOnPlayers;
    }
    broadcastLobby(room);
    cb?.({ ok: true });
  });

  // クイズ開始（ホストのみ）
  socket.on("start_game", (_, cb) => {
    const room = rooms.get(socket.data.roomCode);
    if (!room || socket.data.playerId !== room.hostPlayerId) return cb?.({ ok: false });
    if (room.players.size === 0) {
      return cb?.({ ok: false, error: "参加者がまだいません（自分も参加する設定か、友達に参加してもらってください）。" });
    }
    for (const p of room.players.values()) {
      p.score = 0;
      p.streak = 0;
      p.correctCount = 0;
      p.mistakes = [];
      p.currentAnswer = null;
    }
    room.quizList = buildQuestionList(room.settings.category, room.settings.count);
    startQuestion(room, 0);
    cb?.({ ok: true });
  });

  // 回答送信（プレイヤー）
  socket.on("submit_answer", (data, cb) => {
    const room = rooms.get(socket.data.roomCode);
    if (!room || room.phase !== "question") return cb?.({ ok: false });
    const p = room.players.get(socket.data.playerId);
    if (!p || p.currentAnswer !== null) return cb?.({ ok: false });

    const choice = Number(data?.choice);
    if (![0, 1, 2, 3].includes(choice)) return cb?.({ ok: false });

    const now = Date.now();
    if (now > room.qEndsAt + GRACE_MS) return cb?.({ ok: false, error: "時間切れです。" });

    p.currentAnswer = choice;
    p.currentElapsed = Math.max(0, Math.min(room.settings.timeLimit * 1000, now - room.qStartedAt));
    room.updatedAt = now;

    const counts = getCounts(room);
    io.to(room.code).emit("answer_count", counts);
    cb?.({ ok: true, choice });

    // 接続中の全参加者が回答したら自動で締切
    const activeUnanswered = Array.from(room.players.values()).filter(
      (pl) => pl.connected && pl.currentAnswer === null
    ).length;
    if (activeUnanswered === 0 && room.players.size > 0) {
      clearRoundTimer(room);
      setTimeout(() => {
        if (room.phase === "question") finishQuestion(room);
      }, 350);
    }
  });

  // 強制締切（ホストのみ）
  socket.on("force_reveal", () => {
    const room = rooms.get(socket.data.roomCode);
    if (!room || socket.data.playerId !== room.hostPlayerId) return;
    if (room.phase === "question") finishQuestion(room);
  });

  // 次の問題 / 結果表示（ホストのみ）
  socket.on("next_question", () => {
    const room = rooms.get(socket.data.roomCode);
    if (!room || socket.data.playerId !== room.hostPlayerId || room.phase !== "reveal") return;
    if (room.qIndex + 1 < room.quizList.length) {
      startQuestion(room, room.qIndex + 1);
    } else {
      finishGame(room);
    }
  });

  // もう1回遊ぶ（同じ設定で新しい問題）
  socket.on("restart_game", () => {
    const room = rooms.get(socket.data.roomCode);
    if (!room || socket.data.playerId !== room.hostPlayerId) return;
    for (const p of room.players.values()) {
      p.score = 0;
      p.streak = 0;
      p.correctCount = 0;
      p.mistakes = [];
      p.currentAnswer = null;
    }
    room.quizList = buildQuestionList(room.settings.category, room.settings.count);
    startQuestion(room, 0);
  });

  // ロビーに戻る
  socket.on("back_to_lobby", () => {
    const room = rooms.get(socket.data.roomCode);
    if (!room || socket.data.playerId !== room.hostPlayerId) return;
    resetGameToLobby(room);
  });

  socket.on("disconnect", () => {
    const code = socket.data.roomCode;
    const pid = socket.data.playerId;
    const room = rooms.get(code);
    if (!room) return;
    const p = room.players.get(pid);
    if (p && p.socketId === socket.id) {
      p.connected = false;
      room.updatedAt = Date.now();
      if (room.phase === "lobby") {
        broadcastLobby(room);
      } else {
        io.to(room.code).emit("answer_count", getCounts(room));
      }
    }
  });
});

// 古いルームの自動掃除
setInterval(() => {
  const now = Date.now();
  for (const [code, room] of rooms.entries()) {
    if (now - room.updatedAt > ROOM_TTL_MS) {
      clearRoundTimer(room);
      rooms.delete(code);
    }
  }
}, 5 * 60 * 1000);

const PORT = process.env.PORT || 3000;
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Quiz Arena Realtime running on port ${PORT}`);
});
