import { useMemo } from "react";

const PIECES = ["✿", "❀", "⋆", "˚", "♡"];
const COLORS = ["text-blush", "text-cobalt", "text-periwinkle"];

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

interface PetalsProps {
  count?: number;
}

export function Petals({ count = 22 }: PetalsProps) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, id) => ({
        id,
        left: randomBetween(0, 100),
        delay: randomBetween(0, 0.8),
        duration: randomBetween(2.8, 4.6),
        glyph: PIECES[Math.floor(Math.random() * PIECES.length)],
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: randomBetween(14, 24),
      })),
    [count],
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-50">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={`absolute top-0 animate-drift ${p.color}`}
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            fontSize: `${p.size}px`,
          }}
        >
          {p.glyph}
        </span>
      ))}
    </div>
  );
}
