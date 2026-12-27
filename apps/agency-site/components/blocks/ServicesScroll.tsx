"use client";

import { useCallback, useEffect, useRef } from "react";
import { LoopVideo, type MatchCut, SearchVisual, StrategyVisual, WebsitesVisual } from "@/components/blocks/ServiceVisuals";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { Service } from "@/content/site";
import { isMotionPaused, subscribeMotion } from "@/lib/motionPref";
import { vtOfferName } from "@/lib/utils";

const PIN_QUERY = "(min-width: 768px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) and (scripting: enabled)";
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const SCRIM_FADE = 256; // px; matches the 16rem fade of .svc-scrim in globals.css

function fitFocus(layer: HTMLElement, pinned: boolean) {
  const media = layer.querySelector<HTMLElement>(".svc-focus");
  const raw = layer.dataset.focus;
  if (!media || !raw) return;
  if (!pinned) {
    media.style.transform = "";
    media.style.transformOrigin = "";
    media.style.objectPosition = "";
    return;
  }
  const boxes: [number, number, number, number][] = JSON.parse(raw);
  const card = layer.getBoundingClientRect();
  const W = card.width;
  const H = card.height;
  const text = layer.querySelector<HTMLElement>(".svc-text");
  if (!text) return;
  // The shared text column (--cw, which the scrim also uses) and the scrim's opaque half, full height.
  const col = Math.max(text.getBoundingClientRect().right - card.left, parseFloat(getComputedStyle(layer).getPropertyValue("--cw")) || 0);
  const blockR = col + SCRIM_FADE * 0.5;
  const k = Math.max(W / 16, H / 9);
  const vw = 16 * k;
  const vh = 9 * k;
  const dx = (W - vw) / 2;
  let best = { s: 1, ox: 0.5, oy: 0.5, py: 0.5, score: -Infinity };
  for (let s = 1; s <= 2.6001 && best.score < 0; s += 0.05) {
    for (let py = 0; py <= 1.0001; py += 0.1) {
    const dy = (H - vh) * py;
    for (let ox = 0; ox <= 1.0001; ox += 0.05) {
      for (let oy = 0; oy <= 1.0001; oy += 0.05) {
        let score = Infinity;
        for (const [x0, y0, x1, y1] of boxes) {
          const m = (px: number, py: number) => [ox * W + s * (dx + px * vw - ox * W), oy * H + s * (dy + py * vh - oy * H)];
          const [l, t] = m(x0, y0);
          const [r, b] = m(x1, y1);
          // Cropping a face off the card costs more than letting it drift into the scrim's fade.
          score = Math.min(score, 3 * Math.min(l, t, W - r, H - b), l - blockR);
        }
        if (score > best.score) best = { s, ox, oy, py, score };
      }
    }
    }
  }
  media.style.objectPosition = `50% ${(best.py * 100).toFixed(0)}%`;
  media.style.transformOrigin = `${(best.ox * 100).toFixed(0)}% ${(best.oy * 100).toFixed(0)}%`;
  media.style.transform = `scale(${best.s.toFixed(2)})`;
}
// Stacked, these cards take their height from the in-flow panel zone (.svc-zone-plan keeps the card's ratio as a minimum).
const hasPanel = (s: Service) => s.visual === "strategy" || s.visual === "search";
const WIPE = 0.7;
// Pinned scroll is the track minus one screen: 225vh for the Websites match-cut alone (DWELL), then ~92vh per later card.
const TRACK_VH = 587.5;
const DWELL = 225 / (TRACK_VH - 100);
const stepOf = (n: number) => (1 - DWELL) / (n - 2 + (1 + WIPE) / 2);
const wipeStart = (i: number, n: number) => DWELL + (i - 1) * stepOf(n);
const restAt = (i: number, n: number) => (i === 0 ? 0.02 : Math.min(0.98, wipeStart(i, n) + ((1 + WIPE) / 2) * stepOf(n)));
const tagAt = (i: number, n: number) => (i === 0 ? 0 : i === n - 1 ? 1 : restAt(i, n));
const revealAt = (p: number, i: number, n: number) => (i === 0 ? 1 : clamp((p - wipeStart(i, n)) / (WIPE * stepOf(n))));

interface ServicesScrollProps {
  id?: string;
  eyebrow: string;
  services: Service[];
}

