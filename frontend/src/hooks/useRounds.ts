import { useQuery } from "@tanstack/react-query";
import type { GetApiResponse } from "@/types/api-helpers";

type RoundsResponse = GetApiResponse<"get", "/api/rounds">;

export function useRounds() {
  return useQuery<RoundsResponse>({
    queryKey: ["/api/rounds"],
    refetchInterval: 5000,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
  });
}
