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
const LAPTOP_O: Quad = [[0.500695, 0.235769], [0.82435, 0.234737], [0.829052, 0.634944], [0.500389, 0.632291]];
const PHONE: Quad = [[0.699684, 0.159106], [0.867183, 0.268475], [0.667286, 0.839138], [0.491895, 0.688263]];
// Cornerstone desktop UI extents in overlay px (of 1440): logo's left edge, headline's right edge.
const UI_LEFT = 32 / 1440;
const UI_HEAD_R = 1070 / 1440;
const DESK = 989 / 1440;
const UI_W = 412;
const UI_H = 892;
const UI_R = 41;
const MOCKUP = "/work/websites-mockup";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
// Scroll pacing: scroll position (of the 225vh dwell) to timeline u. Short laptop hold, then most of the scroll goes to the
// push-in, the breakout and the spiral landing, and a settled-phone rest before the next wipe.
const PACE: Pt[] = [[0, 0], [15 / 225, 0.12], [81 / 225, 0.42], [115 / 225, 0.5], [125 / 225, 0.54], [199 / 225, 0.84], [1, 1]];
const pace = (x: number) => {
  const i = Math.max(1, PACE.findIndex(([px]) => px >= x));
  const [[x0, y0], [x1, y1]] = [PACE[i - 1], PACE[i]];
  return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
};
const seg = (u: number, a: number, b: number) => clamp01((u - a) / (b - a));
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerpQ = (a: Quad, b: Quad, k: number) => a.map((p, i) => [lerp(p[0], b[i][0], k), lerp(p[1], b[i][1], k)]) as Quad;
const scaleQ = (q: Quad, c: Pt, s: number) => q.map(([x, y]) => [c[0] + s * (x - c[0]), c[1] + s * (y - c[1])]) as Quad;
const spiral = (q: Pt[], c: Pt, s: number, th: number) => {
  const [cos, sin] = [Math.cos(th) * s, Math.sin(th) * s];
  return q.map(([x, y]) => [c[0] + cos * (x - c[0]) - sin * (y - c[1]), c[1] + sin * (x - c[0]) + cos * (y - c[1])]) as Pt[];
};
const inner = (q: Quad) => [Math.max(q[0][0], q[3][0]), Math.max(q[0][1], q[1][1]), Math.min(q[1][0], q[2][0]), Math.min(q[2][1], q[3][1])];
const inside = (q: Pt[], [x, y]: Pt) => q.every(([ax, ay], i) => {
  const [bx, by] = q[(i + 1) % q.length];
  return (bx - ax) * (y - ay) - (by - ay) * (x - ax) >= 0;
});
// The part of a convex polygon inside an axis-aligned rectangle (Sutherland–Hodgman).
function clipRect(poly: Pt[], [l, t, r, b]: number[]) {
  const edges: [(p: Pt) => number, number, number][] = [[(p) => p[0] - l, 0, l], [(p) => r - p[0], 0, r], [(p) => p[1] - t, 1, t], [(p) => b - p[1], 1, b]];
  let out = poly;
  for (const [d, axis, v] of edges) {
    const src = out;
    out = [];
    src.forEach((p, i) => {
      const q = src[(i + 1) % src.length];
      if (d(p) >= 0) out.push(p);
      if (d(p) >= 0 !== d(q) >= 0) {
        const k = (v - p[axis]) / (q[axis] - p[axis]);
        out.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]);
      }
    });
  }
  return out;
}

