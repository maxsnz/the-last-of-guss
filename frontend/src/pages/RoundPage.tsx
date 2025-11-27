import { useParams, Link } from "react-router-dom";
import { useRoundFlow } from "@/services/round.service";
import Goose from "@/components/Goose";
import SuperGoose from "@/components/SuperGoose/SuperGoose";
import RoundHeader from "@/components/RoundHeader";
import RoundResults from "@/components/RoundResults";
import { useSettingsStore } from "@/store/settings";
import UserHeader from "@/components/UserHeader";

export default function RoundPage() {
  const { id: roundId } = useParams();
  const customGoose = useSettingsStore((s) => s.customGoose);

  const {
    data,
    isLoading,
    isError,
    status,
    cooldownLeft,
    activeLeft,
    handleTap,
    lastPoints,
    myScore,
    // isPending, // TODO: handle pending tap state
  } = useRoundFlow(roundId!);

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
            disabled={status !== "active"}
            onTap={handleTap}
            lastPoints={lastPoints}
            status={status}
          />
        ) : (
          <Goose
            disabled={status !== "active"}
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
