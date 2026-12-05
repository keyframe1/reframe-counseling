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
- JavaScript: none by default. Five small scripts only: the header (mobile menu and the scrolled state, in `Header.astro`), the scroll reveal (`public/reveal.js`, loaded in `<head>` so its `.js` and `.io` classes are set before first paint), the footer's share link (`Footer.astro`: the device share sheet, or copy the address; a plain link to Home without JS), the phone bottom bar's timing (`MobileBar.astro`) and the method's traveling dot (`MethodSteps.astro`). No animation libraries.
- Hosting: Vercel (static). Security headers in `vercel.json`. DNS at GoDaddy (untouched until launch).
- Analytics: Vercel Web Analytics only (`@vercel/analytics`).
- Later: Keystatic as an editor so Melissa can change hours, insurance and wording herself. Keep content in the collection format Keystatic reads (Markdown/MDX with frontmatter) so it can be added without restructuring.

## Rules that don't bend

- The site collects no health information. No contact form at launch, no intake forms, no symptom questions. Booking and intake happen in Headway.
- No Meta, Google Ads, TikTok or other tracking pixels or tag managers. No Google Analytics, no Microsoft Clarity. Tracking code on a therapy site can count as sharing health information.
- No embedded third-party widgets (Headway, maps, video). Link out instead.
- The crisis line (988) appears in the footer of every page.
- The full Good Faith Estimate notice stays on Fees & Insurance (`#good-faith-estimate`), and the footer's bottom bar links to it.
- Real photos only. Until Melissa's photos arrive, use framed placeholders labeled "Example photo". Never AI-generated people, offices or testimonials. No testimonials at all.
- Name, address and phone come from `site.ts` everywhere.
- Booking buttons say "Book a free consultation", in sentence case like all UI copy (DESIGN.md Standards), and go to `site.booking.url` (Headway, free 15-minute consultation) in the same tab. Each Book link carries visually hidden text "(opens Headway)" (`site.booking.leaves`). The one exception is the phone bottom bar, where space allows only "Book" (its accessible name is the full label).

## Content

`content/copy.md` is a snapshot of the Claude Doc "Re-Frame Counseling Website Copy", which stays the source of truth. Don't reword copy in code. Any new copy (alt text, labels, error pages) follows the project's writing standards: no em dashes, plain words, contractions, no hype, no made-up facts, lists only for real lists.

## Pages

Header nav (4): About `/about`, What I Help With `/what-i-help-with`, Fees & Insurance `/fees-insurance`, Contact `/contact`, plus the "Book a free consultation" button. The logo links to Home `/`. Nav and footer placement come from the `placement` flag in `site.ts` (`header`, `footer`, or `none` for Home).

Footer links: FAQ `/faq`, Your First Session `/first-session`, Intake Paperwork `/intake`, Privacy & HIPAA `/privacy`.

How Therapy Works was merged into About as the "My approach" section (`/about#approach`). `/how-therapy-works` redirects there with a 308 in `vercel.json`. Free Resource `/free-resource` and Resources `/resources` exist in `site.ts` with `launch: false`: don't build routes for them yet.

## Design: Transom

UI/UX standards live in DESIGN.md. Read it before any visual change, and run /impeccable audit and /web-interface-guidelines after one.

Transom (`d03` in `docs/design-directions.json`) replaced Frame Shop (`d01`) on 2026-12-04, with a visual pass the same day. Melissa hasn't signed off, so expect tweaks after her feedback, and keep the design system swappable through tokens: every color and font in components comes from `src/styles/tokens.css`, so a tweak is a one-file edit. The Frame Shop boards in `docs/design-reference/` are kept for history only.

