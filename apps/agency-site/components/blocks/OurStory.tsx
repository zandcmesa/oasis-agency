import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SplitText } from "@/components/ui/SplitText";
import { withBasePath } from "@/lib/utils";

interface OurStoryProps {
  id?: string;
  eyebrow: string;
  headline: string;
  paragraphs: string[];
  bio: string;
  nonprofit: string;
  photo: { src: string; widths: number[]; width: number; height: number; alt: string };
  cta: { label: string; href: string };
}

const sizes = "(min-width: 1280px) 380px, (min-width: 1024px) 30vw, (min-width: 768px) 38vw, 92vw";

export function OurStory({ id, eyebrow, headline, paragraphs, bio, nonprofit, photo, cta }: OurStoryProps) {
  const srcset = (ext: string) => photo.widths.map((w) => `${withBasePath(`${photo.src}-${w}.${ext}`)} ${w}w`).join(", ");
  return (
    <Section id={id}>
      <div className="grid lg:grid-cols-12 gap-x-10 gap-y-14 lg:gap-y-12">
        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
          </Reveal>
          <SplitText as="h2" effect="rise" className="text-display-l text-ink max-w-[14ch]">
            {headline}
          </SplitText>
          <div className="mt-10 lg:mt-12 flex flex-col gap-6 max-w-[34rem] text-pretty">
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.08}>
                <p className={i === 0 ? "text-heading text-ink" : "text-body-l text-ink-muted"}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:pt-88 grid content-start md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-cols-1 gap-6 md:gap-8 lg:gap-6 items-start">
          <MediaReveal className="hairline max-w-sm md:max-w-none">
            <picture>
              <source type="image/avif" srcSet={srcset("avif")} sizes={sizes} />
              <source type="image/webp" srcSet={srcset("webp")} sizes={sizes} />
              <img
                src={withBasePath(`${photo.src}-${photo.width}.jpg`)}
                srcSet={srcset("jpg")}
                sizes={sizes}
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="block w-full h-auto"
              />
            </picture>
          </MediaReveal>
          <Reveal delay={0.15}>
            <p className="text-body text-ink-muted max-w-[34rem] text-pretty">{bio}</p>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:row-start-2 flex flex-col items-start gap-8">
          <Reveal className="border-t border-line pt-10 lg:pt-12 max-w-[34rem]">
            <p className="text-body-l text-ink text-pretty">{nonprofit}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Button variant="ghost" arrow href={cta.href}>{cta.label}</Button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
