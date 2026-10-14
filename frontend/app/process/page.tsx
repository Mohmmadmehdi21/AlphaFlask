import { Metadata } from "next";
import { ProcessPageContent } from "@/components/process/ProcessPageContent";

export const metadata: Metadata = {
  title: "Execution Process & Customer Journey | AlphaFlask",
  description:
    "Explore AlphaFlask's transparent 8-step customer journey for founders: Discovery Call, Workshop, Phased Roadmap, Onboarding, 2-Week Sprints, Monthly Reviews, Optimization, and Renewal.",
  openGraph: {
    title: "Execution Process & Customer Journey | AlphaFlask",
    description:
      "A structured 8-step execution journey for early-stage founders: Validate, Build, Brand, Launch, Grow, and Scale with complete transparency.",
    url: "https://alphaflask.com/process",
    siteName: "AlphaFlask",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Execution Process & Customer Journey | AlphaFlask",
    description:
      "A structured 8-step execution journey for early-stage founders: Validate, Build, Brand, Launch, Grow, and Scale with complete transparency.",
  },
  alternates: {
    canonical: "https://alphaflask.com/process",
  },
};

export default function ProcessPage() {
  return <ProcessPageContent />;
}
