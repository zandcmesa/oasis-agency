import type { Metadata } from "next";
import { OfferPage } from "@/components/blocks/OfferPage";
import { offers } from "@/content/offers";
import { pageMetadata } from "@/lib/meta";

const offer = offers.strategy;

export const metadata: Metadata = pageMetadata({ title: offer.metaTitle, description: offer.metaDescription, path: offer.path });

export default function Page() {
  return <OfferPage offer={offer} />;
}
