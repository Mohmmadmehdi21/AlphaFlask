"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MAIN_NAV_ITEMS } from "@/lib/constants/navigation";
import { ContactModal } from "@/components/ui/ContactModal";
import { MobileMenu } from "./MobileMenu";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils/cn";

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 h-[80px] flex items-center transition-all duration-300",
          scrolled
            ? "bg-ivory/90 backdrop-blur-md border-b border-beige-dark/40 shadow-nav"
            : "bg-ivory/60 backdrop-blur-xs"
        )}
      >
        <Container className="flex items-center justify-between">
          {/* Brand Logo */}
          <Logo href="/" />

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-6 xl:gap-7">
            {MAIN_NAV_ITEMS.map((item) => {
              const isExact = pathname === item.href;
              const isParentSection = item.href !== "/" && (pathname === item.href || pathname.startsWith(`${item.href}/`));
              const isActive = isExact || isParentSection;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isExact ? "page" : undefined}
                  className={cn(
                    "text-sm font-medium transition-colors relative py-1 focus:outline-none focus-visible:text-forest",
                    isActive
                      ? "text-forest font-semibold"
                      : "text-charcoal hover:text-forest"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-forest rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Header Primary Action Button */}
          <div className="hidden md:flex items-center ml-2 lg:ml-4">
            <Button
              variant="primary"
              size="sm"
              href="/contact"
              showArrow
              className="h-9 px-4 py-1.5 text-xs sm:text-sm whitespace-nowrap shrink-0"
            >
              Start a Conversation
            </Button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 text-charcoal hover:text-forest focus:outline-none"
            aria-label="Open mobile menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </Container>
      </header>

      {/* Mobile Drawer Navigation */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenContact={() => {
          setMobileMenuOpen(false);
          setContactModalOpen(true);
        }}
      />

      {/* Interactive Contact Form Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </>
  );
};
