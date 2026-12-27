import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";

interface OutcomesProps {
  id?: string;
  headline: string;
  items: { label: string; outcome: string; href: string }[];
}

export function Outcomes({ id, headline, items }: OutcomesProps) {
  return (
    <section id={id} className="py-20 bg-paper text-ink border-b border-line">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-[minmax(0,1fr)_auto] gap-x-10 gap-y-10 items-start">
        <SplitText as="h2" effect="rise" className="text-display-m text-ink text-balance">
          {headline}
        </SplitText>

        <ul className="divide-y divide-line [&>li:first-child>a]:pt-0 [&>li:last-child>a]:pb-0">
          {items.map((o, i) => (
            <Reveal as="li" key={o.href} delay={0.1 + i * 0.08}>
              <Link href={o.href} className="group flex flex-col gap-2 py-5">
                <span className="text-eyebrow text-ink-muted">{o.label}</span>{" "}
                <span className="text-heading text-ink text-balance underline decoration-2 underline-offset-[0.2em] decoration-transparent transition-colors duration-[var(--dur-fast)] group-hover:decoration-accent-deep group-focus-visible:decoration-accent-deep">
                  {o.outcome}
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
