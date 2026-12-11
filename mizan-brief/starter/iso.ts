// 2:1 isometric helpers. World coords: x (right-down), y (left-down), z (up).
export const TILE = 40; // px per world unit
const COS = Math.cos(Math.PI / 6); // 30 degrees

export function iso(x: number, y: number, z = 0, s = TILE) {
  return { x: (x - y) * COS * s, y: (x + y) * 0.5 * s - z * s };
}

export function pts(points: { x: number; y: number }[]) {
  return points.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
}

// Box faces for an iso block at world (x,y,z) with size (w,d,h).
export function boxFaces(x: number, y: number, z: number, w: number, d: number, h: number, s = TILE) {
  const P = (a: number, b: number, c: number) => iso(a, b, c, s);
  const top   = [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const left  = [P(x, y + d, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x, y + d, z)];
  const right = [P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x + w, y, z)];
  return { top: pts(top), left: pts(left), right: pts(right) };
}

// Shade a hex color by factor (-1..1).
export function shade(hex: string, f: number) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const t = f < 0 ? 0 : 255, p = Math.abs(f);
  const c = (v: number) => Math.round((t - v) * p + v);
  return `#${((1 << 24) + (c(r) << 16) + (c(g) << 8) + c(b)).toString(16).slice(1)}`;
}

// Quadratic bezier path string between two screen points with arc height.
export function arcPath(a: { x: number; y: number }, b: { x: number; y: number }, lift = 40) {
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - lift;
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}
