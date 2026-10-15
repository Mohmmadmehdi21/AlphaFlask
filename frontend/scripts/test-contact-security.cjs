const assert = require("node:assert/strict");
const fs = require("node:fs");
const Module = require("node:module");
const path = require("node:path");
const test = require("node:test");
const ts = require("typescript");

const frontendRoot = path.resolve(__dirname, "..");

function loadTypeScript(relativePath, mocks) {
  const filename = path.join(frontendRoot, relativePath);
  const source = fs.readFileSync(filename, "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;
  const instance = new Module(filename, module);
  instance.filename = filename;
  instance.paths = Module._nodeModulePaths(path.dirname(filename));
  const originalLoad = Module._load;

  Module._load = function (request, parent, isMain) {
    if (Object.hasOwn(mocks, request)) return mocks[request];
    return originalLoad.call(this, request, parent, isMain);
  };

  try {
    instance._compile(compiled, filename);
    return instance.exports;
  } finally {
    Module._load = originalLoad;
  }
}

function responseJson(body, init = {}) {
  const headers = new Headers(init.headers);
  headers.set("content-type", "application/json");
  return new Response(JSON.stringify(body), { ...init, headers });
}

function buildValidSubmission(overrides = {}) {
  return {
    name: "Test Founder",
    email: "founder@example.test",
    company: "Example Venture",
    startupStage: "Pre-Seed",
    industry: "B2B SaaS",
    whatBuilding: "A test product for isolated contact flow verification.",
    helpNeeded: ["Product Design"],
    budgetRange: "Under ₹1L",
    timeline: "Within 1 month",
    hp: "",
    ...overrides,
  };
}

function loadContactRoute({ rateLimit, rateLimitError } = {}) {
  const calls = { saved: 0, notified: 0, rateChecked: 0 };
  const mocks = {
    "next/server": { NextResponse: { json: responseJson } },
    "@/lib/server/leads": {
      saveLead: async () => {
        calls.saved += 1;
        return { id: "isolated-test-id", submitted_at: "2026-10-15T00:00:00Z" };
      },
      notifyLead: async () => {
        calls.notified += 1;
      },
    },
    "@/lib/server/contact-rate-limit": {
      consumeContactRateLimit: async () => {
        calls.rateChecked += 1;
        if (rateLimitError) throw new Error("simulated store outage");
        return rateLimit || { allowed: true };
      },
    },
  };
  const { POST } = loadTypeScript("app/api/v1/contact/route.ts", mocks);
  return { POST, calls };
}

async function post(handler, payload) {
  return handler(new Request("http://localhost/api/v1/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  }));
}

test("valid submission preserves persistence and notification flow", async () => {
  const { POST, calls } = loadContactRoute();
  const response = await post(POST, buildValidSubmission());
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.success, true);
  assert.equal(calls.rateChecked, 1);
  assert.equal(calls.saved, 1);
  assert.equal(calls.notified, 1);
});

test("invalid input is rejected before persistence or notification", async () => {
  const { POST, calls } = loadContactRoute();
  const response = await post(POST, buildValidSubmission({ email: "invalid" }));
  assert.equal(response.status, 400);
  assert.equal(calls.saved, 0);
  assert.equal(calls.notified, 0);
});

test("honeypot submission gets a generic success without side effects", async () => {
  const { POST, calls } = loadContactRoute();
  const response = await post(POST, buildValidSubmission({ hp: "bot-filled" }));
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.success, true);
  assert.equal(calls.saved, 0);
  assert.equal(calls.notified, 0);
});

test("rate-limited submissions receive 429 and Retry-After before side effects", async () => {
  const { POST, calls } = loadContactRoute({
    rateLimit: { allowed: false, retryAfterSeconds: 23 },
  });
  const response = await post(POST, buildValidSubmission());
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "23");
  assert.equal(calls.saved, 0);
  assert.equal(calls.notified, 0);
});

test("rate-limit storage failure fails closed without exposing details", async () => {
  const { POST, calls } = loadContactRoute({ rateLimitError: true });
  const response = await post(POST, buildValidSubmission());
  const body = await response.json();
  assert.equal(response.status, 503);
  assert.equal(response.headers.get("retry-after"), "60");
  assert.equal(body.message.includes("simulated"), false);
  assert.equal(calls.saved, 0);
  assert.equal(calls.notified, 0);
});

