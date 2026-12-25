import type { Metadata } from "next";
import { CTABand } from "@/components/blocks/CTABand";
import { ContactForm } from "@/components/blocks/ContactForm";
import { Hero } from "@/components/blocks/Hero";
import { LegalDoc } from "@/components/blocks/LegalDoc";
import { Metrics } from "@/components/blocks/Metrics";
import { ServicesRail } from "@/components/blocks/ServicesRail";
import { ServicesScroll } from "@/components/blocks/ServicesScroll";
import { StatementReveal } from "@/components/blocks/StatementReveal";
import { Testimonials } from "@/components/blocks/Testimonials";
import { Ticker } from "@/components/blocks/Ticker";
import { OurStory } from "@/components/blocks/OurStory";
import { Outcomes } from "@/components/blocks/Outcomes";
import { MotionDemo } from "@/components/system/MotionDemo";
import { TokenSwatches } from "@/components/system/TokenSwatches";
import { TypeScale } from "@/components/system/TypeScale";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HoverSwapLink } from "@/components/ui/HoverSwapLink";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { ScrollCue } from "@/components/ui/ScrollCue";
import { Section } from "@/components/ui/Section";
import { ctaBand, hero, metrics, needOptions, products, services, outcomes, statement, story, testimonialsSample } from "@/content/site";
import { accessibility } from "@/content/legal";
import { pageMetadata } from "@/lib/meta";
import { withBasePath } from "@/lib/utils";

export const metadata: Metadata = {
  ...pageMetadata({ title: "System | Oasis", description: "The Oasis design system.", path: "/system/" }),
  robots: { index: false, follow: false },
};

function Label({ children }: { children: string }) {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-6">
      <p className="text-eyebrow text-ink-subtle border-b border-line pb-4">{children}</p>
    </div>
  );
}

