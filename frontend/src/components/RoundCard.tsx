import { Link } from "react-router-dom";
import type { GetApiResponseItem } from "@/types/api-helpers";

type RoundItem = GetApiResponseItem<"get", "/api/rounds">;

function formatDate(date: string) {
  return new Date(date).toLocaleString();
}

export default function RoundCard({ round }: { round: RoundItem }) {
  return (
    <Link to={`/round/${round.id}`} className="block">
      <div className="card bg-base-100 shadow-md hover:shadow-lg transition">
        <div className="card-body">
          <h2 className="card-title">● Round ID: {round.id}</h2>

          <p>Start: {formatDate(round.startAt)}</p>
          <p>End: {formatDate(round.endAt)}</p>

          <div className="mt-2 border-t pt-2 text-sm opacity-70">
            Статус:{" "}
            {round.status === "active" && (
              <span className="badge badge-success">Активен</span>
            )}
            {round.status === "cooldown" && (
              <span className="badge badge-warning">Cooldown</span>
            )}
            {round.status === "finished" && (
              <span className="badge badge-neutral">Завершён</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
