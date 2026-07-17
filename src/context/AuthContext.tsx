import { createContext, useContext, type ReactNode } from "react";

import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { User } from "@/types";

interface AuthContextValue {
  user: User | null;
  signUp: (user: User) => { ok: true } | { ok: false; error: string };
  signIn: (
    email: string,
    password: string
  ) => { ok: true } | { ok: false; error: string };
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // All registered accounts (local-only demo auth).
  const [users, setUsers] = useLocalStorage<User[]>("dev-quiz:users", []);
  // The active session.
  const [user, setUser] = useLocalStorage<User | null>("dev-quiz:user", null);

  const signUp: AuthContextValue["signUp"] = (newUser) => {
    const exists = users.some(
      (u) => u.email.toLowerCase() === newUser.email.toLowerCase()
    );
    if (exists) {
      return { ok: false, error: "An account with this email already exists" };
    }
    setUsers([...users, newUser]);
    setUser(newUser);
    return { ok: true };
  };

  const signIn: AuthContextValue["signIn"] = (email, password) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (!found) {
      return { ok: false, error: "No account found with this email" };
    }
    if (found.password !== password) {
      return { ok: false, error: "Incorrect password" };
    }
    setUser(found);
    return { ok: true };
  };

  const signOut = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
