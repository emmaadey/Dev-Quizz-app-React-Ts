import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { useQuiz } from "@/context/QuizContext";

export function SearchBar() {
  const { searchQuery, setSearchQuery } = useQuiz();

  return (
    <div className="relative w-full max-w-md">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8A8A8A]" />
      <Input
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search quiz..."
        className="h-11 rounded-lg border-input bg-surface-input pl-12"
        aria-label="Search quiz"
      />
    </div>
  );
}
