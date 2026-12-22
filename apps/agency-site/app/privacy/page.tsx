import type { Metadata } from "next";
import { LegalDoc } from "@/components/blocks/LegalDoc";
import { privacy } from "@/content/legal";
import { pageMetadata } from "@/lib/meta";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy | Oasis Creative Studios",
  description: "What we collect on this site, why, who handles it, and how to ask us to delete it.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return <LegalDoc {...privacy} />;
}
