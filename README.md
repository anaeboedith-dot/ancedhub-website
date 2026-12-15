# Ancedhub Digital website

The ancedhub.com website and its admin dashboard.

- **Website:** Next.js 16, deployed to Cloudflare Workers through OpenNext.
- **Data, sign-in and images:** Supabase project `ancedhub-website` (eu-central-1).
- **Pages:** Home, Solutions, Live demos, Our work, Websites, Insights, About, Book a review, Privacy.
- **Admin:** `/admin` for leads, bookings, content and settings.

## How it fits together

| Part | Where it lives |
|---|---|
| Public pages and admin | `app/` |
| Shared components | `components/` |
| Data access, availability, Markdown | `lib/` |
| Database schema, security rules and functions | `supabase/migrations/` |
| Launch articles and case studies | `content/` (already loaded into the database) |

The site uses only the Supabase publishable key, which is safe to expose. Every write from the public site goes through database functions that validate input, block spam and prevent double bookings. Leads, bookings and subscribers can only be read by signed-in admins, enforced by row level security.

## Deploying

Cloudflare builds and deploys automatically on every push to `main`.

- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`

Public settings (Supabase URL, publishable key, site URL) are in `wrangler.jsonc` and `.env.production`. No secrets are needed.

## Admin access

The first owner account is created at `/admin/setup` using the approved owner email, then activated in the database. After that, setup closes and only `/admin/login` is available.

## Notifications

New leads and bookings can be sent to a webhook (for example a Zapier catch hook) for email alerts, auto-replies and calendar invites. Set the URL in the database table `private.app_config` under the key `notify_webhook_url`.

## Booking standard

The same rules apply to the website, the WhatsApp intake bot and the Google booking link: 30-minute calls, 8am to 10pm Doha time, a 10-minute gap, 4 hours' notice and up to 14 days ahead.

The `edith@ancedhubdigital.com` Google Calendar is the single source of truth for busy times. When someone opens the site (at most every 5 minutes) and once an hour, the database sends a `calendar_sync` event to n8n. n8n reads free/busy times and returns start and end times only, through `sync_calendar_busy`. See `supabase/migrations/004_calendar_sync.sql`.

## Local development

```bash
npm install
npm run dev
```
