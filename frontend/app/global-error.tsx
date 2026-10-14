"use client";

import React, { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[AlphaFlask Global Root Error]:", error);

    const isChunkError =
      error?.name === "ChunkLoadError" ||
      error?.message?.toLowerCase().includes("chunk") ||
      error?.message?.toLowerCase().includes("loading chunk");

    if (isChunkError) {
      try {
        const lastReload = sessionStorage.getItem("alphaflask_global_chunk_retry");
        const now = Date.now();
        if (!lastReload || now - parseInt(lastReload, 10) > 15000) {
          sessionStorage.setItem("alphaflask_global_chunk_retry", now.toString());
          window.location.reload();
        }
      } catch {
        // Fallback gracefully
      }
    }
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAF8F4] text-[#1F1F1F] flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full p-8 rounded-3xl bg-white border border-[#E7DED8] text-center space-y-6 shadow-sm">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-[#0F2F26] uppercase tracking-wider block">
              APPLICATION SHELL
            </span>
            <h1 className="text-2xl font-bold text-[#1F1F1F]">Encountered an Interruption</h1>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              We encountered a temporary connection or asset loading issue. Please refresh the page to continue.
            </p>
          </div>

          <div className="flex justify-center gap-3">
            <button
              onClick={() => reset()}
              className="px-5 py-3 rounded-xl bg-[#0F2F26] text-[#FAF8F4] text-xs font-bold hover:bg-[#17473A] transition-colors"
            >
              Refresh Application
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
