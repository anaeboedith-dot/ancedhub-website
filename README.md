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

## Local development

```bash
npm install
npm run dev
```
