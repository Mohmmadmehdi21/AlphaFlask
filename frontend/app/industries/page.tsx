import { Metadata } from "next";
import { IndustriesPageContent } from "@/components/industries/IndustriesPageContent";

export const metadata: Metadata = {
  title: "AlphaFlask Industries — Business-Model Specialization",
  description:
    "Explore how AlphaFlask adapts product, design, engineering, and growth practices for B2B SaaS, D2C, EdTech, and Marketplace platforms.",
  openGraph: {
    title: "AlphaFlask Industries — Business-Model Specialization",
    description:
      "Explore how AlphaFlask adapts product, design, engineering, and growth practices for B2B SaaS, D2C, EdTech, and Marketplace platforms.",
    url: "https://alphaflask.com/industries",
    siteName: "AlphaFlask",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlphaFlask Industries — Business-Model Specialization",
    description:
      "Explore how AlphaFlask adapts product, design, engineering, and growth practices for B2B SaaS, D2C, EdTech, and Marketplace platforms.",
  },
  alternates: {
    canonical: "https://alphaflask.com/industries",
  },
};

export default function IndustriesPage() {
  return <IndustriesPageContent />;
}
