// 中学校レベル 英単語4択クイズ問題データ（全130問）
// 難易度：★1超基礎(35問) ／ ★2標準(35問) ／ ★3応用(35問) ／ ★4難問(25問)
// ※問題順と選択肢(choices)の並び順はサーバー側(server.js)で毎回自動シャッフルされます。
// ※index.html のジャンル選択は「すべて」を選ぶと全130問からランダムに出題されます。
// 差し替えたい場合は choices（4つ）と ans（0〜3の正解インデックス）を編集してください。

const QUESTIONS = [
  {
    "id": "E001",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「library」の意味はどれ？",
    "choices": [
      "図書館",
      "病院",
      "公園",
      "駅"
    ],
    "ans": 0,
    "exp": "library は「図書館」。book（本）と一緒に覚える定番名詞です。"
  },
  {
    "id": "E002",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「breakfast」の意味はどれ？",
    "choices": [
      "朝食",
      "昼食",
      "夕食",
      "おやつ"
    ],
    "ans": 0,
    "exp": "breakfast は「朝食」。break（破る）＋fast（断食）が語源です。"
  },
  {
    "id": "E003",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「weather」の意味はどれ？",
    "choices": [
      "天気",
      "季節",
      "時間",
      "温度"
    ],
    "ans": 0,
    "exp": "weather は「天気」。season（季節）や temperature（気温）と区別しましょう。"
  },
  {
    "id": "E004",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「autumn」の意味はどれ？",
    "choices": [
      "秋",
      "春",
      "夏",
      "冬"
    ],
    "ans": 0,
    "exp": "autumn（主にイギリス英語）は「秋」。アメリカ英語では fall をよく使います。"
  },
  {
    "id": "E005",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「kitchen」の意味はどれ？",
    "choices": [
      "台所",
      "寝室",
      "浴室",
      "玄関"
    ],
    "ans": 0,
    "exp": "kitchen は「台所」。chicken（鶏肉）とつづりが似ているので注意しましょう。"
  },
  {
    "id": "E006",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「language」の意味はどれ？",
    "choices": [
      "言語",
      "教科",
      "音楽",
      "歴史"
    ],
    "ans": 0,
    "exp": "language は「言語」。foreign language で「外国語」になります。"
  },
  {
    "id": "E007",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「dictionary」の意味はどれ？",
    "choices": [
      "辞書",
      "ノート",
      "消しゴム",
      "定規"
    ],
    "ans": 0,
    "exp": "dictionary は「辞書」。テストでも頻出の基本名詞です。"
  },
  {
    "id": "E008",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「delicious」の意味はどれ？",
    "choices": [
      "おいしい",
      "すっぱい",
      "からい",
      "苦い"
    ],
    "ans": 0,
    "exp": "delicious は「おいしい」。tasty も近い意味で使われます。"
  },
  {
    "id": "E009",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「expensive」の意味はどれ？",
    "choices": [
      "高価な",
      "安い",
      "重い",
      "古い"
    ],
    "ans": 0,
    "exp": "expensive は「値段が高い」。反対語は cheap（安い）です。"
  },
  {
    "id": "E010",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「tomorrow」の意味はどれ？",
    "choices": [
      "明日",
      "昨日",
      "今日",
      "来週"
    ],
    "ans": 0,
    "exp": "tomorrow は「明日」。yesterday（昨日）、today（今日）とセットで覚えましょう。"
  },
  {
    "id": "E011",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「hospital」の意味はどれ？",
    "choices": [
      "病院",
      "学校",
      "銀行",
      "郵便局"
    ],
    "ans": 0,
    "exp": "hospital は「病院」。hotel（ホテル）と間違えないよう注意。"
  },
  {
    "id": "E012",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「practice」の意味はどれ？",
    "choices": [
      "練習する",
      "料理する",
      "掃除する",
      "歌う"
    ],
    "ans": 0,
    "exp": "practice は動詞で「練習する」、名詞で「練習」。後ろに -ing 形を置きます。"
  },
  {
    "id": "E013",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「enjoy」の意味はどれ？",
    "choices": [
      "楽しむ",
      "忘れる",
      "終える",
      "始める"
    ],
    "ans": 0,
    "exp": "enjoy は「楽しむ」。enjoy 〜ing で「〜するのを楽しむ」。"
  },
  {
    "id": "E014",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「important」の意味はどれ？",
    "choices": [
      "重要な",
      "簡単な",
      "静かな",
      "危険な"
    ],
    "ans": 0,
    "exp": "important は「重要な・大切な」。"
  },
  {
    "id": "E015",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「popular」の意味はどれ？",
    "choices": [
      "人気がある",
      "忙しい",
      "正しい",
      "眠い"
    ],
    "ans": 0,
    "exp": "be popular with 〜 で「〜に人気がある」。"
  },
  {
    "id": "E016",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「remember」の意味はどれ？",
    "choices": [
      "覚えている",
      "忘れる",
      "借りる",
      "返す"
    ],
    "ans": 0,
    "exp": "remember は「覚えている・思い出す」。反対語は forget（忘れる）。"
  },
  {
    "id": "E017",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「answer」の意味はどれ？",
    "choices": [
      "答える",
      "尋ねる",
      "書く",
      "走る"
    ],
    "ans": 0,
    "exp": "answer は「答える／答え」。w を発音しないつづりです。"
  },
  {
    "id": "E018",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「bridge」の意味はどれ？",
    "choices": [
      "橋",
      "川",
      "道",
      "港"
    ],
    "ans": 0,
    "exp": "bridge は「橋」。river（川）にかかる bridge のイメージです。"
  },
  {
    "id": "E019",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「future」の意味はどれ？",
    "choices": [
      "未来",
      "過去",
      "自然",
      "現在"
    ],
    "ans": 0,
    "exp": "in the future で「将来・未来に」。"
  },
  {
    "id": "E020",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「vegetable」の意味はどれ？",
    "choices": [
      "野菜",
      "果物",
      "肉",
      "飲み物"
    ],
    "ans": 0,
    "exp": "vegetable は「野菜」。fruit（果物）とセットで覚える基本語です。"
  },
  {
    "id": "E021",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「animal」の意味はどれ？",
    "choices": [
      "動物",
      "植物",
      "季節",
      "楽器"
    ],
    "ans": 0,
    "exp": "animal は「動物」。zoo（動物園）と関連する定番名詞です。"
  },
  {
    "id": "E022",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「station」の意味はどれ？",
    "choices": [
      "駅",
      "空港",
      "港",
      "交差点"
    ],
    "ans": 0,
    "exp": "station は「駅」。train station で「鉄道の駅」です。"
  },
  {
    "id": "E023",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「umbrella」の意味はどれ？",
    "choices": [
      "かさ",
      "帽子",
      "くつ",
      "かばん"
    ],
    "ans": 0,
    "exp": "umbrella は「かさ」。母音で始まるので不定冠詞は an umbrella です。"
  },
  {
    "id": "E024",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「vacation」の意味はどれ？",
    "choices": [
      "休暇",
      "宿題",
      "授業",
      "会議"
    ],
    "ans": 0,
    "exp": "summer vacation（夏休み）のように「休暇・長期休み」を表します。"
  },
  {
    "id": "E025",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「question」の意味はどれ？",
    "choices": [
      "質問",
      "答え",
      "手紙",
      "物語"
    ],
    "ans": 0,
    "exp": "question は「質問・問題」。反対の「答え」は answer。"
  },
  {
    "id": "E026",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「strong」の意味はどれ？",
    "choices": [
      "強い",
      "弱い",
      "速い",
      "遅い"
    ],
    "ans": 0,
    "exp": "strong は「強い」。反対語は weak（弱い）です。"
  },
  {
    "id": "E027",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「different」の意味はどれ？",
    "choices": [
      "異なる",
      "同じ",
      "近い",
      "遠い"
    ],
    "ans": 0,
    "exp": "be different from 〜 で「〜と異なっている」。"
  },
  {
    "id": "E028",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「beautiful」の意味はどれ？",
    "choices": [
      "美しい",
      "怖い",
      "うるさい",
      "退屈な"
    ],
    "ans": 0,
    "exp": "beautiful は「美しい」。bea-u-ti-ful と区切るとつづりを覚えやすいです。"
  },
  {
    "id": "E029",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「country」の意味はどれ？",
    "choices": [
      "国・田舎",
      "都市",
      "世界",
      "島"
    ],
    "ans": 0,
    "exp": "country は「国」のほか、the country で「田舎」という意味もあります。"
  },
  {
    "id": "E030",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「famous」の意味はどれ？",
    "choices": [
      "有名な",
      "親切な",
      "幸せな",
      "安全な"
    ],
    "ans": 0,
    "exp": "be famous for 〜 で「〜で有名である」。"
  },
  {
    "id": "E031",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「favorite」の意味はどれ？",
    "choices": [
      "お気に入りの",
      "最初の",
      "最後の",
      "新しい"
    ],
    "ans": 0,
    "exp": "my favorite subject で「私のお気に入りの教科」。"
  },
  {
    "id": "E032",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「usually」の意味はどれ？",
    "choices": [
      "たいてい",
      "決して〜ない",
      "時々",
      "一度も〜ない"
    ],
    "ans": 0,
    "exp": "頻度を表す副詞で「ふだんは・たいてい」。always（いつも）の次によく使います。"
  },
  {
    "id": "E033",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "「水曜日」を表す英単語はどれ？",
    "choices": [
      "Wednesday",
      "Tuesday",
      "Thursday",
      "Saturday"
    ],
    "ans": 0,
    "exp": "Wednesday は発音しない d が入ります（ウェンズデイ）。Tuesday は火曜、Thursday は木曜。"
  },
  {
    "id": "E034",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "「2月」を表す英単語はどれ？",
    "choices": [
      "February",
      "January",
      "April",
      "August"
    ],
    "ans": 0,
    "exp": "February は最初の r を忘れやすい頻出単語です。January は1月。"
  },
  {
    "id": "E035",
    "cat": "eng",
    "sub": "英単語・★1超基礎",
    "q": "英単語「arrive」の意味はどれ？",
    "choices": [
      "到着する",
      "出発する",
      "戻る",
      "滞在する"
    ],
    "ans": 0,
    "exp": "arrive at（狭い場所）／arrive in（広い場所）で「〜に到着する」。"
  },
  {
    "id": "E036",
    "cat": "eng",
    "sub": "英単語・★2標準",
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
    "id": "E037",
    "cat": "eng",
    "sub": "英単語・★2標準",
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
    "id": "E038",
    "cat": "eng",
    "sub": "英単語・★2標準",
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
    "id": "E039",
    "cat": "eng",
    "sub": "英単語・★2標準",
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
    "id": "E040",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「succeed」の意味はどれ？",
    "choices": [
      "成功する",
      "失敗する",
      "提案する",
      "応援する"
    ],
    "ans": 0,
    "exp": "succeed は「成功する」。名詞は success（成功）、形容詞は successful。"
  },
  {
    "id": "E041",
    "cat": "eng",
    "sub": "英単語・★2標準",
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
    "id": "E042",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「discover」の意味はどれ？",
    "choices": [
      "発見する",
      "隠す",
      "配送する",
      "説明する"
    ],
    "ans": 0,
    "exp": "discover は「すでに存在していたものを発見する」。"
  },
  {
    "id": "E043",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「disappear」の意味はどれ？",
    "choices": [
      "消える",
      "現れる",
      "届く",
      "続く"
    ],
    "ans": 0,
    "exp": "dis-（反対）＋appear（現れる）＝「消える・姿を消す」。"
  },
  {
    "id": "E044",
    "cat": "eng",
    "sub": "英単語・★2標準",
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
    "id": "E045",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「polite」の意味はどれ？",
    "choices": [
      "礼儀正しい",
      "無愛想な",
      "勇敢な",
      "恥ずかしい"
    ],
    "ans": 0,
    "exp": "polite は「礼儀正しい」。反対語は impolite / rude（無礼な）。"
  },
  {
    "id": "E046",
    "cat": "eng",
    "sub": "英単語・★2標準",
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
    "id": "E047",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「population」の意味はどれ？",
    "choices": [
      "人口",
      "汚染",
      "人気",
      "可能性"
    ],
    "ans": 0,
    "exp": "population は「人口」。pollution（汚染）とつづりが近いので注意。"
  },
  {
    "id": "E048",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「pollution」の意味はどれ？",
    "choices": [
      "汚染",
      "人口",
      "解決策",
      "教育"
    ],
    "ans": 0,
    "exp": "air pollution（大気汚染）のように使う頻出語です。"
  },
  {
    "id": "E049",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「receive」の意味はどれ？",
    "choices": [
      "受け取る",
      "送る",
      "信じる",
      "選ぶ"
    ],
    "ans": 0,
    "exp": "receive は「受け取る」。ei の順番のつづりがテストでよく問われます。"
  },
  {
    "id": "E050",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「convenient」の意味はどれ？",
    "choices": [
      "便利な",
      "退屈な",
      "安全な",
      "特別な"
    ],
    "ans": 0,
    "exp": "convenient は「便利な」。原則としてモノや場所を主語にします。"
  },
  {
    "id": "E051",
    "cat": "eng",
    "sub": "英単語・★2標準",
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
    "id": "E052",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「actually」の意味はどれ？",
    "choices": [
      "実際には",
      "突然",
      "ゆっくりと",
      "ついに"
    ],
    "ans": 0,
    "exp": "actually は「実は・実際には」。会話文でも頻出の副詞です。"
  },
  {
    "id": "E053",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「instead」の意味はどれ？",
    "choices": [
      "その代わりに",
      "たとえば",
      "すぐに",
      "もう一度"
    ],
    "ans": 0,
    "exp": "instead of 〜 で「〜の代わりに」。"
  },
  {
    "id": "E054",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「culture」の意味はどれ？",
    "choices": [
      "文化",
      "自然",
      "法律",
      "経済"
    ],
    "ans": 0,
    "exp": "Japanese culture（日本文化）のように使う基本重要名詞。"
  },
  {
    "id": "E055",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「believe」の意味はどれ？",
    "choices": [
      "信じる",
      "疑う",
      "忘れる",
      "説明する"
    ],
    "ans": 0,
    "exp": "believe は ie の順（receive の ei と対比して覚えると確実）。"
  },
  {
    "id": "E056",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「decide」の意味はどれ？",
    "choices": [
      "決める",
      "迷う",
      "尋ねる",
      "借りる"
    ],
    "ans": 0,
    "exp": "decide to do で「〜することを決める・決心する」。"
  },
  {
    "id": "E057",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「promise」の意味はどれ？",
    "choices": [
      "約束する",
      "説明する",
      "紹介する",
      "招待する"
    ],
    "ans": 0,
    "exp": "promise は動詞で「約束する」、名詞で「約束」。"
  },
  {
    "id": "E058",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「invite」の意味はどれ？",
    "choices": [
      "招待する",
      "発明する",
      "訪問する",
      "助ける"
    ],
    "ans": 0,
    "exp": "invite A to B で「AをBに招待する」。invent（発明する）と区別。"
  },
  {
    "id": "E059",
    "cat": "eng",
    "sub": "英単語・★2標準",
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
    "id": "E060",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「explain」の意味はどれ？",
    "choices": [
      "説明する",
      "期待する",
      "交換する",
      "経験する"
    ],
    "ans": 0,
    "exp": "explain は「説明する」。名詞形は explanation。"
  },
  {
    "id": "E061",
    "cat": "eng",
    "sub": "英単語・★2標準",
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
    "id": "E062",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「neighbor」の意味はどれ？",
    "choices": [
      "近所の人",
      "観光客",
      "医者",
      "店員"
    ],
    "ans": 0,
    "exp": "neighbor（英：neighbour）は「隣人・近所の人」。"
  },
  {
    "id": "E063",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「dangerous」の意味はどれ？",
    "choices": [
      "危険な",
      "安全な",
      "静かな",
      "元気な"
    ],
    "ans": 0,
    "exp": "名詞 danger（危険）＋-ous。反対語は safe（安全な）。"
  },
  {
    "id": "E064",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「nervous」の意味はどれ？",
    "choices": [
      "緊張した",
      "怒った",
      "眠い",
      "退屈な"
    ],
    "ans": 0,
    "exp": "feel nervous で「緊張する・不安になる」。"
  },
  {
    "id": "E065",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「suddenly」の意味はどれ？",
    "choices": [
      "突然",
      "ゆっくりと",
      "ついに",
      "ていねいに"
    ],
    "ans": 0,
    "exp": "suddenly は「突然・急に」。物語文でとてもよく出ます。"
  },
  {
    "id": "E066",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「especially」の意味はどれ？",
    "choices": [
      "特に",
      "まったく",
      "たぶん",
      "もう一度"
    ],
    "ans": 0,
    "exp": "especially は「とりわけ・特に」。"
  },
  {
    "id": "E067",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「abroad」の意味はどれ？",
    "choices": [
      "海外へ・海外に",
      "まっすぐに",
      "近くに",
      "一人で"
    ],
    "ans": 0,
    "exp": "study abroad（留学する）のように使う副詞で、前に to は不要です。"
  },
  {
    "id": "E068",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "英単語「however」の意味はどれ？",
    "choices": [
      "しかしながら",
      "だから",
      "たとえば",
      "そのうえ"
    ],
    "ans": 0,
    "exp": "前の内容と逆のことを述べる接続副詞「しかし」。but と違い文頭でカンマを置くことが多いです。"
  },
  {
    "id": "E069",
    "cat": "eng",
    "sub": "英単語・★2標準",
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
    "id": "E070",
    "cat": "eng",
    "sub": "英単語・★2標準",
    "q": "「（自分のものを）貸す」を表す英単語はどれ？",
    "choices": [
      "lend",
      "borrow",
      "buy",
      "spend"
    ],
    "ans": 0,
    "exp": "lend A B（AにBを貸す）。borrow と逆なので要注意です。"
  },
  {
    "id": "E071",
    "cat": "eng",
    "sub": "英単語・★3応用",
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
    "id": "E072",
    "cat": "eng",
    "sub": "英単語・★3応用",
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
    "id": "E073",
    "cat": "eng",
    "sub": "英単語・★3応用",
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
    "id": "E074",
    "cat": "eng",
    "sub": "英単語・★3応用",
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
    "id": "E075",
    "cat": "eng",
    "sub": "英単語・★3応用",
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
    "id": "E076",
    "cat": "eng",
    "sub": "英単語・★3応用",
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
    "id": "E077",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「suggest」の意味はどれ？",
    "choices": [
      "提案する",
      "支援する",
      "驚く",
      "苦しむ"
    ],
    "ans": 0,
    "exp": "suggest は後ろに動名詞（-ing）または that節を取る定番入試語。"
  },
  {
    "id": "E078",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「prefer」の意味はどれ？",
    "choices": [
      "〜のほうを好む",
      "防ぐ",
      "準備する",
      "提供する"
    ],
    "ans": 0,
    "exp": "prefer A to B で「BよりAのほうを好む」。"
  },
  {
    "id": "E079",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「accept」の意味はどれ？",
    "choices": [
      "受け入れる",
      "〜を除いて",
      "期待する",
      "断る"
    ],
    "ans": 0,
    "exp": "except（〜を除いて）と発音もつづりも似ているので要注意。"
  },
  {
    "id": "E080",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「except」の意味はどれ？",
    "choices": [
      "〜を除いて",
      "受け入れる",
      "期待する",
      "許す"
    ],
    "ans": 0,
    "exp": "except for 〜 で「〜を除けば」。accept（受け入れる）と混同注意。"
  },
  {
    "id": "E081",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「avoid」の意味はどれ？",
    "choices": [
      "避ける",
      "認める",
      "忠告する",
      "選ぶ"
    ],
    "ans": 0,
    "exp": "avoid 〜ing で「〜するのを避ける」。後ろは不定詞ではなく動名詞です。"
  },
  {
    "id": "E082",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「realize」の意味はどれ？",
    "choices": [
      "気づく・実現する",
      "繰り返す",
      "修理する",
      "断る"
    ],
    "ans": 0,
    "exp": "「（事実に）気づく」と「（夢などを）実現する」の2つの意味が大事です。"
  },
  {
    "id": "E083",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「manage」の意味はどれ？",
    "choices": [
      "なんとか成し遂げる・管理する",
      "想像する",
      "測定する",
      "言及する"
    ],
    "ans": 0,
    "exp": "manage to do で「なんとか〜する」。店などの「管理・経営する」にも使います。"
  },
  {
    "id": "E084",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「depend」の意味はどれ？",
    "choices": [
      "依存する・〜次第だ",
      "防衛する",
      "決定する",
      "出発する"
    ],
    "ans": 0,
    "exp": "depend on 〜 で「〜に頼る／〜次第である」。It depends.（場合によるね）"
  },
  {
    "id": "E085",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「require」の意味はどれ？",
    "choices": [
      "必要とする・要求する",
      "返事をする",
      "回復する",
      "尊敬する"
    ],
    "ans": 0,
    "exp": "require は「〜を必要とする」。need のやや硬い言い方です。"
  },
  {
    "id": "E086",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「respect」の意味はどれ？",
    "choices": [
      "尊敬する",
      "繰り返す",
      "後悔する",
      "応答する"
    ],
    "ans": 0,
    "exp": "respect は動詞で「尊敬する」、名詞で「敬意」。"
  },
  {
    "id": "E087",
    "cat": "eng",
    "sub": "英単語・★3応用",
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
    "id": "E088",
    "cat": "eng",
    "sub": "英単語・★3応用",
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
    "id": "E089",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「condition」の意味はどれ？",
    "choices": [
      "状態・条件",
      "会話",
      "文化",
      "結論"
    ],
    "ans": 0,
    "exp": "in good condition（良い状態で）。健康状態や気象条件にも使います。"
  },
  {
    "id": "E090",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「advantage」の意味はどれ？",
    "choices": [
      "利点",
      "欠点",
      "冒険",
      "忠告"
    ],
    "ans": 0,
    "exp": "反対の「欠点」は disadvantage。take advantage of 〜（〜を利用する）も重要。"
  },
  {
    "id": "E091",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「ancient」の意味はどれ？",
    "choices": [
      "古代の",
      "現代の",
      "普通の",
      "有名な"
    ],
    "ans": 0,
    "exp": "ancient history（古代史）など。反対語は modern（現代の）。"
  },
  {
    "id": "E092",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「ordinary」の意味はどれ？",
    "choices": [
      "普通の・日常の",
      "特別な",
      "奇妙な",
      "原始的な"
    ],
    "ans": 0,
    "exp": "ordinary people で「普通の人々」。反対は special / extraordinary。"
  },
  {
    "id": "E093",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「curious」の意味はどれ？",
    "choices": [
      "好奇心が強い",
      "注意深い",
      "真面目な",
      "怒りっぽい"
    ],
    "ans": 0,
    "exp": "be curious about 〜 で「〜に興味・好奇心がある」。"
  },
  {
    "id": "E094",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「patient」の形容詞としての意味はどれ？",
    "choices": [
      "我慢強い",
      "せっかちな",
      "礼儀正しい",
      "親切な"
    ],
    "ans": 0,
    "exp": "形容詞では「我慢強い・忍耐強い」、名詞では「患者」を意味する多義語です。"
  },
  {
    "id": "E095",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「familiar」の意味はどれ？",
    "choices": [
      "よく知っている・親しみのある",
      "有名な",
      "奇妙な",
      "家族の"
    ],
    "ans": 0,
    "exp": "be familiar with 〜 で「〜をよく知っている」。"
  },
  {
    "id": "E096",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「immediately」の意味はどれ？",
    "choices": [
      "すぐに・直ちに",
      "ゆっくりと",
      "最終的に",
      "偶然に"
    ],
    "ans": 0,
    "exp": "at once / right away と同じ「すぐに」の意味です。"
  },
  {
    "id": "E097",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「fortunately」の意味はどれ？",
    "choices": [
      "幸いにも",
      "残念ながら",
      "突然",
      "確かに"
    ],
    "ans": 0,
    "exp": "反対の「残念ながら・不運にも」は unfortunately。"
  },
  {
    "id": "E098",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「although」の意味はどれ？",
    "choices": [
      "〜だけれども",
      "〜なので",
      "もし〜なら",
      "〜するまで"
    ],
    "ans": 0,
    "exp": "though とほぼ同じ譲歩の接続詞。後ろに文（S＋V）が続きます。"
  },
  {
    "id": "E099",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "英単語「whether」の意味はどれ？",
    "choices": [
      "〜かどうか",
      "いつ",
      "どこで",
      "天気"
    ],
    "ans": 0,
    "exp": "whether A or B で「AかBかどうか」。weather（天気）とつづりが違う点に注意。"
  },
  {
    "id": "E100",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "「砂漠」を表す英単語はどれ？",
    "choices": [
      "desert",
      "dessert",
      "forest",
      "valley"
    ],
    "ans": 0,
    "exp": "s が1つの desert は「砂漠」、s が2つの dessert は「デザート（食後の菓子）」。"
  },
  {
    "id": "E101",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "「日記」を表す英単語はどれ？",
    "choices": [
      "diary",
      "dairy",
      "daily",
      "delay"
    ],
    "ans": 0,
    "exp": "diary は「日記」、dairy は「乳製品の」、daily は「毎日の」。超頻出のひっかけトリオです。"
  },
  {
    "id": "E102",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "「とても／かなり」を表す英単語はどれ？",
    "choices": [
      "quite",
      "quiet",
      "quit",
      "quick"
    ],
    "ans": 0,
    "exp": "quite は「かなり」、quiet は「静かな」、quit は「やめる」。"
  },
  {
    "id": "E103",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "「〜を通じて／〜の間ずっと」を表す前置詞はどれ？",
    "choices": [
      "through",
      "thought",
      "though",
      "thorough"
    ],
    "ans": 0,
    "exp": "through は前置詞、thought は think の過去形、though は「〜だけれども」。"
  },
  {
    "id": "E104",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "「忠告・アドバイス」を表す名詞はどれ？",
    "choices": [
      "advice",
      "advise",
      "advance",
      "advertise"
    ],
    "ans": 0,
    "exp": "名詞は c の advice（数えられない名詞）、動詞は s の advise です。"
  },
  {
    "id": "E105",
    "cat": "eng",
    "sub": "英単語・★3応用",
    "q": "「〜のにもかかわらず」を表す前置詞はどれ？",
    "choices": [
      "despite",
      "because",
      "during",
      "toward"
    ],
    "ans": 0,
    "exp": "in spite of と同じく後ろに名詞を置きます（後ろに文なら although）。"
  },
  {
    "id": "E106",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英文「He runs a small café.」の runs の意味はどれ？",
    "choices": [
      "経営する",
      "走る",
      "修理する",
      "逃げる"
    ],
    "ans": 0,
    "exp": "run は「走る」以外に、店や会社を「経営する・運営する」という超重要多義語です。"
  },
  {
    "id": "E107",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "「pay a fine」のように名詞で使う fine の意味はどれ？",
    "choices": [
      "罰金",
      "晴天",
      "予約",
      "チップ"
    ],
    "ans": 0,
    "exp": "形容詞では「元気な・良い」、名詞の fine は「罰金」です。"
  },
  {
    "id": "E108",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英文「The word 'spring' means a season.」のほか、spring が表せる意味はどれ？",
    "choices": [
      "泉・ばね",
      "川・海",
      "鏡・窓",
      "影・光"
    ],
    "ans": 0,
    "exp": "spring は「春」のほか「泉（hot spring＝温泉）」「ばね」の意味もあります。"
  },
  {
    "id": "E109",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英文「Did you miss the last train?」の last の意味はどれ？",
    "choices": [
      "終電の・最後の",
      "速い",
      "遅れた",
      "昨日の"
    ],
    "ans": 0,
    "exp": "ここでは「最後の（最終の）」。動詞で「続く（The meeting lasted an hour.）」の意味も頻出。"
  },
  {
    "id": "E110",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "動詞「save」が「save money / save time」で使われるときの意味はどれ？",
    "choices": [
      "節約する",
      "救う",
      "売る",
      "使う"
    ],
    "ans": 0,
    "exp": "命なら「救う」、お金や時間なら「節約する・ためる」、データなら「保存する」。"
  },
  {
    "id": "E111",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "名詞「bill」がレストランなどで使われるときの意味はどれ？",
    "choices": [
      "お会計・請求書",
      "注文",
      "メニュー",
      "食器"
    ],
    "ans": 0,
    "exp": "bill は「請求書・会計」（米語では「紙幣」や「法案」の意味もあります）。"
  },
  {
    "id": "E112",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英文「I'll leave my bag here.」の leave の意味はどれ？",
    "choices": [
      "置いていく",
      "出発する",
      "持ち帰る",
      "洗う"
    ],
    "ans": 0,
    "exp": "leave は「去る・出発する」のほか、「（物や人を）置いたままにする・残す」。"
  },
  {
    "id": "E113",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英文「That sounds like a good idea.」の sound の意味はどれ？",
    "choices": [
      "〜のように聞こえる・思われる",
      "鳴らす",
      "歌う",
      "探す"
    ],
    "ans": 0,
    "exp": "形容詞では「健全な・ぐっすりした（a sound sleep）」という難関意味もあります。"
  },
  {
    "id": "E114",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「afford」の意味はどれ？",
    "choices": [
      "〜する余裕がある",
      "〜をあきらめる",
      "〜を延期する",
      "〜を禁止する"
    ],
    "ans": 0,
    "exp": "can/could と一緒に使い、「（お金や時間的に）〜する余裕がある」。"
  },
  {
    "id": "E115",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「hesitate」の意味はどれ？",
    "choices": [
      "ためらう",
      "急ぐ",
      "自慢する",
      "決断する"
    ],
    "ans": 0,
    "exp": "hesitate to do で「〜するのをためらう」。Don't hesitate to ask. は定番表現。"
  },
  {
    "id": "E116",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「contribute」の意味はどれ？",
    "choices": [
      "貢献する",
      "妨げる",
      "消費する",
      "破壊する"
    ],
    "ans": 0,
    "exp": "contribute to 〜 で「〜に貢献する・一因となる」。"
  },
  {
    "id": "E117",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「persuade」の意味はどれ？",
    "choices": [
      "説得する",
      "許可する",
      "延期する",
      "追求する"
    ],
    "ans": 0,
    "exp": "persuade A to do で「Aを説得して〜させる」。"
  },
  {
    "id": "E118",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「recognize」の意味はどれ？",
    "choices": [
      "認識する・見覚える",
      "組織する",
      "推薦する",
      "拒絶する"
    ],
    "ans": 0,
    "exp": "以前見た人・物を「〜だと気づく／認識する」。"
  },
  {
    "id": "E119",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「convince」の意味はどれ？",
    "choices": [
      "納得させる",
      "混乱させる",
      "失望させる",
      "だます"
    ],
    "ans": 0,
    "exp": "convince A of B（AにBを確信・納得させる）。"
  },
  {
    "id": "E120",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「efficient」の意味はどれ？",
    "choices": [
      "効率的な",
      "十分な",
      "危険な",
      "複雑な"
    ],
    "ans": 0,
    "exp": "efficient は「効率的な」。sufficient（十分な）との混同に注意。"
  },
  {
    "id": "E121",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「accurate」の意味はどれ？",
    "choices": [
      "正確な",
      "あいまいな",
      "巨大な",
      "一時的な"
    ],
    "ans": 0,
    "exp": "accurate information（正確な情報）のように使う頻出語。"
  },
  {
    "id": "E122",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「pretend」の意味はどれ？",
    "choices": [
      "〜のふりをする",
      "防ぐ",
      "好む",
      "準備する"
    ],
    "ans": 0,
    "exp": "pretend to do で「〜するふりをする」。prevent（防ぐ）と見分けましょう。"
  },
  {
    "id": "E123",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「deserve」の意味はどれ？",
    "choices": [
      "〜に値する",
      "予約する",
      "観察する",
      "保存する"
    ],
    "ans": 0,
    "exp": "deserve は「〜に値する」。reserve（予約する）と混同注意。"
  },
  {
    "id": "E124",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「exhausted」の意味はどれ？",
    "choices": [
      "疲れ切った",
      "興奮した",
      "落ち着いた",
      "退屈した"
    ],
    "ans": 0,
    "exp": "very tired を強く表す「へとへとに疲れ切った」。"
  },
  {
    "id": "E125",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「sustainable」の意味はどれ？",
    "choices": [
      "持続可能な",
      "疑わしい",
      "一時的な",
      "手ごろな"
    ],
    "ans": 0,
    "exp": "SDGs の S。sustain（維持する）＋-able（できる）です。"
  },
  {
    "id": "E126",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「generous」の意味はどれ？",
    "choices": [
      "気前のよい・寛大な",
      "けちな",
      "臆病な",
      "頑固な"
    ],
    "ans": 0,
    "exp": "時間やお金、心に対して「気前がよい・寛大な」ことを表します。"
  },
  {
    "id": "E127",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「eager」の意味はどれ？",
    "choices": [
      "熱望している",
      "退屈している",
      "怒っている",
      "眠たい"
    ],
    "ans": 0,
    "exp": "be eager to do で「〜したくてたまらない・熱心に〜したい」。"
  },
  {
    "id": "E128",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「gradually」の意味はどれ？",
    "choices": [
      "だんだんと・徐々に",
      "突然",
      "同時に",
      "めったに〜ない"
    ],
    "ans": 0,
    "exp": "変化が少しずつ進む様子を表す「徐々に」。"
  },
  {
    "id": "E129",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「address」が問題などに対して動詞で使われるときの意味はどれ？",
    "choices": [
      "取り組む・対処する",
      "延期する",
      "避難する",
      "無視する"
    ],
    "ans": 0,
    "exp": "address a problem で「問題に取り組む」。ほか「演説する」「話しかける」も重要。"
  },
  {
    "id": "E130",
    "cat": "eng",
    "sub": "英単語・★4難問",
    "q": "英単語「affect」の意味はどれ？",
    "choices": [
      "〜に影響を与える",
      "〜を完成させる",
      "〜を無視する",
      "〜を祝う"
    ],
    "ans": 0,
    "exp": "動詞の affect は「影響を与える」、名詞の effect（効果・影響）とセットでよく狙われます。"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = QUESTIONS;
}
