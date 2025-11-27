import { useMutation } from "@tanstack/react-query";
import { fetchJson } from "@/api/helpers";
import type { GetApiResponse } from "@/types/api-helpers";

type TapResponse = GetApiResponse<"post", "/api/rounds/{id}/tap">;

export async function tap(roundId: string) {
  return fetchJson<TapResponse>(`/api/rounds/${roundId}/tap`, {
    method: "POST",
  });
}

export function useTapRepository(roundId: string) {
  return useMutation<TapResponse>({
    mutationFn: () => tap(roundId),
  });
}