test("only Vercel's validated platform IP is trusted in production", () => {
  const oldVercel = process.env.VERCEL;
  const oldNodeEnv = process.env.NODE_ENV;
  process.env.VERCEL = "1";
  process.env.NODE_ENV = "production";
  const { getTrustedContactClientIp } = loadTypeScript("lib/server/contact-rate-limit.ts", {
    "@neondatabase/serverless": { neon: () => async () => [] },
    "@/lib/server/leads": { getDatabaseUrl: () => "unit-test-database-key" },
  });
  try {
    assert.equal(
      getTrustedContactClientIp(new Request("http://localhost", {
        headers: { "x-vercel-forwarded-for": "203.0.113.10" },
      })),
      "203.0.113.10"
    );
    assert.equal(
      getTrustedContactClientIp(new Request("http://localhost", {
        headers: { "x-forwarded-for": "203.0.113.10" },
      })),
      null
    );
    assert.equal(
      getTrustedContactClientIp(new Request("http://localhost", {
        headers: { "x-vercel-forwarded-for": "attacker-value" },
      })),
      null
    );
  } finally {
    if (oldVercel === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = oldVercel;
    if (oldNodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = oldNodeEnv;
  }
});

test("production on a host without a trusted IP fails closed; local uses one shared dev bucket", () => {
  const oldVercel = process.env.VERCEL;
  const oldNodeEnv = process.env.NODE_ENV;
  const { getTrustedContactClientIp } = loadTypeScript("lib/server/contact-rate-limit.ts", {
    "@neondatabase/serverless": { neon: () => async () => [] },
    "@/lib/server/leads": { getDatabaseUrl: () => "unit-test-database-key" },
  });
  try {
    delete process.env.VERCEL;
    process.env.NODE_ENV = "production";
    assert.equal(
      getTrustedContactClientIp(new Request("http://localhost", {
        headers: { "x-forwarded-for": "203.0.113.10" },
      })),
      null
    );

    process.env.NODE_ENV = "development";
    assert.equal(getTrustedContactClientIp(new Request("http://localhost")), "local-development");
  } finally {
    if (oldVercel === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = oldVercel;
    if (oldNodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = oldNodeEnv;
  }
});

test("shared database increment uses an atomic upsert and stores only an HMAC key", async () => {
  const oldVercel = process.env.VERCEL;
  const oldNodeEnv = process.env.NODE_ENV;
  const oldMax = process.env.CONTACT_RATE_LIMIT_MAX;
  const oldWindow = process.env.CONTACT_RATE_LIMIT_WINDOW_SECONDS;
  process.env.VERCEL = "1";
  process.env.NODE_ENV = "production";
  process.env.CONTACT_RATE_LIMIT_MAX = "5";
  process.env.CONTACT_RATE_LIMIT_WINDOW_SECONDS = "600";
  let sqlText = "";
  let sqlValues = [];
  const sharedCounts = new Map();
  const fakeSql = async (strings, ...values) => {
    sqlText = strings.join("?");
    sqlValues = values;
    const windowStart = Math.floor(Date.now() / 600000) * 600;
    const key = `${values[2]}:${windowStart}`;
    const requestCount = (sharedCounts.get(key) || 0) + 1;
    sharedCounts.set(key, requestCount);
    return [{ request_count: requestCount, window_start_epoch: windowStart }];
  };
  const mocks = {
    "@neondatabase/serverless": { neon: () => fakeSql },
    "@/lib/server/leads": { getDatabaseUrl: () => "unit-test-database-key" },
  };
  const instanceA = loadTypeScript("lib/server/contact-rate-limit.ts", mocks);
  const instanceB = loadTypeScript("lib/server/contact-rate-limit.ts", mocks);

  try {
    const outcomes = [];
    for (let index = 0; index < 6; index += 1) {
      const instance = index % 2 === 0 ? instanceA : instanceB;
      outcomes.push(await instance.consumeContactRateLimit(
        new Request("http://localhost", {
          headers: { "x-vercel-forwarded-for": "203.0.113.10" },
        }),
        { sql: fakeSql, secret: "unit-test-database-key" }
      ));
    }
    assert.deepEqual(outcomes.slice(0, 5).map((result) => result.allowed), [true, true, true, true, true]);
    assert.equal(outcomes[5].allowed, false);
    assert.ok(outcomes[5].retryAfterSeconds >= 1);
    assert.match(sqlText, /on conflict \(client_key, window_start\)/i);
    assert.ok(sqlValues.some((value) => typeof value === "string" && /^[a-f0-9]{64}$/.test(value)));
    assert.equal(sqlValues.includes("203.0.113.10"), false);
  } finally {
    if (oldVercel === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = oldVercel;
    if (oldNodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = oldNodeEnv;
    if (oldMax === undefined) delete process.env.CONTACT_RATE_LIMIT_MAX;
    else process.env.CONTACT_RATE_LIMIT_MAX = oldMax;
    if (oldWindow === undefined) delete process.env.CONTACT_RATE_LIMIT_WINDOW_SECONDS;
    else process.env.CONTACT_RATE_LIMIT_WINDOW_SECONDS = oldWindow;
  }
});

test("Resend success logging does not include the recipient address", () => {
  const source = fs.readFileSync(path.join(frontendRoot, "lib/server/leads.ts"), "utf8");
  assert.doesNotMatch(source, /console\.info\([^\n]*input\.to/);
  assert.match(source, /\[Resend email accepted\] Type:/);
});
