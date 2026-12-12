// Year 9 Spring: Plans and elevations. Style guide: docs/worksheet-style.md
// Solids made of cubes are given as height maps: H[row][col], row 0 = front row, col 0 = left.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, path, defs } = window.D;
const C30 = Math.cos(Math.PI / 6);

// Isometric drawing of a cube solid, with Front and Side arrows.
function iso(H, o = {}) {
  const s0 = o.s || 30, cubes = [];
  H.forEach((row, y) => row.forEach((h, x) => { for (let z = 0; z < h; z++) cubes.push([x, y, z]); }));
  const P = (x, y, z) => [(x + y) * C30 * s0, (x - y) * 0.5 * s0 - z * s0];
  const all = []; cubes.forEach(([x, y, z]) => [0, 1].forEach(a => [0, 1].forEach(b => [0, 1].forEach(c => all.push(P(x + a, y + b, z + c))))));
  const xs = all.map(p => p[0]), ys = all.map(p => p[1]);
  const pad = 46, ox = pad - Math.min(...xs), oy = 16 - Math.min(...ys);
  const Q = (x, y, z) => { const p = P(x, y, z); return [p[0] + ox, p[1] + oy]; };
  cubes.sort((a, b) => (a[0] - a[1] + a[2]) - (b[0] - b[1] + b[2]) || a[2] - b[2]);
  let s = defs;
  cubes.forEach(([x, y, z]) => {
    s += poly([Q(x, y, z + 1), Q(x + 1, y, z + 1), Q(x + 1, y + 1, z + 1), Q(x, y + 1, z + 1)], { fill: "#ffffff", w: 1.6 });
    s += poly([Q(x, y, z), Q(x + 1, y, z), Q(x + 1, y, z + 1), Q(x, y, z + 1)], { fill: "#d6d6d6", w: 1.6 });
    s += poly([Q(x + 1, y, z), Q(x + 1, y + 1, z), Q(x + 1, y + 1, z + 1), Q(x + 1, y, z + 1)], { fill: "#efefef", w: 1.6 });
  });
  const W = Math.max(...xs) + ox + pad, Hh = Math.max(...ys) + oy + 34;
  if (o.arrows !== false) {
    const nx = H[0].length, ny = H.length;
    const f = Q(nx / 2, 0, 0.4), sd = Q(nx, ny / 2, 0.4);
    s += path(`M${f[0] - 40},${f[1] + 26} L${f[0] - 8},${f[1] + 6}`, { arrow: true, w: 1.8 }) + t(f[0] - 46, f[1] + 32, "Front", { size: 13, a: "end" });
    s += path(`M${sd[0] + 40},${sd[1] + 26} L${sd[0] + 8},${sd[1] + 6}`, { arrow: true, w: 1.8 }) + t(sd[0] + 46, sd[1] + 32, "Side", { size: 13, a: "start" });
  }
  return svg(W + 30, Hh, s, o.label || "Isometric drawing of a solid made from cubes, with arrows showing the front and side directions.", o.max || 260);
}

