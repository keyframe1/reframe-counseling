// Melissa's logo from her business card, redrawn: an open, slightly tilted
// frame made of two corner strokes. A 76 by 54 rectangle with square corners,
// turned 5 degrees, open at the top left and bottom right. Shared by the
// header, footer, favicon, photo frames and scripts/og-image.ts.
const W = 76;
const H = 54;
const TILT = (-5 * Math.PI) / 180;
const OPEN = 13; // how far each stroke stops short at an open corner

const at = (x: number, y: number): string => {
  const dx = x - W / 2;
  const dy = y - H / 2;
  const px = 48 + dx * Math.cos(TILT) - dy * Math.sin(TILT);
  const py = 36 + dx * Math.sin(TILT) + dy * Math.cos(TILT);
  return `${px.toFixed(2)} ${py.toFixed(2)}`;
};

export const FRAME_VIEWBOX = "0 0 96 72";
export const FRAME_STROKES = [
  `M${at(OPEN, 0)} L${at(W, 0)} L${at(W, H - OPEN)}`,
  `M${at(0, OPEN)} L${at(0, H)} L${at(W - OPEN, H)}`,
] as const;
