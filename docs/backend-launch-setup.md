# AlphaFlask launch backend setup

The current website uses Next.js Route Handlers for its backend. A separate NestJS service is not needed for the current launch scope. The setup uses:

- **Next.js Route Handlers** for contact validation and server-side requests.
- **Neon Postgres** for durable lead storage, accessed with Neon's serverless SQL driver.
- **Resend** for an internal lead alert and a submitter acknowledgement email.
- **Calendly** for discovery-call availability and booking.
- **Vercel** as a deployment option for this Next.js project. Set the project root directory to `frontend`.

## 1. Create Neon storage

1. Create a Neon project and database.
2. Open the Neon SQL Editor and run `frontend/db/migrations/202610140001_create_alphaflask_leads.sql` and `frontend/db/migrations/202610150001_create_contact_rate_limits.sql`.
3. Copy the pooled Postgres connection string from Neon. Keep it private and server-side; configure it as `DATABASE_URL` without a `NEXT_PUBLIC_` prefix.

The website writes leads through its Next.js server route. Database credentials are never sent to the browser.

## 2. Configure Resend notifications

1. Create a Resend account and verify a sender domain/address.
2. Generate an API key with sending permissions.
3. Configure `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `LEAD_NOTIFICATION_EMAIL` in `frontend/.env.local` (and in your production host environment variables):
   - For local development and testing, Resend allows sending from `AlphaFlask Test <onboarding@resend.dev>` to the registered account email (`alphaflaskinfo@gmail.com`).
   - For production, verify your custom domain in the Resend Dashboard and update `RESEND_FROM_EMAIL` to use your verified domain address (e.g., `AlphaFlask <onboarding@yourdomain.com>`).
4. **Local Verification Endpoint:**
   - In development mode (`NODE_ENV !== "production"`), test email dispatch by triggering `GET /api/test-email`.
   - The route dispatches a single test email to `alphaflaskinfo@gmail.com` using the `Resend` SDK and returns the provider-assigned email ID.
   - **Security Guard:** This endpoint is strictly disabled in production environments (`NODE_ENV === "production"` returns HTTP 403 Forbidden). Delete `frontend/app/api/test-email/route.ts` prior to public release once integration is verified.

The lead is persisted to Neon Postgres before email is dispatched. If email delivery is unavailable, the lead remains stored and the route does not claim that an email was sent.

## 3. Configure discovery-call booking

1. Create a Calendly event type for the discovery call and configure its duration and availability.
2. Copy its public HTTPS event URL into `NEXT_PUBLIC_CALENDLY_URL` in local and production environments.
3. Restart/redeploy after changing environment variables. The existing `/book-a-call` page embeds a valid Calendly URL and shows a direct-contact fallback if it is missing.

Calendly handles the booking and calendar invitation. The website should not claim a booking is complete until it receives Calendly's scheduled event message.

## 4. Local configuration

Copy `frontend/.env.example` to `frontend/.env.local` and fill values locally. Do not paste secrets into chat, source code, screenshots, or Git. The `.env.local` file is ignored by Git.

Required to persist contact submissions:

- `DATABASE_URL`
- `CONTACT_RATE_LIMIT_MAX` (optional; defaults to 5 submissions per client per window)
- `CONTACT_RATE_LIMIT_WINDOW_SECONDS` (optional; defaults to 600 seconds)

Required for email notifications:

- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `LEAD_NOTIFICATION_EMAIL`

Required for the embedded scheduler:

- `NEXT_PUBLIC_CALENDLY_URL`

## 5. Deploy and verify

In Vercel, import the repository and set the project Root Directory to `frontend`. Add the production environment variables, deploy, then submit one controlled test lead and complete one Calendly test booking. Delete the test lead from Neon after verification.

The old local JSON lead file is intentionally untouched and is not used by the new contact submission path. Existing records are not automatically imported. If it contains real leads, import them privately into Neon after reviewing the data.

## Launch checklist

- Configure a verified sender domain before expecting email delivery.
- The contact API uses Neon Postgres as its shared atomic rate-limit store (default: 5 requests per client IP per 10 minutes). Apply the contact rate-limit migration before deploying. On Vercel the route requires Vercel's trusted `x-vercel-forwarded-for` client-IP header; missing IP or unavailable rate-limit storage fails closed with HTTP 503. Configure these settings in the production environment only if you need a different limit.
- The hidden contact-form honeypot is checked server-side before persistence and email. It is a supplementary bot signal; it cannot stop a direct API caller that leaves the honeypot empty, so the database-backed rate limit remains active for every POST.
- Back up the Neon database and restrict dashboard access to trusted team members.

---

## Related Documentation

- [`docs/architecture.md`](./architecture.md): Overview of implemented Next.js primitives vs. planned NestJS backend.
- [`docs/setup-guide.md`](./setup-guide.md): Step-by-step developer onboarding and verification guide.
- [`README.md`](../README.md): Repository root documentation and quickstart index.
