"use client";

import { useReducedMotion } from "framer-motion";
import localFont from "next/font/local";
import { useEffect, useRef } from "react";
import type { Service } from "@/content/site";
import { withBasePath } from "@/lib/utils";

type VideoRef = (el: HTMLVideoElement | null) => void;

const csDisplay = localFont({ src: "../../app/fonts/cs-cormorant-garamond-italic.woff2", style: "italic", weight: "300 600", variable: "--font-cs-display", display: "swap", preload: false });
const csBody = localFont({ src: "../../app/fonts/cs-albert-sans.woff2", weight: "300 600", variable: "--font-cs-body", display: "swap", preload: false });
const csLinks = ["Sermons", "About", "Groups", "Events", "Announcements", "Give"];

export function LoopVideo({ service, videoRef, drift = false }: { service: Service; videoRef: VideoRef; drift?: boolean }) {
  const reduced = useReducedMotion();
  const poster = withBasePath(service.image ?? "");
  if (reduced || !service.video) {
    return <img data-video-poster src={poster} alt={service.alt ?? ""} width={1920} height={1080} loading="lazy" decoding="async" className={`${service.focus ? "svc-focus " : ""}absolute inset-0 w-full h-full object-cover`} />;
  }
  return (
    <video ref={videoRef} poster={poster} muted loop playsInline preload="none" aria-label={service.alt} className={`${drift ? "svc-drift " : ""}${service.focus ? "svc-focus " : ""}absolute inset-0 w-full h-full object-cover`}>
      {service.videoWebm && <source src={withBasePath(service.videoWebm)} type="video/webm" />}
      <source src={withBasePath(service.video)} type="video/mp4" />
    </video>
  );
}

