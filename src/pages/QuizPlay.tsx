import { useMemo, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";

import { Navbar } from "@/components/layout/Navbar";
import { LanguageIcon } from "@/components/quiz/QuizCard";
import { DifficultyBadge } from "@/components/quiz/DifficultyBadge";
import { QuestionCard } from "@/components/quiz/QuestionCard";
import { QuestionsList } from "@/components/quiz/QuestionsList";
import { QuizNavigation } from "@/components/quiz/QuizNavigation";
import { QuizProgressRing } from "@/components/quiz/QuizProgressRing";
import { ResultsModal } from "@/components/quiz/ResultsModal";
import { getQuizById } from "@/data/quizzes";
import { useQuiz } from "@/context/QuizContext";
import type { QuizResult } from "@/types";

export default function QuizPlay() {
  const { quizId } = useParams<{ quizId: string }>();
  const navigate = useNavigate();
  const { saveResult } = useQuiz();

  const quiz = useMemo(() => (quizId ? getQuizById(quizId) : undefined), [quizId]);

  const [currentIndex, setCurrentIndex] = useState(0);
  /** questionId -> chosen option index */
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<QuizResult | null>(null);

  if (!quiz) return <Navigate to="/" replace />;

  const questions = quiz.questions;
  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;

  const selectOption = (optionIndex: number) =>
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));

  const handleSubmit = () => {
    if (!allAnswered) return;

    const correct = questions.reduce(
      (count, question) =>
        answers[question.id] === question.correctIndex ? count + 1 : count,
      0
    );
    const total = questions.length;
    const quizResult: QuizResult = {
      quizId: quiz.id,
      correct,
      wrong: total - correct,
      total,
      score: Math.round((correct / total) * 100),
      completedAt: Date.now(),
    };

    // Persist immediately so Home, the summary, and points update at once.
    saveResult(quizResult);
    setResult(quizResult);
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-[1600px] space-y-8 p-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <LanguageIcon language={quiz.language} />
            <div>
              <h1 className="text-2xl font-bold text-foreground">{quiz.title}</h1>
              <DifficultyBadge difficulty={quiz.difficulty} className="mt-1" />
            </div>
          </div>

          <QuizProgressRing
            value={answeredCount}
            total={questions.length}
            size={88}
            strokeWidth={8}
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <section className="space-y-10">
            <QuestionCard
              question={currentQuestion}
              questionNumber={currentIndex + 1}
              selectedIndex={answers[currentQuestion.id] ?? null}
              onSelect={selectOption}
            />

            <QuizNavigation
              currentIndex={currentIndex}
              totalQuestions={questions.length}
              canSubmit={allAnswered}
              onPrev={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              onNext={() =>
                setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))
              }
              onSubmit={handleSubmit}
            />
          </section>

          <QuestionsList
            questions={questions}
            currentIndex={currentIndex}
            answers={answers}
            onJump={setCurrentIndex}
          />
        </div>
      </main>

      <ResultsModal
        open={Boolean(result)}
        quizTitle={quiz.title}
        result={result}
        onRestart={handleRestart}
        onContinue={() => navigate("/")}
      />
    </div>
  );
}
