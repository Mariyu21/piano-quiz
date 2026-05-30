"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { RoundCard } from "@/components/round-card";
import { questionsByLevel, type QuizLevel } from "@/data/questions";
import { shuffleQuestion, type ShuffledQuestion } from "@/lib/quiz-utils";

type QuizScreenProps = {
  level: QuizLevel;
};

export function QuizScreen({ level }: QuizScreenProps) {
  const router = useRouter();

  const shuffledQuestions = useMemo<ShuffledQuestion[]>(
    () => questionsByLevel[level].map(shuffleQuestion),
    [level],
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const scoreRef = useRef(0);

  const current = shuffledQuestions[currentIndex];
  const total = shuffledQuestions.length;
  const isAnswered = selectedIndex !== null;
  const isLast = currentIndex + 1 >= total;

  function handleSelect(index: number) {
    if (isAnswered) return;
    setSelectedIndex(index);
    if (index === current.shuffledAnswerIndex) {
      scoreRef.current += 1;
    }
  }

  function goNext() {
    if (isLast) {
      router.push(`/result?level=${level}&score=${scoreRef.current}&total=${total}`);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedIndex(null);
  }

  useEffect(() => {
    if (!isAnswered) return;
    const timer = window.setTimeout(goNext, 1600);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAnswered, currentIndex]);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-8 bg-background px-5 py-10">
      <p className="text-center text-sm font-medium text-muted">
        問題 {currentIndex + 1} / {total}
      </p>

      <RoundCard className="flex flex-col items-center gap-6 bg-amber-50/50 py-8">
        <p className="text-center text-lg font-bold leading-relaxed text-foreground">
          🎵 {current.question}
        </p>
        <p className="text-8xl leading-none text-foreground" aria-hidden>
          {current.symbol}
        </p>
      </RoundCard>

      <div className="flex flex-col gap-3">
        {current.shuffledOptions.map((option, index) => {
          const isCorrectOption = index === current.shuffledAnswerIndex;
          const isSelected = index === selectedIndex;

          let optionStyle =
            "border-option-border bg-option text-foreground hover:border-accent/40 hover:bg-amber-50";

          if (isAnswered) {
            if (isCorrectOption) {
              optionStyle = "border-accent bg-[var(--correct)] text-foreground";
            } else if (isSelected) {
              optionStyle = "border-orange-300 bg-[var(--wrong)] text-muted";
            } else {
              optionStyle = "border-option-border bg-option/50 text-muted/60";
            }
          }

          const label = isAnswered && isCorrectOption ? `✅ ${option}` : option;

          return (
            <button
              key={index}
              type="button"
              disabled={isAnswered}
              onClick={() => handleSelect(index)}
              className={`min-h-14 rounded-2xl border-2 px-5 text-base font-bold shadow-sm transition-all active:scale-[0.98] disabled:cursor-default ${optionStyle}`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {isAnswered ? (
        <RoundCard className="animate-pop-in border-accent/20 bg-accent/5 py-4">
          <p className="text-center text-sm leading-relaxed text-muted">
            {current.explanation}
          </p>
        </RoundCard>
      ) : null}
    </main>
  );
}
