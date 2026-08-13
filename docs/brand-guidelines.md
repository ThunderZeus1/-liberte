# Brand & Design System — Liberté

Every value below is extracted directly from the codebase (`app/globals.css`,
`app/layout.tsx`, `lib/site-config.ts`) — nothing here is invented. Where the
codebase itself flags something as a placeholder, that's called out explicitly.

## Logo

- Source file: `public/brand/logo.png` (27KB, background removed, cropped tight
  to the mark), sourced from `public/brand/logo-source.jpeg` (57KB, original).
- Rendered via `components/ui/Logo.tsx` at two sizes: `sm` (40px tall, used in
  the fixed corner `BrandMark`) and `md` (52px tall, used in the portal intro).
- The "LIBERTÉ" wordmark text (where it appears as text rather than the logo
  image) uses a dedicated font — see Typography below — chosen specifically to
  match the logo's blocky sans-serif style.

## Color palette

Defined as Tailwind v4 `@theme` tokens in `app/globals.css`. All contrast ratios
below were computed against WCAG 2.2 formulas as part of this audit (see
`docs/qa-report.md` for the full accessibility section).

| Token | Hex | Role | Contrast vs. paper (#fbf9f5) |
|---|---|---|---|
| `--color-paper` | `#fbf9f5` | Primary background | — |
| `--color-mist` | `#f0eeea` | Secondary/section background | — |
| `--color-ink` | `#1b1d22` | Primary text | 16.0:1 (AAA) |
| `--color-ink-soft` | `#4a4d57` | Secondary/body text | 8.0:1 (AAA) |
| `--color-brand` | `#9e1b1b` | Primary accent (deep red — matches the real logo) | 7.6:1 (AAA) |
| `--color-brand-dark` | `#7a1414` | Brand hover state | — |
| `--color-navy` | `#0e1a33` | Footer / dark CTA sections | — |
| `--color-navy-soft` | `#16274a` | Secondary navy | — |
| `--color-haze` | `#fbeaea` | Icon-badge background (soft red tint) | — |
| `--color-line` | `#e4e1da` | Borders/dividers | — |

White text on navy (`#0e1a33`) measures 17.3:1. Every pairing actually used in
the UI passes WCAG AA comfortably; most pass AAA.

## Typography

Three typefaces, loaded via `next/font/google` in `app/layout.tsx` (self-hosted
at build time, no runtime Google Fonts request):

| Token | Font | Weights loaded | Used for |
|---|---|---|---|
| `--font-display` (Fraunces) | Fraunces, serif | 300, 400, 500, 600, 900 (+ italic) | Headings — italic-light title + black-weight emphasis is the site's signature two-weight headline device (`SectionHeading` component) |
| `--font-sans` (Plus Jakarta Sans) | Plus Jakarta Sans, sans-serif | 400, 500, 600, 700, 800 | Body copy, UI text |
| `--font-logo` (Archivo Black) | Archivo Black | 400 | "LIBERTÉ" wordmark text only — matches the logo's blocky sans, deliberately not reused elsewhere |

Heading scale actually used (via `SectionHeading` and page-level `<h1>`s):
- Hero `<h1>`: `text-5xl` → `sm:text-7xl` → `lg:text-[5.25rem]`, line-height 1.05
- Section `<h1>`/`<h2>`: `text-4xl` → `sm:text-5xl`, line-height 1.08
- Card headings (`<h3>`): `text-lg`–`text-2xl` depending on component
- Body: `text-sm`/`text-base`, line-height "relaxed"
- Eyebrow/label text: `text-xs`, uppercase, letter-spacing `0.22em`

## Spacing & shape

- Page container: `max-w-[1360px]`, horizontal padding `px-6` → `sm:px-8` →
  `lg:px-16` (`components/ui/Container.tsx`).
- Section rhythm: vertical padding `py-24` → `sm:py-32` is the standard section
  spacing throughout every page.
- Radius scale (`--radius-sm` 0.5rem, `--radius-md` 0.875rem, `--radius-lg` 1.5rem,
  `--radius-xl` 2rem) — cards use `lg`, buttons/pills use fully-rounded (`rounded-full`),
  the inquiry form panel uses `xl`.
- Shadow scale: `--shadow-soft-sm/md/lg`, all cool-neutral (`rgba(16,22,38,…)`),
  increasing blur/spread — used consistently for elevation instead of ad hoc
  box-shadows.

## Components (as implemented, not aspirational)

- **Buttons** (`components/ui/Button.tsx`): 4 variants (`primary`, `outline`,
  `outline-light`, `ghost`) × 2 sizes (`md`, `lg`). Works as either a `<Link>`
  or a native `<button>` from one component depending on whether `href` is
  passed. Hover/active states use color shift + `active:scale-[0.98]`; disabled
  state drops opacity and disables pointer events.
- **Cards**: six variants (`ServiceCard`, `DestinationCard`, `ExperienceCard`,
  `ContactCard`, `TestimonialCard`, `TravelInfoCard`), each single-purpose
  rather than one generic configurable card — consistent with the "explicit
  variants over boolean props" pattern.
- **Navigation**: a floating "tubelight" pill (`components/ui/tubelight-navbar.tsx`)
  fixed to the top on desktop and bottom on mobile, with an animated indicator
  under the active route (derived from `usePathname()`, not click-only state,
  so it's correct on refresh/direct load too). Collapses to icon-only on mobile
  (`md:hidden` / `hidden md:inline` split).
- **Reveal** (`components/ui/Reveal.tsx`): the scroll-in-view fade/rise used on
  nearly every section, built on `IntersectionObserver`. Fully disabled under
  `prefers-reduced-motion: reduce` (both the CSS `@media` block in `globals.css`
  and Framer Motion's own reduced-motion handling in the portal intro).
- **Portal intro** (`components/ui/PortalIntro.tsx`): one-time full-screen
  "iris" animation on first visit per browser session, skipped instantly (no
  flash) on repeat visits via a render-blocking inline script that runs before
  React hydrates.

## Known placeholders (do not present as final)

These are already flagged in code comments by whoever built the site — they
are launch blockers, not audit findings:

- `siteConfig.stats` — "XX+ years", "XX+ destinations", "XXXX+ travelers" are
  literal placeholder strings.
- `lib/data/testimonials.ts` — all three testimonials are marked "Placeholder
  Traveler" with a `Badge>Sample</Badge>` shown in the UI itself.
- `siteConfig.socials` — Instagram/Facebook/LinkedIn all point at the bare
  platform homepages, not real handles.
- `siteConfig.url` — set to `https://www.liberte-travels.example`, an
  RFC 2606 example domain, not the real production URL.
- `/privacy` and `/terms` — explicitly labeled "Placeholder policy" / "Placeholder
  terms" in both the visible page copy and code comments.

See `docs/known-issues.md` for the full launch checklist these feed into.
