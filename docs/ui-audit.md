# UI audit, 2026-12-04

Scope: Home, About and What I Help With, before the un-template pass. Sources:

- **Critique:** `/impeccable critique`, design review (Assessment A), run as a separate read-only agent. It looked at the source and the live pages at 1440px and 375px.
- **Detector:** `impeccable detect` (Assessment B) on the built HTML and the live pages at 1440x900 and 390x844.
- **Audit:** `/impeccable audit` (code-level checks) and the Vercel Web Interface Guidelines (`/web-interface-guidelines`) on `src/`.

Severity: P1 fix before release, P2 fix in this pass, P3 polish. "Fixed" marks what the un-template pass changed. "Open" items are deliberate or need a decision from Anthony or Melissa.

## AI tells / template tells

- **[P2] The page structure is the generic therapist template** (critique). It's a split hero with a headshot, a concerns list, numbered steps, fees and visit, a tinted call-to-action card and a centered closing call to action. The colors and the fanlight are specific to the practice; the layout isn't. *Fixed:* 12-column editorial grid, headings in the left columns, a pull quote, a left-aligned closing block.
- **[P2] Tracked-caps eyebrow above the hero h1** (detector `hero-eyebrow-chip`, critique F1). On phones it also repeats her name right after the photo caption. *Fixed:* the eyebrow now matches the marginal labels used everywhere else, and the caption is hidden on phones, where it sat directly above the eyebrow.
- **[P2] The same call to action twice on Home** (critique F2). The consultation Callout is followed two sections later by the closing band, with the same offer and the same button. *Open:* both are copy. The Callout's wording ("We'll talk about what you're looking for…") differs from the closing line, so removing either one is a copy decision.
- **[P2] The Callout is a bordered, rounded, tinted card** (critique F3). *Fixed:* it's now an open block with a gilt rule on the left, no fill and no radius.
- **[P3] Uppercase tracked labels as decoration** (critique F4). These were the FactList terms and the eyebrow. *Fixed:* one label style, used deliberately as marginalia above h2s and for the fact terms.
- **[P3] Two numbered sequences on About** (critique F5). *Open:* both carry real order (the method, then the four steps of starting). The step numerals now use lining figures and the same scale.
- **[P3] Hover lines on rows that aren't links** (critique F16). *Fixed:* removed from topic rows, fact rows and What I Help With sections.
- **Not a tell:** the cream ground (detector `cream-palette`) is the Transom `--bg`, chosen on purpose. The `bounce-easing` finding comes from Astro's dev toolbar, not the site.

## Quality issues

