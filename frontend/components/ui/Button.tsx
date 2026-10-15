"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  showArrow?: boolean;
  children: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: React.MouseEventHandler<any>;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  href,
  showArrow = true,
  children,
  icon,
  className,
  ...props
}) => {
  const baseStyles =
    "group inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-xl";

  const variants = {
    primary:
      "bg-forest text-ivory hover:bg-forest-hover shadow-sm active:scale-[0.99]",
    secondary:
      "bg-beige text-charcoal hover:bg-beige-dark border border-beige-dark/50 active:scale-[0.99]",
    outline:
      "bg-transparent text-charcoal border border-charcoal/20 hover:border-forest hover:text-forest active:scale-[0.99]",
    ghost: "bg-transparent text-charcoal hover:text-forest p-0 border-none",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm gap-2",
    md: "px-6 py-3.5 text-base gap-2.5",
    lg: "px-8 py-4 text-base md:text-lg gap-3",
  };

  const content = (
    <>
      {icon && <span className="transition-transform duration-200 group-hover:scale-110">{icon}</span>}
      <span>{children}</span>
      {showArrow && (
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={props.onClick}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button className={cn(baseStyles, variants[variant], sizes[size], className)} {...props}>
      {content}
    </button>
  );
};
