"use client";

import { useEffect, useRef } from "react";
import type { Service } from "@/content/site";
import { withBasePath } from "@/lib/utils";

type VideoRef = (el: HTMLVideoElement | null) => void;

export function LoopVideo({ service, videoRef }: { service: Service; videoRef: VideoRef }) {
  const poster = withBasePath(service.image ?? "");
  if (!service.video) {
    return <img data-video-poster src={poster} alt={service.alt ?? ""} width={1920} height={1080} loading="lazy" decoding="async" className={`${service.focus ? "svc-focus " : ""}absolute inset-0 w-full h-full object-cover`} />;
  }
  return (
    <>
      <img data-nojs-poster src={poster} alt={service.alt ?? ""} width={1920} height={1080} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
      <video ref={videoRef} data-loop poster={poster} muted loop playsInline preload="none" aria-label={service.alt} className={`${service.focus ? "svc-focus " : ""}absolute inset-0 w-full h-full object-cover`}>
        {service.videoWebm && <source src={withBasePath(service.videoWebm)} type="video/webm" />}
        <source src={withBasePath(service.video)} type="video/mp4" />
      </video>
    </>
  );
}

type Pt = [number, number];
type Quad = [Pt, Pt, Pt, Pt];
export type MatchCut = (u: number | null, still?: boolean) => void;

// Display corners (TL, TR, BR, BL) normalized to the 16:9 scenes: laptop from the fitted screen model, overscanned 3px@2560
// so the mask (not the content edge) defines the boundary; phone from pr6-screen-quads.json. globals.css holds the same laptop fit as a CSS matrix.
const LAPTOP: Quad = [[0.501866, 0.237848], [0.823202, 0.236824], [0.827855, 0.632851], [0.501563, 0.630217]];
const LAPTOP_O: Quad = [[0.500695, 0.235769], [0.82435, 0.234737], [0.829052, 0.634944], [0.500389, 0.632291]];
const PHONE: Quad = [[0.699684, 0.159106], [0.867183, 0.268475], [0.667286, 0.839138], [0.491895, 0.688263]];
const PHONE_C: Pt = [0.681512, 0.488745];
// Cornerstone desktop UI extents in overlay px (of 1440): logo's left edge, headline's right edge.
const UI_LEFT = 32 / 1440;
const UI_HEAD_R = 1070 / 1440;
const CORNER_R = 13 / 2560;
const NOTCH_B = 0.2556;
const DESK = 989 / 1440;
const UI_W = 412;
const UI_H = 892;
const MOCKUP = "/work/websites-mockup";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const seg = (u: number, a: number, b: number) => clamp01((u - a) / (b - a));
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerpQ = (a: Quad, b: Quad, k: number) => a.map((p, i) => [lerp(p[0], b[i][0], k), lerp(p[1], b[i][1], k)]) as Quad;
const scaleQ = (q: Quad, c: Pt, s: number) => q.map(([x, y]) => [c[0] + s * (x - c[0]), c[1] + s * (y - c[1])]) as Quad;

function homography(w: number, h: number, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: Quad) {
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / den;
  const k = (dx1 * dy3 - dx3 * dy1) / den;
  const m = [(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + k * x3) / h, (y3 - y0 + k * y3) / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1];
  return `matrix3d(${m.map((v) => +v.toFixed(8)).join(",")})`;
}

const srcSet = (name: string, ratio: "16x9" | "3x4", ext: string) =>
  (ratio === "16x9" ? [900, 1600, 2560] : [900, 1080]).map((w) => `${withBasePath(`${MOCKUP}/${name}-${ratio}-${w}.${ext}`)} ${w}w`).join(", ");

