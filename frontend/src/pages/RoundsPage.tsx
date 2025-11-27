import { useAuthStore } from "@/store/auth";
import { useRoundsRepository as useRounds } from "@/repositories/round.repository";
import { useCreateRoundFlow } from "@/services/round.service";
import RoundCard from "@/components/RoundCard";
import UserHeader from "@/components/UserHeader";

export default function RoundsPage() {
  const user = useAuthStore((s) => s.user);
  const { data, isLoading, isError } = useRounds();
  const { handleCreate, isPending } = useCreateRoundFlow();

  return (
    <div className="max-w-3xl mx-auto mt-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Список раундов</h1>
        <UserHeader />
      </div>

      {user?.role === "admin" && (
        <div className="mb-6">
          <button
            className="btn btn-primary"
            onClick={handleCreate}
            disabled={isPending}
          >
            {isPending ? (
              <span className="loading loading-spinner"></span>
            ) : (
              "Создать раунд"
            )}
          </button>
        </div>
      )}

      {isLoading && (
        <div className="text-center">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      )}

      {isError && (
        <p className="text-center text-red-500">Ошибка загрузки раундов</p>
      )}

      <div className="space-y-4">
        {data?.map((round) => (
          <RoundCard key={round.id} round={round} />
        ))}
      </div>
    </div>
  );
}
