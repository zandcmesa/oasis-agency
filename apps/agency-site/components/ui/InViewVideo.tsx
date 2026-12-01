"use client";

import { useEffect, useRef } from "react";
import { isMotionPaused, subscribeMotion } from "@/lib/motionPref";

export function InViewVideo({ src, poster, alt, className = "" }: { src: string; poster: string; alt?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = false;
    const sync = () => {
      if (visible && !isMotionPaused()) video.play().catch(() => {});
      else video.pause();
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    const unsub = subscribeMotion(sync);
    return () => {
      io.disconnect();
      unsub();
    };
  }, []);

  return (
    <>
      <img data-nojs-poster src={poster} alt={alt ?? ""} loading="lazy" decoding="async" className={className} />
      <video
        ref={ref}
        data-loop
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
        className={className}
      />
    </>
  );
}
