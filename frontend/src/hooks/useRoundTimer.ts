import { useState, useEffect, useRef } from "react";
import type { GetApiResponse } from "@/types/api-helpers";

type RoundResponse = GetApiResponse<"get", "/api/rounds/{id}">;

export function useRoundTimer(
  data: RoundResponse | undefined,
  onFinish: () => void
) {
  const [status, setStatus] = useState<"cooldown" | "active" | "finished">(
    "cooldown"
  );
  const [cooldownLeft, setCooldownLeft] = useState<number>(0);
  const [activeLeft, setActiveLeft] = useState<number>(0);

  const clientOffsetRef = useRef<number | null>(null);
  const startAtRef = useRef<string | null>(null);
  const endAtRef = useRef<string | null>(null);
  const hasCalledOnFinishRef = useRef<boolean>(false);

  useEffect(() => {
    if (data && data.serverNow) {
      const serverTime = new Date(data.serverNow).getTime();
      const clientTime = Date.now();
      clientOffsetRef.current = clientTime - serverTime;
      startAtRef.current = data.startAt;
      endAtRef.current = data.endAt;
      setStatus(data.status);
      hasCalledOnFinishRef.current = data.status === "finished";
    }
  }, [data]);

  useEffect(() => {
    if (!data || clientOffsetRef.current === null) return;

    const updateTimer = () => {
      const serverTime = Date.now() - clientOffsetRef.current!;
      const startAt = new Date(startAtRef.current!).getTime();
      const endAt = new Date(endAtRef.current!).getTime();

      if (serverTime < startAt) {
        const left = Math.ceil((startAt - serverTime) / 1000);
        setCooldownLeft(left);
        setStatus("cooldown");
        if (left <= 0) {
          setStatus("active");
        }
      } else if (serverTime < endAt) {
        const left = Math.ceil((endAt - serverTime) / 1000);
        setActiveLeft(left);
        setStatus("active");
        if (left <= 0 && !hasCalledOnFinishRef.current) {
          hasCalledOnFinishRef.current = true;
          onFinish();
        }
      } else {
        setStatus("finished");
        if (!hasCalledOnFinishRef.current) {
          hasCalledOnFinishRef.current = true;
          onFinish();
        }
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [data, onFinish]);

  return {
    status,
    cooldownLeft,
    activeLeft,
  };
}
