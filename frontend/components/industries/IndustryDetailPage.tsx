"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Github,
  Layers,
  Palette,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { CTASection } from "@/components/sections/CTASection";
import { ContactModal } from "@/components/ui/ContactModal";
import { Industry, getNextIndustry } from "@/data/industries";
import { getServiceBySlug } from "@/data/services";
import { getCaseStudyBySlug } from "@/data/caseStudies";

interface IndustryDetailPageProps {
  industry: Industry;
}

export const IndustryDetailPage: React.FC<IndustryDetailPageProps> = ({ industry }) => {
  const [contactOpen, setContactOpen] = useState(false);
  const nextIndustry = getNextIndustry(industry.slug);

  // Map relevant services
  const relevantServices = industry.relevantServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s) => s !== undefined);

  // Map selected work case studies
  const selectedWork = industry.selectedWorkSlugs
    .map((slug) => getCaseStudyBySlug(slug))
    .filter((cs) => cs !== undefined);

  return (
    <div className="pt-28 bg-ivory min-h-screen flex flex-col">
      {/* 01 Industry Hero Section */}
      <section className="pt-4 pb-16 md:pb-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Industries", href: "/industries" },
                { label: industry.name },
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
                  {industry.eyebrow}
                </span>
                <span className="text-xs font-mono font-bold text-forest">
                  VERTICAL {industry.number}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal tracking-tight leading-[1.08]">
                {industry.headline}
              </h1>

              <p className="text-lg sm:text-xl text-muted-grey leading-relaxed font-normal">
                {industry.description}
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
                  showArrow
                >
                  Explore Services
                </Button>
              </div>
            </motion.div>

            {/* Right Media Visual (Columns 8-12) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-beige-dark/70 shadow-card bg-beige/30">
                <ImageWithFallback
                  src={industry.image}
                  alt={industry.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-ivory/95 backdrop-blur-md border border-beige-dark/50 text-xs shadow-sm">
                  <span className="font-bold text-forest uppercase font-mono block mb-1">
                    EXECUTION POSITIONING
                  </span>
                  <p className="text-charcoal font-medium leading-relaxed">
                    &ldquo;{industry.tagline}&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 02 Industry Problem Section */}
      <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-2">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                THE BUSINESS-MODEL EXECUTION PROBLEM
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal leading-snug">
              What makes building in {industry.name} difficult?
            </h2>

            <div className="p-6 sm:p-8 rounded-2xl bg-beige/40 border border-beige-dark/70 shadow-sm space-y-4">
              <p className="text-base sm:text-lg text-charcoal/90 leading-relaxed">
                {industry.problem}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 03 Typical Challenges Section */}
      <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  COMMON SECTOR CHALLENGES
                </span>
              </div>
              <h2 className="text-3xl font-bold text-charcoal tracking-tight">
                Typical Execution Obstacles
              </h2>
            </div>
            <span className="text-xs font-mono text-muted-grey mt-2 md:mt-0">
              CHALLENGE → WHY IT MATTERS → SOLUTION NEEDED
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industry.challenges.map((chal) => (
              <div
                key={chal.number}
                className="p-6 rounded-2xl bg-ivory border border-beige-dark/70 shadow-sm hover:border-forest/40 transition-colors space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-forest bg-forest/10 px-2.5 py-0.5 rounded">
                      {chal.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-charcoal">{chal.title}</h3>
                </div>

                <div className="space-y-3 pt-3 border-t border-beige-dark/50 text-xs">
                  <div>
                    <span className="font-mono font-bold text-forest block uppercase mb-0.5">
                      WHY IT MATTERS:
                    </span>
                    <p className="text-muted-grey leading-relaxed">{chal.whyItMatters}</p>
                  </div>
                  <div>
                    <span className="font-mono font-bold text-charcoal block uppercase mb-0.5">
                      WHAT EXECUTION SOLVES:
                    </span>
                    <p className="text-charcoal/90 font-medium leading-relaxed">{chal.solutionNeeded}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 04 AlphaFlask Capabilities for Industry */}
      <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                INTEGRATED SOLUTIONS
              </span>
            </div>
            <h2 className="text-3xl font-bold text-charcoal tracking-tight">
              How AlphaFlask Solves {industry.name} Problems
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industry.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-beige/30 border border-beige-dark/60 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-forest text-ivory">
                      {cap.pillar}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-charcoal">{cap.title}</h3>
                  <p className="text-xs text-muted-grey leading-relaxed">{cap.description}</p>
                </div>

                {cap.serviceSlug && (
                  <div className="pt-2 border-t border-beige-dark/50">
                    <Link
                      href={`/services/${cap.serviceSlug}`}
                      className="text-xs font-bold text-forest hover:underline inline-flex items-center gap-1"
                    >
                      <span>View Related Service</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 05 Relevant Services Integration */}
      <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  SERVICE ARCHITECTURE
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal tracking-tight">
                Relevant AlphaFlask Services for {industry.name}
              </h2>
            </div>
            <Link
              href="/services"
              className="text-xs font-bold uppercase tracking-wider text-forest hover:underline mt-2 md:mt-0"
            >
              View Full Services Directory →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relevantServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group p-6 rounded-2xl bg-ivory border border-beige-dark/70 hover:border-forest/40 hover:bg-beige/30 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-sm"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-forest/10 text-forest">
                      {s.pillar}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-muted-grey group-hover:text-forest group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <h3 className="text-xl font-bold text-charcoal group-hover:text-forest transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-xs text-muted-grey leading-relaxed line-clamp-2">
                    {s.shortDescription}
                  </p>
                </div>

                <div className="pt-2 text-xs font-bold text-forest flex items-center justify-between border-t border-beige-dark/50">
                  <span>Explore Service</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 06 Selected Work Integration */}
      <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  VERIFIED PORTFOLIO
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal tracking-tight">
                Selected Work & Concepts
              </h2>
            </div>
            <Link
              href="/work"
              className="text-xs font-bold uppercase tracking-wider text-forest hover:underline mt-2 md:mt-0"
            >
              View Full Work Portfolio →
            </Link>
          </div>

          {selectedWork.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {selectedWork.map((study) => (
                <div
                  key={study.id}
                  className="group rounded-2xl bg-ivory border border-beige-dark/70 overflow-hidden shadow-sm hover:shadow-card transition-all duration-300 flex flex-col justify-between"
                >
                  <Link href={`/work/${study.slug}`} className="flex flex-col flex-1">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-beige/40">
                      <ImageWithFallback
                        src={study.heroImage}
                        alt={study.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge variant="forest" className="bg-ivory/95 backdrop-blur-md font-mono">
                          {study.type}
                        </Badge>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-xs font-mono text-muted-grey mb-1">
                          <span>{study.industry}</span>
                        </div>
                        <h3 className="text-xl font-bold text-charcoal group-hover:text-forest transition-colors">
                          {study.project}
                        </h3>
                        <p className="text-xs text-muted-grey leading-relaxed mt-1 line-clamp-2">
                          {study.summary}
                        </p>
                      </div>

                      <div className="pt-2 text-xs font-bold text-forest flex items-center justify-between border-t border-beige-dark/50">
                        <span className="flex items-center gap-1 text-[11px] font-mono text-muted-grey font-normal">
                          <Github className="w-3.5 h-3.5 text-forest" /> Verified Project
                        </span>
                        <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          Read Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-beige/30 border border-beige-dark/60 text-center space-y-3">
              <span className="text-xs font-mono font-bold text-forest uppercase block">
                EXPANDING PRACTICE
              </span>
              <h3 className="text-xl font-bold text-charcoal">
                Active builds underway in {industry.name}
              </h3>
              <p className="text-xs sm:text-sm text-muted-grey max-w-md mx-auto leading-relaxed">
                Selected case studies for this vertical will expand as we complete current project milestones with founders in this space.
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* 07 Next Industry Navigation */}
      {nextIndustry && (
        <section className="py-16 md:py-20 bg-ivory border-b border-beige-dark/50">
          <Container>
            <div className="p-8 sm:p-10 rounded-2xl bg-beige/40 border border-beige-dark/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase text-forest tracking-widest">
                  NEXT INDUSTRY VERTICAL
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-charcoal">
                  {nextIndustry.name}
                </h3>
                <p className="text-xs sm:text-sm text-muted-grey">
                  &ldquo;{nextIndustry.tagline}&rdquo;
                </p>
              </div>

              <Link
                href={`/industries/${nextIndustry.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-forest text-ivory font-semibold text-sm hover:bg-forest-hover transition-colors shadow-sm shrink-0"
              >
                <span>Explore {nextIndustry.name}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </Container>
        </section>
      )}

      {/* 08 Final CTA Section */}
      <CTASection />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
};
