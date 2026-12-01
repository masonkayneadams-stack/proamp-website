# Proamp Electrical website

Next.js (App Router) site for Proamp Electrical, deployed on Vercel.

Pages: home, service pages (`/services/[slug]`), `/smoke-alarms` (prices, questionnaire and estimate calculator), `/projects`, `/privacy`, `/campaign-kit` (internal ad copy draft).

## Enquiries

Both the callback form and the smoke-alarm questionnaire post to `/api/enquiries`. The route validates the input, recalculates the smoke-alarm estimate server-side and **emails** the enquiry to `ENQUIRY_TO_EMAIL` via [Resend](https://resend.com). Nothing is stored on the site. If email sending fails, the customer is asked to call 0401 881 025.

### Environment variables (Vercel → Settings → Environment Variables)

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | API key from Resend |
| `ENQUIRY_TO_EMAIL` | `admin@proampelectrical.com.au` |
| `ENQUIRY_FROM_EMAIL` | e.g. `Proamp Website <website@proampelectrical.com.au>` (domain must be verified in Resend) |

See `.env.example`.

## Local development

Requires Node.js 20.9+.

```sh
npm install
cp .env.example .env.local   # add your Resend key to test sending
npm run dev                  # http://localhost:3000
npm run build
```

## Before public launch

- `app/layout.tsx` sets `robots: noindex` site-wide. Remove it when the site goes live.
- `/campaign-kit` is an internal draft; delete it or keep it unlinked.
- Review pricing, licences, smoke-alarm compliance copy (update after 1 January 2027) and image permissions. See `HANDOVER_NOTES.md` and `CONTENT_NOTES.md`.
- Point the domain at Vercel without disturbing the existing email (MX) records.

The original handover (Cloudflare Worker + D1 version with a lead inbox) was converted to standard Next.js. The lead inbox and database were replaced by email delivery.
