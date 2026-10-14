/**
 * Testimonials Data Architecture
 * 
 * AlphaFlask maintains an explicit verified-attribution policy:
 * Customer quotes are published only when verified by documented client authorization
 * and authentic project records. Placeholder or unverified testimonials are never published.
 */

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  verified?: boolean;
}

// Zero unverified testimonials are published in accordance with launch readiness standards.
export const TESTIMONIALS_DATA: Testimonial[] = [];
