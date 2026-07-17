import { LogOut } from "lucide-react";

import { Logo } from "@/components/layout/Logo";
import { SearchBar } from "@/components/layout/SearchBar";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { PointsDisplay } from "@/components/layout/PointsDisplay";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/AuthContext";


export function Navbar() {
  const { user, signOut } = useAuth();
  const initial = user?.name?.trim().charAt(0).toUpperCase() ?? "?";

  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-nav">
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center gap-6 px-6">
        <Logo />

        <div className="flex flex-1 justify-center">
          <SearchBar />
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <span aria-hidden className="h-8 w-px bg-[#3A3A3A]" />
          <PointsDisplay />
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Profile menu"
              className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Avatar>
                <AvatarFallback>{initial}</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <div className="px-3 py-2 text-sm">
                <p className="font-semibold">{user?.name}</p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </div>
              <DropdownMenuItem onClick={signOut} className="text-primary">
                <LogOut className="h-4 w-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
