import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import {
  type DetailRow,
  type Feature,
  type Offer,
  type ProofItem,
  type ReceiveGroup,
  kestrelHollow,
  scopeNote,
} from "@/content/offers";
import { vtOfferName, withBasePath } from "@/lib/utils";

function Dot() {
  return <span className="size-2 shrink-0 rounded-pill bg-accent -translate-y-0.5" aria-hidden="true" />;
}

// Column-major split, balanced by rough wrapped height so long items don't leave one column hanging.
function splitPoint(items: string[]) {
  const weight = items.map((item) => 1 + Math.ceil(item.length / 40));
  const total = weight.reduce((a, b) => a + b, 0);
  let best = 1;
  let bestDiff = Infinity;
  let left = 0;
  for (let k = 1; k < items.length; k++) {
    left += weight[k - 1];
    const diff = Math.abs(left - (total - left));
    if (diff <= bestDiff) {
      best = k;
      bestDiff = diff;
    }
  }
  return best;
}

function List({
  items,
  dark = false,
  compact = false,
  columns = false,
}: {
  items: string[];
  dark?: boolean;
  compact?: boolean;
  columns?: boolean;
}) {
  const line = dark ? "border-line-dark" : "border-line";
  const row = `flex items-baseline border-t ${line} ${compact ? "gap-3.5 py-3.5 text-body" : "gap-4 py-4 text-body-l"} ${dark ? "text-paper" : "text-ink"}`;
  const ul = (list: string[], edges: string) => (
    <ul>
      {list.map((item) => (
        <li key={item} className={`${row} ${edges}`}>
          <Dot />
          {item}
        </li>
      ))}
    </ul>
  );
  if (!columns || items.length < 2) return ul(items, "first:border-t-0 first:pt-0 last:pb-0");
  const k = splitPoint(items);
  // Stacked on mobile, so the second column's first rule stays as the divider between the two halves.
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10 items-start">
      {ul(items.slice(0, k), "first:border-t-0 first:pt-0 md:last:pb-0")}
      {ul(items.slice(k), "md:first:border-t-0 md:first:pt-0 last:pb-0")}
    </div>
  );
}

function Features({ features, T }: { features: Feature[]; T: "h3" | "h4" }) {
  const two = features.length === 2;
  return (
    <ul className={`grid grid-cols-1 gap-4 lg:gap-5 ${two ? "md:grid-cols-2" : "lg:grid-cols-3"}`}>
      {features.map((f, i) => (
        <Reveal
          as="li"
          key={f.title}
          delay={0.08 * i}
          className={`rounded-lg hairline bg-card p-6 lg:p-7 flex flex-col gap-2.5 ${
            two ? "md:grid md:row-span-2 md:grid-rows-subgrid" : "lg:grid lg:row-span-2 lg:grid-rows-subgrid"
          }`}
        >
          <T className="text-heading text-ink text-balance">{f.title}</T>
          <p className="text-body text-ink-muted text-pretty">{f.body}</p>
        </Reveal>
      ))}
    </ul>
  );
}

function Receive({ group, T }: { group: ReceiveGroup; T: "h3" | "h4" }) {
  const sub = group.included.length > 1;
  return (
    <div>
      <Features features={group.features} T={T} />
      <Reveal className="mt-8 lg:mt-10">
        <p className="text-eyebrow text-ink-muted mb-4">Also included</p>
        {sub ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 items-start">
            {group.included.map((s) => (
              <div key={s.label}>
                <p className="text-body-s font-semibold text-ink mb-3">{s.label}</p>
                <List items={s.items} compact />
              </div>
            ))}
          </div>
        ) : (
          <List items={group.included[0].items} compact columns />
        )}
      </Reveal>
    </div>
  );
}

function ReceiveRow({ row, H, rule }: { row: DetailRow; H: "h2" | "h3"; rule: string }) {
  const groups = row.receive ?? [];
  return (
    <div className={`border-t border-line py-14 lg:py-20 ${rule}`}>
      <Reveal>
        <H className="text-heading text-ink mb-8 lg:mb-10">{row.heading}</H>
      </Reveal>
      <div className="flex flex-col gap-14 lg:gap-16">
        {groups.map((g) =>
          g.label ? (
            <div key={g.label}>
              <Eyebrow as="h3" className="mb-5">{g.label}</Eyebrow>
              <Receive group={g} T="h4" />
            </div>
          ) : (
            <Receive key="receive" group={g} T="h3" />
          ),
        )}
      </div>
    </div>
  );
}

