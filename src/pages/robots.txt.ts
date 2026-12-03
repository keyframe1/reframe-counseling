import type { APIRoute } from "astro";
import { indexable } from "@/lib/indexable";

// Disallows everything until PUBLIC_SITE_INDEXABLE is "true" on launch day.
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL("sitemap-index.xml", site).href;
  const body = indexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`
    : `User-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
