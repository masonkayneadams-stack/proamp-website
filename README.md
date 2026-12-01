# Proamp Electrical website

Next.js site for Proamp Electrical, built as a **static export**: `npm run build` produces plain HTML/CSS/JS in `out/` that can be hosted anywhere (existing cPanel hosting, Netlify, Cloudflare Pages, GitHub Pages, Vercel…). No server or database is needed.

Pages: home, service pages (`/services/<slug>/`), `/smoke-alarms/` (prices, questionnaire and estimate calculator), `/projects/`, `/privacy/`, `/campaign-kit/` (internal ad copy draft).

## Enquiries

The callback form and the smoke-alarm questionnaire send enquiries from the visitor's browser to [Web3Forms](https://web3forms.com), which emails them to the address the access key was created for (admin@proampelectrical.com.au). Nothing is stored on the site. Code: `app/enquiry.ts`.

Setup:
1. At web3forms.com, enter admin@proampelectrical.com.au to get an access key (free plan: 250 submissions/month).
2. Put it in `.env.local` as `NEXT_PUBLIC_WEB3FORMS_KEY=...` (or in your host's build environment variables).
3. Rebuild. Without a key, the forms ask visitors to call 0401 881 025.

## Build & run

Requires Node.js 20.9+.

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to out/
```

**GitHub Pages:** every push to `main` builds and deploys automatically (`.github/workflows/deploy.yml`). Live at https://masonkayneadams-stack.github.io/proamp-website/ until a custom domain is set (Settings → Pages → Custom domain); links adjust automatically.

To publish on ordinary hosting, upload the **contents** of `out/` to the site's web root (e.g. `public_html`).

## Before public launch

- `app/layout.tsx` sets `robots: noindex` site-wide. Remove it when the site goes live.
- `/campaign-kit/` is an internal draft; delete it or keep it unlinked.
- Review pricing, licences, smoke-alarm compliance copy (update after 1 January 2027) and image permissions. See `HANDOVER_NOTES.md` and `CONTENT_NOTES.md`.
- When pointing the domain, keep the existing email (MX) records.

History: converted from the original Cloudflare Worker + D1 handover build. The lead inbox and database were replaced by Web3Forms email delivery.
