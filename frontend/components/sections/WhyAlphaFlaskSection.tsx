"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { BRAND } from "@/lib/constants/brand";
import { ShieldCheck, Compass, HeartHandshake, Layers, Repeat, Award } from "lucide-react";

interface Differentiator {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const DIFFERENTIATORS: Differentiator[] = [
  {
    number: "01",
    title: "One Accountable Team",
    description:
      "Strategy, product, design, engineering, branding and growth under one execution partner.",
    icon: <ShieldCheck className="w-5 h-5 text-forest" />,
  },
  {
    number: "02",
    title: "Validate Before Building",
    description:
      "Understand the problem and define the right MVP before unnecessary development.",
    icon: <Compass className="w-5 h-5 text-forest" />,
  },
  {
    number: "03",
    title: "Founder-Centric",
    description:
      "Execution designed around early-stage founder realities and constraints.",
    icon: <HeartHandshake className="w-5 h-5 text-forest" />,
  },
  {
    number: "04",
    title: "Build • Brand • Grow",
    description:
      "Product, brand and growth are treated as connected parts of the same business.",
    icon: <Layers className="w-5 h-5 text-forest" />,
  },
  {
    number: "05",
    title: "Sprint-Based Execution",
    description:
      "Work structured around milestones, execution sprints, reviews and measurable progress.",
    icon: <Repeat className="w-5 h-5 text-forest" />,
  },
  {
    number: "06",
    title: "Long-Term Partnership",
    description:
      "AlphaFlask can evolve from initial product execution into ongoing product and growth support.",
    icon: <Award className="w-5 h-5 text-forest" />,
  },
];

export const WhyAlphaFlaskSection: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-ivory border-t border-beige-dark/50">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase">
                THE ALPHAFLASK DIFFERENCE
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
              Why founders choose <br />
              <span className="text-forest">one execution partner.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-grey max-w-md mt-4 md:mt-0 leading-relaxed">
            Eliminating vendor fragmentation so founders can focus on strategy, vision, and building market traction.
          </p>
        </div>

        {/* Editorial 2-column list layout with bold typography */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 pt-4 border-t border-beige-dark/60">
          {DIFFERENTIATORS.map((diff, idx) => (
            <motion.div
              key={diff.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex items-start gap-6 p-6 rounded-xl bg-beige/30 border border-beige-dark/50 hover:bg-beige/60 transition-all duration-300"
            >
              <div className="flex flex-col items-center shrink-0 pt-0.5">
                <span className="text-xs font-mono font-bold text-forest bg-forest/10 px-2.5 py-1 rounded">
                  {diff.number}
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-xl font-bold text-charcoal">{diff.title}</h3>
                </div>
                <p className="text-sm text-muted-grey leading-relaxed">
                  {diff.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Small Founder Credibility Signal (Requirement 16) */}
        <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-forest text-ivory flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold tracking-widest text-sage-light uppercase block">
              FOUNDER CREDIBILITY SIGNAL
            </span>
            <h3 className="text-xl font-bold text-ivory">
              Led directly by hands-on product and technology founders.
            </h3>
            <p className="text-xs sm:text-sm text-beige-light">
              No middle-management layers. Direct communication with senior execution leads.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap gap-4 shrink-0">
            {BRAND.founders.map((f) => (
              <div
                key={f.name}
                className="px-5 py-3 rounded-xl bg-forest-hover border border-forest-light/60 flex flex-col text-xs"
              >
                <span className="font-bold text-ivory">{f.name}</span>
                <span className="text-sage-light">{f.role}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
