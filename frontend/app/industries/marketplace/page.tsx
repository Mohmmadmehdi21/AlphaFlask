import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getIndustryBySlug } from "@/data/industries";
import { IndustryDetailPage } from "@/components/industries/IndustryDetailPage";

const SLUG = "marketplace";

export async function generateMetadata(): Promise<Metadata> {
  const industry = getIndustryBySlug(SLUG);
  if (!industry) return { title: "Marketplace & Platforms | AlphaFlask" };

  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    openGraph: {
      title: `${industry.name} | AlphaFlask Startup Execution`,
      description: industry.description,
      url: `https://alphaflask.com/industries/${SLUG}`,
      images: [{ url: industry.image }],
    },
    alternates: {
      canonical: `https://alphaflask.com/industries/${SLUG}`,
    },
  };
}

export default function MarketplaceIndustryPage() {
  const industry = getIndustryBySlug(SLUG);
  if (!industry) notFound();

  return <IndustryDetailPage industry={industry} />;
}
