// Architectural drafting plates for the /websites/ "What you receive" cards, in card order (01 to 19).
// Each drawing is a list of strokes in a 160 x 120 box. List order is paint order (fills hide what sits behind them);
// InkArt times the draw-on by layer instead: faint guides first, ink second, the saffron accent last.

export type InkStroke = { d: string; w: number; a?: boolean; f?: boolean; g?: boolean };

const n = (v: number) => String(Math.round(v * 100) / 100);
const p = (x: number, y: number) => `${n(x)} ${n(y)}`;

const G = (d: string, w = 0.7): InkStroke => ({ d, w, g: true });
const L = (d: string, w = 1.15): InkStroke => ({ d, w });
const S = (d: string, w = 0.85): InkStroke => ({ d, w });
const F = (d: string, w = 1.15): InkStroke => ({ d, w, f: true });
const A = (d: string, w = 1.25): InkStroke => ({ d, w, a: true });
const AF = (d: string, w = 1.25): InkStroke => ({ d, w, a: true, f: true });

const BASE = 102;

const ln = (x1: number, y1: number, x2: number, y2: number) => `M${p(x1, y1)}L${p(x2, y2)}`;

function pl(...v: number[]) {
  let d = `M${p(v[0], v[1])}`;
  for (let i = 2; i < v.length; i += 2) d += `L${p(v[i], v[i + 1])}`;
  return d;
}

const poly = (...v: number[]) => `${pl(...v)}Z`;
const rect = (x: number, y: number, w: number, h: number) => `M${p(x, y)}H${n(x + w)}V${n(y + h)}H${n(x)}Z`;

function rr(x: number, y: number, w: number, h: number, r: number) {
  const a = `A${n(r)} ${n(r)} 0 0 1`;
  return `M${p(x + r, y)}H${n(x + w - r)}${a} ${p(x + w, y + r)}V${n(y + h - r)}${a} ${p(x + w - r, y + h)}H${n(x + r)}${a} ${p(x, y + h - r)}V${n(y + r)}${a} ${p(x + r, y)}Z`;
}

const ell = (cx: number, cy: number, rx: number, ry = rx) =>
  `M${p(cx, cy - ry)}A${n(rx)} ${n(ry)} 0 1 1 ${p(cx, cy + ry)}A${n(rx)} ${n(ry)} 0 1 1 ${p(cx, cy - ry)}`;
const circ = (cx: number, cy: number, r: number) => ell(cx, cy, r);

function dash(x1: number, y1: number, x2: number, y2: number, on = 2, off = 1.6) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  let d = "";
  for (let t = 0; t < len; t += on + off) {
    const e = Math.min(t + on, len);
    d += `M${p(x1 + ux * t, y1 + uy * t)}L${p(x1 + ux * e, y1 + uy * e)}`;
  }
  return d;
}

function dpl(...v: number[]) {
  let d = "";
  for (let i = 2; i < v.length; i += 2) d += dash(v[i - 2], v[i - 1], v[i], v[i + 1]);
  return d;
}

const cross = (x: number, y: number, s = 3.5) => ln(x - s, y, x + s, y) + ln(x, y - s, x, y + s) + circ(x, y, s * 0.5);
const head = (x: number, y: number, ang: number, s = 3) =>
  pl(x + s * Math.cos(ang + 2.6), y + s * Math.sin(ang + 2.6), x, y, x + s * Math.cos(ang - 2.6), y + s * Math.sin(ang - 2.6));
const dimH = (x1: number, x2: number, y: number) => ln(x1, y, x2, y) + head(x1, y, Math.PI, 2.6) + head(x2, y, 0, 2.6);
const check = (x: number, y: number, s: number) => pl(x, y, x + s * 0.36, y + s * 0.36, x + s, y - s * 0.42);
const base = () => G(ln(8, BASE, 152, BASE) + ln(8, BASE - 2, 8, BASE + 2) + ln(152, BASE - 2, 152, BASE + 2));

