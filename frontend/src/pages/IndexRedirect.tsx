import { Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth";

export default function IndexRedirect() {
  const user = useAuthStore((s) => s.user);
  return <Navigate to={user ? "/rounds" : "/login"} replace />;
}
