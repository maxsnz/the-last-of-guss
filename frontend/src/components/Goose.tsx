import { useState } from "react";
import goose from "@/assets/goose.jpg";

export default function Goose({
  disabled,
  onTap,
  lastPoints,
}: {
  disabled: boolean;
  onTap: () => void;
  lastPoints: number | null;
}) {
  const [anim, setAnim] = useState(false);

  function handleClick() {
    if (disabled) return;

    setAnim(true);
    onTap();

    setTimeout(() => setAnim(false), 150);
  }

  return (
    <div className="flex flex-col items-center relative select-none">
      <img
        src={goose}
        className={`w-64 transition-transform ${
          anim ? "scale-95" : "scale-100"
        } ${disabled ? "opacity-60" : "cursor-pointer"}`}
        onClick={handleClick}
      />

      {lastPoints !== null && (
        <div
          key={Math.random()}
          className="absolute top-0 text-3xl font-bold text-yellow-400 animate-bounce"
        >
          +{lastPoints}
        </div>
      )}
    </div>
  );
}
