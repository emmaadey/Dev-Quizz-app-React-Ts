import type { Question } from "@/types";
import { cn } from "@/lib/utils";

const LETTERS = ["A", "B", "C", "D"];

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  selectedIndex: number | null;
  onSelect: (optionIndex: number) => void;
}

/** The big question text + A/B/C/D options. */
export function QuestionCard({
  question,
  questionNumber,
  selectedIndex,
  onSelect,
}: QuestionCardProps) {
  return (
    <div className="space-y-8 animate-fade-in" key={question.id}>
      <h2 className="text-2xl font-bold leading-relaxed text-foreground">
        {questionNumber}. {question.text}
      </h2>

      <div className="space-y-4">
        {question.options.map((option, index) => {
          const selected = selectedIndex === index;
          return (
            <button
              key={index}
              onClick={() => onSelect(index)}
              className={cn(
                "flex w-full items-center gap-4 rounded-lg border bg-card p-4 text-left transition-colors",
                selected
                  ? "border-primary ring-1 ring-primary"
                  : "border-border hover:border-tone-slate"
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-sm font-bold",
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground"
                )}
              >
                {LETTERS[index]}
              </span>
              <span className="text-foreground">{option}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
