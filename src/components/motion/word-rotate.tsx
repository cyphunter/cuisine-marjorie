"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type WordRotateProps = {
  words: readonly string[];
  /** Durée d'affichage de chaque mot (ms) */
  interval?: number;
  className?: string;
};

/**
 * Rotation de mots, vanilla (aucune lib d'animation). Le mot entrant rejoue
 * une keyframe CSS `word-in` (fade + blur) via sa `key`. Respecte
 * prefers-reduced-motion (détecté au mount) : premier mot figé.
 */
export function WordRotate({ words, interval = 2600, className }: WordRotateProps) {
  const [idx, setIdx] = useState(0);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    setAnimated(true);
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % words.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [interval, words.length]);

  return (
    <span
      className={cn("relative inline-block align-baseline", className)}
      style={{ lineHeight: "inherit" }}
      aria-live="polite"
    >
      <span key={idx} className={cn("inline-block whitespace-nowrap", animated && "word-in")}>
        {words[idx]}
      </span>
    </span>
  );
}