// The three views of a height map.
const views = H => {
  const nx = H[0].length, ny = H.length;
  const front = [...Array(nx)].map((_, x) => Math.max(...H.map(r => r[x])));
  const side = [...Array(ny)].map((_, y) => Math.max(...H[y]));
  const plan = []; H.forEach((r, y) => r.forEach((h, x) => { if (h) plan.push([x, y]); }));
  return { front, side, plan, nx, ny };
};
// Draw filled cells on a light grid. cells: [col, rowFromBottom].
function cellsSvg(cells, cols, rows, x0, y0, u, title) {
  let s = "";
  for (let i = 0; i <= cols; i++) s += ln(x0 + i * u, y0, x0 + i * u, y0 + rows * u, { c: "#c8c8c8", w: 1 });
  for (let j = 0; j <= rows; j++) s += ln(x0, y0 + j * u, x0 + cols * u, y0 + j * u, { c: "#c8c8c8", w: 1 });
  cells.forEach(([c, r]) => { s += `<rect x="${x0 + c * u}" y="${y0 + (rows - 1 - r) * u}" width="${u}" height="${u}" fill="#fff" stroke="#17223b" stroke-width="2.2"/>`; });
  return s + t(x0 + cols * u / 2, y0 + rows * u + 16, title, { size: 13, b: true });
}
const colCells = hs => hs.flatMap((h, i) => [...Array(h)].map((_, z) => [i, z]));
function viewSvg(H, label) {
  const v = views(H), u = 22, rows = Math.max(...v.front, ...v.side, v.ny) + 1;
  const cols = [v.nx + 1, v.nx + 1, v.ny + 1];
  // Each view gets a slot at least as wide as its title, so the titles never run into each other.
  let x = 10, s = "";
  [[v.plan, "Plan"], [colCells(v.front), "Front elevation"], [colCells(v.side), "Side elevation"]].forEach(([cells, title], k) => {
    const w = cols[k] * u, slot = Math.max(w, title.length * 7.6);
    s += cellsSvg(cells, cols[k], rows, x + (slot - w) / 2, 8, u, title); x += slot + (k < 2 ? 22 : 10);
  });
  return svg(x, rows * u + 30, s, label || "Plan, front elevation and side elevation drawn on squared paper.", x);
}
const blankGrid = (cols = 18, rows = 5) => { let s = ""; const u = 22;
  for (let i = 0; i <= cols; i++) s += ln(4 + i * u, 4, 4 + i * u, 4 + rows * u, { c: "#c8c8c8", w: 1 });
  for (let j = 0; j <= rows; j++) s += ln(4, 4 + j * u, 4 + cols * u, 4 + j * u, { c: "#c8c8c8", w: 1 });
  return svg(cols * u + 8, rows * u + 8, s, "Blank squared grid for drawing.", cols * u + 8); };

// Simple outline views of common solids.
const shp = {
  circle: (dot) => svg(90, 90, `<circle cx="45" cy="45" r="36" fill="none" stroke="#17223b" stroke-width="2"/>` + (dot ? `<circle cx="45" cy="45" r="3" fill="#17223b"/>` : ""), dot ? "A circle with a dot at its centre." : "A circle.", 90),
  rect: (w = 80, h = 50) => svg(w + 10, h + 10, poly([[5, 5], [w + 5, 5], [w + 5, h + 5], [5, h + 5]]), "A rectangle.", w + 10),
  tri: () => svg(90, 80, poly([[45, 6], [84, 74], [6, 74]]), "An isosceles triangle.", 90),
  sqDiag: () => svg(80, 80, poly([[5, 5], [75, 5], [75, 75], [5, 75]]) + ln(5, 5, 75, 75, { w: 1.6 }) + ln(75, 5, 5, 75, { w: 1.6 }), "A square with both diagonals drawn.", 80)
};
const viewRow = (items, label) => {
  // items: [[svgInner, w, h, caption]]
  let x = 4, s = ""; const Hm = Math.max(...items.map(i => i[2]));
  items.forEach(([inner, w, h, cap]) => { s += `<g transform="translate(${x},${Hm - h + 4})">${inner}</g>` + t(x + w / 2, Hm + 22, cap, { size: 13, b: true }); x += w + 34; });
  return svg(x, Hm + 32, s, label, x);
};
const inner = svgStr => svgStr.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");

