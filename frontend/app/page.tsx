import React from "react";
import { Metadata } from "next";
import { EditorialHero } from "@/components/hero/EditorialHero";
import { TrustSection } from "@/components/sections/TrustSection";
import { StorySection } from "@/components/sections/StorySection";
import { BuildBrandGrowSection } from "@/components/sections/BuildBrandGrowSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { WhyAlphaFlaskSection } from "@/components/sections/WhyAlphaFlaskSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "AlphaFlask — Startup Execution Partner | Build • Brand • Grow",
  description:
    "AlphaFlask brings strategy, product engineering, design, brand, and growth marketing under one accountable team for ambitious founders.",
  openGraph: {
    title: "AlphaFlask — Startup Execution Partner | Build • Brand • Grow",
    description:
      "AlphaFlask brings strategy, product engineering, design, brand, and growth marketing under one accountable team for ambitious founders.",
    url: "https://alphaflask.com",
    siteName: "AlphaFlask",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlphaFlask — Startup Execution Partner | Build • Brand • Grow",
    description:
      "AlphaFlask brings strategy, product engineering, design, brand, and growth marketing under one accountable team for ambitious founders.",
  },
  alternates: {
    canonical: "https://alphaflask.com",
  },
};

export default function HomePage() {
  return (
    <>
      {/* 02 Hero */}
      <EditorialHero />

      {/* 03 Trust / Proof */}
      <TrustSection />

      {/* 04 Problem */}
      <StorySection />

      {/* 05 Build • Brand • Grow */}
      <BuildBrandGrowSection />

      {/* 06 Services */}
      <ServicesSection />

      {/* 07 Process */}
      <ProcessTimeline />

      {/* 08 Selected Work */}
      <CaseStudiesSection />

      {/* 09 Industries */}
      <IndustriesSection />

      {/* 10 Why AlphaFlask */}
      <WhyAlphaFlaskSection />

      {/* 11 Insights */}
      <InsightsSection />

      {/* 12 Final CTA */}
      <CTASection />
    </>
  );
}
