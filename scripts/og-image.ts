// Generates the link-preview image (public/og/default.png, 1200x630) and the
// Apple touch icon (public/apple-touch-icon.png, 180x180).
// Run with `npm run og` after changing the wording, the tokens or the fanlight,
// and commit the PNGs. Nothing here runs at build time or in the browser.
//
// Text is laid out by Satori with the self-hosted Fontsource files (no web
// requests) and turned into paths, then Sharp renders the SVG to PNG.
// Colors are read from src/styles/tokens.css so the image follows the design.
//
// TODO: after Melissa's photo shoot, make a version with her headshot.

import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import satori from "satori";
import sharp from "sharp";
import { fullFanlight, FULL_VIEWBOX, markGeometry, MARK_VIEWBOX, type GlassTint } from "../src/lib/fanlight.ts";
import { site } from "../src/content/site.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const fromRoot = (p: string): string => resolve(root, p);

// --- Tokens -----------------------------------------------------------------

const tokensCss = readFileSync(fromRoot("src/styles/tokens.css"), "utf8");
const token = (name: string): string => {
  const match = new RegExp(`--${name}:\\s*([^;]+);`).exec(tokensCss);
  const value = match?.[1]?.trim();
  if (!value) throw new Error(`Token --${name} not found in tokens.css`);
  return value;
};

const c = {
  bg: token("bg"),
  ph: token("ph"),
  ink: token("ink"),
  muted: token("muted"),
  gilt: token("gilt"),
  glassOpacity: Number(token("glass-opacity")),
  grainOpacity: Number(token("grain-opacity")),
};
const glass: Record<GlassTint, string> = {
  blush: token("glass-blush"),
  gold: token("glass-gold"),
  plum: token("glass-plum"),
};

// --- Fonts (local Fontsource files; Satori reads WOFF but not WOFF2) ---------

const font = (pkg: string, file: string): Buffer =>
  readFileSync(fromRoot(`node_modules/@fontsource/${pkg}/files/${file}`));

const fonts = [
  { name: "Gilda Display", data: font("gilda-display", "gilda-display-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
  { name: "Gantari", data: font("gantari", "gantari-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
  { name: "Gantari", data: font("gantari", "gantari-latin-500-normal.woff"), weight: 500 as const, style: "normal" as const },
];

// --- Satori elements, without React ------------------------------------------

type Style = Record<string, string | number>;
interface El {
  type: string;
  props: { style?: Style; src?: string; width?: number; height?: number; children?: El | El[] | string };
}
const div = (style: Style, children?: El | El[] | string): El => ({ type: "div", props: { style: { display: "flex", ...style }, children } });
const img = (src: string, width: number, height: number, style: Style = {}): El => ({ type: "img", props: { src, width, height, style } });

const dataUri = (svg: string): string => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

const render = async (el: El, width: number, height: number): Promise<string> =>
  // Satori is typed for React nodes; this plain object has the same shape.
  satori(el as unknown as Parameters<typeof satori>[0], { width, height, fonts });

// --- Drawings ----------------------------------------------------------------

// The "full" fanlight, as on the closing call to action. `stroke` is in viewBox units.
function fanlightSvg(stroke: number): string {
  const { panes, leading, dots } = fullFanlight();
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${FULL_VIEWBOX}">` +
    `<g opacity="${c.glassOpacity}">${panes.map((p) => `<path d="${p.d}" fill="${glass[p.tint]}"/>`).join("")}</g>` +
    `<g fill="none" stroke="${c.gilt}" stroke-width="${stroke}" stroke-linecap="round">${leading.map((d) => `<path d="${d}"/>`).join("")}</g>` +
    `<g fill="${c.gilt}">${dots.map((d) => `<circle cx="${d.cx}" cy="${d.cy}" r="${d.r}"/>`).join("")}</g>` +
    `</svg>`
  );
}

// The logo's door and "mark" fanlight, without the R (Satori sets the R in Gilda Display).
function doorSvg(stroke: number): string {
  const { door, fan } = markGeometry({ stroke, spokes: 5 });
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK_VIEWBOX}">` +
    `<g opacity="${c.glassOpacity}">${fan.panes.map((p) => `<path d="${p.d}" fill="${glass[p.tint]}"/>`).join("")}</g>` +
    `<g fill="none" stroke="${c.gilt}" stroke-width="${stroke * 0.8}" stroke-linecap="round">${fan.leading.map((d) => `<path d="${d}"/>`).join("")}</g>` +
    `<path d="${door}" fill="none" stroke="${c.ink}" stroke-width="${stroke}" stroke-linejoin="round"/>` +
    `</svg>`
  );
}

// Paper grain: the same noise tile as --grain, tinted ink, at --grain-opacity.
const grain = (w: number, h: number): string =>
  `<filter id="grain" x="0" y="0" width="100%" height="100%">` +
  `<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/>` +
  `<feColorMatrix values="0 0 0 0 0.29 0 0 0 0 0.17 0 0 0 0 0.23 0 0 0 1 0"/>` +
  `</filter>` +
  `<rect width="${w}" height="${h}" filter="url(#grain)" opacity="${c.grainOpacity}"/>`;

// Wraps Satori's output (text as paths) over a solid ground.
const onGround = (inner: string, w: number, h: number, ground: string, withGrain: boolean): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
  `<rect width="${w}" height="${h}" fill="${ground}"/>` +
  (withGrain ? grain(w, h) : "") +
  inner +
  `</svg>`;

async function writePng(svg: string, out: string): Promise<void> {
  const path = fromRoot(out);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer());
  console.log(`Wrote ${out}`);
}

