import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { services } from "@/content/site";

const description =
  "How Oasis plans the work with you, does it, and keeps you in the loop on websites, search, video, and strategy. Clear terms, from Somers, Connecticut.";

export const metadata: Metadata = {
  title: "How we work | Oasis Creative Studios",
  description,
  openGraph: { title: "How we work | Oasis Creative Studios", description, type: "website" },
  twitter: { title: "How we work | Oasis Creative Studios", description },
};

const expectations = [
  "Every site is written by hand for how you work, and you own the code.",
  "We connect the tools you already use, so people can finish what they came to do on your site.",
  "We launch the work, host it when that is part of the offer, and stay on to care for it.",
  "You keep the domain, the accounts, and the code.",
];

const problems = [
  {
    title: "Tools that send people off your site",
    body: "Booking, payments, or scheduling often live on a different website, and customers feel like they left you halfway through. We connect the tools you already use, so the whole path stays calm and familiar, on your site and under your name.",
  },
  {
    title: "Work that is hard to find",
    body: "You may have videos, past jobs, or answers to common questions that are hard to land on or search. We bring them into the open, so people find what they came for, on your site and in search.",
  },
  {
    title: "Tools that do not talk to each other",
    body: "Scheduling, payments, reviews, and email often sit in separate places. We connect them, so you can stop copying the same details from one system to the next and get that time back.",
  },
  {
    title: "Something a template cannot do",
    body: "A booking flow that matches how you really take work. A form, a dashboard, or a feature that does not exist as a plugin. We build it, and you own it.",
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
              When we find something we can fix, we fix it. The updates you get are a calm record of work already done.
              If something needs your approval, or a login only you have, we will ask plainly and wait on that one thing.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="border-b border-line">
              {expectations.map((e) => (
                <li key={e} className="flex items-baseline gap-4 border-t border-line py-6 text-body-l text-ink">
                  <span className="size-2 shrink-0 rounded-pill bg-accent -translate-y-0.5" aria-hidden="true" />
                  {e}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="offers" className="scroll-mt-24 px-6 lg:px-8 py-24 border-b border-line">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-display-l text-ink mb-6">Scope and terms</h2>
            <p className="text-body-l text-ink-muted max-w-3xl mb-16">
              Here is what we offer and the terms for each, laid out plainly so you know what you are getting before we
              talk.
            </p>
          </Reveal>

          <div className="border-b border-line">
            {services.map((s) => (
              <div key={s.number} className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-4 lg:gap-16 border-t border-line py-10">
                <h3 className="text-heading text-ink">
                  <span className="text-ink-subtle tabular-nums mr-3">{s.number}</span>
                  {s.title}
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
            Scope and final price are confirmed with you before work begins.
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
                  <p className="text-body-l text-ink-muted max-w-3xl">{p.body}</p>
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
              If you want a site you own, search work that gets maintained, or a video and a plan you can use, we would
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
