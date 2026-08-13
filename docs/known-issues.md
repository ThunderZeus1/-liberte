# Known Issues & Recommendations — Liberté Website

## Critical (must fix before launch)

1. **`siteConfig.url` is a placeholder domain** (`lib/site-config.ts:15`,
   `https://www.liberte-travels.example`). This feeds `metadataBase`, Open
   Graph tags, `sitemap.xml`, and `robots.txt`. Set it to the real production
   domain before launch, or social share previews, canonical URLs, and the
   sitemap will all point at a non-resolving example domain.
2. **Placeholder legal pages** (`/privacy`, `/terms`) — both explicitly labeled
   "Placeholder" in the visible page copy. Needs real, reviewed copy before
   launch — the site collects name/phone/email through the inquiry form, so a
   real privacy policy isn't optional in most jurisdictions.
3. **Placeholder stats and testimonials** — `siteConfig.stats` ("XX+ years",
   etc.) and all three entries in `lib/data/testimonials.ts` are marked as
   samples (the UI even shows a "Sample" badge on testimonials). Replace with
   real, permissioned figures/quotes before launch.
4. **Social links are unconfirmed** — `siteConfig.socials` points at bare
   platform homepages, not the business's real handles.

## High

5. **Inquiry leads have no durable storage.** If `RESEND_API_KEY` is missing
   or misconfigured in production, or the Resend API call throws, the lead is
   only ever written to ephemeral server console output (`console.info`) —
   nothing is persisted to a database, file, or queue. A misconfigured deploy
   would silently lose every inquiry with no way to recover them, and the
   visitor would still see a success message (by design, so a transient Resend
   outage doesn't show a false error — but that same design hides a real
   outage too). Recommendation: at minimum, verify `RESEND_API_KEY` is set in
   the production environment before launch and monitor Resend's delivery
   dashboard; longer-term, consider writing accepted inquiries somewhere
   durable (even a simple database table or a logging service with retention)
   so a Resend outage doesn't mean lost leads.
6. **No real rate limiting on `/api/inquiry`.** This audit added a honeypot
   field, which stops unsophisticated bots, but a targeted script can still
   submit repeatedly. True rate limiting was not implemented here because the
   obvious cheap option — an in-memory counter — doesn't work correctly on
   serverless hosts like Vercel (each invocation can land on a different
   instance with its own memory, so the counter doesn't actually limit
   anything, and shipping it would be misleading). If launching on a platform
   without a built-in WAF, consider a real shared store (Vercel Firewall
   rules, Upstash Ratelimit, or similar).

## Medium

7. **Source photography is larger than necessary.** Several files in
   `public/images/` exceed 400–800KB. `next/image` optimizes these per-request
   for visitors, so this isn't a visitor-facing bug, but pre-compressing the
   sources would reduce build/optimization cost. Not done in this pass — no
   quality target was specified and re-encoding without sign-off risks visible
   quality loss on hero/destination imagery that's central to the brand.
8. **Live responsive/device testing wasn't possible in this session** — the
   browser automation tool's viewport resize didn't take effect (confirmed via
   direct JS inspection: `window.innerWidth` never changed from 1280px).
   Responsive correctness was verified by reading every component's Tailwind
   breakpoint classes instead, which is a real but different form of coverage
   than live device testing. If that matters for launch sign-off, it should be
   spot-checked manually in a real browser or a working device lab.
9. **No automated test suite exists** (no unit, integration, or E2E tests in
   the repo). For a project this size, the return on adding one is
   questionable relative to just re-running the manual checklist in
   `docs/qa-report.md` before each deploy — but if the site grows
   (more forms, more logic beyond static content), that calculus changes.

## Not applicable to this project (explicitly out of scope, not overlooked)

The original audit brief assumed an application with a database, user
accounts, and a broader API surface. These don't exist here, so the
corresponding phases produced no findings by design, not by omission:

- **Database audit** — there is no database; all content is static TypeScript
  data files committed to the repo.
- **Authentication/authorization audit** — there is no login, no sessions, no
  user accounts anywhere in the codebase.
- **Load/stress testing (k6, Locust, etc.)** — setting up load-testing
  infrastructure against a single public serverless email endpoint, on
  someone's free-tier Resend account (100 emails/day), would either be
  pointless (hitting a local/static page) or actively harmful (exhausting the
  real email quota / triggering abuse detection on the real inbox). No load
  test was built or run. If genuine capacity planning is needed later, it
  belongs against a disposable staging environment with its own Resend key.
- **CI/CD pipeline** — none exists in the repo (no `.github/workflows`, no
  `vercel.json`). Nothing to audit; add one if/when deploys need gating on
  lint/build passing automatically.

## Low / future enhancement

- Consider adding `alternates.canonical` per page explicitly rather than
  relying solely on `metadataBase` resolution, for extra SEO robustness.
- Consider a lightweight analytics setup (e.g. Vercel Analytics or Plausible)
  — none exists currently, so there's no visibility into real traffic or
  conversion from the inquiry form.
