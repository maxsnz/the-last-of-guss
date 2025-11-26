import { useAuthStore } from "@/store/auth";
import { useRounds } from "@/hooks/useRounds";
import { useCreateRound } from "@/hooks/useCreateRound";
import RoundCard from "@/components/RoundCard";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/Toast";
import UserHeader from "@/components/UserHeader";

export default function RoundsPage() {
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const { data, isLoading, isError } = useRounds();
  const createRound = useCreateRound();
  const { showToast } = useToast();

  const handleCreate = async () => {
    try {
      const round = await createRound.mutateAsync();
      navigate(`/round/${round.id}`);
    } catch {
      showToast("Ошибка создания раунда", "error");
    }
  };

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
            disabled={createRound.isPending}
          >
            {createRound.isPending ? (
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
