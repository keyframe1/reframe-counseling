# Decisions

Each decision with its reason. Newest at the bottom.

## 2026-12-03

- **Astro over Next.js.** Static marketing site, no app features, fastest pages, and a clean path to Keystatic editing.
- **Fully static output, no database, no auth, no server endpoints.** Nothing on the site needs them, and less running code means less to secure.
- **Copy in an MDX content collection, shared facts in `site.ts`.** The copy doc stays the source of truth and each page maps to one file Keystatic can edit later. Phone, email, address, hours, insurance, booking link and page titles are typed once in `site.ts` and rendered by small components (`<Phone />`, `<Email />`, `<Address />`, `<HoursList />`, `<InsuranceList />`, `<LicensingBoard />`, `<BookButton />`).
- **MDX files don't import components.** They're passed in by the page route, so the files stay plain enough for Keystatic.
- **No health information collected.** No contact form, intake forms or symptom questions. Booking and intake happen in Headway.
- **No tracking pixels, tag managers, Google Analytics or Clarity. Vercel Web Analytics only.** Tracking code on a therapy site can count as sharing health information.
- **No embedded third-party widgets.** Link out to Headway instead, which also keeps the Content-Security-Policy strict.
- **Strict Content-Security-Policy with no inline scripts or styles.** Astro is set to never inline CSS or JS (`build.inlineStylesheets: "never"`, `assetsInlineLimit: 0`), so the policy needs no `'unsafe-inline'`.
- **Clean URLs.** Astro builds `about.html` and so on, and Vercel's `cleanUrls` serves them at `/about`. Canonical URLs and the sitemap use the same form.
- **Crisis line (988) in the footer of every page; Good Faith Estimate on Fees & Insurance and summarized in the footer.** Required for a therapy practice and easy to find from anywhere.
- **Real photos only, no testimonials.** Until Melissa's photos arrive, framed placeholders labeled "Example photo". Never AI-generated people, offices or testimonials.
- **Not indexable during preview.** Every page gets `noindex, nofollow` and `robots.txt` disallows everything until `PUBLIC_SITE_INDEXABLE` is `"true"` on launch day.
- **Frame Shop design for the preview, kept swappable.** Melissa hasn't picked a direction. All colors, fonts and frame finishes are tokens in `src/styles/tokens.css`.
- **Self-hosted fonts through Fontsource.** No Google Fonts requests at runtime, so no visitor data goes to Google.
- **One motion moment.** The home hero frame settles in on load and nothing else animates. Skipped under `prefers-reduced-motion`.
- **Mobile menu is the only client-side script.** Without JavaScript the menu stays open as a plain list, so navigation always works.
- **Booking links go straight to Headway's free-consultation picker** (`/book?type=INTAKE_CALL`), not her profile, so it's one click fewer. No `startDate` in the link, because a fixed date goes stale; Headway shows the next open days on its own.
- **Each real photo is used once, except the headshot.** The headshot is on Home (hero) and About, by Anthony's call: a solo practice is about her, and her face should greet visitors on the first page. Photos live in `src/assets/photos/` and are listed in `src/lib/photos.ts`, so Astro resizes them to small WebP files and MDX pages refer to them by name.
- **One booking button per page, plus the header's.** The home hero button and the 404 button were dropped because they repeated the header's button and, on Home, the copy's own Call to action button.
- **Frame detail is drawn in CSS, not images.** Each moulding side is a mitered piece with a profile gradient and a tiny inline SVG grain (a few hundred bytes, no extra requests). Shadows are a contact shadow plus a soft ambient one. Keeps the look rich without slowing pages.
- **Brass nameplate under the hero photo.** Her name and credentials from `site.ts`, styled like a gallery label. It fits the frame-shop idea and tells visitors who she is at a glance.
- **On phones the hero photo comes first, smaller.** So a face is above the fold before the headline.
- **Office photos: three of the five, each used once.** The room overview sits beside "Good to know" on Home, the chair by the window fills the Contact frame, and the sofa tops Your First Session. The other two repeat the sofa wall (one with a blurry ottoman in front), so they're left out. Crops drop the open door and its sign, and the closet curtain.
- **Phone photos are converted, not committed.** The original HEIC files stay local (`content/*.heic` is git-ignored). Web versions are cropped JPEGs, at most 1800px, saved without EXIF so no GPS or camera data ships. Astro serves them as WebP files of 10 to 81 KB.

