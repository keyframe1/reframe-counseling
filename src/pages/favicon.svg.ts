import type { APIRoute } from "astro";
import { markGeometry, MARK_VIEWBOX, type GlassTint } from "@/lib/fanlight";

// The favicon, drawn from the same "mark" geometry as the header logo.
// A favicon can't read CSS tokens or web fonts, so colors are the token values
// (--bg, --ink, --gilt, --glass-*) and the R falls back to Georgia. Heavier
// strokes and fewer spokes keep it legible at 16px.
const BG = "#fbf6f2";
const INK = "#4a2c3a";
const GILT = "#9b7b45";
const GLASS: Record<GlassTint, string> = { blush: "#f3d9d0", gold: "#efe0bd", plum: "#d9c3cf" };

export const GET: APIRoute = () => {
  const { door, fan, text } = markGeometry({ stroke: 2.6, spokes: 3 });
  const panes = fan.panes.map((p) => `<path d="${p.d}" fill="${GLASS[p.tint]}"/>`).join("");
  const leading = fan.leading.map((d) => `<path d="${d}"/>`).join("");
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK_VIEWBOX}">` +
    `<path d="${door}" fill="${BG}"/>` +
    `<g>${panes}</g>` +
    `<g fill="none" stroke="${GILT}" stroke-width="1.6" stroke-linecap="round">${leading}</g>` +
    `<path d="${door}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<text x="${text.x}" y="${text.y + 1}" font-family="'Gilda Display',Georgia,serif" font-size="${text.size + 2}" text-anchor="middle" fill="${INK}">R</text>` +
    `</svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
};
