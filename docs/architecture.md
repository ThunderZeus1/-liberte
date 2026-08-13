# Technical Architecture — Liberté Website

## What this is

A marketing / lead-generation website for Liberté Visa Services and Travels (Sri Lanka).
It presents services, destinations, and travel information, and captures inquiries
through a contact form that emails the business inbox. There is no login, no
booking engine, no payments, and no database — every "conversion" is a lead sent
by email for a human to follow up on by phone/WhatsApp.

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.3 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS 4 |
| Animation | Framer Motion (portal intro, nav "lamp" indicator) |
| Icons | lucide-react |
| Email delivery | Resend (`resend` npm package) |
| Language | TypeScript (strict mode) |
| Hosting target | Any Next.js host (Vercel is the path of least resistance; no host-specific APIs are used) |

There is **no database**, **no authentication**, and **no CMS**. All content (services,
destinations, testimonials, travel-info topics, airline names) lives in typed
literal arrays in `lib/data/*.ts`. Editing content means editing those files
and redeploying — there is no admin panel.

## Route map

All routes below are statically pre-rendered at build time except `/api/inquiry`,
which is server-rendered on demand (it has to read the request body).

```
/                     Home
/about                About
/services             Services
/destinations         Destinations
/airlines             Airlines (comparison list, no partnership implied)
/travel-information   Travel info topics
/contact              Contact page + full inquiry form
/privacy              Privacy policy (placeholder — see known-issues.md)
/terms                Terms of use (placeholder — see known-issues.md)
/sitemap.xml          Generated from app/sitemap.ts
/robots.txt           Generated from app/robots.ts, disallows /api/
/icon.svg             Favicon
/api/inquiry          POST — lead-capture endpoint (see below)
```

Every link in `lib/nav-links.ts` (used by the footer) and `lib/tubelight-nav-items.ts`
(used by the floating nav pill) resolves to a real route above — verified by
crawling the whole nav during this audit. There are no dead links or orphaned pages.

## Request flow — inquiry form

```mermaid
sequenceDiagram
    participant U as Visitor (browser)
    participant F as InquiryForm (client component)
    participant A as /api/inquiry (route handler)
    participant R as Resend API
    participant I as Business inbox

    U->>F: Fills form, clicks Send
    F->>F: preventDefault, status = "loading"
    F->>A: POST JSON {name, phone, email, destination, ...}
    A->>A: Validate types, trim, cap lengths
    A->>A: Honeypot check ("company" field)
    alt validation fails
        A-->>F: 400 {error}
        F->>U: Inline error message + WhatsApp fallback link
    else honeypot tripped (bot)
        A-->>F: 200 {success:true} (silently dropped, not sent/logged)
    else valid
        A->>A: console.info("[inquiry]", payload)
        A->>R: resend.emails.send(...) if RESEND_API_KEY set
        R->>I: Delivers formatted HTML email
        A-->>F: 200 {success:true}
        F->>U: "Inquiry received" confirmation + WhatsApp link
    end
```

Two intentional fallbacks: if `RESEND_API_KEY` is not configured, the inquiry is
still accepted and logged to the server console (useful for local dev), just not
emailed. If Resend delivery throws, the request still returns success — a lead
already reached the server logs, so a transient Resend outage doesn't show the
visitor a false error. See `docs/known-issues.md` for the operational risk this
creates (leads have no durable storage of their own).

## Third-party services

| Service | Used for | Where |
|---|---|---|
| Resend | Transactional email for inquiry leads | `app/api/inquiry/route.ts`, key via `RESEND_API_KEY` env var |
| Google Fonts (`next/font/google`) | Fraunces, Plus Jakarta Sans, Archivo Black — self-hosted at build time by Next, no runtime call to Google | `app/layout.tsx` |
| WhatsApp (`wa.me` links) | Direct chat deep links, no API/SDK | `lib/site-config.ts` → `whatsappLink()` |

No analytics, no CMS, no external image host, no ad pixels, no cookie-based
tracking were found anywhere in the codebase.

## Environment variables

Defined in `.env.example` (committed) — copy to `.env.local` (gitignored) for
local development:

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | For email delivery | Without it, inquiries are accepted + logged, not emailed |
| `INQUIRY_TO_EMAIL` | No (defaults to `siteConfig.email`) | Inbox that receives leads |
| `INQUIRY_FROM_EMAIL` | No (defaults to `onboarding@resend.dev`) | Must be a Resend-verified sending domain in production |

No secrets are committed to the repository (verified by pattern search during
this audit).

## Deployment

- **Build:** `npm run build` (Next.js + Turbopack, static export of every page
  except the one API route).
- **Start:** `npm run start` for a Node server, or deploy the `.next` output to
  any Next.js-compatible host.
- **Environments:** the codebase has no environment-specific branching logic
  (no `staging` vs `production` flags) — environment is entirely controlled by
  which env vars are set at deploy time. `siteConfig.url` currently points at a
  placeholder domain (see `docs/known-issues.md`) and must be set to the real
  production domain before launch, since it feeds `metadataBase`, the sitemap,
  and Open Graph tags.
- **CI/CD:** none is configured in this repository (no `.github/workflows`,
  no `vercel.json`). If deploying to Vercel, connecting the repo is sufficient —
  no custom build steps are required.
