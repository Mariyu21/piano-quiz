import type { QuizLevel } from "@/data/questions";

export type PicoProgress = {
  picoLevel: number;
  growthPercent: number;
  quizLevel: QuizLevel;
};

const STORAGE_KEY = "piano-quiz-pico-progress";

export const defaultPicoProgress: PicoProgress = {
  picoLevel: 1,
  growthPercent: 30,
  quizLevel: "beginner",
};

export function getPicoEmoji(level: number): string {
  if (level >= 4) return "🌟🐥";
  if (level >= 3) return "🐥";
  if (level >= 2) return "🐤";
  return "🐣";
}

export function loadPicoProgress(): PicoProgress {
  if (typeof window === "undefined") return defaultPicoProgress;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPicoProgress;
    return { ...defaultPicoProgress, ...JSON.parse(raw) };
  } catch {
    return defaultPicoProgress;
  }
}

export function savePicoProgress(progress: PicoProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function applyQuizResult(
  progress: PicoProgress,
  score: number,
  total: number,
): { progress: PicoProgress; leveledUp: boolean } {
  const ratio = total > 0 ? score / total : 0;
  const leveledUp = ratio >= 0.8;

  if (leveledUp) {
    return {
      leveledUp: true,
      progress: {
        ...progress,
        picoLevel: progress.picoLevel + 1,
        growthPercent: 0,
      },
    };
  }

  return {
    leveledUp: false,
    progress: {
      ...progress,
      growthPercent: Math.min(99, progress.growthPercent + Math.round(ratio * 20)),
    },
  };
}
