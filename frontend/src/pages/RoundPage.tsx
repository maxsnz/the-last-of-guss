import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useRound } from "@/hooks/useRound";
import { useRoundTimer } from "@/hooks/useRoundTimer";
import { useRoundTap } from "@/hooks/useRoundTap";
import Goose from "@/components/Goose";
import SuperGoose from "@/components/SuperGoose/SuperGoose";
import RoundHeader from "@/components/RoundHeader";
import RoundResults from "@/components/RoundResults";
import { useSettingsStore } from "@/store/settings";
import { useToast } from "@/components/Toast";
import UserHeader from "@/components/UserHeader";

export default function RoundPage() {
  const { id: roundId } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, isError, error, refetch } = useRound(roundId!);
  const customGoose = useSettingsStore((s) => s.customGoose);
  const { showToast } = useToast();

  const { handleTap, lastPoints, myScore, setMyScore, isPending } = useRoundTap(
    roundId!
  );

  const { status, cooldownLeft, activeLeft } = useRoundTimer(data, () => {
    refetch();
  });

  useEffect(() => {
    if (isError) {
      let errorMessage = "Ошибка загрузки раунда";

      if (error instanceof Error) {
        errorMessage = error.message;
      }

      showToast(errorMessage, "error");
      navigate("/rounds");
    }
  }, [isError, error, showToast, navigate]);

  useEffect(() => {
    if (data && data.status === "finished") {
      setMyScore(data.myScore);
    }
  }, [data, setMyScore]);

  if (isLoading)
    return (
      <div className="text-center mt-10">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );

  if (!data || isError) {
    return null;
  }

  return (
    <div className="max-w-xl mx-auto mt-6 text-center">
      <div className="mb-4 flex justify-between items-center">
        <Link to="/rounds" className="btn btn-ghost btn-sm">
          Home
        </Link>
        <UserHeader />
      </div>

      <RoundHeader
        status={status}
        cooldownLeft={cooldownLeft}
        activeLeft={activeLeft}
      />

      <div className="mt-10">
        {customGoose ? (
          <SuperGoose
            disabled={status !== "active" || isPending}
            onTap={handleTap}
            lastPoints={lastPoints}
            status={status}
          />
        ) : (
          <Goose
            disabled={status !== "active" || isPending}
            onTap={handleTap}
            lastPoints={lastPoints}
          />
        )}
      </div>

      <div className="mt-8 text-lg">
        {data.status !== "finished" && (
          <p>
            Мои очки: <strong>{myScore}</strong>
          </p>
        )}

        {data.status === "finished" && (
          <div className="mt-8">
            <RoundResults
              myScore={data.myScore}
              winnerName={data.winnerName}
              winnerScore={data.winnerScore}
              totalScore={data.totalScore}
            />
          </div>
        )}
      </div>
    </div>
  );
}
