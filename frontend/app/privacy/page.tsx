import React from "react";
import { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy | AlphaFlask",
  description: "Privacy policy and data handling practices for AlphaFlask.",
  openGraph: {
    title: "Privacy Policy | AlphaFlask",
    description: "Privacy policy and data handling practices for AlphaFlask.",
    url: "https://alphaflask.com/privacy",
    siteName: "AlphaFlask",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | AlphaFlask",
    description: "Privacy policy and data handling practices for AlphaFlask.",
  },
  alternates: {
    canonical: "https://alphaflask.com/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="py-24 md:py-32 bg-ivory min-h-[70vh]">
      <Container className="max-w-4xl">
        <div className="space-y-4 mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
            LEGAL & TRANSPARENCY
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-charcoal">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-grey">Last updated: January 2026</p>
        </div>

        <div className="prose prose-stone max-w-none space-y-8 text-charcoal/90 leading-relaxed text-base">
          <section className="p-6 md:p-8 bg-warm-beige/30 rounded-xl border border-beige-dark/40 space-y-3">
            <h2 className="text-xl font-bold text-charcoal">1. Information We Collect</h2>
            <p className="text-muted-grey text-sm md:text-base">
              AlphaFlask collects information you provide directly when requesting discovery calls, submitting contact forms, or subscribing to insights. This includes your name, email address, company name, and project scope details.
            </p>
          </section>

          <section className="p-6 md:p-8 bg-warm-beige/30 rounded-xl border border-beige-dark/40 space-y-3">
            <h2 className="text-xl font-bold text-charcoal">2. How We Use Your Information</h2>
            <p className="text-muted-grey text-sm md:text-base">
              We use your submitted details exclusively to evaluate project fit, communicate regarding strategic partnerships, send requested resource updates, and deliver client execution services. We do not sell your personal data to third parties.
            </p>
          </section>

          <section className="p-6 md:p-8 bg-warm-beige/30 rounded-xl border border-beige-dark/40 space-y-3">
            <h2 className="text-xl font-bold text-charcoal">3. Data Security & Storage</h2>
            <p className="text-muted-grey text-sm md:text-base">
              All communications and project inquiry data are stored securely using industry-standard encrypted infrastructure and access controls.
            </p>
          </section>

          <section className="p-6 md:p-8 bg-warm-beige/30 rounded-xl border border-beige-dark/40 space-y-3" id="cookies">
            <h2 className="text-xl font-bold text-charcoal">4. Cookie Policy</h2>
            <p className="text-muted-grey text-sm md:text-base">
              We use essential performance cookies to measure website navigation efficiency and optimize page load speeds. You can disable non-essential cookies via your browser settings.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
