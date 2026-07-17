import { CircleAlert } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface AuthInputProps extends React.ComponentProps<"input"> {
  label: string;
  error?: string;
}

/** Labelled input with inline validation error, styled for the auth card. */
export function AuthInput({ label, error, id, className, ...props }: AuthInputProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-white">
        {label}
      </label>
      <Input
        id={id}
        aria-invalid={Boolean(error)}
        className={cn(
          "h-11 border-brand-red/70 bg-[#111111] text-white placeholder:text-tone-placeholder focus-visible:ring-brand-red",
          error && "border-brand-red ring-1 ring-brand-red",
          className
        )}
        {...props}
      />
      {error && (
        <p className="flex items-center gap-2 text-sm text-brand-redAlt">
          <CircleAlert className="h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
