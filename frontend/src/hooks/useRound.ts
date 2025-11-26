import { useQuery } from "@tanstack/react-query";
import type { GetApiResponse } from "@/types/api-helpers";

type RoundResponse = GetApiResponse<"get", "/api/rounds/{id}">;

export function useRound(roundId: string) {
  return useQuery<RoundResponse>({
    queryKey: [`/api/rounds/${roundId}`],
    refetchOnWindowFocus: false,
  });
}
