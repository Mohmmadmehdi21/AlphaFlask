import { Metadata } from "next";
import { ServicesPageContent } from "@/components/services/ServicesPageContent";

export const metadata: Metadata = {
  title: "AlphaFlask Services — Core Execution Capabilities",
  description:
    "Strategy & Validation, Product Design, Fullstack Engineering, Brand Experience, and Growth Marketing brought together under one accountable execution partner.",
  openGraph: {
    title: "AlphaFlask Services — Core Execution Capabilities",
    description:
      "Strategy & Validation, Product Design, Fullstack Engineering, Brand Experience, and Growth Marketing brought together under one accountable execution partner.",
    url: "https://alphaflask.com/services",
    siteName: "AlphaFlask",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlphaFlask Services — Core Execution Capabilities",
    description:
      "Strategy & Validation, Product Design, Fullstack Engineering, Brand Experience, and Growth Marketing brought together under one accountable execution partner.",
  },
  alternates: {
    canonical: "https://alphaflask.com/services",
  },
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