// --- Open Graph image: 1200x630 ---------------------------------------------

async function ogImage(): Promise<void> {
  const W = 1200;
  const H = 630;
  const fanW = 300;
  const fanH = (fanW * 63) / 120;
  const t = site.therapist;

  const layout = div(
    { width: W, height: H, flexDirection: "column", alignItems: "center", justifyContent: "center" },
    [
      img(dataUri(fanlightSvg(1.1)), fanW, fanH, { marginBottom: 32 }),
      div({ fontFamily: "Gilda Display", fontSize: 92, lineHeight: 1.05, color: c.ink }, site.name),
      div({ fontFamily: "Gantari", fontWeight: 500, fontSize: 40, lineHeight: 1.3, color: c.ink, marginTop: 22 }, "Therapy in Metairie and across Louisiana"),
      div({ fontFamily: "Gantari", fontWeight: 400, fontSize: 30, lineHeight: 1.3, color: c.muted, marginTop: 14 }, `${t.name}, ${t.credentials}`),
    ],
  );

  await writePng(onGround(await render(layout, W, H), W, H, c.ph, true), "public/og/default.png");
}

// --- Apple touch icon: 180x180, the logo mark on --bg ------------------------

async function touchIcon(): Promise<void> {
  const S = 180;
  const doorH = 140;
  const scale = doorH / 44;
  const doorW = 32 * scale;
  const left = (S - doorW) / 2;
  const top = (S - doorH) / 2;
  const { text } = markGeometry({ stroke: 1.6, spokes: 5 });
  const rSize = text.size * scale;

  const layout = div({ width: S, height: S, position: "relative" }, [
    img(dataUri(doorSvg(1.6)), doorW, doorH, { position: "absolute", left, top }),
    // Center the R on the mark's text position; the box is one em tall.
    div(
      {
        position: "absolute",
        left: left + text.x * scale - rSize / 2,
        top: top + text.y * scale - rSize * 0.86,
        width: rSize,
        height: rSize,
        justifyContent: "center",
        fontFamily: "Gilda Display",
        fontSize: rSize,
        lineHeight: 1,
        color: c.ink,
      },
      "R",
    ),
  ]);

  await writePng(onGround(await render(layout, S, S), S, S, c.bg, false), "public/apple-touch-icon.png");
}

await ogImage();
await touchIcon();
