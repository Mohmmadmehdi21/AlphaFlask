"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock, Calendar, Share2, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { ContactModal } from "@/components/ui/ContactModal";
import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";
import { Insight } from "@/data/insights";

interface InsightDetailClientProps {
  article: Insight;
  relatedArticles: Insight[];
}

export const InsightDetailClient: React.FC<InsightDetailClientProps> = ({
  article,
  relatedArticles,
}) => {
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    author: {
      "@type": "Person",
      name: article.author.name,
      jobTitle: article.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: "AlphaFlask",
      url: "https://alphaflask.com",
    },
    image: article.image || "https://alphaflask.com/og-image.png",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://alphaflask.com/insights/${article.slug}`,
    },
  };

  return (
    <article className="pt-28 pb-16 bg-ivory min-h-screen">
      {/* Article Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Container>
        {/* ---------------------------------------------------- */}
        {/* 01 — BREADCRUMB / CONTEXT                            */}
        {/* ---------------------------------------------------- */}
        <div className="max-w-3xl mx-auto mb-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Insights", href: "/insights" },
              { label: article.title, href: `/insights/${article.slug}` },
            ]}
          />
        </div>

        {/* ---------------------------------------------------- */}
        {/* 02 — ARTICLE HEADER                                  */}
        {/* ---------------------------------------------------- */}
        <header className="max-w-3xl mx-auto mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono font-bold text-forest bg-forest/10 px-3 py-1 rounded uppercase tracking-wider">
              {article.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal tracking-tight leading-[1.15] mb-6">
            {article.title}
          </h1>

          <p className="text-lg sm:text-xl text-muted-grey leading-relaxed font-medium mb-8">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-beige-dark/60 text-xs sm:text-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-forest text-ivory flex items-center justify-center font-bold font-mono text-sm">
                {article.author.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <span className="font-bold text-charcoal block">{article.author.name}</span>
                <span className="text-xs text-forest font-mono block">{article.author.role}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-3 font-mono text-xs text-muted-grey">
                <span>{article.date}</span>
                <span>•</span>
                <span>{article.readTime}</span>
              </div>

              <button
                type="button"
                onClick={handleCopyLink}
                aria-label="Share article"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-3 py-1.5 rounded-lg bg-beige/40 hover:bg-beige/80 border border-beige-dark/60 text-charcoal transition-all shrink-0"
                title="Share article link"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        {article.image && (
          <div className="relative aspect-[16/9] w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-beige-dark/70 shadow-card mb-16">
            <ImageWithFallback
              src={article.image}
              alt={article.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 80vw"
            />
          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* 03 — ARTICLE CONTENT                                 */}
        {/* ---------------------------------------------------- */}
        <section className="max-w-3xl mx-auto mb-20">
          <MarkdownRenderer
            content={article.content}
            className="prose prose-lg prose-headings:font-bold prose-headings:text-charcoal prose-headings:tracking-tight prose-p:text-muted-grey prose-p:leading-relaxed prose-li:text-muted-grey prose-strong:text-charcoal text-charcoal/90 text-base sm:text-lg leading-relaxed space-y-6"
          />
        </section>

        {/* ---------------------------------------------------- */}
        {/* 04 — RELATED ARTICLES                                */}
        {/* ---------------------------------------------------- */}
        {relatedArticles.length > 0 && (
          <section className="py-16 border-t border-beige-dark/50 max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block mb-1">
                  MORE READS
                </span>
                <h2 className="text-2xl font-bold text-charcoal">Related Insights</h2>
              </div>
              <Link
                href="/insights"
                className="text-xs font-bold text-forest uppercase tracking-wider hover:underline inline-flex items-center gap-1 font-mono"
              >
                <span>View All Insights</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/insights/${rel.slug}`}
                  className="group p-6 rounded-2xl bg-beige/30 border border-beige-dark/60 hover:bg-beige/60 hover:border-forest/30 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono font-bold text-forest bg-forest/10 px-2 py-0.5 rounded inline-block">
                      {rel.category}
                    </span>
                    <h3 className="text-base font-bold text-charcoal group-hover:text-forest transition-colors leading-snug line-clamp-2">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-muted-grey line-clamp-2 leading-relaxed">
                      {rel.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-beige-dark/50 flex items-center justify-between text-[11px] font-mono text-muted-grey">
                    <span>{rel.author.name}</span>
                    <span className="text-forest font-bold inline-flex items-center gap-0.5">
                      Read <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ---------------------------------------------------- */}
        {/* 05 — CTA                                             */}
        {/* ---------------------------------------------------- */}
        <section className="py-12 border-t border-beige-dark/50">
          <div className="p-8 sm:p-12 rounded-3xl bg-forest text-ivory border border-forest-hover flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-mono font-bold text-sage-light uppercase tracking-widest block">
                05 / NEXT STEPS
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-ivory">
                Have an idea worth building?
              </h2>
              <p className="text-xs sm:text-sm text-beige-light/80 leading-relaxed">
                Let&apos;s talk about what you&apos;re building, what stage you&apos;re at, and how AlphaFlask can execute alongside you.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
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
                className="border-ivory/30 text-ivory hover:border-ivory"
                showArrow
              >
                Start a Conversation
              </Button>
            </div>
          </div>
        </section>
      </Container>

      {/* Contact Modal */}
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </article>
  );
};
