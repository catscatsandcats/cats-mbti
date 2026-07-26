import type { Accent } from "../data/typeDescriptions";

interface CatImageProps {
  src: string;
  alt: string;
  accent: Accent;
  size?: "sm" | "lg";
}

const accentBorder: Record<Accent, string> = {
  sky: "border-sky",
  lilac: "border-lilac",
  periwinkle: "border-periwinkle",
  blush: "border-blush",
};

export function CatImage({ src, alt, accent, size = "sm" }: CatImageProps) {
  const dims = size === "lg" ? "w-48 h-48" : "w-28 h-28";

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`${dims} rounded-3xl object-cover object-top border-4 ${accentBorder[accent]} shadow-md animate-pop`}
    />
  );
}
