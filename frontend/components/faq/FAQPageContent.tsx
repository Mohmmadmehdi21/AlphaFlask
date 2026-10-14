"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ChevronDown,
  HelpCircle,
  ShieldCheck,
  FileText,
  Sparkles,
  ArrowRight,
  MessageSquare,
  CheckCircle2,
  X,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { ContactModal } from "@/components/ui/ContactModal";
import {
  FAQ_ITEMS,
  FAQ_CATEGORIES,
  FAQCategory,
  FAQItem,
} from "@/data/faqData";

export const FAQPageContent: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FAQCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>("stage-fit");
  const [contactOpen, setContactOpen] = useState(false);

  // Filtered FAQ items based on search query & selected category
  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const toggleAccordion = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="pt-28 pb-20 bg-ivory min-h-screen">
      <Container>
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "FAQ", href: "/faq" },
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
                FOUNDER QUESTIONS
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal tracking-tight leading-[1.1] mb-6">
              Clear Answers for <br className="hidden sm:inline" />
              <span className="text-forest">Early-Stage Founders.</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-grey leading-relaxed mb-8 max-w-3xl">
              Practical guidance regarding how we work, stage fit, scope determination, pricing transparency, IP ownership, and discovery calls. We operate with complete commercial clarity.
            </p>

            {/* SOW & Commercial Transparency Note */}
            <div className="p-4 rounded-xl bg-beige/60 border border-beige-dark/60 flex items-start gap-3 max-w-2xl">
              <ShieldCheck className="w-5 h-5 text-forest shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-charcoal/90 leading-relaxed font-medium">
                <strong className="text-forest font-semibold">Commercial Clarity:</strong> Indicative price ranges and processes outlined here serve as transparent planning benchmarks. Custom terms, final milestone scopes, and legal commitments are formally confirmed in your individual Statement of Work (SOW).
              </p>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* SEARCH & CATEGORY FILTERING                          */}
        {/* ---------------------------------------------------- */}
        <section className="py-10">
          {/* Search Box */}
          <div className="relative max-w-2xl mb-8">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-grey">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. pricing, IP, stages, sprints, discovery call)..."
              className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-ivory border border-beige-dark/80 focus:border-forest focus:ring-1 focus:ring-forest text-sm text-charcoal placeholder-muted-grey shadow-sm transition-all outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-muted-grey hover:text-charcoal"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 pb-6 border-b border-beige-dark/50">
            {FAQ_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? "bg-forest text-ivory font-semibold shadow-sm"
                      : "bg-beige/40 hover:bg-beige-dark/40 text-charcoal/80 border border-beige-dark/50"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Results Count indicator */}
          <div className="flex items-center justify-between pt-4 pb-2 text-xs font-mono text-muted-grey">
            <span>
              Showing {filteredFaqs.length} of {FAQ_ITEMS.length} questions
            </span>
            {selectedCategory !== "All" && (
              <button
                onClick={() => setSelectedCategory("All")}
                className="text-forest hover:underline font-semibold"
              >
                Reset Filter
              </button>
            )}
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* FAQ ACCORDION LIST                                   */}
        {/* ---------------------------------------------------- */}
        <section className="pb-16 border-b border-beige-dark/50">
          {filteredFaqs.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-beige/30 border border-beige-dark/50 max-w-xl mx-auto space-y-4">
              <HelpCircle className="w-10 h-10 text-sage mx-auto" />
              <h3 className="text-lg font-bold text-charcoal">
                No matching questions found
              </h3>
              <p className="text-xs sm:text-sm text-muted-grey">
                Try refining your search terms or browse all categories. You can also reach out to us directly with your specific question.
              </p>
              <div className="pt-2">
                <Button variant="outline" size="sm" onClick={() => setSearchQuery("")}>
                  Clear Search
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 max-w-4xl">
              {filteredFaqs.map((faq) => {
                const isExpanded = expandedId === faq.id;

                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      isExpanded
                        ? "bg-ivory border-forest/60 shadow-sm ring-1 ring-forest/15"
                        : "bg-ivory/80 border-beige-dark/60 hover:border-beige-dark"
                    }`}
                  >
                    <button
                      onClick={() => toggleAccordion(faq.id)}
                      className="w-full text-left p-6 flex items-start justify-between gap-4 focus:outline-none"
                      aria-expanded={isExpanded}
                    >
                      <div className="space-y-1.5 pr-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono font-bold text-forest uppercase tracking-wider px-2 py-0.5 rounded bg-sage/15">
                            {faq.category}
                          </span>
                          {faq.popular && (
                            <span className="text-[10px] font-mono font-bold text-amber-700 uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/15 flex items-center gap-1">
                              <Sparkles className="w-2.5 h-2.5" />
                              Popular Question
                            </span>
                          )}
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-charcoal leading-snug">
                          {faq.question}
                        </h3>
                      </div>

                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isExpanded
                            ? "bg-forest text-ivory rotate-180"
                            : "bg-beige/60 text-charcoal hover:bg-beige-dark/50"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-charcoal/80 leading-relaxed border-t border-beige-dark/40 mt-1">
                            <p className="whitespace-pre-line">{faq.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* ---------------------------------------------------- */}
        {/* STILL HAVE QUESTIONS? CTA SECTION                     */}
        {/* ---------------------------------------------------- */}
        <section className="pt-16 max-w-4xl mx-auto text-center">
          <div className="p-8 sm:p-12 rounded-3xl bg-beige/40 border border-beige-dark/60 space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-forest/10 text-forest flex items-center justify-center mx-auto">
              <MessageSquare className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
                Have a specific question about your startup?
              </h2>
              <p className="text-xs sm:text-sm text-muted-grey max-w-xl mx-auto leading-relaxed">
                We are happy to answer any questions regarding scope fit, tech stack choices, or indicative timeline estimates for your project.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Button variant="primary" size="md" href="/book-a-call" showArrow>
                Schedule 30-Min Call
              </Button>
              <Button
                variant="outline"
                size="md"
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
