"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { SearchVisual, StrategyVisual, WebsitesVisual } from "@/components/blocks/ServiceVisuals";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import type { Service } from "@/content/site";
import { withBasePath } from "@/lib/utils";

const PIN_QUERY = "(min-width: 768px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) and (scripting: enabled)";
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const WIPE = 0.7;
const restAt = (i: number, n: number) => Math.min(0.98, Math.max(0.02, i / (n - 1)));
const revealAt = (p: number, i: number, n: number) => {
  if (i === 0) return 1;
  const step = 1 / (n - 1);
  const mid = (i - 0.5) * step;
  return clamp((p - (mid - (WIPE * step) / 2)) / (WIPE * step));
};

interface ServicesScrollProps {
  id?: string;
  eyebrow: string;
  headline: string;
  services: Service[];
}

function VideoVisual({ service, videoRef }: { service: Service; videoRef: React.RefObject<HTMLVideoElement | null> }) {
  const reduced = useReducedMotion();
  const poster = withBasePath(service.image ?? "");
  if (reduced || !service.video) {
    return <img data-video-poster src={poster} alt={service.alt ?? ""} width={1600} height={900} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />;
  }
  return (
    <video
      ref={videoRef}
      src={withBasePath(service.video)}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={service.alt}
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}

export function ServicesScroll({ id, eyebrow, headline, services }: ServicesScrollProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLElement | null)[]>([]);
  const labelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const pin = pinRef.current;
    if (!track || !pin) return;
    const mql = window.matchMedia(PIN_QUERY);
    let frame = 0;
    let active = -1;
    let playing = false;
    const n = layerRefs.current.length;
    const videoIndex = layerRefs.current.findIndex((el) => el?.querySelector("video, [data-video-poster]"));

    const setVideo = (want: boolean) => {
      const v = videoRef.current;
      if (!v || want === playing) return;
      playing = want;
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
        const v = videoRef.current;
        if (v) {
          const r = v.getBoundingClientRect();
          setVideo(r.bottom > vh * 0.15 && r.top < vh * 0.85);
        }
        return;
      }

      const distance = Math.max(1, track.offsetHeight - vh);
      const p = clamp(-rect.top / distance);
      const t = layerRefs.current.map((_, i) => revealAt(p, i, n));
      pin.style.setProperty("--p", p.toFixed(4));
      layerRefs.current.forEach((el, i) => {
        el?.style.setProperty("--t", t[i].toFixed(4));
        el?.style.setProperty("--out", (t[i + 1] ?? 0).toFixed(4));
      });

      const next = Math.round(p * (n - 1));
      if (next !== active) {
        active = next;
        labelRefs.current.forEach((el, i) => el?.setAttribute("aria-current", i === next ? "true" : "false"));
      }
      if (videoIndex > 0) setVideo(onScreen && t[videoIndex] > 0 && (t[videoIndex + 1] ?? 0) < 1);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(() => {
      layerRefs.current.forEach((el) => {
        if (!el) return;
        const label = el.querySelector<HTMLElement>("h3");
        const detail = el.querySelector<HTMLElement>(".svc-detail");
        if (label) el.style.setProperty("--lh", `${label.offsetHeight}px`);
        if (detail) {
          el.style.setProperty("--dh", `${detail.offsetHeight}px`);
          el.style.setProperty("--dw", `${detail.offsetWidth}px`);
        }
      });
    });
    layerRefs.current.forEach((el) => {
      el?.querySelectorAll<HTMLElement>("h3, .svc-detail").forEach((n) => ro.observe(n));
    });

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    mql.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      document.documentElement.removeAttribute("data-svc-pinned");
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mql.removeEventListener("change", onScroll);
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
      <div ref={trackRef} className="pin:h-[375vh]">
        <div
          ref={pinRef}
          onFocus={onFocus}
          className="py-20 pin:py-0 pin:sticky pin:top-0 pin:h-screen flex flex-col pin:items-center pin:justify-center gap-6 pin:gap-5 overflow-hidden"
        >
          <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 pin:px-0 pin:w-[92vw] pin:max-w-none">
            <Reveal>
              <Eyebrow className="mb-4">{eyebrow}</Eyebrow>
            </Reveal>
            <SplitText as="h2" effect="rise" className="text-display-l text-ink">{headline}</SplitText>
          </div>

          <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-6 pin:block pin:relative pin:px-0 pin:max-w-none pin:w-[92vw] pin:h-[min(66vh,calc(100vh-240px))] pin:rounded-md pin:overflow-hidden pin:bg-ink">
            {services.map((s, i) => (
              <article
                key={s.number}
                data-item={i}
                ref={(el) => {
                  layerRefs.current[i] = el;
                }}
                style={{ "--t": i === 0 ? 1 : 0 } as React.CSSProperties}
                className="svc-layer relative rounded-lg overflow-hidden bg-ink text-paper pin:absolute pin:inset-0 pin:rounded-none [--pad:2.5rem] lg:[--pad:3rem] [--dw:24rem] [--dh:18rem] [--lh:7rem]"
              >
                <div className="relative aspect-[4/3] md:aspect-[16/9] overflow-hidden pin:absolute pin:inset-0 pin:aspect-auto">
                  <div className="svc-layer-media absolute inset-0">
                    {s.visual === "websites" && <WebsitesVisual />}
                    {s.visual === "strategy" && <StrategyVisual />}
                    {s.visual === "video" && <VideoVisual service={s} videoRef={videoRef} />}
                    {s.visual === "search" && <SearchVisual />}
                    <div className="svc-scrim absolute inset-0 z-[1] pointer-events-none" aria-hidden="true" />
                    <div className="svc-panel hidden absolute right-0 bottom-0 z-[1] pointer-events-none" aria-hidden="true" />
                  </div>
                </div>

                <div className="svc-text relative p-7 flex flex-col gap-5 pin:absolute pin:inset-x-0 pin:bottom-0 pin:p-[var(--pad)] pin:flex-row pin:items-end pin:justify-between pin:gap-8">
                  <h3 className="text-display-m pin:text-[clamp(4rem,8.5vw,9rem)] pin:leading-[0.85] pin:tracking-[-0.045em] font-semibold">
                    <span className="pin:hidden">{s.title}</span>
                    <span className="hidden pin:inline">{s.short}</span>
                  </h3>
                  <div className="svc-detail flex flex-col gap-4 max-w-md pin:max-w-[24rem] pin:shrink-0">
                    {s.title !== s.short && <p className="hidden pin:block text-eyebrow text-spring">{s.title}</p>}
                    {s.line && <p className="text-body text-paper font-medium">{s.line}</p>}
                    <p className="svc-copy text-body text-on-dark-muted">
                      {s.copyShort ? (
                        <>
                          <span className="pin:hidden">{s.copy}</span>
                          <span className="hidden pin:inline">{s.copyShort}</span>
                        </>
                      ) : (
                        s.copy
                      )}
                    </p>
                    {s.price && (
                      <div>
                        <p className="text-body text-paper font-medium">{s.price}</p>
                        {s.note && <p className="text-body-s text-on-dark-subtle mt-1">{s.note}</p>}
                      </div>
                    )}
                    <div className="pt-1 flex flex-wrap items-center gap-x-7 gap-y-3">
                      <Button variant="onDark" arrow href={s.href}>Start a project</Button>
                      {s.example && (
                        <Button variant="ghost" arrow href={s.example.href}>{s.example.label}</Button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="hidden pin:block w-[92vw]">
            <div className="relative h-0.5 bg-ink/12" aria-hidden="true">
              <div className="svc-fill absolute inset-0 bg-ink" />
              <div className="svc-handle absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 bg-ink" />
            </div>
            <div className="relative h-6 mt-3">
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
                  style={{ left: `${(i / (services.length - 1)) * 100}%`, transform: `translateX(-${(i / (services.length - 1)) * 100}%)` }}
                  className="absolute top-0 whitespace-nowrap text-body-s text-ink-subtle aria-[current=true]:text-ink aria-[current=true]:font-medium transition-colors duration-[var(--dur-fast)] hover:text-ink"
                >
                  {s.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
