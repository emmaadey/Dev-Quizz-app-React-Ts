import type { ReactNode } from "react";

import { Logo } from "@/components/layout/Logo";

interface AuthCardProps {
  /** Link on the right of the logo that toggles between sign in / sign up. */
  toggle: ReactNode;
  children: ReactNode;
}

/** Near-black card centered on the full-screen red background. */
export function AuthCard({ toggle, children }: AuthCardProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-red p-4">
      <div className="w-full max-w-md rounded-xl bg-[#0A0A0A] p-8 shadow-2xl animate-fade-in">
        <div className="flex items-center justify-between">
          <Logo />
          {toggle}
        </div>
        {children}
      </div>
    </main>
  );
}
