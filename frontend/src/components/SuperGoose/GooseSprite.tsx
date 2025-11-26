interface GooseSpriteProps {
  x: number;
  y: number;
  vx: number;
  onHit: () => void;
  disabled?: boolean;
  variant: string;
}

export default function GooseSprite({
  x,
  y,
  vx,
  onHit,
  disabled = false,
  variant,
}: GooseSpriteProps) {
  const scaleX = vx > 0 ? -1 : 1;

  return (
    <div
      className="absolute cursor-pointer select-none z-30"
      style={{
        left: 0,
        top: 0,
        transform: `translate(${x - 15}px, ${y - 10}px) scaleX(${scaleX})`,
        transformOrigin: "center",
        whiteSpace: "pre",
        fontFamily: "monospace",
        fontSize: "16px",
        lineHeight: "1.2",
        pointerEvents: "auto",
        color: "#2d3748",
        fontWeight: "bold",
        width: "35px",
        height: "25px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        userSelect: "none",
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled) {
          onHit();
        }
      }}
    >
      {variant}
    </div>
  );
}
