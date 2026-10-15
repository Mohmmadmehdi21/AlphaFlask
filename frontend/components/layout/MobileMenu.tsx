"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { MAIN_NAV_ITEMS } from "@/lib/constants/navigation";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils/cn";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  onOpenContact,
}) => {
  const pathname = usePathname();

  // Lock body scroll when mobile drawer is active
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed inset-0 z-50 bg-ivory flex flex-col justify-between p-6 sm:p-8"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <div onClick={onClose}>
              <Logo href="/" />
            </div>
            <button
              onClick={onClose}
              className="p-2 text-charcoal hover:text-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-lg"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col gap-5 my-auto">
            {MAIN_NAV_ITEMS.map((item, idx) => {
              const isExact = pathname === item.href;
              const isParentSection = item.href !== "/" && (pathname === item.href || pathname.startsWith(`${item.href}/`));
              const isActive = isExact || isParentSection;
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={isExact ? "page" : undefined}
                    className={cn(
                      "text-2xl font-bold transition-all flex items-center justify-between group py-1",
                      isActive ? "text-forest" : "text-charcoal hover:text-forest"
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowRight
                      className={cn(
                        "w-5 h-5 transition-all text-forest",
                        isActive
                          ? "opacity-100 translate-x-0"
                          : "opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0"
                      )}
                    />
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Bottom Actions */}
          <div className="pt-6 border-t border-beige-dark/50 flex flex-col gap-3">
            <Button
              variant="primary"
              size="lg"
              href="/book-a-call"
              onClick={onClose}
              className="w-full justify-center"
              showArrow
            >
              Book a Discovery Call
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={onOpenContact}
              className="w-full justify-center"
            >
              Start a Conversation
            </Button>
            <div className="text-center text-xs text-muted-grey pt-1 font-mono">
              Kanpur, India • Remote Execution Pod
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
