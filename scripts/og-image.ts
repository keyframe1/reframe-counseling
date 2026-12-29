// Generates the images made from the logo and the design tokens:
// - public/og/default.png (1200x630), the link preview
// - public/apple-touch-icon.png (180x180)
// - brand/: Melissa's logo as transparent PNGs, for her cards, handouts and profiles
// Run with `npm run og` after changing the wording, the tokens or the logo, and
// commit the PNGs. Nothing here runs at build time or in the browser.
//
// Text is laid out by Satori with the self-hosted Fontsource files (no web
// requests) and turned into paths, then Sharp renders the SVG to PNG.

import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import satori from "satori";
import sharp from "sharp";
import { FRAME_STROKES, FRAME_VIEWBOX } from "../src/lib/logo.ts";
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
  ink: token("ink"),
  pale: token("sage-pale"),
  rust: token("rust"),
  orange: token("logo-accent"),
};

// --- Fonts (local Fontsource files; Satori reads WOFF but not WOFF2) ---------

const font = (pkg: string, file: string): Buffer =>
  readFileSync(fromRoot(`node_modules/@fontsource/${pkg}/files/${file}`));

const fonts = [
  { name: "Playfair", data: font("playfair-display", "playfair-display-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
  { name: "Jost", data: font("jost", "jost-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
  { name: "Josefin", data: font("josefin-sans", "josefin-sans-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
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

// --- The logo -----------------------------------------------------------------

const frameSvg = (color: string, stroke: number): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${FRAME_VIEWBOX}">` +
  `<g fill="none" stroke="${color}" stroke-width="${stroke}">${FRAME_STROKES.map((d) => `<path d="${d}"/>`).join("")}</g></svg>`;

interface LogoColors {
  ink: string;
  accent: string;
}

// `u` is the height of the big letters' font size; everything scales from it.
// Letterspacing adds space after the last letter, so the lines pull it back.
function logo(u: number, colors: LogoColors, stacked: boolean): El {
  const spaced = (size: number, em: number): Style => ({
    fontFamily: "Josefin",
    fontSize: size,
    lineHeight: 1,
    letterSpacing: size * em,
    marginRight: -size * em,
  });
  const markW = u * (stacked ? 3.7 : 3);
  return div({ flexDirection: stacked ? "column" : "row", alignItems: "center" }, [
    img(dataUri(frameSvg(colors.ink, stacked ? 2.4 : 3)), markW, (markW * 72) / 96),
    div(
      {
        flexDirection: "column",
        alignItems: stacked ? "center" : "flex-start",
        ...(stacked ? { marginTop: u * 0.6 } : { marginLeft: u * 0.7, marginTop: u * 0.14 }),
      },
      [
        div(spaced(u, 0.24), [
          div({ color: colors.ink }, "RE"),
          // The hyphen sits closer, so the name reads as one word.
          div({ color: colors.ink, marginLeft: -u * 0.1, marginRight: -u * 0.1 }, "-"),
          div({ color: colors.accent }, "FRAME"),
        ]),
        // Sized and spaced to run the same width as the line above.
        div({ ...spaced(u * 0.64, 0.376), color: colors.ink, marginTop: u * 0.32 }, "COUNSELING"),
      ],
    ),
  ]);
}

async function writePng(svg: string, out: string, palette = false): Promise<void> {
  const path = fromRoot(out);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette, quality: 95 }).toBuffer());
  console.log(`Wrote ${out}`);
}

// Trims to the artwork and adds an even clear margin, so every file is
// optically centered however it's placed.
async function writeLogo(el: El, out: string, margin: number, square = false): Promise<void> {
  const svg = await render(div({ width: 4200, height: 3200, alignItems: "center", justifyContent: "center" }, el), 4200, 3200);
  const art = await sharp(Buffer.from(svg)).trim({ threshold: 0 }).toBuffer({ resolveWithObject: true });
  const { width, height } = art.info;
  const side = Math.max(width, height);
  const padX = margin + (square ? Math.floor((side - width) / 2) : 0);
  const padY = margin + (square ? Math.floor((side - height) / 2) : 0);
  const path = fromRoot(out);
  mkdirSync(dirname(path), { recursive: true });
  const clear = { r: 0, g: 0, b: 0, alpha: 0 };
  await sharp(art.data)
    .extend({ top: padY, bottom: padY, left: padX, right: padX, background: clear })
    .withMetadata({ density: 300 })
    .png({ compressionLevel: 9 })
    .toFile(path);
  console.log(`Wrote ${out}`);
}

const onGround = (inner: string, w: number, h: number, ground: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
  `<rect width="${w}" height="${h}" fill="${ground}"/>${inner}</svg>`;

const color: LogoColors = { ink: c.ink, accent: c.orange };
const white: LogoColors = { ink: "#ffffff", accent: "#ffffff" };

// Link preview: the logo as it is on her card, on the same sage.
const t = site.therapist;
const preview = div({ width: 1200, height: 630, flexDirection: "column", alignItems: "center", justifyContent: "center" }, [
  logo(74, color, true),
  div({ fontFamily: "Playfair", fontSize: 46, color: c.ink, marginTop: 52 }, "Therapy in Metairie and across Louisiana"),
  div({ fontFamily: "Jost", fontSize: 30, color: c.rust, marginTop: 14 }, `${t.name}, ${t.credentials}`),
]);
await writePng(onGround(await render(preview, 1200, 630), 1200, 630, c.pale), "public/og/default.png", true);

const icon = div({ width: 180, height: 180, alignItems: "center", justifyContent: "center" }, img(dataUri(frameSvg(c.ink, 5)), 136, 102));
await writePng(onGround(await render(icon, 180, 180), 180, 180, c.pale), "public/apple-touch-icon.png", true);

await writeLogo(logo(340, color, true), "brand/re-frame-logo-stacked.png", 160);
await writeLogo(logo(340, white, true), "brand/re-frame-logo-stacked-white.png", 160);
await writeLogo(logo(340, color, false), "brand/re-frame-logo-horizontal.png", 160);
await writeLogo(logo(340, white, false), "brand/re-frame-logo-horizontal-white.png", 160);
await writeLogo(img(dataUri(frameSvg(c.ink, 3.4)), 1600, 1200), "brand/re-frame-mark.png", 260, true);