function Scene({ name, portrait = false, exts = ["avif", "webp", "jpg"], className = "", imgRef }: { name: string; portrait?: boolean; exts?: string[]; className?: string; imgRef?: React.Ref<HTMLImageElement> }) {
  const sizes = "(min-width: 768px) 92vw, 100vw";
  const type = (ext: string) => `image/${ext === "jpg" ? "jpeg" : ext}`;
  const last = exts[exts.length - 1];
  return (
    <picture>
      {portrait && exts.map((ext) => <source key={ext} media="(max-width: 767px)" type={type(ext)} srcSet={srcSet(name, "3x4", ext)} sizes="100vw" />)}
      {exts.slice(0, -1).map((ext) => <source key={ext} type={type(ext)} srcSet={srcSet(name, "16x9", ext)} sizes={sizes} />)}
      <img ref={imgRef} src={withBasePath(`${MOCKUP}/${name}-16x9-1600.${last}`)} srcSet={srcSet(name, "16x9", last)} sizes={sizes} alt="" width={1600} height={900} loading="lazy" decoding="async" className={`absolute inset-0 w-full h-full object-cover ${className}`} />
    </picture>
  );
}

const maskVars = Object.fromEntries(
  [["16x9", 900], ["16x9", 1600], ["16x9", 2560], ["3x4", 900], ["3x4", 1080]].map(([r, w]) => [`--m-${r}-${w}`, `url("${withBasePath(`${MOCKUP}/laptop-scene-a-screen-mask-${r}-${w}.webp`)}")`]),
) as React.CSSProperties;

