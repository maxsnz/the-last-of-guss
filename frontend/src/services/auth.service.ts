import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  login,
  logout,
  refreshToken,
  getMe,
} from "@/repositories/auth.repository";
import { useAuthStore } from "@/store/auth";

type LoginFormData = {
  username: string;
  password: string;
};

export function useLoginFlow() {
  const navigate = useNavigate();
  const setAccessToken = useAuthStore((s) => s.setAccessToken);
  const setUser = useAuthStore((s) => s.setUser);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const form = useForm<LoginFormData>({
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    setIsPending(true);
    setError(null);

    try {
      const response = await login(data.username, data.password);

      setAccessToken(response.accessToken);
      setUser({
        username: response.username,
        role: response.role,
      });

      navigate("/rounds");
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Login failed"));
    } finally {
      setIsPending(false);
    }
  });

  const canSubmit = !isPending;

  return {
    form,
    onSubmit,
    isPending,
    canSubmit,
    error,
    isError: error !== null,
  };
}

export function useLogoutFlow() {
  const navigate = useNavigate();
  const logoutClient = useAuthStore((s) => s.logoutClient);
  const [isPending, setIsPending] = useState(false);

  const handleLogout = async () => {
    setIsPending(true);
    try {
      await logout();
      logoutClient();
      navigate("/login");
    } finally {
      setIsPending(false);
    }
  };

  return {
    handleLogout,
    isPending,
  };
}

export function useAuthInit() {
  const { setAccessToken, setUser, logoutClient } = useAuthStore();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const accessToken = await refreshToken();

        if (!accessToken) {
          logoutClient();
          setReady(true);
          return;
        }

        setAccessToken(accessToken);
        const data = await getMe();

        setUser({
          username: data.username,
          role: data.role,
        });
        setReady(true);
      } catch {
        logoutClient();
        setReady(true);
      }
    }

    init();
  }, [setAccessToken, setUser, logoutClient]);

  return ready;
}
