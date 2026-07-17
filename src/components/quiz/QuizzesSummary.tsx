import { Card } from "@/components/ui/card";
import { QuizProgressRing } from "@/components/quiz/QuizProgressRing";
import { useQuiz } from "@/context/QuizContext";

/** Home sidebar: overall completion ring + four stat boxes. */
export function QuizzesSummary() {
  const { summary } = useQuiz();

  const stats = [
    { label: "Correct Answers", value: summary.correctAnswers },
    { label: "Wrong Answers", value: summary.wrongAnswers },
    { label: "Total Questions", value: summary.totalQuestionsAttempted },
    { label: "Accuracy (%)", value: summary.accuracy },
  ];

  return (
    <Card className="flex h-fit flex-col gap-10 p-6">
      <h2 className="text-2xl font-bold text-foreground">Quizzes Summary</h2>

      <div className="flex justify-center">
        <QuizProgressRing
          value={summary.completedCount}
          total={summary.totalQuizzes}
          size={220}
          strokeWidth={16}
          showFraction
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {stats.map(({ label, value }) => (
          <div key={label} className="rounded-lg border bg-card p-4">
            <p className="text-xl font-bold text-foreground">{value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
