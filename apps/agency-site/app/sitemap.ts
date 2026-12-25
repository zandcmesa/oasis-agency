import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/meta";

export const dynamic = "force-static";

const paths = [
  "/",
  "/websites/",
  "/seo-ai-search/",
  "/video-campaigns/",
  "/digital-presence-strategy/",
  "/about/",
  "/how-we-work/",
  "/contact/",
  "/privacy/",
  "/accessibility/",
  "/terms/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${siteUrl}${p}` }));
}
