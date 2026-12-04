# Re-Frame Counseling website

Marketing site for Re-Frame Counseling, the therapy practice of Melissa Robles, M.Ed., LPC, in Metairie, Louisiana. Domain: re-framecounseling.com (not pointed here yet). Built and maintained by Anthony (Attested / Verifore Technologies).

## Status

Preview phase. The site deploys to a Vercel URL so Melissa can review it. It must not be indexed by search engines until launch: `PUBLIC_SITE_INDEXABLE` stays unset (false) until Anthony flips it on launch day.

## Stack

- Astro (current stable), TypeScript strict. No `any`.
- Fully static output (`output: "static"`). No database, no auth, no server endpoints, no Supabase.
- Page copy lives in an Astro content collection: `src/content/pages/*.mdx` (via `@astrojs/mdx`), split from `content/copy.md`. Shared facts (phone, address, hours, license, insurance list, booking link, page titles) live in `src/content/site.ts` and are imported, never retyped.
- Styling: CSS custom properties in `src/styles/tokens.css` plus scoped `<style>` in `.astro` components. No Tailwind. Components never hard-code colors or font names.
- Fonts: self-hosted through Fontsource (`@fontsource/brygada-1918`, `@fontsource/commissioner`). No Google Fonts requests at runtime.
- JavaScript: none by default. A component ships JS only when it needs it (the mobile menu), and stays small.
- Hosting: Vercel (static). Security headers in `vercel.json`. DNS at GoDaddy (untouched until launch).
- Analytics: Vercel Web Analytics only (`@vercel/analytics`).
- Later: Keystatic as an editor so Melissa can change hours, insurance and wording herself. Keep content in the collection format Keystatic reads (Markdown/MDX with frontmatter) so it can be added without restructuring.

## Rules that don't bend

- The site collects no health information. No contact form at launch, no intake forms, no symptom questions. Booking and intake happen in Headway.
- No Meta, Google Ads, TikTok or other tracking pixels or tag managers. No Google Analytics, no Microsoft Clarity. Tracking code on a therapy site can count as sharing health information.
- No embedded third-party widgets (Headway, maps, video). Link out instead.
- The crisis line (988) appears in the footer of every page.
- The Good Faith Estimate notice stays on Fees & Insurance and is summarized in the footer.
- Real photos only. Until Melissa's photos arrive, use framed placeholders labeled "Example photo". Never AI-generated people, offices or testimonials. No testimonials at all.
- Name, address and phone come from `site.ts` everywhere.
- Booking buttons say "Book a Free Consultation" and go to `site.booking.url` (Headway, free 15-minute consultation).

## Content

`content/copy.md` is a snapshot of the Claude Doc "Re-Frame Counseling Website Copy", which stays the source of truth. Don't reword copy in code. Any new copy (alt text, labels, error pages) follows the project's writing standards: no em dashes, plain words, contractions, no hype, no made-up facts, lists only for real lists.

## Pages

Header nav (7): Home `/`, About `/about`, What I Help With `/what-i-help-with`, How Therapy Works `/how-therapy-works`, Fees & Insurance `/fees-insurance`, FAQ `/faq`, Contact `/contact`, plus the "Book a Free Consultation" button.

Footer links: Your First Session `/first-session`, Intake Paperwork `/intake`, Privacy & HIPAA `/privacy`. Free Resource `/free-resource` and Resources `/resources` exist in `site.ts` with `launch: false`: don't build routes for them yet.

## Design: Transom

Transom (`d03` in `docs/design-directions.json`) replaced Frame Shop (`d01`) on 2026-12-04. Melissa hasn't signed off, so expect tweaks after her feedback, and keep the design system swappable through tokens: every color and font in components comes from `src/styles/tokens.css`, so a tweak is a one-file edit. The Frame Shop boards in `docs/design-reference/` are kept for history only.

- Fonts: Gilda Display (400) for h1 and h2 only. Gantari (400, 500, 600) for h3, body, nav, buttons and labels. Body 18px minimum, line-height 1.6. The logo wordmark also uses Gilda Display.
- Colors (d03): ground `#fbf6f2`, ink `#4a2c3a`, muted `#74566a`, accent `#4a2c3a`, line `#ddbfb4`, tint `#f1e2dc`, footer `#4a2c3a` with `#fbf6f2` text. Link `#88554b` (d03's `#8f5a50` darkened to pass 4.5:1 on the tint). Muted gilt `#9b7b45` for the fanlight strokes (3:1 on the ground and tint).
- Shape: pill buttons (`--r: 999px`), soft rounded panels (`--r-box`, `--r-lg` for the hero).
- Signature: the transom fanlight (`Fanlight.astro`), a thin half-circle arch with radiating glazing bars in muted gilt, inline SVG. Large above the hero photo, small as the divider at the top of each `Section`. Keep it subtle.
- `Frame.astro` is now a soft panel (surface or tint), kept under the same name so imports didn't change.
- Re-Frame Method: five small panels. Step 3 (Re-Frame) gets a gilt border on the tint.
- Logo mark: a small arched window with "R" inside. Her real logo replaces it later.
- Motion: one moment only, the hero panel settling in on load (short fade and lift). Nothing else animates. Respect `prefers-reduced-motion`.
- Responsive: check at 375px. On phones the hero photo comes first with a smaller fanlight.

## Search and AI visibility

- Each page's `<title>` and meta description come from `pages` in `site.ts`, through one `BaseLayout.astro`. While not indexable, every page gets `<meta name="robots" content="noindex, nofollow">`.
- JSON-LD from `src/lib/schema.ts`: practice and person in the root layout, FAQPage on `/faq`.
- `@astrojs/sitemap` for the sitemap, and a `robots.txt` endpoint that disallows everything until indexable.
- `public/llms.txt` stays in sync with `site.ts`.
- All copy server-rendered.

## Accessibility

WCAG 2.2 AA. Visible keyboard focus, 4.5:1 text contrast, `prefers-reduced-motion` respected, headings in order, a skip link, phone and email as tappable links with the text visible.

## Working style

- Specification-driven, surgical changes, no scope creep.
- Manual browser check (desktop and phone) is the definition of done.
- Record decisions with their reason in `docs/decisions.md`.