// ---- Prisms with measurements ----
// face: 2D points in cm (x right, y up) of the front face; d: depth in cm. labs: [{i (edge index), lab}] on the face, dLab on the depth.
function hull(P) {
  const pts = P.map((p, i) => [...p, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 1e-9) lo.pop(); lo.push(p); }
  for (const p of pts.slice().reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 1e-9) up.pop(); up.push(p); }
  return new Set(lo.concat(up).map(p => p[2]));
}
function prism(face, d, o = {}) {
  const u = o.u || 26, k = 0.5, ox = o.frontLeft ? 100 : 50, n = face.length;
  const maxY = Math.max(...face.map(p => p[1])), dx = d * u * k * 0.9, dy = d * u * k * 0.6;
  const F = face.map(([x, y]) => [ox + x * u, 20 + dy + (maxY - y) * u]), B = F.map(([x, y]) => [x + dx, y - dy]);
  // A side face is seen when its outward normal points up/right, the way the back is drawn.
  const vis = face.map((p, i) => { const q = face[(i + 1) % n]; return (q[1] - p[1]) * 0.9 - (q[0] - p[0]) * 0.6 > 1e-9; });
  let s = "";
  const seg = (a, b, v) => ln(a[0], a[1], b[0], b[1], v ? { w: 2 } : { w: 1.3, dash: "5 4" });
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; s += seg(B[i], B[j], vis[i] || o.allBack); }
  for (let i = 0; i < n; i++) s += seg(F[i], B[i], vis[i] || vis[(i - 1 + n) % n] || o.allBack);
  s += poly(F, { fill: "rgba(29,78,216,0.10)" });
  (o.labs || []).forEach(({ i, lab, dxl = 0, dyl = 0 }) => { const a = F[i], b = F[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const nx = (b[1] - a[1]), ny = -(b[0] - a[0]), L = Math.hypot(nx, ny); const off = 16 + 12 * Math.abs(nx / L); s += t(m[0] - nx / L * off + dxl, m[1] - ny / L * off + 5 + dyl, lab, { size: 14 }); });
  if (o.dLab) { const j = o.dEdge ?? 1; const a = F[j], b = B[j]; s += t((a[0] + b[0]) / 2 + 14, (a[1] + b[1]) / 2 + 10, o.dLab, { size: 14, a: "start" }); }
  if (o.arrows !== false) { const fb = F.reduce((m, p) => p[1] > m[1] ? p : m, F[0]);
    s += path(`M${ox - 34},${fb[1] + 26} L${ox - 6},${fb[1] + 8}`, { arrow: true, w: 1.6 }) + t(ox - 38, fb[1] + 30, o.frontLeft || o.frontRight ? "Side" : "Front", { size: 13, a: "end" });
    if (o.frontRight) { const m = [F[1], F[2], B[1], B[2]].reduce((a, p) => [a[0] + p[0] / 4, a[1] + p[1] / 4], [0, 0]); s += path(`M${m[0] + 70},${m[1] - 34} L${m[0] + 12},${m[1] - 6}`, { arrow: true, w: 1.6 }) + t(m[0] + 74, m[1] - 40, "Front", { size: 13, a: "start" }); }
    if (o.frontLeft) { const my = (Math.min(...F.map(p => p[1])) + fb[1]) / 2 - dy / 2; s += path(`M${ox - 44},${my} L${ox - 8},${my}`, { arrow: true, w: 1.6 }) + t(ox - 46, my - 12, "Front", { size: 13, a: "end" }); } }
  const xs = F.concat(B).map(p => p[0]), ys = F.concat(B).map(p => p[1]);
  const W = Math.max(...xs) + (o.frontRight ? 130 : 80), Hh = Math.max(...ys) + 44;
  return svg(W, Hh, defs + s, o.label || "A prism.", W).replace('class="dg"', 'class="dg big"');
}
// A labelled 2D view. pts in cm (y up), labs per edge index, lines: extra interior lines [[x1,y1,x2,y2]].
function dimView(pts, labs, title, o = {}) {
  const u = o.u || 18, maxY = Math.max(...pts.map(p => p[1])), maxX = Math.max(...pts.map(p => p[0]));
  const P = pts.map(([x, y]) => [30 + x * u, 14 + (maxY - y) * u]);
  let s = poly(P);
  (o.lines || []).forEach(([a, b, c, d2]) => { s += ln(30 + a * u, 14 + (maxY - b) * u, 30 + c * u, 14 + (maxY - d2) * u, { w: 1.6 }); });
  labs.forEach((lab, i) => { if (!lab) return; const a = P[i], b = P[(i + 1) % P.length], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const nx = (b[1] - a[1]), ny = -(b[0] - a[0]), L = Math.hypot(nx, ny); const off = 15 + 12 * Math.abs(nx / L); s += t(m[0] - nx / L * off, m[1] - ny / L * off + 4, lab, { size: 13 }); });
  s += t(30 + maxX * u / 2, 14 + maxY * u + 46, title, { size: 13, b: true });
  return [s, 60 + maxX * u, maxY * u + 66];
}
function viewsRow(items, label) {
  let x = 0, s = ""; const Hm = Math.max(...items.map(i => i[2]));
  items.forEach(([inner2, w, h]) => { s += `<g transform="translate(${x},${Hm - h})">${inner2}</g>`; x += w + 44; });
  return svg(x, Hm + 4, s, label, x).replace('class="dg"', 'class="dg big"');
}
// Faces (cm). Polygon points listed anticlockwise from bottom-left.
const CUB = [[0, 0], [5, 0], [5, 2], [0, 2]];
const WEDGE = [[0, 0], [4, 0], [0, 3]];            // right-angled triangle face (seen from the side); the slope faces the front, on the right
const ISO = [[0, 0], [6, 0], [3, 4]];              // isosceles triangle face, base 6, height 4
const TRAP = [[0, 0], [8, 0], [6, 3], [2, 3]];      // trapezium: bottom 8, top 4, height 3

