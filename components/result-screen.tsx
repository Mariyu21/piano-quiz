"use client";

import { useEffect, useState } from "react";
import { GreenButton } from "@/components/green-button";
import { PicoAvatar } from "@/components/pico-avatar";
import { ProgressBar } from "@/components/progress-bar";
import { RoundCard } from "@/components/round-card";
import type { QuizLevel } from "@/data/questions";
import { getStarCount } from "@/lib/quiz-utils";
import {
  applyQuizResult,
  defaultPicoProgress,
  loadPicoProgress,
  savePicoProgress,
} from "@/lib/pico-progress";

type ResultScreenProps = {
  level: QuizLevel;
  score: number;
  total: number;
};

export function ResultScreen({ level, score, total }: ResultScreenProps) {
  const [leveledUp, setLeveledUp] = useState(false);
  const [picoLevel, setPicoLevel] = useState(defaultPicoProgress.picoLevel);
  const [prevLevel, setPrevLevel] = useState(defaultPicoProgress.picoLevel);

  useEffect(() => {
    const current = loadPicoProgress();
    const { progress, leveledUp: didLevelUp } = applyQuizResult(
      { ...current, quizLevel: level },
      score,
      total,
    );
    savePicoProgress(progress);
    setLeveledUp(didLevelUp);
    setPrevLevel(current.picoLevel);
    setPicoLevel(progress.picoLevel);
  }, [level, score, total]);

  const stars = getStarCount(score, total);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-background">
      <ProgressBar value={(score / total) * 100} color="orange" className="rounded-none" />

      <div className="flex flex-1 flex-col items-center justify-between gap-8 px-6 py-12">
        <RoundCard className="mt-4 flex w-full flex-col items-center gap-4 bg-amber-50/60 py-6">
          <div className="flex gap-1 text-3xl" aria-label={`${stars}個の星`}>
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className={i < stars ? "" : "opacity-30"}>
                {i < stars ? "⭐" : "☆"}
              </span>
            ))}
          </div>

          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-4xl font-bold text-foreground">
              {score} / {total}問
            </p>
            <p className="text-lg text-accent">せいかい！ 🎉</p>
          </div>
        </RoundCard>

        <div className="flex flex-col items-center gap-4">
          <PicoAvatar level={picoLevel} size="lg" />

          {leveledUp ? (
            <div className="flex flex-col items-center gap-2">
              <span className="rounded-full bg-orange-400 px-4 py-1 text-sm font-bold text-white shadow-sm">
                成長しました！
              </span>
              <p className="text-lg font-bold text-foreground">ピコが大きくなった！</p>
              <p className="text-base text-muted">
                Lv.{prevLevel} → Lv.{picoLevel}
              </p>
            </div>
          ) : (
            <p className="text-center text-base text-muted">
              また クイズに チャレンジして ピコを そだてよう！
            </p>
          )}
        </div>

        <GreenButton href="/">おわる</GreenButton>
      </div>
    </main>
  );
}