export function WebsitesVisual({ service, videoRef, onMatchCut }: { service: Service; videoRef: VideoRef; onMatchCut: (fn: MatchCut | null) => void }) {
  const rootRef = useRef<HTMLAnchorElement>(null);
  const laptopRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const deskRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const glassRef = useRef<HTMLImageElement>(null);
  const uiRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const laptop = laptopRef.current;
    const phone = phoneRef.current;
    const mask = maskRef.current;
    const content = contentRef.current;
    const desk = deskRef.current;
    const shade = shadeRef.current;
    const glass = glassRef.current;
    const ui = uiRef.current;
    if (!root || !laptop || !phone || !mask || !content || !desk || !shade || !glass || !ui) return;
    const texts = Array.from(root.closest(".svc-layer")?.parentElement?.querySelectorAll<HTMLElement>(".svc-text") ?? []);

    // Push-in target: the laptop scales about an anchor chosen so the screen grows into the card right of the text column,
    // its logo a gutter past the column (it only ever moves away from it) and the Cornerstone headline inside the card's padding.
    const measure = () => {
      const W = root.clientWidth;
      const H = root.clientHeight;
      const sw = Math.max(W, (H * 16) / 9);
      const sh = (sw * 9) / 16;
      const ox = (W - sw) / 2;
      const oy = (H - sh) / 2;
      const px = (q: Quad) => q.map(([x, y]) => [x * sw, y * sh]) as Quad;
      const card: Quad = [[-ox, -oy], [W - ox, -oy], [W - ox, H - oy], [-ox, H - oy]];
      const col = Math.max(0, ...texts.map((t) => t.offsetWidth));
      const pad = texts[0] ? parseFloat(getComputedStyle(texts[0]).paddingRight) || 0 : 0;
      const x0 = LAPTOP_O[0][0] * sw + ox;
      const y0 = LAPTOP_O[0][1] * sh + oy;
      const w0 = (LAPTOP_O[1][0] - LAPTOP_O[0][0]) * sw;
      const h0 = (LAPTOP_O[3][1] - LAPTOP_O[0][1]) * sh;
      const left = col + Math.max(24, W * 0.03);
      const S = Math.max(1, (W - pad - left) / (UI_HEAD_R - UI_LEFT) / w0);
      const fx = left - UI_LEFT * w0 * S;
      const fy = (H - h0 * S) / 2;
      const anchor: Pt = S > 1.01 ? [(fx - S * x0) / (1 - S), (fy - S * y0) / (1 - S)] : [x0 + w0 / 2, y0 + h0 / 2];
      const a: Pt = [Math.min(W, Math.max(0, anchor[0])) - ox, Math.min(H, Math.max(0, anchor[1])) - oy];
      const r = CORNER_R * sw;
      const inner = [Math.max(LAPTOP[0][0], LAPTOP[3][0]) * sw + r, Math.max(NOTCH_B * sh + 1, (Math.max(LAPTOP[0][1], LAPTOP[1][1]) * sh + r)), Math.min(LAPTOP[1][0], LAPTOP[2][0]) * sw - r, Math.min(LAPTOP[2][1], LAPTOP[3][1]) * sh - r];
      const cl = scaleQ(card, a, 1 / S);
      return {
        W, H, sw, card, S, a, inner,
        outer: [cl[0][0], cl[0][1], cl[2][0], cl[2][1]],
        lap: px(LAPTOP_O),
        ph: px(PHONE),
        pc: [PHONE_C[0] * sw, PHONE_C[1] * sh] as Pt,
      };
    };
    let g = measure();
    let last: number | null = null;
    let lastStill = false;

    // The screen (content + desktop UI) lives inside the scaled laptop layer, placed by the CSS homography in globals.css.
    // In the film phase the content alone breaks out to fill the card, revealed by a growing rectangle in the mask,
    // while the desktop UI stays on the screen, right of the column; it fades before the content lands in the phone.
    const draw = (u: number) => {
      const s = g.S ** ease(seg(u, 0.12, 0.42));
      const film = ease(seg(u, 0.42, 0.5));
      const land = ease(seg(u, 0.54, 0.82));
      const phoneIn = seg(u, 0.52, 0.6);
      const ps = 1 + 0.15 * (1 - ease(seg(u, 0.54, 0.9)));
      const uiIn = seg(u, 0.74, 0.9);
      const hud = (1 - seg(u, 0.47, 0.54)).toFixed(3);

      laptop.style.transformOrigin = `${g.a[0].toFixed(2)}px ${g.a[1].toFixed(2)}px`;
      laptop.style.transform = `scale(${s.toFixed(4)})`;
      glass.style.opacity = (1 - seg(u, 0.3, 0.42)).toFixed(3);
      desk.style.opacity = hud;
      shade.style.opacity = hud;
      phone.style.opacity = phoneIn.toFixed(3);
      phone.style.transform = `scale(${ps.toFixed(4)})`;
      if (u >= 0.5) root.dataset.phase = "phone";
      else if (u > 0.42) root.dataset.phase = "film";
      else delete root.dataset.phase;

      if (u > 0.42 && u < 0.5) {
        const [l, t, r, b] = g.inner.map((v, i) => lerp(v, g.outer[i], film));
        mask.style.setProperty("--gp", `${l.toFixed(2)}px ${t.toFixed(2)}px`);
        mask.style.setProperty("--gs", `${(r - l).toFixed(2)}px ${(b - t).toFixed(2)}px`);
      } else {
        mask.style.removeProperty("--gp");
        mask.style.removeProperty("--gs");
      }

      const phoneQ = scaleQ(g.ph, g.pc, ps);
      const cs = content.style;
      if (u <= 0.42) {
        for (const p of ["width", "height", "transform", "border-radius"]) cs.removeProperty(p);
        delete content.dataset.mask;
      } else {
        const early = u < 0.54;
        const quad = early ? lerpQ(scaleQ(g.lap, g.a, s), g.card, film) : lerpQ(g.card, phoneQ, land);
        const local = scaleQ(quad, g.a, 1 / s);
        const w = early ? lerp(g.sw, g.W, film) : lerp(g.W, UI_W, land);
        const h = early ? lerp(g.sw * DESK, g.H, film) : lerp(g.H, UI_H, land);
        cs.width = `${w.toFixed(2)}px`;
        cs.height = `${h.toFixed(2)}px`;
        cs.transform = homography(w, h, local);
        cs.borderRadius = early ? "" : `${(land * 0.1 * w).toFixed(2)}px`;
        if (!early && land > 0.85) content.dataset.mask = "punch";
        else delete content.dataset.mask;
      }

      ui.style.opacity = uiIn.toFixed(3);
      ui.style.transform = uiIn > 0 ? homography(UI_W, UI_H, phoneQ) : "";
    };

    const reset = () => {
      for (const p of ["width", "height", "transform", "border-radius"]) content.style.removeProperty(p);
      delete content.dataset.mask;
      delete root.dataset.still;
      delete root.dataset.phase;
      mask.style.removeProperty("--gp");
      mask.style.removeProperty("--gs");
      laptop.style.removeProperty("transform-origin");
      for (const el of [laptop, phone, ui, glass, desk, shade]) for (const p of ["transform", "opacity"]) el.style.removeProperty(p);
    };

    // Paused: laptop still before the cut's midpoint, settled phone (poster under the UI) after it.
    let mode = "off";
    const render = () => {
      const next = last === null || (lastStill && last < 0.5) ? "off" : lastStill ? "phone" : "live";
      if (next !== mode) {
        reset();
        mode = next;
      }
      if (mode === "phone") {
        root.dataset.still = "phone";
        draw(1);
      } else if (mode === "live") draw(last!);
    };

    const apply: MatchCut = (u, still = false) => {
      if (u === last && still === lastStill) return;
      last = u;
      lastStill = still;
      render();
    };
    const ro = new ResizeObserver(() => {
      g = measure();
      render();
    });
    ro.observe(root);
    texts.forEach((t) => ro.observe(t));
    onMatchCut(apply);
    return () => {
      ro.disconnect();
      onMatchCut(null);
    };
  }, [onMatchCut]);

  const poster = withBasePath(service.image ?? "");
  return (
    <a ref={rootRef} href={service.example?.href ?? ""} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="mc absolute inset-0 overflow-hidden bg-ink">
      <div className="mc-scene">
        <div ref={phoneRef} className="mc-phone absolute inset-0">
          <Scene name="phone-wood" />
        </div>
        <div ref={laptopRef} className="mc-laptop absolute inset-0">
          <Scene name="laptop-scene-a" portrait className="mc-laptop-img" />
          <div ref={maskRef} className="mc-mask" style={maskVars}>
            <div ref={contentRef} className="mc-content">
              <img data-nojs-poster src={poster} alt="" width={1920} height={1080} loading="lazy" decoding="async" className="mc-video mc-poster" />
              <video
                ref={videoRef}
                data-loop
                poster={poster}
                muted
                loop
                playsInline
                preload="none"
                aria-label={service.alt}
                className="mc-video"
              >
                {service.videoWebm && <source src={withBasePath(service.videoWebm)} type="video/webm" />}
                {service.video && <source src={withBasePath(service.video)} type="video/mp4" />}
              </video>
              <div ref={shadeRef} className="mc-shade" />
            </div>
            <div ref={deskRef} className="mc-desk">
              <img
                src={withBasePath(`${MOCKUP}/cornerstone-desktop-ui-1440.webp`)}
                srcSet={`${withBasePath(`${MOCKUP}/cornerstone-desktop-ui-1440.webp`)} 1440w, ${withBasePath(`${MOCKUP}/cornerstone-desktop-ui-2880.webp`)} 2880w`}
                sizes="(min-width: 768px) 92vw, 100vw"
                alt=""
                width={1440}
                height={989}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <Scene name="laptop-scene-a-glass" portrait exts={["webp"]} className="mc-glass" imgRef={glassRef} />
        </div>
        <img ref={uiRef} src={withBasePath(`${MOCKUP}/phone-ui-overlay@2x.webp`)} alt="" width={UI_W} height={UI_H} loading="lazy" decoding="async" className="mc-ui" />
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
            <span className="text-[0.8em] text-ink-subtle mr-[0.2em]">Hand off to</span>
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
