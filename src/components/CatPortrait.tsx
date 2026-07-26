import type { Accent } from "../data/typeDescriptions";

interface CatPortraitProps {
  kaomoji: string;
  accent: Accent;
  size?: "sm" | "lg";
}

const accentBg: Record<Accent, string> = {
  sky: "bg-sky",
  lilac: "bg-lilac",
  periwinkle: "bg-periwinkle",
  blush: "bg-blush",
};

export function CatPortrait({ kaomoji, accent, size = "sm" }: CatPortraitProps) {
  const dims =
    size === "lg"
      ? "min-w-32 min-h-32 px-6 py-6 text-2xl"
      : "min-w-14 min-h-14 px-3 py-3 text-sm";

  return (
    <div
      className={`inline-flex items-center justify-center rounded-full border-4 border-cream shadow-md ${accentBg[accent]} ${dims}`}
    >
      <span className="text-ink whitespace-nowrap">{kaomoji}</span>
    </div>
  );
}
