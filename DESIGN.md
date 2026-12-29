---
name: Re-Frame Counseling (Handout)
description: Melissa's own handouts as a website. White page, charcoal text, sage steps and panels, blush notes, terracotta accents.
colors:
  bg: "#ffffff"
  ink: "#463c32"
  muted: "#665b50"
  sage: "#607957"
  sage-deep: "#4a6343"
  sage-dark: "#3a5034"
  sage-pale: "#e7ece2"
  blush: "#f7f0e8"
  rust: "#a5512f"
  gold: "#c39a55"
  line: "#c9d4c2"
  logo-accent: "#b8702f"
typography:
  hero:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2.5rem, 1.55rem + 4vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.08
  h1:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2.25rem, 1.65rem + 2.5vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1.12
  h2:
    fontFamily: "Jost, Century Gothic, Arial, sans-serif"
    fontSize: "clamp(1.3125rem, 1.25rem + 0.3vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.3
  h3:
    fontFamily: "Jost, Century Gothic, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Jost, Century Gothic, Arial, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.6
  logo:
    fontFamily: "Josefin Sans, Century Gothic, Arial, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 400
    letterSpacing: "0.24em"
rounded:
  photo: "4px"
  button: "8px"
  panel: "10px"
---

# Design system: Re-Frame Counseling (Handout)

The values live in `src/styles/tokens.css`. This file describes them and the rules for using them. If the two disagree, `tokens.css` wins and this file gets fixed.

## Overview

The site looks like the handouts Melissa makes for her clients, because someone who books after reading the site will be holding one of those handouts a week later. The reference is her Re-Frame Method client guide: a white page, a centered serif title, a pale sage bar over each section, numbered green circles on a thin line, and soft notes. The colors were sampled from the PDF.

The second idea is her logo, an open frame turned a few degrees. The same two corner strokes stand around every photo, so the photos carry the name of the practice.

## Colors

- **Charcoal** (`ink`): all text. 10.7:1 on white, 9:1 on pale sage.
- **Sage** (`sage`): step circles, the line between them, bullets and the footer rule. White on it is 4.8:1.
- **Deep sage** (`sage-deep`): links and the filled button, 6.6:1 on white. The guide's own green is 4.0:1 on pale sage, too light for links there.
- **Dark sage** (`sage-dark`): the strip at the top, and hover.
- **Pale sage** (`sage-pale`): section heading bars, reassurance panels, the hero and closing bands.
- **Blush** (`blush`): "Try this" notes, the quote band on Home, and the crisis note.
- **Terracotta** (`rust`): subtitles, fact labels, her name, the "Leave this site" button and focus rings. Small areas only.
- **Gold** (`gold`): the diamond in the footer rule, nowhere else.
- **Logo orange** (`logo-accent`): FRAME in the logo, nowhere else. It's 3.9:1 on white; WCAG exempts logos.

## Typography

Playfair Display (400) is for page titles, topic names on Home, the quote, the closing line and the large numerals. Jost is for everything else, including section headings, as in her guide. Josefin Sans is the logo lettering only. Body text is 19px because Jost runs small, in a 660px column of about 70 characters.

## Layout

- One centered column (`--read`, 660px) for text. Photo rows, the topic list, paired columns and the footer use `--wide` (1080px).
- Page titles are centered. Body text, section headings and lists are left-aligned, since long centered text is hard to read.
- Every section that opens with an h2 puts it in a pale sage bar. The FAQ is the exception: its questions are separated by hairlines.
- Full-width color is limited to the hero, the quote on Home and the closing block.

## Components

- **Top strip** (`ExitStrip.astro`): the 988 line and "Leave this site", on screen at all times at every size. On phones and tablets the header scrolls away and the strip stays. On desktop both stick.
- **Quick exit** (`public/exit.js`): see the comments in the file. Test it after any change to the header, the strip or the head scripts.
- **Buttons:** one filled button per view, "Book a free consultation". Beside it, an outlined "Text (504) 613-0063" and a note about calling and texting (`ContactActions.astro`).
- **Phone bottom bar:** Book and Text. It waits until the page's own Book button is out of view.
- **Re-Frame Method** (`MethodSteps.astro`): her step circles and line. A Markdown quote inside a step becomes a "Try this" note.
- **Reassurance panel** (`Note.astro`): a bold line and a plain one, centered on pale sage, from the foot of each page of her guide. Her words only.
- **Photos** (`Photo.astro`): square corners softened to 4px, inside the open frame.
- **Footer:** crisis note, logo and links, then the line from the foot of her handouts under a thin rule with a diamond.

## Logo

Her business card logo, redrawn until she picks a new one. The geometry is in `src/lib/logo.ts`, and the site, favicon, preview image and PNG files all draw from it. COUNSELING is spaced to the same width as RE-FRAME, and the hyphen sits closer so the name reads as one word. `npm run og` writes the PNGs to `brand/`.

## Standards

House rules. Every visual change follows them, and `/impeccable audit` runs after one.

- **Tokens only.** Every color, font and size comes from `tokens.css`.
- **Hierarchy.** One filled button per screen view, sticky bars included. Same label for the same action everywhere.
- **Surfaces.** No shadows, no gradients, no cards inside cards. No labels above headings.
- **Icons** are functional only: menu and social.
- **Imagery.** Real photos only. No stock people, no AI-generated people, no leaves or stones.
- **Motion** explains order or change, moves one thing at a time and never loops. 150 to 700ms, 12px at most, ease-out. The method's line follows the reader's own scrolling. Everything is visible without JavaScript, and nothing moves under `prefers-reduced-motion`.
- **Accessibility.** WCAG 2.2 AA, visible focus, 44px targets, works at 200% zoom and at 320px wide.
- **Privacy.** No third-party scripts, embeds, fonts or trackers. Vercel Web Analytics is the one exception.
- **Copy in UI.** Sentence case, plain verbs. Page names keep the capitals the copy doc gives them.
