"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import type { InkStroke } from "@/content/inkArt";

const layerOf = (s: InkStroke) => (s.g ? 0 : s.a ? 2 : 1);
// Draw-on windows (share of the stagger) and durations per layer: guides, then ink, then the saffron accent.
const WINDOW = [
  [0, 0.3],
  [0.25, 0.85],
  [0.9, 1],
];
const LEN = ["0.5s", "0.7s", "0.55s"];

// Strokes stay fully drawn in the static HTML; globals.css only hides them while motion is playing and data-drawn is unset.
export function InkArt({ strokes, className = "" }: { strokes: InkStroke[]; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (typeof IntersectionObserver === "undefined") {
      svg.dataset.drawn = "";
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        svg.dataset.drawn = "";
        io.disconnect();
      },
      { threshold: 0.45, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(svg);
    return () => io.disconnect();
  }, []);

  const layers = strokes.map(layerOf);
  const counts = [0, 1, 2].map((l) => layers.filter((x) => x === l).length);
  const at = layers.map((l, i) => {
    const k = layers.slice(0, i).filter((x) => x === l).length;
    const [a, b] = WINDOW[l];
    return a + (b - a) * (counts[l] > 1 ? k / (counts[l] - 1) : 0);
  });

  return (
    <svg
      ref={ref}
      viewBox="0 0 160 120"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`ink ${className}`}
    >
      {strokes.map((s, i) => (
        <path
          key={i}
          d={s.d}
          pathLength={1}
          stroke={s.a ? "var(--color-accent)" : "currentColor"}
          strokeWidth={s.w}
          fill={s.f ? "var(--ink-fill)" : "none"}
          strokeLinecap="butt"
          strokeLinejoin="miter"
          style={
            {
              "--ink-at": at[i].toFixed(3),
              "--ink-len": LEN[layers[i]],
              strokeOpacity: s.g ? "var(--ink-guide)" : s.a ? "var(--ink-accent)" : "var(--ink-line)",
            } as CSSProperties
          }
        />
      ))}
    </svg>
  );
}
