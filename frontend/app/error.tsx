"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw, Home } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("[AlphaFlask App Error Caught]:", error);

    // Automated Recovery for Webpack / Next.js ChunkLoadError
    const isChunkError =
      error?.name === "ChunkLoadError" ||
      error?.message?.toLowerCase().includes("chunk") ||
      error?.message?.toLowerCase().includes("loading chunk") ||
      error?.message?.toLowerCase().includes("failed to fetch dynamically imported module");

    if (isChunkError) {
      try {
        const lastReload = sessionStorage.getItem("alphaflask_chunk_retry");
        const now = Date.now();
        // Prevent infinite reload loop: only auto-reload once within 15 seconds
        if (!lastReload || now - parseInt(lastReload, 10) > 15000) {
          sessionStorage.setItem("alphaflask_chunk_retry", now.toString());
          console.warn("[ChunkLoadError] New deployment or stale chunk detected. Automatically refreshing page...");
          window.location.reload();
        }
      } catch {
        // Fallback gracefully if sessionStorage is inaccessible
      }
    }
  }, [error]);

  return (
    <div className="pt-32 pb-24 bg-ivory min-h-screen flex items-center justify-center">
      <Container>
        <div className="max-w-xl mx-auto p-8 sm:p-12 rounded-3xl bg-ivory border border-beige-dark/70 shadow-card text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-forest/10 text-forest flex items-center justify-center mx-auto">
            <AlertCircle className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-forest uppercase tracking-widest px-3 py-1 rounded bg-sage/15 inline-block">
              EXPERIENCE RECOVERY
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-charcoal">
              Temporary Resource Interruption
            </h1>
            <p className="text-xs sm:text-sm text-muted-grey leading-relaxed max-w-md mx-auto">
              A network glitch or updated application bundle prevented this view from rendering. Reloading or navigating back will restore your session.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => reset()}
              className="px-5 py-3 rounded-xl bg-forest text-ivory text-xs font-bold hover:bg-forest-hover transition-colors inline-flex items-center gap-2 shadow-sm"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry Action</span>
            </button>
            <Button variant="outline" href="/" showArrow>
              Return Home
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
