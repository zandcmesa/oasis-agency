import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { withBasePath } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Work — Oasis Creative Studios",
  description:
    "Websites, search visibility, video campaigns, and strategy for churches, service businesses, and ambitious brands.",
};

export default function WorkPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="px-6 lg:px-8 pt-40 pb-16 lg:pt-52 lg:pb-24 border-b border-line">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h1 className="text-display-xl text-ink mb-8">
              Work
            </h1>
            <p className="text-xl sm:text-body-l text-ink-muted max-w-4xl">
              Systems we&apos;ve built and shipped.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Websites */}
      <section id="websites" className="scroll-mt-24 px-6 lg:px-8 py-16 lg:py-20 border-b border-line">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <h2 className="text-display-l text-ink mb-10">
              Websites
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-8">
            <Reveal delay={0.1}>
              <div className="border border-line rounded-lg overflow-hidden">
                <div className="grid md:grid-cols-2 gap-6 p-6 lg:p-8">
                  <div className="space-y-4">
                    <div className="aspect-video relative bg-ink/5 rounded-md overflow-hidden">
                      <Image
                        src={withBasePath("/work/cornerstone-site-home.jpg")}
                        alt="Cornerstone Church homepage"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="aspect-video relative bg-ink/5 rounded-md overflow-hidden">
                      <Image
                        src={withBasePath("/work/cornerstone-site-sermons.jpg")}
                        alt="Cornerstone Church sermons page"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-6 lg:gap-8">
                    <div className="relative w-28 sm:w-36 lg:w-44 shrink-0 aspect-[412/915] rounded-[1.25rem] overflow-hidden border-4 border-ink bg-ink">
                      <Image
                        src={withBasePath("/work/cornerstone-site-home-phone.jpg")}
                        alt="Cornerstone Church homepage on a phone"
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <h3 className="text-heading text-ink mb-3">
                        Cornerstone Church
                      </h3>
                      <p className="text-base sm:text-body-l text-ink-muted mb-5">
                        Planning Center integration.<br />
                        Searchable sermon library.<br />
                        YouTube auto-transcription.
                      </p>
                      <Button variant="ghost" arrow href="https://cornerstonechurchma.com/">See the live site</Button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="search" className="scroll-mt-24 px-6 lg:px-8 py-16 lg:py-20 border-b border-line">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <h2 className="text-display-l text-ink mb-4">
              Search visibility
            </h2>
            <p className="text-body-l text-ink-muted max-w-2xl mb-8">
              The monthly work we do for you: Google Business Profile, reviews, listings and key pages, with a simple report every month.
            </p>
          </Reveal>

          <div className="border border-line rounded-lg p-8 lg:p-12 text-center">
            <p className="text-clay-text text-sm font-medium">
              Case studies coming as projects ship
            </p>
          </div>
        </div>
      </section>

      <section id="video" className="scroll-mt-24 px-6 lg:px-8 py-16 lg:py-20 border-b border-line">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <h2 className="text-display-l text-ink mb-10">
              Video campaigns
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Reveal delay={0.1}>
              <div className="border border-line rounded-lg overflow-hidden">
                <div className="aspect-video relative bg-ink/5">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={withBasePath("/work/foster-the-city-poster.jpg")}
                    className="w-full h-full object-cover"
                    src={withBasePath("/work/foster-the-city-launch.mp4")}
                  >
                    <track kind="captions" srcLang="en" label="English" src={withBasePath("/work/foster-the-city-launch.en.vtt")} default />
                  </video>
                </div>
                <div className="p-5 lg:p-6">
                  <h3 className="text-heading text-xl text-ink mb-2">
                    Foster the City
                  </h3>
                  <p className="text-sm sm:text-base text-ink-muted">
                    Made for Cornerstone Church&apos;s Foster the City launch.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="border border-line rounded-lg overflow-hidden">
                <div className="aspect-video relative bg-ink/5">
                  <Image
                    src={withBasePath("/work/foster-the-city-still-02.jpg")}
                    alt="Still from Foster the City, made for Cornerstone Church"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 lg:p-6">
                  <h3 className="text-heading text-xl text-ink mb-2">
                    Foster the City
                  </h3>
                  <p className="text-sm sm:text-base text-ink-muted">
                    Alternate still
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="strategy" className="scroll-mt-24 px-6 lg:px-8 py-16 lg:py-20 border-b border-line">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <h2 className="text-display-l text-ink mb-4">
              Digital presence strategy
            </h2>
            <p className="text-body-l text-ink-muted max-w-2xl mb-8">
              The one-time plan: we audit how you show up online and write a 90-day roadmap you can run yourself or hand to anyone.
            </p>
          </Reveal>

          <div className="border border-line rounded-lg p-8 lg:p-12 text-center">
            <p className="text-clay-text text-sm font-medium">
              Case studies coming as projects ship
            </p>
          </div>
        </div>
      </section>

      <section id="archive" className="scroll-mt-24 px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-display-l text-ink">
                Archive
              </h2>
              <span className="text-eyebrow text-oasis-green">
                Past work
              </span>
            </div>
            <p className="text-body-l text-ink-muted max-w-2xl mb-10">
              Sermon clips from past projects. Not a current offer.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Reveal delay={0.1}>
              <div className="border border-line rounded-lg overflow-hidden">
                <div className="aspect-[9/16] relative bg-ink/5 max-h-[600px]">
                  <Image
                    src={withBasePath("/work/cornerstone-clip-01.jpg")}
                    alt="Cornerstone Church sermon clip"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 lg:p-6">
                  <h3 className="text-heading text-xl text-ink mb-2">
                    Cornerstone Church
                  </h3>
                  <p className="text-sm sm:text-base text-ink-muted">
                    Weekly clips · Social strategy
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="border border-line rounded-lg overflow-hidden">
                <div className="aspect-[9/16] relative bg-ink/5 max-h-[600px]">
                  <Image
                    src={withBasePath("/work/cornerstone-clip-miracles.jpg")}
                    alt="Cornerstone Church sermon clip - Neither slumber nor sleep"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 lg:p-6">
                  <h3 className="text-heading text-xl text-ink mb-2">
                    Sermon clip series
                  </h3>
                  <p className="text-sm sm:text-base text-ink-muted">
                    Email & text campaigns
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-8 py-16 lg:py-24 border-t border-line">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <h2 className="text-display-l text-ink mb-8">
              Start your project
            </h2>
            <Button href="/contact" size="lg" arrow>Start a project</Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
