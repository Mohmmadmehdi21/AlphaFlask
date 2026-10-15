"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ExternalLink,
  Calendar,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { CalendlyEmbed } from "@/components/scheduling/CalendlyEmbed";
import {
  getSchedulingConfig,
  DEFAULT_CALENDLY_EVENT_URL,
  consumeBookingBriefSession,
} from "@/lib/scheduling";

export const BookACallPageContent: React.FC = () => {
  const [briefContext, setBriefContext] = useState<{ leadId?: string; email?: string } | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  useEffect(() => {
    const brief = consumeBookingBriefSession();
    if (brief) {
      setBriefContext(brief);
    }
  }, []);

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

              {briefContext?.email && (
                <div className="p-4 rounded-xl bg-beige/40 border border-beige-dark/60 text-xs font-mono text-charcoal max-w-md mx-auto">
                  Confirmation sent to: <span className="font-bold text-forest">{briefContext.email}</span>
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
            <section className="py-8 md:py-14 border-b border-beige-dark/50">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-[1px] w-6 bg-sage/60" />
                  <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                    START A CONVERSATION
                  </span>
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal tracking-tight leading-[1.1] mb-6">
                  Have an idea <span className="text-forest">worth building?</span>
                </h1>
                <p className="text-base sm:text-lg text-muted-grey leading-relaxed">
                  Let&apos;s understand what you&apos;re building, where you&apos;re headed and how AlphaFlask can help you move forward.
                </p>
              </div>

              {/* Lead Qualified Badge Context */}
              {briefContext?.leadId && (
                <div className="mt-8 p-4 rounded-xl bg-forest text-ivory flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 max-w-3xl">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-sage-light shrink-0" />
                    <div className="text-xs">
                      <span className="font-bold text-ivory block">Project Brief Recorded</span>
                      <span className="text-sage-light">
                        Lead Reference: <span className="font-mono">{briefContext.leadId}</span>
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-forest-hover px-2.5 py-1 rounded text-sage-light border border-forest-light">
                    QUALIFIED
                  </span>
                </div>
              )}

              {/* Secondary navigation to contact form */}
              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-forest hover:text-forest-hover font-bold hover:underline transition-all"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Prefer to send a project brief first? Contact AlphaFlask →</span>
                </Link>
              </div>
            </section>

            {/* ---------------------------------------------------- */}
            {/* SCHEDULER SECTION                                    */}
            {/* ---------------------------------------------------- */}
            <section className="py-10 border-b border-beige-dark/50">
              <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block mb-1">
                    PRIMARY STEP
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
                    Book a Discovery Call
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-grey mt-1 max-w-xl leading-relaxed">
                    Choose a suitable time for a conversation about your business, product, goals and current challenges.
                  </p>
                </div>

                <div className="shrink-0">
                  <a
                    href={DEFAULT_CALENDLY_EVENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-forest hover:text-forest-hover underline"
                  >
                    <span>Book directly on Calendly →</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Calendly Inline Embed */}
              <CalendlyEmbed
                url={schedulingConfig.rawUrl}
                onBookingConfirmed={() => setBookingConfirmed(true)}
              />
            </section>

            {/* ---------------------------------------------------- */}
            {/* WHAT TO EXPECT SECTION                               */}
            {/* ---------------------------------------------------- */}
            <section className="py-12">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block mb-1">
                    FOUNDER-FRIENDLY AGENDA
                  </span>
                  <h3 className="text-xl font-bold text-charcoal">What to Expect on the Call</h3>
                </div>
                <Link
                  href="/contact"
                  className="text-xs font-bold text-muted-grey hover:text-forest transition-colors inline-flex items-center gap-1 font-mono hidden sm:inline-flex"
                >
                  <span>Submit project brief instead</span>
                  <ArrowRight className="w-3.5 h-3.5" />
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
                    <h4 className="text-sm font-bold text-charcoal">{item.title}</h4>
                    <p className="text-xs text-muted-grey leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Bottom alternative CTA */}
              <div className="mt-8 p-6 rounded-2xl bg-beige/40 border border-beige-dark/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-xs font-bold text-charcoal block">
                    Prefer to share your requirements in writing first?
                  </span>
                  <p className="text-xs text-muted-grey">
                    Fill out our structured project brief. Our partner team reviews every submission within 24 hours.
                  </p>
                </div>
                <Button variant="secondary" href="/contact" showArrow className="shrink-0 text-xs">
                  Prefer to send a project brief first? Contact AlphaFlask →
                </Button>
              </div>
            </section>
          </>
        )}
      </Container>
    </div>
  );
};