- Fonts: Gilda Display (400) for h1, h2, the topic names in the editorial lists (h3), the pull quote, large numerals and the logo wordmark, and only at 28px and up (the wordmark is the exception). Gantari (400, 500, 600) for everything else: other h3s, body, nav, buttons, labels. Body 18px minimum, line-height 1.6, text max `--measure` (34em, about 66 characters).
- Colors (d03): ground `#fbf6f2`, ink `#4a2c3a`, muted `#74566a`, accent `#4a2c3a`, line `#ddbfb4`, blush `#f1e2dc` (`--ph`), footer `#4a2c3a` with `#fbf6f2` text. Link `#88554b` (d03's `#8f5a50` darkened to pass 4.5:1 on blush). Muted gilt `--gilt` `#9b7b45` for the fanlight, the photo mat line, the active nav underline and the method path (3:1 on ground and blush).
- Shape: buttons and the menu toggle 6px radius (`--r`). Panels `--r-box`. Photos 4px.
- Fanlight motif: drawn from code in `src/lib/fanlight.ts`. "full" (closing call to action, 96px): double outer arch, inner arch, hub with a second ring, 7 equal spokes ending in small bosses, and tinted glass panes (`--glass-blush`, `--glass-gold`, `--glass-plum` at `--glass-opacity`) under gilt leading. "mark" (logo and favicon): the door's arch plus a gilt arch inside it, spokes and soft panes. Not in section dividers, not over the hero.
- Logo: an arch-topped door in `--ink` with the "mark" fanlight and "R" in Gilda Display. `LogoMark.astro` (with `tone="light"` for the footer) and the favicon (`src/pages/favicon.svg.ts`) share the geometry. Wordmark in Gilda Display, "Metairie, LA" in Gantari caps, letterspaced 0.08em. Her real logo replaces it later.
- Header: sticky, 88px on desktop shrinking to 68px after 80px of scrolling (no shrink under reduced motion), `--bg` at 92% with a light blur, 1px gilt hairline below. Logo left, nav and an outlined (`quiet`) Book button right in one row from 1200px, so the page's own filled button is the only one in view; nav underlines grow from the center in gilt. Below 1200px a disclosure Menu button; below 768px the Book button moves to the bottom bar.
- Phone bottom bar (`MobileBar.astro`, under 768px): Book and Call, hidden while the menu is open; the footer gets matching bottom padding. With JS it waits until no filled Book button in the page is in view (on Home, the hero's button), and pages without a hero button also wait for 200px of scroll. One filled button per screen view, including sticky bars. Without JS it's always visible.
- Footer: crisis note first (no box, a gilt rule on the left, full-strength text), then three columns (brand, contact and social icons; Pages; name and license), then a bottom bar (copyright, Louisiana only, Good Faith Estimate link). Social icons are inline Simple Icons SVGs in `SocialIcon.astro`.
- Home hero: a full-width blush band with a static light layer (warm shafts from the top left plus faint paper grain, `--light-shafts`, `--grain`), her name line in the label style, the h1 (`--fs-hero`, leading 1.02) and intro, the Book button and an "or call" link. Text in columns 1 to 7, photo in 8 to 12, hanging 48px (`--hero-overlap`) below the band on desktop with her name under it on the ground. Photo first on phones, at 180px, without the caption. Photos are plain rectangles with a thin gilt line offset 14px down and right behind them and a gilt keyline 6px inside the edge.
- Home sections: What brings people here (`Topics`), a compact Re-Frame Method path (`<MethodSteps compact>`, names only, linking to `/about#approach`), a pull quote (`PullQuote.astro`, "You set the pace, and there's no need to share everything at once." from About), Fees & insurance beside Visit (`Columns`, `Directions` builds a plain Google Maps link from `site.ts`), Good to know. The consultation offer appears twice on Home: the hero and the closing block.
- Grid and page rhythm: content pages use the 12-column grid (`--grid-page` and `--grid-12` in `tokens.css`, `.page` and `.section` in `global.css`). `Section` puts a leading h2 in columns 1 to 4 and the rest in 5 to 12 (no eyebrow labels above headings); `layout="stack"` keeps the heading above for the topic and fact lists. Loose page text sits in columns 5 to 12. FAQ questions sit left of their answers. `Section`s alternate ground and blush, padding 64px on phones to 96px on desktop. What I Help With is the exception: hairline rows and no bands, with a jump list to the topics under the intro (`TopicIndex.astro`, built from the page's own h2s). Every page ends with `ClosingCta.astro`, left-aligned: the small fanlight in columns 1 to 4, then the consultation line from `site.booking.invite`, the Book button and an "or call" link.
- Re-Frame Method: on a full-width plum band (`Section tone="plum"`, Home and About), a connected path of five numbered nodes (vertical on phones): a 1.5px gilt ring, a large Gilda numeral, step 3 a filled gilt circle with a plum numeral, a faint base line with a segment per step, and a return loop labeled "and again". On the band, gilt is `--gilt-on-dark` (`--gilt` is 3.1:1 on plum). Steps are focusable; hover, focus or tap fills the circle and thickens the line up to it. What to expect: a four-column row with gilt hairlines and large gilt numerals. `Topics.astro` turns a "Topic: description" Markdown list into the editorial two-column list, splitting at the colon. `FactList.astro` does the same for "**Label:** text" lists as a `<dl>` (About, At a glance).
- Motion: the hero settles in on load, and a few things fade up once as they scroll into view (What to expect, topic and fact lists, the pull quote). The method's line fills with scroll where `animation-timeline: view()` is supported (CSS only), and draws in once elsewhere; then a dot travels the "and again" loop once. Motion budget (DESIGN.md): motion explains order, connection or change, one element moves at a time, nothing loops, hover never carries information. 150 to 700ms, 12px at most, ease-out, nothing loops, bounces or parallaxes. Content is fully visible without JS, and under `prefers-reduced-motion` nothing moves.
- Responsive: check at 1440px, 1280px and 375px, and at 200% zoom. Under 560px of height the header stops sticking and the bottom bar hides.

## Search and AI visibility

- Each page's `<title>` and meta description come from `pages` in `site.ts`, through one `BaseLayout.astro`. While not indexable, every page gets `<meta name="robots" content="noindex, nofollow">`.
- Link previews: Open Graph and Twitter tags in `BaseLayout.astro`, values in `src/lib/og.ts`. One image, `public/og/default.png` (1200x630), plus `public/apple-touch-icon.png`, both generated by `npm run og` (`scripts/og-image.ts`, Satori and Sharp with the local Fontsource files and the colors from `tokens.css`). Rerun it and commit the PNGs after changing the wording, tokens or fanlight.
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
