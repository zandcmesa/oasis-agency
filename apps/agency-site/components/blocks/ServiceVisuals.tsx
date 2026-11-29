import { withBasePath } from "@/lib/utils";

function Frame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`svc-fit absolute rounded-[10px] overflow-hidden bg-paper shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] ${className}`}>
      <div className="flex items-center gap-1.5 h-[22px] px-3 bg-[#e9e8e3] border-b border-black/10" aria-hidden="true">
        <span className="size-2 rounded-pill bg-black/15" />
        <span className="size-2 rounded-pill bg-black/15" />
        <span className="size-2 rounded-pill bg-black/15" />
        <span className="ml-2 flex-1 h-3 rounded-pill bg-white/80" />
      </div>
      <img src={src} alt={alt} width={1920} height={1440} loading="lazy" decoding="async" className="block w-full aspect-[16/10] object-cover object-top" />
    </figure>
  );
}

export function WebsitesVisual() {
  return (
    <div className="absolute inset-0 bg-soft-clay overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_70%_20%,rgb(246_241_234/0.35),transparent_70%)]" aria-hidden="true" />
      <div className="svc-zone-b">
        <Frame src={withBasePath("/work/cornerstone-site-sermons.jpg")} alt="Cornerstone Church sermon library page" className="right-0 top-0 rotate-2" />
      </div>
      <div className="svc-zone-a">
        <Frame src={withBasePath("/work/cornerstone-site-home.jpg")} alt="Cornerstone Church homepage" className="left-0 top-0 -rotate-1" />
      </div>
    </div>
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
            <p className="svc-plan-chips text-[0.8em] text-ink/55">In priority order</p>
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
