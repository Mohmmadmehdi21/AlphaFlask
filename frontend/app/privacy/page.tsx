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
    <div className="py-16 md:py-20 bg-ivory min-h-[70vh]">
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
              AlphaFlask collects information you provide directly through our website:
            </p>
            <ul className="list-disc pl-5 text-muted-grey text-sm md:text-base space-y-1.5">
              <li>
                <strong className="text-charcoal font-semibold">Project Brief Submissions:</strong> When submitting an inquiry via our contact form or modal, we collect your full name, work email address, company name, optional website URL, startup stage, industry, description of what you are building, requested service areas, budget range, and project timeline.
              </li>
              <li>
                <strong className="text-charcoal font-semibold">Discovery Call Scheduling:</strong> When booking a discovery call, scheduling details (such as your name, email address, and meeting preferences) are provided directly to our scheduling provider, Calendly.
              </li>
            </ul>
          </section>

          <section className="p-6 md:p-8 bg-warm-beige/30 rounded-xl border border-beige-dark/40 space-y-3">
            <h2 className="text-xl font-bold text-charcoal">2. How We Use Your Information & Service Providers</h2>
            <p className="text-muted-grey text-sm md:text-base">
              We use your submitted details exclusively to evaluate project requirements, follow up regarding your inquiry, coordinate discovery calls, and communicate about potential execution partnerships. We do not sell your personal data.
            </p>
            <p className="text-muted-grey text-sm md:text-base">
              To operate these services, data is processed by the following configured third-party providers:
            </p>
            <ul className="list-disc pl-5 text-muted-grey text-sm md:text-base space-y-1.5">
              <li>
                <strong className="text-charcoal font-semibold">Database Persistence:</strong> Project brief submissions are stored in a managed PostgreSQL database hosted on Neon.
              </li>
              <li>
                <strong className="text-charcoal font-semibold">Email Delivery:</strong> Transactional submission notifications to our team and confirmation receipts to visitors are dispatched via Resend.
              </li>
              <li>
                <strong className="text-charcoal font-semibold">Call Scheduling:</strong> Meeting scheduling is powered by Calendly embeds and direct booking links, subject to Calendly&apos;s privacy policy.
              </li>
            </ul>
          </section>

          <section className="p-6 md:p-8 bg-warm-beige/30 rounded-xl border border-beige-dark/40 space-y-3">
            <h2 className="text-xl font-bold text-charcoal">3. Data Security & Storage</h2>
            <p className="text-muted-grey text-sm md:text-base">
              Submitted project brief records are stored in our managed Neon database. Access to database credentials and email delivery services is restricted via server-side environment configurations. Inquiries are retained to manage client communication and follow-up.
            </p>
          </section>

          <section className="p-6 md:p-8 bg-warm-beige/30 rounded-xl border border-beige-dark/40 space-y-3" id="cookies">
            <h2 className="text-xl font-bold text-charcoal">4. Cookie Policy</h2>
            <p className="text-muted-grey text-sm md:text-base">
              AlphaFlask does not set first-party tracking, advertising, or analytics cookies on this website. When interacting with third-party embedded features such as the Calendly scheduling calendar, third-party cookies or local storage may be utilized by Calendly in accordance with Calendly&apos;s own privacy policy.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
