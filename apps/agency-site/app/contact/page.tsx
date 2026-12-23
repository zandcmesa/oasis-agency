import type { Metadata } from "next";
import { ContactForm } from "@/components/blocks/ContactForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { contactEmail, needInitScript, needOptions } from "@/content/site";
import { pageMetadata } from "@/lib/meta";

export const metadata: Metadata = pageMetadata({
  title: "Start a project | Oasis Creative Studios",
  description:
    "Tell us what you need: a website, SEO and AI search, a video, or a strategy. A studio in Somers, Connecticut. We reply within two business days.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      <section className="px-6 lg:px-8 pt-40 pb-16 lg:pt-52 lg:pb-24 border-b border-line">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <Eyebrow className="mb-6">Start a project</Eyebrow>
          </Reveal>
          <SplitText as="h1" effect="rise" delay={0.1} className="text-display-xl text-ink mb-8 text-balance">
            Tell us what you need.
          </SplitText>
          <Reveal delay={0.5}>
            <p className="text-body-l text-ink-muted max-w-2xl">
              Share what you need and where it feels stuck, in your own words. We reply within two business days.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <ContactForm options={needOptions} tone="light" />
          </Reveal>
          <p className="text-body text-ink-muted mt-12 pt-8 border-t border-line">
            Prefer email? Write to{" "}
            <a href={`mailto:${contactEmail}`} className="text-ink underline underline-offset-4 decoration-accent-deep hover:decoration-2">
              {contactEmail}
            </a>
            .
          </p>
        </div>
        <script dangerouslySetInnerHTML={{ __html: needInitScript }} />
      </section>
    </div>
  );
}
