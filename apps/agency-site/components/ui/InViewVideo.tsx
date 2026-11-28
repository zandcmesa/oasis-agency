"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

export function InViewVideo({ src, poster, alt, className = "" }: { src: string; poster: string; alt?: string; className?: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduced]);

  if (reduced) {
    return <img src={poster} alt={alt ?? ""} className={className} />;
  }
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={alt}
      className={className}
    />
  );
}
