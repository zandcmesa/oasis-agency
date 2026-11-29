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

const columns = [
  { title: "Search", rows: ["Page titles and descriptions", "Mobile speed", "Pages search can't find"] },
  { title: "Maps", rows: ["Google Business Profile", "Hours, categories, photos", "Name, address, phone match"] },
  { title: "AI answers", rows: ["Does AI name you when asked?", "Facts AI tools can cite", "Mentions on trusted sites"] },
];

export function StrategyVisual() {
  return (
    <div className="absolute inset-0 bg-oasis-green overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle,rgb(246_241_234/0.5)_1px,transparent_1.5px)] bg-[length:22px_22px]" />
      <div className="svc-zone-plan">
        <div className="svc-plan rounded-[1.2em] bg-paper text-ink p-[1.4em] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
          <div className="flex items-center justify-between gap-[1em] mb-[1.1em]">
            <p className="font-semibold text-[1.5em] tracking-[-0.01em] leading-none">90-day plan</p>
            <div className="svc-plan-chips flex gap-[0.5em]">
              {["First 30 days", "Next 30", "Last 30"].map((c, i) => (
                <span key={c} className={`rounded-pill px-[0.9em] py-[0.35em] text-[0.8em] font-medium ${i === 0 ? "bg-ink text-paper" : "bg-ink/8 text-ink/70"}`}>{c}</span>
              ))}
            </div>
          </div>
          <div className="svc-plan-grid grid grid-cols-3 gap-[0.8em]">
            {columns.map((col) => (
              <div key={col.title} className="svc-plan-col rounded-[0.8em] border border-ink/10 bg-white/70 p-[0.9em]">
                <p className="text-[0.75em] uppercase tracking-[0.12em] font-medium text-oasis-green mb-[0.7em]">{col.title}</p>
                <ul className="flex flex-col gap-[0.6em]">
                  {col.rows.map((r, i) => (
                    <li key={r} className={`${i > 0 ? "svc-plan-extra " : ""}flex items-start gap-[0.6em] text-[0.95em] leading-[1.3]`}>
                      <span className={`mt-[0.15em] size-[1em] shrink-0 rounded-[0.25em] border ${i === 0 ? "bg-oasis-green border-oasis-green" : "border-ink/30"}`} />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
