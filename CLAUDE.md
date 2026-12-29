# Re-Frame Counseling website

Marketing site for Re-Frame Counseling, the therapy practice of Melissa Robles, M.Ed., LPC, in Metairie, Louisiana. Domain: re-framecounseling.com (not pointed here yet). Built and maintained by Anthony (Attested / Verifore Technologies).

## Status

Preview phase. The site deploys to a Vercel URL so Melissa can review it. It must not be indexed by search engines until launch: `PUBLIC_SITE_INDEXABLE` stays unset (false) until Anthony flips it on launch day.

## Stack

- Astro (current stable), TypeScript strict. No `any`.
- Fully static output (`output: "static"`). No database, no auth, no server endpoints, no Supabase.
- Page copy lives in an Astro content collection: `src/content/pages/*.mdx` (via `@astrojs/mdx`), split from `content/copy.md`. Shared facts (phone, address, hours, license, insurance list, booking link, page titles) live in `src/content/site.ts` and are imported, never retyped. Hours, the fee and the insurance list reach it from the editor's JSON files. In MDX, edited wording is `<Copy name="…" />` and the fee is `<Fee />`.
- Styling: CSS custom properties in `src/styles/tokens.css` plus scoped `<style>` in `.astro` components. No Tailwind. Components never hard-code colors or font names.
- Fonts: self-hosted through Fontsource (`@fontsource/playfair-display`, `@fontsource/jost`, `@fontsource/josefin-sans` for the logo; version 5, since version 6 has no WOFF files for the image script). No Google Fonts requests at runtime.
- JavaScript: none by default. Five small scripts only on public pages: the quick exit (`public/exit.js`, first in `<head>`), the header's mobile menu (`Header.astro`), the scroll reveal (`public/reveal.js`, loaded in `<head>` so its `.js` and `.io` classes are set before first paint), the footer's share link (`Footer.astro`: the device share sheet, or copy the address; a plain link to Home without JS) and the phone bottom bar's timing (`MobileBar.astro`). No animation libraries.
- Hosting: Vercel (static). Security headers in `vercel.json`. DNS at GoDaddy (untouched until launch).
- Analytics: Vercel Web Analytics only (`@vercel/analytics`).
- Editor: Keystatic at `/keystatic`, signed in through Keystatic Cloud (free plan, up to 3 people). Melissa changes hours, fees, insurance and some wording there. Each screen in `keystatic.config.ts` saves one JSON file in `src/content/practice/`, and `src/content/practice.ts` checks them at build time. It is a static page: no adapter, server routes or keys. React loads on that page only. `npm run dev` runs the same editor on local files.

## Rules that don't bend

- The site collects no health information. No contact form at launch, no intake forms, no symptom questions. Booking and intake happen in Headway.
- No Meta, Google Ads, TikTok or other tracking pixels or tag managers. No Google Analytics, no Microsoft Clarity. Tracking code on a therapy site can count as sharing health information.
- No embedded third-party widgets (Headway, maps, video). Link out instead.
- The editor offers only the fields in `keystatic.config.ts`. The crisis line, privacy wording, Good Faith Estimate, license, method wording, ages, name, address and phone stay in code. Its Blue Cross and "certified" checks enforce the rules below.
- The crisis line (988) and the "Leave this site" button appear at the top of every page, and the full crisis note in the footer.
- She sees ages 13 and up. EMDR wording is always "EMDR-trained", never "certified". Blue Cross Blue Shield stays off the insurance list until her credentialing clears.
- The full Good Faith Estimate notice stays on Fees & Insurance (`#good-faith-estimate`), and the footer's bottom bar links to it.
- Real photos only. Until Melissa's photos arrive, use framed placeholders labeled "Example photo". Never AI-generated people, offices or testimonials. No testimonials at all.
- Name, address and phone come from `site.ts` everywhere.
- Booking buttons say "Book a free consultation", in sentence case like all UI copy (DESIGN.md Standards), and go to `site.booking.url` (Headway, free 15-minute consultation) in the same tab. Each Book link carries visually hidden text "(opens Headway)" (`site.booking.leaves`). The one exception is the phone bottom bar, where space allows only "Book" (its accessible name is the full label).

