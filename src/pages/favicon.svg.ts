import type { APIRoute } from "astro";
import { FRAME_STROKES } from "@/lib/logo";

// The favicon: the logo's open frame on pale sage. A favicon can't read CSS
// tokens, so these are the values of --sage-pale, --ink and --logo-accent.
export const GET: APIRoute = () => {
  const [top, bottom] = FRAME_STROKES;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">` +
    `<rect width="96" height="96" rx="18" fill="#e7ece2"/>` +
    `<g fill="none" stroke-width="7" transform="translate(0 12)">` +
    `<path d="${top}" stroke="#b8702f"/><path d="${bottom}" stroke="#463c32"/>` +
    `</g></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
};
