"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

export interface LogoProps {
  variant?: "light" | "dark" | "icon-only";
  showTagline?: boolean;
  className?: string;
  href?: string;
}

export const LogoSymbol: React.FC<{ className?: string; color?: string }> = ({
  className = "w-6 h-6",
}) => {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M20 6L6 34H14.5L20 23L25.5 34H34L20 6Z"
        fill="currentColor"
      />
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  variant = "light",
  showTagline = true,
  className,
  href = "/",
}) => {
  const isDark = variant === "dark";

  const content = (
    <div className={cn("inline-flex items-center gap-3 group focus:outline-none", className)}>
      {/* Symbol Container */}
      <div
        className={cn(
          "w-9 h-9 rounded-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-105",
          isDark
            ? "bg-ivory text-forest"
            : "bg-forest text-ivory"
        )}
      >
        <LogoSymbol className="w-5 h-5" />
      </div>

      {variant !== "icon-only" && (
        <div className="flex flex-col">
          <span
            className={cn(
              "text-xl md:text-2xl font-bold tracking-tight leading-none",
              isDark ? "text-ivory" : "text-charcoal"
            )}
          >
            Alpha<span className={isDark ? "text-ivory" : "text-forest"}>Flask</span>
          </span>
          {showTagline && (
            <span
              className={cn(
                "text-xs tracking-wider uppercase font-semibold mt-1",
                isDark ? "text-sage-light" : "text-sage"
              )}
            >
              BUILD • BRAND • GROW
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
};
