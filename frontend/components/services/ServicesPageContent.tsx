"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Code2, Palette, TrendingUp, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SERVICES_DATA } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";
import { ContactModal } from "@/components/ui/ContactModal";

export function ServicesPageContent() {
  const [contactOpen, setContactOpen] = useState(false);

  const buildServices = SERVICES_DATA.filter((s) => s.pillar === "BUILD");
  const brandServices = SERVICES_DATA.filter((s) => s.pillar === "BRAND");
  const growServices = SERVICES_DATA.filter((s) => s.pillar === "GROW");

  return (
    <div className="pt-28 bg-ivory min-h-screen">
      {/* Services Parent Hero */}
      <section className="pt-6 pb-16 md:pb-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="mb-6">
            <Breadcrumbs items={[{ label: "Services" }]} />
          </div>

          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono font-bold tracking-widest text-forest uppercase">
                WHAT WE DO
              </span>
              <span className="h-[1px] w-12 bg-sage/40" />
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold text-charcoal tracking-tight leading-[1.06] mb-6">
              Everything required <br />
              <span className="text-forest">to move from idea to traction.</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-grey leading-relaxed max-w-2xl mb-8">
              AlphaFlask brings strategy, product, technology, brand and growth together under one accountable execution partner.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => setContactOpen(true)}
                showArrow
              >
                Start a Conversation
              </Button>
              <Button variant="outline" size="lg" href="/work" showArrow>
                View Our Work
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* CORE BUSINESS ARCHITECTURE: BUILD • BRAND • GROW */}
      <section className="py-20 md:py-32 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                BUSINESS ARCHITECTURE
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
              Three Execution Pillars
            </h2>
            <p className="text-base text-muted-grey max-w-2xl mt-2 leading-relaxed">
              Our core services are organized under three distinct execution pillars representing the complete startup lifecycle: Build, Brand, and Grow.
            </p>
          </div>

          <div className="space-y-20">
            {/* PILLAR 1: BUILD */}
            <div id="build" className="space-y-8 scroll-mt-28">
              <div className="p-6 rounded-2xl bg-forest text-ivory flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-card">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sage-light font-mono text-xs font-bold uppercase">
                    <Code2 className="w-4 h-4" />
                    <span>PILLAR 01</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-ivory">BUILD</h3>
                  <p className="text-sm text-beige-light/80">
                    Turn validated ideas into production-ready software products.
                  </p>
                </div>
                <span className="text-xs font-mono text-sage-light uppercase tracking-wider">
                  3 CONNECTED SERVICES
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                {buildServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group p-6 sm:p-8 rounded-2xl bg-ivory border border-beige-dark/70 hover:border-forest/40 hover:bg-beige/30 transition-all duration-300 flex flex-col justify-between space-y-6 shadow-sm"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-mono font-bold text-forest">
                          {service.number}
                        </span>
                        <ArrowUpRight className="w-5 h-5 text-muted-grey group-hover:text-forest group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                      </div>

                      <h4 className="text-2xl font-bold text-charcoal group-hover:text-forest transition-colors">
                        {service.title}
                      </h4>

                      <p className="text-sm text-muted-grey leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-beige-dark/50">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-forest block">
                        EXPECTED OUTCOME
                      </span>
                      <p className="text-xs text-charcoal font-medium leading-relaxed">
                        {service.outcome}
                      </p>
                    </div>

                    <div className="pt-2 text-xs font-bold text-forest flex items-center justify-between">
                      <span>Explore Service Details</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* PILLAR 2: BRAND */}
            <div id="brand" className="space-y-8 scroll-mt-28">
              <div className="p-6 rounded-2xl bg-forest text-ivory flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-card">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sage-light font-mono text-xs font-bold uppercase">
                    <Palette className="w-4 h-4" />
                    <span>PILLAR 02</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-ivory">BRAND</h3>
                  <p className="text-sm text-beige-light/80">
                    Build a credible identity and digital experience around the product.
                  </p>
                </div>
                <span className="text-xs font-mono text-sage-light uppercase tracking-wider">
                  1 CORE SERVICE
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {brandServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group md:col-span-2 p-6 sm:p-8 rounded-2xl bg-ivory border border-beige-dark/70 hover:border-forest/40 hover:bg-beige/30 transition-all duration-300 flex flex-col justify-between space-y-6 shadow-sm"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-mono font-bold text-forest">
                          {service.number}
                        </span>
                        <ArrowUpRight className="w-5 h-5 text-muted-grey group-hover:text-forest group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                      </div>

                      <h4 className="text-2xl font-bold text-charcoal group-hover:text-forest transition-colors">
                        {service.title}
                      </h4>

                      <p className="text-sm text-muted-grey leading-relaxed">
                        {service.shortDescription}
                      </p>

                      <div className="grid grid-cols-2 gap-2 pt-2 text-xs text-charcoal/80">
                        {service.capabilities.slice(0, 6).map((cap) => (
                          <div key={cap} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-forest shrink-0" />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 text-xs font-bold text-forest flex items-center justify-between border-t border-beige-dark/50">
                      <span>Explore Brand & Experience Service</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* PILLAR 3: GROW */}
            <div id="grow" className="space-y-8 scroll-mt-28">
              <div className="p-6 rounded-2xl bg-forest text-ivory flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-card">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sage-light font-mono text-xs font-bold uppercase">
                    <TrendingUp className="w-4 h-4" />
                    <span>PILLAR 03</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-ivory">GROW</h3>
                  <p className="text-sm text-beige-light/80">
                    Turn launched products into measurable traction and early revenue.
                  </p>
                </div>
                <span className="text-xs font-mono text-sage-light uppercase tracking-wider">
                  1 CORE SERVICE
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {growServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group md:col-span-2 p-6 sm:p-8 rounded-2xl bg-ivory border border-beige-dark/70 hover:border-forest/40 hover:bg-beige/30 transition-all duration-300 flex flex-col justify-between space-y-6 shadow-sm"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-mono font-bold text-forest">
                          {service.number}
                        </span>
                        <ArrowUpRight className="w-5 h-5 text-muted-grey group-hover:text-forest group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                      </div>

                      <h4 className="text-2xl font-bold text-charcoal group-hover:text-forest transition-colors">
                        {service.title}
                      </h4>

                      <p className="text-sm text-muted-grey leading-relaxed">
                        {service.shortDescription}
                      </p>

                      <div className="grid grid-cols-2 gap-2 pt-2 text-xs text-charcoal/80">
                        {service.capabilities.slice(0, 6).map((cap) => (
                          <div key={cap} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-forest shrink-0" />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 text-xs font-bold text-forest flex items-center justify-between border-t border-beige-dark/50">
                      <span>Explore Growth & Marketing Service</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SERVICE DIRECTORY */}
      <section className="py-20 md:py-32 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                COMPLETE DIRECTORY
              </span>
            </div>
            <h2 className="text-3xl font-bold text-charcoal tracking-tight">
              Service Directory Matrix
            </h2>
          </div>

          <div className="divide-y divide-beige-dark/60 border-y border-beige-dark/60">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.slug}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start group hover:bg-beige/20 px-4 transition-colors rounded-xl"
              >
                <div className="lg:col-span-1 text-sm font-mono font-bold text-forest">
                  {service.number}
                </div>

                <div className="lg:col-span-3 space-y-1">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-forest/10 text-forest">
                    {service.pillar}
                  </span>
                  <h3 className="text-xl font-bold text-charcoal group-hover:text-forest transition-colors">
                    {service.title}
                  </h3>
                </div>

                <div className="lg:col-span-4 text-xs text-muted-grey leading-relaxed">
                  {service.shortDescription}
                </div>

                <div className="lg:col-span-3 text-xs text-charcoal font-medium">
                  <span className="font-bold text-forest block uppercase text-[10px] font-mono mb-1">
                    EXPECTED OUTCOME
                  </span>
                  {service.outcome}
                </div>

                <div className="lg:col-span-1 flex justify-end">
                  <Link
                    href={`/services/${service.slug}`}
                    className="p-2 rounded-full bg-beige/60 hover:bg-forest hover:text-ivory transition-colors text-charcoal"
                    aria-label={`View ${service.title}`}
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
