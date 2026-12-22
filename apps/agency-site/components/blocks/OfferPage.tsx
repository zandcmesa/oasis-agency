import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { type DetailRow, type Offer, type ProofItem, kestrelHollow, scopeNote } from "@/content/offers";
import { withBasePath } from "@/lib/utils";

function Dot() {
  return <span className="size-2 shrink-0 rounded-pill bg-accent -translate-y-0.5" aria-hidden="true" />;
}

function List({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className={`border-b ${dark ? "border-line-dark" : "border-line"}`}>
      {items.map((item) => (
        <li key={item} className={`flex items-baseline gap-4 border-t py-4 text-body-l ${dark ? "border-line-dark text-paper" : "border-line text-ink"}`}>
          <Dot />
          {item}
        </li>
      ))}
    </ul>
  );
}

const lgSpan: Record<number, string> = { 1: "lg:col-span-12", 2: "lg:col-span-6", 3: "lg:col-span-4" };

// Up to 3 cards a row on desktop, rows as even as possible (11 is 3/3/3/2, 5 is 3/2, 4 is 2/2), so no row ends on a lone card.
function rowSizes(n: number) {
  const rows = Math.ceil(n / 3);
  return Array.from({ length: n }, (_, i) => {
    const base = Math.floor(n / rows);
    const extra = n % rows;
    let left = i;
    for (let r = 0; r < rows; r++) {
      const size = base + (r < extra ? 1 : 0);
      if (left < size) return size;
      left -= size;
    }
    return base;
  });
}

