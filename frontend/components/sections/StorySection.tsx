"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { XCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export const StorySection: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-ivory overflow-hidden border-t border-beige-dark/50">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Story & Problem Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase">
                THE EXECUTION GAP
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal leading-[1.12] mb-6">
              Good ideas deserve <br />
              <span className="text-forest">better execution.</span>
            </h2>

            <p className="text-base sm:text-lg text-muted-grey leading-relaxed mb-8">
              Founders are often forced to juggle multiple disconnected vendors across Strategy, Design, Development, Brand, and Growth. This fragmented model breaks down as complexity scales.
            </p>

            {/* Pain points vs Integrated solution visual mapping */}
            <div className="space-y-3 mb-8">
              <div className="p-3.5 rounded-lg bg-red-950/5 border border-red-900/10 flex items-center gap-3 text-xs sm:text-sm text-charcoal">
                <XCircle className="w-4 h-4 text-red-700 shrink-0" />
                <span>Fragmented communication & slow decision cycles</span>
              </div>
              <div className="p-3.5 rounded-lg bg-red-950/5 border border-red-900/10 flex items-center gap-3 text-xs sm:text-sm text-charcoal">
                <XCircle className="w-4 h-4 text-red-700 shrink-0" />
                <span>Inconsistent execution & unclear long-term ownership</span>
              </div>
              <div className="p-3.5 rounded-lg bg-red-950/5 border border-red-900/10 flex items-center gap-3 text-xs sm:text-sm text-charcoal">
                <XCircle className="w-4 h-4 text-red-700 shrink-0" />
                <span>Disconnected product engineering and go-to-market marketing</span>
              </div>
            </div>

            {/* The Transition */}
            <div className="p-6 rounded-xl bg-forest text-ivory space-y-2 shadow-card">
              <span className="text-xs font-mono font-bold tracking-widest text-sage-light uppercase block">
                THE ALPHAFLASK ANSWER
              </span>
              <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                One team. One direction. <br />
                <span className="text-sage-light">One accountable partner.</span>
              </h3>
              <p className="text-xs sm:text-sm text-beige-light leading-relaxed pt-1">
                We replace disjointed agencies with an integrated execution pod — bringing product, brand, and growth into a single continuous loop.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Fragmentation to Integration Diagram Graphic */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            <div className="bg-beige/40 border border-beige-dark/70 rounded-2xl p-6 sm:p-8 shadow-card flex flex-col space-y-6">
              {/* Fragmentation state */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono font-bold text-muted-grey uppercase">
                  <span>DISCONNECTED VENDORS</span>
                  <span className="text-red-700 font-semibold">HIGH FRICTION</span>
                </div>
                <div className="grid grid-cols-5 gap-2 text-center text-xs font-medium text-muted-grey">
                  <div className="p-2.5 rounded bg-ivory border border-beige-dark/60">Strategy</div>
                  <div className="p-2.5 rounded bg-ivory border border-beige-dark/60">Design</div>
                  <div className="p-2.5 rounded bg-ivory border border-beige-dark/60">Dev</div>
                  <div className="p-2.5 rounded bg-ivory border border-beige-dark/60">Brand</div>
                  <div className="p-2.5 rounded bg-ivory border border-beige-dark/60">Growth</div>
                </div>
              </div>

              {/* Transition arrow */}
              <div className="flex items-center justify-center py-2 text-forest">
                <div className="h-[1px] flex-1 bg-forest/20" />
                <span className="px-4 py-1 text-xs font-mono font-bold bg-forest text-ivory rounded-full">
                  TRANSITION TO INTEGRATION
                </span>
                <div className="h-[1px] flex-1 bg-forest/20" />
              </div>

              {/* Integration state */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono font-bold text-forest uppercase">
                  <span>ALPHAFLASK POD</span>
                  <span className="text-forest font-semibold">ONE ACCOUNTABLE TEAM</span>
                </div>
                <div className="p-5 rounded-xl bg-ivory border-2 border-forest/30 shadow-sm space-y-4">
                  <div className="grid grid-cols-3 gap-3 text-center text-xs font-bold text-charcoal">
                    <div className="p-3 rounded bg-beige/50 border border-beige-dark/60">
                      BUILD
                      <span className="block text-xs font-normal text-muted-grey">Product Studio</span>
                    </div>
                    <div className="p-3 rounded bg-beige/50 border border-beige-dark/60">
                      BRAND
                      <span className="block text-xs font-normal text-muted-grey">Creative Studio</span>
                    </div>
                    <div className="p-3 rounded bg-beige/50 border border-beige-dark/60">
                      GROW
                      <span className="block text-xs font-normal text-muted-grey">Growth Studio</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-beige-dark/40 text-xs text-charcoal">
                    <span className="flex items-center gap-1.5 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-forest" /> Single Sprint Backlog
                    </span>
                    <span className="flex items-center gap-1.5 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-forest" /> Unified Telemetry
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
