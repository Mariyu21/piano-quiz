import { redirect } from "next/navigation";
import { ResultScreen } from "@/components/result-screen";
import { isQuizLevel } from "@/lib/quiz-utils";

type ResultPageProps = {
  searchParams: Promise<{ level?: string; score?: string; total?: string }>;
};

export default async function ResultPage({ searchParams }: ResultPageProps) {
  const { level, score: scoreParam, total: totalParam } = await searchParams;

  if (!isQuizLevel(level)) {
    redirect("/");
  }

  const score = Number(scoreParam ?? 0);
  const total = Number(totalParam ?? 5);

  if (Number.isNaN(score) || Number.isNaN(total)) {
    redirect("/");
  }

  return <ResultScreen level={level} score={score} total={total} />;
}
