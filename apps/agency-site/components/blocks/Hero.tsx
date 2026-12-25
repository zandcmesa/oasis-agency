"use client";

import { useEffect, useRef } from "react";
import { useMotionPaused } from "@/lib/motionPref";
import { ContactForm } from "@/components/blocks/ContactForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollCue } from "@/components/ui/ScrollCue";
import { SplitText } from "@/components/ui/SplitText";
import { withBasePath } from "@/lib/utils";
import type { NeedOption } from "@/content/site";

interface HeroProps {
  eyebrow: string;
  headline: string;
  sub: string;
  options: NeedOption[];
  labels: string[];
}

function HeroMedia() {
  const ref = useRef<HTMLVideoElement>(null);
  const paused = useMotionPaused();
  const poster = withBasePath("/atmosphere/hero-grass.jpg");
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (paused) v.pause();
    else v.play().catch(() => {});
  }, [paused]);
  return (
    <>
      <img data-nojs-poster src={poster} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
      <video
        ref={ref}
        data-loop
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        src={withBasePath("/atmosphere/hero-grass.mp4")}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </>
  );
}

export function Hero({ eyebrow, headline, sub, options, labels }: HeroProps) {
  return (
    <section className="relative min-h-[100svh] flex flex-col bg-ink text-paper overflow-hidden surface-video">
      <HeroMedia />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/50 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 via-45% to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-ink/55 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink/60 lg:via-ink/35 lg:via-55% lg:to-ink/10 pointer-events-none" />

      <div className="relative flex-1 flex flex-col w-full max-w-7xl mx-auto px-6 lg:px-8 pt-28 lg:pt-24 pb-8 [@media(min-width:80rem)_and_(max-height:50rem)]:pb-5">
        <div className="relative flex-1 lg:flex-none lg:my-auto grid lg:grid-cols-12 gap-x-10 gap-y-12 items-end lg:items-start pb-10 lg:pb-8">
          <div className="hidden lg:block absolute top-0 bottom-0 left-[calc(66.666%-1.25rem)] w-px bg-line-dark" aria-hidden="true" />

          <div className="lg:col-span-8 lg:pr-10">
            <Reveal delay={0.1} className="lg:flex">
              <Eyebrow tone="paper" className="mb-6 text-paper!">{eyebrow}</Eyebrow>
            </Reveal>
            <SplitText as="h1" effect="rise" delay={0.2} className="text-display-xl lg:text-[length:clamp(3rem,min(7.5vw,13vh),7.5rem)] text-paper max-w-[12ch] text-balance">
              {headline}
            </SplitText>
            <Reveal delay={0.7}>
              <p className="text-body-l text-on-dark-muted max-w-xl mt-8">{sub}</p>
            </Reveal>
          </div>

          <Reveal delay={0.9} className="lg:col-span-4">
            <div className="glass hairline-dark rounded-lg p-5">
              <h2 className="text-heading mb-1">Start a conversation</h2>
              <p className="text-body-s text-on-dark-muted mb-4">Tell us what you need. We reply within two business days.</p>
              <ContactForm options={options} tone="dark" compact dense />
            </div>
          </Reveal>
        </div>

        <Reveal delay={1.1}>
          <div className="border-t border-line-dark pt-6 [@media(min-width:80rem)_and_(max-height:50rem)]:pt-4 flex items-center justify-between gap-6">
            <ScrollCue />
            <ul className="hidden lg:flex items-center gap-7 text-eyebrow text-on-dark-subtle">
              {labels.map((p) => (
                <li key={p} className="whitespace-nowrap">{p}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
