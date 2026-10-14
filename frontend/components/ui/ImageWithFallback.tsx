"use client";

import React, { useState, useId } from "react";
import Image, { ImageProps } from "next/image";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface ImageWithFallbackProps extends Omit<ImageProps, "onError"> {
  fallbackSrc?: string;
  fallbackLabel?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  fallbackSrc,
  fallbackLabel,
  className,
  fill,
  width,
  height,
  ...props
}) => {
  const [error, setError] = useState(false);
  const patternId = useId();

  // If source is missing or errored
  if (error || !src) {
    if (fallbackSrc) {
      return (
        <Image
          {...props}
          src={fallbackSrc}
          alt={alt || "Fallback image"}
          fill={fill}
          width={fill ? undefined : width}
          height={fill ? undefined : height}
          className={className}
          onError={() => setError(true)}
        />
      );
    }

    // Graceful SVG placeholder if no fallback image is supplied
    return (
      <div
        className={cn(
          "w-full h-full min-h-[160px] bg-beige/50 border border-beige-dark/60 flex flex-col items-center justify-center p-4 text-center select-none relative overflow-hidden",
          className
        )}
        aria-label={alt || "Image preview placeholder"}
      >
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id={patternId} width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#0F2F26" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${patternId})`} />
          </svg>
        </div>

        <ImageOff className="w-6 h-6 text-forest/40 mb-2" />
        <span className="text-[11px] font-mono font-semibold text-charcoal/70 uppercase tracking-wider">
          {fallbackLabel || alt || "Visual Preview"}
        </span>
      </div>
    );
  }

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={className}
      onError={() => setError(true)}
    />
  );
};
