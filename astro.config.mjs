// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://re-framecounseling.com",
  output: "static",
  trailingSlash: "never",
  build: {
    format: "file",
    // Keep CSS in files so the Content-Security-Policy can stay strict (no inline styles).
    inlineStylesheets: "never",
  },
  vite: {
    build: {
      // Keep scripts in files too, for the same reason.
      assetsInlineLimit: 0,
    },
  },
  integrations: [mdx(), sitemap()],
});
