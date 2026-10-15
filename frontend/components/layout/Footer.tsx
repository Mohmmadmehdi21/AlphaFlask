import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Github } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/brand/Logo";
import { FOOTER_NAV_GROUPS } from "@/lib/constants/navigation";
import { BRAND } from "@/lib/constants/brand";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal text-ivory pt-16 md:pt-24 pb-12 border-t border-charcoal-light">
      <Container>
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-10 pb-16 border-b border-charcoal-light/60">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <Logo variant="dark" href="/" />
            <p className="text-xs font-mono font-semibold tracking-wider text-sage-light">
              Startup Execution Partner • Build • Brand • Grow
            </p>
            <p className="text-sm text-muted-grey max-w-sm leading-relaxed pt-1">
              {BRAND.subheadline}
            </p>

            <div className="pt-2 flex flex-col gap-3.5 text-xs text-muted-grey">
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-sage shrink-0" />
                <a href={`mailto:${BRAND.contact.email}`} className="hover:text-ivory transition-colors break-all sm:break-normal">
                  {BRAND.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-sage shrink-0" />
                <a href={`tel:${BRAND.contact.phone}`} className="hover:text-ivory transition-colors">
                  {BRAND.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-sage shrink-0" />
                <span>{BRAND.contact.address}</span>
              </div>
            </div>
          </div>

          {/* Nav Columns */}
          {FOOTER_NAV_GROUPS.map((group) => (
            <div key={group.title} className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ivory font-mono">
                {group.title}
              </h3>
              <ul className={group.title === "Navigation" ? "grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm" : "space-y-2.5 text-sm"}>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted-grey hover:text-ivory transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar: Copyright on Left, GitHub & Legal Grouped on Right */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-grey">
          <p suppressHydrationWarning>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={BRAND.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sage-light hover:text-ivory transition-colors font-mono"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Repository</span>
            </a>
            <Link href="/privacy" className="hover:text-ivory transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-ivory transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};
