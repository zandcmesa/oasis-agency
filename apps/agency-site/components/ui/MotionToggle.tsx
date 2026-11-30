"use client";

import { setMotionPaused, useMotionPaused } from "@/lib/motionPref";

export function MotionToggle({ onDark = false }: { onDark?: boolean }) {
  const paused = useMotionPaused();
  const idle = onDark ? "border-paper/70 text-paper hover:border-paper" : "border-ink/60 text-ink hover:border-ink";
  const pressed = onDark ? "border-paper bg-paper text-ink" : "border-ink bg-ink text-paper";
  const ring = onDark ? "focus-visible:outline-paper" : "focus-visible:outline-ink";
  return (
    <button
      type="button"
      onClick={() => setMotionPaused(!paused)}
      className={`inline-flex items-center justify-center gap-2 h-10 min-w-10 rounded-pill border px-2.5 sm:px-3.5 text-body-s font-medium transition-colors duration-[var(--dur-fast)] focus-visible:outline-2 focus-visible:outline-offset-[3px] ${ring} ${paused ? pressed : idle}`}
    >
      {paused ? (
        <svg viewBox="0 0 16 16" className="size-3.5 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M4.5 2.8v10.4L13 8z" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" className="size-3.5 shrink-0" fill="currentColor" aria-hidden="true">
          <rect x="3.5" y="3" width="3" height="10" rx="0.8" />
          <rect x="9.5" y="3" width="3" height="10" rx="0.8" />
        </svg>
      )}
      <span className="sr-only sm:not-sr-only">{paused ? "Play motion" : "Pause motion"}</span>
    </button>
  );
}
