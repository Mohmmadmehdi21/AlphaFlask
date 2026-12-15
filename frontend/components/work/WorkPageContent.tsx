"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getCaseStudies } from "@/data/caseStudies";
import { Badge } from "@/components/ui/Badge";
import { CTASection } from "@/components/sections/CTASection";

export function WorkPageContent() {
  const caseStudies = getCaseStudies();
  const featured = caseStudies[0];
  const supporting = caseStudies.slice(1);

  return (
    <div className="pt-28 bg-ivory min-h-screen">
      {/* Work Index Hero */}
      <section className="pt-6 pb-8 md:pb-12 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="mb-6">
            <Breadcrumbs items={[{ label: "Work" }]} />
          </div>

          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono font-bold tracking-widest text-forest uppercase">
                SELECTED WORK
              </span>
              <span className="h-[1px] w-12 bg-sage/40" />
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold text-charcoal tracking-tight leading-[1.06] mb-6">
              Ideas <span className="text-forest">made real.</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-grey leading-relaxed max-w-2xl font-normal">
              A selection of products, experiments and digital experiences built through strategy, design, technology and iteration.
            </p>
          </div>
        </Container>
      </section>

      {/* Curated Editorial Project Showcase */}
      <section className="pt-8 md:pt-12 pb-12 md:pb-16 bg-ivory border-b border-beige-dark/50">
        <Container>
          {/* Featured Large Editorial Project */}
          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12 rounded-2xl bg-ivory border border-beige-dark/80 overflow-hidden shadow-card hover:shadow-2xl transition-all duration-300 group"
            >
              <Link href={`/work/${featured.slug}`} className="block">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-8 sm:p-10 lg:p-12 items-center">
                  <div className="lg:col-span-6 space-y-6">
                    <div className="flex items-center gap-3">
                      <Badge variant="forest" className="bg-forest text-ivory font-mono">
                        {featured.type}
                      </Badge>
                      <span className="text-xs font-mono text-muted-grey">
                        {featured.industry}
                      </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight group-hover:text-forest transition-colors">
                      {featured.project}
                    </h2>

                    <p className="text-base sm:text-lg text-muted-grey leading-relaxed">
                      {featured.title}
                    </p>

                    <p className="text-sm text-charcoal/80 leading-relaxed">
                      {featured.summary}
                    </p>

                    <div className="p-4 rounded-xl bg-beige/40 border border-beige-dark/60 text-xs text-charcoal space-y-1">
                      <span className="font-bold text-forest uppercase font-mono block">
                        CURRENT STATUS / OUTCOME
                      </span>
                      <p className="font-medium text-charcoal/90">{featured.outcome}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {featured.technology.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono px-2.5 py-1 rounded bg-beige/50 border border-beige-dark/60 text-charcoal font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="inline-flex items-center gap-2 text-sm font-bold text-forest pt-2">
                      <span>View Full Case Study</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>

                  {/* Featured Hero Visual */}
                  <div className="lg:col-span-6 relative aspect-[16/10] rounded-xl overflow-hidden bg-beige/40 border border-beige-dark/60">
                    <ImageWithFallback
                      src={featured.heroImage}
                      alt={featured.title}
                      fallbackLabel={featured.project}
                      fill
                      priority
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Supporting Editorial Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {supporting.map((study, idx) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex flex-col justify-between rounded-2xl bg-ivory border border-beige-dark/70 overflow-hidden shadow-sm hover:shadow-card transition-all duration-300"
              >
                <Link href={`/work/${study.slug}`} className="flex flex-col flex-1">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-beige/40">
                    <ImageWithFallback
                      src={study.heroImage}
                      alt={study.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="forest" className="bg-ivory/95 backdrop-blur-md font-mono">
                        {study.type}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 space-y-6">
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono text-muted-grey mb-2">
                        <span>{study.industry}</span>
                        <span>{study.year}</span>
                      </div>

                      <h3 className="text-2xl font-bold text-charcoal group-hover:text-forest transition-colors">
                        {study.project}
                      </h3>

                      <p className="text-sm text-muted-grey leading-relaxed mt-2 line-clamp-2">
                        {study.summary}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-beige-dark/50 text-xs">
                      <span className="font-bold text-forest uppercase font-mono block">
                        STATUS / OUTCOME
                      </span>
                      <p className="text-charcoal/90 font-medium line-clamp-2">{study.outcome}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {study.technology.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-beige/50 border border-beige-dark/60 text-charcoal/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-beige-dark/50 text-xs font-bold text-forest">
                      <span className="flex items-center gap-1 text-[11px] font-mono text-muted-grey font-normal">
                        <Github className="w-3.5 h-3.5 text-forest" /> Verified Project
                      </span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        View Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </div>
  );
}
