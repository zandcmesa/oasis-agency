import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/meta";

export const dynamic = "force-static";

const paths = [
  "/",
  "/websites/",
  "/seo-ai-search/",
  "/video-campaigns/",
  "/digital-presence-strategy/",
  "/how-we-work/",
  "/contact/",
  "/privacy/",
  "/accessibility/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${siteUrl}${p}` }));
}
