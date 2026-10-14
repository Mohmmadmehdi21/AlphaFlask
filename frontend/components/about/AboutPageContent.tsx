"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Compass,
  Code2,
  Palette,
  TrendingUp,
  Target,
  Users,
  Zap,
  CheckCircle2,
  Github,
  Mail,
  FileCode2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { ContactModal } from "@/components/ui/ContactModal";
import { BRAND } from "@/lib/constants/brand";
import { PROCESS_STEPS } from "@/data/process";

export const AboutPageContent: React.FC = () => {
  const [contactOpen, setContactOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="pt-28 pb-16 bg-ivory min-h-screen">
      <Container>
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
          ]}
        />

        {/* ---------------------------------------------------- */}
        {/* 01 — WHO WE ARE (Hero Section)                       */}
        {/* ---------------------------------------------------- */}
        <section className="py-12 md:py-20 border-b border-beige-dark/50">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-4xl"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-2 mb-4">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                01 / ABOUT ALPHAFLASK
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal tracking-tight leading-[1.1] mb-6"
            >
              One Team for the Work Between the{" "}
              <span className="text-forest">Idea and the Outcome.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-muted-grey leading-relaxed mb-8 max-w-3xl"
            >
              AlphaFlask is a Startup Execution Partner. We bring strategy, product design, fullstack engineering, brand positioning, and growth telemetry into one accountable execution pod — helping ambitious founders move from idea to market traction without agency friction.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 mb-12">
              <Button variant="primary" onClick={() => setContactOpen(true)} showArrow>
                Start a Conversation
              </Button>
              <Button variant="secondary" href="/work" showArrow>
                See Our Work
              </Button>
            </motion.div>

            {/* Proof Badges */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-beige-dark/60"
            >
              {BRAND.capabilitiesProof.map((proof) => (
                <div key={proof.label} className="p-4 rounded-xl bg-beige/40 border border-beige-dark/50">
                  <span className="text-2xl font-bold text-forest font-mono block">
                    {proof.value}
                  </span>
                  <span className="text-xs font-semibold text-charcoal/80 uppercase tracking-wider block mt-1">
                    {proof.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* 02 — WHY ALPHAFLASK EXISTS                           */}
        {/* ---------------------------------------------------- */}
        <section className="py-16 md:py-24 border-b border-beige-dark/50">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  02 / REASON FOR EXISTING
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
                Why AlphaFlask <span className="text-forest">Exists.</span>
              </h2>
            </div>
            <p className="text-sm text-muted-grey max-w-md mt-3 md:mt-0 leading-relaxed">
              Solving the fragmented execution problem in the early-stage startup ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 p-8 rounded-2xl bg-beige/30 border border-beige-dark/60 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-forest uppercase px-2.5 py-1 rounded bg-forest/10 inline-block">
                  THE FRAGMENTED TRAP
                </span>
                <h3 className="text-2xl font-bold text-charcoal">
                  Disconnected Specialists & Vendor Chaos
                </h3>
                <p className="text-sm sm:text-base text-muted-grey leading-relaxed">
                  Early-stage founders rarely struggle because they lack individual talent. They struggle because strategy, design, code, branding, and growth are split across disconnected freelancers, dev shops, and marketing contractors.
                </p>
                <p className="text-sm sm:text-base text-muted-grey leading-relaxed">
                  The result? Handoff delays, finger-pointing when priorities shift, diluted focus, and decisions slowing down right when speed is critical.
                </p>
              </div>
              <div className="pt-4 border-t border-beige-dark/50 text-xs font-semibold text-charcoal/80 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span>High coordination overhead &amp; slow decision velocity</span>
              </div>
            </div>

            <div className="lg:col-span-6 p-8 rounded-2xl bg-forest text-ivory flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-sage-light uppercase px-2.5 py-1 rounded bg-forest-hover border border-forest-light/40 inline-block">
                  THE ALPHAFLASK ALTERNATIVE
                </span>
                <h3 className="text-2xl font-bold text-ivory">
                  One Accountable Execution Partner
                </h3>
                <p className="text-sm sm:text-base text-beige-light/90 leading-relaxed">
                  AlphaFlask brings strategy, product architecture, visual design, engineering, and growth experiments into a single accountable pod.
                </p>
                <p className="text-sm sm:text-base text-beige-light/90 leading-relaxed">
                  Our engineers sit in strategy calls, our design systems are built directly into code tokens, and every product decision is aligned with business metrics and founder objectives.
                </p>
              </div>
              <div className="pt-4 border-t border-forest-light/40 text-xs font-semibold text-sage-light flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Single pod ownership &amp; rapid milestone momentum</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* 03 — MISSION                                         */}
        {/* ---------------------------------------------------- */}
        <section className="py-16 md:py-24 border-b border-beige-dark/50">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-[1px] w-6 bg-sage/60" />
            <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
              03 / MISSION STATEMENT
            </span>
          </div>

          <div className="p-8 sm:p-12 md:p-16 rounded-3xl bg-beige/40 border border-beige-dark/70 shadow-sm relative overflow-hidden">
            <div className="max-w-4xl space-y-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-charcoal leading-snug">
                &ldquo;Help ambitious founders turn promising ideas into businesses people can <span className="text-forest">understand, use, and grow.</span>&rdquo;
              </h2>
              <p className="text-base sm:text-lg text-muted-grey leading-relaxed max-w-2xl">
                We measure our success not by static wireframes handed over or hours billed, but by whether the product creates genuine user value, the brand earns immediate market credibility, and the company achieves sustainable growth.
              </p>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* 04 — OPERATING PHILOSOPHY                            */}
        {/* ---------------------------------------------------- */}
        <section className="py-16 md:py-24 border-b border-beige-dark/50">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  04 / OPERATING PHILOSOPHY
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
                How We Think About <span className="text-forest">Execution.</span>
              </h2>
            </div>
            <p className="text-sm text-muted-grey max-w-md mt-3 md:mt-0 leading-relaxed">
              Six core principles that guide our technical, design, and strategic decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                title: "Validate Before Building",
                desc: "Do not solve an unvalidated problem with more code. Test assumptions early to define a clear MVP before committing engineering bandwidth.",
              },
              {
                num: "02",
                title: "Clarity Before Complexity",
                desc: "Make product positioning, user value, and priorities understandable before introducing extra layers of feature complexity.",
              },
              {
                num: "03",
                title: "Product and Brand Should Agree",
                desc: "The experience people use and the story they hear must reinforce each other. Trust is established when product utility matches brand promise.",
              },
              {
                num: "04",
                title: "Execution Needs Ownership",
                desc: "Important work requires single-pod accountability rather than endless handoffs across disconnected agency contractors.",
              },
              {
                num: "05",
                title: "Build for the Next Stage",
                desc: "MVP does not mean disposable code. Architecture and UI systems should leave room for continuous learning and rapid stage progression.",
              },
              {
                num: "06",
                title: "Growth Is Part of the Product",
                desc: "Acquisition, activation, conversion, and retention telemetry should guide product decisions from day one.",
              },
            ].map((p) => (
              <div
                key={p.num}
                className="p-6 rounded-2xl bg-ivory border border-beige-dark/60 hover:border-forest/30 transition-all duration-300 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <span className="text-xs font-mono font-bold text-forest bg-forest/10 px-2.5 py-1 rounded inline-block">
                    {p.num}
                  </span>
                  <h3 className="text-xl font-bold text-charcoal">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-grey leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* 05 — BUILD • BRAND • GROW                            */}
        {/* ---------------------------------------------------- */}
        <section className="py-16 md:py-24 border-b border-beige-dark/50">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  05 / BUSINESS ARCHITECTURE
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
                BUILD • BRAND • GROW
              </h2>
            </div>
            <p className="text-sm text-muted-grey max-w-md mt-3 md:mt-0 leading-relaxed">
              Three interconnected execution disciplines working under one partner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* BUILD */}
            <div className="p-8 rounded-2xl bg-beige/30 border border-beige-dark/60 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-forest bg-forest/10 px-2.5 py-1 rounded">
                    BUILD
                  </span>
                  <Code2 className="w-5 h-5 text-forest" />
                </div>
                <h3 className="text-2xl font-bold text-charcoal">Product Studio</h3>
                <p className="text-xs font-semibold text-forest uppercase tracking-wider font-mono">
                  Strategy &amp; Validation • Product Design • Engineering
                </p>
                <p className="text-sm text-muted-grey leading-relaxed">
                  Turning validated ideas into usable, robust, and scalable digital products — from MVP architecture to fullstack web execution.
                </p>
              </div>
              <div className="pt-4 border-t border-beige-dark/50">
                <Link
                  href="/services#build"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest hover:underline"
                >
                  <span>Explore Product Services</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* BRAND */}
            <div className="p-8 rounded-2xl bg-beige/30 border border-beige-dark/60 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-forest bg-forest/10 px-2.5 py-1 rounded">
                    BRAND
                  </span>
                  <Palette className="w-5 h-5 text-forest" />
                </div>
                <h3 className="text-2xl font-bold text-charcoal">Brand &amp; Experience</h3>
                <p className="text-xs font-semibold text-forest uppercase tracking-wider font-mono">
                  Positioning • Identity • Marketing Websites
                </p>
                <p className="text-sm text-muted-grey leading-relaxed">
                  Creating positioning, visual identity, and marketing websites that make early-stage companies easy to understand and trust.
                </p>
              </div>
              <div className="pt-4 border-t border-beige-dark/50">
                <Link
                  href="/services#brand"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest hover:underline"
                >
                  <span>Explore Brand Services</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* GROW */}
            <div className="p-8 rounded-2xl bg-beige/30 border border-beige-dark/60 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-forest bg-forest/10 px-2.5 py-1 rounded">
                    GROW
                  </span>
                  <TrendingUp className="w-5 h-5 text-forest" />
                </div>
                <h3 className="text-2xl font-bold text-charcoal">Growth &amp; Marketing</h3>
                <p className="text-xs font-semibold text-forest uppercase tracking-wider font-mono">
                  Launch • Telemetry • Conversion Optimization
                </p>
                <p className="text-sm text-muted-grey leading-relaxed">
                  Connecting launch, acquisition, activation, conversion, retention, and systematic growth experimentation.
                </p>
              </div>
              <div className="pt-4 border-t border-beige-dark/50">
                <Link
                  href="/services#grow"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest hover:underline"
                >
                  <span>Explore Growth Services</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* 06 — TEAM                                            */}
        {/* ---------------------------------------------------- */}
        <section className="py-16 md:py-24 border-b border-beige-dark/50">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  06 / LEADERSHIP & TEAM
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
                Led by Senior <span className="text-forest">Practitioners.</span>
              </h2>
            </div>
            <p className="text-sm text-muted-grey max-w-md mt-3 md:mt-0 leading-relaxed">
              No sales representatives or junior handoffs. Direct execution leadership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            {BRAND.founders.map((founder) => (
              <div
                key={founder.name}
                className="p-8 rounded-2xl bg-ivory border border-beige-dark/70 shadow-sm flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-forest text-ivory flex items-center justify-center font-bold font-mono text-lg">
                      {founder.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <span className="text-xs font-mono font-semibold text-forest uppercase px-2.5 py-1 rounded bg-forest/10">
                      FOUNDER
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-charcoal">{founder.name}</h3>
                    <span className="text-xs font-semibold text-forest uppercase tracking-wider block mt-1 font-mono">
                      {founder.role}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-muted-grey leading-relaxed pt-2 border-t border-beige-dark/50">
                    {founder.name === "Mohd Mehdi"
                      ? "Leads product thinking, technology decisions, fullstack engineering architecture, and digital execution."
                      : "Leads business development, sales direction, client strategy, and commercial execution."}
                  </p>
                </div>

                <div className="pt-4 flex items-center gap-4 text-xs font-medium text-charcoal/80">
                  {founder.name === "Mohd Mehdi" && (
                    <a
                      href={BRAND.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-forest hover:underline font-mono"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                  <a
                    href={`mailto:${BRAND.contact.email}`}
                    className="inline-flex items-center gap-1.5 text-forest hover:underline font-mono"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Contact</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* 07 — VALUES                                          */}
        {/* ---------------------------------------------------- */}
        <section className="py-16 md:py-24 border-b border-beige-dark/50">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  07 / OPERATING VALUES
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
                Values That Guide <span className="text-forest">Behavior.</span>
              </h2>
            </div>
            <p className="text-sm text-muted-grey max-w-md mt-3 md:mt-0 leading-relaxed">
              Specific working behaviors over empty corporate slogans.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                title: "Clarity",
                desc: "We make decisions, priorities, and responsibilities understandable for everyone involved.",
              },
              {
                title: "Ownership",
                desc: "The work has someone directly accountable for driving progress and overcoming hurdles.",
              },
              {
                title: "Practicality",
                desc: "We value useful execution over impressive-looking complexity or premature optimization.",
              },
              {
                title: "Candor",
                desc: "Good work requires honest conversations about what is working, what is broken, and what needs pivot.",
              },
              {
                title: "Momentum",
                desc: "Progress matters. We streamline decisions to avoid unnecessary process when action creates learning.",
              },
            ].map((v, idx) => (
              <div
                key={v.title}
                className="p-6 rounded-2xl bg-beige/30 border border-beige-dark/50 space-y-3"
              >
                <span className="text-xs font-mono font-bold text-forest">0{idx + 1}</span>
                <h3 className="text-lg font-bold text-charcoal">{v.title}</h3>
                <p className="text-xs text-muted-grey leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* 08 — HOW WE WORK                                     */}
        {/* ---------------------------------------------------- */}
        <section className="py-16 md:py-24 border-b border-beige-dark/50">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  08 / EXECUTION PROCESS
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
                How We <span className="text-forest">Work.</span>
              </h2>
            </div>
            <p className="text-sm text-muted-grey max-w-md mt-3 md:mt-0 leading-relaxed">
              A structured six-stage framework from discovery to sustainable growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-6 rounded-2xl bg-ivory border border-beige-dark/60 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold font-mono text-sage">{step.number}</span>
                    <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded bg-beige text-forest">
                      STAGE
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-charcoal">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-grey leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-beige-dark/50">
                  <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-forest block">
                    KEY DELIVERABLE
                  </span>
                  <span className="text-xs font-semibold text-charcoal block mt-0.5">
                    {step.deliverable}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* 09 — CTA                                             */}
        {/* ---------------------------------------------------- */}
        <section className="py-16 md:py-24">
          <div className="p-8 sm:p-12 md:p-16 rounded-3xl bg-forest text-ivory border border-forest-hover relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <span className="text-xs font-mono font-bold text-sage-light uppercase tracking-widest block">
                09 / NEXT STEPS
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-ivory tracking-tight leading-tight">
                Building something worth taking seriously?
              </h2>
              <p className="text-base sm:text-lg text-beige-light/80 leading-relaxed">
                Let&apos;s talk about what you&apos;re building, what stage you&apos;re at, and how AlphaFlask can execute alongside you.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <Button
                variant="primary"
                href="/book-a-call"
                className="bg-ivory text-forest hover:bg-beige"
                showArrow
              >
                Book a Discovery Call
              </Button>
              <Button
                variant="outline"
                onClick={() => setContactOpen(true)}
                className="border-ivory/30 text-ivory hover:border-ivory hover:text-ivory"
              >
                Start a Conversation
              </Button>
            </div>
          </div>
        </section>
      </Container>

      {/* Contact Modal */}
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
};
