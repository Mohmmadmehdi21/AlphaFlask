"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Loader2, ExternalLink, AlertCircle, Calendar, Mail, ArrowRight } from "lucide-react";
import { buildCalendlyUrl, getSchedulingConfig, DEFAULT_CALENDLY_EVENT_URL } from "@/lib/scheduling";
import { BRAND } from "@/lib/constants/brand";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
        prefill?: {
          name?: string;
          email?: string;
        };
        utm?: Record<string, string>;
        resize?: boolean;
        inlineStyles?: boolean;
      }) => void;
    };
  }
}

interface CalendlyEmbedProps {
  url?: string;
  name?: string;
  email?: string;
  leadId?: string;
  onBookingConfirmed?: () => void;
}

export const CalendlyEmbed: React.FC<CalendlyEmbedProps> = ({
  url,
  onBookingConfirmed,
}) => {
  const [loading, setLoading] = useState(true);
  const [useIframeFallback, setUseIframeFallback] = useState(false);
  const [iframeError, setIframeError] = useState(false);
  const [containerHeight, setContainerHeight] = useState<string>("700px");
  const containerRef = useRef<HTMLDivElement>(null);

  const schedulingConfig = getSchedulingConfig();
  const targetUrl = url || schedulingConfig.rawUrl || DEFAULT_CALENDLY_EVENT_URL;
  const formattedUrl = buildCalendlyUrl(targetUrl);

  // Responsive default height before Calendly height event fires
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setContainerHeight("950px");
    }
  }, []);

  // Listen for official Calendly scheduling event messages and dynamic page height
  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (typeof e.origin !== "string") return;
      if (e.origin !== "https://calendly.com" && !e.origin.endsWith(".calendly.com")) return;

      if (e.data && typeof e.data === "object") {
        if (e.data.event === "calendly.event_scheduled") {
          if (onBookingConfirmed) {
            onBookingConfirmed();
          }
        } else if (e.data.event === "calendly.page_height" && e.data.payload?.height) {
          const rawHeight = e.data.payload.height;
          const formattedHeight = typeof rawHeight === "number" ? `${rawHeight}px` : String(rawHeight);
          setContainerHeight(formattedHeight);
          setLoading(false);
        } else if (e.data.event === "calendly.event_type_viewed") {
          setLoading(false);
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [onBookingConfirmed]);

  // Load Calendly official embed widget script safely
  useEffect(() => {
    const SCRIPT_ID = "calendly-widget-script";
    const CSS_ID = "calendly-widget-css";

    // Inject stylesheet if not already added
    if (!document.getElementById(CSS_ID)) {
      const link = document.createElement("link");
      link.id = CSS_ID;
      link.href = "https://assets.calendly.com/assets/external/widget.css";
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }

    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    let isMounted = true;

    const initializeCalendly = () => {
      if (!isMounted) return;
      if (window.Calendly && containerRef.current) {
        try {
          containerRef.current.innerHTML = "";
          window.Calendly.initInlineWidget({
            url: formattedUrl,
            parentElement: containerRef.current,
            resize: true,
          });
        } catch {
          setUseIframeFallback(true);
        }
      }
    };

    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      script.onload = () => initializeCalendly();
      script.onerror = () => {
        if (isMounted) {
          setUseIframeFallback(true);
        }
      };
      document.body.appendChild(script);
    } else {
      if (window.Calendly) {
        initializeCalendly();
      } else {
        script.addEventListener("load", initializeCalendly);
      }
    }

    // Safety timeout: If Calendly script is blocked by an adblocker / tracking shield after 3s,
    // seamlessly fall back to responsive iframe so the user can still schedule without friction.
    const fallbackTimer = setTimeout(() => {
      if (isMounted && !window.Calendly) {
        setUseIframeFallback(true);
      }
    }, 3000);

    // Safety timeout to ensure loader dismisses if 3rd-party events are delayed
    const loadingSafetyTimer = setTimeout(() => {
      if (isMounted) {
        setLoading(false);
      }
    }, 2000);

    return () => {
      isMounted = false;
      clearTimeout(fallbackTimer);
      clearTimeout(loadingSafetyTimer);
      if (script) {
        script.removeEventListener("load", initializeCalendly);
      }
    };
  }, [formattedUrl]);

  return (
    <div className="relative w-full max-w-[1000px] mx-auto rounded-2xl overflow-hidden border border-beige-dark/70 bg-ivory shadow-card flex flex-col">
      {/* Top action / status bar */}
      <div className="px-5 sm:px-6 py-3 bg-beige/40 border-b border-beige-dark/50 flex flex-wrap items-center justify-between text-xs font-mono gap-3">
        <span className="text-forest font-semibold uppercase flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>OFFICIAL SCHEDULER</span>
        </span>

        <div className="flex items-center gap-4">
          <a
            href={DEFAULT_CALENDLY_EVENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-forest hover:text-forest-hover font-bold transition-colors"
          >
            <span>Book directly on Calendly →</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Accessible Loading State */}
      {loading && (
        <div
          role="status"
          aria-live="polite"
          className="absolute inset-0 pt-12 flex flex-col items-center justify-center bg-ivory/95 backdrop-blur-sm z-10 space-y-3"
        >
          <Loader2 className="w-8 h-8 animate-spin text-forest" />
          <span className="text-xs font-mono text-muted-grey uppercase tracking-wider">
            Loading scheduling calendar…
          </span>
        </div>
      )}

      {/* Main widget container (used by Calendly script) */}
      {!useIframeFallback ? (
        <div
          ref={containerRef}
          className="calendly-inline-widget w-full transition-[height] duration-200"
          style={{ minWidth: "320px", height: containerHeight }}
        />
      ) : (
        /* Fallback iframe if script is blocked by browser extension */
        <iframe
          src={formattedUrl}
          width="100%"
          style={{ minWidth: "320px", height: containerHeight, border: "none" }}
          title="Select a Discovery Call Slot with AlphaFlask"
          onLoad={() => setLoading(false)}
          onError={() => {
            setLoading(false);
            setIframeError(true);
          }}
          className="w-full transition-[height] duration-200"
        />
      )}

      {/* If iframe also fails or encounters network rejection */}
      {iframeError && (
        <div className="p-8 text-center space-y-4 bg-beige/30 border-t border-beige-dark/60 text-charcoal">
          <AlertCircle className="w-8 h-8 mx-auto text-forest" />
          <div className="space-y-1">
            <h4 className="text-base font-bold text-charcoal">Direct Calendar Link Available</h4>
            <p className="text-xs text-muted-grey max-w-md mx-auto">
              If the interactive frame cannot be displayed in your browser, you can open the official scheduling page directly.
            </p>
          </div>
          <a
            href={DEFAULT_CALENDLY_EVENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-forest text-ivory rounded-xl text-xs font-bold hover:bg-forest-hover transition-colors"
          >
            <span>Book directly on Calendly →</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Footer bar with fallback CTA */}
      <div className="px-6 py-3 bg-beige/20 border-t border-beige-dark/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <span className="text-muted-grey">
          30-minute discovery call • Video meeting via Google Meet
        </span>
        <a
          href={DEFAULT_CALENDLY_EVENT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-forest hover:underline"
        >
          <span>Book directly on Calendly →</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};
