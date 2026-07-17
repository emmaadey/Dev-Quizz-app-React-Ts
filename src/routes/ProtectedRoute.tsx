import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "@/context/AuthContext";

/** Redirects to /signin when no user session exists. */
export function ProtectedRoute() {
  const { user } = useAuth();

  if (!user) return <Navigate to="/signin" replace />;
  return <Outlet />;
}
