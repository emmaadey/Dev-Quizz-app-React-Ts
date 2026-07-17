export type Language = "javascript" | "typescript" | "python" | "golang";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface Question {
  id: string;
  text: string;
  options: string[];
  /** Index (0–3) of the correct option. */
  correctIndex: number;
}

export interface Quiz {
  id: string;
  title: string;
  language: Language;
  difficulty: Difficulty;
  questions: Question[];
}

/** Stored result for a completed quiz. */
export interface QuizResult {
  quizId: string;
  correct: number;
  wrong: number;
  total: number;
  /** Score percentage, 0–100. */
  score: number;
  completedAt: number;
}

export interface User {
  name: string;
  email: string;
  password: string;
}

export type ThemeMode = "light" | "dark" | "system";

export const LANGUAGE_LABELS: Record<Language, string> = {
  javascript: "Javascript",
  typescript: "Typescript",
  python: "Python",
  golang: "Go Lang",
};
