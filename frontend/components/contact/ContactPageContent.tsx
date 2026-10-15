"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Send,
  CheckCircle,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Calendar,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { submitContactForm, ContactSubmission } from "@/lib/api/contact.api";
import { saveBookingBriefSession } from "@/lib/scheduling";
import { BRAND } from "@/lib/constants/brand";

const STAGE_OPTIONS = [
  "Idea / Pre-Validation",
  "Pre-Seed",
  "Seed",
  "Early Revenue",
  "Growth Stage",
  "Established Business",
  "Other",
];

const INDUSTRY_OPTIONS = [
  "B2B SaaS",
  "D2C",
  "EdTech / SkillTech",
  "Marketplace / Hyperlocal",
  "Other",
];

const HELP_OPTIONS = [
  "Strategy & Validation",
  "Product Design",
  "Product Development",
  "Brand & Experience",
  "Growth & Marketing",
  "Not Sure Yet",
];

const BUDGET_OPTIONS = [
  "Not decided yet",
  "Under ₹1L",
  "₹1L – ₹3L",
  "₹3L – ₹5L",
  "₹5L – ₹10L",
  "₹10L+",
  "Prefer to discuss",
];

const TIMELINE_OPTIONS = [
  "Exploring / No fixed timeline",
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "6+ months",
];

// Map slug to human readable label
const SERVICE_SLUG_MAP: Record<string, string> = {
  "strategy-validation": "Strategy & Validation",
  "product-design": "Product Design",
  "product-development": "Product Development",
  "brand-experience": "Brand & Experience",
  "growth-marketing": "Growth & Marketing",
};

const INDUSTRY_SLUG_MAP: Record<string, string> = {
  "b2b-saas": "B2B SaaS",
  d2c: "D2C",
  edtech: "EdTech / SkillTech",
  marketplace: "Marketplace / Hyperlocal",
};