function hmat(w: number, h: number, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: Quad) {
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / den;
  const k = (dx1 * dy3 - dx3 * dy1) / den;
  return [(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + k * x3) / h, (y3 - y0 + k * y3) / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1];
}
const homography = (w: number, h: number, q: Quad) => `matrix3d(${hmat(w, h, q).map((v) => +v.toFixed(8)).join(",")})`;
const project = (m: number[], q: Pt[]) => q.map(([x, y]) => {
  const w = m[3] * x + m[7] * y + 1;
  return [(m[0] * x + m[4] * y + m[12]) / w, (m[1] * x + m[5] * y + m[13]) / w] as Pt;
});
// Points in a homography's target plane, mapped back into the source box.
function unmap<T extends Pt[]>(m: number[], q: T) {
  const [a, b, c, d, e, f, g, h, i] = [m[0], m[4], m[12], m[1], m[5], m[13], m[3], m[7], 1];
  const inv = [e * i - f * h, c * h - b * i, b * f - c * e, f * g - d * i, a * i - c * g, c * d - a * f, d * h - e * g, b * g - a * h, a * e - b * d];
  return q.map(([x, y]) => {
    const w = inv[6] * x + inv[7] * y + inv[8];
    return [(inv[0] * x + inv[1] * y + inv[2]) / w, (inv[3] * x + inv[4] * y + inv[5]) / w];
  }) as T;
}
// The phone screen's outline (the UI overlay's rounded box), as a polygon in overlay px.
const SCREEN: Pt[] = [[UI_W - UI_R, UI_R, -Math.PI / 2], [UI_W - UI_R, UI_H - UI_R, 0], [UI_R, UI_H - UI_R, Math.PI / 2], [UI_R, UI_R, Math.PI]].flatMap(([cx, cy, a0]) =>
  Array.from({ length: 7 }, (_, i) => [cx + UI_R * Math.cos(a0 + (i * Math.PI) / 12), cy + UI_R * Math.sin(a0 + (i * Math.PI) / 12)] as Pt),
);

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
    // its logo a gutter past the column's text (it only ever moves away from it), the Cornerstone headline inside the card's
    // padding, and the screen low enough that the laptop's base leaves the card.
    const measure = () => {
      const W = root.clientWidth;
      const H = root.clientHeight;
      const sw = Math.max(W, (H * 16) / 9);
      const sh = (sw * 9) / 16;
      const ox = (W - sw) / 2;
      const oy = (H - sh) / 2;
      const px = (q: Quad) => q.map(([x, y]) => [x * sw, y * sh]) as Quad;
      const card: Quad = [[-ox, -oy], [W - ox, -oy], [W - ox, H - oy], [-ox, H - oy]];
      const pad = texts[0] ? parseFloat(getComputedStyle(texts[0]).paddingRight) || 0 : 0;
      const col = Math.max(0, ...texts.map((t) => t.offsetWidth - pad));
      const x0 = LAPTOP_O[0][0] * sw + ox;
      const y0 = LAPTOP_O[0][1] * sh + oy;
      const w0 = (LAPTOP_O[1][0] - LAPTOP_O[0][0]) * sw;
      const h0 = (LAPTOP_O[3][1] - LAPTOP_O[0][1]) * sh;
      const left = col + Math.max(20, W * 0.02);
      const S = Math.max(1, (W - pad - left) / (UI_HEAD_R - UI_LEFT) / w0);
      const fx = left - UI_LEFT * w0 * S;
      const fy = h0 * S < H ? H - 0.97 * h0 * S : (H - h0 * S) / 2;
      const anchor: Pt = S > 1.01 ? [(fx - S * x0) / (1 - S), (fy - S * y0) / (1 - S)] : [x0 + w0 / 2, y0 + h0 / 2];
      const a: Pt = [anchor[0] - ox, anchor[1] - oy];

      // Breakout: the film overfills the card a little so its feathered edge has left the card when it arrives.
      const cc: Pt = [W / 2 - ox, H / 2 - oy];
      const f1 = 0.05 * H;
      const cardO = scaleQ(card, cc, 1 + (2.4 * f1) / H);

      // Landing: the phone scene starts zoomed (and turned upright) about a fixed point so its screen covers the card, then
      // spirals down to rest; the film is clipped to that screen the whole way, and shrinks only as fast as the screen allows.
      const ph = px(PHONE);
      const pc: Pt = [ph.reduce((s, p) => s + p[0], 0) / 4, ph.reduce((s, p) => s + p[1], 0) / 4];
      const up = [(ph[2][0] + ph[3][0] - ph[0][0] - ph[1][0]) / 2, (ph[2][1] + ph[3][1] - ph[0][1] - ph[1][1]) / 2];
      const th0 = Math.PI / 2 - Math.atan2(up[1], up[0]);
      const cardR = [-ox, -oy, W - ox, H - oy];
      const covers = (z: number) => {
        const q = spiral(scaleQ(ph, pc, 0.9), pc, z, th0).map(([x, y]) => [x - pc[0] + cc[0], y - pc[1] + cc[1]] as Pt);
        return card.every((p) => inside(q, p));
      };
      let lo = 1, hi = 60;
      for (let i = 0; i < 30; i++) [lo, hi] = covers((lo + hi) / 2) ? [lo, (lo + hi) / 2] : [(lo + hi) / 2, hi];
      const z0 = hi;
      const [c0, s0] = [z0 * Math.cos(th0), z0 * Math.sin(th0)];
      const rx = cc[0] - c0 * pc[0] + s0 * pc[1];
      const ry = cc[1] - s0 * pc[0] - c0 * pc[1];
      const det = (1 - c0) ** 2 + s0 ** 2;
      const zo: Pt = [((1 - c0) * rx - s0 * ry) / det, (s0 * rx + (1 - c0) * ry) / det];
      const clipAt = (e: number) => spiral(ph, zo, z0 ** (1 - e), th0 * (1 - e)) as Quad;
      const N = 64;
      const jMax = Array.from({ length: N + 1 }, (_, i) => {
        const e = i / N;
        const vis = clipRect(spiral(clipAt(e), clipAt(e).reduce((c, p) => [c[0] + p[0] / 4, c[1] + p[1] / 4], [0, 0]) as Pt, 1 + 0.02 * (1 - e), 0), cardR);
        let jl = 0, jh = 1;
        for (let k = 0; k < 18; k++) {
          const j = (jl + jh) / 2;
          if (vis.every((p) => inside(lerpQ(cardO, ph, j), p))) jl = j;
          else jh = j;
        }
        return i === N ? 1 : jl;
      });
      for (let i = N - 1; i >= 0; i--) jMax[i] = Math.min(jMax[i], jMax[i + 1]);
      const jAt = (e: number) => {
        const i = Math.min(N - 1, Math.floor(e * N));
        return lerp(jMax[i], jMax[i + 1], e * N - i);
      };
      return { W, H, sw, S, a, cardO, f0: 0.2 * W, f1, lap: px(LAPTOP_O), ph, zo, z0, th0, clipAt, jAt };
    };
    let g = measure();
    let last: number | null = null;
    let lastStill = false;

    // The screen (content + desktop UI) lives inside the scaled laptop layer, placed by the CSS homography in globals.css.
    // In the film phase the content alone grows to overfill the card, revealed by a feathered rectangle in the mask that
    // stays inside the content (so its edge is never seen) while the desktop UI stays on the screen and fades.
    const draw = (u: number) => {
      const s = g.S ** ease(seg(u, 0.12, 0.42));
      const film = ease(seg(u, 0.42, 0.5));
      const e = ease(seg(u, 0.54, 0.84));
      const uiIn = seg(u, 0.76, 0.9);
      const hud = (1 - seg(u, 0.47, 0.54)).toFixed(3);
      // Once only the film is left in the laptop layer, its scale moves into the film's own transform: WebKit misplaces a
      // perspective matrix3d inside a scaled ancestor.
      const flat = u >= 0.54;
      const local = (q: Quad) => (flat ? q : scaleQ(q, g.a, 1 / s));

      laptop.style.transformOrigin = `${g.a[0].toFixed(2)}px ${g.a[1].toFixed(2)}px`;
      laptop.style.transform = flat ? "none" : `scale(${s.toFixed(4)})`;
      glass.style.opacity = (1 - seg(u, 0.3, 0.42)).toFixed(3);
      desk.style.opacity = hud;
      shade.style.opacity = hud;
      if (u >= 0.5) root.dataset.phase = "phone";
      else if (u > 0.42) root.dataset.phase = "film";
      else delete root.dataset.phase;

      const cs = content.style;
      cs.removeProperty("clip-path");
      delete content.dataset.mask;
      for (const p of ["--gp", "--gs", "--fx", "--fy"]) mask.style.removeProperty(p);
      phone.style.opacity = u >= 0.5 ? "1" : "0";

      if (u <= 0.42) {
        for (const p of ["width", "height", "transform"]) cs.removeProperty(p);
      } else if (u < 0.5) {
        const quad = lerpQ(scaleQ(g.lap, g.a, s), g.cardO, film);
        const w = lerp(g.sw, g.W, film);
        const h = lerp(g.sw * DESK, g.H, film);
        cs.width = `${w.toFixed(2)}px`;
        cs.height = `${h.toFixed(2)}px`;
        cs.transform = homography(w, h, local(quad));
        const [l, t, r, b] = inner(local(quad));
        const f = Math.min(lerp(g.f0, g.f1, film) / s, (r - l) / 2, (b - t) / 2);
        mask.style.setProperty("--gp", `${l.toFixed(2)}px ${t.toFixed(2)}px`);
        mask.style.setProperty("--gs", `${(r - l).toFixed(2)}px ${(b - t).toFixed(2)}px`);
        mask.style.setProperty("--fx", `${f.toFixed(2)}px`);
        mask.style.setProperty("--fy", `${f.toFixed(2)}px`);
      } else {
        const clipQ = g.clipAt(e);
        const z = g.z0 ** (1 - e);
        phone.style.transformOrigin = `${g.zo[0].toFixed(2)}px ${g.zo[1].toFixed(2)}px`;
        phone.style.transform = `rotate(${(g.th0 * (1 - e)).toFixed(5)}rad) scale(${z.toFixed(4)})`;
        const j = g.jAt(e);
        const w = lerp(g.W, UI_W, j);
        const h = lerp(g.H, UI_H, j);
        const m = hmat(w, h, local(lerpQ(g.cardO, g.ph, j)));
        cs.width = `${w.toFixed(2)}px`;
        cs.height = `${h.toFixed(2)}px`;
        cs.transform = homography(w, h, local(lerpQ(g.cardO, g.ph, j)));
        // The film is cut to the phone's screen outline, carried into the content box's own coordinates.
        const outline = unmap(m, project(hmat(UI_W, UI_H, local(clipQ)), SCREEN));
        cs.clipPath = `polygon(${outline.map(([x, y]) => `${x.toFixed(2)}px ${y.toFixed(2)}px`).join(",")})`;
        if (e > 0.85) content.dataset.mask = "punch";
      }

      ui.style.opacity = uiIn.toFixed(3);
      ui.style.transform = uiIn > 0 ? homography(UI_W, UI_H, g.clipAt(e)) : "";
    };

    const reset = () => {
      for (const p of ["width", "height", "transform", "clip-path"]) content.style.removeProperty(p);
      delete content.dataset.mask;
      delete root.dataset.still;
      delete root.dataset.phase;
      for (const p of ["--gp", "--gs", "--fx", "--fy"]) mask.style.removeProperty(p);
      for (const el of [laptop, phone]) el.style.removeProperty("transform-origin");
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

    const apply: MatchCut = (p, still = false) => {
      const u = p === null ? null : pace(clamp01(p));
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
  { title: "Days 1 to 30", rows: ["Fix what's broken", "Correct your basics everywhere"] },
  { title: "Days 31 to 60", rows: ["Sharpen your homepage", "Add one clear next step"] },
  { title: "Days 61 to 90", rows: ["Pick one channel to grow", "Measure, then adjust"] },
];

export function StrategyVisual() {
  return (
    <div className="absolute inset-0 bg-ink overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle,rgb(219_138_18/0.7)_1px,transparent_1.5px)] bg-[length:22px_22px]" />
      <div className="svc-zone-plan">
        <div className="svc-plan rounded-[1.2em] bg-paper text-ink p-[1.4em] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
          <div className="flex items-baseline justify-between gap-[1em] mb-[1em]">
            <p className="font-semibold text-[1.5em] tracking-[-0.01em] leading-none">90-day roadmap</p>
            <p className="svc-plan-chips text-[0.8em] text-ink-muted">In priority order</p>
          </div>
          <div className="svc-plan-grid grid grid-cols-3 gap-[0.8em]">
            {phases.map((ph, pi) => (
              <div key={ph.title} className="svc-plan-col rounded-[0.8em] border border-ink/10 bg-white/70 p-[0.9em]">
                <p className="text-[0.75em] uppercase tracking-[0.12em] font-medium text-ink mb-[0.7em] border-t-[0.25em] border-accent pt-[0.5em]">{ph.title}</p>
                <ol className="flex flex-col gap-[0.6em]">
                  {ph.rows.map((r, i) => {
                    const n = pi * ph.rows.length + i + 1;
                    return (
                      <li key={r} className={`${i > 0 ? "svc-plan-extra " : ""}flex items-start gap-[0.55em] text-[0.95em] leading-[1.3]`}>
                        <span className="svc-plan-num mt-[0.05em] grid place-items-center size-[1.3em] shrink-0 rounded-full bg-accent text-ink text-[0.75em] font-semibold">{n}</span>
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
      <path d="M-20 360 C 140 300, 260 420, 420 350 S 700 250, 820 300" fill="none" stroke="#f6f1ea" strokeOpacity="0.06" strokeWidth="34" />
      <rect x="470" y="40" width="120" height="90" rx="10" fill="#f6f1ea" fillOpacity="0.05" />
      <rect x="60" y="180" width="110" height="80" rx="10" fill="#f6f1ea" fillOpacity="0.05" />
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
        <circle key={`${x}-${y}`} cx={x} cy={y} r="7" className="fill-accent" fillOpacity="0.45" />
      ))}
      <circle cx="380" cy="250" r="34" className="fill-accent" fillOpacity="0.14" />
      <circle cx="380" cy="250" r="12" className="fill-accent" />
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
                <span className="size-[0.8em] rounded-full bg-accent shrink-0" />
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
            <div className="svc-search-ai rounded-[0.9em] border border-accent/50 bg-ink/80 text-paper p-[1em]">
              <p className="text-[0.72em] uppercase tracking-[0.14em] text-accent mb-[0.5em]">AI answer</p>
              <p className="text-[0.9em] leading-[1.4] text-paper/85">Try Your Business, a local bakery with recent reviews and current hours.</p>
              <span className="inline-block mt-[0.6em] rounded-pill bg-paper/10 px-[0.7em] py-[0.25em] text-[0.75em] text-paper/70">yourbusiness.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
