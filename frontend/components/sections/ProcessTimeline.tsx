"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/data/process";

export const ProcessTimeline: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-ivory border-t border-beige-dark/50 overflow-hidden">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase">
                EXECUTION FRAMEWORK
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
              From idea to traction, <br />
              <span className="text-forest">with a clear path forward.</span>
            </h2>
          </div>
          <div className="mt-4 md:mt-0 p-3 px-4 rounded-xl bg-beige/50 border border-beige-dark/60 text-xs font-mono font-semibold text-forest uppercase tracking-wider">
            Validate → Build → Launch → Grow
          </div>
        </div>

        {/* Desktop Horizontal Editorial Flow */}
        <div className="hidden lg:grid grid-cols-6 gap-6 relative mt-12 pt-8 border-t border-beige-dark">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex flex-col justify-between space-y-6 group pr-4 relative border-r border-beige-dark/40 last:border-r-0"
            >
              <div>
                <span className="text-3xl font-bold text-sage group-hover:text-forest transition-colors block mb-2 font-mono">
                  {step.number}
                </span>
                <h3 className="text-lg font-bold text-charcoal mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-muted-grey leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 border-t border-beige-dark/60 mt-auto">
                <span className="text-xs font-bold uppercase tracking-wider text-forest block mb-1 font-mono">
                  DELIVERABLE
                </span>
                <span className="text-xs font-semibold text-charcoal leading-tight block">
                  {step.deliverable}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Vertical Sequence */}
        <div className="lg:hidden flex flex-col space-y-6 mt-8">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="flex gap-4 p-5 rounded-xl bg-beige/40 border border-beige-dark/50"
            >
              <div className="text-2xl font-bold text-forest font-mono shrink-0">
                {step.number}
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-charcoal">{step.title}</h3>
                <p className="text-xs text-muted-grey leading-relaxed">
                  {step.description}
                </p>
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-forest block font-mono">
                    DELIVERABLE:
                  </span>
                  <span className="text-xs font-semibold text-charcoal">
                    {step.deliverable}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
