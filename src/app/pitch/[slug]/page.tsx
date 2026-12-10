import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OfferWorkCarousel } from "@/app/offer/OfferWorkCarousel";
import { getPitchConfig, getAllPitchSlugs } from "@/lib/pitch-data";
import { PresentationDeck } from "./PresentationDeck";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllPitchSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const config = getPitchConfig(slug);

  if (!config) {
    return {
      title: "Pitch Not Found",
    };
  }

  return {
    title: `${config.pageTitle} | Austin Skhosana`,
    description: config.metaDescription,
  };
}

export default async function PitchPage({ params }: Props) {
  const { slug } = await params;
  const config = getPitchConfig(slug);

  if (!config) {
    notFound();
  }

  return <PresentationDeck config={config} workCarousel={<OfferWorkCarousel />} />;
}
