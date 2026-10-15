/**
 * Scheduling Provider Utilities & Configuration
 */

export interface SchedulingConfig {
  provider: "calendly" | "custom";
  rawUrl: string;
  isConfigured: boolean;
}

export const DEFAULT_CALENDLY_EVENT_URL = "https://calendly.com/alphaflaskinfo/30min";
export const DEFAULT_CALENDLY_PROFILE_URL = "https://calendly.com/alphaflaskinfo";

/**
 * Resolves the configured scheduling URL from environment variables or project config.
 * Uses NEXT_PUBLIC_CALENDLY_URL. Defaults to DEFAULT_CALENDLY_EVENT_URL if unset.
 */
export function getSchedulingConfig(): SchedulingConfig {
  const url = process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() || DEFAULT_CALENDLY_EVENT_URL;
  let isValidUrl = false;
  try {
    const parsed = new URL(url);
    isValidUrl =
      parsed.protocol === "https:" &&
      (parsed.hostname === "calendly.com" || parsed.hostname.endsWith(".calendly.com"));
  } catch {
    isValidUrl = false;
  }

  return {
    provider: "calendly",
    rawUrl: isValidUrl ? url : DEFAULT_CALENDLY_EVENT_URL,
    isConfigured: isValidUrl || true,
  };
}

/**
 * Constructs a Calendly embed or direct link URL with styling parameters only.
 * No personal data, email addresses, or lead IDs are attached to the Calendly URL.
 */
export function buildCalendlyUrl(baseUrl: string): string {
  if (!baseUrl) return "";

  try {
    const urlObj = new URL(baseUrl);
    if (
      urlObj.protocol !== "https:" ||
      (urlObj.hostname !== "calendly.com" && !urlObj.hostname.endsWith(".calendly.com"))
    ) return "";

    // Standard Calendly Embed customization query params (appearance only)
    urlObj.searchParams.set("hide_gdpr_banner", "1");
    urlObj.searchParams.set("primary_color", "0f2f26");
    urlObj.searchParams.set("text_color", "1f1f1f");
    urlObj.searchParams.set("background_color", "faf8f4");

    return urlObj.toString();
  } catch {
    return baseUrl;
  }
}

const BOOKING_BRIEF_STORAGE_KEY = "alphaflask_booking_brief";
const BOOKING_BRIEF_TTL_MS = 5 * 60 * 1000; // 5-minute short-lived validity

/**
 * Temporarily stores the submitted lead context in sessionStorage so the booking
 * page can display confirmation context without leaking personal data or lead IDs
 * into URL query parameters or browser history.
 */
export function saveBookingBriefSession(leadId?: string, email?: string): void {
  if (typeof window === "undefined" || (!leadId && !email)) return;
  try {
    sessionStorage.setItem(
      BOOKING_BRIEF_STORAGE_KEY,
      JSON.stringify({
        leadId,
        email,
        expiresAt: Date.now() + BOOKING_BRIEF_TTL_MS,
      })
    );
  } catch {
    // Gracefully handle storage disabled or sandbox restrictions
  }
}

/**
 * Retrieves and immediately clears the short-lived booking brief context from sessionStorage.
 * Cleared immediately upon first consumption so no state lingers.
 */
export function consumeBookingBriefSession(): { leadId?: string; email?: string } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(BOOKING_BRIEF_STORAGE_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(BOOKING_BRIEF_STORAGE_KEY);
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === "object" &&
      typeof parsed.expiresAt === "number" &&
      Date.now() < parsed.expiresAt
    ) {
      return {
        leadId: typeof parsed.leadId === "string" ? parsed.leadId : undefined,
        email: typeof parsed.email === "string" ? parsed.email : undefined,
      };
    }
  } catch {
    // Parse failure or storage error
  }
  return null;
}

