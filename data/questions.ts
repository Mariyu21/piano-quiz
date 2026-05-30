export type QuizLevel = "beginner" | "intermediate" | "advanced";

export type Question = {
  id: string;
  level: QuizLevel;
  question: string;
  symbol: string;
  options: [string, string, string];
  answerIndex: 0 | 1 | 2;
  explanation: string;
};

export const questions: Question[] = [
  // ── 初級（2〜6歳）：音符の見た目・鍵盤の色など超基本 ──
  {
    id: "b01",
    level: "beginner",
    question: "この音符の名前は？",
    symbol: "♩",
    options: ["おんぷ（四分音符）", "休符", "鍵盤"],
    answerIndex: 0,
    explanation:
      "♩ は「おんぷ」とよびます。音符は、ピアノで鳴らす音の長さや高さを表すマークです。",
  },
  {
    id: "b02",
    level: "beginner",
    question: "ピアノの鍵盤で、黒い鍵は何色の鍵の間にある？",
    symbol: "🎹",
    options: ["白い鍵の間", "白い鍵の上だけ", "鍵盤の外"],
    answerIndex: 0,
    explanation:
      "黒い鍵は、白い鍵と白い鍵のあいだに並んでいます。2つ並ぶところと3つ並ぶところが交互にくり返されます。",
  },
  {
    id: "b03",
    level: "beginner",
    question: "「ドレミ」の最初「ド」は、どんな音？",
    symbol: "🎵 ド",
    options: ["はじめの音", "いちばん高い音", "休みの音"],
    answerIndex: 0,
    explanation:
      "「ド」は音階のはじめの音です。ピアノでは白い鍵を左から数えて、特定の位置が「ド」になります。",
  },
  {
    id: "b04",
    level: "beginner",
    question: "右の方の鍵盤を押すと、どんな音になる？",
    symbol: "⬆️ 🎹",
    options: ["高い音", "低い音", "音が出ない"],
    answerIndex: 0,
    explanation:
      "ピアノでは右に行くほど高い音、左に行くほど低い音になります。高い音はキラキラ、低い音はゴツンとした感じです。",
  },
  {
    id: "b05",
    level: "beginner",
    question: "ピアノを弾くとき、指は何本使う？",
    symbol: "🖐️",
    options: ["10本（両手）", "1本だけ", "足"],
    answerIndex: 0,
    explanation:
      "ピアノは両手で10本の指を使って弾きます。指に番号（1〜5）をつけて、どの指で押すかを覚えます。",
  },

  // ── 中級（7〜10歳）：音符の長さ・音階の名前など ──
  {
    id: "i01",
    level: "intermediate",
    question: "この音符は、四分音符の何倍の長さ？",
    symbol: "𝅗𝅥",
    options: ["2倍（二分音符）", "4倍（全音符）", "半分（八分音符）"],
    answerIndex: 0,
    explanation:
      "𝅗𝅥 は二分音符で、♩（四分音符）の2倍の長さです。棒がない丸い音符は全音符で、4倍の長さになります。",
  },
  {
    id: "i02",
    level: "intermediate",
    question: "ドレミファソラシドの7音を、英語では何という？",
    symbol: "C D E F G A B",
    options: ["Cメジャースケール", "ブルース", "和音"],
    answerIndex: 0,
    explanation:
      "白鍵だけを順番に上がっていく7音は「Cメジャースケール（ハ長調）」です。ド=C、レ=D、ミ=E…と対応します。",
  },
  {
    id: "i03",
    level: "intermediate",
    question: "この記号は何の記号？",
    symbol: "𝄞",
    options: ["ト音記号（高音記号）", "ヘ音記号（低音記号）", "休符"],
    answerIndex: 0,
    explanation:
      "𝄞 はト音記号（高音記号）です。右手で弾く高い音の部分に使われ、右端の渦巻の中心が「ソ」の位置を示します。",
  },
  {
    id: "i04",
    level: "intermediate",
    question: "拍子記号「4/4」の意味は？",
    symbol: "4/4",
    options: ["1小节に4拍、1拍は4分音符", "4小節だけ弾く", "4本指で弾く"],
    answerIndex: 0,
    explanation:
      "4/4 は「4分の4拍子」と読み、1小节（小節）の中に4分音符4つ分の長さがあることを表します。いちばんよく使われる拍子です。",
  },
  {
    id: "i05",
    level: "intermediate",
    question: "♩ に付いているこの記号は何？",
    symbol: "♪",
    options: ["八分音符", "全音符", "付点"],
    answerIndex: 0,
    explanation:
      "♪ は八分音符で、♩（四分音符）の半分の長さです。1拍の中に2つ入る速い音を表します。",
  },

  // ── 上級（11〜15歳）：記号の意味・調号・リズムなど ──
  {
    id: "a01",
    level: "advanced",
    question: "♯（シャープ）の意味は？",
    symbol: "♯",
    options: ["半音上げる", "半音下げる", "音を消す"],
    answerIndex: 0,
    explanation:
      "♯ はその音を半音（隣の鍵）だけ高くします。例えば ド♯ は、白鍵の「ド」と「レ」の間の黒鍵の音です。",
  },
  {
    id: "a02",
    level: "advanced",
    question: "調号に ♯ が1つあるのは、どの調？",
    symbol: "♯×1",
    options: ["ト長調（G major）", "ハ長調（C major）", "ニ短調（D minor）"],
    answerIndex: 0,
    explanation:
      "♯ が1つ（ファ♯）ある調号はト長調（G major）です。ソから始まる音階で、バッハの「ト長調のメヌエット」などでよく使われます。",
  },
  {
    id: "a03",
    level: "advanced",
    question: "この記号の名前は？",
    symbol: "𝄽",
    options: ["四分休符", "四分音符", "強音記号"],
    answerIndex: 0,
    explanation:
      "𝄽 は四分休符で、♩（四分音符）と同じ長さだけ「休む（音を出さない）」ことを表します。リズムの「間」を作る大切な記号です。",
  },
  {
    id: "a04",
    level: "advanced",
    question: "「p（ピアノ）」の意味は？",
    symbol: "p",
    options: ["弱く弾く", "強く弾く", "だんだん速く"],
    answerIndex: 0,
    explanation:
      "p はイタリア語の piano（弱く）の略です。反対に f（フォルテ）は強く弾く意味。pp はとても弱く、ff はとても強く弾きます。",
  },
  {
    id: "a05",
    level: "advanced",
    question: "3つの数字「3」がくっついたこの記号は？",
    symbol: "3",
    options: ["三連符", "三拍子", "3小節リピート"],
    answerIndex: 0,
    explanation:
      "三連符は、普通2つで1拍分の長さを、3つの等しい音に分ける記号です。ワルツのようなリズム感や、スウィング感のある表現に使われます。",
  },
];

export const questionsByLevel: Record<QuizLevel, Question[]> = {
  beginner: questions.filter((q) => q.level === "beginner"),
  intermediate: questions.filter((q) => q.level === "intermediate"),
  advanced: questions.filter((q) => q.level === "advanced"),
};
