"use client";

import { setMotionPaused, useMotionPaused } from "@/lib/motionPref";

export function MotionToggle() {
  const paused = useMotionPaused();
  return (
    <button
      type="button"
      aria-pressed={paused}
      aria-label="Pause motion"
      onClick={() => setMotionPaused(!paused)}
      className={`inline-flex items-center gap-2 h-9 rounded-pill border border-current/40 px-3 text-body-s font-medium transition-colors duration-[var(--dur-fast)] hover:border-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${paused ? "bg-current/15" : ""}`}
    >
      {paused ? (
        <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden="true">
          <path d="M4.5 2.8v10.4L13 8z" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden="true">
          <rect x="3.5" y="3" width="3" height="10" rx="0.8" />
          <rect x="9.5" y="3" width="3" height="10" rx="0.8" />
        </svg>
      )}
      <span className="hidden sm:inline">Pause motion</span>
    </button>
  );
}
