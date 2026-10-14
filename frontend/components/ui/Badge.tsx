import React from "react";
import { cn } from "@/lib/utils/cn";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "default" | "forest" | "sage" | "outline";
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "default",
  className,
  ...props
}) => {
  const variants = {
    default: "bg-beige text-charcoal-light border border-beige-dark/40",
    forest: "bg-forest/10 text-forest border border-forest/20",
    sage: "bg-sage/10 text-sage border border-sage/20",
    outline: "bg-transparent text-muted-grey border border-charcoal/15",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-medium uppercase tracking-wider rounded-md",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