function rules(x: number, y: number, w: number, count: number, gap: number) {
  const lens = [1, 0.88, 0.95, 0.8];
  let d = "";
  for (let i = 0; i < count; i++) d += ln(x, y + i * gap, x + w * (i === count - 1 && count > 1 ? 0.6 : lens[i % 4]), y + i * gap);
  return d;
}

function sitemap() {
  const node = (cx: number, y: number, w: number, h: number) => rect(cx - w / 2, y, w, h);
  return [
    base(),
    G(dash(36, 24, 36, 96) + dash(80, 22, 80, 96) + dash(124, 24, 124, 96)),
    G(cross(16, 18) + cross(144, 18)),
    L(ln(80, 40, 80, 48) + ln(36, 48, 124, 48) + ln(36, 48, 36, 56) + ln(80, 48, 80, 56) + ln(124, 48, 124, 56)),
    L(ln(36, 70, 36, 78) + ln(80, 70, 80, 74) + ln(64, 74, 96, 74) + ln(64, 74, 64, 78) + ln(96, 74, 96, 78) + ln(124, 70, 124, 78)),
    F(node(80, 26, 28, 14)),
    F(node(36, 56, 24, 14) + node(80, 56, 24, 14) + node(124, 56, 24, 14)),
    F(node(36, 78, 16, 12) + node(64, 78, 16, 12) + node(96, 78, 16, 12) + node(124, 78, 16, 12)),
    S(ln(71, 31, 89, 31) + ln(71, 35, 83, 35)),
    S([36, 80, 124].map((x) => ln(x - 7, 61, x + 7, 61) + ln(x - 7, 65, x + 2, 65)).join("")),
    S([36, 64, 96, 124].map((x) => ln(x - 4, 84, x + 4, 84)).join("")),
    A(pl(63, 27, 63, 23, 67, 23) + pl(93, 23, 97, 23, 97, 27) + pl(97, 39, 97, 43, 93, 43) + pl(67, 43, 63, 43, 63, 39)),
  ];
}

function pageDesign() {
  const back = [4, 3, 2, 1]
    .map((k) => pl(39 + 6 * k, 43 - 5 * k, 39 + 6 * k, 38 - 5 * k, 97 + 6 * k, 38 - 5 * k, 97 + 6 * k, 102 - 5 * k, 91 + 6 * k, 102 - 5 * k))
    .join("");
  return [
    base(),
    G([44, 56, 68, 80, 92].map((x) => dash(x, 42, x, 98)).join("")),
    S(back),
    L(rect(39, 38, 58, 64)),
    S(ln(44, 44, 54, 44) + ln(76, 44, 80, 44) + ln(83, 44, 87, 44) + ln(90, 44, 92, 44)),
    S(ln(44, 75, 92, 75) + ln(44, 79, 80, 79) + rect(44, 85, 22, 12) + rect(70, 85, 22, 12)),
    A(rect(44, 49, 48, 20)),
  ];
}

function accessPrivacy() {
  const cx = 46;
  const cy = 53;
  const r = 12;
  let hatch = "";
  for (let y = cy - r + 1.5; y < cy + r; y += 2.4) hatch += ln(cx - Math.sqrt(r * r - (y - cy) ** 2), y, cx, y);
  let grid = "";
  for (let k = 0; k <= 4; k++) grid += ln(30 + 8 * k, 37, 30 + 8 * k, 69) + ln(30, 37 + 8 * k, 62, 37 + 8 * k);
  return [
    base(),
    G(grid),
    G(dash(14, 53, 146, 53)),
    L(rect(20, 22, 52, 80) + rect(88, 22, 52, 80)),
    L(circ(cx, cy, r) + ln(cx, cy - r, cx, cy + r)),
    S(hatch, 0.6),
    L(rect(107, 55, 14, 11) + "M109 55V50A5 5 0 0 1 119 50V55"),
    S(circ(114, 59.5, 1.4) + ln(114, 61, 114, 63)),
    S(rules(28, 80, 36, 3, 5) + rules(96, 80, 36, 3, 5)),
    A("M114 32L130 37V52Q130 66 114 74Q98 66 98 52V37Z"),
  ];
}