export function ServicesScroll({ id, eyebrow, services }: ServicesScrollProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLElement | null)[]>([]);
  const labelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const matchCut = useRef<MatchCut | null>(null);
  const onMatchCut = useCallback((fn: MatchCut | null) => {
    matchCut.current = fn;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const pin = pinRef.current;
    if (!track || !pin) return;
    const mql = window.matchMedia(PIN_QUERY);
    let frame = 0;
    let active = -1;
    const playing: boolean[] = [];
    const n = layerRefs.current.length;

    const setVideo = (i: number, wantIn: boolean) => {
      const want = wantIn && !isMotionPaused();
      const v = videoRefs.current[i];
      if (!v || want === !!playing[i]) return;
      playing[i] = want;
      if (want) v.play().catch(() => {});
      else v.pause();
    };

    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const onScreen = rect.bottom > 0 && rect.top < vh;

      document.documentElement.toggleAttribute("data-svc-pinned", mql.matches && rect.top <= 1 && rect.bottom >= vh - 1);

      if (!mql.matches) {
        matchCut.current?.(null);
        layerRefs.current.forEach((el) => el?.querySelector<HTMLElement>(".svc-text")?.style.removeProperty("pointer-events"));
        videoRefs.current.forEach((v, i) => {
          if (!v) return;
          const r = v.getBoundingClientRect();
          setVideo(i, r.bottom > vh * 0.15 && r.top < vh * 0.85);
        });
        return;
      }

      const distance = Math.max(1, track.offsetHeight - vh);
      const p = clamp(-rect.top / distance);
      const t = layerRefs.current.map((_, i) => revealAt(p, i, n));
      pin.style.setProperty("--p", p.toFixed(4));
      layerRefs.current.forEach((el, i) => {
        el?.style.setProperty("--t", t[i].toFixed(4));
        el?.style.setProperty("--out", (t[i + 1] ?? 0).toFixed(4));
        // Text columns sit above every card's media, so a faded-out one must not catch clicks meant for the card showing.
        const text = el?.querySelector<HTMLElement>(".svc-text");
        if (text) text.style.pointerEvents = t[i] > 0.6 && (t[i + 1] ?? 0) < 0.2 ? "" : "none";
      });

      matchCut.current?.(clamp(p / DWELL), isMotionPaused());

      const next = t.filter((v, i) => i > 0 && v >= 0.5).length;
      if (next !== active) {
        active = next;
        labelRefs.current.forEach((el, i) => el?.setAttribute("aria-current", i === next ? "true" : "false"));
      }
      videoRefs.current.forEach((v, i) => setVideo(i, onScreen && t[i] > 0 && (t[i + 1] ?? 0) < 1));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Every card shares the widest column and the tallest detail block, so headline, line and CTAs never move between wipes.
    const stage = layerRefs.current[0]?.parentElement;
    const ro = new ResizeObserver(() => {
      const pinned = mql.matches;
      if (stage) {
        stage.style.setProperty("--dmin", "0px");
        stage.style.setProperty("--cw", "auto");
        let cw = 0;
        let dmin = 0;
        layerRefs.current.forEach((el) => {
          dmin = Math.max(dmin, el?.querySelector<HTMLElement>(".svc-detail")?.offsetHeight ?? 0);
        });
        // The big words' size depends on --dmin, so set it before measuring the column.
        stage.style.setProperty("--dmin", `${dmin}px`);
        layerRefs.current.forEach((el) => {
          cw = Math.max(cw, el?.querySelector<HTMLElement>(".svc-text")?.offsetWidth ?? 0);
        });
        stage.style.setProperty("--cw", `${cw}px`);
      }
      layerRefs.current.forEach((el) => el && fitFocus(el, pinned));
    });
    const refit = () => layerRefs.current.forEach((el) => el && fitFocus(el, mql.matches));
    mql.addEventListener("change", refit);
    window.addEventListener("resize", refit, { passive: true });
    layerRefs.current.forEach((el) => {
      const text = el?.querySelector<HTMLElement>(".svc-text");
      if (text) ro.observe(text);
    });

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    mql.addEventListener("change", onScroll);
    const unsubMotion = subscribeMotion(onScroll);
    return () => {
      unsubMotion();
      cancelAnimationFrame(frame);
      ro.disconnect();
      document.documentElement.removeAttribute("data-svc-pinned");
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mql.removeEventListener("change", onScroll);
      mql.removeEventListener("change", refit);
      window.removeEventListener("resize", refit);
    };
  }, []);

  const scrollToItem = (i: number, behavior: ScrollBehavior) => {
    const track = trackRef.current;
    if (!track || !window.matchMedia(PIN_QUERY).matches) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const distance = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + restAt(i, services.length) * distance, behavior });
  };

  const onFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    const item = (e.target as HTMLElement).closest<HTMLElement>("[data-item]");
    if (item) scrollToItem(Number(item.dataset.item), "instant");
  };

  return (
    <section id={id} className="relative bg-paper text-ink">
      <div ref={trackRef} className="pin:h-[587.5vh]">
        <div
          ref={pinRef}
          onFocus={onFocus}
          className="py-20 pin:py-0 pin:sticky pin:top-0 pin:h-screen flex flex-col pin:items-center pin:justify-center gap-6 pin:gap-5 overflow-hidden"
        >
          <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 pin:px-0 pin:w-[92vw] pin:max-w-none">
            <h2 className="sr-only">{eyebrow}</h2>
            <div aria-hidden="true">
              <Reveal>
                <Eyebrow>{eyebrow}</Eyebrow>
              </Reveal>
            </div>
          </div>

          <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-6 pin:block pin:relative pin:px-0 pin:max-w-none pin:w-[92vw] pin:h-[min(80vh,calc(100vh-136px))] pin:rounded-md pin:overflow-hidden pin:bg-ink [--cw:30rem] [--dmin:0px]">
            {services.map((s, i) => (
              <article
                key={s.number}
                data-item={i}
                data-vt-card
                data-visual={s.visual}
                data-focus={s.focus ? JSON.stringify(s.focus) : undefined}
                ref={(el) => {
                  layerRefs.current[i] = el;
                }}
                style={{ "--t": i === 0 ? 1 : 0 } as React.CSSProperties}
                className="svc-layer relative rounded-lg overflow-hidden bg-ink text-paper pin:absolute pin:inset-0 pin:rounded-none pin:bg-transparent [--pad:2.5rem] lg:[--pad:3rem]"
              >
                <div className={`relative ${hasPanel(s) ? "" : `${s.visual === "websites" ? "aspect-[3/4]" : "aspect-[4/3]"} md:aspect-[16/9]`} overflow-hidden svc-clip pin:absolute pin:inset-0 pin:aspect-auto pin:bg-ink`}>
                  <div className={`svc-layer-media ${hasPanel(s) ? "relative pin:absolute" : "absolute"} inset-0`}>
                    {s.visual === "websites" && <WebsitesVisual service={s} onMatchCut={onMatchCut} videoRef={(el) => { videoRefs.current[i] = el; }} />}
                    {s.visual === "strategy" && <StrategyVisual />}
                    {s.visual === "video" && <LoopVideo service={s} videoRef={(el) => { videoRefs.current[i] = el; }} />}
                    {s.visual === "search" && <SearchVisual />}
                    <div className="svc-scrim absolute inset-0 z-[1] pointer-events-none" aria-hidden="true" />
                  </div>
                </div>

                <div className="svc-text relative p-7 flex flex-col gap-5 pin:absolute pin:z-[2] pin:left-0 pin:bottom-0 pin:p-[var(--pad)] pin:items-start pin:gap-6">
                  <h3 data-vt-name={vtOfferName(s.page)} className="text-display-m text-balance pin:w-min svc-big pin:leading-[0.85] pin:tracking-[-0.045em] font-semibold">
                    <span className="sr-only">{s.title}</span>
                    <span aria-hidden="true">{s.big}</span>
                  </h3>
                  <div className="svc-detail flex flex-col gap-4 max-w-md pin:max-w-[min(24rem,34vw)] pin:min-h-[var(--dmin)]">
                    {s.line && <p className="text-body-l text-paper text-pretty">{s.line}</p>}
                    {s.price && (
                      <div>
                        <p className="text-body text-on-dark-muted">{s.price}</p>
                        {s.note && <p className="text-body-s text-on-dark-muted mt-1">{s.note}</p>}
                      </div>
                    )}
                    <div className="pt-1 pin:mt-auto flex flex-wrap min-[1200px]:flex-nowrap min-[1200px]:w-max items-center gap-x-7 gap-y-3">
                      <Button variant="onDark" arrow href={s.href}>Start a project</Button>
                      <Button variant="ghostOnDark" arrow href={s.page}>
                        See what&apos;s included<span className="sr-only"> in {s.title}</span>
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="hidden pin:block w-[92vw]">
            <div className="relative h-0.5 bg-ink/12" aria-hidden="true">
              <div className="svc-fill absolute inset-0 bg-accent-deep" />
              <div className="svc-handle absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 bg-accent-deep" />
            </div>
            <div className="relative h-5 mt-3">
              {services.map((s, i) => (
                <button
                  key={s.number}
                  type="button"
                  tabIndex={-1}
                  aria-current={i === 0 ? "true" : "false"}
                  ref={(el) => {
                    labelRefs.current[i] = el;
                  }}
                  onClick={() => scrollToItem(i, "smooth")}
                  style={{ left: `${tagAt(i, services.length) * 100}%`, transform: `translateX(-${tagAt(i, services.length) * 100}%)` }}
                  className="absolute top-0 inline-flex items-center gap-1.5 whitespace-nowrap rounded-pill border border-transparent px-2 py-[3px] text-[0.6875rem] leading-none font-medium uppercase tracking-[0.08em] text-ink-subtle aria-[current=true]:border-accent-deep aria-[current=true]:text-ink transition-colors duration-[var(--dur-fast)] hover:text-ink"
                >
                  <span className="tabular-nums">{s.number}</span>
                  <span className="lg:hidden">{s.short}</span>
                  <span className="hidden lg:inline">{s.label ?? s.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
