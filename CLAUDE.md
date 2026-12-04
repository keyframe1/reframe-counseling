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
- JavaScript: none by default. Two small scripts only: the mobile menu (in `Header.astro`) and the scroll reveal (`public/reveal.js`, loaded in `<head>` so its `.js` class is set before first paint). No animation libraries.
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

Header nav (4): About `/about`, What I Help With `/what-i-help-with`, Fees & Insurance `/fees-insurance`, Contact `/contact`, plus the "Book a Free Consultation" button. The logo links to Home `/`. Nav and footer placement come from the `placement` flag in `site.ts` (`header`, `footer`, or `none` for Home).

Footer links: FAQ `/faq`, Your First Session `/first-session`, Intake Paperwork `/intake`, Privacy & HIPAA `/privacy`.

How Therapy Works was merged into About as the "My approach" section (`/about#approach`). `/how-therapy-works` redirects there with a 308 in `vercel.json`. Free Resource `/free-resource` and Resources `/resources` exist in `site.ts` with `launch: false`: don't build routes for them yet.

## Design: Transom

Transom (`d03` in `docs/design-directions.json`) replaced Frame Shop (`d01`) on 2026-12-04, with a visual pass the same day. Melissa hasn't signed off, so expect tweaks after her feedback, and keep the design system swappable through tokens: every color and font in components comes from `src/styles/tokens.css`, so a tweak is a one-file edit. The Frame Shop boards in `docs/design-reference/` are kept for history only.

- Fonts: Gilda Display (400) for h1, h2, the topic names in the editorial lists (h3), large numerals and the logo wordmark. Gantari (400, 500, 600) for everything else: other h3s, body, nav, buttons, labels. Body 18px minimum, line-height 1.6, text max 65ch.
- Colors (d03): ground `#fbf6f2`, ink `#4a2c3a`, muted `#74566a`, accent `#4a2c3a`, line `#ddbfb4`, blush `#f1e2dc` (`--ph`), footer `#4a2c3a` with `#fbf6f2` text. Link `#88554b` (d03's `#8f5a50` darkened to pass 4.5:1 on blush). Muted gilt `--gilt` `#9b7b45` for the fanlight, the photo mat line, the active nav underline and the method path (3:1 on ground and blush).
- Shape: buttons and the menu toggle 6px radius (`--r`). Panels `--r-box`. Photos 4px.
- Fanlight motif: drawn from code in `src/lib/fanlight.ts` (outer semicircle, inner arc at 88%, hub, 7 equal spokes, 1.25px non-scaling stroke in `--gilt`). Used in two places only: inside the logo, and once per page (56px) above the closing call to action. Not in section dividers, not over the hero.
- Logo: an arch-topped door in `--ink` with a small fanlight in the arch and "R" in Gilda Display. `LogoMark.astro` and the favicon (`src/pages/favicon.svg.ts`) use the same geometry. Wordmark in Gilda Display, "Metairie, LA" in Gantari caps, letterspaced 0.08em. Her real logo replaces it later.
- Header: logo left, nav and Book button right in one row from 1200px. Below that, a disclosure Menu button and the Book button stay visible (on phones the Book button gets its own row).
- Home hero: a full-width blush band, text 55% and photo 45%, photo first on phones. Photos are plain rectangles with a thin gilt line offset 14px down and right behind them.
- Page rhythm: content pages are a grid with full-width bands (`.page` in `global.css`). `Section`s alternate ground and blush, padding 64px on phones to 96px on desktop. What I Help With is the exception: an editorial two-column list with hairlines and no bands. Every page ends with `ClosingCta.astro` (fanlight, the consultation line from `site.booking.invite`, the Book button).
- Re-Frame Method: a connected path of five numbered nodes (vertical on phones), step 3 filled blush with a gilt ring, and a return loop labeled "and again". What to expect: a four-column row with hairlines and large numerals. `Topics.astro` turns a "Topic: description" Markdown list into the editorial two-column list, splitting at the colon.
- Motion: the hero settles in on load, and a few things fade up once as they scroll into view (method path and its line drawing, What to expect, topic lists, What I Help With rows). 400 to 700ms, 12px at most, ease-out, nothing loops or parallaxes. Content is fully visible without JS, and under `prefers-reduced-motion` nothing moves.
- Responsive: check at 1440px and 375px.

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
