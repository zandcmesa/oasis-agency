import { AboutSplit } from "@/components/blocks/AboutSplit";
import { CTABand } from "@/components/blocks/CTABand";
import { Hero } from "@/components/blocks/Hero";
import { Metrics } from "@/components/blocks/Metrics";
import { ServicesScroll } from "@/components/blocks/ServicesScroll";
import { StatementReveal } from "@/components/blocks/StatementReveal";
import { Ticker } from "@/components/blocks/Ticker";
import { about, ctaBand, hero, metrics, products, services, statement } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero {...hero} products={products} />
      <Ticker items={[...products, "Start a project"]} href="/contact" />
      <AboutSplit id="about" {...about} />
      <ServicesScroll id="services" eyebrow="What we do" headline="Three ways we help" services={services} />
      <StatementReveal text={statement} />
      <Metrics items={metrics} />
      <CTABand {...ctaBand} />
    </>
  );
}
