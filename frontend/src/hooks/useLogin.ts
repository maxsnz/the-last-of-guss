import { useMutation } from "@tanstack/react-query";
import { loginRequest } from "@/api/auth";
import { useAuthStore } from "@/store/auth";
import type { GetApiRequestBody, GetApiResponse } from "@/types/api-helpers";

type LoginRequest = GetApiRequestBody<"post", "/api/auth/login">;
type LoginResponse = GetApiResponse<"post", "/api/auth/login">;

export function useLogin() {
  const setAccessToken = useAuthStore((s) => s.setAccessToken);
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: ({ username, password }: LoginRequest) =>
      loginRequest(username, password),
    onSuccess: (data) => {
      setAccessToken(data.accessToken);
      setUser({
        username: data.username,
        role: data.role,
      });
    },
  });
}
