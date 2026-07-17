import { Coins } from "lucide-react";
import { useQuiz } from "@/context/QuizContext";

export function PointsDisplay() {
  const { summary } = useQuiz();

  return (
    <div className="flex items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-maroon">
        <Coins className="h-4 w-4 text-brand-redAlt" />
      </span>
      <span className="font-semibold text-foreground">{summary.points}</span>
      <span className="font-semibold text-brand-redAlt">Points</span>
    </div>
  );
}