function responsive() {
  return [
    base(),
    G(ln(16, 14, 16, 24) + ln(100, 14, 100, 24) + ln(116, 34, 116, 42) + ln(142, 34, 142, 42)),
    G(dash(58, 20, 58, 92) + dash(129, 40, 129, 96)),
    L(rr(16, 26, 84, 54, 2) + ln(55, 80, 55, 96) + ln(61, 80, 61, 96) + rect(44, 96, 28, 6)),
    L(rr(116, 44, 26, 58, 4)),
    S(rect(20, 30, 76, 46) + rect(119, 50, 20, 44) + ln(126, 47, 132, 47) + circ(129, 98, 1.6)),
    S(ln(24, 34, 34, 34) + ln(76, 34, 80, 34) + ln(83, 34, 87, 34) + ln(90, 34, 92, 34)),
    S(rect(24, 38, 38, 22) + rules(66, 41, 26, 4, 4) + rect(24, 64, 21, 8) + rect(48, 64, 21, 8) + rect(72, 64, 20, 8)),
    S(ln(122, 54, 127, 54) + ln(133, 54, 136, 54) + rect(122, 57, 14, 12) + rules(122, 73, 14, 3, 4) + rect(122, 85, 14, 6)),
    A(dimH(16, 100, 18) + dimH(116, 142, 38)),
  ];
}

function contactForm() {
  return [
    base(),
    G(dash(27, 14, 27, 106) + dash(85, 14, 85, 106)),
    L(rect(20, 18, 72, 84)),
    S(ln(27, 27, 39, 27) + rect(27, 30, 58, 9) + ln(27, 46, 36, 46) + rect(27, 49, 58, 9) + ln(27, 65, 42, 65) + rect(27, 68, 58, 17)),
    L(rr(61, 90, 24, 8, 4)),
    S(ln(67, 94, 79, 94)),
    L(rect(114, 30, 30, 20)),
    S(pl(114, 30, 129, 42, 144, 30)),
    A(pl(85, 94, 129, 94, 129, 53) + head(129, 52.5, -Math.PI / 2)),
  ];
}

function bookingLink() {
  let grid = "";
  for (const x of [96, 108, 120, 132]) grid += ln(x, 46, x, 102);
  for (const y of [60, 74, 88]) grid += ln(84, y, 144, y);
  return [
    base(),
    G(dash(114, 26, 114, 60) + dash(37, 50, 37, 84)),
    L(rect(84, 34, 60, 68) + ln(84, 46, 144, 46) + ln(96, 30, 96, 38) + ln(132, 30, 132, 38)),
    S(grid),
    L(rr(14, 60, 46, 14, 7)),
    S(ln(23, 67, 39, 67) + pl(46, 63.5, 49.5, 67, 46, 70.5)),
    A(circ(64, 67, 1.6) + ln(65.6, 67, 108, 67) + rect(110, 62, 8, 10)),
  ];
}

function onPageSeo() {
  const old = [30, 50, 70].map((y) => dpl(14, y, 54, y, 54, y + 10, 14, y + 10, 14, y) + ln(19, y + 5, 40, y + 5)).join("");
  return [
    base(),
    G(dash(14, 22, 54, 22) + dash(100, 18, 142, 18) + ln(100, 16, 100, 20) + ln(142, 16, 142, 20)),
    S(old),
    L(rect(100, 26, 42, 76) + ln(106, 34, 130, 34)),
    S(ln(106, 40, 136, 40) + ln(106, 44, 126, 44) + ln(106, 52, 136, 52)),
    S(rect(115, 58, 12, 7) + ln(121, 65, 121, 70) + ln(109, 70, 133, 70) + ln(109, 70, 109, 74) + ln(121, 70, 121, 74) + ln(133, 70, 133, 74)),
    S(rect(105, 74, 8, 6) + rect(117, 74, 8, 6) + rect(129, 74, 8, 6) + ln(106, 88, 136, 88) + ln(106, 92, 122, 92)),
    A(pl(54, 35, 76, 35, 76, 75, 54, 75) + ln(54, 55, 99, 55) + head(99.5, 55, 0) + circ(76, 55, 1.3)),
  ];
}

