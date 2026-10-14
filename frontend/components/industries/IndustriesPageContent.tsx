"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { getIndustries } from "@/data/industries";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";
import { ContactModal } from "@/components/ui/ContactModal";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export function IndustriesPageContent() {
  const [contactOpen, setContactOpen] = useState(false);
  const industries = getIndustries();

  return (
    <div className="pt-28 bg-ivory min-h-screen">
      {/* Industries Parent Hero */}
      <section className="pt-6 pb-16 md:pb-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="mb-6">
            <Breadcrumbs items={[{ label: "Industries" }]} />
          </div>

          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono font-bold tracking-widest text-forest uppercase">
                INDUSTRIES & DOMAINS
              </span>
              <span className="h-[1px] w-12 bg-sage/40" />
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold text-charcoal tracking-tight leading-[1.06] mb-6">
              Built Around the Business <br />
              <span className="text-forest">You&apos;re Building.</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-grey leading-relaxed max-w-2xl mb-8 font-normal">
              Different business models create different execution challenges. AlphaFlask brings product, design, technology, brand and growth together around the realities of your business.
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

      {/* Editorial Industry Categories Showcase */}
      <section className="py-20 md:py-32 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                CORE VERTICAL PRACTICES
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
              Business-Model Specialization
            </h2>
            <p className="text-base text-muted-grey max-w-2xl mt-2 leading-relaxed">
              We focus our execution capabilities on four distinct business model categories where speed, user clarity, and technical performance directly impact founder traction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {industries.map((ind, idx) => (
              <motion.div
                key={ind.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex flex-col justify-between rounded-2xl bg-ivory border border-beige-dark/70 overflow-hidden shadow-sm hover:shadow-card transition-all duration-300"
              >
                <Link href={`/industries/${ind.slug}`} className="flex flex-col flex-1">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-beige/40">
                    <ImageWithFallback
                      src={ind.image}
                      alt={ind.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="forest" className="bg-ivory/95 backdrop-blur-md font-mono">
                        VERTICAL {ind.number}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 space-y-6">
                    <div className="space-y-3">
                      <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block">
                        {ind.eyebrow}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold text-charcoal group-hover:text-forest transition-colors">
                        {ind.name}
                      </h3>
                      <p className="text-base font-semibold text-charcoal/90 leading-snug">
                        &ldquo;{ind.tagline}&rdquo;
                      </p>
                      <p className="text-xs sm:text-sm text-muted-grey leading-relaxed">
                        {ind.description}
                      </p>
                    </div>

                    <div className="space-y-2 pt-4 border-t border-beige-dark/50 text-xs">
                      <span className="font-bold text-forest uppercase font-mono block">
                        CORE CHALLENGE SOLVED
                      </span>
                      <p className="text-charcoal/90 font-medium line-clamp-2">
                        {ind.keyChallenges[0]}
                      </p>
                    </div>

                    <div className="pt-2 text-xs font-bold text-forest flex items-center justify-between border-t border-beige-dark/50">
                      <span>Explore {ind.name} Vertical</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
