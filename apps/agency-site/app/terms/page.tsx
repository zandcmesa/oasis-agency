import type { Metadata } from "next";
import { LegalDoc } from "@/components/blocks/LegalDoc";
import { terms } from "@/content/legal";
import { pageMetadata } from "@/lib/meta";

export const metadata: Metadata = pageMetadata({
  title: "Terms of use | Oasis Creative Studios",
  description: "The terms for using oasisagency.is: who owns the content, what we do not guarantee, and Connecticut governing law.",
  path: "/terms/",
});

export default function TermsPage() {
  return <LegalDoc {...terms} />;
}