function analytics() {
  const bars = [
    [38, 78],
    [58, 70],
    [78, 72],
    [98, 60],
    [118, 50],
  ];
  const pts = bars.map(([x, top]) => [x + 6, top - 6]);
  return [
    base(),
    G([74, 56, 38].map((y) => dash(28, y, 142, y)).join("")),
    L(pl(28, 24, 28, 92, 142, 92)),
    L(rect(22, 12, 12, 9) + "M24.5 12V9A3.5 3.5 0 0 1 31.5 9V12"),
    S(circ(28, 16.5, 1)),
    S([74, 56, 38].map((y) => ln(25, y, 28, y)).join("") + bars.map(([x]) => ln(x + 6, 92, x + 6, 95)).join("")),
    L(bars.map(([x, top]) => pl(x, 92, x, top, x + 12, top, x + 12, 92)).join("")),
    A(pl(...pts.flat()) + pts.map(([x, y]) => circ(x, y, 1.6)).join("")),
  ];
}

function wcagTarget() {
  let ticks = "";
  for (let k = 0; k < 24; k++) {
    const t = (k * Math.PI) / 12;
    const r1 = k % 6 === 0 ? 36 : 33;
    ticks += ln(80 + 30 * Math.cos(t), 56 + 30 * Math.sin(t), 80 + r1 * Math.cos(t), 56 + r1 * Math.sin(t));
  }
  return [
    base(),
    G(circ(80, 56, 40)),
    L(circ(80, 56, 30)),
    S(ticks + circ(80, 56, 18)),
    L(ln(80, 14, 80, 42) + ln(80, 70, 80, 98) + ln(38, 56, 64, 56) + ln(96, 56, 122, 56)),
    S(circ(101.2, 34.8, 1.2) + pl(102, 34, 112, 24, 134, 24)),
    L(rr(70, 51, 20, 10, 2)),
    A(rr(67, 48, 26, 16, 5)),
  ];
}

function launch() {
  const half = (dy: number) => Math.sqrt(34 * 34 - dy * dy);
  return [
    base(),
    G(dash(70, 16, 70, 100)),
    G(dash(30, 58, 110, 58)),
    L(circ(70, 58, 34)),
    S(ell(70, 58, 12, 34) + ell(70, 58, 24, 34)),
    S([17, 28].map((dy) => ln(70 - half(dy), 58 - dy, 70 + half(dy), 58 - dy) + ln(70 - half(dy), 58 + dy, 70 + half(dy), 58 + dy)).join("")),
    L(ln(126, 22, 126, 102) + ln(121, 102, 131, 102)),
    A(circ(80.4, 41, 2.2) + ln(82.6, 41, 126, 41) + rect(126, 22, 18, 11)),
  ];
}

function ownersGuide() {
  return [
    base(),
    G(dash(86, 74, 86, 86) + dash(130, 74, 130, 86)),
    G([38, 63, 88, 113, 136].map((x) => ln(x, 92, x, 95)).join("")),
    L(rect(24, 22, 112, 50) + ln(80, 22, 80, 72)),
    S(ln(30, 30, 52, 30) + rules(30, 36, 44, 4, 4) + rect(30, 54, 20, 12) + rules(54, 56, 20, 3, 4)),
    S(rect(86, 28, 44, 26) + poly(104, 35, 104, 47, 114, 41) + rules(86, 60, 44, 2, 4)),
    L(poly(24, 86, 24, 94, 31, 90)),
    S(ln(38, 90, 136, 90)),
    A(ln(38, 90, 95.6, 90) + circ(98, 90, 2.4)),
  ];
}