## 2026-12-04

- **Design switched from Frame Shop (d01) to Transom (d03).** Anthony's call for the preview. Visual change only: copy, pages and privacy rules are unchanged. Tweaks are expected after Melissa's feedback.
- **Link color darkened from d03's `#8f5a50` to `#88554b`.** The original is 4.45:1 on the tint (`#f1e2dc`) used by callouts, just under WCAG AA's 4.5:1. The new value is 4.83:1 there and 5.67:1 on the page ground.
- **Fanlight drawn as inline SVG with non-scaling strokes.** Stays a thin line at any size, needs no image request, and takes its color from the `--gilt` token. Muted gilt `#9b7b45` is 3.68:1 on the ground, so the motif is visible without being loud.
- **`Frame.astro` kept its name as a soft panel.** Callers didn't need to change imports. The `finish` prop (walnut, gilt, white) became `tone` (surface, tint).
- **Brass nameplate became a plain caption.** Her name under the hero photo in Gantari, muted. The plate belonged to the frame-shop idea.
- **Smaller hero fanlight on phones.** At 375px the full-width fanlight pushed the heading too far down.
- **Visual pass on Transom.** Anthony's brief: lighter fanlight, refined logo, one-row header, blush hero band, method as a path, editorial topic lists, alternating section bands, a closing call to action, and a little scroll motion.
- **Fanlight used twice per page at most.** Once in the logo and once above the closing call to action. On every divider it became wallpaper.
- **Fanlight, logo and favicon share one geometry file** (`src/lib/fanlight.ts`). The favicon is a static endpoint (`src/pages/favicon.svg.ts`) built from it, so it can't drift from the header mark. It uses heavier strokes and three spokes so it reads at 16px, and its R falls back to Georgia because a favicon can't load web fonts. The logo uses five spokes, since seven blur together at 40px.
- **`--r` changed from 999px to 6px.** Pills read as app-like; 6px buttons sit better with the serif headings.
- **`--gilt` kept at `#9b7b45`.** The brief suggested about `#a08350`, which is 3.34:1 on the ground but 2.84:1 on blush, where the active-nav underline and method ring also sit. `#9b7b45` is 3.68:1 and 3.13:1.
- **Scroll reveal is a plain script in `public/`, loaded in `<head>`.** It sets `.js` on `<html>` before first paint so nothing flashes, and stays an external file the CSP allows. It skips itself under reduced motion or without IntersectionObserver, so content is never hidden without it.
- **Topic lists are split at the colon when the page builds** (`Topics.astro`), so the copy stays one Markdown list in the MDX file. The description's first letter is capitalized with CSS, so the copy isn't retyped.
- **What I Help With has hairline rows and no blush bands.** Two layouts on one page (bands plus editorial rows) fought each other, and the hairlines already give the long page its structure.
- **Closing band line is "Start with a free 15-minute consultation."**, word for word from the copy (Home and FAQ), kept in `site.booking.invite`.
- **The line in the method path draws with stroke-dashoffset, the nodes fade up 80ms apart.** Plays once. The vertical (phone) version uses its own SVG so the line can run node to node.
- **Header nav cut to four links plus the Book button.** About, What I Help With, Fees & Insurance, Contact. Home is the logo, FAQ moved to the footer. Fewer choices for someone already anxious about reaching out. Placement lives in `site.ts` (`placement: "none"` for Home).
- **How Therapy Works merged into About as "My approach" (`#approach`).** The method and what to expect read better next to who she is. The page's h1 ("Change happens one honest step at a time.") and its "My approaches" list were not carried over: the bio and "At a glance" already name EMDR, CBT and Solution-Focused Therapy. `/how-therapy-works` gets a permanent (308) redirect to `/about#approach`.
- **About's booking button under "At a glance" removed.** The closing band right after it already has one.
- **Method line drawn without non-scaling-stroke.** Chrome measures `stroke-dasharray` in screen space when `vector-effect: non-scaling-stroke` is on, so the draw-in left gaps and stubs. The line SVGs are 2px on their short side, so the stroke stays 1.25px without it.
- **"EMDR Trained" and "elders (65+)" removed from the site.** Anthony's call. Changed in: Home (Good to know, twice), About (bio sentence, At a glance), Contact (contact details), FAQ (Who do you see?, licensing answer, What is EMDR?), What I Help With (EMDR section), `site.ts` (`therapist.emdr` field and the About meta description), `llms.txt`, and the footer. `content/copy.md` is a snapshot and still has them; the Claude Doc needs the same edit.
- **Who I see, new wording (About, At a glance):** "Preteens, teens, and adults. I work with clients individually, and sometimes include family members or others a client chooses to bring in when it would help." Plainer, and it drops the old age group.
- **EMDR moved out of "What brings people here" on Home.** It's a treatment, not a concern. On What I Help With, the EMDR section stays where it is, by Anthony's call (2026-12-04): that page has no approaches or treatments section, and none was invented. EMDR still appears under Approaches on About and in the FAQ.
- **Footer trimmed.** Removed the "My focus is on the individual…" paragraph, the EMDR and education line, the licensing board address (all still on About), and the Good Faith Estimate summary. The full notice stays on Fees & Insurance at `#good-faith-estimate`, linked from the footer's bottom bar on every page. The crisis note keeps its exact wording and stays first in the footer.
- **Social links are inline SVG icons copied from Simple Icons (CC0)**, not an icon font or CDN, so they make no requests.
- **Hero light layer is static.** Gradients and a noise tile only, no drift. Text over it was checked at its lightest and most golden points.
- **Phone bottom bar with Book and Call under 768px.** The header's Book button moves there on phones, so the sticky header stays one row.
- **"Get directions" is a plain Google Maps link** built from the address in `site.ts`, opening in a new tab. No map embed or script, so nothing loads from Google unless someone clicks.

