import { Flag, Play, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { DifficultyBadge } from "@/components/quiz/DifficultyBadge";
import { useQuiz } from "@/context/QuizContext";
import type { Language, Quiz } from "@/types";
import { cn } from "@/lib/utils";

/** Small language monogram used on quiz cards and quiz headers. */
export function LanguageIcon({
  language,
  className,
}: {
  language: Language;
  className?: string;
}) {
  const monogram: Record<Language, string> = {
    javascript: "JS",
    typescript: "TS",
    python: "Py",
    golang: "Go",
  };

  return (
    <span
      className={cn(
        "flex h-11 w-11 items-center justify-center rounded-lg bg-brand-maroon text-sm font-bold text-brand-redAlt",
        className
      )}
    >
      {monogram[language]}
    </span>
  );
}

interface QuizCardProps {
  quiz: Quiz;
  /** Shows the delete (trash) icon — used on the Completed tab. */
  deletable?: boolean;
}

export function QuizCard({ quiz, deletable = false }: QuizCardProps) {
  const navigate = useNavigate();
  const { results, deleteResult } = useQuiz();

  const result = results[quiz.id];
  const completed = Boolean(result);
  const score = result?.score ?? 0;

  return (
    <Card className="relative flex flex-col gap-5 p-6 animate-fade-in">
      {deletable && completed && (
        <button
          onClick={() => deleteResult(quiz.id)}
          aria-label={`Delete ${quiz.title} result`}
          className="absolute right-4 top-4 text-muted-foreground transition-colors hover:text-primary"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      )}

      <div className="flex items-center gap-3">
        <LanguageIcon language={quiz.language} />
        <div>
          <h3 className="pr-6 font-bold leading-snug text-foreground">
            {quiz.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {quiz.questions.length} Questions
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold text-foreground">Score</span>
        <Progress value={score} className="flex-1" />
        <span className="text-sm font-bold text-foreground">{score}%</span>
      </div>

      <div className="mt-auto flex items-end justify-between gap-3">
        <div className="flex flex-col gap-3">
          <DifficultyBadge difficulty={quiz.difficulty} />
          {completed && (
            <span className="inline-flex w-fit items-center gap-2 rounded-md border border-primary/60 bg-primary/5 px-3 py-1.5 text-sm font-medium text-brand-redAlt">
              <Flag className="h-3.5 w-3.5" />
              Completed
            </span>
          )}
        </div>
        <Button onClick={() => navigate(`/quiz/${quiz.id}`)} className="rounded-lg">
          <Play className="h-4 w-4 fill-current" />
          {completed ? "Replay" : "Play"}
        </Button>
      </div>
    </Card>
  );
}
