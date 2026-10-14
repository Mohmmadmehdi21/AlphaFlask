"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { INDUSTRIES_DATA } from "@/data/industries";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export const IndustriesSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(INDUSTRIES_DATA[0].id);

  const activeIndustry = INDUSTRIES_DATA.find((i) => i.id === activeId) || INDUSTRIES_DATA[0];

  return (
    <section className="py-20 md:py-32 bg-ivory border-t border-beige-dark/50 overflow-hidden">
      <Container>
        <SectionHeading
          eyebrow="CORE VERTICALS"
          title="Built around the realities"
          highlightedText="of early-stage businesses."
          description="We focus our execution expertise where speed, clarity, and product quality directly drive startup traction."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mt-12">
          {/* Left Industry Selection (Columns 1-5) */}
          <div className="lg:col-span-5 flex flex-col space-y-3">
            {INDUSTRIES_DATA.map((ind) => {
              const isSelected = ind.id === activeId;
              return (
                <div
                  key={ind.id}
                  onClick={() => setActiveId(ind.id)}
                  onMouseEnter={() => setActiveId(ind.id)}
                  className={`group cursor-pointer py-4 px-5 rounded-xl transition-all duration-300 flex items-center justify-between border ${
                    isSelected
                      ? "bg-forest text-ivory border-forest shadow-card"
                      : "bg-ivory border-beige-dark/60 text-charcoal hover:bg-beige/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`font-mono text-xs font-bold ${isSelected ? "text-sage-light" : "text-muted-grey"}`}>
                      {ind.number}
                    </span>
                    <span className="text-xl sm:text-2xl font-bold tracking-tight">
                      {ind.name}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-5 h-5 transition-transform duration-300 ${
                      isSelected
                        ? "text-sage-light translate-x-1 opacity-100"
                        : "opacity-40 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* Right Industry Detailed Telemetry (Columns 6-12) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="bg-ivory border border-beige-dark/70 rounded-2xl p-6 sm:p-8 shadow-card flex flex-col gap-6"
              >
                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-beige/40">
                  <ImageWithFallback
                    src={activeIndustry.image}
                    alt={activeIndustry.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="forest" className="bg-ivory/95 backdrop-blur-md font-mono">
                      VERTICAL {activeIndustry.number}
                    </Badge>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-charcoal mb-2">
                    {activeIndustry.name} — {activeIndustry.tagline}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-grey leading-relaxed">
                    {activeIndustry.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-beige-dark/50">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-forest block mb-2 font-mono">
                      KEY FOUNDER CHALLENGES
                    </span>
                    <ul className="space-y-1.5">
                      {activeIndustry.keyChallenges.map((c) => (
                        <li key={c} className="text-xs sm:text-sm text-charcoal flex items-start gap-2">
                          <span className="text-sage font-bold">•</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-forest block mb-2 font-mono">
                      OUR EXECUTION APPROACH
                    </span>
                    <ul className="space-y-1.5">
                      {activeIndustry.ourApproach.map((a) => (
                        <li key={a} className="text-xs sm:text-sm text-charcoal flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-forest shrink-0 mt-0.5" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-beige-dark/50">
                  <span className="text-xs font-mono text-muted-grey">
                    PRACTICAL SECTOR EXECUTION
                  </span>
                  <Button variant="outline" href={`/industries/${activeIndustry.slug}`} size="sm" showArrow>
                    Explore {activeIndustry.name} Vertical
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
};