const L1 = [[2, 1, 1], [1, 0, 0]];
const S1 = [[3, 2, 1], [3, 2, 1]];
const T1 = [[1, 2, 1], [0, 2, 0]];
const K1 = [[1, 1], [2, 1]];
const X1 = [[2, 1], [1, 1]];

const cubV = viewsRow([dimView([[0, 0], [5, 0], [5, 3], [0, 3]], ["5 cm", "3 cm", "", ""], "Plan"), dimView(CUB, ["5 cm", "2 cm", "", ""], "Front elevation"), dimView([[0, 0], [3, 0], [3, 2], [0, 2]], ["3 cm", "2 cm", "", ""], "Side elevation")], "Plan: 5 cm by 3 cm rectangle. Front elevation: 5 cm by 2 cm rectangle. Side elevation: 3 cm by 2 cm rectangle.");
const cubP = prism(CUB, 3, { labs: [{ i: 0, lab: "5 cm" }, { i: 3, lab: "2 cm" }], dLab: "3 cm", label: "A cuboid 5 cm long, 2 cm high and 3 cm deep." });
const wedgeP = prism(WEDGE, 6, { frontRight: true, labs: [{ i: 0, lab: "4 cm" }, { i: 2, lab: "3 cm" }], dLab: "6 cm", dEdge: 1, label: "A right-angled triangular prism. The triangle is 4 cm wide and 3 cm high, and the prism is 6 cm long. The sloping face is at the front." });
const wedgeV = viewsRow([dimView([[0, 0], [6, 0], [6, 4], [0, 4]], ["6 cm", "4 cm", "", ""], "Plan"), dimView([[0, 0], [6, 0], [6, 3], [0, 3]], ["6 cm", "3 cm", "", ""], "Front elevation"), dimView(WEDGE, ["4 cm", "", "3 cm"], "Side elevation")], "Plan: 6 cm by 4 cm rectangle. Front elevation: 6 cm by 3 cm rectangle (the sloping face). Side elevation: right-angled triangle 4 cm by 3 cm.");
const isoP = prism(ISO, 8, { u: 22, labs: [{ i: 0, lab: "6 cm" }], dLab: "8 cm", label: "A triangular prism. The front is an isosceles triangle with base 6 cm and height 4 cm. The prism is 8 cm long." }).replace("</svg>", "") ;
const isoP2 = isoP + "</svg>";
const isoV = viewsRow([dimView([[0, 0], [6, 0], [6, 8], [0, 8]], ["6 cm", "8 cm", "", ""], "Plan", { u: 14, lines: [[3, 0, 3, 8]] }), dimView(ISO, ["6 cm", "", ""], "Front elevation", { u: 14, lines: [] }), dimView([[0, 0], [8, 0], [8, 4], [0, 4]], ["8 cm", "4 cm", "", ""], "Side elevation", { u: 14 })], "Plan: 6 cm by 8 cm rectangle with a line down the middle. Front elevation: triangle with base 6 cm and height 4 cm. Side elevation: 8 cm by 4 cm rectangle.");
const trapP = prism(TRAP, 5, { u: 22, labs: [{ i: 0, lab: "8 cm" }, { i: 2, lab: "4 cm", dyl: 34 }], dLab: "5 cm", label: "A trapezoidal prism. The front is a trapezium 8 cm along the bottom, 4 cm along the top and 3 cm high. The prism is 5 cm long." });
const trapV = viewsRow([dimView([[0, 0], [8, 0], [8, 5], [0, 5]], ["8 cm", "5 cm", "", ""], "Plan", { u: 14, lines: [[2, 0, 2, 5], [6, 0, 6, 5]] }), dimView(TRAP, ["8 cm", "", "4 cm", ""], "Front elevation", { u: 14 }), dimView([[0, 0], [5, 0], [5, 3], [0, 3]], ["5 cm", "3 cm", "", ""], "Side elevation", { u: 14 })], "Plan: 8 cm by 5 cm rectangle with two lines 2 cm from each end. Front elevation: trapezium 8 cm on the bottom and 4 cm on top. Side elevation: 5 cm by 3 cm rectangle.");
const LP = [[2, 1, 1], [2, 1, 1]];
const CB = [[2, 2, 2], [2, 2, 2]];

