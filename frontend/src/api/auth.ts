import { apiClient } from "./client";

export async function loginRequest(username: string, password: string) {
  const res = await apiClient.fetch("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    throw new Error("Invalid login");
  }

  return res.json();
}

export async function logoutRequest() {
  await apiClient.fetch("/api/auth/logout", { method: "POST" });
}
