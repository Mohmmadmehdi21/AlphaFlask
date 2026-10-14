"use client";

import React, { useState, useEffect, useRef, useCallback, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, Send, Loader2, Calendar, ArrowRight, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { submitContactForm } from "@/lib/api/contact.api";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  defaultPackage?: string;
}

const STAGE_OPTIONS = [
  "Idea / Pre-Validation",
  "Pre-Seed",
  "Seed",
  "Early Revenue",
  "Growth Stage",
  "Established Business",
  "Other",
];

const SERVICE_OPTIONS = [
  "Strategy & Validation",
  "Product Design",
  "Product Development",
  "Brand & Experience",
  "Growth & Marketing",
  "Not Sure Yet",
];

// Helper to safely listen for searchParams within a Suspense boundary
const SearchParamsListener: React.FC<{
  onParams: (pkg: string | null, svc: string | null) => void;
}> = ({ onParams }) => {
  const searchParams = useSearchParams();

  useEffect(() => {
    const pkg = searchParams?.get("package") || null;
    const svc = searchParams?.get("service") || null;
    onParams(pkg, svc);
  }, [searchParams, onParams]);

  return null;
};

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  defaultService,
  defaultPackage,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    startupStage: "Pre-Seed",
    service: "Strategy & Validation",
    message: "",
    hp: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedLead, setSubmittedLead] = useState<{ leadId?: string; name: string; email: string } | null>(null);

  const firstInputRef = useRef<HTMLInputElement>(null);

  const handleQueryPreselect = useCallback(
    (queryPkg: string | null, querySvc: string | null) => {
      const pkg = defaultPackage || queryPkg;
      const svc = defaultService || querySvc;

      if (pkg === "validate") {
        setFormData((prev) => ({ ...prev, startupStage: "Idea / Pre-Validation", service: "Strategy & Validation" }));
      } else if (pkg === "mvp-launch") {
        setFormData((prev) => ({ ...prev, startupStage: "Pre-Seed", service: "Product Development" }));
      } else if (pkg === "traction") {
        setFormData((prev) => ({ ...prev, startupStage: "Early Revenue", service: "Growth & Marketing" }));
      } else if (pkg === "scale") {
        setFormData((prev) => ({ ...prev, startupStage: "Seed", service: "Product Development" }));
      } else if (svc) {
        const matched = SERVICE_OPTIONS.find((s) => s.toLowerCase().includes(svc.toLowerCase()));
        if (matched) {
          setFormData((prev) => ({ ...prev, service: matched }));
        }
      }
    },
    [defaultPackage, defaultService]
  );

  // Close on Escape key press & body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    setTimeout(() => firstInputRef.current?.focus(), 100);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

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

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = "Please describe what you are building (at least 10 characters).";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validateForm()) return;

    setLoading(true);

    try {
      const res = await submitContactForm({
        name: formData.name,
        email: formData.email,
        company: formData.company,
        startupStage: formData.startupStage,
        industry: "B2B SaaS",
        whatBuilding: formData.message,
        helpNeeded: [formData.service],
        budgetRange: "₹1L – ₹3L",
        timeline: "1–3 months",
        hp: formData.hp,
      });

      setSubmittedLead({
        leadId: res.leadId,
        name: formData.name,
        email: formData.email,
      });
      setSubmitted(true);
    } catch (err: any) {
      setServerError(err.message || "Unable to send brief right now. Please try again or email us directly.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setServerError(null);
    setFieldErrors({});
    setFormData({
      name: "",
      email: "",
      company: "",
      startupStage: "Pre-Seed",
      service: "Strategy & Validation",
      message: "",
      hp: "",
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <Suspense fallback={null}>
            <SearchParamsListener onParams={handleQueryPreselect} />
          </Suspense>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/65 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-2xl bg-ivory rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border border-beige-dark/70 z-10 my-8 max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-muted-grey hover:text-charcoal p-2 rounded-full hover:bg-beige/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="text-center py-8 flex flex-col items-center gap-5">
                <div className="w-16 h-16 bg-forest/10 rounded-full flex items-center justify-center text-forest">
                  <CheckCircle className="w-8 h-8" />
                </div>

                <div className="space-y-2 max-w-md">
                  <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block">
                    BRIEF RECEIVED
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-charcoal" id="modal-title">
                    Conversation Started
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-grey leading-relaxed">
                    Thank you, <strong className="text-charcoal">{submittedLead?.name}</strong>! Our execution leads will review your product brief and follow up via email.
                  </p>
                </div>

                {/* Recommended Next Step Callout */}
                <div className="p-5 rounded-2xl bg-beige/50 border border-beige-dark/60 text-left max-w-md w-full space-y-3">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-forest block">
                    RECOMMENDED NEXT STEP
                  </span>
                  <h4 className="text-sm font-bold text-charcoal">Schedule a 30-Min Discovery Call</h4>
                  <p className="text-xs text-muted-grey leading-relaxed">
                    Pick a time on our calendar to discuss your venture scope directly with a partner lead.
                  </p>
                  <Link
                    href={`/book-a-call?name=${encodeURIComponent(
                      submittedLead?.name || ""
                    )}&email=${encodeURIComponent(
                      submittedLead?.email || ""
                    )}&leadId=${encodeURIComponent(submittedLead?.leadId || "")}`}
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 w-full py-3 bg-forest text-ivory rounded-xl text-xs font-bold hover:bg-forest-hover transition-colors shadow-sm"
                  >
                    <span>Book Discovery Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <button
                  onClick={resetForm}
                  className="px-6 py-2.5 bg-beige/60 text-charcoal border border-beige-dark/70 rounded-xl font-medium hover:bg-beige-dark/40 transition-colors text-xs font-mono"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <span className="text-xs font-mono font-bold tracking-wider text-forest uppercase block mb-1">
                    START A CONVERSATION
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-charcoal tracking-tight" id="modal-title">
                    Let&apos;s build what matters.
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-grey mt-1">
                    Tell us about your venture. One accountable partner team for strategy, design, and product build.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5" noValidate>
                  {/* Honeypot hidden input */}
                  <input
                    type="text"
                    name="hp"
                    value={formData.hp}
                    onChange={(e) => setFormData({ ...formData, hp: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="modal-name" className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1">
                        Your Name *
                      </label>
                      <input
                        ref={firstInputRef}
                        id="modal-name"
                        type="text"
                        required
                        aria-required="true"
                        aria-invalid={!!fieldErrors.name}
                        aria-describedby={fieldErrors.name ? "modal-name-error" : undefined}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className={`w-full px-4 py-3 bg-beige/30 border rounded-xl text-charcoal text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-forest ${
                          fieldErrors.name ? "border-red-500 bg-red-50/20" : "border-beige-dark/70"
                        }`}
                      />
                      {fieldErrors.name && (
                        <p id="modal-name-error" className="text-xs text-red-600 mt-1 font-medium">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="modal-email" className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1">
                        Work Email *
                      </label>
                      <input
                        id="modal-email"
                        type="email"
                        required
                        aria-required="true"
                        aria-invalid={!!fieldErrors.email}
                        aria-describedby={fieldErrors.email ? "modal-email-error" : undefined}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className={`w-full px-4 py-3 bg-beige/30 border rounded-xl text-charcoal text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-forest ${
                          fieldErrors.email ? "border-red-500 bg-red-50/20" : "border-beige-dark/70"
                        }`}
                      />
                      {fieldErrors.email && (
                        <p id="modal-email-error" className="text-xs text-red-600 mt-1 font-medium">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="modal-company" className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1">
                        Company / Venture *
                      </label>
                      <input
                        id="modal-company"
                        type="text"
                        required
                        aria-required="true"
                        aria-invalid={!!fieldErrors.company}
                        aria-describedby={fieldErrors.company ? "modal-company-error" : undefined}
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Acme Labs / Stealth"
                        className={`w-full px-4 py-3 bg-beige/30 border rounded-xl text-charcoal text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-forest ${
                          fieldErrors.company ? "border-red-500 bg-red-50/20" : "border-beige-dark/70"
                        }`}
                      />
                      {fieldErrors.company && (
                        <p id="modal-company-error" className="text-xs text-red-600 mt-1 font-medium">
                          {fieldErrors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="modal-stage" className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1">
                        Startup Stage
                      </label>
                      <select
                        id="modal-stage"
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
                  </div>

                  <div>
                    <label htmlFor="modal-service" className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1">
                      Primary Need
                    </label>
                    <select
                      id="modal-service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 bg-beige/30 border border-beige-dark/70 rounded-xl text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-forest"
                    >
                      {SERVICE_OPTIONS.map((svc) => (
                        <option key={svc} value={svc}>
                          {svc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="modal-message" className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1">
                      What are you building? *
                    </label>
                    <textarea
                      id="modal-message"
                      required
                      aria-required="true"
                      aria-invalid={!!fieldErrors.message}
                      aria-describedby={fieldErrors.message ? "modal-message-error" : undefined}
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe your product vision, target audience, and launch timeline..."
                      className={`w-full px-4 py-3 bg-beige/30 border rounded-xl text-charcoal text-sm resize-none transition-colors focus:outline-none focus:ring-2 focus:ring-forest ${
                        fieldErrors.message ? "border-red-500 bg-red-50/20" : "border-beige-dark/70"
                      }`}
                    />
                    {fieldErrors.message && (
                      <p id="modal-message-error" className="text-xs text-red-600 mt-1 font-medium">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-2.5 text-xs">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-forest text-ivory font-bold text-sm rounded-xl hover:bg-forest-hover transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-forest"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Brief…</span>
                      </>
                    ) : (
                      <>
                        <span>Start a Conversation</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
