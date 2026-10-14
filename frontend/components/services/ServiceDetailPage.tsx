"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Target,
  Layers,
  Sparkles,
  Users2,
  Cpu,
  ChevronLeft,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { CTASection } from "@/components/sections/CTASection";
import { ContactModal } from "@/components/ui/ContactModal";
import { Service, getRelatedServices } from "@/data/services";

interface ServiceDetailPageProps {
  service: Service;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ service }) => {
  const [contactOpen, setContactOpen] = useState(false);
  const relatedServices = getRelatedServices(service);

  return (
    <div className="pt-28 bg-ivory min-h-screen flex flex-col">
      {/* Top Header & Breadcrumb Container */}
      <section className="pt-4 pb-12 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Services", href: "/services" },
                { label: service.pillar, href: `/services#${service.pillar.toLowerCase()}` },
                { label: service.title },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Story (Columns 1-7) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded bg-forest text-ivory">
                  {service.pillar}
                </span>
                <span className="text-xs font-mono font-bold text-forest">
                  SERVICE {service.number}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal tracking-tight leading-[1.08]">
                {service.title}
              </h1>

              <p className="text-lg sm:text-xl text-muted-grey leading-relaxed font-normal">
                {service.shortDescription}
              </p>

              <p className="text-base text-charcoal/80 leading-relaxed">
                {service.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setContactOpen(true)}
                  showArrow
                >
                  Start a Conversation
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  href="/services"
                  showArrow={false}
                  icon={<ChevronLeft className="w-4 h-4 text-charcoal" />}
                >
                  All Services
                </Button>
              </div>
            </motion.div>

            {/* Right Media Preview (Columns 8-12) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-beige-dark/70 shadow-card bg-beige/30">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-ivory/95 backdrop-blur-md border border-beige-dark/50 text-xs shadow-sm">
                  <span className="font-bold text-forest uppercase font-mono block mb-1">
                    EXPECTED OUTCOME
                  </span>
                  <p className="text-charcoal font-medium leading-relaxed">
                    {service.outcome}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 02 Problem / Context Section */}
      <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-2">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                THE BUSINESS PROBLEM WE SOLVE
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal leading-snug">
              Why founders need {service.title}.
            </h2>

            <div className="p-6 sm:p-8 rounded-2xl bg-beige/40 border border-beige-dark/70 shadow-sm space-y-4">
              <p className="text-base sm:text-lg text-charcoal/90 leading-relaxed">
                {service.problemStatement}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 03 Capabilities Section */}
      <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  SPECIFIC SCOPE & CAPABILITIES
                </span>
              </div>
              <h2 className="text-3xl font-bold text-charcoal tracking-tight">
                What this service includes
              </h2>
            </div>
            <span className="text-xs font-mono text-muted-grey mt-2 md:mt-0">
              01 ACCOUNTABLE TEAM • TRANSPARENT SCOPE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.capabilities.map((cap) => (
              <div
                key={cap}
                className="p-5 rounded-xl bg-ivory border border-beige-dark/70 flex items-start gap-3 shadow-xs hover:border-forest/40 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-charcoal/90">{cap}</span>
              </div>
            ))}
          </div>

          {/* Technology stack if applicable */}
          {service.technologies && service.technologies.length > 0 && (
            <div className="mt-12 pt-8 border-t border-beige-dark/50 space-y-4">
              <span className="text-xs font-bold font-mono uppercase tracking-wider text-forest block">
                PRODUCTION TECHNOLOGY STACK
              </span>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-3 py-1.5 rounded-lg bg-beige/50 border border-beige-dark/60 text-charcoal font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* 04 How We Work / Process Methodology */}
      <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                METHODOLOGY & STEPS
              </span>
            </div>
            <h2 className="text-3xl font-bold text-charcoal tracking-tight">
              How we execute {service.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-xl bg-beige/30 border border-beige-dark/60 space-y-3 flex flex-col justify-between"
              >
                <div>
                  <span className="text-2xl font-bold font-mono text-forest block mb-2">
                    {step.step}
                  </span>
                  <h3 className="text-lg font-bold text-charcoal mb-2">{step.title}</h3>
                  <p className="text-xs text-muted-grey leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 05 Deliverables Section */}
      <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  VERIFIABLE OUTPUTS
                </span>
              </div>
              <h2 className="text-3xl font-bold text-charcoal tracking-tight">
                Concrete Deliverables
              </h2>
              <p className="text-sm text-muted-grey leading-relaxed">
                You receive fully documented, production-ready assets with 100% intellectual property ownership.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.deliverables.map((deliv) => (
                <div
                  key={deliv}
                  className="p-5 rounded-xl bg-ivory border border-beige-dark/70 flex items-center gap-3 shadow-xs"
                >
                  <Sparkles className="w-4 h-4 text-forest shrink-0" />
                  <span className="text-sm font-semibold text-charcoal">{deliv}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 06 Who It Is For / Ideal For */}
      <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono font-bold tracking-widest text-forest uppercase">
                AUDIENCE FIT
              </span>
              <h2 className="text-3xl font-bold text-charcoal">
                Who this service is for
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.idealFor.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-xl bg-beige/40 border border-beige-dark/60 flex flex-col justify-between space-y-4"
                >
                  <div className="w-8 h-8 rounded-full bg-forest text-ivory flex items-center justify-center text-xs font-mono font-bold">
                    0{idx + 1}
                  </div>
                  <p className="text-sm text-charcoal/90 leading-relaxed font-medium">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 07 Related Services Section */}
      {relatedServices.length > 0 && (
        <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
          <Container>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-[1px] w-6 bg-sage/60" />
                  <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                    CONNECTED EXECUTION
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-charcoal tracking-tight">
                  Related Services in {service.pillar} & Beyond
                </h2>
              </div>
              <Link
                href="/services"
                className="text-xs font-bold uppercase tracking-wider text-forest hover:underline mt-2 md:mt-0"
              >
                View Full Service Architecture →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group p-6 rounded-2xl bg-ivory border border-beige-dark/70 hover:border-forest/40 hover:bg-beige/30 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-sm"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-forest/10 text-forest">
                        {rel.pillar}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-muted-grey group-hover:text-forest group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                    <h3 className="text-xl font-bold text-charcoal group-hover:text-forest transition-colors">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-muted-grey leading-relaxed line-clamp-2">
                      {rel.shortDescription}
                    </p>
                  </div>
                  <div className="pt-2 text-xs font-bold text-forest flex items-center gap-1">
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 08 Final CTA Section */}
      <CTASection />
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        defaultService={service.title}
      />
    </div>
  );
};
