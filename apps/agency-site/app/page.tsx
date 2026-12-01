import { AboutSplit } from "@/components/blocks/AboutSplit";
import { CTABand } from "@/components/blocks/CTABand";
import { Hero } from "@/components/blocks/Hero";
import { Metrics } from "@/components/blocks/Metrics";
import { ServicesScroll } from "@/components/blocks/ServicesScroll";
import { StatementReveal } from "@/components/blocks/StatementReveal";
import { Ticker } from "@/components/blocks/Ticker";
import type { Metadata } from "next";
import { about, ctaBand, hero, metrics, needOptions, products, services, statement } from "@/content/site";

export const metadata: Metadata = {
  openGraph: { title: hero.headline, description: hero.sub, type: "website" },
};

export default function Home() {
  return (
    <>
      <Hero {...hero} options={needOptions} labels={services.map((s) => s.label ?? s.title)} />
      <Ticker items={[...products, "Start a project"]} href="/contact" />
      <AboutSplit id="about" {...about} />
      <ServicesScroll id="services" eyebrow="What we do" services={services} />
      <StatementReveal text={statement} />
      <Metrics items={metrics} />
      <CTABand {...ctaBand} />
    </>
  );
}
