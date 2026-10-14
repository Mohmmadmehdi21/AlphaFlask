"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import { BRAND } from "@/lib/constants/brand";
import { Layers, ShieldCheck, Cpu, Users2, Zap } from "lucide-react";

export const TrustSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-ivory border-y border-beige-dark/60">
      <Container>
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase">
                TARGET FOUNDER AUDIENCE
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
              Built for ambitious founders.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-grey max-w-md mt-4 md:mt-0 leading-relaxed">
            We partner with early-stage builders who require senior execution without the overhead or fragmentation of traditional agencies.
          </p>
        </div>

        {/* 4 Stage Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BRAND.targetFounders.map((item, idx) => (
            <div
              key={item.stage}
              className="p-6 rounded-xl bg-beige/40 border border-beige-dark/60 flex flex-col justify-between hover:bg-beige/70 transition-all duration-300 shadow-sm"
            >
              <div>
                <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block mb-3">
                  0{idx + 1} • {item.stage.split(" ")[0]}
                </span>
                <h3 className="text-lg font-bold text-charcoal mb-2">
                  {item.stage}
                </h3>
                <p className="text-xs sm:text-sm text-muted-grey leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust pillars strip */}
        <div className="mt-12 pt-8 border-t border-beige-dark/50 grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs sm:text-sm font-medium text-charcoal">
          <div className="flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-forest shrink-0" />
            <span>Integrated Pod Architecture</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-forest shrink-0" />
            <span>Single Point of Accountability</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Cpu className="w-4 h-4 text-forest shrink-0" />
            <span>Modern Production Stack</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Users2 className="w-4 h-4 text-forest shrink-0" />
            <span>Founder-to-Founder Communication</span>
          </div>
        </div>
      </Container>
    </section>
  );
};
