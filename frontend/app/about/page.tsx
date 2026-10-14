import { Metadata } from "next";
import { AboutPageContent } from "@/components/about/AboutPageContent";

export const metadata: Metadata = {
  title: "AlphaFlask — About the Startup Execution Partner",
  description:
    "Learn how AlphaFlask helps ambitious founders bring product, brand and growth together through one accountable execution partner.",
  openGraph: {
    title: "AlphaFlask — About the Startup Execution Partner",
    description:
      "Learn how AlphaFlask helps ambitious founders bring product, brand and growth together through one accountable execution partner.",
    url: "https://alphaflask.com/about",
    siteName: "AlphaFlask",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlphaFlask — About the Startup Execution Partner",
    description:
      "Learn how AlphaFlask helps ambitious founders bring product, brand and growth together through one accountable execution partner.",
  },
  alternates: {
    canonical: "https://alphaflask.com/about",
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
