export interface NavItem {
  label: string;
  href: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Packages", href: "/packages" },
  { label: "Process", href: "/process" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];

export const FOOTER_NAV_GROUPS = [
  {
    title: "Navigation",
    links: [
      { label: "Work", href: "/work" },
      { label: "Services", href: "/services" },
      { label: "Packages", href: "/packages" },
      { label: "Process", href: "/process" },
      { label: "Industries", href: "/industries" },
      { label: "Insights", href: "/insights" },
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
      { label: "Book a Call", href: "/book-a-call" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Strategy & Validation", href: "/services/strategy-validation" },
      { label: "Product Design", href: "/services/product-design" },
      { label: "Product Development", href: "/services/product-development" },
      { label: "Brand & Experience", href: "/services/brand-experience" },
      { label: "Growth & Marketing", href: "/services/growth-marketing" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "B2B SaaS", href: "/industries/b2b-saas" },
      { label: "D2C", href: "/industries/d2c" },
      { label: "EdTech / SkillTech", href: "/industries/edtech" },
      { label: "Marketplaces", href: "/industries/marketplace" },
    ],
  },
  {
    title: "Insights",
    links: [
      { label: "Founder Strategy", href: "/insights?category=Founder+Strategy" },
      { label: "Product Design", href: "/insights?category=Design" },
      { label: "Technology", href: "/insights?category=Technology" },
    ],
  },
];
