import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/store/auth";

export default function PublicLayout() {
  const user = useAuthStore((s) => s.user);

  if (user) {
    return <Navigate to="/rounds" replace />;
  }

  return <Outlet />;
}
