import { Search } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red">
        <Search className="h-5 w-5 -scale-x-100 text-white" strokeWidth={3.5} />
      </span>
      <span className="text-xl text-foreground">
        <span className="font-extrabold">Dev</span>{" "}
        <span className="font-normal">Quiz</span>
      </span>
    </div>
  );
}
