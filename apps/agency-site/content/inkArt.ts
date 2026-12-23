// Hand-drawn editorial spot illustrations for the /websites/ "What you receive" cards, in card order (01 to 19).
// Each drawing is a list of strokes in a 160 x 120 box, drawn on in list order, so outlines come before accents.
// A seeded wobble gives every line a human bow, overshoot and uneven corners; the same seed always draws the same picture.

export type InkStroke = { d: string; w: number; a?: boolean; f?: boolean };
type Pt = [number, number];

let seed = 1;
const rand = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const j = (amt: number) => (rand() - 0.5) * 2 * amt;
const n = (v: number) => String(Math.round(v * 10) / 10);
const P = (x: number, y: number) => `${n(x)} ${n(y)}`;

const T = (d: string, w = 1.35): InkStroke => ({ d, w });
const I = (d: string, w = 1.55): InkStroke => ({ d, w });
const B = (d: string, w = 1.85): InkStroke => ({ d, w });
const F = (d: string, w = 1.5): InkStroke => ({ d, w, f: true });
const A = (d: string, w = 1.75): InkStroke => ({ d, w, a: true });

function seg(x1: number, y1: number, x2: number, y2: number, bow = 0.8) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const k = j(Math.min(bow, len * 0.05));
  const k2 = k * (0.35 + rand() * 0.6);
  const nx = -dy / len;
  const ny = dx / len;
  return `C${P(x1 + dx * 0.32 + nx * k, y1 + dy * 0.32 + ny * k)} ${P(x1 + dx * 0.7 + nx * k2, y1 + dy * 0.7 + ny * k2)} ${P(x2, y2)}`;
}

const ln = (x1: number, y1: number, x2: number, y2: number, bow?: number) => `M${P(x1, y1)}${seg(x1, y1, x2, y2, bow)}`;

function pl(pts: number[], bow = 0.6) {
  let d = `M${P(pts[0], pts[1])}`;
  for (let i = 2; i < pts.length; i += 2) d += seg(pts[i - 2], pts[i - 1], pts[i], pts[i + 1], bow);
  return d;
}

// Moves, turns, scales and optionally mirrors a path drawn around 0,0 (M, L, C, Q commands only).
function xf(d: string, ox: number, oy: number, ang = 0, s = 1, flip = false) {
  const c = Math.cos(ang);
  const si = Math.sin(ang);
  return d.replace(/(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/g, (_, a: string, b: string) => {
    const x = (flip ? -Number(a) : Number(a)) * s;
    const y = Number(b) * s;
    return P(ox + x * c - y * si, oy + x * si + y * c);
  });
}

// A hand-drawn rectangle: jittered corners of uneven radius, bowed sides, and a pen overshoot where it closes.
// `shade` re-traces the right and bottom edges for a heavier, pressed-pen side.
function frame(x: number, y: number, w: number, h: number, r = 3, over = 3) {
  const c: Pt[] = (
    [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ] as Pt[]
  ).map(([px, py]): Pt => [px + j(0.4), py + j(0.4)]);
  const rr = c.map(() => Math.min(r * (0.6 + rand() * 0.8), w / 2, h / 2));
  const to = (a: Pt, b: Pt, d: number): Pt => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [a[0] + ((b[0] - a[0]) * d) / L, a[1] + ((b[1] - a[1]) * d) / L];
  };
  const ins = c.map((p, i) => to(p, c[(i + 3) % 4], rr[i]));
  const outs = c.map((p, i) => to(p, c[(i + 1) % 4], rr[i]));
  const corner = c.map((p, i) => {
    const a = ins[i];
    const b = outs[i];
    return `C${P(a[0] + (p[0] - a[0]) * 0.6, a[1] + (p[1] - a[1]) * 0.6)} ${P(b[0] + (p[0] - b[0]) * 0.6, b[1] + (p[1] - b[1]) * 0.6)} ${P(b[0], b[1])}`;
  });
  const side = c.map((_, i) => {
    const a = outs[i];
    const b = ins[(i + 1) % 4];
    return seg(a[0], a[1], b[0], b[1], 0.9);
  });
  const [ox, oy] = outs[0];
  const [tx, ty] = to([0, 0], [c[1][0] - c[0][0], c[1][1] - c[0][1]], 1);
  const tail = over > 0 ? `Q${P(ox + tx * over * 0.5, oy + ty * over * 0.5 + 0.25)} ${P(ox + tx * over, oy + ty * over + 0.9)}` : "";
  return {
    d: `M${P(ox, oy)}${side[0]}${corner[1]}${side[1]}${corner[2]}${side[2]}${corner[3]}${side[3]}${corner[0]}${tail}`,
    shade: `M${P(outs[1][0], outs[1][1])}${side[1]}${corner[2]}${side[2]}`,
  };
}

const bx = (x: number, y: number, w: number, h: number, r = 2, over = 1.5) => frame(x, y, w, h, r, over).d;

function card(x: number, y: number, w: number, h: number, o: { r?: number; over?: number; shade?: boolean } = {}): InkStroke[] {
  const f = frame(x, y, w, h, o.r ?? 3, o.over ?? 3.5);
  return o.shade === false ? [F(f.d)] : [F(f.d), B(f.shade, 1.9)];
}