NOTES.U743 = {
  notes: [
    { h: "Three ways to look at a 3D shape" },
    { list: ["The **plan** is the view from directly above.", "The **front elevation** is the view from the front.", "The **side elevation** is the view from the side."] },
    { p: "Each view is a flat 2D drawing. You draw what you would see looking straight at the shape, so depth disappears." },
    { svg: iso(L1, { label: "Isometric drawing of a solid made from 5 cubes: a row of 3 cubes along the front, an extra cube on top of the left cube, and one cube behind the left cube." }), cap: "A solid made from 5 cubes." },
    { svg: viewSvg(L1, "Its plan is an L shape of 4 squares. The front elevation is 3 squares wide with an extra square on top at the left. The side elevation is 2 squares wide with an extra square on top at the left."), cap: "Its plan, front elevation and side elevation." },
    { tip: "The plan shows every square the solid covers on the table. An elevation shows the tallest column you can see in each position." },
    { h: "Views of common solids" },
    { table: { head: ["Solid", "Plan", "Front elevation", "Side elevation"], rows: [
      ["Cuboid", "rectangle", "rectangle", "rectangle"],
      ["Cylinder (standing up)", "circle", "rectangle", "rectangle"],
      ["Cone", "circle with a dot at the centre", "triangle", "triangle"],
      ["Square-based pyramid", "square with its diagonals", "triangle", "triangle"],
      ["Sphere", "circle", "circle", "circle"]
    ] } },
    { ex: { q: "A cuboid is 5 cm long, 3 cm wide and 2 cm high. Describe its plan and front elevation.", w: ["Plan: looking down you see length × width: **a 5 cm by 3 cm rectangle**", "Front: you see length × height: **a 5 cm by 2 cm rectangle**"] } },
    { svg: cubP, cap: "A cuboid 5 cm long, 3 cm deep and 2 cm high." },
    { svg: cubV, cap: "Its plan, front elevation and side elevation, with lengths." },
    { tip: "Draw elevations to the same scale and line them up: the front elevation has the same width as the plan." },
    { h: "Prisms" },
    { p: "For a prism, one view shows the cross-section. The other two views are rectangles. Lines on a view show where two faces meet." },
    { ex: { q: "Draw the plan and elevations of this right-angled triangular prism. The sloping face is at the front.", svg: wedgeP, w: ["From the front you see the sloping face head on: a rectangle 6 cm by 3 cm", "From the side you see the triangle", "From above you see a 6 cm by 4 cm rectangle"] } },
    { svg: wedgeV, cap: "The sloping face looks like a rectangle from the front." },
    { ex: { q: "Draw the plan and front elevation of this triangular prism.", svg: isoP2, w: ["Front: the triangle, base 6 cm, height 4 cm", "Plan: a 6 cm by 8 cm rectangle, with a line down the middle where the two sloping faces meet"] } },
    { svg: isoV, cap: "The line on the plan is the top edge of the prism." },
    { h: "From views to a 3D sketch" },
    { p: "Use the plan to see the base, then use the elevations to see how tall each part is. Sketch the solid on isometric paper." },
    { svg: viewSvg(LP, "Plan: 3 by 2 rectangle. Front elevation: L shape, 2 high on the left and 1 high on the right. Side elevation: 2 by 2 square."), cap: "These views show an L-shaped prism." },
    { svg: iso(LP, { label: "Isometric sketch of the L-shaped prism: 2 cubes high on the left, 1 cube high on the right, 2 cubes deep." }), cap: "The L-shaped prism sketched on isometric paper." }
  ],
  sheet: {
    title: "Plans and Elevations",
    intro: "Draw views on the squared grid. One square = one cube.",
    toolkit: ["Plan: from above", "Front elevation: from the front", "Side elevation: from the side"],
    sections: [
      { name: "Section A – Cuboids", qs: [
        { q: "Draw the plan, front elevation and side elevation of this cuboid. Label the lengths.", svg: prism([[0, 0], [6, 0], [6, 3], [0, 3]], 4, { u: 24, labs: [{ i: 0, lab: "6 cm" }, { i: 3, lab: "3 cm" }], dLab: "4 cm", label: "A cuboid 6 cm long, 3 cm high and 4 cm deep." }), a: "See the views", asvg: viewsRow([dimView([[0, 0], [6, 0], [6, 4], [0, 4]], ["6 cm", "4 cm", "", ""], "Plan"), dimView([[0, 0], [6, 0], [6, 3], [0, 3]], ["6 cm", "3 cm", "", ""], "Front elevation"), dimView([[0, 0], [4, 0], [4, 3], [0, 3]], ["4 cm", "3 cm", "", ""], "Side elevation")], "Plan 6 by 4. Front 6 by 3. Side 4 by 3.") },
        { q: "These are the plan and elevations of a cuboid made from cubes. Sketch the cuboid on isometric paper.", svg: viewSvg(CB, "Plan: 3 by 2. Front elevation: 3 by 2. Side elevation: 2 by 2."), a: "A cuboid 3 cubes long, 2 deep and 2 high", asvg: iso(CB) }
      ] },
      { name: "Section B – Prisms", note: "Draw the plan, front elevation and side elevation. Label the lengths.", qs: [
        { q: "The sloping face is at the front.", svg: prism([[0, 0], [5, 0], [0, 2]], 7, { u: 24, frontRight: true, labs: [{ i: 0, lab: "5 cm" }, { i: 2, lab: "2 cm" }], dLab: "7 cm", dEdge: 1, label: "A right-angled triangular prism: triangle 5 cm wide and 2 cm high, 7 cm long. The sloping face is at the front." }), a: "See the views", asvg: viewsRow([dimView([[0, 0], [7, 0], [7, 5], [0, 5]], ["7 cm", "5 cm", "", ""], "Plan", { u: 14 }), dimView([[0, 0], [7, 0], [7, 2], [0, 2]], ["7 cm", "2 cm", "", ""], "Front elevation", { u: 14 }), dimView([[0, 0], [5, 0], [0, 2]], ["5 cm", "", "2 cm"], "Side elevation", { u: 14 })], "Plan 7 by 5. Front 7 by 2. Side: triangle 5 by 2.") },
        { q: "The front is an isosceles triangle with base 8 cm and height 5 cm.", svg: prism([[0, 0], [8, 0], [4, 5]], 6, { u: 18, labs: [{ i: 0, lab: "8 cm" }], dLab: "6 cm", label: "A triangular prism: isosceles triangle base 8 cm, height 5 cm, length 6 cm." }), a: "See the views", asvg: viewsRow([dimView([[0, 0], [8, 0], [8, 6], [0, 6]], ["8 cm", "6 cm", "", ""], "Plan", { u: 12, lines: [[4, 0, 4, 6]] }), dimView([[0, 0], [8, 0], [4, 5]], ["8 cm", "", ""], "Front elevation", { u: 12 }), dimView([[0, 0], [6, 0], [6, 5], [0, 5]], ["6 cm", "5 cm", "", ""], "Side elevation", { u: 12 })], "Plan 8 by 6 with a centre line. Front: triangle base 8, height 5. Side 6 by 5.") },
        { q: "The front is a trapezium: 10 cm along the bottom, 6 cm along the top and 4 cm high.", svg: prism([[0, 0], [10, 0], [8, 4], [2, 4]], 5, { u: 18, labs: [{ i: 0, lab: "10 cm" }, { i: 2, lab: "6 cm", dyl: 34 }], dLab: "5 cm", label: "A trapezoidal prism: trapezium 10 cm on the bottom, 6 cm on top, 4 cm high, 5 cm long." }), a: "See the views", asvg: viewsRow([dimView([[0, 0], [10, 0], [10, 5], [0, 5]], ["10 cm", "5 cm", "", ""], "Plan", { u: 11, lines: [[2, 0, 2, 5], [8, 0, 8, 5]] }), dimView([[0, 0], [10, 0], [8, 4], [2, 4]], ["10 cm", "", "6 cm", ""], "Front elevation", { u: 11 }), dimView([[0, 0], [5, 0], [5, 4], [0, 4]], ["5 cm", "4 cm", "", ""], "Side elevation", { u: 11 })], "Plan 10 by 5 with lines 2 cm from each end. Front: trapezium. Side 5 by 4.") }
      ] },
      { name: "Section C – Solids made from cubes", note: "One square on the grid = one cube.", qs: [
        { q: "These are the views of an L-shaped prism. Sketch it on isometric paper.", svg: viewSvg([[3, 1, 1], [3, 1, 1]], "Plan: 3 by 2. Front: L shape 3 high on the left, 1 high on the right. Side: 2 wide, 3 high."), a: "See the sketch", asvg: iso([[3, 1, 1], [3, 1, 1]]) },
        { q: "Draw the plan and front elevation.", svg: iso(T1) + blankGrid(), a: "See the views", asvg: viewSvg(T1) },
        { q: "Draw the plan and front elevation.", svg: iso(K1) + blankGrid(), a: "See the views", asvg: viewSvg(K1) }
      ] },
      { name: "Section D – Name the solid", qs: [
        { q: "Name the solid with these views.", svg: viewRow([[inner(shp.circle()), 90, 90, "Plan"], [inner(shp.rect(60, 80)), 70, 90, "Front"], [inner(shp.rect(60, 80)), 70, 90, "Side"]], "Plan: a circle. Front and side elevations: rectangles."), a: "Cylinder" },
        { q: "Name the solid with these views.", svg: viewRow([[inner(shp.sqDiag()), 80, 80, "Plan"], [inner(shp.tri()), 90, 80, "Front"], [inner(shp.tri()), 90, 80, "Side"]], "Plan: a square with diagonals. Front and side elevations: triangles."), a: "Square-based pyramid" },
        { q: "Name the solid with these views.", svg: viewRow([[inner(shp.circle(true)), 90, 90, "Plan"], [inner(shp.tri()), 90, 80, "Front"], [inner(shp.tri()), 90, 80, "Side"]], "Plan: a circle with a dot at the centre. Front and side elevations: triangles."), a: "Cone" },
        { q: "Name the solid with these views.", svg: viewRow([[inner(shp.circle()), 90, 90, "Plan"], [inner(shp.circle()), 90, 90, "Front"], [inner(shp.circle()), 90, 90, "Side"]], "Plan, front and side elevations: all circles."), a: "Sphere" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Describe the plan of a square-based pyramid.", lines: ["A triangle"], a: "A square with its diagonals drawn", w: ["From above you see the square base and the four sloping faces meeting at the top"] },
        { q: "A triangular prism lies with a rectangular face on the table and a triangular end facing you. Describe its plan.", lines: ["A triangle"], a: "A rectangle with a line along the middle", w: ["From above you see the two sloping faces meeting at the top edge"] }
      ] }
    ],
    ext: { qs: [
      { q: "These are the views of a solid made from cubes. How many cubes are there?", svg: viewSvg(X1, "Plan: a 2 by 2 square. Front elevation: 2 wide, with an extra square on top at the left. Side elevation: 2 wide, with an extra square on top at the left."), a: "5 cubes", w: ["The plan has 4 squares, so 4 columns", "Front and side both show one column 2 high, at the front left", "4 + 1 = 5"], asvg: iso(X1) },
      { q: "Here are the plan, front elevation and side elevation of a prism. Sketch the prism and work out its volume.", svg: trapV, a: "A trapezoidal prism with volume 90 cm³", w: ["Cross-section: trapezium with parallel sides 8 cm and 4 cm, height 3 cm", "Area = {1/2} × (8 + 4) × 3 = 18 cm²", "Volume = 18 × 5 = 90 cm³"], asvg: trapP },
      { q: "A shape's plan, front elevation and side elevation are all the same size of square. Must it be a cube? Explain.", a: "No", w: ["For example, take a 2 by 2 by 2 cube and remove the top cube at the back left. From above, from the front and from the side it still looks like a square"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9PE = { iso, viewSvg, blankGrid, prism, dimView, viewsRow, shp, viewRow, inner };
NOTES.U743.t = [
  ["A cuboid is 6 cm long, 4 cm wide and 3 cm high. What size rectangles are its plan and front elevation?", [["Plan: length", 6, { u: "cm" }], ["Plan: width", 4, { u: "cm" }], ["Front: length", 6, { u: "cm" }], ["Front: height", 3, { u: "cm" }]], "The plan is the view from above. The front elevation is the view from the front.", ["Plan: a 6 cm by 4 cm rectangle", "Front: a 6 cm by 3 cm rectangle"]],
  ["A right-angled triangular prism is 8 cm long. The triangle is 5 cm wide and 2 cm high. The sloping face is at the front. Which shape is the side elevation, and what size rectangle is the plan?", [["Side elevation", { pick: ["Rectangle", "Triangle", "Square"], i: 1 }], ["Plan: length", 8, { u: "cm" }], ["Plan: width", 5, { u: "cm" }]], "From the side you see the end of the prism.", ["Side: the triangle", "Plan: from above you see an 8 cm by 5 cm rectangle"]],
  ["A triangular prism has an isosceles triangle at the front, with base 8 cm and height 5 cm. The prism is 10 cm long. What is the front elevation, and what size is the plan?", [["Front elevation", { pick: ["Rectangle", "Triangle", "Circle"], i: 1 }], ["Plan: width", 8, { u: "cm" }], ["Plan: length", 10, { u: "cm" }]], "From the front you see the triangle. From above you see a rectangle.", ["Front: the triangle, base 8 cm, height 5 cm", "Plan: an 8 cm by 10 cm rectangle, with a line down the middle"]]
];
NOTES.U743.g = [["The [?plan] is the view from above.", "The front [?elevation] is the view from the front."], ["plan", "elevation", "net"]];
})();
