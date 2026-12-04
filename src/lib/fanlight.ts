// Geometry for the transom fanlight, shared by Fanlight.astro, the logo mark and
// the favicon so all of them are drawn from the same code.
//
// "full": a double outer arch (two concentric arcs, like trim moulding), an inner
// arch, a hub with a second concentric arc, spokes at equal angles from the hub
// to the inner arch ending in small round bosses, and tinted glass panes between
// the spokes, alternating blush, pale gold and dusty plum.
// "mark": the logo's simplified version: double arch, hub, spokes and panes, no
// bosses, sized to sit inside the door shape.

export type GlassTint = "blush" | "gold" | "plum";
export const TINTS: readonly GlassTint[] = ["blush", "gold", "plum"];

export interface Pane {
  d: string;
  tint: GlassTint;
}

export interface Dot {
  cx: number;
  cy: number;
  r: number;
}

export interface FanlightDrawing {
  panes: Pane[];
  leading: string[]; // the gilt lines drawn over the panes
  dots: Dot[];
}

export interface FanlightGeometry {
  cx: number;
  cy: number; // the base (spring) line
  r: number; // outer radius
  spokes?: number;
  trimGap?: number; // gap between the two outer arcs
  innerRatio?: number; // inner arch, as a share of r
  hubRatio?: number;
  hubRingRatio?: number; // second hub arc; 0 for none
  dotR?: number; // boss at the end of each spoke; 0 for none
  base?: boolean;
}

const n = (v: number): string => (Math.round(v * 100) / 100).toString();

const at = (cx: number, cy: number, r: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy - r * Math.sin(a)];
};

const pt = (p: [number, number]): string => `${n(p[0])} ${n(p[1])}`;

// Upper semicircle from the left end of the base line to the right end.
const arch = (cx: number, cy: number, r: number): string =>
  `M${n(cx - r)} ${n(cy)} A${n(r)} ${n(r)} 0 0 1 ${n(cx + r)} ${n(cy)}`;

// A ring sector between radii r1 < r2 and angles a1 < a2 (degrees, 0 = right).
const sector = (cx: number, cy: number, r1: number, r2: number, a1: number, a2: number): string =>
  [
    `M${pt(at(cx, cy, r1, a1))}`,
    `L${pt(at(cx, cy, r2, a1))}`,
    `A${n(r2)} ${n(r2)} 0 0 0 ${pt(at(cx, cy, r2, a2))}`,
    `L${pt(at(cx, cy, r1, a2))}`,
    `A${n(r1)} ${n(r1)} 0 0 1 ${pt(at(cx, cy, r1, a1))}`,
    "Z",
  ].join(" ");

export function fanlight({
  cx,
  cy,
  r,
  spokes = 7,
  trimGap = 3.75,
  innerRatio = 0.82,
  hubRatio = 0.17,
  hubRingRatio = 0.24,
  dotR = 1.5,
  base = true,
}: FanlightGeometry): FanlightDrawing {
  const inner = r * innerRatio;
  const hub = r * hubRatio;
  const hubRing = r * hubRingRatio;
  const paneFrom = hubRingRatio > 0 ? hubRing : hub;
  const step = 180 / (spokes + 1);
  const angles = Array.from({ length: spokes }, (_, i) => step * (i + 1));
  const edges = [0, ...angles, 180];

  const panes: Pane[] = edges.slice(0, -1).map((a, i) => ({
    d: sector(cx, cy, paneFrom, inner, a, edges[i + 1] ?? 180),
    tint: TINTS[i % TINTS.length] ?? "blush",
  }));

  const leading = [arch(cx, cy, r)];
  if (trimGap > 0) leading.push(arch(cx, cy, r - trimGap));
  leading.push(arch(cx, cy, inner), arch(cx, cy, hub));
  if (hubRingRatio > 0) leading.push(arch(cx, cy, hubRing));
  for (const a of angles) leading.push(`M${pt(at(cx, cy, hub, a))} L${pt(at(cx, cy, inner, a))}`);
  if (base) leading.push(`M${n(cx - r)} ${n(cy)} H${n(cx + r)}`);

  const dots: Dot[] =
    dotR > 0
      ? angles.map((a) => {
          const [x, y] = at(cx, cy, inner, a);
          return { cx: Math.round(x * 100) / 100, cy: Math.round(y * 100) / 100, r: dotR };
        })
      : [];

  return { panes, leading, dots };
}

// The closing call to action's fanlight: viewBox 0 0 120 63.
export const FULL_VIEWBOX = "0 0 120 63";
export const fullFanlight = (): FanlightDrawing => fanlight({ cx: 60, cy: 61.5, r: 58 });

// The logo: an arch-topped door with the "mark" fanlight in the arch and "R" below.
// viewBox 0 0 32 44. `stroke` is in viewBox units (the favicon draws heavier).
export const MARK_VIEWBOX = "0 0 32 44";

export interface MarkOptions {
  stroke: number;
  spokes: number;
}

export function markGeometry({ stroke, spokes }: MarkOptions): {
  door: string;
  fan: FanlightDrawing;
  text: { x: number; y: number; size: number };
} {
  const inset = stroke / 2 + 0.5;
  const cx = 16;
  const spring = 16; // where the arch meets the straight sides
  const r = cx - inset;
  const bottom = 44 - inset;
  const door = `M${n(cx - r)} ${bottom} V${spring} A${n(r)} ${n(r)} 0 0 1 ${n(cx + r)} ${spring} V${bottom} Z`;
  // The door's own arch is the outer line; the fanlight's arch sits just inside
  // it, so together they read as the double arch.
  const fan = fanlight({
    cx,
    cy: spring,
    r: r - 2.4,
    spokes,
    trimGap: 0,
    innerRatio: 1,
    hubRatio: 0.26,
    hubRingRatio: 0,
    dotR: 0,
  });
  // Optical center of a capital R in the space below the spring line.
  return { door, fan, text: { x: cx + 0.3, y: 36.2, size: 16 } };
}
