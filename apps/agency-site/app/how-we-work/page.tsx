import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { services } from "@/content/site";
import { pageMetadata } from "@/lib/meta";
import { vtOfferName } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "How we work | Oasis Creative Studios",
  description:
    "How Oasis plans the work with you, does it, and keeps you in the loop on websites, search, video, and strategy. Clear terms, from Somers, Connecticut.",
  path: "/how-we-work/",
});

const expectations = [
  "Every site is designed around how you work, hand-coded or on WordPress, and you own it.",
  "Accessibility and security are built in from the start: WCAG 2.1 AA as the target, clean code or a hardened WordPress block theme, and SSL from day one.",
  "We link to the booking or ordering tool you already use, so people can take the next step from your site.",
  "We launch the work, host it when that is part of the offer, and stay on to care for it.",
  "You keep the domain, the accounts, and the code.",
];

const steps = [
  { title: "Conversation", body: "You tell us what you need and where it feels stuck. We reply within two business days." },
  { title: "Plan and fixed quote", body: "We write down the scope and one fixed price, and we agree on both with you before any work starts." },
  { title: "Design and review rounds", body: "You review the work in rounds and tell us what to change." },
  { title: "Launch", body: "We launch the work and walk you through what you need to know." },
  { title: "Care", body: "Websites stay hosted, updated, backed up, and monitored, and SEO work continues month to month, with regular reports." },
];

const problems = [
  {
    title: "A website that is hard to update or feels like a template",
    body: "We design a site around how you work, hand-coded or on WordPress with a block theme your staff can edit, then host it and care for it after launch.",
    href: "/websites/",
    offer: "Websites",
  },
  {
    title: "People cannot find you on Google or in AI answers",
    body: "We care for your Google Business Profile, reviews, listings, and key pages every month, and send a short report every week.",
    href: "/seo-ai-search/",
    offer: "SEO & AI search",
  },
  {
    title: "No short video that shows the work well",
    body: "We make a 30 to 60 second film from licensed b-roll and music, with a script, a voiceover, and custom graphics.",
    href: "/video-campaigns/",
    offer: "Video campaigns",
  },
  {
    title: "Unclear what to fix first across website, search, and social",
    body: "We audit how you show up online and write a 90-day plan in priority order that you can run yourself or hand to anyone.",
    href: "/digital-presence-strategy/",
    offer: "Digital presence strategy",
  },
];

export default function HowWeWorkPage() {
  return (
    <div className="flex flex-col">
      <section className="px-6 lg:px-8 pt-40 pb-16 lg:pt-52 lg:pb-24 border-b border-line">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h1 className="text-display-xl text-ink mb-8">How we work</h1>
            <p className="text-body-l text-ink-muted max-w-4xl">
              We plan the work with you, then we do it, and you stay in the loop. It should feel like a weight off your
              shoulders: problems getting solved while you get on with your own work.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-6 lg:px-8 py-24 border-b border-line">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <Reveal>
            <h2 className="text-display-l text-ink mb-6">What you can expect</h2>
            <p className="text-body-l text-ink-muted">
              When we find something we can fix, we tell you what we found and what we changed. If something needs your
              approval, or a login only you have, we&apos;ll ask you plainly and wait on that one thing.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul>
              {expectations.map((e) => (
                <li key={e} className="flex items-baseline gap-4 border-t border-line py-6 text-body-l text-ink first:border-t-0 first:pt-0 last:pb-0">
                  <span className="size-2 shrink-0 rounded-pill bg-accent -translate-y-0.5" aria-hidden="true" />
                  {e}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="px-6 lg:px-8 py-24 border-b border-line">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-display-l text-ink mb-16">How a project runs</h2>
          </Reveal>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-x-8">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={0.05 * i} className="border-t border-line py-8 flex flex-col gap-3">
                <span className="text-eyebrow text-ink-muted tabular-nums" aria-hidden="true">0{i + 1}</span>
                <h3 className="text-heading text-ink">{s.title}</h3>
                <p className="text-body text-ink-muted">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="offers" className="scroll-mt-24 px-6 lg:px-8 py-24 border-b border-line">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-display-l text-ink mb-6">Scope and terms</h2>
            <p className="text-body-l text-ink-muted max-w-3xl mb-16">
              Here&apos;s what we offer and the terms for each, so you know what you&apos;re getting before we talk.
            </p>
          </Reveal>

          <div className="border-b border-line">
            {services.map((s) => (
              <div key={s.number} className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-4 lg:gap-16 border-t border-line py-10">
                <h3 className="text-heading text-ink">
                  <span className="text-ink-subtle tabular-nums mr-3">{s.number}</span>
                  <Link href={s.page} data-vt-name={vtOfferName(s.page)} className="underline underline-offset-[6px] decoration-accent-deep decoration-1 hover:decoration-2">
                    {s.title}
                  </Link>
                </h3>
                <div className="space-y-4">
                  <p className="text-body-l text-ink-muted">{s.copy}</p>
                  {s.report && <p className="text-body-l text-ink-muted">{s.report}</p>}
                  <p className="text-body text-ink font-medium">{s.price}</p>
                  {(s.note || s.scope) && (
                    <p className="text-body-s text-ink-muted">{[s.note, s.scope].filter(Boolean).join(" ")}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="text-body-s text-ink-muted mt-8">
            We&apos;ll agree on the scope and final price with you before any work starts.
          </p>
        </div>
      </section>

      <section className="px-6 lg:px-8 py-24 border-b border-line">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-display-l text-ink mb-16">Problems we take on</h2>
          </Reveal>

          <div className="space-y-12">
            {problems.map((p, i) => (
              <Reveal key={p.title} delay={0.1 + i * 0.05}>
                <div className="border-l-2 border-accent pl-8">
                  <h3 className="text-heading text-ink mb-3">{p.title}</h3>
                  <p className="text-body-l text-ink-muted max-w-3xl mb-5">{p.body}</p>
                  <Button variant="ghost" arrow href={p.href}>
                    See what&apos;s included<span className="sr-only"> in {p.offer}</span>
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-8 py-24">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-display-l text-ink mb-8">Who we work with</h2>
            <p className="text-body-l text-ink-muted max-w-3xl mb-6">
              Independent service businesses come first: shops, trades, clinics, salons, and teams like them that want
              to show up better online without taking on another job.
            </p>
            <p className="text-body-l text-ink-muted max-w-3xl mb-12">
              We also have a heart for churches, ministries, and nonprofits, and we take on their work when the fit is
              right, with the same care.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-body-l text-ink max-w-3xl">
              If you want a site you own, search work that gets maintained, or a video and a plan you can use, we&apos;d
              be glad to hear from you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-6 lg:px-8 py-24 lg:py-32 border-t border-line">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <h2 className="text-display-l text-ink mb-8">Ready when you are</h2>
            <p className="text-body-l text-ink-muted mb-12">We reply within two business days.</p>
            <Button href="/contact" size="lg" arrow>Start a project</Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
