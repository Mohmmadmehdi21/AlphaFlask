import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/services";
import { ServiceDetailPage } from "@/components/services/ServiceDetailPage";

const SLUG = "strategy-validation";

export async function generateMetadata(): Promise<Metadata> {
  const service = getServiceBySlug(SLUG);
  if (!service) return { title: "Strategy & Validation | AlphaFlask" };

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    openGraph: {
      title: `${service.title} | AlphaFlask Startup Execution`,
      description: service.shortDescription,
      url: `https://alphaflask.com/services/${SLUG}`,
    },
    alternates: {
      canonical: `https://alphaflask.com/services/${SLUG}`,
    },
  };
}

export default function StrategyValidationPage() {
  const service = getServiceBySlug(SLUG);
  if (!service) notFound();

  return <ServiceDetailPage service={service} />;
}
