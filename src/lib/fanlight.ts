// Geometry for the transom fanlight, shared by Fanlight.astro, the logo mark and
// the favicon so all three are drawn from the same code.
//
// The fanlight is an outer semicircle on a base line, a thin inner arc at
// `innerRatio` of the radius, a small hub semicircle at the base center, and
// `spokes` bars at equal angles running from the hub to the inner arc.

export interface FanlightGeometry {
  cx: number;
  cy: number; // the base line (spring line)
  r: number;
  spokes?: number;
  innerRatio?: number;
  hubRatio?: number;
  base?: boolean;
}

const round = (n: number): string => (Math.round(n * 100) / 100).toString();

const point = (cx: number, cy: number, r: number, deg: number): string => {
  const a = (deg * Math.PI) / 180;
  return `${round(cx + r * Math.cos(a))} ${round(cy - r * Math.sin(a))}`;
};

const arc = (cx: number, cy: number, r: number): string =>
  `M${round(cx - r)} ${round(cy)} A${round(r)} ${round(r)} 0 0 1 ${round(cx + r)} ${round(cy)}`;

export function fanlightPaths({
  cx,
  cy,
  r,
  spokes = 7,
  innerRatio = 0.88,
  hubRatio = 0.2,
  base = true,
}: FanlightGeometry): string[] {
  const inner = r * innerRatio;
  const hub = r * hubRatio;
  const step = 180 / (spokes + 1);
  const bars = Array.from({ length: spokes }, (_, i) => step * (i + 1)).map(
    (deg) => `M${point(cx, cy, hub, deg)} L${point(cx, cy, inner, deg)}`,
  );
  const paths = [arc(cx, cy, r), arc(cx, cy, inner), arc(cx, cy, hub), ...bars];
  if (base) paths.push(`M${round(cx - r)} ${round(cy)} H${round(cx + r)}`);
  return paths;
}

// The logo: an arch-topped door with a small fanlight in the arch and "R" below.
// viewBox 0 0 32 44. `stroke` is in viewBox units (the favicon draws heavier).
export interface MarkOptions {
  stroke: number;
  spokes: number;
}

export const MARK_VIEWBOX = "0 0 32 44";

export function markGeometry({ stroke, spokes }: MarkOptions): {
  door: string;
  fanlight: string[];
  text: { x: number; y: number; size: number };
} {
  const inset = stroke / 2 + 0.5;
  const cx = 16;
  const spring = 16; // where the arch meets the straight sides
  const r = cx - inset;
  const bottom = 44 - inset;
  const door = `M${round(cx - r)} ${bottom} V${spring} A${round(r)} ${round(r)} 0 0 1 ${round(cx + r)} ${spring} V${bottom} Z`;
  const fanlight = fanlightPaths({ cx, cy: spring, r: r - 3, spokes, hubRatio: 0.24, innerRatio: 1, base: true }).slice(1);
  // Optical center of a capital R in the space below the spring line.
  return { door, fanlight, text: { x: cx + 0.3, y: 36.2, size: 16 } };
}
