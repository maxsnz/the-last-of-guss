import { useRef, useEffect, useState } from "react";
import GooseSprite from "./GooseSprite";
import Explosion from "./Explosion";
import { useGooseSpawner } from "./useGooseSpawner";

export default function SuperGoose({
  disabled,
  onTap,
  lastPoints,
  status,
}: {
  disabled: boolean;
  onTap: () => void;
  lastPoints: number | null;
  status: "cooldown" | "active" | "finished";
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({
    width: 600,
    height: 400,
  });

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setContainerSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const { geese, explosions, hitGoose } = useGooseSpawner({
    containerWidth: containerSize.width,
    containerHeight: containerSize.height,
    spawnInterval: 2000,
    batchSize: 3,
    maxGeese: 15,
    status,
  });

  const handleGooseHit = (id: string) => {
    if (disabled) return;
    hitGoose(id);
    onTap();
  };

  const centerX = containerSize.width / 2;
  const centerY = containerSize.height / 2;

  return (
    <div className="flex flex-col items-center relative select-none">
      <div
        ref={containerRef}
        className="relative border-2 border-base-300 rounded-lg overflow-hidden bg-base-200"
        style={{
          width: "600px",
          height: "400px",
          minHeight: "400px",
        }}
      >
        <div
          className="absolute rounded-full bg-base-300 border-2 border-base-content"
          style={{
            left: `${centerX - 15}px`,
            top: `${centerY - 15}px`,
            width: "30px",
            height: "30px",
          }}
        />

        {explosions.map((explosion) => (
          <Explosion key={explosion.id} x={explosion.x} y={explosion.y} />
        ))}

        {geese.map((goose) => (
          <GooseSprite
            key={goose.id}
            x={goose.x}
            y={goose.y}
            vx={goose.vx}
            onHit={() => handleGooseHit(goose.id)}
            disabled={disabled}
            variant={goose.variant}
          />
        ))}
      </div>

      {lastPoints !== null && (
        <div
          key={Math.random()}
          className="absolute top-0 text-3xl font-bold text-yellow-400 animate-bounce pointer-events-none"
        >
          +{lastPoints}
        </div>
      )}
    </div>
  );
}
