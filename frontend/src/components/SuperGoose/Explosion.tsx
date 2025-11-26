import { useEffect, useRef, useState } from "react";

interface ExplosionProps {
  x: number;
  y: number;
}

const EXPLOSION_FRAMES = [
  "  *  \n * * \n* * *\n * * \n  *  ",
  " *** \n* * *\n* * *\n* * *\n *** ",
  "*****\n* * *\n* * *\n* * *\n*****",
  " *** \n* * *\n* * *\n* * *\n *** ",
  "  *  \n * * \n* * *\n * * \n  *  ",
  "  .  \n . . \n. . .\n . . \n  .  ",
];

export default function Explosion({ x, y }: ExplosionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const opacityRef = useRef(1);
  const frameIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isFadingRef = useRef(false);
  const [isComplete, setIsComplete] = useState(false);

  // Frame animation and fade out
  useEffect(() => {
    if (!containerRef.current) return;

    const updateFrame = () => {
      if (frameRef.current < EXPLOSION_FRAMES.length - 1) {
        frameRef.current += 1;
        if (containerRef.current) {
          const color =
            frameRef.current < 2
              ? "#ff6b00"
              : frameRef.current < 4
              ? "#ffaa00"
              : "#ffcc00";
          containerRef.current.style.color = color;
          containerRef.current.textContent = EXPLOSION_FRAMES[frameRef.current];
        }
      } else if (!isFadingRef.current) {
        // Start fading when frames are done
        isFadingRef.current = true;
        if (frameIntervalRef.current) {
          clearInterval(frameIntervalRef.current);
          frameIntervalRef.current = null;
        }

        // Start fade out
        fadeIntervalRef.current = setInterval(() => {
          if (!containerRef.current) return;

          opacityRef.current = Math.max(0, opacityRef.current - 0.3);
          containerRef.current.style.opacity = String(opacityRef.current);

          if (opacityRef.current <= 0) {
            if (fadeIntervalRef.current) {
              clearInterval(fadeIntervalRef.current);
              fadeIntervalRef.current = null;
            }
            setIsComplete(true);
          }
        }, 40);
      }
    };

    // Initial setup
    if (containerRef.current) {
      containerRef.current.style.color = "#ff6b00";
      containerRef.current.textContent = EXPLOSION_FRAMES[0];
    }

    frameIntervalRef.current = setInterval(updateFrame, 80);

    return () => {
      if (frameIntervalRef.current) {
        clearInterval(frameIntervalRef.current);
      }
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }
    };
  }, []);

  if (isComplete) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="absolute pointer-events-none select-none z-20"
      style={{
        left: 0,
        top: 0,
        transform: `translate(${x - 15}px, ${y - 15}px)`,
        whiteSpace: "pre",
        fontFamily: "monospace",
        fontSize: "16px",
        lineHeight: "1",
        textShadow: "0 0 6px currentColor, 0 0 12px currentColor",
        fontWeight: "bold",
        opacity: 1,
        pointerEvents: "none",
      }}
    >
      {EXPLOSION_FRAMES[0]}
    </div>
  );
}
