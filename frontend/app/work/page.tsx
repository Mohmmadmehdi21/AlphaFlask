import { Metadata } from "next";
import { WorkPageContent } from "@/components/work/WorkPageContent";

export const metadata: Metadata = {
  title: "AlphaFlask Selected Work — Cases & Execution Proof",
  description:
    "Explore showcase case studies, architecture frameworks, and internal startup concepts engineered by AlphaFlask.",
  openGraph: {
    title: "AlphaFlask Selected Work — Cases & Execution Proof",
    description:
      "Explore showcase case studies, architecture frameworks, and internal startup concepts engineered by AlphaFlask.",
    url: "https://alphaflask.com/work",
    siteName: "AlphaFlask",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlphaFlask Selected Work — Cases & Execution Proof",
    description:
      "Explore showcase case studies, architecture frameworks, and internal startup concepts engineered by AlphaFlask.",
  },
  alternates: {
    canonical: "https://alphaflask.com/work",
  },
};

export default function WorkPage() {
  return <WorkPageContent />;
}
