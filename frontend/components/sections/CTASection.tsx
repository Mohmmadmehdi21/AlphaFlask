"use client";

import React, { useState, useId } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ContactModal } from "@/components/ui/ContactModal";

export const CTASection: React.FC = () => {
  const [contactOpen, setContactOpen] = useState(false);
  const patternId = useId();

  return (
    <section className="py-12 md:py-16 bg-forest text-ivory relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id={patternId} width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#FFFFFF" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-sage-light" />
            <span className="text-xs font-semibold tracking-widest text-sage-light uppercase font-mono">
              LET&apos;S TALK EXECUTION
            </span>
            <span className="h-[1px] w-8 bg-sage-light" />
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ivory leading-[1.08]">
            Have an idea <br />
            <span className="text-sage-light">worth building?</span>
          </h2>

          <p className="text-lg sm:text-xl text-beige-light max-w-2xl font-light leading-relaxed">
            Let&apos;s turn your vision into a validated product. One accountable partner team for strategy, design, technology, brand, and growth.
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Button
              variant="secondary"
              size="lg"
              href="/book-a-call"
              showArrow
              className="bg-ivory text-forest hover:bg-beige shadow-sm font-semibold"
            >
              Book a Discovery Call
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => setContactOpen(true)}
              showArrow
              className="border-ivory/30 text-ivory hover:border-ivory hover:text-ivory"
            >
              Start a Conversation
            </Button>
          </div>

          <div className="pt-8 text-xs text-sage-light font-mono tracking-wider">
            RESPONSES WITHIN 24 HOURS • DIRECT FOUNDER COMMUNICATION
          </div>
        </motion.div>
      </Container>

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </section>
  );
};
