import type { Metadata } from "next";
import { OfferWorkCarousel } from "@/app/offer/OfferWorkCarousel";
import { PresentationDeck } from "@/app/pitch/[slug]/PresentationDeck";
import { kalePitch } from "@/lib/pitches/kale";

export const metadata: Metadata = {
  title: `${kalePitch.pageTitle} | Austin Skhosana`,
  description: kalePitch.metaDescription,
  alternates: { canonical: "/prototypes/kale" },
};

export default function KalePrototypesPage() {
  return <PresentationDeck config={kalePitch} workCarousel={<OfferWorkCarousel />} />;
}
