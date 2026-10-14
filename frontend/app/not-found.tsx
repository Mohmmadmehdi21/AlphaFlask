import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Compass, ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="pt-28 pb-20 bg-ivory min-h-screen flex items-center">
      <Container>
        <div className="max-w-2xl mx-auto p-8 sm:p-12 md:p-16 rounded-3xl bg-ivory border border-beige-dark/70 shadow-card text-center space-y-6">
          <div className="w-16 h-16 bg-forest/10 text-forest rounded-2xl flex items-center justify-center mx-auto">
            <Compass className="w-8 h-8" />
          </div>

          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-forest uppercase tracking-widest px-3 py-1 rounded bg-sage/15">
              404 — PAGE NOT FOUND
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
              Route Not Found
            </h1>
            <p className="text-sm sm:text-base text-muted-grey leading-relaxed max-w-md mx-auto">
              The page or resource you requested does not exist or has been moved. Explore our core services or return home.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Button variant="primary" href="/" showArrow>
              Return Home
            </Button>
            <Button variant="outline" href="/services">
              Explore Services
            </Button>
            <Button variant="secondary" href="/book-a-call">
              Book a Call
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
