import { ArrowDown, ArrowUp } from "lucide-react";

export type SortOrder = "asc" | "desc";

interface SortControlProps {
  order: SortOrder;
  onToggle: () => void;
}

/** "Sort By Name: Asc ↓" control for the Completed tab. */
export function SortControl({ order, onToggle }: SortControlProps) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-2 text-sm text-tone-muted transition-colors hover:text-foreground"
    >
      Sort By Name:
      <span className="flex items-center gap-1 font-semibold capitalize text-brand-redAlt">
        {order}
        {order === "asc" ? (
          <ArrowDown className="h-4 w-4" />
        ) : (
          <ArrowUp className="h-4 w-4" />
        )}
      </span>
    </button>
  );
}
