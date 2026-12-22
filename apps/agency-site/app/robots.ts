import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/meta";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/system/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
