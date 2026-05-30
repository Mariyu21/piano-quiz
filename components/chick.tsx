import type { ChickStage } from "@/lib/quiz-utils";
import { chickMessages } from "@/lib/quiz-utils";

type ChickProps = {
  stage?: ChickStage;
  size?: "sm" | "md" | "lg";
  showMessage?: boolean;
};

const sizeClasses = {
  sm: "text-6xl",
  md: "text-8xl",
  lg: "text-9xl",
};

export function Chick({ stage = "baby", size = "md", showMessage = false }: ChickProps) {
  const { emoji, message } = chickMessages[stage];

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className={`flex size-40 items-center justify-center rounded-full border-4 border-yellow-300/30 bg-yellow-100/10 ${sizeClasses[size]}`}
        aria-hidden
      >
        {emoji}
      </div>
      {showMessage ? (
        <p className="max-w-xs text-center text-lg leading-relaxed text-zinc-200">{message}</p>
      ) : null}
    </div>
  );
}
