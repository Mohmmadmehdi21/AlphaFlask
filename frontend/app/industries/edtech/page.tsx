import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getIndustryBySlug } from "@/data/industries";
import { IndustryDetailPage } from "@/components/industries/IndustryDetailPage";

const SLUG = "edtech";

export async function generateMetadata(): Promise<Metadata> {
  const industry = getIndustryBySlug(SLUG);
  if (!industry) return { title: "EdTech & Learning Platforms | AlphaFlask" };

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

export default function EdTechIndustryPage() {
  const industry = getIndustryBySlug(SLUG);
  if (!industry) notFound();

  return <IndustryDetailPage industry={industry} />;
}
