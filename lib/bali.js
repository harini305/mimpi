// A soft, simplified outline of Bali, in a 100-wide coordinate space (west tip at x=0).
// Used by the hero "island zoom-through", the springs swap frame and the coast map.

const POINTS = [
  [0, 11], [5, 8.4], [10, 7.6], [16, 8.6], [24, 10.4], [32, 12.6], [39, 13.4], [46, 12.6],
  [54, 11], [62, 9], [70, 7.4], [77, 7.6], [83, 9.6], [88, 12.8], [90.5, 17], [89, 22.5],
  [85.5, 27.5], [81, 31], [75.5, 34.6], [70, 38], [64, 41.6], [59, 44.6], [56, 47.6],
  [55.6, 51], [57.6, 53.8], [56.4, 57.2], [51.6, 58.6], [46.6, 57.4], [45.4, 53.6],
  [46.6, 50], [42.6, 46.4], [35.6, 41.6], [27.6, 35.6], [19.6, 28.6], [12, 21.6], [5, 15.6],
];

// Closed Catmull-Rom spline -> cubic Bezier path, for a soft coastline.
function smoothPath(pts, tension = 0.5) {
  const n = pts.length;
  const f = (v) => Math.round(v * 100) / 100;
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1x = p1[0] + ((p2[0] - p0[0]) / 6) * tension * 2;
    const c1y = p1[1] + ((p2[1] - p0[1]) / 6) * tension * 2;
    const c2x = p2[0] - ((p3[0] - p1[0]) / 6) * tension * 2;
    const c2y = p2[1] - ((p3[1] - p1[1]) / 6) * tension * 2;
    d += ` C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return `${d}Z`;
}

export const BALI_PATH = smoothPath(POINTS);
export const BALI_BOX = { w: 91, h: 59 };

// Resort points on the coast, and inland anchors the zoom flies into.
export const RESORT_POINTS = {
  menjangan: { coast: [9, 7.9], anchor: [20, 17] },
  tulamben: { coast: [80, 8.4], anchor: [74, 19] },
};

// The "dream line": a looping gold thread from Menjangan to Tulamben, echoing the logo's line.
export const DREAM_LINE =
  'M9 7.9 C14 2, 20 2, 22 8 S 28 16, 33 10 S 40 2, 45 8 S 51 16, 56 9 S 64 2, 68 7 S 75 13, 80 8.4';
