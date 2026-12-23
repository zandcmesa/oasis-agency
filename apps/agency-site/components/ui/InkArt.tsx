"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import type { InkStroke } from "@/content/inkArt";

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

  const last = Math.max(strokes.length - 1, 1);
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
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ "--ink-at": (i / last).toFixed(3), "--ink-len": s.a ? "0.55s" : "0.7s" } as CSSProperties}
        />
      ))}
    </svg>
  );
}
