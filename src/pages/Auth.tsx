import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { KeyRound, UserRound } from "lucide-react";

import { AuthCard } from "@/components/auth/AuthCard";
import { AuthInput } from "@/components/auth/AuthInput";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

type AuthMode = "signin" | "signup";

interface FieldErrors {
  name?: string;
  email?: string;
  password?: string;
  form?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Sign In and Sign Up live in this single page — a `mode` state
 * conditionally renders the fields, copy, and submit behavior.
 */
export default function Auth() {
  const { user, signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [mode, setMode] = useState<AuthMode>(
    location.pathname === "/signup" ? "signup" : "signin"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  // Keep mode in sync when the route changes (/signin <-> /signup).
  useEffect(() => {
    setMode(location.pathname === "/signup" ? "signup" : "signin");
    setErrors({});
  }, [location.pathname]);

  // Already signed in? Straight to the dashboard.
  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  const isSignUp = mode === "signup";

  const validate = (): boolean => {
    const next: FieldErrors = {};

    if (isSignUp && !name.trim()) next.name = "Name is required";
    if (!email.trim()) next.email = "Email is required";
    else if (!EMAIL_REGEX.test(email)) next.email = "Enter a valid email address";
    if (!password) next.password = "Password is required";
    else if (isSignUp && password.length < 6)
      next.password = "Password must be at least 6 characters";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const outcome = isSignUp
      ? signUp({ name: name.trim(), email: email.trim(), password })
      : signIn(email.trim(), password);

    if (!outcome.ok) {
      setErrors({ form: outcome.error });
      return;
    }
    navigate("/", { replace: true });
  };

  return (
    <AuthCard
      toggle={
        <Link
          to={isSignUp ? "/signin" : "/signup"}
          className="text-sm font-semibold text-brand-redAlt hover:underline"
        >
          {isSignUp ? "Sign In" : "Sign Up"}
        </Link>
      }
    >
      <div className="mt-8 flex flex-col items-center gap-3 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-maroon">
          {isSignUp ? (
            <UserRound className="h-7 w-7 text-brand-redAlt" />
          ) : (
            <KeyRound className="h-7 w-7 text-brand-redAlt" />
          )}
        </span>
        <h1 className="text-2xl font-bold text-white">
          {isSignUp ? "Create your account" : "Welcome back"}
        </h1>
        <p className="text-sm text-tone-muted">
          {isSignUp
            ? "Sign up to start playing developer quizzes"
            : "Sign in to continue your quiz journey"}
        </p>
      </div>

      <form
        className="mt-8 space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        {isSignUp && (
          <AuthInput
            id="name"
            label="Name"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
            autoComplete="name"
          />
        )}
        <AuthInput
          id="email"
          label="Email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          autoComplete="email"
        />
        <AuthInput
          id="password"
          label={isSignUp ? "Create Password" : "Password"}
          type="password"
          placeholder={isSignUp ? "Create a password" : "Enter your password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete={isSignUp ? "new-password" : "current-password"}
        />

        {errors.form && (
          <p className="text-sm font-medium text-brand-redAlt">{errors.form}</p>
        )}

        <div className="flex justify-end pt-2">
          <Button type="submit" className="rounded-lg px-8">
            Continue
          </Button>
        </div>
      </form>
    </AuthCard>
  );
}
