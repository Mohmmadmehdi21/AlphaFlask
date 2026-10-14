"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Package,
  Layers,
  Sparkles,
  ShieldCheck,
  FileCheck2,
  Clock,
  Compass,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { ContactModal } from "@/components/ui/ContactModal";
import { PACKAGES_DATA, PackageItem } from "@/data/packages";

export const PackagesPageContent: React.FC = () => {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  const handlePackageClick = (pkgSlug: string) => {
    setSelectedPackage(pkgSlug);
    setContactOpen(true);
  };

  return (
    <div className="pt-28 pb-20 bg-ivory min-h-screen">
      <Container>
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Packages", href: "/packages" },
          ]}
        />

        {/* ---------------------------------------------------- */}
        {/* HERO SECTION                                         */}
        {/* ---------------------------------------------------- */}
        <section className="py-8 md:py-16 border-b border-beige-dark/50">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                PRODUCTIZED PACKAGES
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal tracking-tight leading-[1.1] mb-6">
              Structured Packages for <span className="text-forest">Every Startup Stage.</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-grey leading-relaxed mb-6">
              From idea-stage validation and MVP product builds to post-launch traction and dedicated scaling pods. Clear deliverables and engagement models tailored for early-stage founders.
            </p>

            {/* Core Execution Flow Strip */}
            <div className="inline-flex flex-wrap items-center gap-2 p-3 rounded-xl bg-beige/40 border border-beige-dark/60 text-xs font-mono font-semibold text-forest uppercase tracking-wider">
              <span>Validate</span>
              <span className="text-sage">→</span>
              <span>Build</span>
              <span className="text-sage">→</span>
              <span>Brand</span>
              <span className="text-sage">→</span>
              <span>Launch</span>
              <span className="text-sage">→</span>
              <span>Grow</span>
              <span className="text-sage">→</span>
              <span>Scale</span>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* PACKAGES GRID                                        */}
        {/* ---------------------------------------------------- */}
        <section className="py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {PACKAGES_DATA.map((pkg) => {
              const isFeatured = pkg.featured;
              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    isFeatured
                      ? "bg-forest text-ivory border-2 border-forest-light shadow-card"
                      : "bg-beige/30 text-charcoal border border-beige-dark/70 hover:border-forest/40 hover:bg-beige/50"
                  }`}
                >
                  {/* Featured Badge Header */}
                  {isFeatured && (
                    <div className="absolute -top-3.5 left-8 px-4 py-1 rounded-full bg-sage-light text-forest font-mono text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3" />
                      <span>RECOMMENDED FOR VALIDATED IDEAS</span>
                    </div>
                  )}

                  <div className="space-y-6">
                    {/* Header Row */}
                    <div className="flex items-center justify-between border-b pb-4 border-current/15">
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xs font-mono font-bold px-2.5 py-1 rounded ${
                            isFeatured
                              ? "bg-ivory text-forest"
                              : "bg-forest text-ivory font-mono"
                          }`}
                        >
                          {pkg.number}
                        </span>
                        <span
                          className={`text-xs font-mono font-semibold uppercase tracking-wider ${
                            isFeatured ? "text-sage-light" : "text-forest"
                          }`}
                        >
                          {pkg.targetCustomer}
                        </span>
                      </div>

                      <span
                        className={`text-xs font-mono px-3 py-1 rounded-full border ${
                          isFeatured
                            ? "border-forest-light/60 text-sage-light bg-forest-hover"
                            : "border-beige-dark/60 text-charcoal/80 bg-ivory"
                        }`}
                      >
                        {pkg.engagementStyle}
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <div>
                      <h2
                        className={`text-3xl font-bold tracking-tight mb-1 ${
                          isFeatured ? "text-ivory" : "text-charcoal"
                        }`}
                      >
                        {pkg.title}
                      </h2>
                      <p
                        className={`text-xs sm:text-sm font-semibold uppercase tracking-wider font-mono ${
                          isFeatured ? "text-sage-light" : "text-forest"
                        }`}
                      >
                        {pkg.tagline}
                      </p>
                    </div>

                    {/* Pricing Box */}
                    <div
                      className={`p-4 rounded-2xl border space-y-1 ${
                        isFeatured
                          ? "bg-forest-hover border-forest-light/40 text-ivory"
                          : "bg-ivory border-beige-dark/60 text-charcoal"
                      }`}
                    >
                      <div className="flex items-baseline justify-between flex-wrap gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider opacity-70">
                          PLANNING PRICE RANGE
                        </span>
                        <span
                          className={`text-xl sm:text-2xl font-bold font-mono ${
                            isFeatured ? "text-ivory" : "text-forest"
                          }`}
                        >
                          {pkg.indicativePriceRange}
                        </span>
                      </div>
                      <p
                        className={`text-[11px] leading-relaxed ${
                          isFeatured ? "text-beige-light/70" : "text-muted-grey"
                        }`}
                      >
                        {pkg.priceNote}
                      </p>
                    </div>

                    {/* Summary Narrative */}
                    <p
                      className={`text-sm leading-relaxed ${
                        isFeatured ? "text-beige-light/90" : "text-muted-grey"
                      }`}
                    >
                      {pkg.summary}
                    </p>

                    {/* Included Features */}
                    <div className="space-y-3 pt-2">
                      <span
                        className={`text-xs font-mono font-bold uppercase tracking-wider block ${
                          isFeatured ? "text-sage-light" : "text-forest"
                        }`}
                      >
                        WHAT&apos;S INCLUDED
                      </span>
                      <ul className="space-y-2 text-xs sm:text-sm">
                        {pkg.includedFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isFeatured ? "text-sage-light" : "text-forest"
                              }`}
                            />
                            <span className={isFeatured ? "text-ivory/90" : "text-charcoal/90"}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Expected Deliverables */}
                    <div className="space-y-3 pt-2 border-t border-current/15">
                      <span
                        className={`text-xs font-mono font-bold uppercase tracking-wider block ${
                          isFeatured ? "text-sage-light" : "text-forest"
                        }`}
                      >
                        EXPECTED DELIVERABLES
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {pkg.expectedDeliverables.map((deliv) => (
                          <div
                            key={deliv}
                            className={`p-2.5 rounded-xl border text-xs font-medium flex items-center gap-2 ${
                              isFeatured
                                ? "bg-forest-hover border-forest-light/40 text-ivory/90"
                                : "bg-ivory border-beige-dark/50 text-charcoal/90"
                            }`}
                          >
                            <FileCheck2
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isFeatured ? "text-sage-light" : "text-forest"
                              }`}
                            />
                            <span className="line-clamp-2">{deliv}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Package Action CTA */}
                  <div className="pt-8 mt-6 border-t border-current/15">
                    <Link
                      href={pkg.ctaHref}
                      className={`w-full py-4 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-sm ${
                        isFeatured
                          ? "bg-ivory text-forest hover:bg-beige"
                          : "bg-forest text-ivory hover:bg-forest-hover"
                      }`}
                    >
                      <span>{pkg.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* PRICING TRANSPARENCY DISCLAIMER                      */}
        {/* ---------------------------------------------------- */}
        <section className="py-12 border-t border-beige-dark/50">
          <div className="p-8 rounded-3xl bg-beige/40 border border-beige-dark/70 space-y-4 max-w-4xl mx-auto">
            <div className="flex items-center gap-2 text-forest font-mono font-bold text-xs uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>TRANSPARENT ENGAGEMENT PRINCIPLE</span>
            </div>
            <h3 className="text-xl font-bold text-charcoal">
              Planning Ranges &amp; Scope-Based Proposals
            </h3>
            <p className="text-xs sm:text-sm text-muted-grey leading-relaxed">
              All package pricing ranges listed above serve as indicative planning ranges for early-stage founder budgeting. Every startup engagement begins with a discovery session to define technical requirements, deliverables, and timelines. You will receive a transparent, fixed Statement of Work (SOW) prior to project kickoff.
            </p>
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* CTA SECTION                                          */}
        {/* ---------------------------------------------------- */}
        <section className="py-12">
          <div className="p-8 sm:p-12 rounded-3xl bg-forest text-ivory border border-forest-hover flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-mono font-bold text-sage-light uppercase tracking-widest block">
                UNSURE WHICH PACKAGE FITS?
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-ivory">
                Let&apos;s evaluate your current stage.
              </h2>
              <p className="text-xs sm:text-sm text-beige-light/80 leading-relaxed">
                Start a conversation or schedule a discovery call with our senior partners to explore the right execution package.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Button
                variant="primary"
                onClick={() => setContactOpen(true)}
                className="bg-ivory text-forest hover:bg-beige"
                showArrow
              >
                Start a Conversation
              </Button>
              <Button
                variant="outline"
                href="/book-a-call"
                className="border-ivory/30 text-ivory hover:border-ivory"
                showArrow
              >
                Book a Call
              </Button>
            </div>
          </div>
        </section>
      </Container>

      {/* Contact Modal */}
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
};
