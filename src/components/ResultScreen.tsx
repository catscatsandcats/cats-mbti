import { useEffect, useState } from "react";
import type { QuizResult } from "../lib/scoring";
import { typeDescriptions, type Accent } from "../data/typeDescriptions";
import { AxisBar } from "./AxisBar";
import { CatPortrait } from "./CatPortrait";
import { CatImage } from "./CatImage";
import { Petals } from "./Petals";
import { LetterGuide } from "./LetterGuide";

interface ResultScreenProps {
  result: QuizResult;
  onRetake: () => void;
  onSeeBest: () => void;
  onSeeWorst: () => void;
  onSeeGallery: () => void;
}

const accentClasses: Record<Accent, { bg: string; border: string }> = {
  sky: { bg: "bg-sky/25", border: "border-sky" },
  blush: { bg: "bg-blush/25", border: "border-blush" },
  lilac: { bg: "bg-lilac/25", border: "border-lilac" },
  periwinkle: { bg: "bg-periwinkle/25", border: "border-periwinkle" },
};

function article(word: string): string {
  return /^[aeiou]/i.test(word) ? "an" : "a";
}

export function ResultScreen({ result, onRetake, onSeeBest, onSeeWorst, onSeeGallery }: ResultScreenProps) {
  const info = typeDescriptions[result.type];
  const accent = accentClasses[info.accent];
  const [showPetals, setShowPetals] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowPetals(false), 4200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-7 text-center animate-pop">
      {showPetals && <Petals />}

      <span className="text-sm font-semibold tracking-widest text-cobalt/70 uppercase">
        ☆ paws for a drumroll ☆
      </span>

      <div className="flex flex-col items-center gap-2">
        <div className="relative inline-flex">
          <CatImage src={info.image} alt={info.catBreed} accent={info.accent} size="lg" />
          <div className="absolute -bottom-3 -right-3">
            <CatPortrait kaomoji={info.kaomoji} accent={info.accent} />
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-ink mt-4">
          you're {article(info.catBreed)} {info.catBreed}
        </h1>
        <p className="text-xl font-bold text-cobalt">({result.type})</p>
        <h2 className="text-2xl font-bold text-ink mt-1">{info.nickname}</h2>
        <p className="text-ink/50 font-semibold italic">"{info.vibe}"</p>
      </div>

      <p className="text-ink/80 text-lg">{info.description}</p>
      <p className="text-ink/70 text-base">{info.catWhy}</p>

      <div
        className={`w-full flex flex-col gap-5 p-6 rounded-3xl border-2 ${accent.border} ${accent.bg} text-left`}
      >
        {result.axes.map((axis) => (
          <AxisBar key={axis.axis} result={axis} />
        ))}
      </div>

      <LetterGuide />

      <div className="flex flex-col sm:flex-row gap-3 w-full">
        <button
          onClick={onSeeBest}
          className="flex-1 px-6 py-4 rounded-full bg-cobalt text-cream font-bold text-lg shadow-md hover:scale-105 hover:animate-wiggle active:scale-95 transition"
        >
          who do i vibe with? ♡
        </button>
        <button
          onClick={onSeeWorst}
          className="flex-1 px-6 py-4 rounded-full bg-cloud text-cobalt font-bold text-lg border-2 border-cobalt/30 shadow-sm hover:scale-105 hover:animate-wiggle active:scale-95 transition"
        >
          who don't i get along with?
        </button>
      </div>

      <button
        onClick={onSeeGallery}
        className="text-cobalt/70 text-sm font-bold hover:text-cobalt transition underline decoration-dotted underline-offset-4"
      >
        curious about all 16 cats? the paw-ssibilities await ✿
      </button>

      <button onClick={onRetake} className="text-ink/50 text-sm font-semibold hover:text-cobalt transition">
        ↺ run it back
      </button>
    </div>
  );
}
