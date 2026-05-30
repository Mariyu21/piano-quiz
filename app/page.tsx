"use client";

import { useEffect, useState } from "react";
import { GreenButton } from "@/components/green-button";
import { PicoAvatar } from "@/components/pico-avatar";
import { ProgressBar } from "@/components/progress-bar";
import { RoundCard } from "@/components/round-card";
import type { QuizLevel } from "@/data/questions";
import { levelLabels } from "@/lib/quiz-utils";
import { defaultPicoProgress, loadPicoProgress } from "@/lib/pico-progress";

const levels: QuizLevel[] = ["beginner", "intermediate", "advanced"];

export default function HomePage() {
  const [progress, setProgress] = useState(defaultPicoProgress);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setProgress(loadPicoProgress());
    setReady(true);
  }, []);

  if (!ready) {
    return <main className="min-h-dvh bg-background" />;
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-8 bg-background px-5 py-10">
      <header className="flex flex-col items-center gap-2 text-center">
        <p className="text-sm tracking-widest text-accent">🎹 ピアノ教室</p>
        <h1 className="text-3xl font-bold text-foreground">おんがくクイズ</h1>
      </header>

      <div className="flex flex-col items-center gap-4">
        <PicoAvatar level={progress.picoLevel} size="lg" />
        <div className="flex flex-col items-center gap-1">
          <p className="text-xl font-bold text-foreground">ひよこのピコ</p>
          <p className="text-base text-muted">Lv.{progress.picoLevel}</p>
        </div>
        <div className="w-full max-w-xs">
          <ProgressBar value={progress.growthPercent} />
          <p className="mt-2 text-center text-sm text-muted">
            成長度 {progress.growthPercent}%
          </p>
        </div>
      </div>

      <RoundCard className="flex flex-col gap-4">
        <h2 className="text-center text-lg font-bold text-accent">
          レベルを えらんでね ✨
        </h2>
        <div className="flex flex-col gap-3">
          {levels.map((level) => {
            const { title, emoji } = levelLabels[level];
            return (
              <GreenButton key={level} href={`/quiz?level=${level}`}>
                <span className="flex items-center gap-3">
                  <span className="text-2xl">{emoji}</span>
                  <span>{title}</span>
                </span>
              </GreenButton>
            );
          })}
        </div>
      </RoundCard>
    </main>
  );
}
