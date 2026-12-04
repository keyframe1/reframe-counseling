import type { APIRoute } from "astro";
import { markGeometry, MARK_VIEWBOX } from "@/lib/fanlight";

// The favicon, drawn from the same geometry as the header logo mark.
// A favicon can't read CSS tokens or web fonts, so colors are the token values
// (--bg, --ink, --gilt) and the R falls back to Georgia. Heavier strokes and
// fewer spokes keep it legible at 16px.
const BG = "#fbf6f2";
const INK = "#4a2c3a";
const GILT = "#9b7b45";

export const GET: APIRoute = () => {
  const { door, fanlight, text } = markGeometry({ stroke: 2.6, spokes: 3 });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK_VIEWBOX}"><path d="${door}" fill="${BG}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><g fill="none" stroke="${GILT}" stroke-width="1.8" stroke-linecap="round">${fanlight.map((d) => `<path d="${d}"/>`).join("")}</g><text x="${text.x}" y="${text.y + 1}" font-family="'Gilda Display',Georgia,serif" font-size="${text.size + 2}" text-anchor="middle" fill="${INK}">R</text></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
};
