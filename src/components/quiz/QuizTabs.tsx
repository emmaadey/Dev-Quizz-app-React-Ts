import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type HomeTab = "completed" | "all";

interface QuizTabsProps {
  active: HomeTab;
  completedCount: number;
  allCount: number;
  onChange: (tab: HomeTab) => void;
}

/** "Completed Quizzes [n]  |  All Quizzes [n]" tab switcher. */
export function QuizTabs({ active, completedCount, allCount, onChange }: QuizTabsProps) {
  const tabs: { key: HomeTab; label: string; count: number }[] = [
    { key: "completed", label: "Completed Quizzes", count: completedCount },
    { key: "all", label: "All Quizzes", count: allCount },
  ];

  return (
    <div className="flex flex-wrap items-center gap-10">
      {tabs.map(({ key, label, count }) => {
        const isActive = active === key;
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={cn(
              "flex items-center gap-3 text-lg transition-colors",
              isActive
                ? "font-bold text-brand-redAlt"
                : "font-medium text-tone-muted hover:text-foreground"
            )}
          >
            {label}
            <Badge variant={isActive ? "default" : "secondary"} className="text-sm">
              {count}
            </Badge>
          </button>
        );
      })}
    </div>
  );
}