- **Link preview image generated by a script, not at build time** (`npm run og`, `scripts/og-image.ts`). Satori and Sharp stay dev dependencies, the Vercel build doesn't need them, and the PNG is committed. Satori reads the WOFF files from Fontsource (it can't read WOFF2). The PNG is saved with a 256-color palette to keep it near 200 KB, since some messaging apps skip large preview images. A version with her headshot comes after the photo shoot.
- **og:image uses Vercel's production address, canonical and og:url always use `site.url`.** Until the domain points at Vercel, nothing at re-framecounseling.com serves the image, so a texted preview link would show no picture. `VERCEL_PROJECT_PRODUCTION_URL` (set by Vercel at build) is the vercel.app address now and becomes the domain once it's added in Vercel. Local builds fall back to `site.url`.
- **Footer share link is a link to Home that JS turns into a button.** Without JS it still works as a link. With JS it opens the device share sheet, or copies the address and says "Link copied" in a polite live region for 2 seconds. No share widgets, counts or tracking. Closing the share sheet isn't treated as an error.
- **UI/UX standards adopted (2026-12-04), recorded in DESIGN.md.** Impeccable (installed in the project as `.claude/skills/impeccable` and `.claude/agents`, without its auto-run hook) and the Vercel Web Interface Guidelines (a user-level `/web-interface-guidelines` command). Findings are in `docs/ui-audit.md`. The Guidelines' Title Case and second-person rules are not adopted: the house standard is sentence case, and Melissa writes in the first person.
- **12-column grid with no column gaps.** `--grid-page` and `--grid-12` share the same lines, so headings, topic rows, fact rows and the closing block all start text at column 5. The left item pads its own end instead of using a gap, which would shift the inner grid off the outer one.
- **Section headings split off in `Section.astro`.** The component renders its slot and moves a leading h2 into a heading column, so the MDX stays plain Markdown with an optional `label` prop.
- **Marginal labels are capitals, not small caps.** Gantari has no small-caps or oldstyle-figure features (checked in the font files), and synthesized small caps look thin. Impeccable's detector flags labels above headings as a template habit; they're kept because Anthony asked for them, using existing words only. What I Help With topics and the Privacy page have no labels: no existing words worked as labels there without repeating the heading.
- **Pull quote on Home: "You set the pace, and there's no need to share everything at once."** From About (What to expect). It answers the hesitant reader's worry directly.
- **Header Book button outlined.** Keeps one filled button per view on desktop. The phone bottom bar keeps its filled Book: it's the persistent way to book on a phone, and it hides on short screens.
- **Topic names raised to 28px and up.** Gilda Display only reads well at display sizes; the logo wordmark is the one exception.
- **Callout and Contact crisis panel unboxed.** A rule on the left and space instead of a bordered, rounded card.
- **No hover lines on topic and fact rows.** They looked clickable and weren't.
- **Header unsticks and bottom bar hides under 560px of height.** At 200% zoom on a laptop the two fixed bars took about 30% of the screen.

