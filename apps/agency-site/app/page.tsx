import { CTABand } from "@/components/blocks/CTABand";
import { Hero } from "@/components/blocks/Hero";
import { OurStory } from "@/components/blocks/OurStory";
import { ServicesScroll } from "@/components/blocks/ServicesScroll";
import { StatementReveal } from "@/components/blocks/StatementReveal";
import { Ticker } from "@/components/blocks/Ticker";
import type { Metadata } from "next";
import { ctaBand, hero, homeDescription, homeTitle, needOptions, products, services, statement, story } from "@/content/site";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  openGraph: { title: homeTitle, description: homeDescription, type: "website" },
  twitter: { title: homeTitle, description: homeDescription },
};

export default function Home() {
  return (
    <>
      <Hero {...hero} options={needOptions} labels={services.map((s) => s.label ?? s.title)} />
      <Ticker items={[...products, "Start a project"]} href="/contact" />
      <OurStory id="about" {...story} />
      <ServicesScroll id="services" eyebrow="What we do" services={services} />
      <StatementReveal text={statement} />
      <CTABand {...ctaBand} />
    </>
  );
}
