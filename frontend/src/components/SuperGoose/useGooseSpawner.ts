import { useState, useEffect, useCallback, useRef } from "react";
import { Goose } from "./types";

const GOOSE_VARIANTS = [
  ` 
  _
<(.)__
 (___/`,
  ` 
  _
<(o)__
 (___/`,
  ` 
  _
<(^)__
 (___/`,
  ` 
  _
<(>)__
 (___/`,
  ` 
  _
<(.)__
 (___/`,
  ` 
  _
<(.)__
 (___/`,
  ` 
  _
<(.)__
 (___/`,
  ` 
  _
<(.)__
 (___/`,
];

interface UseGooseSpawnerProps {
  containerWidth: number;
  containerHeight: number;
  spawnInterval?: number;
  batchSize?: number;
  maxGeese?: number;
  status: "cooldown" | "active" | "finished";
}

export function useGooseSpawner({
  containerWidth,
  containerHeight,
  spawnInterval = 2000,
  batchSize = 3,
  maxGeese = 15,
  status,
}: UseGooseSpawnerProps) {
  const [geese, setGeese] = useState<Goose[]>([]);
  const [explosions, setExplosions] = useState<
    Array<{ id: string; x: number; y: number }>
  >([]);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const lastSpawnTimeRef = useRef<number>(Date.now());

  const centerX = containerWidth / 2;
  const centerY = containerHeight / 2;

  const spawnGoose = useCallback(() => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.8 + Math.random() * 0.7;
    const distance = 20 + Math.random() * 15;
    const variant =
      GOOSE_VARIANTS[Math.floor(Math.random() * GOOSE_VARIANTS.length)];

    const goose: Goose = {
      id: `goose-${Date.now()}-${Math.random()}`,
      x: centerX + Math.cos(angle) * distance,
      y: centerY + Math.sin(angle) * distance,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      direction: angle,
      variant,
    };

    return goose;
  }, [centerX, centerY]);

  const spawnBatch = useCallback(() => {
    setGeese((current) => {
      const currentCount = current.length;
      if (currentCount >= maxGeese) return current;

      const toSpawn = Math.min(batchSize, maxGeese - currentCount);

      for (let i = 0; i < toSpawn; i++) {
        setTimeout(() => {
          setGeese((prev) => {
            if (prev.length >= maxGeese) return prev;
            return [...prev, spawnGoose()];
          });
        }, i * 150);
      }

      return current;
    });
  }, [batchSize, maxGeese, spawnGoose]);

  const spawnIfNeeded = useCallback(() => {
    if (status !== "active") return;

    setGeese((current) => {
      const currentCount = current.length;
      const minGeese = Math.floor(maxGeese * 0.6);

      if (currentCount < minGeese) {
        const needed = minGeese - currentCount;
        const toSpawn = Math.min(needed, maxGeese - currentCount);

        for (let i = 0; i < toSpawn; i++) {
          setTimeout(() => {
            setGeese((prev) => {
              if (prev.length >= maxGeese) return prev;
              return [...prev, spawnGoose()];
            });
          }, i * 100);
        }
      }

      return current;
    });
  }, [maxGeese, status, spawnGoose]);

  const updateGeese = useCallback(() => {
    if (status === "cooldown") {
      return;
    }

    setGeese((prev) => {
      if (status === "finished") {
        return prev
          .map((goose) => {
            const dx = centerX - goose.x;
            const dy = centerY - goose.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 20) {
              return null;
            }

            const speed = Math.min(2, 0.5 + distance * 0.02);
            const angle = Math.atan2(dy, dx);

            const newX = goose.x + Math.cos(angle) * speed;
            const newY = goose.y + Math.sin(angle) * speed;

            return {
              ...goose,
              x: newX,
              y: newY,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              direction: angle,
            };
          })
          .filter((goose): goose is Goose => goose !== null);
      }

      return prev.map((goose) => {
        let newX = goose.x + goose.vx;
        let newY = goose.y + goose.vy;

        // Bounce off walls
        const margin = 15;
        if (newX < margin || newX > containerWidth - margin) {
          goose.vx *= -0.9;
          newX = Math.max(margin, Math.min(containerWidth - margin, newX));
        }
        if (newY < margin || newY > containerHeight - margin) {
          goose.vy *= -0.9;
          newY = Math.max(margin, Math.min(containerHeight - margin, newY));
        }

        // Update direction based on velocity
        const direction = Math.atan2(goose.vy, goose.vx);

        return {
          ...goose,
          x: newX,
          y: newY,
          direction,
        };
      });
    });
  }, [containerWidth, containerHeight, status, centerX, centerY]);

  const hitGoose = useCallback((id: string) => {
    setGeese((prev) => {
      const goose = prev.find((g) => g.id === id);
      if (!goose) return prev;

      // Add explosion with goose position
      const explosionId = `explosion-${Date.now()}-${Math.random()}`;
      setExplosions((explosions) => [
        ...explosions,
        { id: explosionId, x: goose.x, y: goose.y },
      ]);

      // Remove exploded goose
      return prev.filter((g) => g.id !== id);
    });
  }, []);

  useEffect(() => {
    if (status === "cooldown") {
      setGeese([]);
      setExplosions([]);
    }
  }, [status]);

  useEffect(() => {
    if (status !== "active") {
      return;
    }

    spawnBatch();

    const spawnTimer = setInterval(() => {
      const now = Date.now();
      if (now - lastSpawnTimeRef.current >= spawnInterval) {
        spawnBatch();
        lastSpawnTimeRef.current = now;
      }
    }, spawnInterval);

    const checkTimer = setInterval(() => {
      spawnIfNeeded();
    }, 500);

    return () => {
      clearInterval(spawnTimer);
      clearInterval(checkTimer);
    };
  }, [spawnBatch, spawnInterval, status, spawnIfNeeded]);

  useEffect(() => {
    if (status !== "active" && status !== "finished") {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      return;
    }

    const animate = () => {
      updateGeese();
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [updateGeese, status]);

  return {
    geese,
    explosions,
    hitGoose,
  };
}
