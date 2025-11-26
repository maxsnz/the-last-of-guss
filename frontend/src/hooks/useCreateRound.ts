import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import type { GetApiResponse } from "@/types/api-helpers";

type CreateRoundResponse = GetApiResponse<"post", "/api/rounds">;

export function useCreateRound() {
  const qc = useQueryClient();

  return useMutation<CreateRoundResponse>({
    mutationFn: async () => {
      const res = await apiClient.fetch("/api/rounds", {
        method: "POST",
      });

      if (!res.ok) throw new Error("Ошибка создания раунда");
      return res.json();
    },

    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["/api/rounds"] });
    },
  });
}
