"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Code2, Palette, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

interface StudioArea {
  id: "build" | "brand" | "grow";
  number: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  image: string;
  icon: React.ReactNode;
  bullets: string[];
}

const STUDIOS: StudioArea[] = [
  {
    id: "build",
    number: "01",
    tag: "BUILD",
    title: "Product Studio",
    subtitle: "Validation, UX & Engineering",
    description:
      "We turn validated ideas into functional, scalable digital products — from MVP strategy and UX to engineering, deployment and iteration.",
    ctaText: "Explore Product Services",
    ctaHref: "/services#build",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    icon: <Code2 className="w-5 h-5 text-forest" />,
    bullets: ["MVP Architecture", "UX/UI Design Systems", "Fullstack Engineering", "API & Database Systems"],
  },
  {
    id: "brand",
    number: "02",
    tag: "BRAND",
    title: "Brand & Creative Studio",
    subtitle: "Positioning, Identity & Websites",
    description:
      "We build credible brands and digital experiences that communicate clearly, create trust and make early-stage companies ready for the market.",
    ctaText: "Explore Brand Services",
    ctaHref: "/services#brand",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    icon: <Palette className="w-5 h-5 text-forest" />,
    bullets: ["Brand Positioning & Messaging", "Visual Identity Systems", "Marketing Websites", "Pitch Decks & Collateral"],
  },
  {
    id: "grow",
    number: "03",
    tag: "GROW",
    title: "Growth & Marketing Studio",
    subtitle: "Traction, Analytics & CRO",
    description:
      "We help startups move from launch to traction through acquisition, activation, retention, experimentation and conversion optimization.",
    ctaText: "Explore Growth Services",
    ctaHref: "/services#grow",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    icon: <TrendingUp className="w-5 h-5 text-forest" />,
    bullets: ["Growth Telemetry & Funnels", "SEO & Content Architecture", "Paid Acquisition & Ads", "Conversion Rate Optimization"],
  },
];

export const BuildBrandGrowSection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string>("build");

  const activeStudio = STUDIOS.find((s) => s.id === hoveredId) || STUDIOS[0];

  return (
    <section className="py-20 md:py-32 bg-ivory border-t border-beige-dark/50">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase">
                CORE OPERATING MODEL
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
              Build • Brand • Grow
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-grey max-w-md mt-4 md:mt-0 leading-relaxed">
            Three interconnected execution disciplines working in sync under one accountable partner.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: 3 Major Editorial Areas (Columns 1-7) */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            {STUDIOS.map((studio) => {
              const isActive = studio.id === hoveredId;
              return (
                <div
                  key={studio.id}
                  onMouseEnter={() => setHoveredId(studio.id)}
                  onClick={() => setHoveredId(studio.id)}
                  className={`group cursor-pointer p-6 sm:p-8 rounded-2xl border transition-all duration-400 relative overflow-hidden ${
                    isActive
                      ? "bg-beige/60 border-forest/30 shadow-card"
                      : "bg-ivory border-beige-dark/60 hover:border-beige-dark/90 hover:bg-beige/20"
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-forest text-ivory">
                        {studio.tag}
                      </span>
                      <span className="text-xs font-mono text-muted-grey">
                        STUDIO {studio.number}
                      </span>
                    </div>

                    <ArrowUpRight
                      className={`w-5 h-5 transition-transform duration-300 ${
                        isActive
                          ? "text-forest translate-x-1 -translate-y-1"
                          : "text-muted-grey opacity-40 group-hover:opacity-100"
                      }`}
                    />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-charcoal mb-2 group-hover:text-forest transition-colors">
                    {studio.title}
                  </h3>

                  <p className="text-sm sm:text-base text-muted-grey leading-relaxed mb-6">
                    {studio.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {studio.bullets.map((b) => (
                      <span
                        key={b}
                        className="text-xs font-medium px-3 py-1 rounded-full bg-ivory border border-beige-dark/60 text-charcoal"
                      >
                        {b}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      href={studio.ctaHref}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-forest/10 hover:bg-forest text-forest hover:text-ivory text-xs font-bold uppercase tracking-wider transition-all duration-200 border border-forest/20 shadow-xs active:scale-[0.99]"
                    >
                      <span>{studio.ctaText}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Visual Preview Panel (Columns 8-12) */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="sticky top-28 h-[540px] rounded-2xl overflow-hidden border border-beige-dark/70 shadow-card bg-beige/30">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStudio.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4 }}
                  className="relative w-full h-full"
                >
                  <ImageWithFallback
                    src={activeStudio.image}
                    alt={activeStudio.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 p-6 rounded-xl bg-ivory/95 backdrop-blur-md border border-beige-dark/50 space-y-2">
                    <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase font-mono">
                      {activeStudio.icon}
                      <span>{activeStudio.tag} STUDIO</span>
                    </div>
                    <p className="text-xl font-bold text-charcoal">
                      {activeStudio.title}
                    </p>
                    <p className="text-xs text-muted-grey leading-relaxed">
                      {activeStudio.subtitle}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
