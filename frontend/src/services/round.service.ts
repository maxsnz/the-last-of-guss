import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import {
  createRound,
  useRoundRepository,
} from "@/repositories/round.repository";
import { useRoundTimer } from "@/hooks/useRoundTimer";
import { useRoundTap } from "@/services/tap.service";
import { useToast } from "@/hooks/useToast";

export function useCreateRoundFlow() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { showToast } = useToast();
  const [isPending, setIsPending] = useState(false);

  const handleCreate = async () => {
    setIsPending(true);
    try {
      const round = await createRound();
      qc.invalidateQueries({ queryKey: ["/api/rounds"] });
      navigate(`/round/${round.id}`);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Ошибка создания раунда";
      showToast(message, "error");
    } finally {
      setIsPending(false);
    }
  };

  return {
    handleCreate,
    isPending,
  };
}

export function useRoundFlow(roundId: string) {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { data, isLoading, isError, error, refetch } =
    useRoundRepository(roundId);
  const { handleTap, lastPoints, myScore, setMyScore, isPending } =
    useRoundTap(roundId);
  const { status, cooldownLeft, activeLeft } = useRoundTimer(data, () => {
    refetch();
  });

  useEffect(() => {
    if (isError) {
      const errorMessage =
        error instanceof Error ? error.message : "Ошибка загрузки раунда";
      showToast(errorMessage, "error");
      navigate("/rounds");
    }
  }, [isError, error, showToast, navigate]);

  useEffect(() => {
    if (data && data.status === "finished") {
      setMyScore(data.myScore);
    }
  }, [data, setMyScore]);

  return {
    data,
    isLoading,
    isError,
    status,
    cooldownLeft,
    activeLeft,
    handleTap,
    lastPoints,
    myScore,
    isPending,
  };
}