- **[P1] Phone hero puts the h1 near the bottom of the first screen** (critique F6). The photo comes first, then the caption and the eyebrow. *Fixed:* the phone photo is smaller and the caption is gone, so the h1 starts higher. The photo-first order stays, per CLAUDE.md.
- **[P1] What I Help With is long and has no way in** (critique F7). Eight topics run 9,700px at 375px, with no index and no anchors. *Open:* an index under the h1 is new UI copy, and linking Home's topics to anchors changes the Topics list. Both are worth doing; see the follow-up note in the report.
- **[P1] About puts the trust facts last** (critique F8). At a glance comes after six bio paragraphs and the whole method section. *Open:* page order is a content decision for Melissa.
- **[P2] No shared grid** (critique F10). The layouts used one-off ratios: 55/45, 35%, 30%, 50/50 and auto-fit. *Fixed:* a 12-column grid (`--grid-page`) with 4/8, 5/7 and full spans.
- **[P2] More than one spacing scale and off-token sizes** (critique F11). *Fixed:* new tokens (`--fs-label`, `--fs-numeral`, `--fs-topic`, `--fs-hero`, `--space-8`, `--mat-offset`). The clamps in Hero, WithPhoto and Callout now use the space scale.
- **[P2] Gilda Display under 28px** (critique F12). Topic names were 21.6 to 25.6px. *Fixed:* topic names are 28px and up. *Open:* the logo wordmark (20 to 23px) and the footer brand stay in Gilda as part of the logo lockup.
- **[P2] Body text under 18px** (critique F13). Method step text and What to expect were 16px. *Fixed:* both are 18px now.
- **[P2] Line length over 70 characters** (detector `line-length`, 86 to 127 characters). `65ch` in Gantari is about 90 real characters. *Fixed:* `--measure` is now `34em` (about 66 characters). The 127-character lines were the footer crisis note, now capped too.
- **[P2] Stragglers and widows** (detector `straggler`, critique F14). *Fixed:* `text-wrap: pretty` on paragraphs, list items and definitions.
- **[P2] h3s bound to the block above** (detector `heading-rhythm`, What I Help With). There was 24px above and 24px below. *Fixed:* more space above h3s than below.
- **[P2] Two primary buttons in one view** (critique F15). The header and hero both had Book on desktop, and the hero and bottom bar both had Book on phones. *Fixed on desktop:* the header button is now outlined, so the in-page button is the only filled one. *Open on phones:* the bottom bar's Book stays filled (see Standards exceptions).
- **[P2] Article-length topic (Relationship concerns)** (critique F9). It breaks the list rhythm. *Open:* a copy and structure decision.
- **[P3] About h1 breaks into three ragged lines on desktop** (critique F17). *Fixed:* the WithPhoto layout gives the text 7 columns.
- **[P3] Motion longer than 700ms** (critique F18). The method line drew over 1.2s and the loop waited 900ms. *Fixed:* both are capped at 700ms.
- **[P3] Decorative shadow on large frames** (audit). `--shadow-soft` was on `.frame--lg` (404). *Fixed:* removed.
- **[P3] Hairlines drawn with gradients** (audit). *Fixed:* the closing band and sections use borders.
- **[P3] Straight apostrophes in text that skips MDX** (audit). These were the `site.ts` strings (crisis note, Book label context) and the share script message. *Fixed:* real apostrophes.
- **[P3] Fonts not preloaded** (Guidelines). *Fixed:* the Gilda Display and Gantari 400 WOFF2 files are preloaded.

## Accessibility

- **[P2] Fixed header and bottom bar take about 30% of the height at 200% zoom** (critique F19). *Fixed:* the header stops sticking, and the bottom bar hides, when the viewport is short (under 560px tall).
- **[P2] Text links under 44px tall** (critique F20). "or call…", "Get directions" and "How the Re-Frame Method works" were about 29px. *Fixed:* standalone links now have a 44px target.
- **[P2] Book leaves the site without saying so** (critique F21). *Open:* adding "(on Headway)" is new copy. The FAQ and Fees page already say booking happens in Headway.
- **[P3] Reveal can leave rows faded after a mid-page jump** (critique F22). Content shows without JS and under reduced motion. *Fixed:* What I Help With sections no longer fade, only short lists do.
- **Guidelines checks that pass:**
  - skip link, landmarks and `aria-current`
  - `aria-live` on the share message
  - images with dimensions and lazy loading
  - zoom allowed
  - no `transition: all` and no `outline: none`
  - `scroll-padding-top` for the sticky header
  - `theme-color` matches the ground
- **Guidelines rules not adopted:**
  - Title Case headings and buttons, and second person only: the house standard is sentence case, and Melissa writes in the first person.
  - The Guidelines' form rules: there are no forms.

## After the pass

The detector was re-run on Home, About, What I Help With, Fees & Insurance, FAQ and Contact at 1440x900 and 390x844:

- **Gone:** no `line-length`, `straggler` or `heading-rhythm` findings remain. The Contact `side-tab` (crisis panel) was also fixed.
- **Remaining:**
  - `kicker-above-heading`, on every labeled h2. The labels were asked for, so they stay (see `docs/decisions.md`).
  - `hero-eyebrow-chip`. The eyebrow is part of the Transom hero.
  - `cream-palette`. This is the brand ground.
- **Checks:**
  - Contrast: muted 5.07:1 on blush, link 4.83:1 on blush, gilt focus ring 3.13:1 on blush.
  - No horizontal scroll at 375, 1280, 1440 or 720x450 (200% zoom).
  - The 988 note is on all 10 pages.
  - The only third-party request is Vercel Web Analytics.
