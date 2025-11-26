import { useMutation } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import type { GetApiResponse } from "@/types/api-helpers";

type TapResponse = GetApiResponse<"post", "/api/rounds/{id}/tap">;

export function useTap(roundId: string) {
  return useMutation<TapResponse>({
    mutationFn: async () => {
      const res = await apiClient.fetch(`/api/rounds/${roundId}/tap`, {
        method: "POST",
      });

      if (!res.ok) throw new Error("Tap failed");
      return res.json();
    },
  });
}
