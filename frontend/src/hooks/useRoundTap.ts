import { useState } from "react";
import { useTap } from "@/hooks/useTap";

export function useRoundTap(roundId: string) {
  const tap = useTap(roundId);
  const [lastPoints, setLastPoints] = useState<number | null>(null);
  const [myScore, setMyScore] = useState<number>(0);

  const handleTap = async () => {
    try {
      const res = await tap.mutateAsync();
      const newScore = res.score;
      const oldScore = myScore;
      const gained = newScore - oldScore;

      setMyScore(newScore);
      setLastPoints(gained);

      setTimeout(() => {
        setLastPoints(null);
      }, 500);
    } catch {}
  };

  return {
    handleTap,
    lastPoints,
    myScore,
    setMyScore,
    isPending: tap.isPending,
  };
}
