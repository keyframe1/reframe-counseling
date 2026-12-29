// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import keystatic from "@keystatic/astro";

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
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !page.includes("/keystatic") }),
    // The editor's server routes save to local files, so they're for `npm run dev`
    // only. The published editor (src/pages/keystatic.astro) uses Keystatic Cloud
    // and needs no server.
    ...(process.argv.includes("dev") ? [react(), keystatic()] : []),
  ],
});
