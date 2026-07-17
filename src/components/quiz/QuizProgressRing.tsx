import { percent } from "@/lib/utils";

interface QuizProgressRingProps {
  value: number;
  total: number;
  /** Ring diameter in pixels. */
  size?: number;
  strokeWidth?: number;
  /** Shows "value/total" under the percentage (summary sidebar style). */
  showFraction?: boolean;
}

/**
 * Circular progress ring — white track, red progress arc,
 * red percentage in the center.
 */
export function QuizProgressRing({
  value,
  total,
  size = 200,
  strokeWidth = 14,
  showFraction = false,
}: QuizProgressRingProps) {
  const pct = percent(value, total);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center"
      role="img"
      aria-label={`${pct}% complete`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F4F4F4"
          strokeWidth={strokeWidth}
          className="dark:stroke-[#F4F4F4] stroke-[#D8DEE9]"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F2362F"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-500"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span
          className="font-bold text-brand-redAlt"
          style={{ fontSize: size / 4.5 }}
        >
          {pct}%
        </span>
        {showFraction && (
          <span className="text-sm text-muted-foreground">
            {value}/{total}
          </span>
        )}
      </div>
    </div>
  );
}
