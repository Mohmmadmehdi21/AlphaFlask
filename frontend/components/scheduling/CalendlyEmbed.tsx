"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Loader2, ExternalLink, AlertCircle, Calendar, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { buildCalendlyUrl, getSchedulingConfig } from "@/lib/scheduling";
import { BRAND } from "@/lib/constants/brand";
import { Button } from "@/components/ui/Button";

interface CalendlyEmbedProps {
  url: string;
  name?: string;
  email?: string;
  leadId?: string;
  onBookingConfirmed?: () => void;
}

export const CalendlyEmbed: React.FC<CalendlyEmbedProps> = ({
  url,
  name,
  email,
  leadId,
  onBookingConfirmed,
}) => {
  const [loading, setLoading] = useState(true);
  const [iframeError, setIframeError] = useState(false);

  const schedulingConfig = getSchedulingConfig();
  const formattedUrl = buildCalendlyUrl(url || schedulingConfig.rawUrl, { name, email, leadId });

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      // Listen specifically for official Calendly scheduling event
      if (e.origin !== "https://calendly.com" && !e.origin.endsWith(".calendly.com")) return;
      if (e.data && (e.data.event === "calendly.event_scheduled" || e.data.event === "calendly.event_type_viewed")) {
        if (e.data.event === "calendly.event_scheduled") {
          if (onBookingConfirmed) {
            onBookingConfirmed();
          }
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [onBookingConfirmed]);

  // HONEST FALLBACK: Shown when Calendly URL is missing or not configured
  if (!schedulingConfig.isConfigured || !url) {
    return (
      <div className="p-8 sm:p-12 rounded-3xl bg-beige/40 border border-beige-dark/60 text-center space-y-6 max-w-2xl mx-auto">
        <div className="w-14 h-14 rounded-2xl bg-forest/10 text-forest flex items-center justify-center mx-auto">
          <Calendar className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block">
            SCHEDULER STATUS: DIRECT CONTACT
          </span>
          <h4 className="text-2xl font-bold text-charcoal">Online Direct Scheduler Offline</h4>
          <p className="text-xs sm:text-sm text-muted-grey leading-relaxed max-w-md mx-auto">
            Our automated calendar widget is currently unconfigured. Don&apos;t worry—our partner leads process all project briefs directly and will follow up with you via email to schedule your discovery call.
          </p>
        </div>

        {email && (
          <div className="p-3.5 rounded-xl bg-ivory border border-beige-dark/70 text-xs font-mono text-charcoal max-w-md mx-auto">
            Logged Contact Email: <strong className="text-forest">{email}</strong>
          </div>
        )}

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={`mailto:${BRAND.contact.email}`}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-forest text-ivory text-xs font-bold hover:bg-forest-hover transition-colors inline-flex items-center justify-center gap-2"
          >
            <Mail className="w-4 h-4" />
            <span>Email Partner Leads Directly</span>
          </a>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-beige/60 text-charcoal border border-beige-dark/70 text-xs font-bold hover:bg-beige-dark/40 transition-colors inline-flex items-center justify-center gap-1.5"
          >
            <span>Update Project Brief</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-beige-dark/70 bg-ivory shadow-card min-h-[650px] flex flex-col">
      {/* Top action bar */}
      <div className="px-6 py-3 bg-beige/40 border-b border-beige-dark/50 flex flex-wrap items-center justify-between text-xs font-mono gap-2">
        <span className="text-forest font-semibold uppercase flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          SCHEDULER PORTAL
        </span>

        <div className="flex items-center gap-4">
          <a
            href={formattedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-muted-grey hover:text-forest transition-colors font-semibold"
          >
            <span>Open Direct Link</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

        </div>
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 pt-12 flex flex-col items-center justify-center bg-ivory/90 backdrop-blur-sm z-10 space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-forest" />
          <span className="text-xs font-mono text-muted-grey uppercase tracking-wider">
            Loading Available Slots…
          </span>
        </div>
      )}

      {/* Embedded Scheduler */}
      <iframe
        src={formattedUrl}
        width="100%"
        height="680"
        frameBorder="0"
        title="Select Discovery Call Slot"
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setIframeError(true);
        }}
        className="w-full flex-1 min-h-[650px]"
      />

      {iframeError && (
        <div className="p-8 text-center space-y-3 bg-red-50 text-red-700">
          <AlertCircle className="w-6 h-6 mx-auto text-red-600" />
          <p className="text-sm font-semibold">Unable to embed scheduling widget directly.</p>
          <a
            href={formattedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-4 py-2 bg-forest text-ivory rounded-lg text-xs font-bold"
          >
            Open Scheduling Link in New Tab
          </a>
        </div>
      )}
    </div>
  );
};
