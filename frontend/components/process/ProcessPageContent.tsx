"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  PhoneCall,
  Compass,
  FileCheck,
  Rocket,
  RefreshCw,
  BarChart3,
  Sliders,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Users,
  MessageSquare,
  Code2,
  Clock,
  Sparkles,
  Layers,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { ContactModal } from "@/components/ui/ContactModal";
import {
  CUSTOMER_JOURNEY_STEPS,
  OPERATING_PRINCIPLES,
  SPRINT_CADENCE,
  DetailedJourneyStep,
} from "@/data/process";

const STEP_ICONS: Record<string, React.ElementType> = {
  "01": PhoneCall,
  "02": Compass,
  "03": FileCheck,
  "04": Rocket,
  "05": RefreshCw,
  "06": BarChart3,
  "07": Sliders,
  "08": TrendingUp,
};

const PRINCIPLE_ICONS: Record<string, React.ElementType> = {
  ShieldCheck,
  Users,
  MessageSquare,
  Code2,
};

export const ProcessPageContent: React.FC = () => {
  const [contactOpen, setContactOpen] = useState(false);
  const [activeStep, setActiveStep] = useState<string>("01");

  return (
    <div className="pt-28 pb-20 bg-ivory min-h-screen">
      <Container>
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Process", href: "/process" },
          ]}
        />

        {/* ---------------------------------------------------- */}
        {/* HERO SECTION                                         */}
        {/* ---------------------------------------------------- */}
        <section className="py-8 md:py-16 border-b border-beige-dark/50">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                EXECUTION JOURNEY
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal tracking-tight leading-[1.1] mb-6">
              From Idea to Traction — <br className="hidden sm:inline" />
              <span className="text-forest">How We Execute Together.</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-grey leading-relaxed mb-8 max-w-3xl">
              A transparent, 8-step customer journey engineered specifically for early-stage founders. We replace vague agency timelines and middleman relay games with structured 2-week sprints, clear milestone deliverables, and complete operational transparency.
            </p>

            {/* Quick Process Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                { label: "Validate → Build → Scale", sub: "Core Methodology" },
                { label: "14-Day Sprint Cycles", sub: "Predictable Output" },
                { label: "Direct Team Access", sub: "Zero Account Middlemen" },
                { label: "100% IP Ownership", sub: "Documented in SOW" },
              ].map((badge, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-beige/60 border border-beige-dark/60 text-left"
                >
                  <span className="text-xs font-bold text-charcoal block">
                    {badge.label}
                  </span>
                  <span className="text-[11px] font-mono text-forest/90 block mt-0.5">
                    {badge.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* OPERATING PRINCIPLES                                 */}
        {/* ---------------------------------------------------- */}
        <section className="py-16 border-b border-beige-dark/50">
          <div className="mb-10 text-center sm:text-left">
            <span className="text-xs font-mono font-bold tracking-wider text-forest uppercase block mb-2">
              FOUNDER-FIRST COMMITMENT
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
              Our Four Execution Pillars
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {OPERATING_PRINCIPLES.map((principle, idx) => {
              const Icon = PRINCIPLE_ICONS[principle.iconName] || ShieldCheck;
              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl bg-ivory border border-beige-dark/60 shadow-sm hover:border-forest/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-sage/15 text-forest flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-charcoal mb-2">
                      {principle.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-grey leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* DETAILED 8-STEP CUSTOMER JOURNEY                     */}
        {/* ---------------------------------------------------- */}
        <section className="py-16 border-b border-beige-dark/50">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-mono font-bold tracking-wider text-forest uppercase block mb-2">
                STEP-BY-STEP WORKFLOW
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
                The 8-Step Customer Journey
              </h2>
            </div>
            <p className="text-sm text-muted-grey max-w-md">
              Every phase provides expected deliverables, timeline bounds, and clear founder outcomes so you always know where your project stands.
            </p>
          </div>

          {/* Step Selector Navigation (Desktop & Tablet) */}
          <div className="hidden lg:grid grid-cols-8 gap-2 mb-10 p-2 rounded-2xl bg-beige/50 border border-beige-dark/60">
            {CUSTOMER_JOURNEY_STEPS.map((step) => {
              const Icon = STEP_ICONS[step.number] || Sparkles;
              const isActive = activeStep === step.number;
              return (
                <button
                  key={step.number}
                  onClick={() => setActiveStep(step.number)}
                  className={`p-3 rounded-xl flex flex-col items-center text-center transition-all ${
                    isActive
                      ? "bg-forest text-ivory shadow-md scale-[1.02]"
                      : "hover:bg-beige-dark/40 text-charcoal/80"
                  }`}
                >
                  <span
                    className={`text-[10px] font-mono font-bold mb-1 ${
                      isActive ? "text-sage-light" : "text-forest"
                    }`}
                  >
                    STEP {step.number}
                  </span>
                  <Icon
                    className={`w-4 h-4 mb-1 ${
                      isActive ? "text-ivory" : "text-charcoal/70"
                    }`}
                  />
                  <span className="text-xs font-semibold truncate max-w-full">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Journey Steps List */}
          <div className="space-y-8">
            {CUSTOMER_JOURNEY_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[step.number] || Sparkles;
              const isSelected = activeStep === step.number;

              return (
                <motion.div
                  key={step.number}
                  id={`step-${step.number}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isSelected
                      ? "bg-ivory border-forest ring-1 ring-forest/20 shadow-md"
                      : "bg-ivory/80 border-beige-dark/60 hover:border-beige-dark"
                  }`}
                >
                  <div className="p-6 sm:p-8">
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-beige-dark/50">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-forest/10 text-forest flex items-center justify-center shrink-0 font-mono font-bold text-lg">
                          {step.number}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-mono font-bold text-forest uppercase tracking-wider px-2 py-0.5 rounded bg-sage/15">
                              {step.stage}
                            </span>
                            <span className="text-xs font-mono text-muted-grey flex items-center gap-1">
                              <Clock className="w-3 h-3 text-sage" />
                              {step.timeline}
                            </span>
                          </div>
                          <h3 className="text-xl sm:text-2xl font-bold text-charcoal">
                            {step.title}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-mono font-semibold text-forest uppercase tracking-wider">
                          DELIVERABLE:
                        </span>
                        <span className="text-xs font-bold text-charcoal px-3 py-1.5 rounded-lg bg-beige/60 border border-beige-dark/60">
                          {step.deliverable}
                        </span>
                      </div>
                    </div>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
                      {/* Purpose & What Happens */}
                      <div className="lg:col-span-7 space-y-4">
                        <div>
                          <h4 className="text-xs font-bold font-mono text-forest uppercase tracking-wider mb-1">
                            PURPOSE & OBJECTIVE
                          </h4>
                          <p className="text-sm text-charcoal/90 leading-relaxed font-medium">
                            {step.purpose}
                          </p>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold font-mono text-forest uppercase tracking-wider mb-2">
                            WHAT HAPPENS IN THIS STEP
                          </h4>
                          <ul className="space-y-2">
                            {step.whatHappens.map((item, itemIdx) => (
                              <li
                                key={itemIdx}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-grey"
                              >
                                <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Founder Outcome Card */}
                      <div className="lg:col-span-5 flex flex-col justify-between p-5 rounded-xl bg-beige/40 border border-beige-dark/60">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-4 h-4 text-forest" />
                            <span className="text-xs font-bold font-mono text-forest uppercase tracking-wider">
                              FOUNDER CLARITY & OUTCOME
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-charcoal leading-relaxed font-medium">
                            {step.founderClarity}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-beige-dark/50 mt-4 flex items-center justify-between">
                          <span className="text-[11px] font-mono text-muted-grey">
                            Key Deliverable:
                          </span>
                          <span className="text-xs font-semibold text-forest">
                            {step.deliverable}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* SPRINT CADENCE WALKTHROUGH                           */}
        {/* ---------------------------------------------------- */}
        <section className="py-16 border-b border-beige-dark/50">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold tracking-wider text-forest uppercase block mb-2">
              EXECUTION ENGINE
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-4">
              Inside Our 14-Day Sprint Cadence
            </h2>
            <p className="text-sm sm:text-base text-muted-grey leading-relaxed">
              We operate in focused two-week sprints. Every cycle has a clear beginning, middle, and end, ensuring continuous tangible progress and zero black-box delay.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPRINT_CADENCE.map((sprint, idx) => (
              <motion.div
                key={sprint.phase}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-ivory border border-beige-dark/60 shadow-sm relative flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block mb-2 px-2.5 py-1 rounded bg-sage/15 w-fit">
                    {sprint.phase}
                  </span>
                  <h3 className="text-base font-bold text-charcoal mb-2">
                    {sprint.title}
                  </h3>
                  <p className="text-xs text-muted-grey leading-relaxed">
                    {sprint.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-beige-dark/40 mt-6 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-forest font-semibold uppercase">
                    CYCLE {idx + 1}
                  </span>
                  <Layers className="w-4 h-4 text-sage" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* TRANSPARENCY & COMMUNICATION COMMITMENT               */}
        {/* ---------------------------------------------------- */}
        <section className="py-16 border-b border-beige-dark/50">
          <div className="p-8 sm:p-12 rounded-3xl bg-forest text-ivory relative overflow-hidden">
            <div className="max-w-3xl relative z-10 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-light/20 text-sage-light text-xs font-mono font-bold uppercase">
                <MessageSquare className="w-3.5 h-3.5" />
                No Middleman Communications
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                Direct access to the pod that actually builds your product.
              </h2>
              <p className="text-sm sm:text-base text-ivory/80 leading-relaxed">
                You receive a dedicated Slack/WhatsApp channel with direct access to your lead product strategist, UX designer, and senior developer. No account manager relay games or diluted messages.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {[
                  { title: "Async Demos", text: "Regular Loom walkthroughs of design & code updates" },
                  { title: "Live Demos", text: "Bi-weekly sprint walkthroughs for instant feedback" },
                  { title: "Direct Repos", text: "Full visibility on GitHub commits and Figma files" },
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-xl bg-ivory/10 backdrop-blur-xs border border-ivory/15">
                    <h4 className="text-sm font-bold text-ivory mb-1">{item.title}</h4>
                    <p className="text-xs text-ivory/70">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* CALL TO ACTION                                       */}
        {/* ---------------------------------------------------- */}
        <section className="pt-16 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
              Ready to experience structured execution?
            </h2>
            <p className="text-sm sm:text-base text-muted-grey leading-relaxed">
              Schedule a 30-minute Discovery Call to discuss your startup stage, technical needs, and timeline alignment.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Button
                variant="primary"
                size="lg"
                href="/book-a-call"
                showArrow
              >
                Schedule Discovery Call
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setContactOpen(true)}
              >
                Send Us a Message
              </Button>
            </div>
          </div>
        </section>
      </Container>

      {/* Interactive Contact Modal */}
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
};
