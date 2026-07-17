import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

interface QuizNavigationProps {
  currentIndex: number;
  totalQuestions: number;
  /** Submit is only enabled once every question has been attempted. */
  canSubmit: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

/** Previous / next arrows + Submit Answer button. */
export function QuizNavigation({
  currentIndex,
  totalQuestions,
  canSubmit,
  onPrev,
  onNext,
  onSubmit,
}: QuizNavigationProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={onPrev}
          disabled={currentIndex === 0}
          aria-label="Previous question"
          className="rounded-lg"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={onNext}
          disabled={currentIndex === totalQuestions - 1}
          aria-label="Next question"
          className="rounded-lg"
        >
          <ArrowRight className="h-5 w-5" />
        </Button>
        <span className="text-sm text-muted-foreground">
          Question {currentIndex + 1} of {totalQuestions}
        </span>
      </div>

      <Button onClick={onSubmit} disabled={!canSubmit} className="rounded-lg px-8">
        Submit Answer
      </Button>
    </div>
  );
}
