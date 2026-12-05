---
name: Re-Frame Counseling (Transom)
description: Warm plum and blush, a gilt fanlight motif, and an editorial 12-column layout for a solo therapy practice.
colors:
  ground: "#fbf6f2"
  ink: "#4a2c3a"
  muted: "#74566a"
  accent: "#4a2c3a"
  accent-hover: "#63404f"
  on-accent: "#fbf6f2"
  blush: "#f1e2dc"
  line: "#ddbfb4"
  link: "#88554b"
  link-hover: "#5e3a33"
  gilt: "#9b7b45"
  gilt-on-dark: "#c9a86a"
  footer: "#4a2c3a"
  on-footer: "#fbf6f2"
  surface: "#fffdfb"
  glass-blush: "#f3d9d0"
  glass-gold: "#efe0bd"
  glass-plum: "#d9c3cf"
  notice: "#f6ecd8"
  focus-on-dark: "#f3d9a0"
typography:
  hero:
    fontFamily: "Gilda Display, Georgia, serif"
    fontSize: "clamp(2.75rem, 1.7rem + 4.4vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 1.02
  h1:
    fontFamily: "Gilda Display, Georgia, serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.8vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 1.05
  h2:
    fontFamily: "Gilda Display, Georgia, serif"
    fontSize: "clamp(1.75rem, 1.45rem + 1.3vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.15
  topic:
    fontFamily: "Gilda Display, Georgia, serif"
    fontSize: "clamp(1.75rem, 1.65rem + 0.4vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.2
  quote:
    fontFamily: "Gilda Display, Georgia, serif"
    fontSize: "clamp(1.75rem, 1.2rem + 2.4vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.2
  h3:
    fontFamily: "Gantari, Arial, sans-serif"
    fontSize: "clamp(1.2rem, 1.12rem + 0.35vw, 1.35rem)"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Gantari, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Gantari, Arial, sans-serif"
    fontSize: "clamp(1.15rem, 1.08rem + 0.35vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Gantari, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.08em"
rounded:
  photo: "4px"
  button: "6px"
  panel: "14px"
spacing:
  "1": "0.5rem"
  "2": "0.75rem"
  "3": "1rem"
  "4": "1.5rem"
  "5": "2rem"
  "6": "3rem"
  "7": "clamp(3rem, 2rem + 4vw, 4.5rem)"
  "8": "clamp(4rem, 2.6rem + 3.7vw, 6rem)"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.button}"
    height: "48px"
    padding: "0 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    height: "44px"
  button-quiet-hover:
    backgroundColor: "{colors.blush}"
---

# Design System: Re-Frame Counseling (Transom)

The values live in `src/styles/tokens.css`; this file describes them and the rules for using them. If the two disagree, `tokens.css` wins and this file gets fixed.

## Overview

Transom is named for the fanlight over an old New Orleans door: an arched window of tinted glass under gilt leading. The site should feel like stepping into a quiet, well-kept room. The palette is warm plum ink on a pale ground, blush bands and thin gilt lines. Gilda Display gives headings a classic, literary voice, and Gantari keeps everything else plain and easy to read.

The layout is editorial rather than a template: a 12-column grid, headings in the left columns and text on the right, asymmetric by default. Pages alternate between the ground and blush bands, and What I Help With runs as an editorial list with hairlines between rows.

**The Quiet Room Rule.** Nothing on the page competes for attention. One filled button per view, no ornament without a job, and motion that settles once and stops.

## Colors

### Primary

- **Plum ink** (`ink`, also `accent`): headings, body text and the filled button. It's the voice of the site.
- **Muted plum** (`muted`): marginal labels, fact terms and captions. 5.96:1 on the ground, 5.07:1 on blush.

### Secondary

- **Gilt** (`gilt`): the fanlight leading, the photo mat line, the active nav underline, link underlines, list dots and the focus ring. 3.68:1 on the ground and 3.13:1 on blush, enough for lines and rings. The one text use is the large What to expect numerals (66px Gilda, so 3:1 is enough). On the plum band, gilt is `gilt-on-dark` (5.43:1 on plum), since `gilt` is only 3.1:1 there.
- **Link** (`link`): link text, 5.67:1 on the ground and 4.83:1 on blush.

### Tertiary

- **Glass tints** (`glass-blush`, `glass-gold`, `glass-plum` at 0.55 opacity): only inside the fanlight panes and the logo mark.

### Neutral

- **Ground** (`ground`): the page.
- **Blush** (`blush`): alternating bands, the hero band, hover fills and text selection.
- **Line** (`line`): every hairline.
- **Footer** (`footer`, `on-footer`): the dark footer, with `gilt-on-dark` and `focus-on-dark` for lines and focus there.

**The Gilt Is Thread Rule.** Gilt is only ever a thin line, a dot or a ring. The exceptions are the Re-Frame Method's nodes on the plum band (step 3 and the step under hover or focus are filled gilt) and the What to expect numerals.

