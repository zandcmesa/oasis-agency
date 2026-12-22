import type { Metadata } from "next";
import { siteDomain } from "@/content/site";

export const siteUrl = `https://${siteDomain}`;

export const ogImage = {
  url: `${siteUrl}/og.png`,
  width: 1200,
  height: 630,
  alt: "Oasis Creative Studios. Be refreshing, when so much online feels the same.",
};

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Oasis Creative Studios", type: "website", images: [ogImage] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}