// A hand-drawn ellipse: radius drifts as it goes round, so the stroke overshoots its start and lands just outside it.
function circ(cx: number, cy: number, rx: number, ry = rx, a0 = -2.2, rot = 0) {
  const small = rx < 5;
  const sweep = Math.PI * 2 + (small ? 0.18 : 0.42);
  const segs = Math.ceil(sweep / (Math.PI / 4));
  const step = sweep / segs;
  const k = (4 / 3) * Math.tan(step / 4);
  const ph = rand() * 6.283;
  const drift = small ? 0 : 0.045;
  const cr = Math.cos(rot);
  const sr = Math.sin(rot);
  const pts = Array.from({ length: segs + 1 }, (_, i) => {
    const t = a0 + i * step;
    const f = 1 + (small ? 0 : 0.022 * Math.sin(2 * t + ph)) + drift * (i / segs);
    const ex = rx * f * Math.cos(t);
    const ey = ry * f * Math.sin(t);
    const tx = -rx * f * Math.sin(t);
    const ty = ry * f * Math.cos(t);
    return { x: cx + ex * cr - ey * sr, y: cy + ex * sr + ey * cr, dx: tx * cr - ty * sr, dy: tx * sr + ty * cr, t };
  });
  const piece = (i: number) => {
    const p = pts[i - 1];
    const q = pts[i];
    return `C${P(p.x + k * p.dx, p.y + k * p.dy)} ${P(q.x - k * q.dx, q.y - k * q.dy)} ${P(q.x, q.y)}`;
  };
  let d = `M${P(pts[0].x, pts[0].y)}`;
  let shade = "";
  let open = false;
  for (let i = 1; i <= segs; i++) {
    const piece_ = piece(i);
    d += piece_;
    const mid = ((((pts[i - 1].t + pts[i].t) / 2 + rot) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    if ((mid < 2 || mid > Math.PI * 2 - 0.4) && i < segs) {
      if (!open) shade += `M${P(pts[i - 1].x, pts[i - 1].y)}`;
      shade += piece_;
      open = true;
    } else open = false;
  }
  return { d, shade };
}

const ring = (cx: number, cy: number, rx: number, ry = rx, a0 = -2.2, rot = 0) => circ(cx, cy, rx, ry, a0, rot).d;

function arc(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number) {
  const segs = Math.max(1, Math.ceil(Math.abs(a1 - a0) / (Math.PI / 4)));
  const step = (a1 - a0) / segs;
  const k = (4 / 3) * Math.tan(step / 4);
  const pts = Array.from({ length: segs + 1 }, (_, i) => {
    const t = a0 + i * step;
    const r = 1 + j(0.012);
    return { x: cx + rx * r * Math.cos(t), y: cy + ry * r * Math.sin(t), dx: -rx * r * Math.sin(t), dy: ry * r * Math.cos(t) };
  });
  let d = `M${P(pts[0].x, pts[0].y)}`;
  for (let i = 1; i <= segs; i++) {
    const p = pts[i - 1];
    const q = pts[i];
    d += `C${P(p.x + k * p.dx, p.y + k * p.dy)} ${P(q.x - k * q.dx, q.y - k * q.dy)} ${P(q.x, q.y)}`;
  }
  return d;
}

const dot = (x: number, y: number) => `M${P(x, y)}h.1`;

// A line of handwriting: a low, uneven wave rather than a ruled line.
function wave(x: number, y: number, w: number, amp = 0.5, step = 7) {
  const cnt = Math.max(1, Math.round(w / step));
  const s = w / cnt;
  let d = `M${P(x, y + j(0.2))}`;
  for (let i = 0; i < cnt; i++) {
    const x0 = x + i * s;
    d += `Q${P(x0 + s / 2, y + (i % 2 ? 1 : -1) * amp * 2 * (0.7 + rand() * 0.6))} ${P(x0 + s, y + j(0.25))}`;
  }
  return d;
}

function txt(x: number, y: number, w: number, count = 3, gap = 6) {
  const lens = [1, 0.86, 0.94, 0.8, 0.9];
  return Array.from({ length: count }, (_, i) => wave(x, y + i * gap, w * (i === count - 1 && count > 1 ? 0.58 : lens[i]))).join("");
}

function hatch(x: number, y: number, w: number, h: number, gap = 3.4) {
  let d = "";
  for (let c = x + y + gap * 0.6; c < x + w + y + h; c += gap) {
    const sx = Math.max(x, c - (y + h));
    const ex = Math.min(x + w, c - y);
    if (ex - sx < 2.4) continue;
    const a = 0.4 + rand() * 0.6;
    const b = 0.4 + rand() * 0.9;
    d += `M${P(sx + a, c - sx - a)}L${P(ex - b, c - ex + b)}`;
  }
  return d;
}

function stipRing(cx: number, cy: number, r0: number, r1: number, count: number) {
  let d = "";
  for (let i = 0; i < count; i++) {
    const t = i * 2.39996 + j(0.15);
    const r = r0 + (r1 - r0) * ((i * 0.618034 + rand() * 0.2) % 1);
    d += dot(cx + r * Math.cos(t), cy + r * Math.sin(t));
  }
  return d;
}

function dashed(x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, x3: number, y3: number, count = 9) {
  const at = (t: number) => {
    const u = 1 - t;
    return [
      u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
      u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
    ];
  };
  let d = "";
  for (let i = 0; i < count * 2; i += 2) {
    const [ax, ay] = at(i / (count * 2 - 1));
    const [bx_, by] = at((i + 1) / (count * 2 - 1));
    d += `M${P(ax, ay)}L${P(bx_, by)}`;
  }
  return d;
}

const head = (x: number, y: number, ang: number, s = 5) =>
  `M${P(x + s * Math.cos(ang + 2.5), y + s * Math.sin(ang + 2.5))}L${P(x, y)}L${P(x + s * 0.85 * Math.cos(ang - 2.62), y + s * 0.85 * Math.sin(ang - 2.62))}`;

const check = (x: number, y: number, s: number) =>
  `M${P(x, y)}C${P(x + s * 0.12, y + s * 0.1)} ${P(x + s * 0.22, y + s * 0.26)} ${P(x + s * 0.32, y + s * 0.4)}C${P(x + s * 0.48, y + s * 0.02)} ${P(x + s * 0.7, y - s * 0.3)} ${P(x + s, y - s * 0.46)}`;

const spark = (x: number, y: number, s: number) => {
  const c = s * 0.13;
  return `M${P(x, y - s)}C${P(x + c, y - c)} ${P(x + c, y - c)} ${P(x + s, y)}C${P(x + c, y + c)} ${P(x + c, y + c)} ${P(x, y + s)}C${P(x - c, y + c)} ${P(x - c, y + c)} ${P(x - s, y)}C${P(x - c, y - c)} ${P(x - c, y - c)} ${P(x, y - s)}`;
};

const ground = (x1: number, x2: number, y: number) => {
  const L = x2 - x1;
  return T(ln(x1, y, x1 + L * 0.55, y, 0.4) + ln(x1 + L * 0.6, y + 0.2, x2 - L * 0.12, y, 0.4) + ln(x2 - L * 0.07, y, x2, y, 0.1));
};

function pencil(x: number, y: number, ang: number, len = 40): InkStroke[] {
  const c = Math.cos(ang);
  const s = Math.sin(ang);
  const L = (a: number, b: number): Pt => [x + a * c - b * s, y + a * s + b * c];
  const Q = (a: number, b: number) => P(...L(a, b));
  const h = 2.2;
  const [x1, y1] = L(7, h);
  const [x2, y2] = L(len - 3, h);
  const [x3, y3] = L(len - 3, -h);
  const [x4, y4] = L(7, -h);
  const body = `M${Q(0, 0)}L${P(x1, y1)}${seg(x1, y1, x2, y2, 0.3)}C${Q(len + 0.8, h)} ${Q(len + 0.8, -h)} ${P(x3, y3)}${seg(x3, y3, x4, y4, 0.3)}Z`;
  const wood = `M${P(x1, y1)}Q${Q(8.6, h * 0.5)} ${Q(7.2, 0)}Q${Q(8.6, -h * 0.5)} ${P(x4, y4)}`;
  const band = `M${Q(len - 9, h)}L${Q(len - 9, -h)}M${Q(len - 6, h)}L${Q(len - 6, -h)}`;
  const facet = `M${Q(9.6, 0.6)}L${Q(len - 10, 0.6)}`;
  return [{ d: body, w: 1.5, f: true }, T(wood + band + facet), { d: `M${Q(0.3, 0)}L${Q(2.6, 0)}`, w: 1.9 }];
}

// A right hand drawn fingertip-up around 0,0: index finger out, thumb tucked left, knuckles curled right, shirt cuff below.
const HAND =
  "M-4 27.4C-4.6 25 -4.8 22 -4.4 19.2C-6.4 18.8 -9.2 17.6 -9.4 15.6C-9.6 13.4 -6.4 11.8 -2.5 12.2C-2.6 8 -2.7 4 -2.4 1.6C-2 -0.6 2 -0.6 2.4 1.6C2.7 4 2.6 8 2.6 11.2C4.6 10.2 7.6 10.6 7.8 12.8C10 12 12.4 13.2 12.4 15.4C14.4 15.6 15.4 17.6 14.6 19.6C13.8 22.6 12.6 25 11.6 27.4";
const HAND_LINES =
  "M-2.6 12.6C-3.4 14.4 -4.6 15.6 -6.4 16.2M7.8 12.8C7.2 14.2 6.4 15.2 5.4 15.8M12.4 15.4C11.8 16.8 10.8 17.8 9.6 18.4M-1.3 2.6C-1.1 4.4 1.1 4.4 1.3 2.6M-1.2 7.6C-0.4 8.1 0.6 8.1 1.3 7.6";
const SLEEVE = "M-7.8 40C-7.2 36 -6.8 31 -6.4 26.6C-1 28.6 8 28.4 13.6 26.4C14.2 31 14.8 36 15.4 40";
const SLEEVE_LINES = "M-6.7 31.2C-1 33 8 32.8 14.1 30.8M2.4 34C2.8 36 3 38 3.1 40";

function hand(x: number, y: number, ang: number, s = 1): InkStroke[] {
  return [F(xf(HAND, x, y, ang, s)), F(xf(SLEEVE, x, y, ang, s)), T(xf(HAND_LINES + SLEEVE_LINES, x, y, ang, s))];
}

function mug(x: number, y: number, s = 1): InkStroke[] {
  const M = (d: string) => xf(d, x, y, 0, s);
  return [
    F(M("M-8 -16C-8 -10 -7.6 -5 -7 -1.6C-4 0.4 4 0.4 7 -1.6C7.6 -5 8 -10 8 -16")),
    I(ring(x, y - 16 * s, 8 * s, 2.4 * s, -2.6) + M("M8 -12.8C13.6 -13.4 14.2 -5 7.8 -4.8M8 -10.2C10.8 -10.2 11 -7.2 8 -7.2")),
    T(hatch(x + 2.6 * s, y - 13.6 * s, 3.8 * s, 11 * s, 2.6) + M("M-2 -20.6C-4 -24 0 -26 -2 -29.6M2.8 -21C1 -24.4 4.8 -26.4 3 -30.4")),
  ];
}

// A loose head-and-shoulders figure around its head centre; `flip` turns it to face the other way, `bottom` crops the torso.
function bust(x: number, y: number, s: number, flip: boolean, bottom: number): InkStroke[] {
  const b = n((bottom - y) / s);
  const b6 = n((bottom - y) / s - 6);
  const X = (d: string) => xf(d, x, y, 0, s, flip);
  return [
    F(X(`M-15.8 ${b}C-15.6 26 -15.2 20.2 -14 16.8C-12.4 12.4 -7.5 11 -2.4 10.6C0.2 10.2 0.8 10.2 3 10.4C8.4 10.8 13 12.4 14.4 17C15.4 20.4 15.8 26 16 ${b}`)),
    T(X(`M-2 6.8C-1.8 8.4 -2 9.6 -2.4 10.6M2.4 6.6C2.4 8.2 2.6 9.4 3 10.4M-2.4 10.9C-1.4 12.6 -0.4 13.8 0.4 14.8C1.2 13.6 2 12.2 3 10.7M-10.6 20C-10.8 25 -10.6 ${b6} -10.4 ${b}M11 20.4C11 25 10.8 ${b6} 10.6 ${b}`)),
    F(ring(x, y, 6.2 * s, 7.2 * s, -2, flip ? -0.1 : 0.1)),
    I(X("M-6.6 0.4C-7.8 -6.4 -3.6 -10.4 1.2 -9.8C5.6 -9.4 8 -6 6.8 -1.6M-5.4 -4.2C-2.6 -6.6 1.6 -7.2 6.4 -4.4")),
    T(X("M5.8 -0.8C7.8 -1.4 8 1.8 5.8 1.8M-3 -8.4C-3.6 -6.6 -4.6 -5.6 -5.8 -5")),
  ];
}

function discovery() {
  const loops = [28, 38, 48, 58, 68, 78, 88, 98].map((x) => `M${P(x - 1.4, 19.6)}C${P(x - 2.8, 11)} ${P(x + 2.6, 9.4)} ${P(x + 1.6, 18.8)}`).join("");
  return [
    ...card(18, 16, 88, 90),
    T(loops),
    I(bx(50, 28, 24, 12)),
    T(pl([57, 36.2, 62, 31.6, 67, 36.2], 0.2) + pl([58.6, 35, 58.6, 38.4, 65.4, 38.4, 65.4, 35], 0.2)),
    T(ln(62, 40, 62, 47, 0.3) + ln(33, 47, 91, 47, 0.6) + ln(34, 47, 34, 53, 0.2) + ln(62, 47, 62, 53, 0.2) + ln(90, 47, 90, 53, 0.2)),
    I(bx(24, 53, 20, 13) + bx(52, 53, 20, 13) + bx(80, 53, 20, 13)),
    T(wave(27.5, 58, 13) + wave(27.5, 62, 8) + wave(55.5, 58, 13) + wave(55.5, 62, 10) + wave(83.5, 58, 13) + wave(83.5, 62, 7)),
    T(ln(62, 66, 62, 72, 0.2) + ln(51, 72, 73, 72, 0.4) + ln(52, 72, 52, 77, 0.2) + ln(72, 72, 72, 77, 0.2) + ln(90, 66, 90, 77, 0.3)),
    I(bx(46, 77, 12, 10, 1.5, 1) + bx(66, 77, 12, 10, 1.5, 1) + bx(84, 77, 12, 10, 1.5, 1)),
    T(wave(26, 80, 15, 0.8, 4) + wave(26, 85.5, 11, 0.8, 4) + wave(26, 91, 13, 0.8, 4)),
    T(hatch(107.5, 24, 3.4, 84, 3)),
    ...mug(136, 46, 0.85),
    T(ln(122, 46.4, 152, 46.4, 0.4)),
    ...pencil(118, 100, -1, 46),
    A(ring(62, 34, 19, 10.5, -2.7, -0.05)),
  ];
}

function pageDesign() {
  const sheets = [4, 3, 2, 1]
    .map((k) => {
      const o = 4.5 * k;
      return pl([30 + o, 29 - o, 30 + o, 24 - o, 88 + o, 24 - o, 88 + o, 100 - o, 83 + o, 100 - o], 0.4);
    })
    .join("");
  return [
    T(sheets),
    ...card(30, 24, 58, 76, { r: 2.5 }),
    B(ln(36, 31, 45, 31, 0.3)),
    T(ln(66, 31, 70, 31, 0.1) + ln(73, 31, 77, 31, 0.1) + ln(80, 31, 83, 31, 0.1)),
    I(bx(36, 37, 46, 22, 1.5, 1.5)),
    T("M37 56C43 49 47 47 52 51S61 45 66 48S75 54 81 55" + ring(71, 44, 3)),
    T(wave(36, 66, 40) + wave(36, 71.5, 28)),
    I(bx(36, 78, 20, 15, 1.5, 1.2) + bx(58, 78, 22, 15, 1.5, 1.2)),
    T(hatch(36, 78, 20, 15, 3.4)),
    ...pencil(72, 84, 0.763, 34),
    ...hand(81.1, 88.4, -1),
    A("M61 90C62.6 86.4 64 90.6 65.6 87.4S68.6 88.8 69.8 85.8S71.4 85 72 84"),
  ];
}

function accessPrivacy() {
  return [
    ...card(18, 14, 56, 78, { r: 2.5, shade: false }),
    T(ring(42, 30, 4, 4.4)),
    I(
      "M26 38.6C26.4 40.4 27.4 41.2 29 41.6C33.4 42.6 37.4 42 42 41.2C47 40.4 51.6 40.4 55.4 38.6C56.8 37.8 57.6 36.8 57.8 35.4" +
        "M42 36.4C41.6 41 41.8 46.6 42.4 52C40.6 56.6 38.8 61.6 37.2 66.6C36.2 67 35 67 33.8 66.6M42.4 52C44.6 56.6 46.6 61.4 48.6 66.2C49.8 66.8 51 66.8 52 66.4",
    ),
    T(wave(26, 78, 34) + wave(26, 84, 26)),
    ...card(66, 26, 62, 80, { r: 2.5 }),
    I(arc(97, 50, 8, 9, Math.PI, Math.PI * 2) + arc(97, 50, 4.6, 5.6, Math.PI, Math.PI * 2)),
    F(frame(85, 50, 24, 18, 3, 2).d),
    T(ring(97, 57, 1.9) + ln(97, 59, 97, 63.4, 0.1) + hatch(101.5, 52, 5.5, 14, 2.8)),
    T(txt(74, 78, 46, 4, 6)),
    T(hatch(129.5, 32, 3.4, 76, 3)),
    A(ring(42, 47, 19, 22.5, -2.5, 0.06)),
  ];
}

function responsive() {
  return [
    ...card(12, 34, 86, 58),
    I(bx(17, 39, 76, 48, 1.5, 1.5)),
    B(ln(22, 45, 32, 45, 0.2)),
    T(ln(74, 45, 78, 45, 0.1) + ln(81, 45, 85, 45, 0.1) + ln(87, 45, 89, 45, 0.1)),
    I(bx(22, 50, 38, 31, 1.2, 1)),
    T("M22.6 69C30 61 37 60 44 64.6S55 66 59.4 62.6" + hatch(22, 70, 38, 11, 3.4)),
    T(txt(65, 53, 24, 4, 5.6) + bx(65, 75, 15, 6, 3, 0)),
    I(
      "M12 92L5.6 97.6C4.8 99.6 5.8 100.8 7.8 100.8" +
        seg(7.8, 100.8, 102.2, 100.8, 0.6) +
        "C104.2 100.8 105.2 99.6 104.4 97.6L98 92" +
        ln(6, 97.6, 104, 97.6, 0.5) +
        "M48 97.8C50 99.4 58 99.4 60 97.8",
    ),
    ...card(110, 44, 32, 57, { r: 5, over: 2.5 }),
    T(ln(121.5, 48.6, 130.5, 48.6, 0.1)),
    I(bx(113.5, 52, 25, 42, 1, 1)),
    T(hatch(113.5, 52, 25, 14, 3.4) + txt(116.5, 72, 19, 3, 5) + ring(126, 97.4, 1.6)),
    ground(2, 158, 101.4),
    T(hatch(143, 97.6, 9, 3.6, 2.4)),
    ...hand(122, 64, -2.5),
    A(arc(122, 64, 5, 5, 1.9, 3.5) + arc(122, 64, 8.6, 8.6, 1.95, 3.4)),
  ];
}

function contactForm() {
  return [
    ...card(16, 18, 70, 90, { r: 4 }),
    F(frame(22, 26, 58, 76, 1.5, 1.5).d),
    F(frame(38, 12, 26, 12, 3, 0).d),
    T(ring(51, 16.4, 2.2) + ln(42, 21, 60, 21, 0.3)),
    T(ln(28, 32.5, 40, 32.5, 0.2) + ln(28, 50.5, 37, 50.5, 0.2) + ln(28, 68.5, 42, 68.5, 0.2)),
    I(bx(28, 35, 46, 8.5, 1.5, 1) + bx(28, 53, 46, 8.5, 1.5, 1) + bx(28, 71, 46, 14, 1.5, 1)),
    T(wave(31, 39.4, 20, 0.9, 3.6) + wave(31, 57.4, 27, 0.9, 3.6) + wave(31, 76, 36, 0.8, 4.4) + wave(31, 81, 22, 0.8, 4.4)),
    B(frame(54, 90, 20, 7.5, 3.75, 0).d),
    T(ln(59.5, 93.8, 68.5, 93.8, 0.1)),
    T(hatch(87, 26, 3.4, 84, 3)),
    F(pl([112, 36, 150, 20, 124, 41, 112, 36], 0.3)),
    F(pl([124, 41, 150, 20, 132, 52, 124, 41], 0.3)),
    T(pl([124, 41, 126.4, 48.6, 132, 52], 0.2) + ln(127.6, 45, 140, 33, 0.2)),
    A(dashed(78, 93, 112, 98, 118, 66, 100, 66, 7) + dashed(98, 66, 86, 66, 92, 46, 109, 39, 5)),
  ];
}

function bookingLink() {
  const loops = [94, 104, 114, 124, 134].map((x) => `M${P(x - 1.2, 34)}C${P(x - 2.6, 24)} ${P(x + 2.4, 22.6)} ${P(x + 1.4, 33.2)}`).join("");
  const dates: string[] = [];
  [52, 64, 76].forEach((y, r) =>
    [92, 103, 114, 125, 136].forEach((x, c) => {
      if (!(r === 1 && c === 2)) dates.push(ln(x - 1.8, y + j(0.3), x + 1.8, y + j(0.3), 0.1));
    }),
  );
  return [
    I(ln(142, 32, 152, 92, 0.4)),
    ...card(84, 30, 60, 62),
    T(hatch(84.6, 30.6, 58.8, 10.4, 3.2)),
    I(ln(84.5, 41.5, 143.5, 41.5, 0.5)),
    T(loops),
    T(dates.join("")),
    B(ln(112, 64, 116, 64, 0.1)),
    ground(70, 158, 92.4),
    ...card(8, 62, 58, 20, { r: 10, over: 3 }),
    B(ln(18, 72, 38, 72, 0.4)),
    I(ln(43, 72, 53, 72, 0.2) + head(53.5, 72, 0, 3.6)),
    T(hatch(14, 84.5, 48, 3, 2.6)),
    I(ring(72.5, 69.5, 5.6, 3.2, -2.2, -0.32) + ring(80.5, 66.5, 5.6, 3.2, 1, -0.32)),
    A(ring(114, 64, 6.4, 5.6, -2.4, 0.1)),
  ];
}

function onPageSeo() {
  return [
    I(ln(30, 20, 30.6, 104, 0.5) + ln(35.6, 20.4, 35.4, 104, 0.5) + "M30 20C31.6 18.4 34 18.4 35.6 20.4"),
    T(ln(32.8, 70, 33, 79, 0.2) + ln(32.6, 86, 32.8, 93, 0.2)),
    F(pl([50, 50, 12, 51, 5, 57.5, 12, 64, 50, 63, 50, 50], 0.5)),
    T(wave(18, 54, 24, 0.45, 9) + wave(15, 60.5, 30, 0.45, 9) + ring(32.8, 57.4, 0.9)),
    T(
      "M25 104C25.6 101.4 26 100 27 98.6M27.8 104C28 102 28.6 100.6 29.6 99.6M38.2 104C38.8 101.6 39.8 100.2 41.2 99.4M40.6 104C41 102.6 41.6 101.6 42.6 101",
    ),
    T(ln(6, 104.2, 46, 104.2, 0.4) + ln(49, 104.2, 62, 104.2, 0.3)),
    ...card(78, 22, 64, 82),
    B(ln(86, 31, 124, 31, 0.4)),
    T(ln(86, 36.4, 108, 36.4, 0.2) + wave(86, 42.4, 46) + wave(86, 48, 36)),
    I(bx(103, 58, 16, 9, 1.5, 1)),
    T(ln(111, 67, 111, 72, 0.2) + ln(92, 72, 130, 72, 0.4) + ln(92, 72, 92, 77, 0.1) + ln(111, 72, 111, 77, 0.1) + ln(130, 72, 130, 77, 0.1)),
    I(bx(86, 77, 12, 9, 1.5, 1) + bx(105, 77, 12, 9, 1.5, 1) + bx(124, 77, 12, 9, 1.5, 1)),
    T(wave(86, 95, 40)),
    T(hatch(143, 28, 3.4, 78, 3)),
    { d: pl([12, 30, 58, 29, 65, 36, 58, 43, 12, 43, 12, 30], 0.5), w: 1.75, a: true, f: true },
  ];
}

function analytics() {
  return [
    ...card(16, 14, 50, 64, { r: 2.5, shade: false }),
    I(arc(41, 30, 5, 6, Math.PI, Math.PI * 2) + bx(34, 30, 14, 11, 2, 1)),
    T(ring(41, 35, 1.4) + txt(22, 50, 36, 3, 6)),
    ...card(42, 40, 82, 64),
    T(pl([52, 50, 52, 94, 116, 94], 0.3)),
    I(pl([60, 94, 60, 80, 69, 80, 69, 94], 0.2) + pl([74, 94, 74, 72, 83, 72, 83, 94], 0.2) + pl([88, 94, 88, 64, 97, 64, 97, 94], 0.2) + pl([102, 94, 102, 56, 111, 56, 111, 94], 0.2)),
    T(hatch(60, 80, 9, 14, 3) + hatch(88, 64, 9, 30, 3)),
    ...mug(140, 104),
    T(ln(125, 104.6, 154, 104.6, 0.4) + ln(156.4, 104.6, 158, 104.6, 0.1)),
    A("M57 76C66 74 74 66 84 62S100 52 108 47" + ring(110, 46, 2.2)),
  ];
}

function wcagTarget() {
  const t = circ(66, 54, 36, 36, -0.6);
  return [
    I(ln(54, 84, 42, 106, 0.5) + ln(78, 84, 90, 106, 0.5) + ln(46.4, 98, 85.6, 98, 0.4)),
    F(t.d),
    B(t.shade, 1.9),
    I(ring(66, 54, 25, 25, 0.8)),
    I(ring(66, 54, 14, 14, 2.4)),
    { d: stipRing(66, 54, 15.5, 23.5, 44), w: 1.5 },
    B(ln(68, 52, 110, 20, 0.3)),
    I("M104.6 24.2C103 20 103.4 16.4 105.8 13.2M110 20C109 16 109.8 12.6 112.2 9.8M104.6 24.2C109 25.4 112.6 25 115.6 22.6M110 20C114 21 117.6 20.4 120.4 18"),
    B(pl([116, 106, 122, 84, 128, 106], 0.3) + ln(118.2, 98, 125.8, 98, 0.2)),
    B(pl([132, 106, 138, 84, 144, 106], 0.3) + ln(134.2, 98, 141.8, 98, 0.2)),
    ground(8, 156, 106.2),
    A(ring(66, 54, 5.6, 5.6, -2) + ln(58.6, 46.6, 56.4, 44.4, 0.1) + ln(56, 54.6, 53, 54.8, 0.1) + ln(58.8, 61.8, 56.6, 64, 0.1)),
  ];
}

function launch() {
  const g = circ(70, 56, 30, 30, -0.5);
  return [
    I(arc(70, 56, 35, 35, -1.6, 1.6) + ln(69.4, 21, 69.8, 26, 0.1) + ln(69.4, 86, 69.4, 99, 0.2)),
    I("M54 106C54.4 100.4 61 98.4 69.4 98.4C78 98.4 84.4 100.4 84.8 106"),
    T(hatch(72, 101.5, 9, 4.2, 2.4)),
    ground(16, 144, 106.2),
    F(g.d),
    B(g.shade, 1.9),
    I(ring(70, 56, 13, 30, -1.9, 0.04)),
    T("M41.7 46C55 51 85 51 98.3 46M40.1 58C54 64 86 64 99.9 58M44.6 72C57 77 83 77 95.4 72"),
    T(arc(70, 56, 25.5, 26.5, -0.9, 1.15) + arc(70, 56, 21.5, 23, -0.6, 0.85)),
    B(ln(72, 26.4, 76, 4, 0.3)),
    T(spark(112, 22, 4) + spark(124, 36, 2.6)),
    A("M75.8 5C83.6 3.4 89.6 8 97.4 6.2C92.6 9.8 91.8 14 95.8 17.8C88 18.6 82 15 74.4 16.2"),
  ];
}

function ownersGuide() {
  const lines = [46, 52, 58, 64, 70, 76, 82].map((y, i) => `M22 ${y}C32 ${y - 2.6} 44 ${y - 2.6} ${i === 6 ? 44 : 56} ${y + 0.6}`).join("");
  return [
    I("M10 38L8.4 97.4C30 93.6 50 94.4 64 100.4C78 94.4 98 93.6 119.6 97.4L118 38"),
    F("M64 38C52 31 32 31 14 35L14 94C32 90 52 90 64 97"),
    F("M64 38C76 31 96 31 114 35L114 94C96 90 76 90 64 97"),
    T(ln(64, 38, 64, 97, 0.2) + "M12.4 95.6C31 92 51 92 64 98.8M115.6 95.6C97 92 77 92 64 98.8"),
    T(lines),
    I(bx(72, 44, 34, 24, 2, 1.5)),
    T(ln(72, 74, 106, 74, 0.3) + ring(80, 74, 1.7) + "M72 81C82 79 94 79 104 81M72 86.5C80 84.6 88 84.6 94 86"),
    ...mug(138, 100.6),
    T(ln(2, 100.8, 7.4, 100.8, 0.1) + ln(121, 100.8, 156, 100.8, 0.4)),
    A(pl([85, 50, 85, 62, 95, 56, 85, 50], 0.3)),
  ];
}

function cube(x: number, y: number, w: number, h: number, d = 12) {
  const dy = d * 0.7;
  return {
    outline: pl([x, y + h, x, y, x + d, y - dy, x + w + d, y - dy, x + w + d, y + h - dy, x + w, y + h, x, y + h], 0.4),
    inner: pl([x, y, x + w, y, x + w, y + h], 0.4) + ln(x + w, y, x + w + d, y - dy, 0.2),
    side: [0.3, 0.55, 0.8].map((t) => ln(x + w + t * d, y - t * dy + 1.2, x + w + t * d, y + h - t * dy - 1.2, 0.2)).join(""),
  };
}

function blockTheme() {
  const b1 = cube(34, 76, 70, 26, 12);
  const b2 = cube(44, 50, 52, 26, 12);
  const b3 = cube(56, 12, 30, 16, 9);
  return [
    F(b1.outline),
    I(b1.inner),
    T(b1.side),
    T(ring(46, 89, 3.4) + ring(58, 89, 3.4) + ring(70, 89, 3.4) + ring(82, 89, 3.4) + ring(94, 89, 3.4)),
    F(b2.outline),
    I(b2.inner),
    T(b2.side),
    T(pl([50, 70, 56, 58, 62, 70, 68, 58, 74, 70, 80, 58, 86, 70, 92, 58], 0.2)),
    T(ln(62, 31, 62, 36.5, 0.1) + ln(71, 32, 71, 38, 0.1) + ln(80, 31, 80, 36.5, 0.1)),
    ground(14, 150, 102.2),
    T(hatch(117, 96.6, 15, 4.6, 2.5)),
    A(b3.outline + b3.inner + "M59.6 21.6C63 17.6 66.4 25.6 70 21.6S77 17.6 82 21.6"),
  ];
}

function programPages() {
  let ticks = "";
  for (let x = 18, i = 0; x <= 142; x += 6, i++) ticks += ln(x, 88, x, 88 + (i % 2 ? 3.4 : 5.8), 0.05);
  const pin = (x: number, y: number) => ring(x, y, 2.6) + ln(x + 1.6, y + 2, x + 3.4, y + 4.4, 0.1);
  return [
    ...card(14, 24, 38, 50, { r: 2.5, over: 2.5 }),
    T(bx(19, 32, 28, 15, 1, 0) + hatch(19, 32, 28, 15, 3.6) + txt(19, 54, 26, 3, 6)),
    ...card(60, 16, 38, 50, { r: 2.5, over: 2.5 }),
    T(bx(65, 24, 12, 11, 1, 0) + bx(81, 24, 12, 11, 1, 0) + bx(65, 39, 12, 11, 1, 0) + bx(81, 39, 12, 11, 1, 0) + ln(65, 57, 90, 57, 0.3)),
    ...card(106, 28, 38, 50, { r: 2.5, over: 2.5 }),
    T(ring(125, 44, 8, 8, 1) + txt(112, 60, 26, 3, 5.5)),
    I(pin(33, 24) + pin(79, 16) + pin(125, 28)),
    ...card(12, 88, 136, 14, { r: 2, over: 3 }),
    T(ticks),
    ...pencil(74, 111, -0.04, 50),
    A("M20 80V85M20 82.5C60 82 100 83 140 82.5M140 80V85"),
  ];
}

function migration() {
  return [
    I(pl([18, 66, 28, 58, 78, 58], 0.3)),
    F(frame(24, 42, 18, 28, 1.5, 0).d, 1.4),
    T(txt(27, 48, 12, 3, 5)),
    F(frame(36, 34, 20, 32, 1.5, 0).d, 1.4),
    T(ln(39.5, 40, 50, 40, 0.2) + txt(39.5, 46, 13, 3, 5)),
    F(pl([50, 44, 62, 44, 68, 50, 68, 68, 50, 68, 50, 44], 0.2), 1.4),
    T(pl([62, 44, 62, 50, 68, 50], 0.1) + txt(53.5, 61, 11, 2, 4.4)),
    B(ln(53.5, 55, 61, 55, 0.1)),
    F(pl([18, 66, 18, 104, 68, 104, 68, 66, 18, 66], 0.4)),
    F(pl([68, 66, 78, 58, 78, 96, 68, 104], 0.3)),
    T(ln(71, 64.6, 71, 100.6, 0.2) + ln(74.5, 61.8, 74.5, 97.8, 0.2)),
    T(pl([38, 66, 38, 77, 48, 77, 48, 66], 0.2) + bx(24, 86, 16, 10, 1, 0) + ln(27, 89.6, 37, 89.6, 0.1) + ln(27, 92.8, 34, 92.8, 0.1)),
    ground(6, 154, 104.2),
    I(bx(106, 34, 20, 12, 2, 1.5)),
    T(ln(110, 40, 122, 40, 0.2)),
    T(ln(116, 46, 116, 54, 0.2) + ln(99, 54, 141, 54, 0.4) + ln(100, 54, 100, 60, 0.1) + ln(120, 54, 120, 60, 0.1) + ln(140, 54, 140, 60, 0.1)),
    I(bx(93, 60, 14, 10, 1.5, 1) + bx(113, 60, 14, 10, 1.5, 1) + bx(133, 60, 14, 10, 1.5, 1)),
    T(ln(95, 76, 105, 76, 0.2) + ln(95, 81, 102, 81, 0.2) + ln(115, 76, 125, 76, 0.2) + ln(115, 81, 122, 81, 0.2) + ln(135, 76, 145, 76, 0.2) + ln(135, 81, 141, 81, 0.2)),
    A(dashed(50, 30, 60, 4, 102, 2, 114, 31, 10) + head(114.3, 32, 1.18, 5)),
  ];
}

function siteSearch() {
  const lens = circ(98, 56, 22, 22, -2.6);
  return [
    ...card(10, 12, 82, 92),
    I(bx(18, 20, 66, 13, 6.5, 2)),
    T(ring(25.6, 26.5, 2.6) + ln(27.6, 28.5, 29.8, 30.8, 0.1) + ln(34, 26.5, 58, 26.5, 0.4)),
    B(ln(18, 44, 56, 44, 0.4) + ln(18, 64, 50, 64, 0.4) + ln(18, 84, 60, 84, 0.4)),
    T(txt(18, 50, 64, 2, 5.4) + txt(18, 70, 60, 2, 5.4) + txt(18, 90, 64, 2, 5.4)),
    T(hatch(92.6, 18, 3.4, 88, 3)),
    F(xf("M-3 2C-3.4 10 -3.8 22 -3.6 30C-3.4 33 3.4 33 3.6 30C3.8 22 3.4 10 3 2", 113.6, 71.6, -0.785)),
    T(xf("M-3.2 6.6C-1 7.4 1 7.4 3.2 6.6M1.2 11C1.4 17 1.6 22 1.4 28", 113.6, 71.6, -0.785)),
    F(lens.d, 1.9),
    B(lens.shade, 1.9),
    T(ring(98, 56, 18.8, 18.8, 1.2)),
    B(ln(82, 50, 108, 50, 0.4)),
    T(wave(82, 61, 30) + wave(84, 66.5, 18) + arc(98, 56, 14.6, 14.6, -2.35, -1.75)),
    A("M81.6 55.4C88 54.2 98 56.6 112 54.8", 1.9),
  ];
}

function wcagVerify() {
  const rows = [38, 54, 70, 86];
  return [
    ...card(14, 16, 64, 92, { r: 4 }),
    F(frame(20, 24, 52, 78, 1.5, 1.5).d),
    F(frame(32, 10, 28, 12, 3, 0).d),
    T(ring(46, 14.2, 2.2) + ln(36, 19, 56, 19, 0.3)),
    I(rows.map((y) => bx(26, y - 5, 10, 10, 1.5, 1.2)).join("")),
    T(rows.map((y) => wave(42, y - 2.5, 24) + wave(42, y + 2.5, 15)).join("")),
    ...card(90, 18, 44, 32, { r: 2.5, over: 2.5, shade: false }),
    T(bx(95, 23, 16, 11, 1, 0) + hatch(95, 23, 16, 11, 3.4) + txt(114, 25, 15, 3, 4.6)),
    ...card(102, 40, 44, 32, { r: 2.5, over: 2.5, shade: false }),
    T(bx(107, 46, 34, 7, 3.5, 0) + ring(111, 49.5, 1.6) + txt(107, 59, 30, 3, 4.6)),
    ...card(114, 62, 38, 32, { r: 2.5, over: 2.5 }),
    T(ln(119, 68.5, 128, 68.5, 0.1) + bx(119, 71, 28, 6, 1.2, 0) + ln(119, 81, 126, 81, 0.1) + bx(119, 83.5, 28, 6, 1.2, 0)),
    ...pencil(38.5, 81.4, 0.5, 48),
    A(rows.map((y) => check(28.5, y, 10)).join("")),
  ];
}

function integrations() {
  return [
    B("M4 106C18 108 30 100 26 90C22 80 10 86 16 94C22 102 40 94 42 80C43.4 70 46 62 50 61.6"),
    F(pl([54, 57.6, 48, 59.4, 48, 64.6, 54, 66.4], 0.2)),
    ...card(54, 52, 20, 20, { r: 3, over: 2 }),
    T(hatch(67.5, 53.5, 5.5, 17, 2.8) + ln(57.6, 56, 57.6, 68, 0.2)),
    B(ln(74, 57, 83, 57, 0.1) + ln(74, 67, 83, 67, 0.1)),
    ...card(96, 48, 24, 28, { r: 4, over: 2 }),
    B(ln(100, 57, 104.4, 57, 0.1) + ln(100, 67, 104.4, 67, 0.1)),
    T(hatch(113, 50, 5.5, 24, 2.8)),
    B("M120 62C134 62 140 70 142 82S150 100 158 102"),
    ground(2, 158, 108.4),
    A(spark(89.5, 62, 5) + ln(84.6, 53.6, 83, 51, 0.1) + ln(94.4, 53.6, 96, 51, 0.1) + ln(84.6, 70.4, 83, 73, 0.1) + ln(94.4, 70.4, 96, 73, 0.1)),
  ];
}

function review() {
  return [
    ...card(56, 18, 48, 66),
    T(bx(62, 25, 36, 16, 1, 0) + hatch(62, 25, 36, 16, 3.6) + txt(62, 48, 34, 4, 6)),
    I(bx(8, 20, 38, 20, 9, 3)),
    F("M21 39C22 43 23.6 45.6 25.6 47.4C25.4 45 26.4 42 29 39"),
    T(wave(14, 27.5, 26) + wave(14, 33, 18)),
    I(bx(114, 16, 38, 20, 9, 3)),
    F("M133 35C133.6 39 134.4 41.6 132.6 44.4C135.6 42.4 137.6 39.6 139 35"),
    T(wave(120, 23.5, 26) + wave(120, 29, 16)),
    ...bust(30, 64, 0.95, true, 104),
    ...bust(130, 62, 0.95, false, 104),
    I(ln(4, 104.2, 156, 104.2, 0.6)),
    A(ring(92, 74, 7.4) + check(88, 74.4, 8)),
  ];
}

function training() {
  return [
    I(ln(70, 62, 62, 104.2, 0.4) + ln(120, 62, 128, 104.2, 0.4) + ln(95, 62, 95.4, 100, 0.3)),
    ...card(60, 12, 70, 50, { r: 2.5 }),
    I(ln(57, 64.4, 133, 64.4, 0.5)),
    T(frame(102, 60.6, 10, 3, 1.5, 0).d),
    I(bx(67, 20, 14, 10, 1.5, 1) + bx(89, 20, 14, 10, 1.5, 1) + bx(111, 20, 12, 10, 1.5, 1)),
    T(ln(82.4, 25, 87.4, 25, 0.1) + head(88, 25, 0, 2.6) + ln(104.4, 25, 109.4, 25, 0.1) + head(110, 25, 0, 2.6)),
    T(txt(67, 41, 52, 3, 6)),
    ground(4, 152, 104.6),
    I("M24 65C24.6 78 25.2 90 25.6 103.4M29.8 66.6C30.2 79 30.6 91 30.8 103.4M33.2 66.6C33.6 79 34.2 91 34.8 103.4M39.2 65C39.6 78 40 90 40.4 103.4"),
    B(ln(23.6, 104, 32.4, 104, 0.1) + ln(33.6, 104, 42.6, 104, 0.1)),
    F("M20.6 66C19.4 54 19.6 46 20.4 39C21 35.4 24 34 28.6 33.4C30 33.2 31 33.2 32.4 33.2C36.6 33.6 39.4 35 40 38.6C40.6 46 40.4 56 39.6 66C34 67.4 26 67.4 20.6 66"),
    T("M30.4 35C30.6 44 30.8 54 30.6 66.6" + hatch(35, 41, 4.2, 22, 3)),
    F("M39.4 37C43 39.4 45.6 42 47.4 44.4C50 40.4 52.6 35.6 55.2 31.2L58 33.4C55 38.6 51.6 44.6 48.4 49C46 47.6 42.8 45.2 40.2 43"),
    F("M55 31.4C55.4 28.6 57.6 27.4 59.2 28.6L63.8 25.8C64.8 25.4 65.4 26.6 64.6 27.4L60.6 30.8C60.6 32.6 59.6 33.8 57.8 33.6"),
    I("M21.2 39.4C18.8 46 17.8 53 18.6 58.4"),
    F(frame(9, 55, 10, 15, 1, 0).d, 1.4),
    T(ln(11.4, 59.6, 16.6, 59.6, 0.1) + ln(11.4, 63, 15.4, 63, 0.1)),
    F(ring(19.2, 60.8, 2.4, 2.8, -2)),
    T("M28.6 30.4L28.8 33.6M32 30.2L32.4 33.4M28.6 33.4C29.6 35 31.4 35 32.4 33.2"),
    F(ring(30.2, 24, 5.6, 6.6, -2, 0.1)),
    I("M24.6 23C23.8 16.6 27.6 14.4 31.2 15C35 15.6 36.8 18.4 35.9 22.4M25.6 19.4C28 20.6 31.6 20.4 34.8 18.6"),
    T("M35.7 23.4C37 24.6 36.8 25.8 35.4 26.2M26.4 23.4C25.2 23 24.8 25.8 26.6 26"),
    F("M105.4 116C105.2 112 105.8 108 108 105.6C111 103.4 116 102.6 121 102.4C123 102.2 125.4 102.2 127.4 102.4C132.6 102.6 137.6 103.6 140.4 105.8C142.6 108 143 112 142.8 116"),
    T(
      ln(121.2, 99, 121, 102.6, 0.1) +
        ln(127, 99, 127.2, 102.6, 0.1) +
        "M121.2 102.6C122.8 104 125.6 104 127.2 102.6M113 108C112.6 110.6 112.6 113.4 113 116M135 108C135.4 110.6 135.4 113.4 135 116",
    ),
    F(ring(124.2, 91.6, 7.4, 8, -2.2)),
    T("M118.4 87.6C120.4 84.6 126.6 84 130 86.8M117.6 92.2C120 89 127.4 88.6 130.8 91.8M119 96.4C121.6 94.4 126.6 94.2 129.6 96.2"),
    T("M116.9 91.4C115.2 91 114.8 94 116.9 94.6M131.5 91.4C133.2 91 133.6 94 131.5 94.6"),
    A("M66 35C82 33.4 104 36 124 34"),
  ];
}

export const websiteInk: InkStroke[][] = [
  discovery,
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
].map((draw, i) => {
  seed = 7919 + i * 104729;
  return draw();
});
