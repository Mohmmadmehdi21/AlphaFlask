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

async function testE2E() {
  console.log("=== End-to-End Test: Neon Postgres Service ===");
  const port = process.env.PORT || 3001;
  console.log(`1. Submitting lead via POST http://localhost:${port}/api/v1/contact...`);

  const testPayload = {
    name: "Alex Rivera",
    email: "alex.rivera@finflow.test",
    company: "FinFlow Technologies",
    website: "https://finflow.test",
    startupStage: "Seed",
    industry: "B2B SaaS",
    whatBuilding: "Building an automated reconciliation and cash management engine for cross-border SaaS companies.",
    helpNeeded: ["Product Development", "Strategy & Validation"],
    budgetRange: "₹5L – ₹10L",
    timeline: "1–3 months",
  };

  const response = await fetch(`http://localhost:${port}/api/v1/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(testPayload),
  });

  const responseBody = await response.json();
  console.log("API Status:", response.status);
  console.log("API Response:", responseBody);

  if (!response.ok || !responseBody.success || !responseBody.leadId) {
    throw new Error(`API failed to persist lead: ${JSON.stringify(responseBody)}`);
  }

  const leadId = responseBody.leadId;
  console.log(`\n2. Verifying lead ${leadId} directly in Neon Postgres database...`);

  const dbUrl = (process.env.DATABASE_URL || "").trim().replace(/^["']|["']$/g, "");
  const sql = neon(dbUrl);
  const rows = await sql`
    SELECT id, name, email, company, startup_stage, industry, what_building, help_needed, budget_range, timeline, submitted_at
    FROM public.alphaflask_leads
    WHERE id = ${leadId}
  `;

  console.log("Database Query Result:", rows);

  if (rows.length === 0) {
    throw new Error(`Lead ${leadId} not found in Neon database!`);
  }

  const saved = rows[0];
  if (
    saved.name === testPayload.name &&
    saved.email === testPayload.email &&
    saved.company === testPayload.company
  ) {
    console.log("\n>>> SUCCESS: End-to-end verification passed! Data correctly persisted to Neon Lakebase Postgres.");
    await sql`DELETE FROM public.alphaflask_leads WHERE id = ${leadId}`;
    console.log("Cleaned test lead from database.");
  } else {
    throw new Error(`Saved lead data mismatch: ${JSON.stringify(saved)}`);
  }
}

testE2E().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});
