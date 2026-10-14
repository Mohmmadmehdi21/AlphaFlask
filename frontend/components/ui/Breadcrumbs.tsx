import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = "" }) => {
  // Normalize items to prevent duplicate Home entries
  const filteredItems = items.filter(
    (item, idx) => !(idx === 0 && (item.href === "/" || item.label.toLowerCase() === "home"))
  );

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center text-xs font-mono text-muted-grey ${className}`}
    >
      <ol className="flex items-center space-x-2 flex-wrap">
        <li>
          <Link
            href="/"
            className="flex items-center gap-1.5 hover:text-forest transition-colors focus:outline-none focus-visible:underline"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>

        {filteredItems.map((item, index) => {
          const isLast = index === filteredItems.length - 1;
          return (
            <li key={item.label} className="flex items-center space-x-2">
              <ChevronRight className="w-3.5 h-3.5 text-sage/50 shrink-0" aria-hidden="true" />
              {isLast || !item.href ? (
                <span className="font-semibold text-forest">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-forest transition-colors focus:outline-none focus-visible:underline"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
