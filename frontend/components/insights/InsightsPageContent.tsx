"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Calendar, User, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { ContactModal } from "@/components/ui/ContactModal";
import { Insight } from "@/data/insights";

interface InsightsPageContentProps {
  insights: Insight[];
}

const CATEGORIES = ["All", "Product", "Design", "Technology", "Growth", "Founder Strategy"];

export const InsightsPageContent: React.FC<InsightsPageContentProps> = ({ insights }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [contactOpen, setContactOpen] = useState(false);

  const featuredArticle = insights.find((i) => i.featured) || insights[0];

  const filteredInsights =
    selectedCategory === "All"
      ? insights
      : insights.filter((item) => item.category === selectedCategory);

  return (
    <div className="pt-28 pb-16 bg-ivory min-h-screen">
      <Container>
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: "Insights", href: "/insights" },
          ]}
        />

        {/* Hero Section */}
        <section className="py-8 md:py-16 border-b border-beige-dark/50">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                INSIGHTS & PLAYBOOKS
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal tracking-tight leading-tight mb-6">
              Useful Thinking for Building <span className="text-forest">What Matters.</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-grey leading-relaxed">
              Practical strategy, UX design standards, fullstack technology patterns, and growth frameworks written by hands-on practitioners.
            </p>
          </div>
        </section>

        {/* Featured Article Callout */}
        {featuredArticle && selectedCategory === "All" && (
          <section className="py-12 border-b border-beige-dark/50">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-xs font-mono font-bold text-forest uppercase px-2.5 py-1 rounded bg-forest/10">
                FEATURED INSIGHT
              </span>
            </div>

            <Link
              href={`/insights/${featuredArticle.slug}`}
              className="group block bg-beige/30 border border-beige-dark/60 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm hover:border-forest/30 hover:shadow-card transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 sm:space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-semibold text-forest uppercase px-2.5 py-1 rounded bg-ivory border border-beige-dark/60">
                      {featuredArticle.category}
                    </span>
                    <span className="text-xs font-mono text-muted-grey">
                      {featuredArticle.date} • {featuredArticle.readTime}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-charcoal group-hover:text-forest transition-colors leading-tight">
                    {featuredArticle.title}
                  </h2>

                  <p className="text-sm sm:text-base text-muted-grey leading-relaxed line-clamp-3">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="pt-5 mt-4 border-t border-beige-dark/60 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-forest text-ivory flex items-center justify-center text-xs font-bold font-mono">
                        {featuredArticle.author.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-charcoal block">
                          {featuredArticle.author.name}
                        </span>
                        <span className="text-xs text-muted-grey font-mono block">
                          {featuredArticle.author.role}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-forest text-ivory text-xs sm:text-sm font-semibold group-hover:bg-forest-hover transition-colors shadow-sm">
                      <span>Read Article</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {featuredArticle.image && (
                  <div className="lg:col-span-5 relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-beige-dark/70 shadow-sm bg-beige/40">
                    <ImageWithFallback
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      fallbackLabel={featuredArticle.category}
                      fill
                      priority
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>
                )}
              </div>
            </Link>
          </section>
        )}

        {/* Category Navigation Tabs */}
        <section className="py-8">
          <div className="flex flex-wrap items-center gap-3 sm:gap-3.5 border-b border-beige-dark/50 pb-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all ${
                  selectedCategory === cat
                    ? "bg-forest text-ivory shadow-sm font-mono"
                    : "bg-beige/40 text-charcoal hover:bg-beige/80 hover:text-forest"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Articles Grid */}
        <section className="pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredInsights.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group flex flex-col justify-between rounded-2xl bg-ivory border border-beige-dark/70 overflow-hidden shadow-sm hover:shadow-card hover:border-forest/30 transition-all duration-300"
              >
                <Link href={`/insights/${article.slug}`} className="block flex-1 flex flex-col">
                  {article.image && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-beige/40">
                      <ImageWithFallback
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="text-xs font-mono font-bold text-forest bg-ivory/95 backdrop-blur-md px-2.5 py-1 rounded-md border border-beige-dark/80 shadow-xs">
                          {article.category}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-muted-grey mb-2">
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="text-xl font-bold text-charcoal group-hover:text-forest transition-colors leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-grey leading-relaxed mt-2 line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-beige-dark/60 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-forest text-ivory flex items-center justify-center text-xs font-bold font-mono">
                          {article.author.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <span className="text-xs font-semibold text-charcoal">
                          {article.author.name}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-forest inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Read Article <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 border-t border-beige-dark/50">
          <div className="p-8 sm:p-12 rounded-3xl bg-forest text-ivory border border-forest-hover flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-mono font-bold text-sage-light uppercase tracking-widest block">
                HAVE AN IDEA WORTH BUILDING?
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-ivory">
                Let&apos;s talk about what you&apos;re building.
              </h3>
              <p className="text-xs sm:text-sm text-beige-light leading-relaxed">
                Connect directly with our senior execution team to scope your product, brand, or growth roadmap.
              </p>
            </div>
            <Button
              variant="primary"
              onClick={() => setContactOpen(true)}
              className="bg-ivory text-forest hover:bg-beige shrink-0"
              showArrow
            >
              Start a Conversation
            </Button>
          </div>
        </section>
      </Container>

      {/* Contact Modal */}
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
};
