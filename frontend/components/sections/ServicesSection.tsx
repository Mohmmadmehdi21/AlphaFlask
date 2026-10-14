"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Target } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES_DATA } from "@/data/services";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export const ServicesSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(SERVICES_DATA[0].id);

  const activeService = SERVICES_DATA.find((s) => s.id === activeId) || SERVICES_DATA[0];

  return (
    <section className="py-20 md:py-32 bg-ivory border-t border-beige-dark/50">
      <Container>
        <SectionHeading
          eyebrow="CAPABILITIES"
          title="Everything required"
          highlightedText="to move from idea to traction."
          description="Five core execution disciplines delivered by one accountable team — with transparent capabilities and business outcomes."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mt-8">
          {/* Left Service List Navigation (Columns 1-6) */}
          <div className="lg:col-span-6 flex flex-col space-y-3">
            {SERVICES_DATA.map((service) => {
              const isSelected = service.id === activeId;
              return (
                <div
                  key={service.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => setActiveId(service.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(service.id);
                    }
                  }}
                  onMouseEnter={() => setActiveId(service.id)}
                  className={`group cursor-pointer p-6 rounded-xl transition-all duration-300 border focus:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                    isSelected
                      ? "bg-white border-l-4 border-l-forest border-beige-dark/80 shadow-card ring-1 ring-forest/15"
                      : "bg-transparent border-l-4 border-l-transparent border-transparent hover:bg-beige/30 hover:border-beige-dark/40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span
                        className={`text-sm font-semibold font-mono tracking-wider transition-colors ${
                          isSelected ? "text-forest font-bold" : "text-muted-grey"
                        }`}
                      >
                        {service.number}
                      </span>
                      <h3
                        className={`text-xl sm:text-2xl font-bold tracking-tight transition-colors ${
                          isSelected ? "text-forest" : "text-charcoal group-hover:text-forest"
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>
                    <ArrowUpRight
                      className={`w-5 h-5 transition-transform duration-300 ${
                        isSelected
                          ? "text-forest translate-x-1 -translate-y-1 opacity-100"
                          : "text-muted-grey opacity-40 group-hover:opacity-100"
                      }`}
                    />
                  </div>

                  <p className="text-sm text-muted-grey leading-relaxed mt-2 pl-9">
                    {service.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4 pl-9">
                    {service.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant={isSelected ? "forest" : "outline"}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Detailed Capability Breakdown (Columns 7-12) */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="bg-ivory border border-beige-dark/80 rounded-2xl p-6 sm:p-8 shadow-card flex flex-col space-y-6"
              >
                {/* Visual Image */}
                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-beige/40">
                  <ImageWithFallback
                    src={activeService.image}
                    alt={activeService.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="forest" className="bg-ivory/95 backdrop-blur-md font-mono">
                      SERVICE {activeService.number}
                    </Badge>
                  </div>
                </div>

                <div>
                  <h4 className="text-2xl font-bold text-charcoal mb-2">
                    {activeService.title}
                  </h4>
                  <p className="text-sm sm:text-base text-muted-grey leading-relaxed">
                    {activeService.description}
                  </p>
                </div>

                {/* Capabilities Grid */}
                <div className="pt-4 border-t border-beige-dark/50">
                  <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-3 font-mono">
                    SPECIFIC CAPABILITIES
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm text-charcoal">
                    {activeService.capabilities.map((cap) => (
                      <div key={cap} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-forest shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Business Outcome */}
                <div className="p-4 rounded-xl bg-beige/50 border border-beige-dark/60 flex items-start gap-3 text-xs sm:text-sm">
                  <Target className="w-5 h-5 text-forest shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-charcoal block uppercase text-xs font-mono tracking-wider mb-0.5">
                      BUSINESS OUTCOME
                    </span>
                    <span className="text-charcoal font-medium leading-relaxed">
                      {activeService.outcome}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    variant="outline"
                    href={`/services/${activeService.slug}`}
                    size="sm"
                    showArrow
                    className="w-full sm:w-auto"
                  >
                    Explore {activeService.title}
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
