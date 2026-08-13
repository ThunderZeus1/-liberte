# QA & Audit Report — Liberté Website

Audit date: 2026-08-13. Scope: full-codebase read of every route, component,
and lib file (33 files); live testing in a real Chromium session against the
running dev server; `npm run lint`, `npx tsc --noEmit`, and `npm run build`
before and after fixes; direct `curl` testing of the API route's edge cases.

This was scoped to match the project as it actually is — a static marketing
site with one form endpoint, no database, no auth. Enterprise QA phases that
don't apply here (database audit, load/stress testing infrastructure, CI
pipeline testing) are addressed in `docs/known-issues.md` as "not applicable"
rather than padded out with invented results.

## Bugs found and fixed

### 1. API route crashed (500) on malformed input — fixed
**File:** `app/api/inquiry/route.ts`
`payload.name?.trim()` (and the same for `phone`/`email`/`destination`) assumed
the JSON body's fields were strings, but `request.json()` returns `unknown` data
shaped only by a TypeScript type assertion, not runtime validation. A payload
where `name` was a number, array, or object threw `TypeError: name?.trim is not
a function` inside the handler, producing an unhandled 500 instead of a clean
400. **Confirmed via `curl`** — reproduced before the fix (`HTTP_STATUS:500`,
error visible in the dev server log), and reproduced-fixed after (`HTTP_STATUS:400`
with a normal validation error body).
**Fix:** every field is now passed through `asBoundedString()`, which checks
`typeof value === "string"` before trimming, and enforces a max length per
field. Non-string or oversized fields now fail validation cleanly instead of
crashing the route.

### 2. No spam/bot deterrent on the public lead form — hardened
**Files:** `app/api/inquiry/route.ts`, `components/forms/InquiryForm.tsx`
The inquiry endpoint had no CAPTCHA, no rate limiting, and no honeypot — any
script could POST directly to `/api/inquiry` (confirmed reachable via plain
`curl`, no origin/referrer check). Added a standard honeypot field (`company`,
visually hidden, `tabindex="-1"`, `aria-hidden`): real visitors never see or
fill it; bots that blindly fill every input trip it, and the server silently
returns `{success:true}` without logging or emailing anything — so bots don't
learn to leave it blank. **Verified via `curl`**: a request with `company` set
returns 200 but produces no new `[inquiry]` log line, confirming it doesn't
reach the email/log path.
This is a deterrent, not a hard block — see `docs/known-issues.md` for why
true rate limiting is out of scope for a safe automated fix here (serverless
hosting means an in-memory limiter wouldn't actually work across instances,
and implementing a fake one would be worse than documenting the gap).

### 3. No field-length caps — hardened
**Files:** same as above.
`name`, `phone`, `email`, and `destination` had no length limit at all (only
`message` was truncated to 500 chars, and only when building the email body —
after already being accepted and logged in full). A very large payload would
be accepted, logged, and emailed as-is. Added a 200-char cap on
name/email/destination, 40-char cap on phone/dates/travel-type, matched by
`maxLength` attributes on the corresponding form inputs so real users get
immediate feedback instead of a rejected submission. **Verified via `curl`**
with a 300-char name against the 200-char cap: correctly rejected with 400.

No other functional bugs were found. Everything below passed as-is.

## Functional audit — what was tested

- **Every route** in `lib/nav-links.ts` and `lib/tubelight-nav-items.ts`
  crawled live: Home, About, Services, Destinations, Airlines, Travel
  Information, Contact, Privacy, Terms, plus an intentionally-invalid URL to
  confirm the 404 page. All loaded with zero console errors.
- **Inquiry form**, both variants (`compact` on the homepage hero, `full` on
  `/contact`): filled and submitted end-to-end in the browser: destination,
  name, phone, email, message. Confirmed the loading state (spinner, disabled
  button), the success state (confirmation card + WhatsApp fallback link), and
  cross-checked the server actually received and validated the data via the
  dev server log and direct `curl` requests.
- **Every outbound link** (`tel:`, `mailto:`, WhatsApp `wa.me` deep links,
  social icons) checked against `lib/site-config.ts` — hrefs match the
  configured phone/email/WhatsApp number exactly, and all external links use
  `target="_blank" rel="noopener noreferrer"` (no `window.opener` exposure).
