import type { Language } from "@/types";
import { LANGUAGE_LABELS } from "@/types";
import { cn } from "@/lib/utils";

const LANGUAGE_ICON_COLORS: Record<Language, string> = {
  javascript: "bg-lang-js text-black",
  typescript: "bg-lang-ts text-white",
  python: "bg-lang-py text-white",
  golang: "bg-lang-go text-white",
};

interface LanguageTabsProps {
  active: Language;
  onChange: (language: Language) => void;
}

/** Javascript | Typescript | Python | Go Lang pill switcher. */
export function LanguageTabs({ active, onChange }: LanguageTabsProps) {
  const languages = Object.keys(LANGUAGE_LABELS) as Language[];

  return (
    <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border bg-background/40 p-1 dark:bg-black/40">
      {languages.map((language) => {
        const isActive = active === language;
        return (
          <button
            key={language}
            onClick={() => onChange(language)}
            className={cn(
              "flex items-center gap-2 rounded-md px-4 py-2 text-sm transition-colors",
              isActive
                ? "bg-white font-semibold text-black shadow-sm"
                : "text-tone-inactive hover:text-foreground"
            )}
          >
            <span
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded-[4px] text-[9px] font-bold",
                LANGUAGE_ICON_COLORS[language]
              )}
            >
              {language === "golang" ? "Go" : language.slice(0, 2).toUpperCase()}
            </span>
            {LANGUAGE_LABELS[language]}
          </button>
        );
      })}
    </div>
  );
}
