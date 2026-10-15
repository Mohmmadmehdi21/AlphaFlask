import { neon } from "@neondatabase/serverless";
import { Resend } from "resend";

export interface LeadRecordInput {
  name: string;
  email: string;
  company: string;
  website: string | null;
  startupStage: string;
  industry: string;
  whatBuilding: string;
  helpNeeded: string[];
  budgetRange: string;
  timeline: string;
}

interface LeadRow {
  id: string;
  submitted_at: string;
}

export function getDatabaseUrl(): string {
  const databaseUrl = process.env.DATABASE_URL?.trim().replace(/^["']|["']$/g, "");
  if (!databaseUrl) {
    throw new Error("Lead storage is not configured.");
  }
  return databaseUrl;
}

export async function saveLead(input: LeadRecordInput): Promise<LeadRow> {
  const sql = neon(getDatabaseUrl());
  const rows = (await sql`
    insert into public.alphaflask_leads (
      name, email, company, website, startup_stage, industry,
      what_building, help_needed, budget_range, timeline
    ) values (
      ${input.name}, ${input.email}, ${input.company}, ${input.website},
      ${input.startupStage}, ${input.industry}, ${input.whatBuilding},
      ${input.helpNeeded}, ${input.budgetRange}, ${input.timeline}
    )
    returning id::text, submitted_at::text
  `) as unknown as LeadRow[];
  const lead = rows[0];
  if (!lead?.id || !lead.submitted_at) {
    throw new Error("Database returned an invalid lead response.");
  }

  return lead;
}

interface ResendEmailInput {
  to: string;
  subject: string;
  text: string;
  type?: "notification" | "acknowledgement";
}

async function sendEmail(input: ResendEmailInput): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim().replace(/^["']|["']$/g, "");
  const from =
    process.env.RESEND_FROM_EMAIL?.trim().replace(/^["']|["']$/g, "") ||
    "AlphaFlask Test <onboarding@resend.dev>";
  if (!apiKey) return false;

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [input.to],
      subject: input.subject,
      text: input.text,
    });

    if (error) {
      console.error("[Resend dispatch failed]:", error.name, error.message);
      return false;
    }

    console.info(`[Resend email accepted] Type: ${input.type || "email"}, ID: ${data?.id || "unknown"}`);
    return true;
  } catch (err) {
    console.error("[Resend dispatch error]:", err instanceof Error ? err.message : "Unknown error");
    return false;
  }
}

export async function notifyLead(input: LeadRecordInput, leadId: string): Promise<void> {
  const notificationEmail =
    process.env.LEAD_NOTIFICATION_EMAIL?.trim().replace(/^["']|["']$/g, "") || "alphaflaskinfo@gmail.com";
  const apiKey = process.env.RESEND_API_KEY?.trim().replace(/^["']|["']$/g, "");

  if (!apiKey) {
    console.warn(`[Lead notification skipped] Configuration is incomplete for ${leadId}.`);
    return;
  }

  const ownerEmail = sendEmail({
    to: notificationEmail,
    subject: `New AlphaFlask project brief: ${input.company}`,
    text: [
      `Lead ID: ${leadId}`,
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      `Company: ${input.company}`,
      `Website: ${input.website || "Not provided"}`,
      `Startup stage: ${input.startupStage}`,
      `Industry: ${input.industry}`,
      `Help needed: ${input.helpNeeded.join(", ")}`,
      `Budget: ${input.budgetRange}`,
      `Timeline: ${input.timeline}`,
      "",
      "What they are building:",
      input.whatBuilding,
    ].join("\n"),
    type: "notification",
  });

  const acknowledgementEmail = sendEmail({
    to: input.email,
    subject: "We received your AlphaFlask project brief",
    text: [
      `Hi ${input.name},`,
      "",
      "Thanks for sharing your project brief with AlphaFlask. We have received it and will review the details.",
      "",
      "If you would like to schedule a discovery call, you can use the booking page on our website.",
      "",
      "AlphaFlask",
    ].join("\n"),
    type: "acknowledgement",
  });

  const results = await Promise.allSettled([ownerEmail, acknowledgementEmail]);
  const allSent = results.every((result) => result.status === "fulfilled" && result.value);
  if (!allSent) {
    // The lead is already safely persisted; email failure must not discard it.
    console.warn(`[Lead notification incomplete] Check Resend configuration for ${leadId}.`);
  }
}
