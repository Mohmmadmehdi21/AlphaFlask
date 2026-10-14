import { Metadata } from "next";
import { PackagesPageContent } from "@/components/packages/PackagesPageContent";

export const metadata: Metadata = {
  title: "Execution Packages | AlphaFlask — Startup Execution Partner",
  description:
    "Explore AlphaFlask productized execution packages: Validate, MVP Launch, Traction, and Scale. Structured deliverables and transparent engagement models for early-stage founders.",
  openGraph: {
    title: "Execution Packages | AlphaFlask — Startup Execution Partner",
    description:
      "Explore AlphaFlask productized execution packages: Validate, MVP Launch, Traction, and Scale. Structured deliverables and transparent engagement models for early-stage founders.",
    url: "https://alphaflask.com/packages",
    siteName: "AlphaFlask",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Execution Packages | AlphaFlask — Startup Execution Partner",
    description:
      "Explore AlphaFlask productized execution packages: Validate, MVP Launch, Traction, and Scale. Structured deliverables and transparent engagement models for early-stage founders.",
  },
  alternates: {
    canonical: "https://alphaflask.com/packages",
  },
};

export default function PackagesPage() {
  return <PackagesPageContent />;
}
