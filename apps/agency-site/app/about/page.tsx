import type { Metadata } from "next";
import { CTABand } from "@/components/blocks/CTABand";
import { OurStory } from "@/components/blocks/OurStory";
import { aboutDescription, aboutTitle, ctaBand, story } from "@/content/site";
import { pageMetadata } from "@/lib/meta";

export const metadata: Metadata = pageMetadata({ title: aboutTitle, description: aboutDescription, path: "/about/" });

export default function AboutPage() {
  return (
    <>
      <OurStory {...story} />
      <CTABand {...ctaBand} />
    </>
  );
}
