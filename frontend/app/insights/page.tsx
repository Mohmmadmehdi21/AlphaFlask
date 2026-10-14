import { Metadata } from "next";
import { getInsights } from "@/lib/api/insights.api";
import { InsightsPageContent } from "@/components/insights/InsightsPageContent";

export const metadata: Metadata = {
  title: "AlphaFlask Insights — Useful Thinking for Founders & Builders",
  description:
    "Tactical strategies, product design systems, fullstack technology standards, and growth playbooks written by hands-on practitioners.",
  openGraph: {
    title: "AlphaFlask Insights — Useful Thinking for Founders & Builders",
    description:
      "Tactical strategies, product design systems, fullstack technology standards, and growth playbooks written by hands-on practitioners.",
    url: "https://alphaflask.com/insights",
    siteName: "AlphaFlask",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlphaFlask Insights — Useful Thinking for Founders & Builders",
    description:
      "Tactical strategies, product design systems, fullstack technology standards, and growth playbooks written by hands-on practitioners.",
  },
  alternates: {
    canonical: "https://alphaflask.com/insights",
  },
};

export default async function InsightsPage() {
  const insights = await getInsights();
  return <InsightsPageContent insights={insights} />;
}