## UI follow-up (2026-12-04)

- **No eyebrow labels above h2s.** The left heading column already marks each section, and labels above headings read as a template habit. Removed from `Section.astro` (the `label` prop is gone) and Home's Fees, Visit and Good to know. The hero's name line stays, by Anthony's call (2026-12-04): on phones it's the only place her name and credentials show above the fold. It's listed as an allowed exception in DESIGN.md.
- **Phone bottom bar waits for the page's own Book button to leave the view.** One filled button per screen view, sticky bars included. An IntersectionObserver watches every filled Book button in `main` (hero and closing block), and pages without a hero button also wait for 200px of scroll. A class set in `reveal.js` before first paint keeps it from flashing; without JS it's always shown.
- **"Book a free consultation" in sentence case**, matching the house standard. `content/copy.md` is a snapshot and still has Title Case; the Claude Doc needs the same edit.
- **Book links say "(opens Headway)" to screen readers only.** Visually hidden text inside each link, from `site.booking.leaves`. The links open in the same tab, unchanged. This closes critique F21 without visible new copy.
- **Home's consultation callout removed.** The offer was on Home three times (hero, the callout after Fees and Visit, the closing block). The callout's wording ("We'll talk about what you're looking for… There's no pressure to continue.") is still in the copy doc and on the FAQ page.
- **About: At a glance moved up**, right after the bio and before My approach, so the quick facts sit next to who she is. Heading order is h1, h2 At a glance, h2 My approach (h3 The Re-Frame Method, h3 What to expect).
- **What I Help With jump list** (`TopicIndex.astro`) built from the page's h2s, so it adds no words. The nav is named by the h1 through `aria-labelledby`.

## Method band and the 12-column rule (2026-12-04)

