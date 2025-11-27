import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchJson } from "@/api/helpers";
import type { GetApiResponse } from "@/types/api-helpers";

type RoundResponse = GetApiResponse<"get", "/api/rounds/{id}">;
type RoundsResponse = GetApiResponse<"get", "/api/rounds">;
type CreateRoundResponse = GetApiResponse<"post", "/api/rounds">;

export function useRoundRepository(roundId: string) {
  return useQuery<RoundResponse>({
    queryKey: [`/api/rounds/${roundId}`],
    queryFn: () => fetchJson<RoundResponse>(`/api/rounds/${roundId}`),
    refetchOnWindowFocus: false,
  });
}

export function useRoundsRepository() {
  return useQuery<RoundsResponse>({
    queryKey: ["/api/rounds"],
    queryFn: () => fetchJson<RoundsResponse>("/api/rounds"),
    refetchInterval: 5000,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
  });
}

export async function createRound() {
  return fetchJson<CreateRoundResponse>("/api/rounds", {
    method: "POST",
  });
}

export function useCreateRoundRepository() {
  const qc = useQueryClient();

  return useMutation<CreateRoundResponse>({
    mutationFn: createRound,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["/api/rounds"] });
    },
  });
}
