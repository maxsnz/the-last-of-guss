import { useState } from "react";
import { tap } from "@/repositories/tap.repository";

export function useRoundTap(roundId: string) {
  const [lastPoints, setLastPoints] = useState<number | null>(null);
  const [myScore, setMyScore] = useState<number>(0);
  const [isPending, setIsPending] = useState(false);

  const handleTap = async () => {
    setIsPending(true);
    try {
      const res = await tap(roundId);
      const newScore = res.score;
      const oldScore = myScore;
      const gained = newScore - oldScore;

      setMyScore(newScore);
      setLastPoints(gained);

      setTimeout(() => {
        setLastPoints(null);
      }, 500);
    } catch {
      // Handle error silently or show toast
    } finally {
      setIsPending(false);
    }
  };

  return {
    handleTap,
    lastPoints,
    myScore,
    setMyScore,
    isPending,
  };
}