export function WebsitesVisual({ service, videoRef }: { service: Service; videoRef: VideoRef }) {
  const rootRef = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const url = service.example?.href ?? "";
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  useEffect(() => {
    const root = rootRef.current;
    const card = root?.closest("article");
    if (!root || !card || reduced || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      root.style.setProperty("--mx", x.toFixed(3));
      root.style.setProperty("--my", y.toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      x = (e.clientX - r.left) / r.width - 0.5;
      y = (e.clientY - r.top) / r.height - 0.5;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      x = 0;
      y = 0;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    card.addEventListener("pointermove", onMove, { passive: true });
    card.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  return (
    <a
      ref={rootRef}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden="true"
      className={`svc-site group absolute inset-0 overflow-hidden bg-ink [container-type:inline-size] ${csDisplay.variable} ${csBody.variable}`}
    >
      <LoopVideo service={service} videoRef={videoRef} drift />
      <div className="cs-overlay absolute inset-0" />
      <div className="svc-browser absolute inset-x-0 top-0 z-[3] flex items-center gap-3 h-11 px-4 bg-ink/70 border-b border-white/10 text-paper">
        <span className="flex gap-1.5 shrink-0">
          <span className="size-2.5 rounded-pill bg-paper/25" />
          <span className="size-2.5 rounded-pill bg-paper/25" />
          <span className="size-2.5 rounded-pill bg-paper/25" />
        </span>
        <span className="flex-1 min-w-0 flex justify-center">
          <span className="svc-url flex items-center gap-2 max-w-full rounded-pill bg-paper/10 px-3.5 py-1 text-[13px] leading-5 text-paper/85">
            <svg viewBox="0 0 16 16" className="size-3 shrink-0 opacity-70" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3" y="7" width="10" height="7" rx="1.5" />
              <path d="M5.5 7V5a2.5 2.5 0 015 0v2" />
            </svg>
            <span className="svc-url-host truncate">{host}</span>
            <span className="svc-url-visit hidden whitespace-nowrap">Visit the live site ↗</span>
          </span>
        </span>
        <span className="hidden sm:flex items-center gap-1.5 shrink-0 text-[12px] uppercase tracking-[0.14em] text-spring">
          <span className="size-1.5 rounded-full bg-spring" />
          Live
        </span>
      </div>
      <div className="cs-nav absolute inset-x-0 top-11 z-[2] flex items-center gap-6 h-11 px-5">
        <img src={withBasePath("/work/cornerstone-logo.png")} alt="" width={480} height={99} className="h-[18px] w-auto shrink-0" />
        <ul className="cs-nav-links flex-1 justify-center gap-7">
          {csLinks.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <span className="cs-btn cs-btn-sm ml-auto">Watch Online</span>
        <svg className="cs-menu size-4 shrink-0 text-[#f0ece4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </div>
      <div className="svc-zone-hero">
        <div className="cs-hero">
          <p className="cs-eyebrow">East Longmeadow, MA<span className="cs-eyebrow-more"> — Sundays at 10am</span></p>
          <p className="cs-title">
            Transformed people
            <br />
            transform culture
          </p>
          <p className="cs-body">Our mission is to see our region transformed by the Gospel — cultivating fully devoted, fully equipped, fully effective disciples of Jesus.</p>
          <div className="cs-ctas">
            <span className="cs-btn">Learn more</span>
            <span className="cs-link">Watch a Sermon</span>
          </div>
        </div>
      </div>
    </a>
  );
}

const phases = [
  { title: "Days 1–30", rows: ["Fix what's broken", "Correct your basics everywhere"] },
  { title: "Days 31–60", rows: ["Sharpen your homepage", "Add one clear next step"] },
  { title: "Days 61–90", rows: ["Pick one channel to grow", "Measure, then adjust"] },
];

export function StrategyVisual() {
  return (
    <div className="absolute inset-0 bg-oasis-green overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle,rgb(246_241_234/0.5)_1px,transparent_1.5px)] bg-[length:22px_22px]" />
      <div className="svc-zone-plan">
        <div className="svc-plan rounded-[1.2em] bg-paper text-ink p-[1.4em] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
          <div className="flex items-baseline justify-between gap-[1em] mb-[1em]">
            <p className="font-semibold text-[1.5em] tracking-[-0.01em] leading-none">90-day roadmap</p>
            <p className="svc-plan-chips text-[0.8em] text-ink-muted">In priority order</p>
          </div>
          <div className="svc-plan-grid grid grid-cols-3 gap-[0.8em]">
            {phases.map((ph, pi) => (
              <div key={ph.title} className="svc-plan-col rounded-[0.8em] border border-ink/10 bg-white/70 p-[0.9em]">
                <p className="text-[0.75em] uppercase tracking-[0.12em] font-medium text-oasis-green mb-[0.7em]">{ph.title}</p>
                <ol className="flex flex-col gap-[0.6em]">
                  {ph.rows.map((r, i) => {
                    const n = pi * ph.rows.length + i + 1;
                    return (
                      <li key={r} className={`${i > 0 ? "svc-plan-extra " : ""}flex items-start gap-[0.55em] text-[0.95em] leading-[1.3]`}>
                        <span className="svc-plan-num mt-[0.05em] grid place-items-center size-[1.3em] shrink-0 rounded-full bg-ink text-paper text-[0.75em] font-semibold">{n}</span>
                        {r}
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
          <div className="svc-plan-handoff flex flex-wrap items-center gap-[0.45em] mt-[1em] pt-[0.9em] border-t border-ink/10">
            <span className="text-[0.8em] text-ink/55 mr-[0.2em]">Hand off to</span>
            {["You", "Your team", "Your web person", "Us"].map((c) => (
              <span key={c} className="rounded-pill bg-ink/8 px-[0.8em] py-[0.3em] text-[0.8em] font-medium">{c}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MapBackdrop() {
  const pins = [
    [120, 90], [610, 70], [700, 300], [90, 380], [450, 430], [300, 150], [540, 210],
  ];
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="800" height="500" fill="#0e141b" />
      <path d="M-20 360 C 140 300, 260 420, 420 350 S 700 250, 820 300" fill="none" stroke="#1a5c4a" strokeOpacity="0.55" strokeWidth="34" />
      <rect x="470" y="40" width="120" height="90" rx="10" fill="#1a5c4a" fillOpacity="0.28" />
      <rect x="60" y="180" width="110" height="80" rx="10" fill="#1a5c4a" fillOpacity="0.22" />
      <g stroke="#f6f1ea" strokeOpacity="0.09" strokeWidth="10" strokeLinecap="round">
        <path d="M0 140 H800" />
        <path d="M0 280 H800" />
        <path d="M220 0 V500" />
        <path d="M520 0 V500" />
        <path d="M60 0 L760 500" />
      </g>
      <g stroke="#f6f1ea" strokeOpacity="0.05" strokeWidth="4">
        <path d="M0 70 H800 M0 210 H800 M0 420 H800 M110 0 V500 M370 0 V500 M660 0 V500" />
      </g>
      {pins.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill="#8fcdb0" fillOpacity="0.45" />
      ))}
      <circle cx="380" cy="250" r="34" fill="#8fcdb0" fillOpacity="0.14" />
      <circle cx="380" cy="250" r="12" fill="#8fcdb0" />
    </svg>
  );
}

export function SearchVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <MapBackdrop />
      <div className="svc-zone-plan">
        <div className="svc-search flex flex-col gap-[0.8em]">
          <div className="flex items-center gap-[0.7em] rounded-pill bg-paper text-ink px-[1.1em] py-[0.7em] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]">
            <svg viewBox="0 0 20 20" className="size-[1.1em] shrink-0 text-ink/60" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="M13 13l4 4" strokeLinecap="round" />
            </svg>
            <span className="text-[1em]">bakery near me</span>
          </div>
          <div className="svc-search-grid grid grid-cols-[1.1fr_1fr] gap-[0.8em]">
            <div className="rounded-[0.9em] bg-paper text-ink p-[1em] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]">
              <div className="flex items-center gap-[0.5em]">
                <span className="size-[0.8em] rounded-full bg-oasis-green shrink-0" />
                <p className="font-semibold text-[1.15em] leading-tight">Your Business</p>
              </div>
              <p className="text-[0.85em] text-ink/60 mt-[0.3em]">Bakery · Open now</p>
              <p className="text-[0.95em] mt-[0.35em] text-soft-clay tracking-[0.1em]">★★★★★ <span className="tracking-normal text-[0.85em] text-ink/60">Reviews</span></p>
              <div className="svc-search-chips flex flex-wrap gap-[0.4em] mt-[0.7em]">
                {["Call", "Directions", "Website"].map((c) => (
                  <span key={c} className="rounded-pill border border-ink/15 px-[0.7em] py-[0.25em] text-[0.8em]">{c}</span>
                ))}
              </div>
            </div>
            <div className="svc-search-ai rounded-[0.9em] border border-spring/40 bg-ink/80 text-paper p-[1em]">
              <p className="text-[0.72em] uppercase tracking-[0.14em] text-spring mb-[0.5em]">AI answer</p>
              <p className="text-[0.9em] leading-[1.4] text-paper/85">Try Your Business, a local bakery with recent reviews and current hours.</p>
              <span className="inline-block mt-[0.6em] rounded-pill bg-paper/10 px-[0.7em] py-[0.25em] text-[0.75em] text-paper/70">yourbusiness.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
