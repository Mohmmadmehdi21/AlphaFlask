"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  CheckCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  ArrowLeft,
  Mail,
  User,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { CalendlyEmbed } from "@/components/scheduling/CalendlyEmbed";
import { getSchedulingConfig } from "@/lib/scheduling";

export const BookACallPageContent: React.FC = () => {
  const searchParams = useSearchParams();

  const nameParam = searchParams.get("name") || "";
  const emailParam = searchParams.get("email") || "";
  const leadIdParam = searchParams.get("leadId") || "";

  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const schedulingConfig = getSchedulingConfig();

  return (
    <div className="pt-28 pb-20 bg-ivory min-h-screen">
      <Container>
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Contact", href: "/contact" },
            { label: "Book a Call", href: "/book-a-call" },
          ]}
        />

        {bookingConfirmed ? (
          /* ---------------------------------------------------- */
          /* BOOKING CONFIRMATION SCREEN                           */
          /* ---------------------------------------------------- */
          <section className="py-16">
            <div className="max-w-2xl mx-auto p-8 sm:p-12 rounded-3xl bg-ivory border border-beige-dark/70 shadow-card text-center space-y-6">
              <div className="w-16 h-16 bg-forest/10 rounded-full flex items-center justify-center text-forest mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block">
                  BOOKING CONFIRMED
                </span>
                <h1 className="text-3xl sm:text-4xl font-bold text-charcoal">
                  Discovery Call Scheduled
                </h1>
                <p className="text-sm text-muted-grey leading-relaxed max-w-md mx-auto">
                  Thank you! A calendar invitation with video meeting details has been sent to your email address.
                </p>
              </div>

              {emailParam && (
                <div className="p-4 rounded-xl bg-beige/40 border border-beige-dark/60 text-xs font-mono text-charcoal max-w-md mx-auto">
                  Confirmation sent to: <span className="font-bold text-forest">{emailParam}</span>
                </div>
              )}

              <div className="pt-4 flex flex-wrap justify-center gap-4">
                <Button variant="primary" href="/">
                  Back to Home
                </Button>
                <Button variant="secondary" href="/work" showArrow>
                  View Case Studies
                </Button>
              </div>
            </div>
          </section>
        ) : (
          <>
            {/* ---------------------------------------------------- */}
            {/* HERO SECTION                                         */}
            {/* ---------------------------------------------------- */}
            <section className="py-8 md:py-16 border-b border-beige-dark/50">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-[1px] w-6 bg-sage/60" />
                  <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                    DISCOVERY CALL
                  </span>
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal tracking-tight leading-[1.1] mb-6">
                  Let&apos;s Talk About What You&apos;re <span className="text-forest">Building.</span>
                </h1>
                <p className="text-base sm:text-lg text-muted-grey leading-relaxed">
                  Share your goals, challenges and immediate priorities. We&apos;ll use the conversation to understand the opportunity and explore whether AlphaFlask is the right partner.
                </p>
              </div>

              {/* Lead Qualified Badge Context */}
              {leadIdParam && (
                <div className="mt-8 p-4 rounded-xl bg-forest text-ivory flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 max-w-3xl">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-sage-light shrink-0" />
                    <div className="text-xs">
                      <span className="font-bold text-ivory block">Project Brief Recorded</span>
                      <span className="text-sage-light">
                        Lead Reference: <span className="font-mono">{leadIdParam}</span>
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-forest-hover px-2.5 py-1 rounded text-sage-light border border-forest-light">
                    QUALIFIED
                  </span>
                </div>
              )}
            </section>

            {/* ---------------------------------------------------- */}
            {/* WHAT TO EXPECT SECTION                               */}
            {/* ---------------------------------------------------- */}
            <section className="py-10 border-b border-beige-dark/50">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider">
                  WHAT TO EXPECT
                </span>
                <Link
                  href="/contact"
                  className="text-xs font-bold text-muted-grey hover:text-forest transition-colors inline-flex items-center gap-1 font-mono"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Update Qualification Brief</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    num: "01",
                    title: "Product & Business Context",
                    desc: "Discuss your vision, target audience, and current market traction.",
                  },
                  {
                    num: "02",
                    title: "Stage & Bottlenecks",
                    desc: "Identify immediate technical, design, or growth execution priorities.",
                  },
                  {
                    num: "03",
                    title: "Execution Pod Fit",
                    desc: "Explore how AlphaFlask's strategy, build, brand, and grow pods align.",
                  },
                  {
                    num: "04",
                    title: "Clear Path Forward",
                    desc: "Agree on actionable next steps, timing, and preliminary scope.",
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="p-5 rounded-2xl bg-beige/30 border border-beige-dark/50 space-y-2"
                  >
                    <span className="text-xs font-mono font-bold text-forest bg-forest/10 px-2 py-0.5 rounded inline-block">
                      {item.num}
                    </span>
                    <h3 className="text-sm font-bold text-charcoal">{item.title}</h3>
                    <p className="text-xs text-muted-grey leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ---------------------------------------------------- */}
            {/* SCHEDULER SECTION                                    */}
            {/* ---------------------------------------------------- */}
            <section className="py-12">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block mb-1">
                    SELECT AN APPOINTMENT SLOT
                  </span>
                  <h2 className="text-2xl font-bold text-charcoal">Available Times</h2>
                </div>
              </div>

              <CalendlyEmbed
                url={schedulingConfig.rawUrl}
                name={nameParam}
                email={emailParam}
                leadId={leadIdParam}
                onBookingConfirmed={() => setBookingConfirmed(true)}
              />
            </section>
          </>
        )}
      </Container>
    </div>
  );
};
