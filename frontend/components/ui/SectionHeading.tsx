import React from "react";
import { cn } from "@/lib/utils/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlightedText?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  darkBg?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  highlightedText,
  description,
  align = "left",
  className,
  darkBg = false,
}) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 mb-12 md:mb-16",
        align === "center" && "items-center text-center max-w-3xl mx-auto",
        align === "left" && "max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-6 bg-sage/60" />
          <span
            className={cn(
              "text-xs md:text-sm font-semibold tracking-wider uppercase",
              darkBg ? "text-sage-light" : "text-forest"
            )}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={cn(
          "text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight",
          darkBg ? "text-ivory" : "text-charcoal"
        )}
      >
        {title}{" "}
        {highlightedText && (
          <span className={darkBg ? "text-sage-light" : "text-forest"}>
            {highlightedText}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={cn(
            "text-base md:text-lg leading-relaxed mt-2",
            darkBg ? "text-beige-light" : "text-muted-grey"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};