export const ContactPageContent: React.FC = () => {
  const searchParams = useSearchParams();

  const [formData, setFormData] = useState<ContactSubmission>({
    name: "",
    email: "",
    company: "",
    website: "",
    startupStage: "Pre-Seed",
    industry: "B2B SaaS",
    whatBuilding: "",
    helpNeeded: ["Strategy & Validation"],
    budgetRange: "₹1L – ₹3L",
    timeline: "1–3 months",
    hp: "", // honeypot anti-spam
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Preselect industry, service, or package from URL query params
  useEffect(() => {
    const serviceParam = searchParams.get("service");
    const industryParam = searchParams.get("industry");
    const packageParam = searchParams.get("package");

    if (packageParam) {
      if (packageParam === "validate") {
        setFormData((prev) => ({
          ...prev,
          startupStage: "Idea / Pre-Validation",
          helpNeeded: ["Strategy & Validation"],
          budgetRange: "Under ₹1L",
        }));
      } else if (packageParam === "mvp-launch") {
        setFormData((prev) => ({
          ...prev,
          startupStage: "Pre-Seed",
          helpNeeded: ["Product Design", "Product Development"],
          budgetRange: "₹3L – ₹5L",
        }));
      } else if (packageParam === "traction") {
        setFormData((prev) => ({
          ...prev,
          startupStage: "Early Revenue",
          helpNeeded: ["Growth & Marketing", "Strategy & Validation"],
          budgetRange: "₹1L – ₹3L",
        }));
      } else if (packageParam === "scale") {
        setFormData((prev) => ({
          ...prev,
          startupStage: "Seed",
          helpNeeded: ["Product Development", "Growth & Marketing"],
          budgetRange: "₹5L – ₹10L",
        }));
      }
    }

    if (serviceParam) {
      const mappedService = SERVICE_SLUG_MAP[serviceParam] || serviceParam;
      if (HELP_OPTIONS.includes(mappedService)) {
        setFormData((prev) => ({
          ...prev,
          helpNeeded: [mappedService],
        }));
      }
    }

    if (industryParam) {
      const mappedIndustry = INDUSTRY_SLUG_MAP[industryParam] || industryParam;
      if (INDUSTRY_OPTIONS.includes(mappedIndustry)) {
        setFormData((prev) => ({
          ...prev,
          industry: mappedIndustry,
        }));
      }
    }
  }, [searchParams]);

  const toggleHelpOption = (option: string) => {
    setFormData((prev) => {
      let current = [...prev.helpNeeded];
      if (option === "Not Sure Yet") {
        return { ...prev, helpNeeded: ["Not Sure Yet"] };
      }
      current = current.filter((item) => item !== "Not Sure Yet");

      if (current.includes(option)) {
        current = current.filter((item) => item !== option);
      } else {
        current.push(option);
      }

      if (current.length === 0) current = ["Not Sure Yet"];
      return { ...prev, helpNeeded: current };
    });
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errors.email = "Please enter a valid work email address.";
    }

    if (!formData.company.trim()) {
      errors.company = "Please enter your company or venture name.";
    }

    if (formData.website && formData.website.trim()) {
      try {
        const urlToTest = formData.website.startsWith("http")
          ? formData.website
          : `https://${formData.website}`;
        new URL(urlToTest);
      } catch {
        errors.website = "Please enter a valid website URL or leave blank.";
      }
    }

    if (!formData.whatBuilding.trim() || formData.whatBuilding.trim().length < 10) {
      errors.whatBuilding = "Please tell us a bit about what you are building (at least 10 characters).";
    }

    if (formData.helpNeeded.length === 0) {
      errors.helpNeeded = "Please select at least one area you need help with.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const [submittedLead, setSubmittedLead] = useState<{
    leadId?: string;
    name: string;
    email: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const res = await submitContactForm(formData);
      setSubmittedLead({
        leadId: res.leadId,
        name: formData.name,
        email: formData.email,
      });
      saveBookingBriefSession(res.leadId, formData.email);
      setSubmitted(true);
    } catch (err: any) {
      setServerError(
        err.message || "We couldn't send your message right now. Please try again or email us directly."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-20 bg-ivory min-h-screen">
      <Container>
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Contact", href: "/contact" },
          ]}
        />

        {/* ---------------------------------------------------- */}
        {/* HERO SECTION                                         */}
        {/* ---------------------------------------------------- */}
        <section className="py-8 md:py-16 border-b border-beige-dark/50">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-sage/60" />
              <span className="text-xs font-semibold tracking-wider text-forest uppercase font-mono">
                START A CONVERSATION
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal tracking-tight leading-[1.1] mb-6">
              Have Something <span className="text-forest">Worth Building?</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-grey leading-relaxed">
              Tell us what you&apos;re building, where you are today and where you need help. We&apos;ll review your requirements to evaluate whether AlphaFlask is the right execution partner.
            </p>
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* TWO DISTINCT PATHS: OPTION A vs OPTION B             */}
        {/* ---------------------------------------------------- */}
        <section className="py-8 border-b border-beige-dark/50" aria-label="Two options to connect">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Option A — Send an Enquiry */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-beige-dark/80 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-forest bg-forest/10 px-2.5 py-1 rounded">
                    OPTION A
                  </span>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-grey">
                    STRUCTURED INTAKE
                  </span>
                </div>
                <h2 className="text-xl font-bold text-charcoal">Send an Enquiry</h2>
                <p className="text-xs sm:text-sm text-muted-grey leading-relaxed">
                  Submit a structured project brief with your startup stage, scope, and technical requirements. Our partner leads review every submission within 24 hours.
                </p>
              </div>
              <a
                href="#project-brief-form"
                className="inline-flex items-center gap-2 text-xs font-bold text-forest hover:text-forest-hover font-mono transition-colors pt-1"
              >
                <span>Fill out brief below ↓</span>
              </a>
            </div>

            {/* Option B — Book a Discovery Call */}
            <div className="p-6 sm:p-7 rounded-2xl bg-forest text-ivory border border-forest-light shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-ivory bg-forest-hover px-2.5 py-1 rounded border border-forest-light">
                    OPTION B
                  </span>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-sage-light">
                    DIRECT SCHEDULER
                  </span>
                </div>
                <h2 className="text-xl font-bold text-ivory">Book a Discovery Call</h2>
                <p className="text-xs sm:text-sm text-beige-light/80 leading-relaxed">
                  Choose a suitable time on our calendar for a 30-minute conversation about your business, product, goals and current execution challenges.
                </p>
              </div>
              <div className="pt-1">
                <Button
                  variant="secondary"
                  href="/book-a-call"
                  showArrow
                  className="bg-ivory text-forest hover:bg-beige text-xs sm:text-sm font-bold w-full sm:w-auto justify-center"
                >
                  Book a Discovery Call →
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* EXPECTATION SETTING (01 - 03 Workflow)               */}
        {/* ---------------------------------------------------- */}
        <section className="py-10 border-b border-beige-dark/50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Tell Us About The Idea",
                desc: "Fill out the brief with your startup stage, goals, and key challenges.",
              },
              {
                step: "02",
                title: "We Review The Opportunity",
                desc: "Our senior product & technology leads evaluate your scope and requirements.",
              },
              {
                step: "03",
                title: "We Suggest The Next Step",
                desc: "We follow up directly to discuss execution path, timing, and alignment.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="p-6 rounded-2xl bg-beige/30 border border-beige-dark/50 flex flex-col justify-between space-y-3"
              >
                <span className="text-xs font-mono font-bold text-forest bg-forest/10 px-2.5 py-1 rounded inline-block w-fit">
                  {s.step}
                </span>
                <h2 className="text-lg font-bold text-charcoal">{s.title}</h2>
                <p className="text-xs text-muted-grey leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------- */}
        {/* CONTACT FORM & ALTERNATIVE CONTACT GRID              */}
        {/* ---------------------------------------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start">
          {/* Left Column: Direct Alternative Contact & Details */}
          <div className="order-2 lg:order-1 lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="p-6 sm:p-7 rounded-2xl bg-forest text-ivory space-y-6 shadow-sm">
              <div className="space-y-2">
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-sage-light">
                  DIRECT CHANNELS
                </span>
                <h2 className="text-2xl font-bold text-ivory">Direct Communication</h2>
                <p className="text-xs sm:text-sm text-beige-light/80 leading-relaxed">
                  You work directly with hands-on technical and business leads. Zero sales middleman relay.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-forest-light">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-forest-hover text-sage-light shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-sage-light font-mono block uppercase">Email</span>
                    <a
                      href={`mailto:${BRAND.contact.email}`}
                      className="text-xs sm:text-sm font-bold text-ivory hover:underline font-mono"
                    >
                      {BRAND.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-forest-hover text-sage-light shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-sage-light font-mono block uppercase">Phone</span>
                    <a
                      href={`tel:${BRAND.contact.phone}`}
                      className="text-xs sm:text-sm font-bold text-ivory hover:underline font-mono"
                    >
                      {BRAND.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-forest-hover text-sage-light shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-sage-light font-mono block uppercase">Location</span>
                    <span className="text-xs sm:text-sm font-bold text-ivory block font-mono">
                      {BRAND.contact.address}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Direct Discovery Call Card */}
            <div className="p-6 rounded-2xl bg-beige/40 border border-beige-dark/60 text-xs text-charcoal/90 space-y-3">
              <div className="flex items-center gap-2 font-bold text-forest font-mono uppercase text-[11px]">
                <Calendar className="w-4 h-4" />
                <span>Instant Scheduling</span>
              </div>
              <p className="text-xs text-muted-grey leading-relaxed">
                Prefer to schedule immediately without submitting a written brief?
              </p>
              <Button
                variant="outline"
                size="sm"
                href="/book-a-call"
                showArrow
                className="w-full justify-center text-xs"
              >
                Book a Discovery Call →
              </Button>
            </div>

            <div className="p-6 rounded-2xl bg-beige/40 border border-beige-dark/60 text-xs text-charcoal/90 space-y-2">
              <div className="flex items-center gap-2 font-bold text-forest font-mono uppercase text-[11px]">
                <ShieldCheck className="w-4 h-4" />
                <span>Confidential Brief</span>
              </div>
              <p className="text-xs text-muted-grey leading-relaxed">
                All details submitted remain strictly confidential. We evaluate requirements to determine technical alignment before proposing next steps.
              </p>
            </div>
          </div>

          {/* Right Column: Lead Form */}
          <div id="project-brief-form" className="order-1 lg:order-2 lg:col-span-8 p-6 sm:p-10 rounded-3xl bg-white border border-beige-dark/80 shadow-sm scroll-mt-28">
            {submitted ? (
              <div className="text-center py-12 flex flex-col items-center gap-6" aria-live="polite">
                <div className="w-16 h-16 bg-forest/10 rounded-full flex items-center justify-center text-forest">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div className="space-y-2 max-w-md">
                  <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block">
                    PROJECT BRIEF RECEIVED
                  </span>
                  <h3 className="text-3xl font-bold text-charcoal">Brief Received</h3>
                  <p className="text-sm text-muted-grey leading-relaxed">
                    Thank you, <strong className="text-charcoal">{submittedLead?.name}</strong>! We have received your project details. Our strategy leads will review your requirements and follow up via email.
                  </p>
                </div>

                {/* Discovery Call Next Step Callout */}
                <div className="p-6 rounded-2xl bg-beige/40 border border-beige-dark/60 text-left max-w-md w-full space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-forest block flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      RECOMMENDED NEXT STEP
                    </span>
                    <h4 className="text-base font-bold text-charcoal">Schedule a 30-Min Discovery Call</h4>
                    <p className="text-xs text-muted-grey leading-relaxed">
                      Pick an available slot on our calendar to discuss your venture scope directly with a senior partner.
                    </p>
                  </div>
                  <Button
                    variant="primary"
                    href="/book-a-call"
                    onClick={() => saveBookingBriefSession(submittedLead?.leadId, submittedLead?.email)}
                    showArrow
                    className="w-full justify-center"
                  >
                    Book Discovery Call
                  </Button>
                </div>

                <div className="flex flex-wrap justify-center gap-4 pt-2">
                  <Button variant="outline" href="/">
                    Back to Home
                  </Button>
                  <Button variant="secondary" href="/work" showArrow>
                    View Our Work
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10" noValidate>
                {/* Form Primary Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-beige-dark/60 pb-5">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="h-[1px] w-6 bg-forest/40" />
                      <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider">
                        OPTION A: PROJECT INTAKE
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-charcoal tracking-tight">
                      Project Execution Brief
                    </h2>
                    <p className="text-xs sm:text-sm text-muted-grey mt-1">
                      Complete the brief below to evaluate technical and strategic fit. All fields marked with * are required.
                    </p>
                  </div>
                  <Link
                    href="/book-a-call"
                    className="text-xs font-mono font-bold text-forest hover:text-forest-hover hover:underline inline-flex items-center gap-1 shrink-0"
                  >
                    <span>Option B: Book a Call →</span>
                  </Link>
                </div>

                {/* Honeypot field (hidden from real users) */}
                <input
                  type="text"
                  name="hp"
                  value={formData.hp}
                  onChange={(e) => setFormData({ ...formData, hp: e.target.value })}
                  className="hidden"
                  autoComplete="off"
                  tabIndex={-1}
                  aria-hidden="true"
                />

                {/* SECTION 01: ABOUT YOU */}
                <div className="space-y-6">
                  <div className="border-b border-beige-dark/60 pb-3">
                    <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block">
                      01 / ABOUT YOU
                    </span>
                    <h3 className="text-xl font-bold text-charcoal">Personal &amp; Contact Details</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        aria-required="true"
                        aria-invalid={!!fieldErrors.name}
                        aria-describedby={fieldErrors.name ? "name-error" : undefined}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className={`w-full px-4 py-3 bg-beige/30 border rounded-xl text-charcoal text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-forest ${fieldErrors.name ? "border-red-500 bg-red-50/20" : "border-beige-dark/70"
                          }`}
                      />
                      {fieldErrors.name && (
                        <p id="name-error" className="text-xs text-red-600 mt-1.5 font-medium flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{fieldErrors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2"
                      >
                        Work Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        aria-required="true"
                        aria-invalid={!!fieldErrors.email}
                        aria-describedby={fieldErrors.email ? "email-error" : undefined}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@venture.com"
                        className={`w-full px-4 py-3 bg-beige/30 border rounded-xl text-charcoal text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-forest ${fieldErrors.email ? "border-red-500 bg-red-50/20" : "border-beige-dark/70"
                          }`}
                      />
                      {fieldErrors.email && (
                        <p id="email-error" className="text-xs text-red-600 mt-1.5 font-medium flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{fieldErrors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2"
                      >
                        Company / Venture *
                      </label>
                      <input
                        id="company"
                        type="text"
                        required
                        aria-required="true"
                        aria-invalid={!!fieldErrors.company}
                        aria-describedby={fieldErrors.company ? "company-error" : undefined}
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Acme Labs / Stealth"
                        className={`w-full px-4 py-3 bg-beige/30 border rounded-xl text-charcoal text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-forest ${fieldErrors.company ? "border-red-500 bg-red-50/20" : "border-beige-dark/70"
                          }`}
                      />
                      {fieldErrors.company && (
                        <p id="company-error" className="text-xs text-red-600 mt-1.5 font-medium flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{fieldErrors.company}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="website"
                        className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2"
                      >
                        Website <span className="text-muted-grey font-normal">(Optional)</span>
                      </label>
                      <input
                        id="website"
                        type="url"
                        aria-invalid={!!fieldErrors.website}
                        aria-describedby={fieldErrors.website ? "website-error" : undefined}
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        placeholder="acmelabs.com"
                        className={`w-full px-4 py-3 bg-beige/30 border rounded-xl text-charcoal text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-forest ${fieldErrors.website ? "border-red-500 bg-red-50/20" : "border-beige-dark/70"
                          }`}
                      />
                      {fieldErrors.website && (
                        <p id="website-error" className="text-xs text-red-600 mt-1.5 font-medium flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{fieldErrors.website}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* SECTION 02: ABOUT THE BUSINESS */}
                <div className="space-y-6">
                  <div className="border-b border-beige-dark/60 pb-3">
                    <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block">
                      02 / ABOUT THE BUSINESS
                    </span>
                    <h3 className="text-xl font-bold text-charcoal">Stage &amp; Industry Focus</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="startupStage"
                        className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2"
                      >
                        Startup Stage *
                      </label>
                      <select
                        id="startupStage"
                        value={formData.startupStage}
                        onChange={(e) => setFormData({ ...formData, startupStage: e.target.value })}
                        className="w-full px-4 py-3 bg-beige/30 border border-beige-dark/70 rounded-xl text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-forest"
                      >
                        {STAGE_OPTIONS.map((stg) => (
                          <option key={stg} value={stg}>
                            {stg}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="industry"
                        className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2"
                      >
                        Industry *
                      </label>
                      <select
                        id="industry"
                        value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                        className="w-full px-4 py-3 bg-beige/30 border border-beige-dark/70 rounded-xl text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-forest"
                      >
                        {INDUSTRY_OPTIONS.map((ind) => (
                          <option key={ind} value={ind}>
                            {ind}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* SECTION 03: ABOUT THE OPPORTUNITY */}
                <div className="space-y-6">
                  <div className="border-b border-beige-dark/60 pb-3">
                    <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block">
                      03 / ABOUT THE OPPORTUNITY
                    </span>
                    <h3 className="text-xl font-bold text-charcoal">Product Vision &amp; Primary Needs</h3>
                  </div>

                  <div>
                    <label
                      htmlFor="whatBuilding"
                      className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1"
                    >
                      What are you building? *
                    </label>
                    <span className="text-xs text-muted-grey block mb-2">
                      Tell us what the product, business or idea is and who it is for.
                    </span>
                    <textarea
                      id="whatBuilding"
                      required
                      aria-required="true"
                      aria-invalid={!!fieldErrors.whatBuilding}
                      aria-describedby={fieldErrors.whatBuilding ? "whatBuilding-error" : undefined}
                      rows={4}
                      value={formData.whatBuilding}
                      onChange={(e) => setFormData({ ...formData, whatBuilding: e.target.value })}
                      placeholder="We are building an AI-assisted compliance workflow platform for mid-market logistics companies..."
                      className={`w-full px-4 py-3 bg-beige/30 border rounded-xl text-charcoal text-sm resize-none transition-colors focus:outline-none focus:ring-2 focus:ring-forest ${fieldErrors.whatBuilding ? "border-red-500 bg-red-50/20" : "border-beige-dark/70"
                        }`}
                    />
                    {fieldErrors.whatBuilding && (
                      <p id="whatBuilding-error" className="text-xs text-red-600 mt-1.5 font-medium flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{fieldErrors.whatBuilding}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                      What do you need help with? *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="group" aria-label="Services needed">
                      {HELP_OPTIONS.map((opt) => {
                        const isChecked = formData.helpNeeded.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            role="checkbox"
                            aria-checked={isChecked}
                            onClick={() => toggleHelpOption(opt)}
                            onKeyDown={(e) => {
                              if (e.key === " " || e.key === "Enter") {
                                e.preventDefault();
                                toggleHelpOption(opt);
                              }
                            }}
                            className={`flex items-center gap-3 p-3.5 rounded-xl border text-xs font-semibold transition-all text-left focus:outline-none focus:ring-2 focus:ring-forest ${isChecked
                                ? "bg-forest/10 border-forest text-forest font-bold shadow-sm"
                                : "bg-beige/30 border-beige-dark/60 text-charcoal hover:bg-beige/60"
                              }`}
                          >
                            <span
                              className={`w-4 h-4 rounded flex items-center justify-center border text-[10px] font-bold shrink-0 transition-colors ${isChecked
                                  ? "bg-forest text-ivory border-forest"
                                  : "border-beige-dark/80 text-transparent bg-white/60"
                                }`}
                            >
                              ✓
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {fieldErrors.helpNeeded && (
                      <p className="text-xs text-red-600 mt-1.5 font-medium flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{fieldErrors.helpNeeded}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* SECTION 04: PLANNING */}
                <div className="space-y-6">
                  <div className="border-b border-beige-dark/60 pb-3">
                    <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block">
                      04 / PLANNING
                    </span>
                    <h3 className="text-xl font-bold text-charcoal">Budget &amp; Target Timeline</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="budgetRange"
                        className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2"
                      >
                        Budget Range *
                      </label>
                      <select
                        id="budgetRange"
                        value={formData.budgetRange}
                        onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                        className="w-full px-4 py-3 bg-beige/30 border border-beige-dark/70 rounded-xl text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-forest"
                      >
                        {BUDGET_OPTIONS.map((bdg) => (
                          <option key={bdg} value={bdg}>
                            {bdg}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="timeline"
                        className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2"
                      >
                        Timeline *
                      </label>
                      <select
                        id="timeline"
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full px-4 py-3 bg-beige/30 border border-beige-dark/70 rounded-xl text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-forest"
                      >
                        {TIMELINE_OPTIONS.map((tml) => (
                          <option key={tml} value={tml}>
                            {tml}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* SERVER ERROR DISPLAY */}
                {serverError && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3 text-xs" role="alert">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{serverError}</span>
                  </div>
                )}

                {/* SUBMIT BUTTON */}
                <div className="pt-4">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={loading}
                    showArrow={!loading}
                    icon={loading ? <Loader2 className="w-5 h-5 animate-spin" /> : undefined}
                    className="w-full py-4 text-base font-bold shadow-sm"
                  >
                    {loading ? "Starting conversation…" : "Start a Conversation"}
                  </Button>
                  <p className="text-xs text-muted-grey text-center mt-3">
                    By submitting, you agree to share your project outline for qualification purposes.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};
