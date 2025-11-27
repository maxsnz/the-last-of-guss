import { useMutation } from "@tanstack/react-query";
import { fetchJson } from "@/api/helpers";
import { apiClient } from "@/api/client";
import type { GetApiRequestBody, GetApiResponse } from "@/types/api-helpers";

type LoginRequest = GetApiRequestBody<"post", "/api/auth/login">;
type LoginResponse = GetApiResponse<"post", "/api/auth/login">;

export async function login(username: string, password: string) {
  return fetchJson<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
    headers: { "Content-Type": "application/json" },
  });
}

export async function logout() {
  await apiClient.fetch("/api/auth/logout", { method: "POST" });
}

export async function refreshToken() {
  return apiClient.refreshToken();
}

export async function getMe() {
  return fetchJson<GetApiResponse<"get", "/api/auth/me">>("/api/auth/me");
}

export function useLoginRepository() {
  return useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: ({ username, password }: LoginRequest) =>
      login(username, password),
  });
}
