import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One MDX file per page, split from content/copy.md.
// Frontmatter `slug` matches the page's `slug` in src/content/site.ts.
const pages = defineCollection({
  loader: glob({
    pattern: "*.mdx",
    base: "./src/content/pages",
    // Use the file name as the id, so a slug like "/" never becomes an id.
    generateId: ({ entry }) => entry.replace(/\.mdx$/, ""),
  }),
  schema: z.object({
    slug: z.string().startsWith("/"),
  }),
});

export const collections = { pages };
