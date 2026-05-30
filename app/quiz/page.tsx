import { redirect } from "next/navigation";
import { isQuizLevel } from "@/lib/quiz-utils";
import { QuizScreen } from "./quiz-screen";

type QuizPageProps = {
  searchParams: Promise<{ level?: string }>;
};

export default async function QuizPage({ searchParams }: QuizPageProps) {
  const { level } = await searchParams;

  if (!isQuizLevel(level)) {
    redirect("/");
  }

  return <QuizScreen level={level} />;
}
