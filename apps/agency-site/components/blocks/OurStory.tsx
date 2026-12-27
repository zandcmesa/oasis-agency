import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { withBasePath } from "@/lib/utils";

interface OurStoryProps {
  id?: string;
  as?: "h1" | "h2";
  eyebrow: string;
  headline: string;
  paragraphs: string[];
  signoff: string;
  photo: { src: string; widths: number[]; width: number; height: number; alt: string };
}

const sizes = "(min-width: 1280px) 380px, (min-width: 1024px) 30vw, (min-width: 768px) 38vw, 92vw";

export function OurStory({ id, as = "h1", eyebrow, headline, paragraphs, signoff, photo }: OurStoryProps) {
  const srcset = (ext: string) => photo.widths.map((w) => `${withBasePath(`${photo.src}-${w}.${ext}`)} ${w}w`).join(", ");
  return (
    <section {...(id ? { id } : {})} className="px-6 lg:px-8 pt-40 pb-24 lg:pt-52 lg:pb-32 bg-paper text-ink">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
        </Reveal>
        <SplitText as={as} effect="rise" delay={0.1} className="text-display-xl text-ink max-w-[11em] text-balance">
          {headline}
        </SplitText>
        <div className="mt-14 lg:mt-20 grid lg:grid-cols-12 gap-x-10 gap-y-14 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6 max-w-[34rem] text-pretty">
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.3 + i * 0.08}>
                <p className={i === 0 ? "text-heading text-ink" : "text-body-l text-ink-muted"}>{p}</p>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-4 lg:col-start-9 grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-cols-1 gap-6 md:gap-8 lg:gap-6 items-start">
            <MediaReveal className="parallax-frame hairline max-w-sm md:max-w-none">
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
                  decoding="async"
                  className="parallax-img block w-full h-auto"
                />
              </picture>
            </MediaReveal>
            <Reveal delay={0.4}>
              <p className="text-body text-ink-muted border-t border-line pt-4 max-w-sm md:max-w-none">{signoff}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
