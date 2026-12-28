// 中学校英語 4択クイズ問題データ（全90問）
// 構成：単語(40問：W21〜W60) ／ イディオム(20問：I21〜I40) ／ 文法(30問：G01〜G30)
// ※問題順と選択肢(choices)の並び順はサーバー側(server.js)で毎回自動シャッフルされます。
// ※index.html のジャンル選択は「すべて」を選ぶと全90問からランダムに出題されます。
// ※GitHub にアップロードする際はファイル名を questions.js にリネームして上書きしてください。

const QUESTIONS = [
  {
    "id": "W21",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「environment」の意味はどれ？",
    "choices": [
      "環境",
      "政府",
      "実験",
      "運動"
    ],
    "ans": 0,
    "exp": "environment は「環境」。n が途中に2つ入る重要単語です。"
  },
  {
    "id": "W22",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「experience」の意味はどれ？",
    "choices": [
      "経験",
      "説明",
      "表現",
      "期待"
    ],
    "ans": 0,
    "exp": "experience は名詞で「経験」、動詞で「経験する」。"
  },
  {
    "id": "W23",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「notice」の意味はどれ？",
    "choices": [
      "気づく",
      "断る",
      "守る",
      "選ぶ"
    ],
    "ans": 0,
    "exp": "notice は動詞で「気づく」、名詞で「掲示・通知」。"
  },
  {
    "id": "W24",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「prepare」の意味はどれ？",
    "choices": [
      "準備する",
      "比較する",
      "繰り返す",
      "修理する"
    ],
    "ans": 0,
    "exp": "prepare for 〜 で「〜の準備をする」。"
  },
  {
    "id": "W25",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「succeed」の意味はどれ？",
    "choices": [
      "成功する",
      "失敗する",
      "提案する",
      "応援する"
    ],
    "ans": 0,
    "exp": "名詞は success（成功）、形容詞は successful（成功した）。"
  },
  {
    "id": "W26",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「invent」の意味はどれ？",
    "choices": [
      "発明する",
      "招待する",
      "輸入する",
      "調べる"
    ],
    "ans": 0,
    "exp": "invent は「新しいものを発明する」。discover（発見する）と使い分けます。"
  },
  {
    "id": "W27",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「discover」の意味はどれ？",
    "choices": [
      "発見する",
      "隠す",
      "配送する",
      "説明する"
    ],
    "ans": 0,
    "exp": "discover は「すでにあったものを発見する」。"
  },
  {
    "id": "W28",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「disappear」の意味はどれ？",
    "choices": [
      "消える",
      "現れる",
      "届く",
      "続く"
    ],
    "ans": 0,
    "exp": "dis-（否定）＋appear（現れる）＝「消える・姿を消す」。"
  },
  {
    "id": "W29",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「crowded」の意味はどれ？",
    "choices": [
      "混雑した",
      "静かな",
      "広い",
      "真っ暗な"
    ],
    "ans": 0,
    "exp": "be crowded with 〜 で「〜で混雑している」。"
  },
  {
    "id": "W30",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「polite」の意味はどれ？",
    "choices": [
      "礼儀正しい",
      "無愛想な",
      "勇敢な",
      "恥ずかしい"
    ],
    "ans": 0,
    "exp": "反対語は impolite / rude（無礼な）。"
  },
  {
    "id": "W31",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「reduce」の意味はどれ？",
    "choices": [
      "減らす",
      "増やす",
      "再利用する",
      "生産する"
    ],
    "ans": 0,
    "exp": "3R（Reduce・Reuse・Recycle）のひとつ、reduce は「減らす」。"
  },
  {
    "id": "W32",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「population」の意味はどれ？",
    "choices": [
      "人口",
      "汚染",
      "人気",
      "可能性"
    ],
    "ans": 0,
    "exp": "pollution（汚染）とつづりが近いので注意しましょう。"
  },
  {
    "id": "W33",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「pollution」の意味はどれ？",
    "choices": [
      "汚染",
      "人口",
      "解決策",
      "教育"
    ],
    "ans": 0,
    "exp": "air pollution で「大気汚染」。"
  },
  {
    "id": "W34",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「receive」の意味はどれ？",
    "choices": [
      "受け取る",
      "送る",
      "信じる",
      "選ぶ"
    ],
    "ans": 0,
    "exp": "ei の順につづる頻出チェック語（believe は ie）。"
  },
  {
    "id": "W35",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「convenient」の意味はどれ？",
    "choices": [
      "便利な",
      "退屈な",
      "安全な",
      "特別な"
    ],
    "ans": 0,
    "exp": "原則としてモノや場所を主語にする「便利な」です。"
  },
  {
    "id": "W36",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「protect」の意味はどれ？",
    "choices": [
      "保護する",
      "攻撃する",
      "破壊する",
      "予測する"
    ],
    "ans": 0,
    "exp": "protect A from B で「BからAを守る・保護する」。"
  },
  {
    "id": "W37",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「introduce」の意味はどれ？",
    "choices": [
      "紹介する",
      "招待する",
      "増やす",
      "調べる"
    ],
    "ans": 0,
    "exp": "introduce myself で「自己紹介する」。"
  },
  {
    "id": "W38",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "英単語「foreign」の意味はどれ？",
    "choices": [
      "外国の",
      "地元の",
      "昔の",
      "有名な"
    ],
    "ans": 0,
    "exp": "foreign country（外国）。g は発音しません。"
  },
  {
    "id": "W39",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "「（無料で）借りる」を表す英単語はどれ？",
    "choices": [
      "borrow",
      "lend",
      "keep",
      "pay"
    ],
    "ans": 0,
    "exp": "borrow は「借りる」、反対の「貸す」は lend です。"
  },
  {
    "id": "W40",
    "cat": "eng",
    "sub": "単語・★2標準",
    "q": "「（自分のものを）貸す」を表す英単語はどれ？",
    "choices": [
      "lend",
      "borrow",
      "buy",
      "spend"
    ],
    "ans": 0,
    "exp": "lend A B（AにBを貸す）。borrow と逆なので要注意。"
  },
  {
    "id": "W41",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「encourage」の意味はどれ？",
    "choices": [
      "励ます",
      "叱る",
      "あきらめる",
      "避ける"
    ],
    "ans": 0,
    "exp": "encourage A to do で「Aに〜するよう励ます・促す」。"
  },
  {
    "id": "W42",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「provide」の意味はどれ？",
    "choices": [
      "提供する",
      "防ぐ",
      "約束する",
      "改善する"
    ],
    "ans": 0,
    "exp": "provide A with B で「AにBを提供する」。"
  },
  {
    "id": "W43",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「improve」の意味はどれ？",
    "choices": [
      "改善する・上達する",
      "悪化させる",
      "比較する",
      "説明する"
    ],
    "ans": 0,
    "exp": "improve my English（英語を上達させる）のように使います。"
  },
  {
    "id": "W44",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「prevent」の意味はどれ？",
    "choices": [
      "防ぐ",
      "ふりをする",
      "選ぶ",
      "好む"
    ],
    "ans": 0,
    "exp": "prevent A from 〜ing で「Aが〜するのを防ぐ」。"
  },
  {
    "id": "W45",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「increase」の意味はどれ？",
    "choices": [
      "増える・増やす",
      "減る・減らす",
      "移る",
      "続く"
    ],
    "ans": 0,
    "exp": "反対語は decrease（減る・減らす）です。"
  },
  {
    "id": "W46",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「compare」の意味はどれ？",
    "choices": [
      "比較する",
      "完了する",
      "不満を言う",
      "競争する"
    ],
    "ans": 0,
    "exp": "compare A with B で「AとBを比べる」。"
  },
  {
    "id": "W47",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「suggest」の意味はどれ？",
    "choices": [
      "提案する",
      "支援する",
      "驚く",
      "苦しむ"
    ],
    "ans": 0,
    "exp": "suggest 〜ing や suggest that 〜 で「〜することを提案する」。"
  },
  {
    "id": "W48",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「accept」の意味はどれ？",
    "choices": [
      "受け入れる",
      "〜を除いて",
      "期待する",
      "断る"
    ],
    "ans": 0,
    "exp": "except（〜を除いて）とつづりも発音も似ているので注意。"
  },
  {
    "id": "W49",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「avoid」の意味はどれ？",
    "choices": [
      "避ける",
      "認める",
      "忠告する",
      "選ぶ"
    ],
    "ans": 0,
    "exp": "avoid 〜ing で「〜するのを避ける」。後ろは動名詞を取ります。"
  },
  {
    "id": "W50",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「realize」の意味はどれ？",
    "choices": [
      "気づく・実現する",
      "繰り返す",
      "修理する",
      "断る"
    ],
    "ans": 0,
    "exp": "「（事実に）気づく」と「（夢などを）実現する」の2つの意味が重要です。"
  },
  {
    "id": "W51",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「opportunity」の意味はどれ？",
    "choices": [
      "機会",
      "反対",
      "意見",
      "注文"
    ],
    "ans": 0,
    "exp": "chance より少しかしこまった「機会・チャンス」です。"
  },
  {
    "id": "W52",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「purpose」の意味はどれ？",
    "choices": [
      "目的",
      "進歩",
      "約束",
      "結果"
    ],
    "ans": 0,
    "exp": "on purpose で「わざと」、the purpose of 〜 で「〜の目的」。"
  },
  {
    "id": "W53",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「advantage」の意味はどれ？",
    "choices": [
      "利点",
      "欠点",
      "冒険",
      "忠告"
    ],
    "ans": 0,
    "exp": "反対語は disadvantage（欠点）。"
  },
  {
    "id": "W54",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「ordinary」の意味はどれ？",
    "choices": [
      "普通の・日常の",
      "特別な",
      "奇妙な",
      "古代の"
    ],
    "ans": 0,
    "exp": "ordinary people で「普通の人々」。反対は special / extraordinary。"
  },
  {
    "id": "W55",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「patient」の形容詞としての意味はどれ？",
    "choices": [
      "我慢強い",
      "せっかちな",
      "礼儀正しい",
      "親切な"
    ],
    "ans": 0,
    "exp": "形容詞は「我慢強い」、名詞は「患者」という重要多義語です。"
  },
  {
    "id": "W56",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "英単語「whether」の意味はどれ？",
    "choices": [
      "〜かどうか",
      "いつ",
      "どこで",
      "天気"
    ],
    "ans": 0,
    "exp": "whether A or B で「AかBかどうか」。weather（天気）との違いに注意。"
  },
  {
    "id": "W57",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "「砂漠」を表す英単語はどれ？",
    "choices": [
      "desert",
      "dessert",
      "forest",
      "valley"
    ],
    "ans": 0,
    "exp": "s が1つの desert は「砂漠」、s が2つの dessert は「デザート」。"
  },
  {
    "id": "W58",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "「日記」を表す英単語はどれ？",
    "choices": [
      "diary",
      "dairy",
      "daily",
      "delay"
    ],
    "ans": 0,
    "exp": "diary（日記）／dairy（乳製品の）／daily（毎日の）。超頻出のひっかけです。"
  },
  {
    "id": "W59",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "「とても／かなり」を表す英単語はどれ？",
    "choices": [
      "quite",
      "quiet",
      "quit",
      "quick"
    ],
    "ans": 0,
    "exp": "quite（かなり）／quiet（静かな）／quit（やめる）。"
  },
  {
    "id": "W60",
    "cat": "eng",
    "sub": "単語・★3応用",
    "q": "「忠告・アドバイス」を表す名詞はどれ？",
    "choices": [
      "advice",
      "advise",
      "advance",
      "advertise"
    ],
    "ans": 0,
    "exp": "名詞は c の advice（不可算名詞）、動詞は s の advise です。"
  },
  {
    "id": "I21",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "空欄に入る語はどれ？「This desk is made ( ) wood.」",
    "choices": [
      "of",
      "from",
      "by",
      "in"
    ],
    "ans": 0,
    "exp": "見て材料がわかる（物理的変化）ときは be made of、見た目が変わる原料なら be made from。"
  },
  {
    "id": "I22",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "空欄に入る語はどれ？「Wine is made ( ) grapes.」",
    "choices": [
      "from",
      "of",
      "at",
      "with"
    ],
    "ans": 0,
    "exp": "ぶどうから性質が変わってワインになる（化学変化）ので be made from を使います。"
  },
  {
    "id": "I23",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "空欄に入る語はどれ？「The glass is filled ( ) water.」",
    "choices": [
      "with",
      "of",
      "by",
      "for"
    ],
    "ans": 0,
    "exp": "be filled with 〜 ＝ be full of 〜（〜でいっぱいである）。前置詞の違いが超頻出！"
  },
  {
    "id": "I24",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「take care of 〜」の意味はどれ？",
    "choices": [
      "〜の世話をする",
      "〜を探す",
      "〜に気づく",
      "〜を手放す"
    ],
    "ans": 0,
    "exp": "look after 〜 と同じ「〜の世話をする」。Take care! 単独なら「気をつけてね」の意味です。"
  },
  {
    "id": "I25",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「be proud of 〜」の意味はどれ？",
    "choices": [
      "〜を誇りに思う",
      "〜がこわい",
      "〜に飽きている",
      "〜に満足している"
    ],
    "ans": 0,
    "exp": "I'm proud of you.（あなたのことを誇りに思うよ）。"
  },
  {
    "id": "I26",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「be surprised at 〜」の意味はどれ？",
    "choices": [
      "〜に驚く",
      "〜に怒る",
      "〜に遅れる",
      "〜に賛成する"
    ],
    "ans": 0,
    "exp": "「〜に驚く」は be surprised at 〜（後ろが動詞なら to do）。"
  },
  {
    "id": "I27",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「be covered with 〜」の意味はどれ？",
    "choices": [
      "〜でおおわれている",
      "〜でできている",
      "〜に囲まれている",
      "〜に似ている"
    ],
    "ans": 0,
    "exp": "The mountain is covered with snow.（山は雪でおおわれている）。"
  },
  {
    "id": "I28",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「be known for 〜」の意味はどれ？",
    "choices": [
      "〜で知られている",
      "〜に知られている",
      "〜と似ている",
      "〜として働いている"
    ],
    "ans": 0,
    "exp": "be known for（理由・特徴で有名）／be known to（人々に知られている）。"
  },
  {
    "id": "I29",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「get along with 〜」の意味はどれ？",
    "choices": [
      "〜と仲良くやる",
      "〜に追いつく",
      "〜と別れる",
      "〜に賛成する"
    ],
    "ans": 0,
    "exp": "I get along well with my classmates. のように使います。"
  },
  {
    "id": "I30",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「run out of 〜」の意味はどれ？",
    "choices": [
      "〜を使い果たす・切らす",
      "〜から走り出す",
      "〜を追い抜く",
      "〜に出会う"
    ],
    "ans": 0,
    "exp": "We ran out of milk.（牛乳を切らしてしまった）。"
  },
  {
    "id": "I31",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「pick up」の意味はどれ？",
    "choices": [
      "拾う・車で迎えに行く",
      "あきらめる",
      "延期する",
      "並べる"
    ],
    "ans": 0,
    "exp": "床の物を「拾う」のほか、「（人を）車で迎えに行く」もよく出ます。"
  },
  {
    "id": "I32",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「used to 〜」の意味はどれ？",
    "choices": [
      "以前は〜したものだ",
      "いつも〜する",
      "〜するつもりだ",
      "〜してはいけない"
    ],
    "ans": 0,
    "exp": "used to＋動詞の原形で過去の習慣や状態（今は違う）を表します。"
  },
  {
    "id": "I33",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「as soon as 〜」の意味はどれ？",
    "choices": [
      "〜するとすぐに",
      "〜と同じくらい速く",
      "できるだけ",
      "〜する限り"
    ],
    "ans": 0,
    "exp": "as soon as S＋V で「SがVするとすぐに」。as soon as possible は「できるだけ早く」。"
  },
  {
    "id": "I34",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「not only A but also B」の意味はどれ？",
    "choices": [
      "AだけでなくBも",
      "AでもBでもない",
      "AかBのどちらか",
      "BではなくA"
    ],
    "ans": 0,
    "exp": "both A and B より「Bも」を強調する表現です。"
  },
  {
    "id": "I35",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「instead of 〜」の意味はどれ？",
    "choices": [
      "〜の代わりに",
      "〜のおかげで",
      "〜の前に",
      "〜に加えて"
    ],
    "ans": 0,
    "exp": "of の後ろには名詞または動名詞（-ing）を置きます。"
  },
  {
    "id": "I36",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「thanks to 〜」の意味はどれ？",
    "choices": [
      "〜のおかげで",
      "〜の代わりに",
      "〜にもかかわらず",
      "〜について"
    ],
    "ans": 0,
    "exp": "Thanks to your help, I succeeded. のように原因・理由を表します。"
  },
  {
    "id": "I37",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「on time」の意味はどれ？",
    "choices": [
      "時間ぴったりに",
      "間に合って",
      "時折",
      "いつも"
    ],
    "ans": 0,
    "exp": "on time は「定刻通りに・時間ぴったりに」。in time は「（遅れずに）間に合って」。"
  },
  {
    "id": "I38",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「agree with 〜」の意味はどれ？",
    "choices": [
      "（人の意見など）に賛成する",
      "〜に反対する",
      "〜と戦う",
      "〜に頼る"
    ],
    "ans": 0,
    "exp": "I agree with you.（あなたの意見に賛成です）。"
  },
  {
    "id": "I39",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「by the way」の意味はどれ？",
    "choices": [
      "ところで",
      "それゆえに",
      "たとえば",
      "とにかく"
    ],
    "ans": 0,
    "exp": "会話で話題を切り替えるときに文頭で使います。"
  },
  {
    "id": "I40",
    "cat": "eng",
    "sub": "イディオム・★2標準",
    "q": "熟語「at least」の意味はどれ？",
    "choices": [
      "少なくとも",
      "多くとも",
      "最後に",
      "突然"
    ],
    "ans": 0,
    "exp": "反対の「多くとも」は at most。数量表現の定番熟語です。"
  },
  {
    "id": "G01",
    "cat": "eng",
    "sub": "文法・★1基礎",
    "q": "空欄に入る最も適切な語はどれ？「My brother ( ) tennis every Sunday.」",
    "choices": [
      "plays",
      "play",
      "playing",
      "played"
    ],
    "ans": 0,
    "exp": "主語が三人称単数（My brother）で毎週の習慣なので、動詞に -s をつけて plays。"
  },
  {
    "id": "G02",
    "cat": "eng",
    "sub": "文法・★1基礎",
    "q": "空欄に入る最も適切な語はどれ？「Listen! Someone ( ) the piano.」",
    "choices": [
      "is playing",
      "plays",
      "played",
      "will play"
    ],
    "ans": 0,
    "exp": "Listen!（聞いて！）から「今まさに弾いている最中」なので現在進行形（be＋-ing）。"
  },
  {
    "id": "G03",
    "cat": "eng",
    "sub": "文法・★1基礎",
    "q": "空欄に入る最も適切な語はどれ？「I ( ) go to school yesterday because I was sick.」",
    "choices": [
      "didn't",
      "don't",
      "wasn't",
      "haven't"
    ],
    "ans": 0,
    "exp": "yesterday（昨日）があり後ろに動詞の原形 go が続くので didn't。"
  },
  {
    "id": "G04",
    "cat": "eng",
    "sub": "文法・★1基礎",
    "q": "空欄に入る最も適切な語はどれ？「Can Tom ( ) a bike well?」",
    "choices": [
      "ride",
      "rides",
      "riding",
      "rode"
    ],
    "ans": 0,
    "exp": "助動詞 Can の文では、主語が三人称単数でも動詞は必ず原形（ride）にします。"
  },
  {
    "id": "G05",
    "cat": "eng",
    "sub": "文法・★1基礎",
    "q": "空欄に入る最も適切な語はどれ？「We are going to ( ) Kyoto next month.」",
    "choices": [
      "visit",
      "visits",
      "visiting",
      "visited"
    ],
    "ans": 0,
    "exp": "be going to の後ろは必ず動詞の原形（visit）を置きます。"
  },
  {
    "id": "G06",
    "cat": "eng",
    "sub": "文法・★1基礎",
    "q": "空欄に入る最も適切な語はどれ？「My mother ( ) a new camera last week.」",
    "choices": [
      "bought",
      "buy",
      "buys",
      "has bought"
    ],
    "ans": 0,
    "exp": "last week（先週）という明確な過去を表す語があるので、buy の過去形 bought。"
  },
  {
    "id": "G07",
    "cat": "eng",
    "sub": "文法・★1基礎",
    "q": "空欄に入る最も適切な語句はどれ？「( ) books are there on the desk?」",
    "choices": [
      "How many",
      "How much",
      "How long",
      "How old"
    ],
    "ans": 0,
    "exp": "数えられる名詞の複数形（books）の数をたずねるので How many。"
  },
  {
    "id": "G08",
    "cat": "eng",
    "sub": "文法・★1基礎",
    "q": "空欄に入る最も適切な語はどれ？「The movie starts ( ) seven o'clock.」",
    "choices": [
      "at",
      "on",
      "in",
      "for"
    ],
    "ans": 0,
    "exp": "時刻の前には at、曜日や日付には on、月・季節・年には in を使います。"
  },
  {
    "id": "G09",
    "cat": "eng",
    "sub": "文法・★1基礎",
    "q": "空欄に入る最も適切な語はどれ？「We have a soccer game ( ) Saturday.」",
    "choices": [
      "on",
      "at",
      "in",
      "to"
    ],
    "ans": 0,
    "exp": "曜日の前には前置詞 on を置きます。"
  },
  {
    "id": "G10",
    "cat": "eng",
    "sub": "文法・★1基礎",
    "q": "空欄に入る最も適切な語はどれ？「That is Mr. Tanaka. Do you know ( )?」",
    "choices": [
      "him",
      "he",
      "his",
      "himself"
    ],
    "ans": 0,
    "exp": "動詞 know の目的語になる位置なので、目的格の him を使います。"
  },
  {
    "id": "G11",
    "cat": "eng",
    "sub": "文法・★2標準",
    "q": "空欄に入る最も適切な語はどれ？「Ken is ( ) than his brother.」",
    "choices": [
      "taller",
      "tall",
      "tallest",
      "more tall"
    ],
    "ans": 0,
    "exp": "than（〜より）があるので比較級。tall は短い語なので -er をつけて taller。"
  },
  {
    "id": "G12",
    "cat": "eng",
    "sub": "文法・★2標準",
    "q": "空欄に入る最も適切な語はどれ？「Mt. Fuji is the ( ) mountain in Japan.」",
    "choices": [
      "highest",
      "higher",
      "high",
      "most high"
    ],
    "ans": 0,
    "exp": "「日本で最も高い」という最上級。the＋形容詞-est（highest）にします。"
  },
  {
    "id": "G13",
    "cat": "eng",
    "sub": "文法・★2標準",
    "q": "空欄に入る最も適切な語はどれ？「This bag is as ( ) as that one.」",
    "choices": [
      "heavy",
      "heavier",
      "heaviest",
      "heavily"
    ],
    "ans": 0,
    "exp": "as 〜 as の間には比較級や最上級ではなく原級（heavy）を置きます。"
  },
  {
    "id": "G14",
    "cat": "eng",
    "sub": "文法・★2標準",
    "q": "空欄に入る最も適切な語句はどれ？「Yumi enjoys ( ) to music.」",
    "choices": [
      "listening",
      "listen",
      "to listen",
      "listened"
    ],
    "ans": 0,
    "exp": "enjoy の後ろは不定詞（to do）ではなく動名詞（-ing）のみを取ります。"
  },
  {
    "id": "G15",
    "cat": "eng",
    "sub": "文法・★2標準",
    "q": "空欄に入る最も適切な語句はどれ？「I went to the station ( ) my friend.」",
    "choices": [
      "to meet",
      "meeting",
      "met",
      "meet"
    ],
    "ans": 0,
    "exp": "「友達に会うために」という目的を表す不定詞の副詞的用法（to meet）。"
  },
  {
    "id": "G16",
    "cat": "eng",
    "sub": "文法・★2標準",
    "q": "空欄に入る最も適切な語句はどれ？「If it ( ) tomorrow, we will cancel the picnic.」",
    "choices": [
      "rains",
      "will rain",
      "rained",
      "rain"
    ],
    "ans": 0,
    "exp": "時や条件を表す副詞節（if / when の中）では、未来のことでも現在形（rains）を使います。"
  },
  {
    "id": "G17",
    "cat": "eng",
    "sub": "文法・★2標準",
    "q": "空欄に入る最も適切な語句はどれ？「Tomorrow is a holiday, so you ( ) get up early.」",
    "choices": [
      "don't have to",
      "must not",
      "can't",
      "shouldn't"
    ],
    "ans": 0,
    "exp": "「早起きする必要はない」という意味なので don't have to（must not は「〜してはいけない」という禁止）。"
  },
  {
    "id": "G18",
    "cat": "eng",
    "sub": "文法・★2標準",
    "q": "空欄に入る最も適切な語句はどれ？「This bridge ( ) in 1995.」",
    "choices": [
      "was built",
      "built",
      "is built",
      "has built"
    ],
    "ans": 0,
    "exp": "主語が「橋」で過去（1995年）に「建てられた」ので、過去の受動態 was built。"
  },
  {
    "id": "G19",
    "cat": "eng",
    "sub": "文法・★2標準",
    "q": "空欄に入る最も適切な語はどれ？「( ) a beautiful flower this is!」",
    "choices": [
      "What",
      "How",
      "Which",
      "Who"
    ],
    "ans": 0,
    "exp": "感嘆文で後ろが「a＋形容詞＋名詞＋S＋V」の形のときは What を使います（How は後ろが形容詞・副詞だけ）。"
  },
  {
    "id": "G20",
    "cat": "eng",
    "sub": "文法・★2標準",
    "q": "空欄に入る最も適切な語はどれ？「There ( ) three apples on the table.」",
    "choices": [
      "are",
      "is",
      "was",
      "be"
    ],
    "ans": 0,
    "exp": "There is/are の文では後ろの名詞（three apples＝複数）に be動詞を合わせるので are。"
  },
  {
    "id": "G21",
    "cat": "eng",
    "sub": "文法・★3応用",
    "q": "空欄に入る最も適切な語はどれ？「I have lived in Osaka ( ) five years.」",
    "choices": [
      "for",
      "since",
      "during",
      "from"
    ],
    "ans": 0,
    "exp": "現在完了（継続）で後ろに「期間（five years）」が来るときは for（起点なら since）。"
  },
  {
    "id": "G22",
    "cat": "eng",
    "sub": "文法・★3応用",
    "q": "空欄に入る最も適切な語はどれ？「Have you ever ( ) to Okinawa?」",
    "choices": [
      "been",
      "gone",
      "went",
      "go"
    ],
    "ans": 0,
    "exp": "「〜へ行ったことがある（経験）」は have been to 〜（have gone to は「行ってしまった」）。"
  },
  {
    "id": "G23",
    "cat": "eng",
    "sub": "文法・★3応用",
    "q": "空欄に入る最も適切な語はどれ？「Ken hasn't finished his homework ( ).」",
    "choices": [
      "yet",
      "already",
      "since",
      "ago"
    ],
    "ans": 0,
    "exp": "現在完了の否定文の文末で「まだ〜していない」は yet を使います。"
  },
  {
    "id": "G24",
    "cat": "eng",
    "sub": "文法・★3応用",
    "q": "空欄に入る最も適切な語はどれ？「I have a friend ( ) speaks Spanish very well.」",
    "choices": [
      "who",
      "which",
      "whose",
      "where"
    ],
    "ans": 0,
    "exp": "先行詞が人（a friend）で直後に動詞 speaks が続く主格の関係代名詞なので who。"
  },
  {
    "id": "G25",
    "cat": "eng",
    "sub": "文法・★3応用",
    "q": "空欄に入る最も適切な語はどれ？「The cake ( ) my sister made was delicious.」",
    "choices": [
      "which",
      "who",
      "whose",
      "where"
    ],
    "ans": 0,
    "exp": "先行詞がモノ（The cake）なので、目的格の関係代名詞 which を使います（省略も可能）。"
  },
  {
    "id": "G26",
    "cat": "eng",
    "sub": "文法・★3応用",
    "q": "空欄に入る最も適切な語はどれ？「Look at the boy ( ) under the tree.」",
    "choices": [
      "sleeping",
      "slept",
      "sleeps",
      "sleep"
    ],
    "ans": 0,
    "exp": "「木の下で眠っている少年」のように進行・能動の意味で後ろから名詞を飾るので現在分詞 sleeping。"
  },
  {
    "id": "G27",
    "cat": "eng",
    "sub": "文法・★3応用",
    "q": "空欄に入る最も適切な語はどれ？「The soccer game was very ( ).」",
    "choices": [
      "exciting",
      "excited",
      "excite",
      "excites"
    ],
    "ans": 0,
    "exp": "主語がモノ・出来事（試合）で「ワクワクさせる」なので exciting（人が主語なら excited）。"
  },
  {
    "id": "G28",
    "cat": "eng",
    "sub": "文法・★3応用",
    "q": "空欄に入る最も適切な語句はどれ？「Do you know where ( )?」",
    "choices": [
      "Ken lives",
      "does Ken live",
      "lives Ken",
      "is Ken live"
    ],
    "ans": 0,
    "exp": "間接疑問文は「疑問詞＋主語＋動詞」の平叙文の語順になるため where Ken lives。"
  },
  {
    "id": "G29",
    "cat": "eng",
    "sub": "文法・★3応用",
    "q": "空欄に入る最も適切な語はどれ？「It is important ( ) us to get enough sleep.」",
    "choices": [
      "for",
      "of",
      "to",
      "with"
    ],
    "ans": 0,
    "exp": "It is＋形容詞＋for＋人＋to do（人が〜することは…だ）の意味上の主語の for。"
  },
  {
    "id": "G30",
    "cat": "eng",
    "sub": "文法・★3応用",
    "q": "空欄に入る最も適切な語はどれ？「If I ( ) a bird, I could fly to you.」",
    "choices": [
      "were",
      "am",
      "will be",
      "have been"
    ],
    "ans": 0,
    "exp": "現在の事実と反する仮定（仮定法過去）では、If節の be動詞は主語に関係なく were を使います。"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = QUESTIONS;
}
