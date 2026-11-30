"use client";

import { setMotionPaused, useMotionPaused } from "@/lib/motionPref";

export function MotionToggle({ onDark = false }: { onDark?: boolean }) {
  const paused = useMotionPaused();
  const label = paused ? "Play motion" : "Pause motion";
  const idle = onDark ? "border-paper/35 hover:border-paper/80" : "border-ink/20 hover:border-ink/60";
  const held = onDark ? "border-paper/70 bg-paper/15" : "border-ink/50 bg-ink/[0.06]";
  return (
    <button
      type="button"
      onClick={() => setMotionPaused(!paused)}
      aria-label={label}
      className={`group relative inline-flex items-center justify-center size-8 shrink-0 rounded-full border transition-colors duration-[var(--dur-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${paused ? held : idle}`}
    >
      {paused ? (
        <svg viewBox="0 0 16 16" className="size-3 translate-x-[0.5px]" fill="currentColor" aria-hidden="true">
          <path d="M4.5 2.8v10.4L13 8z" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" className="size-3" fill="currentColor" aria-hidden="true">
          <rect x="3.5" y="3" width="3" height="10" rx="0.8" />
          <rect x="9.5" y="3" width="3" height="10" rx="0.8" />
        </svg>
      )}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-full right-0 mt-2.5 whitespace-nowrap rounded-[6px] px-2.5 py-1.5 text-[0.75rem] leading-none font-medium opacity-0 ${onDark ? "bg-paper text-ink" : "bg-ink text-paper"} transition-opacity duration-[var(--dur-fast)] group-hover:opacity-100 group-focus-visible:opacity-100`}
      >
        {label}
      </span>
    </button>
  );
}
