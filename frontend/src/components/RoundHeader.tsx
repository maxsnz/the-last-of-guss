export default function RoundHeader({
  status,
  cooldownLeft,
  activeLeft,
}: {
  status: "cooldown" | "active" | "finished";
  cooldownLeft?: number;
  activeLeft?: number;
}) {
  return (
    <div className="text-center mt-4">
      {status === "cooldown" && (
        <>
          <h2 className="text-2xl font-bold">Cooldown</h2>
          <p className="text-lg mt-1">До начала: {cooldownLeft}s</p>
        </>
      )}

      {status === "active" && (
        <>
          <h2 className="text-2xl font-bold text-green-500">Раунд активен!</h2>
          <p className="text-lg mt-1">До конца: {activeLeft}s</p>
        </>
      )}

      {status === "finished" && (
        <>
          <h2 className="text-2xl font-bold text-gray-400">Раунд завершен</h2>
        </>
      )}
    </div>
  );
}