function blockTheme() {
  const P = (x: number, y: number, z: number) => p(80 + (x - y) * 7.79, 44 + (x + y) * 4.5 - z * 9);
  const box = (x0: number, y0: number, z0: number, w: number, d: number, h: number) => {
    const [x1, y1, z1] = [x0 + w, y0 + d, z0 + h];
    return {
      out: `M${P(x0, y0, z1)}L${P(x1, y0, z1)}L${P(x1, y0, z0)}L${P(x1, y1, z0)}L${P(x0, y1, z0)}L${P(x0, y1, z1)}Z`,
      inner: `M${P(x1, y0, z1)}L${P(x1, y1, z1)}L${P(x0, y1, z1)}M${P(x1, y1, z1)}L${P(x1, y1, z0)}`,
    };
  };
  const block = (b: { out: string; inner: string }) => [F(b.out), S(b.inner)];
  let grid = "";
  for (let k = 1; k < 6; k++) grid += `M${P(k, 0, 0.6)}L${P(k, 6, 0.6)}M${P(0, k, 0.6)}L${P(6, k, 0.6)}`;
  const drops = [
    [4, 6],
    [6, 6],
    [6, 4],
  ]
    .map(([x, y]) => {
      const [ax, ay] = P(x, y, 0.6).split(" ").map(Number);
      const [, by] = P(x, y, 3.4).split(" ").map(Number);
      return dash(ax, ay, ax, by);
    })
    .join("");
  const top = box(4, 4, 3.4, 2, 2, 0.9);
  return [
    base(),
    ...block(box(0, 0, 0, 6, 6, 0.6)),
    G(grid),
    ...block(box(0, 0, 0.6, 6, 2, 1.4)),
    ...block(box(0, 2, 0.6, 2, 4, 0.9)),
    ...block(box(2, 2, 0.6, 4, 2, 0.9)),
    ...block(box(2, 4, 0.6, 2, 2, 0.9)),
    G(drops),
    AF(top.out),
    A(top.inner),
  ];
}

function programPages() {
  let minor = "";
  let major = "";
  for (let x = 16; x <= 144; x += 4) {
    if ((x - 16) % 16 === 0) major += ln(x, 92, x, 97);
    else minor += ln(x, 92, x, 94.5);
  }
  return [
    base(),
    G(minor),
    G(dash(10, 24, 150, 24)),
    L(ln(14, 92, 146, 92)),
    S(major),
    L(rect(20, 36, 34, 56) + rect(63, 24, 34, 68) + rect(106, 44, 34, 48)),
    S(ln(24, 41, 32, 41) + rect(24, 46, 26, 16) + rules(24, 67, 26, 3, 4) + rect(24, 80, 12, 8) + rect(38, 80, 12, 8)),
    S(ln(67, 29, 75, 29) + rect(67, 34, 12, 12) + rect(81, 34, 12, 12) + rect(67, 50, 12, 12) + rect(81, 50, 12, 12)),
    S(rules(67, 68, 26, 3, 4) + rect(67, 81, 26, 7)),
    S(ln(110, 49, 118, 49) + circ(123, 62, 8) + rules(110, 76, 26, 3, 4)),
    A(ln(80, 92, 80, 97) + poly(77, 100.5, 80, 97.5, 83, 100.5)),
  ];
}

function migration() {
  return [
    base(),
    G(dash(120, 12, 120, 20) + dash(86, 42, 100, 42) + dash(140, 42, 152, 42)),
    L(rect(12, 34, 40, 6) + rect(14, 40, 36, 62)),
    S(rect(18, 44, 28, 16) + rect(18, 62, 28, 16) + rect(18, 80, 28, 16)),
    S(ln(28, 52, 36, 52) + ln(28, 70, 36, 70) + ln(28, 88, 36, 88)),
    L(rect(104, 20, 32, 14)),
    S(ln(110, 27, 124, 27)),
    L(ln(120, 34, 120, 42) + ln(100, 42, 140, 42) + ln(100, 42, 100, 48) + ln(120, 42, 120, 48) + ln(140, 42, 140, 48)),
    L(rect(92, 48, 16, 10) + rect(112, 48, 16, 10) + rect(132, 48, 16, 10)),
    S([92, 112, 132].map((x) => ln(x + 3, 58, x + 3, 86) + [66, 76, 86].map((y) => ln(x + 3, y, x + 13, y)).join("")).join("")),
    A(
      pl(50, 52, 62, 52, 62, 23, 103, 23) +
        pl(50, 70, 66, 70, 66, 27, 103, 27) +
        pl(50, 88, 70, 88, 70, 31, 103, 31) +
        head(103.5, 23, 0, 2.4) +
        head(103.5, 27, 0, 2.4) +
        head(103.5, 31, 0, 2.4),
    ),
  ];
}

