import { useMutation } from "@tanstack/react-query";
import { logoutRequest } from "@/api/auth";
import { useAuthStore } from "@/store/auth";
import type { GetApiResponse } from "@/types/api-helpers";

type LogoutResponse = GetApiResponse<"post", "/api/auth/logout">;

export function useLogout() {
  const logoutClient = useAuthStore((s) => s.logoutClient);

  return useMutation<LogoutResponse>({
    mutationFn: logoutRequest,
    onSettled: () => {
      logoutClient();
    },
  });
}
