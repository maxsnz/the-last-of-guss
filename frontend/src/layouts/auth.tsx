import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/store/auth";

export function ProtectedRoute() {
  const user = useAuthStore((s) => s.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export function PublicRoute() {
  const user = useAuthStore((s) => s.user);

  if (user) {
    return <Navigate to="/rounds" replace />;
  }

  return <Outlet />;
}

export function RootRedirect() {
  const user = useAuthStore((s) => s.user);
  return <Navigate to={user ? "/rounds" : "/login"} replace />;
}