function siteSearch() {
  const rows = [42, 50, 58, 66, 74, 82, 90];
  const lens = [96, 80, 104, 70, 100, 86, 60];
  const hw = (dy: number) => Math.sqrt(16 * 16 - dy * dy) - 2;
  return [
    base(),
    G(dash(27, 36, 27, 96)),
    L(rr(18, 16, 124, 14, 7)),
    S(circ(28, 23, 3) + ln(30.1, 25.1, 32.5, 27.5) + ln(38, 23, 72, 23)),
    S(rows.map((y, i) => ln(18, y, 23, y) + ln(30, y, 30 + lens[i], y)).join("")),
    F(circ(108, 66, 16)),
    G(dash(108, 51, 108, 81)),
    S(ln(108 - hw(8), 58, 108 + hw(8), 58) + ln(108 - hw(8), 74, 108 + hw(8), 74)),
    S(ln(108, 50, 108, 52) + ln(108, 80, 108, 82) + ln(92, 66, 94, 66) + ln(122, 66, 124, 66)),
    L(poly(120.6, 76, 136.1, 91.6, 133.6, 94.1, 118, 78.6)),
    A(ln(95, 66, 121, 66)),
  ];
}

function wcagVerify() {
  const cols = [65, 95, 125];
  const rows = [54.25, 66.75, 79.25, 91.75];
  const thumb = (x: number, i: number) =>
    rect(x, 16, 20, 26) +
    ln(x + 3, 20, x + 8, 20) +
    (i === 0
      ? rect(x + 3, 23, 14, 8) + ln(x + 3, 35, x + 17, 35) + ln(x + 3, 38, x + 12, 38)
      : i === 1
        ? rect(x + 3, 24, 14, 4) + rect(x + 3, 30, 14, 4) + rr(x + 9, 36, 8, 3, 1.5)
        : rr(x + 3, 24, 14, 4, 2) + ln(x + 3, 31, x + 17, 31) + ln(x + 3, 34, x + 15, 34) + ln(x + 3, 37, x + 11, 37));
  return [
    base(),
    G(cols.map((x) => dash(x, 42, x, 48)).join("")),
    S(cols.map((x, i) => thumb(x - 10, i)).join("")),
    L(rect(18, 48, 124, 50)),
    S([60.5, 73, 85.5].map((y) => ln(18, y, 142, y)).join("") + [50, 80, 110].map((x) => ln(x, 48, x, 98)).join("")),
    S(rows.map((y, i) => ln(23, y, i % 2 ? 38 : 43, y)).join("")),
    A(cols.map((x) => rows.map((y) => check(x - 4, y + 0.5, 8)).join("")).join("")),
  ];
}