function Rows({ rows, level, firstRule = true }: { rows: DetailRow[]; level: "h2" | "h3"; firstRule?: boolean }) {
  const H = level;
  return (
    <div>
      {rows.map((row) =>
        row.receive ? (
          <ReceiveRow key={row.heading} row={row} H={H} rule={firstRule ? "" : "first:border-t-0"} />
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
            {row.items && <List items={row.items} columns={row.columns} />}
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

function WebsiteProof({ item }: { item: ProofItem }) {
  return (
    <article className="proof-card grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <Reveal className="lg:col-span-8">
        <div className="proof-frame parallax-frame relative rounded-lg bg-ink overflow-hidden px-6 pt-8 pb-16 sm:px-12 sm:pt-12 sm:pb-20 lg:px-14 lg:pt-14">
          <BrowserFrame src={withBasePath(item.desktop.src)} alt={item.desktop.alt} parallax className="w-[88%]" />
          <div className="absolute right-6 bottom-6 sm:right-10 sm:bottom-10 w-[24%] max-w-[180px] rounded-lg border border-line-dark bg-ink p-1.5">
            <img
              src={withBasePath(item.phone.src)}
              alt={item.phone.alt}
              width={item.phone.width}
              height={item.phone.height}
              loading="lazy"
              decoding="async"
              className="block w-full h-auto rounded-md"
            />
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-4 flex flex-col items-start gap-5">
        {item.label && <Eyebrow className="-mb-1">{item.label}</Eyebrow>}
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
            {items.map((item) => (
              <WebsiteProof key={item.name} item={item} />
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
          <ul className="grid sm:grid-cols-2 gap-x-10">
            {proof.items.map((item, i) => (
              <Reveal
                as="li"
                key={item}
                delay={0.05 * i}
                className="border-t border-line py-5 flex flex-col gap-3 first:border-t-0 first:pt-0 last:pb-0 sm:nth-2:border-t-0 sm:nth-2:pt-0 sm:[&:nth-last-child(2):nth-child(odd)]:pb-0"
              >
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
  const { name, path, lead, price, terms, cta, buildOptions, details, pricing, care, proof, closing } = offer;
  return (
    <div className="flex flex-col">
      <section className="px-6 lg:px-8 pt-40 pb-16 lg:pt-52 lg:pb-24 border-b border-line">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow className="mb-6">What we do</Eyebrow>
            </Reveal>
            <SplitText as="h1" effect="rise" delay={0.1} vtName={vtOfferName(path)} className="w-fit text-display-xl text-ink mb-12 lg:mb-16 text-balance">
              {name}
            </SplitText>
            <Reveal delay={0.4} className="flex flex-col gap-4">
              {lead.map((p, i) => (
                <p key={p} className={`text-body-l max-w-2xl text-pretty ${i === 0 ? "text-ink" : "text-ink-muted"}`}>
                  {p}
                </p>
              ))}
            </Reveal>
          </div>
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
                <Reveal
                  key={o.title}
                  delay={0.08 * i}
                  className="rounded-lg hairline bg-card p-7 sm:p-8 lg:p-10 flex flex-col gap-10 md:grid md:row-span-4 md:grid-rows-subgrid"
                >
                  <p className="text-eyebrow text-ink-muted flex flex-wrap gap-x-3 gap-y-1">
                    <span className="tabular-nums" aria-hidden="true">0{i + 1}</span>
                    {o.kicker && <span>{o.kicker}</span>}
                  </p>
                  <div className="flex flex-col gap-4">
                    <h3 className="text-heading text-ink">{o.title}</h3>
                    <p className="text-body-l text-ink-muted text-pretty">{o.body}</p>
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 content-start">
                    {o.points.map((pt) => (
                      <li key={pt} className="flex items-baseline gap-3 text-body text-ink">
                        <Dot />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto border-t border-line pt-6">
                    <p className="text-heading text-ink tabular-nums">{o.price}</p>
                    {o.meta?.map((m) => (
                      <p key={m} className="text-body-s text-ink-muted mt-1">{m}</p>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="text-body-s text-ink-muted mt-8">{buildOptions.note}</p>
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