## Content

`content/copy.md` is a snapshot of the Claude Doc "Re-Frame Counseling Website Copy", which stays the source of truth, except for what Melissa edits at `/keystatic`: for those fields the JSON on `main` is the truth, so pull before editing and never overwrite it from the doc. Don't reword copy in code. Any new copy (alt text, labels, error pages) follows the project's writing standards: no em dashes, plain words, contractions, no hype, no made-up facts, lists only for real lists.

## Pages

Header nav (4): About `/about`, What I Help With `/what-i-help-with`, Fees & Insurance `/fees-insurance`, Contact `/contact`, plus the "Book a free consultation" button. The logo links to Home `/`. Nav and footer placement come from the `placement` flag in `site.ts` (`header`, `footer`, or `none` for Home).

Footer links: FAQ `/faq`, Your First Session `/first-session`, Intake Paperwork `/intake`, Privacy & HIPAA `/privacy`.

How Therapy Works was merged into About as the "My approach" section (`/about#approach`). `/how-therapy-works` redirects there with a 308 in `vercel.json`. Free Resource `/free-resource` and Resources `/resources` exist in `site.ts` with `launch: false`: don't build routes for them yet.

## Design: Handout

UI/UX standards live in DESIGN.md. Read it before any visual change, and run /impeccable audit and /web-interface-guidelines after one.

Handout replaced Transom on 2026-12-28. It follows Melissa's own Re-Frame Method client guide: white page, charcoal text, sage step circles on a thin line, pale sage heading bars, blush "Try this" notes, terracotta accents, Playfair Display and Jost. Keep her handout PDFs in `docs/reference/` for reference. That folder is git-ignored and must never be committed: the client guide has hidden text from another handout, and the breathing sheet was written for one client.

- All colors, fonts and sizes come from `src/styles/tokens.css`.
- Text sits in one centered 660px column (`.read`); photo rows, pairs and the footer use 1080px (`.wide`). `Section.astro` puts its leading h2 in a sage bar and takes `wide`.
- Logo: her business card mark, redrawn in `src/lib/logo.ts`, until she picks a new one. `npm run og` regenerates the preview image, touch icon and the PNG logos in `brand/`.
- Quick exit: `ExitStrip.astro` and `public/exit.js`, on every page. The button or Escape goes to weather.gov, replaces the page in history, and a sessionStorage flag sends the Back button out again. It must load first in `<head>`. The address is in both `exit.js` and `site.ts`.
- Text first: `site.contact` holds the wording and `ContactActions.astro` shows it. Never ask people to text health details.
- Method wording comes from her client guide, word for word. Don't add to it.
- Check at 1440, 768, 375 and 320px, at 200% zoom, and under reduced motion.

## Search and AI visibility

- Each page's `<title>` and meta description come from `pages` in `site.ts`, through one `BaseLayout.astro`. While not indexable, every page gets `<meta name="robots" content="noindex, nofollow">`.
- Link previews: Open Graph and Twitter tags in `BaseLayout.astro`, values in `src/lib/og.ts`. One image, `public/og/default.png` (1200x630), plus `public/apple-touch-icon.png`, both generated by `npm run og` (`scripts/og-image.ts`, Satori and Sharp with the local Fontsource files and the colors from `tokens.css`). Rerun it and commit the PNGs after changing the wording, tokens or logo.
- JSON-LD from `src/lib/schema.ts`: practice and person in the root layout, FAQPage on `/faq`.
- `@astrojs/sitemap` for the sitemap, and a `robots.txt` endpoint that disallows everything until indexable.
- `/llms.txt` is built from `site.ts` by `src/pages/llms.txt.ts`.
- All copy server-rendered.

## Accessibility

WCAG 2.2 AA. Visible keyboard focus, 4.5:1 text contrast, `prefers-reduced-motion` respected, headings in order, a skip link, phone and email as tappable links with the text visible.

## Working style

- Specification-driven, surgical changes, no scope creep.
- Manual browser check (desktop and phone) is the definition of done.
- Record decisions with their reason in `docs/decisions.md`.