- **Build pipeline**: `npm run lint` (eslint-config-next, flat config) — clean,
  no warnings. `npx tsc --noEmit` (strict mode) — clean. `npm run build` — all
  13 pages + sitemap/robots/icon prerender as static content; only
  `/api/inquiry` is server-rendered, as expected. Re-ran after fixes — still
  clean.
- **Dead/duplicate route check**: every link target in nav, footer, and card
  CTAs resolves to a route that exists; no orphaned pages found.

## Responsive design

Tailwind breakpoint usage was reviewed across every component (all `sm:`/`md:`/
`lg:` class usage read directly, not inferred) — the nav collapses to an
icon-only pill on mobile via a `md:hidden`/`hidden md:inline` split, the
top-right `NavActions` cluster is hidden below `sm:` in favor of the floating
WhatsApp button + the nav's own Contact item, grids step down column counts
per breakpoint consistently (`sm:grid-cols-2 lg:grid-cols-3/4`), and the page
container caps width with responsive padding at every size.

**Caveat, stated plainly:** the browser-automation tool used for this session
could not actually change the rendered viewport (`window.innerWidth` stayed
1280px after every resize attempt, confirmed via direct JS inspection) — so
live testing at 375/768/1024px etc. did not happen, despite being attempted.
Responsive correctness above is based on full static review of the CSS, not
live device testing. If you want that verified live, it needs a session where
viewport resize actually works, or manual testing in a real browser.

## Accessibility

- **Color contrast**: every color pair actually used in the UI was computed
  against the WCAG 2.2 relative-luminance formula (see `docs/brand-guidelines.md`
  for the full table). All pass AA; most pass AAA. No contrast fixes were
  needed.
- **Semantic structure**: one `<h1>` per page (via `SectionHeading`'s `as="h1"`
  prop, used exactly once per page, verified by reading every page file), form
  inputs all have associated `<label htmlFor>` elements, all decorative icons
  carry `aria-hidden="true"`, all interactive icon-only elements (WhatsApp
  button, social icons) have `aria-label`.
- **Keyboard/focus**: a global `:focus-visible` style is defined in
  `globals.css` (2px brand-colored outline), and a "Skip to content" link is
  the first focusable element in `app/layout.tsx`, targeting `#main-content`.
- **Motion**: `prefers-reduced-motion: reduce` is honored in two independent
  places — a global CSS override (`globals.css`) that collapses all
  transitions/animations, and explicit reduced-motion handling in the portal
  intro and WhatsApp button's hover scale.
- **Not verified live**: screen-reader behavior and full keyboard-only
  navigation were not tested with actual assistive tech in this session (no
  screen reader available in this environment) — the structural review above
  is code-level, not a live AT pass.

## Security

- No hardcoded secrets anywhere in the repo (pattern-searched for API keys,
  tokens, passwords) — `RESEND_API_KEY` is read from `process.env` only,
  `.env.local` is gitignored, `.env.example` contains no real values.
- API crash-on-malformed-input and missing spam deterrent — found and fixed,
  see above.
- `/api/` is disallowed in `robots.txt`.
- No SQL injection surface (no database), no XSS surface found in
  user-generated content paths (the one place user input is rendered as HTML —
  the inquiry email body — runs every field through `escapeHtml()` before
  interpolation).
- Full findings and what's deliberately out of scope: `docs/known-issues.md`.

## Performance

- Production build generates static HTML for every page except the one API
  route — no server rendering cost for visitors on any content page.
- Source photography in `public/images/` ranges up to ~860KB
  (`nine-arch-bridge.jpg`). `next/image` is used everywhere images appear
  (auto-resizing, format conversion, lazy loading below the fold), so these
  aren't shipped to visitors at full size — but the source files are larger
  than necessary and worth pre-compressing to reduce optimization cost at
  request time. Noted as a recommendation, not fixed here (no destination
  quality target was specified, and re-encoding photography without sign-off
  risks visible quality loss).
- No stress/load testing was performed. See `docs/known-issues.md` for why.
