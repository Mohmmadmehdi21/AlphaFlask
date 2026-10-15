const fs = require("fs");
const path = require("path");
const { neon } = require("@neondatabase/serverless");

// Load .env.local
const envFile = path.join(__dirname, "..", ".env.local");
if (fs.existsSync(envFile)) {
  const envContent = fs.readFileSync(envFile, "utf8");
  for (const line of envContent.split("\n")) {
    const match = line.match(/^\s*([\w_]+)\s*=\s*"?([^"\r\n]+)"?\s*$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2];
    }
  }
}

const dbUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!dbUrl) {
  console.error("Missing DATABASE_URL / DATABASE_URL_UNPOOLED");
  process.exit(1);
}

async function runMigration() {
  console.log("Connecting to Neon Postgres...");
  const sql = neon(dbUrl);

  const migrationFile = path.join(__dirname, "..", "db", "migrations", "202610140001_create_alphaflask_leads.sql");
  const migrationSql = fs.readFileSync(migrationFile, "utf8");

  console.log("Running migration: 202610140001_create_alphaflask_leads.sql");

  // Run the SQL statements
  await sql`create extension if not exists pgcrypto;`;
  await sql`
    create table if not exists public.alphaflask_leads (
      id uuid primary key default gen_random_uuid(),
      name text not null,
      email text not null,
      company text not null,
      website text,
      startup_stage text not null,
      industry text not null,
      what_building text not null,
      help_needed text[] not null default '{}',
      budget_range text not null,
      timeline text not null,
      submitted_at timestamptz not null default now()
    );
  `;
  await sql`
    create index if not exists alphaflask_leads_submitted_at_idx
      on public.alphaflask_leads (submitted_at desc);
  `;
  await sql`
    create table if not exists public.alphaflask_contact_rate_limits (
      client_key text not null,
      window_start timestamptz not null,
      request_count integer not null check (request_count > 0),
      expires_at timestamptz not null,
      primary key (client_key, window_start)
    );
  `;
  await sql`
    create index if not exists alphaflask_contact_rate_limits_expires_at_idx
      on public.alphaflask_contact_rate_limits (expires_at);
  `;

  console.log("Migration executed successfully!");

  // Verify table exists
  const tables = await sql`
    SELECT table_name 
    FROM information_schema.tables 
    WHERE table_schema = 'public';
  `;
  console.log("Public tables in database:", tables);
}

runMigration().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