export default function SystemPage() {
  return (
    <div className="flex flex-col">
      <Hero {...hero} options={needOptions} labels={services.map((s) => s.label ?? s.title)} />

      <Section lines>
        <Eyebrow className="mb-6">Design system</Eyebrow>
        <h1 className="text-display-l text-ink mb-6">Every token and block, on one page.</h1>
        <p className="text-body-l text-ink-muted max-w-2xl">Not linked from the site. Use it to review the kit, check motion, and copy pieces.</p>
      </Section>

      <Section lines>
        <h2 className="text-display-m text-ink mb-10">Color</h2>
        <TokenSwatches />
        <h3 className="text-heading text-ink mt-16 mb-4">Accent: Saffron</h3>
        <p className="text-body text-ink-muted max-w-2xl mb-8">One accent points at the next step. Ink type on the fill, never paper. On paper and card it is a fill or a dot, never small text; anything there that must hold 3:1 (focus, progress, underlines) uses the deeper accent-deep.</p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-lg hairline bg-card p-8 flex flex-col items-start gap-6">
            <Eyebrow>Eyebrow on paper</Eyebrow>
            <p className="text-body text-ink">Custom-built, hosted and cared for. <a href="#" className="underline underline-offset-4 decoration-accent-deep">Link on paper</a></p>
            <Button arrow>Start a project</Button>
          </div>
          <div className="rounded-lg bg-ink p-8 flex flex-col items-start gap-6">
            <Eyebrow tone="paper">Eyebrow on ink</Eyebrow>
            <p className="text-body text-paper">Custom-built, hosted and cared for. <a href="#" className="text-accent underline underline-offset-4">Link on ink</a></p>
            <Button variant="onDark" arrow>Start a project</Button>
          </div>
        </div>
        <table className="w-full max-w-3xl mt-10 text-body-s text-left">
          <thead className="text-ink-subtle">
            <tr className="border-b border-line"><th className="py-3 font-medium">Pairing</th><th className="py-3 font-medium">Ratio</th><th className="py-3 font-medium">Use</th></tr>
          </thead>
          <tbody className="text-ink">
            {[
              ["Ink on accent #DB8A12", "6.75:1", "CTA labels, selection"],
              ["Ink on hover #CF7F0E", "5.90:1", "CTA labels on hover"],
              ["Accent on ink", "6.75:1", "AA text: eyebrows, links and numbers on dark; focus on dark"],
              ["Accent on paper", "2.44:1", "Decorative only: pill fill, eyebrow dots, rules"],
              ["Accent on card", "2.61:1", "Decorative only"],
              ["Deep #C67400 on paper", "3.17:1", "Focus, progress, active tag, underlines, field focus"],
              ["Deep #C67400 on card", "3.39:1", "Same, on card"],
              ["Paper on accent", "2.44:1", "Never"],
            ].map(([pair, ratio, use]) => (
              <tr key={pair} className="border-b border-line"><td className="py-3 pr-6">{pair}</td><td className="py-3 pr-6 tabular-nums">{ratio}</td><td className="py-3 text-ink-muted">{use}</td></tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section lines>
        <h2 className="text-display-m text-ink mb-4">Type</h2>
        <p className="text-body text-ink-muted mb-6">Inter Tight for everything. Hermione for the wordmark and metric numbers.</p>
        <TypeScale />
      </Section>

      <Section lines>
        <h2 className="text-display-m text-ink mb-10">Shape and elevation</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="rounded-sm hairline bg-card p-6 h-40 flex items-end"><p className="text-body-s text-ink-muted">sm 12px, inputs</p></div>
          <div className="rounded-md hairline bg-card p-6 h-40 flex items-end"><p className="text-body-s text-ink-muted">md 16px, cards</p></div>
          <div className="rounded-lg hairline bg-card p-6 h-40 flex items-end"><p className="text-body-s text-ink-muted">lg 20px, media</p></div>
          <div className="rounded-pill hairline bg-card p-6 h-40 flex items-end"><p className="text-body-s text-ink-muted">pill, buttons</p></div>
        </div>
        <div className="grid md:grid-cols-4 gap-6 mt-6">
          <div className="rounded-md hairline p-6 h-40 flex items-end"><p className="text-body-s text-ink-muted">0 hairline</p></div>
          <div className="rounded-md overflow-hidden relative h-40">
            <img src={withBasePath("/atmosphere/hero-grass.jpg")} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-4 glass hairline-dark rounded-md p-4 flex items-end"><p className="text-body-s text-on-dark">1 glass</p></div>
          </div>
          <div className="rounded-md hairline bg-card p-6 h-40 flex items-end lift"><p className="text-body-s text-ink-muted">2 lift on hover</p></div>
          <div className="rounded-md bg-paper p-6 h-40 flex items-end shadow-[0_0_0_1px_var(--color-line),0_40px_80px_-40px_rgb(14_20_27/0.5)]"><p className="text-body-s text-ink-muted">3 overlay</p></div>
        </div>
      </Section>

      <Section lines>
        <h2 className="text-display-m text-ink mb-10">Motion</h2>
        <MotionDemo />
      </Section>

      <Section lines>
        <h2 className="text-display-m text-ink mb-10">Primitives</h2>
        <div className="flex flex-col gap-12">
          <div className="flex flex-wrap items-center gap-5">
            <Button>Primary</Button>
            <Button arrow>Primary arrow</Button>
            <Button size="lg" arrow>Primary large</Button>
            <Button variant="ghost" arrow href="#">Ghost link</Button>
          </div>
          <div className="rounded-lg bg-ink p-8 flex flex-wrap items-center gap-5">
            <Button variant="onDark">On dark</Button>
            <Button variant="onDark" arrow>On dark arrow</Button>
            <span className="text-paper"><HoverSwapLink href="#">Hover swap link</HoverSwapLink></span>
            <ScrollCue href="#" />
            <Badge>Glass badge</Badge>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Eyebrow>Eyebrow on paper</Eyebrow>
            <Badge tone="light">Light badge</Badge>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <MediaReveal className="aspect-video">
              <img src={withBasePath("/work/cornerstone-site-home.jpg")} alt="" className="w-full h-full object-cover" />
            </MediaReveal>
            <div className="rounded-lg hairline bg-card p-8">
              <p className="text-heading mb-6">Contact form, light</p>
              <ContactForm options={needOptions} tone="light" compact />
            </div>
          </div>
        </div>
      </Section>

      <Label>Ticker</Label>
      <Ticker items={[...products, "Start a project"]} />
      <Ticker items={[...products, "Start a project"]} tone="ink" speed={20} />

      <Label>Outcomes</Label>
      <Outcomes {...outcomes} />

      <Label>OurStory (the /about page body; h2 here)</Label>
      <OurStory as="h2" {...story} />

      <Label>ServicesScroll</Label>
      <ServicesScroll eyebrow="What we do" services={services} />
      <Label>ServicesRail</Label>
      <ServicesRail eyebrow="What we do" headline="Four ways we help" services={services} />

      <Label>StatementReveal</Label>
      <StatementReveal text={statement} />

      <Label>Metrics, ink and paper (not on the homepage)</Label>
      <Metrics items={metrics} />
      <Metrics items={metrics} tone="paper" />

      <Label>Testimonials, sample copy</Label>
      <Testimonials eyebrow="Clients" headline="What they say" items={testimonialsSample} />

      <Label>CTABand</Label>
      <CTABand {...ctaBand} />

      <Label>LegalDoc</Label>
      <LegalDoc {...accessibility} />
    </div>
  );
}
