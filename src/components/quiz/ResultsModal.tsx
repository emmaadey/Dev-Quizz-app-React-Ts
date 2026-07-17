import { Check, Coins, ThumbsDown, ThumbsUp, Trophy, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { POINTS_PER_CORRECT } from "@/lib/utils";
import type { QuizResult } from "@/types";

interface ResultsModalProps {
  open: boolean;
  quizTitle: string;
  result: QuizResult | null;
  onRestart: () => void;
  onContinue: () => void;
}

function reaction(score: number) {
  if (score >= 80) {
    return { icon: Trophy, title: "Excellent Work!" };
  }
  if (score >= 50) {
    return { icon: ThumbsUp, title: "Great Job!" };
  }
  return { icon: ThumbsDown, title: "Needs Improvement!" };
}

/** Shown immediately after Submit Answer. */
export function ResultsModal({
  open,
  quizTitle,
  result,
  onRestart,
  onContinue,
}: ResultsModalProps) {
  if (!result) return null;

  const { icon: Icon, title } = reaction(result.score);
  const points = result.correct * POINTS_PER_CORRECT;

  return (
    <Dialog open={open}>
      <DialogContent
        className="max-w-md"
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-maroon">
            <Icon className="h-8 w-8 text-brand-redAlt" />
          </span>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{quizTitle}</DialogDescription>
        </div>

        <div className="mt-4 rounded-lg border bg-background/40 p-5 dark:bg-black/30">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-foreground">Quiz Results</h4>
            <span className="flex items-center gap-2 font-semibold text-brand-redAlt">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-maroon">
                <Coins className="h-4 w-4" />
              </span>
              +{points}
            </span>
          </div>

          <p className="mt-3 text-sm text-muted-foreground">
            Your score:{" "}
            <span className="font-bold text-foreground">{result.score}%</span>
          </p>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-difficulty-beginner">
                <Check className="h-4 w-4 text-white" strokeWidth={3} />
              </span>
              <div>
                <p className="font-bold text-foreground">{result.correct}</p>
                <p className="text-xs text-muted-foreground">Correct</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-red">
                <X className="h-4 w-4 text-white" strokeWidth={3} />
              </span>
              <div>
                <p className="font-bold text-foreground">{result.wrong}</p>
                <p className="text-xs text-muted-foreground">Wrong</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <Button variant="secondary" onClick={onRestart} className="flex-1">
            Restart The Quiz
          </Button>
          <Button onClick={onContinue} className="flex-1">
            Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