function Cards({ items, start = 0 }: { items: string[]; start?: number }) {
  const sizes = rowSizes(items.length);
  return (
    <ol start={start + 1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5">
      {items.map((item, i) => (
        <Reveal
          as="li"
          key={item}
          delay={0.04 * i}
          className={`rounded-lg hairline bg-card p-7 lg:p-8 min-h-44 flex flex-col justify-between gap-10 ${lgSpan[sizes[i]]} ${
            items.length % 2 === 1 && i === items.length - 1 ? "md:col-span-2" : ""
          }`}
        >
          <span className="font-serif text-[2.75rem] leading-[0.8] text-accent-deep tabular-nums" aria-hidden="true">
            {String(start + i + 1).padStart(2, "0")}
          </span>
          <p className="text-body-l text-ink text-pretty max-w-[36ch]">{item}</p>
        </Reveal>
      ))}
    </ol>
  );
}

// Groups (SEO's Onboarding and Each month) number continuously, so every deliverable keeps one number.
function CardsRow({ row, H, rule }: { row: DetailRow; H: "h2" | "h3"; rule: string }) {
  const groups = row.groups ?? [];
  const offsets = groups.map((_, i) => groups.slice(0, i).reduce((sum, g) => sum + g.items.length, 0));
  return (
    <div className={`border-t border-line py-14 lg:py-20 ${rule}`}>
      <Reveal>
        <H className="text-heading text-ink mb-10 lg:mb-12">{row.heading}</H>
      </Reveal>
      <div className="flex flex-col gap-12">
        {row.items && <Cards items={row.items} />}
        {groups.map((g, i) => (
          <div key={g.label}>
            <p className="text-eyebrow text-ink-muted mb-5">{g.label}</p>
            <Cards items={g.items} start={offsets[i]} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Rows({ rows, level, firstRule = true }: { rows: DetailRow[]; level: "h2" | "h3"; firstRule?: boolean }) {
  const H = level;
  return (
    <div>
      {rows.map((row) =>
        row.cards ? (
          <CardsRow key={row.heading} row={row} H={H} rule={firstRule ? "" : "first:border-t-0"} />
        ) : (
        <div
          key={row.heading}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 border-t border-line py-14 lg:py-20 ${firstRule ? "" : "first:border-t-0"}`}
        >
          <Reveal className="lg:col-span-4">
            <H className="text-heading text-ink">{row.heading}</H>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8 flex flex-col gap-10">
            {row.body?.map((p) => (
              <p key={p} className="text-body-l text-ink-muted max-w-2xl text-pretty first:text-ink">
                {p}
              </p>
            ))}
            {row.items && <List items={row.items} />}
            {row.groups?.map((g) => (
              <div key={g.label}>
                <p className="text-eyebrow text-ink-muted mb-4">{g.label}</p>
                <List items={g.items} />
              </div>
            ))}
          </Reveal>
        </div>
        ),
      )}
    </div>
  );
}

function WebsiteProof({ item, featured }: { item: ProofItem; featured: boolean }) {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
      <Reveal className="lg:col-span-8">
        {featured ? (
          <div className="relative rounded-lg bg-ink overflow-hidden px-6 pt-8 pb-16 sm:px-12 sm:pt-12 sm:pb-20 lg:px-14 lg:pt-14">
            <BrowserFrame src={withBasePath("/work/cornerstone-site-home.jpg")} alt="The Cornerstone Church homepage on a desktop browser" className="w-[88%]" />
            <div className="absolute right-6 bottom-6 sm:right-10 sm:bottom-10 w-[24%] max-w-[180px] rounded-lg border border-line-dark bg-ink p-1.5">
              <img
                src={withBasePath("/work/cornerstone-site-home-phone.jpg")}
                alt="The same homepage on a phone"
                width={824}
                height={1830}
                loading="lazy"
                decoding="async"
                className="block w-full h-auto rounded-md"
              />
            </div>
          </div>
        ) : item.image ? (
          <div className="rounded-lg bg-ink p-6 sm:p-12">
            <BrowserFrame src={withBasePath(item.image.src)} alt={item.image.alt} />
          </div>
        ) : (
          <div className="rounded-lg hairline bg-card p-10 lg:p-14 min-h-64 flex items-end">
            <p className="text-display-m text-ink">{item.name}</p>
          </div>
        )}
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-4 flex flex-col items-start gap-5 lg:pb-4">
        <h3 className="text-heading text-ink">{item.name}</h3>
        <p className="text-body-l text-ink-muted text-pretty">{item.body}</p>
        <Button variant="ghost" arrow href={item.href}>{item.linkLabel}</Button>
      </Reveal>
    </article>
  );
}

function Proof({ proof }: { proof: Offer["proof"] }) {
  if (proof.kind === "websites") {
    const items = kestrelHollow.enabled ? [...proof.items, kestrelHollow.item] : proof.items;
    return (
      <section className="px-6 lg:px-8 py-24 lg:py-32 border-b border-line">
        <div className="max-w-7xl mx-auto">
          <SplitText as="h2" effect="rise" className="text-display-l text-ink mb-14 lg:mb-20">
            {proof.heading}
          </SplitText>
          <div className="flex flex-col gap-20 lg:gap-28">
            {items.map((item, i) => (
              <WebsiteProof key={item.name} item={item} featured={i === 0} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (proof.kind === "video") {
    return (
      <section className="px-6 lg:px-8 py-24 lg:py-32 border-b border-line">
        <div className="max-w-7xl mx-auto">
          <SplitText as="h2" effect="rise" className="text-display-l text-ink mb-14 lg:mb-20">
            {proof.heading}
          </SplitText>
          <Reveal>
            <figure>
              <div className="rounded-lg overflow-hidden bg-ink aspect-video">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={withBasePath("/work/foster-the-city-poster.jpg")}
                  className="block w-full h-full"
                >
                  <source src={withBasePath("/work/foster-the-city-launch.mp4")} type="video/mp4" />
                  <track kind="captions" src={withBasePath("/work/foster-the-city-launch.en.vtt")} srcLang="en" label="English" default />
                </video>
              </div>
              <figcaption className="mt-8 grid gap-3 lg:grid-cols-12 lg:gap-10">
                <span className="text-heading text-ink lg:col-span-5">{proof.caption}</span>
                <span className="text-body-l text-ink-muted lg:col-span-6 lg:col-start-7 text-pretty">{proof.credits}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="px-6 lg:px-8 py-24 lg:py-32 border-b border-line">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SplitText as="h2" effect="rise" className="text-display-l text-ink mb-6 text-balance">
            {proof.heading}
          </SplitText>
          <Reveal delay={0.1}>
            <p className="text-body-l text-ink-muted max-w-md">{proof.intro}</p>
          </Reveal>
        </div>
        <div className="lg:col-span-8">
          <ul className="grid sm:grid-cols-2 gap-x-10 border-b border-line">
            {proof.items.map((item, i) => (
              <Reveal as="li" key={item} delay={0.05 * i} className="border-t border-line py-8 flex flex-col gap-5">
                <Dot />
                <p className="text-heading text-ink text-pretty">{item}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <p className="text-body-s text-ink-muted mt-8 max-w-2xl">{proof.note}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function OfferPage({ offer }: { offer: Offer }) {
  const { name, lead, price, terms, cta, buildOptions, drivers, details, pricing, care, proof, closing } = offer;
  return (
    <div className="flex flex-col">
      <section className="px-6 lg:px-8 pt-40 pb-16 lg:pt-52 lg:pb-24 border-b border-line">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <Eyebrow className="mb-6">What we do</Eyebrow>
          </Reveal>
          <SplitText as="h1" effect="rise" delay={0.1} className="text-display-xl text-ink mb-12 lg:mb-16 text-balance">
            {name}
          </SplitText>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-end">
            <Reveal delay={0.4} className="lg:col-span-7 flex flex-col gap-4">
              {lead.map((p, i) => (
                <p key={p} className={`text-body-l max-w-2xl text-pretty ${i === 0 ? "text-ink" : "text-ink-muted"}`}>
                  {p}
                </p>
              ))}
            </Reveal>
            <Reveal delay={0.5} className="lg:col-span-5 lg:col-start-8">
              <div className="rounded-lg hairline bg-card p-7 lg:p-8 flex flex-col items-start gap-6">
                <div>
                  <p className="text-heading text-ink text-pretty">{price}</p>
                  <p className="text-body-s text-ink-muted mt-2">{terms}</p>
                </div>
                <Button href={cta.href} size="lg" arrow>{cta.label}</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {buildOptions && (
        <section className="px-6 lg:px-8 py-24 lg:py-32 border-b border-line">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mb-12 lg:mb-16">
              <SplitText as="h2" effect="rise" className="text-display-l text-ink lg:col-span-6">
                {buildOptions.heading}
              </SplitText>
              <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8 self-end">
                <p className="text-body-l text-ink-muted text-pretty">{buildOptions.intro}</p>
              </Reveal>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {buildOptions.options.map((o, i) => (
                <Reveal key={o.title} delay={0.08 * i} className="h-full">
                  <div className="h-full rounded-lg hairline bg-card p-7 sm:p-8 lg:p-10 flex flex-col gap-10">
                    <p className="text-eyebrow text-ink-muted flex flex-wrap gap-x-3 gap-y-1">
                      <span className="tabular-nums" aria-hidden="true">0{i + 1}</span>
                      {o.kicker && <span>{o.kicker}</span>}
                    </p>
                    <div className="flex flex-col gap-4">
                      <h3 className="text-heading text-ink">{o.title}</h3>
                      <p className="text-body-l text-ink-muted text-pretty">{o.body}</p>
                    </div>
                    {o.points && (
                      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                        {o.points.map((pt) => (
                          <li key={pt} className="flex items-baseline gap-3 text-body text-ink">
                            <Dot />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    )}
                    {o.price && (
                      <div className="mt-auto border-t border-line pt-6">
                        <p className="text-heading text-ink tabular-nums">{o.price}</p>
                        {o.meta?.map((m) => (
                          <p key={m} className="text-body-s text-ink-muted mt-1">{m}</p>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="text-body-s text-ink-muted mt-8">{buildOptions.note}</p>
          </div>
        </section>
      )}

      {drivers && (
        <section className="px-6 lg:px-8 py-24 lg:py-32 border-b border-line">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mb-12 lg:mb-16">
              <SplitText as="h2" effect="rise" className="text-display-l text-ink lg:col-span-6 text-balance">
                {drivers.heading}
              </SplitText>
              <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8 self-end">
                <p className="text-body-l text-ink-muted text-pretty">{drivers.intro}</p>
              </Reveal>
            </div>
            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8">
              {drivers.items.map((d, i) => (
                <Reveal as="li" key={d.title} delay={0.05 * i} className="border-t border-line py-8 flex flex-col gap-3">
                  <span className="font-serif text-[2.75rem] leading-[0.8] text-accent-deep tabular-nums mb-3" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <h3 className="text-heading text-ink text-balance">{d.title}</h3>
                  <p className="text-body text-ink-muted text-pretty">{d.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Rows rows={details} level="h2" firstRule={false} />
        </div>
      </section>

      <section className="px-6 lg:px-8 py-24 lg:py-32 bg-ink text-paper">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SplitText as="h2" effect="rise" className="text-display-l text-paper text-balance">
              Price and terms
            </SplitText>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-12">
            <div className={`grid gap-10 ${pricing.items.length === 2 ? "sm:grid-cols-2" : pricing.items.length > 2 ? "md:grid-cols-3 md:gap-8" : ""}`}>
              {pricing.items.map((p, i) => (
                <Reveal key={p.label} delay={0.08 * i} className="border-t border-line-dark pt-6">
                  <p className="text-eyebrow text-accent mb-5">{p.label}</p>
                  {p.prefix && <p className="text-body text-on-dark-muted">{p.prefix}</p>}
                  <p className="text-display-m text-paper tabular-nums">{p.amount}</p>
                  <p className="text-body text-on-dark-muted mt-4 max-w-sm">{p.detail}</p>
                </Reveal>
              ))}
            </div>
            <Reveal>
              {pricing.terms.length > 0 && <List items={pricing.terms} dark />}
              <p className="text-body-s text-on-dark-muted mt-6">{scopeNote}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {care && (
        <section className="px-6 lg:px-8 pt-24 lg:pt-32 border-b border-line">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mb-12 lg:mb-16">
              <SplitText as="h2" effect="rise" className="text-display-l text-ink lg:col-span-6">
                {care.heading}
              </SplitText>
              <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8 self-end">
                <p className="text-body-l text-ink-muted text-pretty">{care.intro}</p>
              </Reveal>
            </div>
            <Rows rows={care.rows} level="h3" />
          </div>
        </section>
      )}

      <Proof proof={proof} />

      <section className="px-6 lg:px-8 py-28 lg:py-40">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-8">
          <SplitText as="h2" effect="rise" className="text-display-l text-ink text-balance">
            {closing}
          </SplitText>
          <Reveal delay={0.2} className="flex flex-col items-center gap-10">
            <p className="text-body-l text-ink-muted">We reply within two business days.</p>
            <Button href={cta.href} size="lg" arrow>{cta.label}</Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
