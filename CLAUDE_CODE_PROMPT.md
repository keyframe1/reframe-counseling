# First Claude Code prompt

Before pasting: open the repo folder on your PC (it should contain this kit's files), and replace `<GITHUB_REPO_URL>` with your repo's URL.

---

Read `CLAUDE.md` first and follow it for everything below. This folder holds a starter kit: `CLAUDE.md`, `content/copy.md`, `src/content/site.ts`, `src/lib/schema.ts`, `public/llms.txt`, `docs/design-directions.json` and `docs/design-reference/`. Keep every kit file.

**1. Git**
- Check `node -v` is 20 or newer (or whatever the current Astro release requires) and `git --version` works. Stop and tell me if not.
- If this folder isn't a git repo yet, run `git init -b main`.
- Add the remote: `git remote add origin <GITHUB_REPO_URL>` (skip if `origin` exists and matches).
- If the remote already has commits (a README or license made on GitHub), pull them in first with `git pull origin main --allow-unrelated-histories` and keep both.

**2. Scaffold**
- Create an Astro project (minimal template, TypeScript strict). `npm create astro@latest` doesn't like a non-empty folder, so scaffold into a temporary sibling folder and move its files in without overwriting any kit file. Delete the temp folder after.
- Add `@astrojs/mdx`, `@astrojs/sitemap`, `@vercel/analytics`, `@fontsource/brygada-1918`, `@fontsource/commissioner`.
- `tsconfig.json`: strict, with `"paths": { "@/*": ["src/*"] }` so the kit's `@/content/site` imports resolve.
- `astro.config.mjs`: `site: "https://re-framecounseling.com"`, static output, mdx and sitemap integrations.
- `.gitignore` covers `node_modules`, `dist`, `.astro`, `.env*` and `.vercel`.

**3. Content**
- Define a `pages` content collection in `src/content.config.ts` (glob loader over `src/content/pages/*.mdx`, frontmatter: `slug`).
- Split `content/copy.md` into one MDX file per page in `src/content/pages/`, using its `## N. Page name` headings. Leave out sections 9 and 10 (not launched) and the Footer section (the footer is a component).
- `*Headline:*` lines become the page's h1. Other `*Label:*` lines are notes for you, not copy.
- `*Button:* Book a Free Consultation` becomes `<BookButton />`, which reads `site.booking`.
- `[Placeholder: ...]` lines become `<Placeholder>`, shown only in development (`import.meta.env.DEV`).
- The insurance list renders from `site.insurance`. Don't retype it.

**4. Pages and layout**
- One route per `pages` entry in `site.ts` with `launch: true`, rendering its MDX through `BaseLayout.astro`, which sets the title, description, canonical URL and the robots meta from `site.ts`.
- Header: logo mark plus "Re-Frame Counseling", the seven header links, the booking button. Mobile menu below 900px (the only client-side JS on the site, kept small, works with keyboard).
- Footer: everything in the copy's Footer section, built from `site.ts`, plus the three footer links.
- Skip link, and a 404 page in the same style.

**5. Frame Shop design**
- Build it exactly as `CLAUDE.md` describes, using the two files in `docs/design-reference/` as the visual reference. Tokens in `src/styles/tokens.css`, Frame Shop values from `docs/design-directions.json` (`d01`).
- Components: `Frame.astro` (moulding + mats, sizes sm/md/lg, finish walnut/gilt/white), `BookButton.astro`, `PhotoPlaceholder.astro` (framed, labeled "Example photo"), `MethodSteps.astro`, `CrisisNote.astro`.

**6. Search setup, preview-safe**
- JSON-LD: `practiceSchema()` in `BaseLayout.astro`, `faqSchema()` on the FAQ page built from its questions and answers.
- Sitemap through `@astrojs/sitemap`. `src/pages/robots.txt.ts` disallows everything unless `PUBLIC_SITE_INDEXABLE` is `"true"`, and the robots meta is `noindex, nofollow` until then.
- `vercel.json` headers: a strict Content-Security-Policy (self plus Vercel Analytics only), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` turning off camera, microphone and geolocation.

**7. Check and commit**
- `npm run build` and `npx astro check` pass with no errors. Run `npm run dev` and tell me which URLs to check.
- Create `docs/decisions.md` from the decisions in `CLAUDE.md`, dated today, including "Astro over Next.js: static marketing site, no app features, fastest pages, and a clean path to Keystatic editing."
- Commit as "Initial site: Frame Shop preview with Melissa's copy" and push to `origin main`.
- Then list anything from `copy.md` you couldn't place, and anything you had to guess.
