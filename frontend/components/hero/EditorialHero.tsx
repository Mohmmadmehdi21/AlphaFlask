"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Package } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { BRAND } from "@/lib/constants/brand";
import { ContactModal } from "@/components/ui/ContactModal";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export const EditorialHero: React.FC = () => {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <section className="relative pt-[120px] pb-16 md:pb-24 lg:pb-32 bg-ivory overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Story Content (Columns 1-6) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center z-10"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-forest font-mono">
                Startup Execution Partner
              </span>
              <span className="h-[1px] w-12 bg-sage/40" />
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-charcoal leading-[1.06] tracking-tight mb-6">
              Build <br className="hidden sm:inline" />
              What <span className="text-forest">Matters.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg md:text-xl text-muted-grey leading-relaxed max-w-xl mb-8 font-normal">
              {BRAND.subheadline}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Button
                variant="primary"
                size="lg"
                href="/book-a-call"
                showArrow
              >
                Book a Discovery Call
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="/packages"
                showArrow
              >
                Explore Packages
              </Button>
            </div>

            {/* Hero Capability-Based Proof Strip */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-beige-dark/60 max-w-lg">
              {BRAND.capabilitiesProof.map((item) => (
                <div key={item.label} className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-bold text-charcoal tracking-tight font-mono">
                    {item.value}
                  </span>
                  <span className="text-xs sm:text-sm text-muted-grey font-medium mt-0.5">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Art-Directed Photography (Columns 7-12) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-card border border-beige-dark/60 bg-beige/30 aspect-[4/3] lg:aspect-[1.1/1]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85"
                alt="AlphaFlask Product Execution Team Strategy Session"
                fill
                priority
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 via-transparent to-transparent pointer-events-none" />

              {/* Minimal Editorial Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-ivory/95 backdrop-blur-md border border-beige-dark/50 flex items-center justify-between text-xs sm:text-sm shadow-sm">
                <span className="font-semibold text-charcoal">
                  Strategy • Product • Technology • Brand • Growth
                </span>
                <span className="text-forest font-bold font-mono">01 TEAM</span>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Interactive Contact Modal */}
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </section>
  );
};
