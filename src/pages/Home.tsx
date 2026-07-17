import { useMemo, useState } from "react";

import { Navbar } from "@/components/layout/Navbar";
import { QuizTabs, type HomeTab } from "@/components/quiz/QuizTabs";
import { LanguageTabs } from "@/components/quiz/LanguageTabs";
import { DifficultyBadge } from "@/components/quiz/DifficultyBadge";
import { QuizCard } from "@/components/quiz/QuizCard";
import { CompletedGroup } from "@/components/quiz/CompletedGroup";
import { QuizzesSummary } from "@/components/quiz/QuizzesSummary";
import { SortControl, type SortOrder } from "@/components/quiz/SortControl";
import { QUIZZES } from "@/data/quizzes";
import { useQuiz } from "@/context/QuizContext";
import type { Difficulty, Language } from "@/types";
import { LANGUAGE_LABELS } from "@/types";

const DIFFICULTIES: Difficulty[] = ["Beginner", "Intermediate", "Advanced"];
const LANGUAGES = Object.keys(LANGUAGE_LABELS) as Language[];

const LANGUAGE_HEROES: Record<Language, string> = {
  javascript: "Sharpen your JavaScript skills — from everyday syntax to the event loop.",
  typescript: "Level up your TypeScript — types, generics, and everything in between.",
  python: "Prove your Python knowledge — from basics to meta classes.",
  golang: "Master Go — go routines, channels, and idiomatic patterns.",
};

export default function Home() {
  const { results, summary, searchQuery } = useQuiz();
  const [tab, setTab] = useState<HomeTab>("all");
  const [language, setLanguage] = useState<Language>("javascript");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  // Navbar search filters every view by quiz title.
  const searched = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return QUIZZES;
    return QUIZZES.filter((quiz) => quiz.title.toLowerCase().includes(query));
  }, [searchQuery]);

  const completedQuizzes = useMemo(
    () => searched.filter((quiz) => results[quiz.id]),
    [searched, results]
  );

  const languageQuizzes = searched.filter((quiz) => quiz.language === language);

  const sortedCompleted = useMemo(() => {
    const copy = [...completedQuizzes].sort((a, b) =>
      sortOrder === "asc"
        ? a.title.localeCompare(b.title)
        : b.title.localeCompare(a.title)
    );
    return copy;
  }, [completedQuizzes, sortOrder]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto grid max-w-[1600px] gap-8 p-6 lg:grid-cols-[1fr_380px]">
        <section className="space-y-8">
          <QuizTabs
            active={tab}
            completedCount={summary.completedCount}
            allCount={QUIZZES.length}
            onChange={setTab}
          />

          {tab === "all" ? (
            <>
              <LanguageTabs active={language} onChange={setLanguage} />

              <p className="max-w-2xl text-lg text-tone-muted">
                {LANGUAGE_HEROES[language]}
              </p>

              {DIFFICULTIES.map((difficulty) => {
                const quizzes = languageQuizzes.filter(
                  (quiz) => quiz.difficulty === difficulty
                );
                if (quizzes.length === 0) return null;

                return (
                  <section key={difficulty} className="space-y-6">
                    <DifficultyBadge
                      difficulty={difficulty}
                      withLabel
                      className="text-base"
                    />
                    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                      {quizzes.map((quiz) => (
                        <QuizCard key={quiz.id} quiz={quiz} />
                      ))}
                    </div>
                  </section>
                );
              })}

              {languageQuizzes.length === 0 && (
                <p className="text-tone-muted">
                  No quizzes match your search. Try a different name.
                </p>
              )}
            </>
          ) : (
            <>
              <div className="flex justify-end">
                <SortControl
                  order={sortOrder}
                  onToggle={() =>
                    setSortOrder((o) => (o === "asc" ? "desc" : "asc"))
                  }
                />
              </div>

              {sortedCompleted.length === 0 ? (
                <p className="text-tone-muted">
                  You haven't completed any quizzes yet. Play one from the All
                  Quizzes tab to see it here.
                </p>
              ) : (
                LANGUAGES.map((lang) => (
                  <CompletedGroup
                    key={lang}
                    language={lang}
                    quizzes={sortedCompleted.filter(
                      (quiz) => quiz.language === lang
                    )}
                  />
                ))
              )}
            </>
          )}
        </section>

        <QuizzesSummary />
      </main>
    </div>
  );
}
