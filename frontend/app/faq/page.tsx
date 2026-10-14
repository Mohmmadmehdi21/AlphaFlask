import { Metadata } from "next";
import { FAQPageContent } from "@/components/faq/FAQPageContent";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | AlphaFlask",
  description:
    "Find clear, practical answers about AlphaFlask's stage fit, idea validation, project scoping, integrated Build/Brand/Grow approach, indicative pricing, IP ownership, and discovery calls.",
  openGraph: {
    title: "Frequently Asked Questions | AlphaFlask",
    description:
      "Answers for early-stage founders: stages, validation, scoping, pricing transparency, IP ownership, and SOW commitments.",
    url: "https://alphaflask.com/faq",
    siteName: "AlphaFlask",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions | AlphaFlask",
    description:
      "Answers for early-stage founders: stages, validation, scoping, pricing transparency, IP ownership, and SOW commitments.",
  },
  alternates: {
    canonical: "https://alphaflask.com/faq",
  },
};

export default function FAQPage() {
  return <FAQPageContent />;
}
