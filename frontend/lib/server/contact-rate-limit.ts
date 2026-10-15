import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { neon } from "@neondatabase/serverless";
import { getDatabaseUrl } from "@/lib/server/leads";

const DEFAULT_LIMIT = 5;
const DEFAULT_WINDOW_SECONDS = 600;

interface RateLimitRow {
  request_count: number;
  window_start_epoch: number;
}

export interface ContactRateLimitResult {
  allowed: boolean;
  retryAfterSeconds?: number;
}

type SqlClient = ReturnType<typeof neon>;

function positiveIntegerSetting(name: string, fallback: number, maximum: number): number {
  const raw = process.env[name]?.trim();
  if (!raw) return fallback;

  const value = Number(raw);
  if (!Number.isSafeInteger(value) || value < 1 || value > maximum) {
    throw new Error("Invalid contact rate-limit configuration.");
  }
  return value;
}

export function getTrustedContactClientIp(request: Request): string | null {
  if (process.env.VERCEL === "1") {
    // Vercel overwrites this platform header with the originating public IP.
    // Do not fall back to client-controlled forwarding headers.
    const ip = request.headers.get("x-vercel-forwarded-for")?.trim();
    return ip && isIP(ip) ? ip : null;
  }

  // Local requests share one development bucket. Production on an unsupported
  // host fails closed rather than trusting arbitrary X-Forwarded-For values.
  if (process.env.NODE_ENV !== "production") return "local-development";
  return null;
}

export async function consumeContactRateLimit(
  request: Request,
  dependencies: { sql?: SqlClient; secret?: string } = {}
): Promise<ContactRateLimitResult> {
  const clientIp = getTrustedContactClientIp(request);
  if (!clientIp) throw new Error("Trusted client IP unavailable.");

  const databaseUrl = dependencies.secret || getDatabaseUrl();
  const sql = dependencies.sql || neon(databaseUrl);
  const limit = positiveIntegerSetting("CONTACT_RATE_LIMIT_MAX", DEFAULT_LIMIT, 100);
  const windowSeconds = positiveIntegerSetting(
    "CONTACT_RATE_LIMIT_WINDOW_SECONDS",
    DEFAULT_WINDOW_SECONDS,
    86_400
  );
  const clientKey = createHmac("sha256", databaseUrl)
    .update("alphaflask-contact-rate-limit:v1:")
    .update(clientIp)
    .digest("hex");

  const rows = (await sql`
    with expired as (
      delete from public.alphaflask_contact_rate_limits
      where expires_at <= now()
      returning client_key
    ), current_bucket as (
      select to_timestamp(
        floor(extract(epoch from now()) / ${windowSeconds}) * ${windowSeconds}
      ) as window_start
    )
    insert into public.alphaflask_contact_rate_limits (
      client_key, window_start, request_count, expires_at
    )
    select
      ${clientKey},
      current_bucket.window_start,
      1,
      current_bucket.window_start + (${windowSeconds} * interval '2 seconds')
    from current_bucket
    on conflict (client_key, window_start)
    do update set request_count = public.alphaflask_contact_rate_limits.request_count + 1
    returning request_count, extract(epoch from window_start) as window_start_epoch
  `) as unknown as RateLimitRow[];

  const row = rows[0];
  if (!row || !Number.isFinite(Number(row.request_count))) {
    throw new Error("Contact rate-limit storage returned an invalid result.");
  }

  const requestCount = Number(row.request_count);
  if (requestCount <= limit) return { allowed: true };

  const windowEnd = Number(row.window_start_epoch) + windowSeconds;
  return {
    allowed: false,
    retryAfterSeconds: Math.max(1, Math.ceil(windowEnd - Date.now() / 1000)),
  };
}