## Typography

### Hierarchy

- **Gilda Display** (400) is used at 28px and up only: the h1 and hero h1, h2s, topic names, the pull quote and large numerals. The logo wordmark is the one exception, as part of the logo.
- **Gantari** (400, 500 and 600) is used for everything else: h3s, body, nav, buttons, labels and the footer.
- Body text is 18px at line-height 1.6. Paragraphs are capped at `--measure` (34em, about 66 characters).
- **Labels** are Gantari 600 capitals at 13px, letterspaced 0.08em, in muted plum. They're used sparingly: for fact terms and for the hero's name line. There are no labels above h2s; the heading column does that job. Gantari has no true small caps, so these are real capitals at a small size.
- **Numerals:** step numbers use lining figures. Gantari has no oldstyle figures, so body text uses its default figures.

**The Balanced Rule.** Headings use `text-wrap: balance`; paragraphs, list items and definitions use `text-wrap: pretty`. Real apostrophes and quotes everywhere, including strings that don't pass through MDX.

## Layout

- **12-column grid:** `--grid-page` (with a gutter track on each side for full-width bands) and `--grid-12` (the same columns inside the content width). There are no column gaps. The left item pads its own end by `--grid-gap`, so every block lines up on the same lines.
- **Split sections** (the default): the h2 in columns 1 to 4, the text in columns 5 to 12, from 960px. **Stacked sections** keep the h2 above, still in columns 1 to 4, for content that runs on the full grid itself: topics, facts and the method on About. Inside a stacked section (or one without an h2), an h3 sits in columns 1 to 4 with its text beside it in 5 to 12, and the method, the What to expect row, and the topic and fact lists run across all 12. A page-level callout or crisis panel with an h2 uses the same 4 + 8 split.
- **Other spans:** text and photo 7 + 5 (hero, page intros with a photo); two columns 6 + 6 with a hairline between (Fees and Visit on Home); the pull quote from column 2.
- **Loose page text:** page intros and the About bio sit in columns 5 to 12, under an h1 that starts at column 1.
- **Phones:** a single column. The hero photo comes first, at 180px.
- **Rhythm:** sections alternate ground and blush, with padding from 64px on phones to 96px on desktop (`--space-8`). What I Help With uses hairline rows instead of bands. Home breaks the rhythm once with the pull quote on the ground. The Re-Frame Method sits on a full-width plum band (`Section tone="plum"`, `--ink` with `--on` text) on Home and About: the one dark band above the footer.
- **Short windows** (under 560px tall, which includes 200% zoom on a laptop): the header stops sticking and the phone bottom bar hides.

**The One Centered Thing Rule.** At most one centered element per page. The default is left-aligned on the grid.

## Elevation & Depth

Flat. No shadows. Depth comes from the photo mat (a gilt line offset 14px behind the photo), the hero photo hanging 48px below the blush band, and the sticky header's translucent ground with a light blur and a gilt hairline.

**The Hairline Rule.** Hairlines and space separate things. No cards inside cards, no decorative shadows, no decorative gradients. The one exception is the hero's static light layer (warm shafts and paper grain).

## Shapes

- Buttons and the menu toggle have a 6px radius.
- Photos have a 4px radius, with a gilt keyline 6px inside the edge.
- The 404 panel has a 14px or 28px radius.
- Every other block is square.
- The fanlight and the arched door of the logo are the only curves used as motif.

## Components

### Buttons

- **Primary** ("Book a free consultation"): filled plum, 48px tall, a 6px radius. One per screen view. Every Book link carries visually hidden text, "(opens Headway)", so screen readers announce that it leaves the site. It opens in the same tab.
- **Quiet:** the same button outlined, used in the header so the page's own button is the one filled button in view. Hover fills it blush.
- Every other action is a text link with a gilt underline, 0.2em offset, 1px. A standalone link (for example "or call…" or "Get directions") gets a 44px tap target.

### Navigation

