import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

import { useLocalStorage } from "@/hooks/useLocalStorage";
import { QUIZZES } from "@/data/quizzes";
import { percent, POINTS_PER_CORRECT } from "@/lib/utils";
import type { QuizResult } from "@/types";

interface QuizSummary {
  completedCount: number;
  totalQuizzes: number;
  completionPercent: number;
  correctAnswers: number;
  wrongAnswers: number;
  totalQuestionsAttempted: number;
  accuracy: number;
  points: number;
}

interface QuizContextValue {
  results: Record<string, QuizResult>;
  saveResult: (result: QuizResult) => void;
  /** Trash icon on completed cards — resets the quiz back to unattempted. */
  deleteResult: (quizId: string) => void;
  summary: QuizSummary;
  /** Navbar search query, filters quiz cards on Home. */
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const QuizContext = createContext<QuizContextValue | undefined>(undefined);

export function QuizProvider({ children }: { children: ReactNode }) {
  const [results, setResults] = useLocalStorage<Record<string, QuizResult>>(
    "dev-quiz:results",
    {}
  );
  const [searchQuery, setSearchQuery] = useState("");

  const saveResult = (result: QuizResult) =>
    setResults((prev) => ({ ...prev, [result.quizId]: result }));

  const deleteResult = (quizId: string) =>
    setResults((prev) => {
      const next = { ...prev };
      delete next[quizId];
      return next;
    });

  const summary = useMemo<QuizSummary>(() => {
    const all = Object.values(results);
    const correctAnswers = all.reduce((sum, r) => sum + r.correct, 0);
    const wrongAnswers = all.reduce((sum, r) => sum + r.wrong, 0);
    const totalQuestionsAttempted = all.reduce((sum, r) => sum + r.total, 0);

    return {
      completedCount: all.length,
      totalQuizzes: QUIZZES.length,
      completionPercent: percent(all.length, QUIZZES.length),
      correctAnswers,
      wrongAnswers,
      totalQuestionsAttempted,
      accuracy: percent(correctAnswers, totalQuestionsAttempted),
      points: correctAnswers * POINTS_PER_CORRECT,
    };
  }, [results]);

  return (
    <QuizContext.Provider
      value={{ results, saveResult, deleteResult, summary, searchQuery, setSearchQuery }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used within a QuizProvider");
  return ctx;
}
