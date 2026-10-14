# AlphaFlask launch backend setup

The current website uses Next.js Route Handlers for its backend. A separate NestJS service is not needed for the current launch scope. The setup uses:

- **Next.js Route Handlers** for contact validation and server-side requests.
- **Neon Postgres** for durable lead storage, accessed with Neon's serverless SQL driver.
- **Resend** for an internal lead alert and a submitter acknowledgement email.
- **Calendly** for discovery-call availability and booking.
- **Vercel** as a deployment option for this Next.js project. Set the project root directory to `frontend`.

## 1. Create Neon storage

1. Create a Neon project and database.
2. Open the Neon SQL Editor and run `frontend/db/migrations/202610140001_create_alphaflask_leads.sql`.
3. Copy the pooled Postgres connection string from Neon. Keep it private and server-side; configure it as `DATABASE_URL` without a `NEXT_PUBLIC_` prefix.

The website writes leads through its Next.js server route. Database credentials are never sent to the browser.

## 2. Configure Resend notifications

1. Create a Resend account and verify a sender domain/address.
2. Create an API key.
3. Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `LEAD_NOTIFICATION_EMAIL` in `frontend/.env.local` and in production environment settings.

The lead is persisted before email is sent. If email delivery is unavailable, the lead remains stored and the route does not claim that an email was sent.

## 3. Configure discovery-call booking

1. Create a Calendly event type for the discovery call and configure its duration and availability.
2. Copy its public HTTPS event URL into `NEXT_PUBLIC_CALENDLY_URL` in local and production environments.
3. Restart/redeploy after changing environment variables. The existing `/book-a-call` page embeds a valid Calendly URL and shows a direct-contact fallback if it is missing.

Calendly handles the booking and calendar invitation. The website should not claim a booking is complete until it receives Calendly's scheduled event message.

## 4. Local configuration

Copy `frontend/.env.example` to `frontend/.env.local` and fill values locally. Do not paste secrets into chat, source code, screenshots, or Git. The `.env.local` file is ignored by Git.

Required to persist contact submissions:

- `DATABASE_URL`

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
- Add persistent rate limiting/bot protection before public promotion if spam becomes a concern.
- Back up the Neon database and restrict dashboard access to trusted team members.

---

## Related Documentation

- [`docs/architecture.md`](./architecture.md): Overview of implemented Next.js primitives vs. planned NestJS backend.
- [`docs/setup-guide.md`](./setup-guide.md): Step-by-step developer onboarding and verification guide.
- [`README.md`](../README.md): Repository root documentation and quickstart index.