function integrations() {
  const pins = [44, 52, 60, 68, 76];
  const mod = (x: number, y: number, right: boolean) =>
    rect(x, y, 26, 16) + (right ? rect(x + 2, y + 4, 6, 8) : rect(x + 18, y + 4, 6, 8));
  const modRules = (x: number, y: number, right: boolean) =>
    right ? ln(x + 12, y + 6, x + 22, y + 6) + ln(x + 12, y + 10, x + 19, y + 10) : ln(x + 4, y + 6, x + 14, y + 6) + ln(x + 4, y + 10, x + 11, y + 10);
  return [
    base(),
    G(dash(80, 26, 80, 94) + dash(46, 60, 114, 60)),
    L(rect(62, 36, 36, 48)),
    S("M74 36A6 6 0 0 0 86 36" + rect(70, 50, 20, 20)),
    S(pins.map((y) => ln(56, y, 62, y) + ln(98, y, 104, y)).join("")),
    L(mod(14, 36, false) + mod(14, 68, false) + mod(120, 68, true)),
    S(modRules(14, 36, false) + modRules(14, 68, false) + modRules(120, 68, true) + modRules(120, 36, true)),
    L(ln(40, 44, 56, 44) + ln(40, 76, 56, 76) + ln(104, 76, 120, 76)),
    A(ln(104, 44, 120, 44) + mod(120, 36, true)),
  ];
}

function review() {
  const tracks = [32, 56, 80];
  const nodes = [
    [44, 80],
    [38, 74],
    [48, 84],
  ];
  const k = 7 / Math.hypot(23, 24);
  return [
    base(),
    G(dash(16, 44, 144, 44) + dash(16, 68, 144, 68)),
    G(dash(56, 22, 56, 90) + dash(92, 22, 92, 90)),
    L(tracks.map((y) => ln(24, y, 112, y) + ln(24, y - 4, 24, y + 4)).join("")),
    L(ln(112, 32, 135 - 23 * k, 56 - 24 * k) + ln(112, 56, 128, 56) + ln(112, 80, 135 - 23 * k, 56 + 24 * k)),
    F(tracks.map((y, i) => nodes[i].map((x) => circ(x, y, 3.2)).join("")).join("")),
    S(tracks.map((y, i) => nodes[i].map((x) => circ(x, y, 1)).join("")).join("")),
    A(circ(135, 56, 7) + check(131, 56.5, 8)),
  ];
}

function training() {
  const plate = (yF: number) => (u: number, v: number) => [30 + 80 * u + 22 * v, yF - 14 * v] as const;
  const quad = (q: ReturnType<typeof plate>, u0: number, u1: number, v0: number, v1: number) =>
    poly(...q(u0, v0), ...q(u1, v0), ...q(u1, v1), ...q(u0, v1));
  const line = (q: ReturnType<typeof plate>, u0: number, u1: number, v: number) => pl(...q(u0, v), ...q(u1, v));
  const [q0, q1, q2] = [98, 72, 46].map(plate);
  return [
    base(),
    G([30, 52, 110, 132].map((x) => dash(x, x === 30 || x === 110 ? 46 : 32, x, x === 30 || x === 110 ? 98 : 84)).join("")),
    F([q0, q1, q2].map((q) => quad(q, 0, 1, 0, 1)).join("")),
    S(line(q0, 0.08, 0.45, 0.3) + line(q0, 0.08, 0.4, 0.5) + line(q0, 0.08, 0.3, 0.7) + quad(q0, 0.55, 0.72, 0.2, 0.8)),
    S(quad(q1, 0.08, 0.3, 0.25, 0.75) + quad(q1, 0.39, 0.61, 0.25, 0.75) + quad(q1, 0.7, 0.92, 0.25, 0.75)),
    S(quad(q2, 0.08, 0.45, 0.2, 0.8) + line(q2, 0.55, 0.72, 0.3) + line(q2, 0.55, 0.68, 0.5) + line(q2, 0.55, 0.64, 0.7)),
    A(ln(105.8, 88.8, 105.8, 67.2) + ln(105.8, 62.8, 105.8, 41.2)),
    AF(circ(105.8, 91, 2.2) + circ(105.8, 65, 2.2) + circ(105.8, 39, 2.2)),
  ];
}

export const websiteInk: InkStroke[][] = [
  sitemap,
  pageDesign,
  accessPrivacy,
  responsive,
  contactForm,
  bookingLink,
  onPageSeo,
  analytics,
  wcagTarget,
  launch,
  ownersGuide,
  blockTheme,
  programPages,
  migration,
  siteSearch,
  wcagVerify,
  integrations,
  review,
  training,
].map((draw) => draw());
