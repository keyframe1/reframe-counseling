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

## Design: Frame Shop

Chosen for the preview (Melissa hasn't picked yet, so keep the design system swappable through tokens). Reference boards: `docs/design-reference/frame-shop-website.html` and `frame-shop-print.html`. Tokens for all 12 directions: `docs/design-directions.json` (Frame Shop is `d01`).

- Fonts: Brygada 1918 (headings, weight 500) and Commissioner (text).
- Colors: wall gray `#dcdcd8` page ground, ink `#2a2826`, muted `#55595e`, slate mat `#8597a8`, walnut `#5a3e2b` (footer `#4e3524`), cream `#fafaf7`, link `#3f5366`. Radius 2px.
- Signature: picture-frame moulding. A walnut border with four mitered tones (`border-color: #6b4a33 #50382a #43301f #5f422e`) around a slate mat, around a cream inner mat with a thin bevel line (`inset 0 0 0 5px #fff, inset 0 0 0 6px #c8c5be`). The hero sits inside one large frame. Photos sit in smaller frames.
- Re-Frame Method: five small framed steps. Step 3 (Re-Frame) gets the gilt finish (`#d1b06c #a9874a #8f7038 #bf9c5c`).
- Logo mark: a small walnut frame with "R" inside. Her real logo replaces it later.
- Motion: one moment only, the hero frame settling in on load (short fade and lift). Nothing else animates. Respect `prefers-reduced-motion`.
- Go past the boards where code allows: better spacing rhythm, responsive frames that scale down cleanly on phones (thinner moulding under 600px), real hover and focus states.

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