- **Page grid had a 24px column gap.** `.prose` sets `gap` on both axes, so `.page.prose` picked up a column gap and every page-level item (page intros, What I Help With, FAQ) sat on wider, shifted columns: content started at 60px instead of 192px at 1440. Fixed with `column-gap: 0`.
- **"My approach" on About: heading in columns 1 to 4 above a full-width step row.** Five steps with descriptions don't fit in eight columns, so the step row (and What to expect) run across all 12. The h2 and the "The Re-Frame Method" h3 sit in columns 1 to 4, with the intro beside the h3 in 5 to 12. This is now the stacked-section rule everywhere (Home topics, About At a glance). What to expect moved into its own section on the ground, so the plum band holds only the method.
- **Fees "Getting started" and the Contact crisis panel** get the same 4 + 8 split inside their left rule.
- **Still not 4 + 8, by design (DESIGN.md "Other spans"):** the hero and page intros with a photo (7 + 5), Fees and Visit on Home (6 + 6), Good to know on Home (text and photo), and the pull quote.
- **Method on a plum band, gilt-on-dark instead of gilt.** `--gilt` is 3.1:1 on `--ink`, under 4.5:1 for the plum numeral in the filled step 3. `--gilt-on-dark` (already the footer's gilt) is 5.43:1 both ways. Other pairs: `--on` on plum 11.43:1, `--on` on a lit node 7.23:1, focus ring 8.90:1.
- **The line is a faint base line plus one segment per step** (`li::after`, scaled with `transform`). Per-step segments make the hover state ("the line up to this step") and the phone timeline (uneven step heights) work without measuring anything in JS.
- **Scroll-linked fill uses two timelines.** Desktop follows the whole row (it moves as one); phones follow each step, so a step's segment fills as its node passes 60% of the viewport. Ranges use `entry-crossing` with `vh` offsets.
- **Finished state is the static default.** All nodes lit (gilt glazed over plum), the full line, step 3 solid. Reduced motion, no-JS and the end of every animation show the same thing.
- **The dot is the one place JS drives motion.** It needs a trigger once the line is complete and a path in pixels (the loop SVG stretches). It reads the last node's animation progress instead of duplicating the scroll ranges, and runs once per page view.
- **Steps are focusable list items (`tabindex="0"`), not buttons.** They don't toggle anything that persists; focus is the state. Tapping a step focuses it, tapping elsewhere blurs it, so touch works with CSS only.
- **The method path no longer fades up its nodes.** Under the motion budget only the line moves.

## Handout redesign (2026-12-28)

- **Transom replaced by a design drawn from Melissa's client guide.** She asked for green on December 20 and hoped on December 28 that her handouts would guide the site. Colors were sampled from the PDF.
- **Section headings are Jost in a sage bar, not centered serif.** The brief asked for centered serif headings. In her guide only the page titles are; the section bars are bold Jost on the left. The site follows the guide.
- **Method wording comes from her client guide,** replacing the copy doc's descriptions on Home and About. One line is adapted from "I" to "you": "you do not have to reframe away harm." It sits right after the method because some readers are living with abuse. The worksheet lines, the breathing sheet and the clinician worksheet aren't used.
- **The plum band, scroll dot and "and again" loop are gone.** Her guide shows a plain vertical line. The line still fills with scrolling.
- **Focus topics reordered** to trauma and PTSD, sexual abuse, grief, anxiety, relationship issues. Depression, life transitions and EMDR follow on What I Help With. Relationship work now says it's individual rather than couples therapy.
- **Insurance:** BlueCross and BlueShield, Horizon BCBS of New Jersey and Independence Blue Cross came off until credentialing clears. UnitedHealthcare Medicare Advantage came off because she doesn't take Medicare. Anthem stayed; confirm with her, since it's a Blue Cross company in some states.
- **Book stays the filled button, with Text beside it.** Booking goes to the free consultation in Headway. Text replaces Call in the hero, the closing block and the phone bar.
- **Quick exit goes to weather.gov.** It's neutral, quick, and plausible on anyone's screen. Replacing the page only removes one history entry, so a flag in sessionStorage catches Back to an earlier page of this site. The referrer is withheld. With the phone menu open, Escape closes the menu first.
- **The exit's limits are on the Privacy page.** It can't clear browser history, and someone relying on it for safety needs to know.
- **Real photos kept.** The brief said placeholders, but the headshot and office photos already on the site are hers.
- **Fontsource pinned to version 5.** Version 6 dropped the WOFF files Satori needs.

Copy to carry back into the Claude Doc: ages 13 and up, the topic order, EMDR-trained, the insurance list, text-first contact, the method wording, and the new "Leave this site" section on Privacy.

## Keystatic editor (2026-12-28)

- **Keystatic Cloud, free plan.** Melissa signs in without a GitHub account, and the plan covers 3 people. GitHub sign-in would be free too, but she'd need an account with write access to the code.
- **The editor is a static page, so the site still has no server.** In cloud mode the browser talks to Keystatic Cloud directly and the usual API routes only answer 404, so they and the Vercel adapter are left out. The page mounts React itself because Astro's `client:only` adds inline scripts, which the Content-Security-Policy blocks.
- **A separate, looser policy for `/keystatic` only.** The editor needs inline styles, `api.keystatic.cloud`, and `raw.githubusercontent.com`, where it reads files directly because the repo is public. Public pages keep the strict policy. Its Google Fonts request stays blocked; the editor falls back to a system font.
- **Browsers don't store the editor page (`Cache-Control: no-store`).** When only a header changes, Vercel answers a normal refresh with "not modified" and the browser keeps the old policy. That kept "Failed to fetch" on screen after the policy was fixed.
- **Six short screens instead of whole pages.** Melissa asked to change hours, insurance and wording. Full MDX editing would put layout tags in front of her and let a slip remove a required notice.
- **Hours are set per day, from lists.** Days with matching hours are grouped on the page, and the structured data follows, so nobody types a time format.
- **Checks in the form for Blue Cross, Medicare, Medicaid and "certified".** The message says why. Remove the Blue Cross part in `keystatic.config.ts` when credentialing clears.
- **A change that fails a check stops the build, not the site.** Closing before opening is the main case. Vercel keeps serving the last good version.
- **For edited fields, `main` is the source of truth, not the Claude Doc.** Otherwise a later copy import would undo her changes.
- **`llms.txt` is now generated,** because it repeats the hours and fee.
