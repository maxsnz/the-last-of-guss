import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/auth";
import { apiClient } from "@/api/client";

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const { setAccessToken, setUser, logoutClient } = useAuthStore();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const accessToken = await apiClient.refreshToken();

        if (!accessToken) {
          logoutClient();
          setReady(true);
          return;
        }

        setAccessToken(accessToken);

        const res = await apiClient.fetch("/api/auth/me");

        if (!res.ok) {
          logoutClient();
          setReady(true);
          return;
        }

        const data = await res.json();
        const user = {
          username: data.username,
          role: data.role,
        };

        setUser(user);
        setReady(true);
      } catch {
        logoutClient();
        setReady(true);
      }
    }

    init();
  }, [setAccessToken, setUser, logoutClient]);

  if (!ready) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return <>{children}</>;
}
