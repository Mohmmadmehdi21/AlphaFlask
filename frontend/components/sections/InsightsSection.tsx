"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { INSIGHTS_DATA } from "@/data/insights";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export const InsightsSection: React.FC = () => {
  const featuredArticles = INSIGHTS_DATA.slice(0, 3);

  return (
    <section className="py-20 md:py-32 bg-ivory border-t border-beige-dark/50">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionHeading
            eyebrow="PUBLISHED ARTICLES"
            title="Insights for modern"
            highlightedText="founders & builders."
            description="Practical playbooks on product architecture, UX design systems, and startup execution strategy."
            className="mb-0"
          />
          <div className="mt-6 md:mt-0">
            <Button variant="outline" href="/insights" showArrow>
              Explore All Articles
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredArticles.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex flex-col justify-between rounded-2xl bg-ivory border border-beige-dark/60 overflow-hidden shadow-sm hover:shadow-card hover:border-forest/30 transition-all duration-300"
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
                      <Badge variant="forest" className="bg-ivory/95 backdrop-blur-md">
                        {article.category}
                      </Badge>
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
                    <h3 className="text-xl font-bold text-charcoal group-hover:text-forest transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-xs text-muted-grey leading-relaxed mt-2 line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-beige-dark/50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-forest text-ivory flex items-center justify-center text-xs font-bold font-mono">
                        {article.author.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <span className="text-xs font-semibold text-charcoal">
                        {article.author.name}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest group-hover:translate-x-1 transition-transform">
                      Read Article <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
