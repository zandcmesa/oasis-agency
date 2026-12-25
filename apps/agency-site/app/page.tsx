import { CTABand } from "@/components/blocks/CTABand";
import { Hero } from "@/components/blocks/Hero";
import { Outcomes } from "@/components/blocks/Outcomes";
import { ServicesScroll } from "@/components/blocks/ServicesScroll";
import { StatementReveal } from "@/components/blocks/StatementReveal";
import { Ticker } from "@/components/blocks/Ticker";
import type { Metadata } from "next";
import { ctaBand, hero, homeDescription, homeTitle, needOptions, outcomes, products, services, statement } from "@/content/site";
import { pageMetadata } from "@/lib/meta";

export const metadata: Metadata = pageMetadata({ title: homeTitle, description: homeDescription, path: "/" });

export default function Home() {
  return (
    <>
      <Hero {...hero} options={needOptions} labels={services.map((s) => s.label ?? s.title)} />
      <Ticker items={[...products, "Start a project"]} href="/contact" />
      <Outcomes id="why" {...outcomes} />
      <ServicesScroll id="services" eyebrow="What we do" services={services} />
      <StatementReveal text={statement} />
      <CTABand {...ctaBand} />
    </>
  );
}
