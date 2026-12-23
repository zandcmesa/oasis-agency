import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { InViewVideo } from "@/components/ui/InViewVideo";
import type { Service } from "@/content/site";
import { withBasePath } from "@/lib/utils";

export function ServiceCard({ service }: { service: Service }) {
  const { number, title, big, copy, price, note, image, video, alt, frame, href, page, tags } = service;
  return (
    <article className="snap-start shrink-0 w-[85vw] lg:w-[min(85vw,1120px)] lg:h-[68vh] lg:min-h-[560px] rounded-lg overflow-hidden bg-ink text-paper grid lg:grid-cols-2">
      <div className="p-7 lg:p-12 flex flex-col justify-between gap-12 order-2 lg:order-1">
        <span className="text-metric text-accent">{number}</span>
        <div className="flex flex-col gap-5">
          <h3 className="text-display-m text-balance">
            <span className="sr-only">{title}</span>
            <span aria-hidden="true">{big}</span>
          </h3>
          <p className="text-body-l text-on-dark-muted max-w-md">{copy}</p>
          {price && (
            <div className="border-t border-line-dark pt-5 max-w-md">
              <p className="text-body text-paper font-medium">{price}</p>
              {note && <p className="text-body-s text-on-dark-subtle mt-1">{note}</p>}
            </div>
          )}
          <div className="pt-2 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button variant="onDark" arrow href={href}>Start a project</Button>
            <Button variant="ghostOnDark" arrow href={page}>
              See what&apos;s included<span className="sr-only"> in {title}</span>
            </Button>
          </div>
        </div>
      </div>
      {image && frame === "browser" ? (
        <div className="order-1 lg:order-2 relative bg-paper/[0.07] aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden p-7 lg:p-12 flex items-center justify-center">
          <span data-n={number} className="svc-watermark absolute -right-[0.05em] -bottom-[0.18em] text-wordmark font-sans text-paper/12 select-none" aria-hidden="true" />
          <BrowserFrame src={withBasePath(image)} alt={alt} className="relative w-full max-w-[440px]" />
        </div>
      ) : image ? (
        <MediaReveal className="order-1 lg:order-2 rounded-none aspect-[4/3] lg:aspect-auto lg:h-full">
          {video ? (
            <InViewVideo src={withBasePath(video)} poster={withBasePath(image)} alt={alt} className="w-full h-full object-cover" />
          ) : (
            <img src={withBasePath(image)} alt={alt ?? ""} className="w-full h-full object-cover" />
          )}
        </MediaReveal>
      ) : (
        <div className="order-1 lg:order-2 relative bg-paper/[0.07] aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden p-7 lg:p-12">
          <span data-n={number} className="svc-watermark absolute -right-[0.05em] -bottom-[0.18em] text-wordmark font-sans text-paper/12 select-none" aria-hidden="true" />
          {tags && (
            <ul className="relative flex flex-wrap gap-2">
              {tags.map((t) => (
                <li key={t}><Badge>{t}</Badge></li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  );
}
