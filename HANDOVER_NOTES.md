# Proamp Electrical — website handover for Microbite

Prepared 16 November 2026. Source commit: 6354620381d74e37da12ff67a9d6d54df028eca8.

## Purpose and status

This ZIP contains the latest website source for Peter to assess, adapt and quote for deployment to Proamp's existing domain. It includes the premium redesign, smoke alarm landing page, questionnaire and indicative price calculator, enquiry storage and a protected lead inbox. It is a working review build, not a completed migration to Microbite hosting. The existing proampelectrical.com.au domain has not been changed by this handover.

All original tracked source is under `source/`. No dependency folders, Git history, runtime credentials, database contents or customer enquiry records are included. This document takes precedence over the historical launch-status paragraph in `source/CONTENT_NOTES.md`: the current smoke alarm page DOES publish pricing and includes a calculator. The original README is starter documentation rather than a project completion certificate.

## What is included

- Homepage: strong turquoise/navy design, updated founder copy and service coverage including Northern NSW.
- Service pages: residential, commercial/strata, switchboards, lighting and testing/maintenance.
- `/smoke-alarms`: campaign page with prices, questionnaire and callback request.
- `/projects`: illustrative inspiration gallery; generated images are not claims of completed Proamp projects.
- `/privacy`: draft privacy information to review for final hosting and service providers.
- `/leads`: protected enquiry inbox with New, Called, Booked and Closed statuses.
- `/campaign-kit`: draft campaign material; reconcile all messaging with the final offer before advertising.

## Stack and local review

React 19, Vinext/Vite, TypeScript, Tailwind, Cloudflare Worker and D1 database with Drizzle. This is not a WordPress theme or a static HTML upload. Peter should assess whether to deploy this runtime separately or adapt the design and functions to the existing hosting platform.

Prerequisite: Node.js >=22.13.0 and npm. From `source/`:

```sh
npm run install:ci
npm run build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_amazing_nova.sql
npm run dev
```

Apply the migration once to a fresh local database. Read the URL printed by the dev server (default portable port 5173). `npm start` previews the built Worker locally; it does not deploy. A clean checkout defaults to the portable execution profile. The supplied package lock and scripts are retained. This export has not been independently built on Microbite's environment.

For third-party production hosting, provision a real D1 database or port the storage layer. The database ID in `vite.config.ts` is a local placeholder. `.openai/hosting.json` is original Sites platform metadata, not a portable hosting account configuration. Configure production bindings, migration application and deployment under the destination account. Do not deploy against the placeholder database.

## Critical authentication dependency

The current inbox and lead status endpoint use trusted identity headers provided by the ChatGPT Sites gateway, with a runtime `LEADS_OWNER_EMAIL` allowlist. Those headers are NOT proof of identity on an ordinary third-party server. Before external deployment, replace this with genuine server-side authentication and authorisation, or a correctly configured trusted authentication gateway that strips spoofed incoming headers. Protect both `/leads` and `/api/leads`. Do not expose the inbox publicly or rely on merely hiding its navigation link.

The existing personal runtime allowlist and credentials are intentionally not exported. Configure the intended administrator securely in the destination environment. Local simulated sign-in described in the starter README is development-only.

## Smoke alarm estimate and callback workflow

Customer selects state, existing home or new build/major renovation, levels, bedrooms and connecting/exit areas per level, existing hardwired quantity (or unknown), and an optional remote. The calculator suggests a whole-system quantity from those answers. It is an indicative estimate, not a certified assessment of the property's legal minimum or layout. NSW messaging describes voluntary whole-home coverage; do not apply Queensland rules indiscriminately to NSW.

Current Emerald EVO rates including GST:

| Item | Standard-installation rate |
| --- | ---: |
| EVO10RF wireless alarm | $109 |
| EVO24010H hardwired replacement including EVOMOD | $139 |
| Wireless controller | $59 |
| Minimum job total | $249 |

The minimum is a floor on the total, not an additional $249 fee. Example: three wireless + three hardwired + one controller = $803 incl GST. Unknown power supply produces a price range. New builds/major renovations require manual quoting. Final quantity, existing wiring, access, suitability and price require Proamp confirmation.

The shared calculation lives in `app/smoke-alarms/estimate.ts` and runs again server-side. Customer details and answers are submitted to `/api/enquiries` and stored in D1. Submission requests a callback; it does NOT book an appointment or take payment. Proamp calls the customer to confirm the quote and installation time.

## Work to scope before launch

1. Confirm destination hosting approach, cost and responsibility for maintenance/backups.
2. Configure database, real administrator authentication and secure runtime settings.
3. Connect reliable new-enquiry email notifications to admin@proampelectrical.com.au. Notifications are not currently implemented. Quote ServiceM8 integration separately if desired; it is also not connected.
4. Test a real enquiry end to end: mobile questionnaire, server validation, record persistence, notification delivery, admin access and status change. Test failure messages, spam protection and anonymous access restrictions.
5. Confirm final pricing, product details, service suburbs, licences and installation exclusions with Mason. Current business details: 0401 881 025; QLD REC 90399; NSW REC 465877C.
6. Review the calculator assumptions and state-specific compliance copy with Mason before public use. Update deadline-dependent copy after 1 January 2027.
7. Review privacy/consent, retention, product image permissions and factual claims. Add analytics/ad conversion tracking only as agreed; no advertising spend or integrations are configured by this ZIP.
8. Prepare backup/rollback and old-to-new redirects. Preserve business email/DNS records, configure HTTPS, test forms on the final domain, and remove the site's noindex only when ready for public indexing. Check titles, canonical URLs, sitemap and indexing configuration.

## Assets and content

The logo and legacy JPG photos originated from the existing Proamp site. The newer architectural service WEBP images are generated illustrations and must not be represented as actual completed Proamp work. `emerald-evo10rf.webp` is a manufacturer product image; confirm permitted commercial reuse and product specifications before advertising. Competitor sites were design/content-depth references; the Proamp copy is newly written.

The original source is retained intact for technical assessment. Some legacy components and historical notes remain; follow the active route imports and this handover rather than assuming every old component is currently displayed.

## Verification record

The review build previously passed TypeScript/build checks and local enquiry testing, including a $803 six-alarm example, minimum-price and unknown-wiring cases. This handover verifies archive integrity and copies the exact tracked source commit. It does not certify a new host deployment, email delivery, ServiceM8 integration or a customer's installation compliance.
