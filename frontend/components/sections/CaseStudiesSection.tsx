"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { getCaseStudies } from "@/data/caseStudies";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export const CaseStudiesSection: React.FC = () => {
  const caseStudies = getCaseStudies();

  return (
    <section className="py-20 md:py-32 bg-ivory border-t border-beige-dark/50">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                PROJECT PORTFOLIO
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
              Selected Work
            </h2>
          </div>
          <div className="mt-4 md:mt-0">
            <Button variant="outline" href="/work" showArrow>
              View All Work
            </Button>
          </div>
        </div>

        {/* 3 Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex flex-col justify-between rounded-2xl bg-ivory border border-beige-dark/70 overflow-hidden shadow-sm hover:shadow-card transition-all duration-300"
            >
              <Link href={`/work/${project.slug}`} className="flex flex-col flex-1">
                {/* Visual Image Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-beige/40">
                  <ImageWithFallback
                    src={project.heroImage}
                    alt={project.project}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <Badge variant="forest" className="bg-ivory/95 backdrop-blur-md font-mono">
                      {project.type}
                    </Badge>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-muted-grey mb-1">
                      <span>{project.industry}</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="text-2xl font-bold text-charcoal group-hover:text-forest transition-colors">
                      {project.project}
                    </h3>

                    <p className="text-sm text-muted-grey leading-relaxed mt-2 line-clamp-3">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-4 mt-auto border-t border-beige-dark/50 flex items-center justify-between text-xs font-semibold text-forest">
                    <span className="flex items-center gap-1 font-mono text-xs text-muted-grey">
                      <Github className="w-3.5 h-3.5 text-forest" /> Verified Project
                    </span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      View Case Study <ArrowUpRight className="w-3.5 h-3.5" />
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
