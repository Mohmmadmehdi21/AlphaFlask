/**
 * Scheduling Provider Utilities & Configuration
 */

export interface SchedulingConfig {
  provider: "calendly" | "custom";
  rawUrl: string;
  isConfigured: boolean;
}

/**
 * Resolves the configured scheduling URL from environment variables or project config.
 * Uses NEXT_PUBLIC_CALENDLY_URL. If missing or invalid, marks isConfigured as false.
 */
export function getSchedulingConfig(): SchedulingConfig {
  const url = process.env.NEXT_PUBLIC_CALENDLY_URL || "";
  const trimmed = url.trim();
  let isValidUrl = false;
  try {
    const parsed = new URL(trimmed);
    isValidUrl = parsed.protocol === "https:" &&
      (parsed.hostname === "calendly.com" || parsed.hostname.endsWith(".calendly.com"));
  } catch {
    isValidUrl = false;
  }

  return {
    provider: "calendly",
    rawUrl: trimmed,
    isConfigured: isValidUrl,
  };
}

/**
 * Constructs a prefilled Calendly embed or direct link URL with safe query parameters.
 */
export function buildCalendlyUrl(
  baseUrl: string,
  opts?: { name?: string; email?: string; leadId?: string }
): string {
  if (!baseUrl) return "";

  try {
    const urlObj = new URL(baseUrl);
    if (
      urlObj.protocol !== "https:" ||
      (urlObj.hostname !== "calendly.com" && !urlObj.hostname.endsWith(".calendly.com"))
    ) return "";

    // Standard Calendly Embed customization query params
    urlObj.searchParams.set("hide_gdpr_banner", "1");
    urlObj.searchParams.set("primary_color", "0f2f26");
    urlObj.searchParams.set("text_color", "1f1f1f");
    urlObj.searchParams.set("background_color", "faf8f4");

    if (opts?.name) {
      urlObj.searchParams.set("name", opts.name);
    }
    if (opts?.email) {
      urlObj.searchParams.set("email", opts.email);
    }
    if (opts?.leadId) {
      urlObj.searchParams.set("utm_term", opts.leadId);
    }

    return urlObj.toString();
  } catch {
    return baseUrl;
  }
}
