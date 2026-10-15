import React from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ChevronRight, Github, Sparkles, Target, Compass, Code2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";
import {
  getCaseStudies,
  getCaseStudyBySlug,
  getNextCaseStudy,
} from "@/data/caseStudies";
import { getServiceBySlug } from "@/data/services";

export function generateStaticParams() {
  const studies = getCaseStudies();
  return studies.map((study) => ({
    slug: study.slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = getCaseStudyBySlug(params.slug);
  if (!study) return { title: "Case Study Not Found — AlphaFlask" };
  return {
    title: study.metaTitle,
    description: study.metaDescription,
    openGraph: {
      title: `${study.project} — ${study.type} | AlphaFlask`,
      description: study.summary,
      url: `https://alphaflask.com/work/${params.slug}`,
      images: [{ url: study.heroImage }],
    },
    alternates: {
      canonical: `https://alphaflask.com/work/${params.slug}`,
    },
  };
}

export default function CaseStudyDetailPage({ params }: { params: { slug: string } }) {
  if (params.slug === "collage-app") {
    redirect("/work/sliss");
  }

  const study = getCaseStudyBySlug(params.slug);

  if (!study) {
    notFound();
  }

  const nextStudy = getNextCaseStudy(study.slug);

  // Map related service slugs to service data
  const relatedServicesData = study.services
    .map((slug) => getServiceBySlug(slug))
    .filter((s) => s !== undefined);

  return (
    <article className="pt-28 bg-ivory min-h-screen">
      {/* 01 Project Header Section */}
      <section className="pt-4 pb-12 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Work", href: "/work" },
                { label: study.project },
              ]}
            />
          </div>

          <div className="max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono font-bold px-3 py-1 rounded bg-forest text-ivory">
                {study.type}
              </span>
              <span className="text-xs font-mono text-muted-grey">
                {study.industry}
              </span>
              <span className="text-xs font-mono text-muted-grey">
                • {study.year}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal tracking-tight leading-[1.08]">
              {study.project}
            </h1>

            <p className="text-xl text-muted-grey leading-relaxed font-normal">
              {study.title}
            </p>

            <p className="text-base text-charcoal/80 leading-relaxed">
              {study.summary}
            </p>

            {/* Quick Metadata Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-beige-dark/60 text-xs">
              <div>
                <span className="font-mono font-bold uppercase text-forest block mb-0.5">
                  CLASSIFICATION
                </span>
                <span className="text-charcoal font-medium">{study.type}</span>
              </div>
              <div>
                <span className="font-mono font-bold uppercase text-forest block mb-0.5">
                  STATUS
                </span>
                <span className="text-charcoal font-medium">{study.status}</span>
              </div>
              <div>
                <span className="font-mono font-bold uppercase text-forest block mb-0.5">
                  INDUSTRY
                </span>
                <span className="text-charcoal font-medium">{study.industry}</span>
              </div>
              <div>
                <span className="font-mono font-bold uppercase text-forest block mb-1">
                  REPOSITORY
                </span>
                {study.githubUrl ? (
                  <a
                    href={study.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-sage/30 px-2.5 py-1 text-xs font-semibold text-forest transition-colors hover:bg-sage/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>View source</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="text-charcoal font-medium">Internal Project</span>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Hero Image Showcase */}
      <section className="py-8 bg-ivory">
        <Container>
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-beige-dark/80 shadow-card bg-beige/30">
            <ImageWithFallback
              src={study.heroImage}
              alt={study.title}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </Container>
      </section>

      {/* 02 Context & Challenge Section */}
      <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-2">
              <div className="flex items-center gap-2 mb-1">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  PROJECT BACKGROUND
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal leading-snug">
                Why this project exists
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-beige/40 border border-beige-dark/70 space-y-3 shadow-xs">
                <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block">
                  PROJECT CONTEXT
                </span>
                <p className="text-base sm:text-lg text-charcoal/90 leading-relaxed">
                  {study.context}
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-ivory border border-beige-dark/80 space-y-3 shadow-xs">
                <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block">
                  THE CHALLENGE / HYPOTHESIS
                </span>
                <p className="text-base sm:text-lg text-muted-grey leading-relaxed">
                  {study.challenge}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 03 Approach & Execution Methodology */}
      {study.approach && study.approach.length > 0 && (
        <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
          <Container>
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  EXECUTION STEPS
                </span>
              </div>
              <h2 className="text-3xl font-bold text-charcoal tracking-tight">
                How we approached the project
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {study.approach.map((step) => (
                <div
                  key={step.step}
                  className="p-6 rounded-xl bg-beige/30 border border-beige-dark/60 space-y-3 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-2xl font-bold font-mono text-forest block mb-2">
                      {step.step}
                    </span>
                    <h3 className="text-lg font-bold text-charcoal mb-2">{step.title}</h3>
                    <p className="text-xs text-muted-grey leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 04 Strategy, Design & Development Sections */}
      <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  NARRATIVE BREAKDOWN
                </span>
              </div>
              <h2 className="text-3xl font-bold text-charcoal tracking-tight">
                Strategy, Design & Code
              </h2>
              <p className="text-sm text-muted-grey leading-relaxed">
                Detailed insights into the technical architecture, visual design choices, and product scope parameters.
              </p>

              {/* Technologies sidebar */}
              <div className="pt-6 border-t border-beige-dark/60 space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-forest block">
                  VERIFIED STACK
                </span>
                <div className="flex flex-wrap gap-2">
                  {study.technology.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-3 py-1.5 rounded-lg bg-beige/50 border border-beige-dark/60 text-charcoal font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-10">
              {/* Strategy */}
              {study.strategy && (
                <div className="p-6 sm:p-8 rounded-2xl bg-ivory border border-beige-dark/70 space-y-3 shadow-xs">
                  <div className="flex items-center gap-2 text-forest font-mono text-xs font-bold uppercase">
                    <Compass className="w-4 h-4" />
                    <span>01 PRODUCT STRATEGY</span>
                  </div>
                  <p className="text-base text-charcoal/90 leading-relaxed">
                    {study.strategy}
                  </p>
                </div>
              )}

              {/* Design */}
              {study.design && (
                <div className="p-6 sm:p-8 rounded-2xl bg-ivory border border-beige-dark/70 space-y-3 shadow-xs">
                  <div className="flex items-center gap-2 text-forest font-mono text-xs font-bold uppercase">
                    <Sparkles className="w-4 h-4" />
                    <span>02 UX & INTERFACE DESIGN</span>
                  </div>
                  <p className="text-base text-charcoal/90 leading-relaxed">
                    {study.design}
                  </p>
                </div>
              )}

              {/* Development */}
              {study.development && (
                <div className="p-6 sm:p-8 rounded-2xl bg-ivory border border-beige-dark/70 space-y-3 shadow-xs">
                  <div className="flex items-center gap-2 text-forest font-mono text-xs font-bold uppercase">
                    <Code2 className="w-4 h-4" />
                    <span>03 ARCHITECTURE & DEVELOPMENT</span>
                  </div>
                  <p className="text-base text-charcoal/90 leading-relaxed">
                    {study.development}
                  </p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* 05 Current Status / Outcome */}
      <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
        <Container>
          <div className="max-w-4xl mx-auto p-8 sm:p-10 rounded-2xl bg-forest text-ivory space-y-4 shadow-card">
            <div className="flex items-center gap-2 text-sage-light font-mono text-xs font-bold uppercase">
              <Target className="w-4 h-4" />
              <span>PROJECT STATUS</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-ivory">
              Current Status & Scope
            </h2>

            <p className="text-base sm:text-lg text-beige-light/90 leading-relaxed">
              {study.outcome}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-forest-light/60">
              {study.metrics.map((m) => (
                <div key={m.label}>
                  <span className="text-xs font-mono text-sage-light uppercase block">
                    {m.label}
                  </span>
                  <span className="text-base font-bold text-ivory">{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 06 Visual Gallery Section */}
      {study.gallery && study.gallery.length > 0 && (
        <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
          <Container>
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-2">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  VISUAL ARTIFACTS
                </span>
              </div>
              <h2 className="text-3xl font-bold text-charcoal tracking-tight">
                Project Gallery
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {study.gallery.map((img, idx) => (
                <div
                  key={idx}
                  className="space-y-3 group rounded-2xl overflow-hidden bg-ivory border border-beige-dark/70 p-4 shadow-xs"
                >
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-beige/40">
                    <ImageWithFallback
                      src={img.url}
                      alt={img.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  {img.caption && (
                    <p className="text-xs text-muted-grey font-mono px-2">
                      {img.caption}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 07 Related Services Section */}
      {relatedServicesData.length > 0 && (
        <section className="py-16 md:py-24 bg-ivory border-b border-beige-dark/50">
          <Container>
            <div className="mb-10 space-y-3">
              <div className="flex items-center gap-2">
                <span className="h-[1px] w-6 bg-sage/60" />
                <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                  SERVICES APPLIED
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                <h2 className="text-2xl sm:text-3xl font-bold text-charcoal tracking-tight">
                  Capabilities relevant to this project
                </h2>
                <Link
                  href="/services"
                  className="text-sm font-semibold text-forest hover:underline shrink-0 inline-flex items-center gap-1"
                >
                  View services architecture →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedServicesData.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group p-6 rounded-xl bg-ivory border border-beige-dark/70 hover:border-forest/40 hover:bg-beige/30 transition-all duration-300 flex flex-col justify-between space-y-3 shadow-xs"
                >
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-forest/10 text-forest block w-fit mb-2">
                      {s.pillar}
                    </span>
                    <h3 className="text-lg font-bold text-charcoal group-hover:text-forest transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-xs text-muted-grey leading-relaxed line-clamp-2 mt-1">
                      {s.shortDescription}
                    </p>
                  </div>
                  <div className="pt-2 text-xs font-bold text-forest flex items-center justify-between">
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 08 Next Case Study Navigation */}
      {nextStudy && (
        <section className="py-16 md:py-20 bg-ivory border-b border-beige-dark/50">
          <Container>
            <div className="p-8 sm:p-10 rounded-2xl bg-beige/40 border border-beige-dark/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase text-forest tracking-widest">
                  NEXT CASE STUDY
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-charcoal">
                  {nextStudy.project}
                </h3>
                <p className="text-xs sm:text-sm text-muted-grey">
                  {nextStudy.title}
                </p>
              </div>

              <Link
                href={`/work/${nextStudy.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-forest text-ivory font-semibold text-sm hover:bg-forest-hover transition-colors shadow-sm shrink-0"
              >
                <span>Read Next Case Study</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </Container>
        </section>
      )}

      {/* Final CTA */}
      <CTASection />
    </article>
  );
}
