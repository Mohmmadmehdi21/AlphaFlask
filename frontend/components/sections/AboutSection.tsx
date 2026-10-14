"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BRAND } from "@/lib/constants/brand";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export const AboutSection: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-ivory border-t border-beige-dark/50 overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Brand Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-2">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                THE ALPHAFLASK APPROACH
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal tracking-tight leading-[1.1]">
              Not an agency. <br />
              <span className="text-forest">Your execution partner.</span>
            </h2>

            <p className="text-base sm:text-lg text-muted-grey leading-relaxed">
              Generic agencies assign account managers and handoff work between disconnected teams. We operate as one accountable partner team with hands-on technical and business leads working directly alongside you.
            </p>

            <div className="space-y-3 pt-2">
              {[
                "Hands-on execution leads: Mohd Mehdi (Technology) & Ashgar Abbas (Business)",
                "Transparent phased roadmaps: Validate → Build → Brand → Launch → Grow",
                "100% IP ownership & zero vendor lock-in",
                "Built specifically for India-focused early-stage founders",
              ].map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-forest shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-charcoal">{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-forest hover:underline font-mono uppercase tracking-wider"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right Editorial Photo Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative grid grid-cols-2 gap-4 sm:gap-6"
          >
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-card border border-beige-dark/60 bg-beige/30">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                alt="AlphaFlask Team Strategy Sprint"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>

            <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-card border border-beige-dark/60 bg-beige/30 mt-8">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                alt="Product Design Audit Session"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