- **Header:** sticky, 88px tall, shrinking to 68px. Logo on the left; nav and the quiet Book button on the right from 1200px. Nav underlines grow from the center in gilt.
- **Phones:** a Menu disclosure below 1200px. Below 768px, a bottom bar with Book and Call. With JavaScript it stays hidden while any filled Book button in the page is in view (on Home, until the hero's button scrolls away); pages without a hero button also wait for 200px of scroll. It slides up 0.3s, or just appears under reduced motion. Without JavaScript it's always visible.
- **Topic jump list** (What I Help With): the topic h2s as links, under the intro in columns 5 to 12. It wraps in a row from 768px and is a plain list below that. The nav is named by the page's h1.

### Footer

The crisis note comes first, with a gilt rule on the left and no box. Then three columns: brand, contact and social icons with "Share this site"; Pages; name and license. Then a bottom bar with the Good Faith Estimate link.

### Signature components

- **Fanlight:** drawn from code (`src/lib/fanlight.ts`). The full version (96px) sits above nothing but the closing block, where it's shown at 72px. The mark version is the logo and favicon.
- **Closing block** (every page): the small fanlight in columns 1 to 4, then the consultation line, the Book button and "or call…" in columns 5 to 12.
- **Method path** (`MethodSteps.astro`, on the plum band): five numbered nodes on a line (vertical on phones). Nodes are 72px (56px compact) with a 1.5px gilt ring and a 36px Gilda numeral (28px compact); step 3 is a filled gilt circle with a plum numeral. A faint base line (gilt at 40%) runs node to node, with a full-strength segment over each gap, and a return loop labeled "and again". Each step is focusable: hover, focus or a tap fills its circle and thickens the line up to it. Nothing is dimmed or hidden.
- **What to expect** (`Flow.astro`): four columns, a gilt hairline above each and a 66px gilt numeral.
- **Topic and fact lists:** hairline rows on the same 4 + 8 columns, with labels and values sharing a baseline.
- **Pull quote:** one sentence from her own copy, in Gilda, no quote marks or icon.

### Motion

- **Hero:** it settles in on load.
- **Scroll reveal:** short lists, What to expect and the pull quote fade up once as they come into view.
- **Method path:** where scroll-driven animations are supported (`animation-timeline: view()`), the line fills from step 1 to step 5 as the path scrolls up the viewport, and each node lights as the line reaches it. It's CSS only and reverses if the reader scrolls back up. Elsewhere, the line draws in once (700ms) when the path comes into view. After the line reaches step 5, a small gilt dot travels the "and again" loop once (1.2s) and stops. Under reduced motion: the finished state, with no scroll-linking, dot or transitions.
- **Limits:** 150 to 700ms, ease-out, at most 12px, never loops or bounces.
- **Without motion:** content is fully visible without JavaScript, and nothing moves under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:

- **Do** read every color, size and space from `tokens.css`.
- **Do** put new sections on the grid, with the heading in columns 1 to 4.
- **Do** use real photos only, framed with the gilt mat.
- **Do** keep booking one tap away and never pushed.

### Don't:

- **Don't** center stacks of content, or add icon grids, stock imagery, pastel blobs, testimonials, carousels or pop-ups.
- **Don't** put a second filled button in the same view.
- **Don't** use Gilda Display under 28px.
- **Don't** load anything from a third party: no fonts, embeds, widgets or trackers.

## Standards

House rules, adopted 2026-12-04. Every visual change follows them. Run `/impeccable audit` and `/web-interface-guidelines` after one.

- **Tokens only:** every color, font, size and space comes from `tokens.css`. One spacing scale.
- **Type:** two families only. Gilda Display only at 28px and up. Body at least 18px, line length 60 to 70 characters. Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`. Real apostrophes and quotes.
- **Layout:** a 12-column grid. Asymmetry is the default; at most one centered section per page. Vary section rhythm (density, width, background) rather than repeating one block.
- **Hierarchy:** One filled button per screen view, including sticky bars. Everything else is a text link. Same label for the same action everywhere.
- **Surfaces:** no cards inside cards, no decorative shadows, no decorative gradients except the hero light layer. Hairlines and space do the separating.
- **Icons:** functional only (menu, social, external link). No decorative icon sets.
- **Imagery:** real photos only. No stock people, no AI-generated people.
- **Motion:** 150 to 700ms, ease-out, 12px movement max, plays once, never bounces, and is off under `prefers-reduced-motion`. Content is visible without JavaScript. The method's traveling dot (1.2s) is the one longer movement. Scroll-linked progress follows the reader's own scrolling, so it has no duration.
- **Motion budget:** motion must explain order, connection or change. One element moves at a time per screen view. Nothing loops. Hover enhances but never carries information.
- **Accessibility:** WCAG AA contrast, visible focus, 44px tap targets, semantic HTML, keyboard reachable, works at 200% zoom.
- **Privacy:** no third-party scripts, embeds, fonts or trackers.
- **Copy in UI:** sentence case, plain verbs, no filler. Buttons too: "Book a free consultation".

### Anti-patterns

- No eyebrow labels above headings.

### Allowed exceptions

- **Oldstyle numerals and true small caps only where the font supports them; Gantari doesn't, so labels use small capitals sparingly.** Faking either with synthesized glyphs looks thin, so labels are real capitals at 13px, kept to fact terms and the hero's name line.
- **The logo wordmark may use Gilda under 28px.** It's part of the logo lockup, read as a mark rather than as text.
- **Footer, captions and legal text may be 16px; body text stays 18px or more.** They're secondary text that people scan or look up, not read at length.
- **Hero name line:** the one label left above a heading (the hero h1). On phones it's the only place her name and credentials show above the fold, since the photo caption is hidden there. Kept by Anthony's call (2026-12-04).
- **The "What I Help With" page name:** Title Case, as set by the copy doc.
- **Vercel Web Analytics:** loads from `va.vercel-scripts.com`. It's the one third-party script, approved in CLAUDE.md.
