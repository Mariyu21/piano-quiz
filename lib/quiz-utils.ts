import type { Question, QuizLevel } from "@/data/questions";

export const levelLabels: Record<
  QuizLevel,
  { title: string; emoji: string }
> = {
  beginner: { title: "ひよこクラス", emoji: "🐣" },
  intermediate: { title: "こどりクラス", emoji: "🐥" },
  advanced: { title: "にわとりクラス", emoji: "🐔" },
};

export function isQuizLevel(value: string | undefined): value is QuizLevel {
  return value === "beginner" || value === "intermediate" || value === "advanced";
}

export type ShuffledQuestion = Question & { shuffledOptions: string[]; shuffledAnswerIndex: number };

export function shuffleQuestion(question: Question): ShuffledQuestion {
  const order = [0, 1, 2];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  const shuffledOptions = order.map((i) => question.options[i]);
  const shuffledAnswerIndex = order.indexOf(question.answerIndex);

  return { ...question, shuffledOptions, shuffledAnswerIndex };
}

export function getStarCount(score: number, total: number): number {
  if (total === 0) return 0;
  const ratio = score / total;
  if (ratio >= 1) return 5;
  if (ratio >= 0.8) return 4;
  if (ratio >= 0.6) return 3;
  if (ratio >= 0.4) return 2;
  if (ratio >= 0.2) return 1;
  return 0;
}

export type ChickStage = "egg" | "baby" | "child" | "star";

export function getChickStage(score: number, total: number): ChickStage {
  if (total === 0) return "egg";
  const ratio = score / total;
  if (ratio >= 0.8) return "star";
  if (ratio >= 0.6) return "child";
  if (ratio >= 0.3) return "baby";
  return "egg";
}

export const chickMessages: Record<ChickStage, { emoji: string; message: string }> = {
  egg: {
    emoji: "🐣",
    message: "たまごから ひよこが うまれたよ！ また チャレンジしてね",
  },
  baby: {
    emoji: "🐤",
    message: "ひよこが ちょっと せいちょうしたよ！",
  },
  child: {
    emoji: "🐥",
    message: "すごい！ ひよこが 元気いっぱい そだったよ！",
  },
  star: {
    emoji: "🌟🐥",
    message: "パーフェクトに近い！ スターひよこ だよ！",
  },
};
