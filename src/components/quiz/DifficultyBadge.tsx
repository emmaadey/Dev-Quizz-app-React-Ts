import { Gauge } from "lucide-react";

import type { Difficulty } from "@/types";
import { cn } from "@/lib/utils";

const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  Beginner: "text-difficulty-beginner",
  Intermediate: "text-difficulty-intermediate",
  Advanced: "text-difficulty-advanced",
};

interface DifficultyBadgeProps {
  difficulty: Difficulty;
  /** Renders the "Difficulty :" prefix used in section headers. */
  withLabel?: boolean;
  className?: string;
}

export function DifficultyBadge({
  difficulty,
  withLabel = false,
  className,
}: DifficultyBadgeProps) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-sm", className)}>
      <Gauge className="h-4 w-4 text-[#CFCFCF]" />
      {withLabel && <span className="font-bold text-foreground">Difficulty :</span>}
      <span className={cn("font-medium", DIFFICULTY_COLORS[difficulty])}>
        {difficulty}
      </span>
    </span>
  );
}
