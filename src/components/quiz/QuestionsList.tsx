import { Check } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Question } from "@/types";
import { cn } from "@/lib/utils";

interface QuestionsListProps {
  questions: Question[];
  currentIndex: number;
  answers: Record<string, number>;
  onJump: (index: number) => void;
}

/** Sidebar list of all quiz questions with answered checkmarks. */
export function QuestionsList({
  questions,
  currentIndex,
  answers,
  onJump,
}: QuestionsListProps) {
  return (
    <Card className="h-fit p-6">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-lg font-bold text-foreground">Quiz Questions List</h3>
        <Badge className="text-sm">{questions.length}</Badge>
      </div>

      <ol className="space-y-3">
        {questions.map((question, index) => {
          const isCurrent = index === currentIndex;
          const isAnswered = answers[question.id] !== undefined;

          return (
            <li key={question.id}>
              <button
                onClick={() => onJump(index)}
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm transition-colors",
                  isCurrent
                    ? "border-primary text-foreground"
                    : "border-border text-tone-muted hover:border-tone-slate"
                )}
              >
                <span className="flex-1 truncate">
                  {index + 1}. {question.text}
                </span>
                {isAnswered && (
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-difficulty-beginner">
                    <Check className="h-3 w-3 text-white" strokeWidth={3} />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
