import { NextResponse } from "next/server";
import { notifyLead, saveLead, type LeadRecordInput } from "@/lib/server/leads";
import { consumeContactRateLimit } from "@/lib/server/contact-rate-limit";

const ALLOWED_STAGES = [
  "Idea / Pre-Validation",
  "Pre-Seed",
  "Seed",
  "Early Revenue",
  "Growth Stage",
  "Established Business",
  "Other",
];
const ALLOWED_INDUSTRIES = [
  "B2B SaaS",
  "D2C",
  "EdTech / SkillTech",
  "Marketplace / Hyperlocal",
  "Other",
];
const ALLOWED_SERVICES = [
  "Strategy & Validation",
  "Product Design",
  "Product Development",
  "Brand & Experience",
  "Growth & Marketing",
  "Not Sure Yet",
];
const ALLOWED_BUDGETS = [
  "Not decided yet",
  "Under ₹1L",
  "₹1L – ₹3L",
  "₹3L – ₹5L",
  "₹5L – ₹10L",
  "₹10L+",
  "Prefer to discuss",
];
const ALLOWED_TIMELINES = [
  "Exploring / No fixed timeline",
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "6+ months",
];

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function invalid(message: string) {
  return NextResponse.json({ success: false, message }, { status: 400 });
}

export async function POST(request: Request) {
  let rateLimit: Awaited<ReturnType<typeof consumeContactRateLimit>>;
  try {
    rateLimit = await consumeContactRateLimit(request);
  } catch {
    // Fail closed: no database lead write or email side effect if protection
    // cannot identify the client or reach its shared storage.
    return NextResponse.json(
      { success: false, message: "Contact submissions are temporarily unavailable. Please try again shortly." },
      { status: 503, headers: { "Retry-After": "60" } }
    );
  }

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { success: false, message: "Too many submissions. Please try again shortly." },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds || 1) },
      }
    );
  }

  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return invalid("Please submit a valid project brief.");
    }

    const data = body as Record<string, unknown>;
    if (text(data.hp)) {
      // Respond as if accepted so bots don't learn that the honeypot was detected.
      return NextResponse.json({ success: true, message: "Project brief received." });
    }

    const name = text(data.name);
    const email = text(data.email).toLowerCase();
    const company = text(data.company);
    const rawWebsite = text(data.website);
    const startupStage = text(data.startupStage);
    const industry = text(data.industry);
    const whatBuilding = text(data.whatBuilding);
    const helpNeeded = Array.isArray(data.helpNeeded)
      ? data.helpNeeded.filter((item): item is string => typeof item === "string")
      : [];
    const budgetRange = text(data.budgetRange);
    const timeline = text(data.timeline);

    if (name.length < 2 || name.length > 120) return invalid("Please provide a valid full name.");
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return invalid("Please provide a valid work email address.");
    }
    if (!company || company.length > 160) return invalid("Please provide your company or venture name.");

    let website: string | null = null;
    if (rawWebsite) {
      try {
        const parsed = new URL(/^https?:\/\//i.test(rawWebsite) ? rawWebsite : `https://${rawWebsite}`);
        if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Invalid protocol");
        website = parsed.toString();
      } catch {
        return invalid("Please enter a valid website URL or leave it blank.");
      }
    }

    if (!ALLOWED_STAGES.includes(startupStage)) return invalid("Please select a valid startup stage.");
    if (!ALLOWED_INDUSTRIES.includes(industry)) return invalid("Please select a valid industry.");
    if (whatBuilding.length < 10 || whatBuilding.length > 5000) {
      return invalid("Please describe what you are building (10 to 5000 characters).");
    }
    if (
      helpNeeded.length === 0 ||
      helpNeeded.length > ALLOWED_SERVICES.length ||
      helpNeeded.some((service) => !ALLOWED_SERVICES.includes(service)) ||
      new Set(helpNeeded).size !== helpNeeded.length
    ) {
      return invalid("Please select valid areas you need help with.");
    }
    if (!ALLOWED_BUDGETS.includes(budgetRange)) return invalid("Please select a valid budget range.");
    if (!ALLOWED_TIMELINES.includes(timeline)) return invalid("Please select a valid timeline.");

    const lead: LeadRecordInput = {
      name,
      email,
      company,
      website,
      startupStage,
      industry,
      whatBuilding,
      helpNeeded,
      budgetRange,
      timeline,
    };

    // Persistence is required: never acknowledge a submission that was not stored.
    const saved = await saveLead(lead);
    console.info(`[AlphaFlask] Lead ${saved.id} persisted.`);
    await notifyLead(lead, saved.id);

    return NextResponse.json({
      success: true,
      message: "Project brief received successfully. Our team will review your details.",
      leadId: saved.id,
      submittedAt: saved.submitted_at,
    });
  } catch (error) {
    console.error(
      "[AlphaFlask Contact API Error]",
      error instanceof Error ? error.message : "Unexpected error"
    );
    const missingConfiguration = error instanceof Error && error.message === "Lead storage is not configured.";
    return NextResponse.json(
      {
        success: false,
        message: missingConfiguration
          ? "Contact submissions are temporarily unavailable. Please email us directly."
          : "We could not save your project brief. Please try again or email us directly.",
      },
      { status: missingConfiguration ? 503 : 500 }
    );
  }
}
