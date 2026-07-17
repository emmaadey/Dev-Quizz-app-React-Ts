import { QuizCard, LanguageIcon } from "@/components/quiz/QuizCard";
import type { Language, Quiz } from "@/types";
import { LANGUAGE_LABELS } from "@/types";

interface CompletedGroupProps {
  language: Language;
  quizzes: Quiz[];
}

/** Language section on the Completed tab: header, divider, count, cards. */
export function CompletedGroup({ language, quizzes }: CompletedGroupProps) {
  if (quizzes.length === 0) return null;

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-2 text-lg font-medium text-tone-muted">
          <LanguageIcon language={language} className="h-6 w-6 rounded-[5px] text-[9px]" />
          {LANGUAGE_LABELS[language]}
        </span>
        <span aria-hidden className="h-px flex-1 bg-tone-slate/40" />
        <span className="rounded-md bg-tone-badge/30 px-2.5 py-1 text-sm font-semibold text-foreground">
          {quizzes.length}
        </span>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {quizzes.map((quiz) => (
          <QuizCard key={quiz.id} quiz={quiz} deletable />
        ))}
      </div>
    </section>
  );
}
