import React from "react";
import { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms of Service | AlphaFlask",
  description: "Terms of service and engagement agreement for AlphaFlask.",
  openGraph: {
    title: "Terms of Service | AlphaFlask",
    description: "Terms of service and engagement agreement for AlphaFlask.",
    url: "https://alphaflask.com/terms",
    siteName: "AlphaFlask",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | AlphaFlask",
    description: "Terms of service and engagement agreement for AlphaFlask.",
  },
  alternates: {
    canonical: "https://alphaflask.com/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="py-16 md:py-20 bg-ivory min-h-[70vh]">
      <Container className="max-w-4xl">
        <div className="space-y-4 mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
            LEGAL & AGREEMENTS
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-charcoal">
            Terms of Service
          </h1>
          <p className="text-sm text-muted-grey">Last updated: January 2026</p>
        </div>

        <div className="prose prose-stone max-w-none space-y-8 text-charcoal/90 leading-relaxed text-base">
          <section className="p-6 md:p-8 bg-warm-beige/30 rounded-xl border border-beige-dark/40 space-y-3">
            <h2 className="text-xl font-bold text-charcoal">1. Acceptance of Terms</h2>
            <p className="text-muted-grey text-sm md:text-base">
              By accessing the AlphaFlask public website or initiating a project discovery conversation, you agree to comply with these terms of service and all applicable laws and regulations.
            </p>
          </section>

          <section className="p-6 md:p-8 bg-warm-beige/30 rounded-xl border border-beige-dark/40 space-y-3">
            <h2 className="text-xl font-bold text-charcoal">2. Intellectual Property</h2>
            <p className="text-muted-grey text-sm md:text-base">
              All visual assets, trademarks, custom code examples, and brand elements displayed on this site are the property of AlphaFlask. Portfolio work samples represent internal projects, product concepts, and experimental research prototypes created by AlphaFlask.
            </p>
          </section>

          <section className="p-6 md:p-8 bg-warm-beige/30 rounded-xl border border-beige-dark/40 space-y-3">
            <h2 className="text-xl font-bold text-charcoal">3. Service Engagements</h2>
            <p className="text-muted-grey text-sm md:text-base">
              All product design, strategy, brand, and software engineering engagements are governed by separate Master Services Agreements (MSAs) and Statements of Work (SOWs) executed directly between AlphaFlask and client partners.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
