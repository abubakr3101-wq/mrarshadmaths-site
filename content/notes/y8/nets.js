// Year 8 Spring: Nets and 3D shapes. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, path } = window.D;
const INK = "#17223b", SH = "rgba(29,78,216,0.28)";
const big = s => s.replace('class="dg"', 'class="dg big"');
const r2 = v => Math.round(v * 100) / 100;

// ---------- 3D solids (drawn as bodies at an offset, so they can share one picture) ----------
// Prism from a front face (screen points) pushed back by (dx, dy).
// Only the faces you can really see are drawn: each side face whose outside points towards (dx, dy),
// painted from the back forwards, then the front face. o.hidden draws the hidden edges dashed.
function prismBody(pts, dx, dy, fill, o = {}) {
  const n = pts.length, back = pts.map(p => [p[0] + dx, p[1] + dy]);
  let area = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % n]; area += p[0] * q[1] - q[0] * p[1]; });
  const sg = area > 0 ? 1 : -1, faces = [], seen = new Set();
  pts.forEach((p, i) => {
    const j = (i + 1) % n, q = pts[j], nx = sg * (q[1] - p[1]), ny = -sg * (q[0] - p[0]);
    if (nx * dx + ny * dy > 1e-6) { faces.push({ i, j, d: ((p[0] + q[0]) * dx + (p[1] + q[1]) * dy) / 2 }); seen.add(i); seen.add(j); }
  });
  let s = "";
  if (o.hidden) {
    pts.forEach((p, i) => { const j = (i + 1) % n; if (!faces.some(f => f.i === i)) s += ln(back[i][0], back[i][1], back[j][0], back[j][1], { dash: "5 5", w: 1.4 }); if (!seen.has(i)) s += ln(p[0], p[1], back[i][0], back[i][1], { dash: "5 5", w: 1.4 }); });
  }
  faces.sort((a, b) => a.d - b.d).forEach(f => { s += poly([pts[f.i], pts[f.j], back[f.j], back[f.i]], { fill: "#fff" }); });
  s += poly(pts, { fill: fill || "#fff" });
  return s;
}
// Hidden edges of a cuboid drawn dashed (optional).
function cuboidBody(x, y, w, h, d, o = {}) {
  const dx = d * 0.6, dy = -d * 0.45, Y = y - dy;
  let s = "";
  if (o.hidden) s += ln(x + dx, Y + h + dy, x + dx, Y + dy, { dash: "5 5", w: 1.4 }) + ln(x + dx, Y + h + dy, x + w + dx, Y + h + dy, { dash: "5 5", w: 1.4 }) + ln(x + dx, Y + h + dy, x, Y + h, { dash: "5 5", w: 1.4 });
  s += poly([[x, Y], [x + dx, Y + dy], [x + w + dx, Y + dy], [x + w, Y]], { fill: "#fff" });
  s += poly([[x + w, Y], [x + w + dx, Y + dy], [x + w + dx, Y + h + dy], [x + w, Y + h]], { fill: "#fff" });
  s += poly([[x, Y], [x + w, Y], [x + w, Y + h], [x, Y + h]], { fill: o.fill || "#fff" });
  if (o.lw) s += t(x + w / 2, Y + h + 16, o.lw, { size: 16 });
  if (o.lh) s += t(x - 8, Y + h / 2, o.lh, { size: 16, a: "end" });
  if (o.ld) s += t(x + w + dx / 2 + 10, Y + h + dy / 2 + 6, o.ld, { size: 16, a: "start" });
  return { s, W: x + w + dx, H: Y + h };
}
function cuboid(w, h, d, o, label) {
  const b = cuboidBody(o.x ?? 60, o.y ?? 16, w, h, d, o);
  return big(svg(b.W + (o.ld ? 70 : 20), b.H + (o.lw ? 30 : 12), b.s, label, o.maxw));
}
// Triangular prism. Front triangle with base b and height h; apex at fraction ap along the base. Length pushed back by L.
function triPrism(b, h, L, o, label) {
  const x = o.x ?? 60, dx = L * 0.6, dy = -L * 0.45, y0 = 16 - dy + h, ap = o.ap ?? 0.5;
  const pts = [[x, y0], [x + b, y0], [x + ap * b, y0 - h]];
  let s = prismBody(pts, dx, dy);
  if (o.lb) s += t(x + b / 2, y0 + 16, o.lb, { size: 16 });
  const R = ap === 1;
  if (o.lh) { if (R) s += t(x + b - 8, y0 - h / 2 + 10, o.lh, { size: 16, a: "end" }); else s += ln(x + ap * b, y0 - h, x + ap * b, y0, { dash: "5 5", w: 1.5 }) + t(x + ap * b + 6, y0 - h * (o.lhf || 0.5) + 10, o.lh, { size: 16, a: "start" }); }
  if (R) s += path(`M${x + b - 11},${y0} v-11 h11`, { w: 1.5 });
  if (o.ls) {
    if (R) s += t(x + b / 2 - 10, y0 - h / 2 - 10, o.ls, { size: 16, a: "end" });
    else { s += t(x + ap * b / 2 - 10, y0 - h / 2 - 4, o.ls, { size: 16, a: "end" }); if (ap === 0.5) s += window.D.ticks(x, y0, x + b / 2, y0 - h) + window.D.ticks(x + b, y0, x + b / 2, y0 - h); }
  }
  if (o.lL) s += t(x + b + dx / 2 + 10, y0 + dy / 2 + 6, o.lL, { size: 16, a: "start" });
  return big(svg(x + b + dx + (o.lL ? 70 : 20), y0 + (o.lb ? 30 : 12), s, label, o.maxw));
}
// Square-based pyramid.
function pyramidBody(x, y, w, d, h) {
  const dx = d * 0.6, dy = -d * 0.4, base = y + h - dy;
  const A = [x, base], B = [x + w, base], C = [x + w + dx, base + dy], Dp = [x + dx, base + dy], P = [x + (w + dx) / 2, base - h];
  let s = ln(A[0], A[1], Dp[0], Dp[1], { dash: "5 5", w: 1.4 }) + ln(Dp[0], Dp[1], C[0], C[1], { dash: "5 5", w: 1.4 }) + ln(P[0], P[1], Dp[0], Dp[1], { dash: "5 5", w: 1.4 });
  s += poly([A, B, C], { fill: "none" }) + ln(P[0], P[1], A[0], A[1]) + ln(P[0], P[1], B[0], B[1]) + ln(P[0], P[1], C[0], C[1]);
  return s;
}
const ell = (cx, cy, rx, ry, o = {}) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${o.fill || "none"}" stroke="${INK}" stroke-width="2"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>`;
const cylinderBody = (cx, y, r, h) => path(`M${cx - r},${y + h} A${r},${r * 0.3} 0 0 0 ${cx + r},${y + h}`, {}) + path(`M${cx - r},${y + h} A${r},${r * 0.3} 0 0 1 ${cx + r},${y + h}`, { dash: "5 5", w: 1.4 }) + ln(cx - r, y, cx - r, y + h) + ln(cx + r, y, cx + r, y + h) + ell(cx, y, r, r * 0.3);
const coneBody = (cx, y, r, h) => path(`M${cx - r},${y + h} A${r},${r * 0.3} 0 0 0 ${cx + r},${y + h}`, {}) + path(`M${cx - r},${y + h} A${r},${r * 0.3} 0 0 1 ${cx + r},${y + h}`, { dash: "5 5", w: 1.4 }) + ln(cx - r, y + h, cx, y) + ln(cx + r, y + h, cx, y);
const sphereBody = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="2"/>` + path(`M${cx - r},${cy} A${r},${r * 0.3} 0 0 0 ${cx + r},${cy}`, {}) + path(`M${cx - r},${cy} A${r},${r * 0.3} 0 0 1 ${cx + r},${cy}`, { dash: "5 5", w: 1.4 });

// The solids, each drawn in a 150 by 130 box with its top-left at (x, y).
const SOLID = {
  cube: (x, y) => cuboidBody(x + 25, y + 10, 72, 72, 60, { hidden: true }).s,
  cuboid: (x, y) => cuboidBody(x + 12, y + 20, 100, 60, 50, { hidden: true }).s,
  triPrism: (x, y) => { const pts = [[x + 15, y + 115], [x + 85, y + 115], [x + 50, y + 55]]; return prismBody(pts, 50, -40); },
  pyramid: (x, y) => pyramidBody(x + 20, y + 5, 80, 60, 95),
  cylinder: (x, y) => cylinderBody(x + 75, y + 22, 45, 88),
  cone: (x, y) => coneBody(x + 75, y + 8, 50, 100),
  sphere: (x, y) => sphereBody(x + 75, y + 65, 55),
  hexPrism: (x, y) => { const pts = [0, 60, 120, 180, 240, 300].map(a => [x + 45 + 32 * Math.cos(a * Math.PI / 180), y + 82 - 32 * Math.sin(a * Math.PI / 180)]); return prismBody(pts, 50, -38); },
  pentPrism: (x, y) => { const pts = [90, 162, 234, 306, 18].map(a => [x + 48 + 36 * Math.cos(a * Math.PI / 180), y + 80 - 36 * Math.sin(a * Math.PI / 180)]); return prismBody(pts, 52, -36); }
};
// A row of solids with a letter (or name) under each.
function solids(names, labs, label) {
  let s = ""; names.forEach((n, i) => { s += SOLID[n](i * 160, 0) + t(i * 160 + 75, 148, labs[i], { size: 16, b: true }); });
  const W = names.length * 160;
  return big(svg(W, 160, s, label, W));
}

// ---------- Nets ----------
// Squares on a grid. cells: [[col,row]], u = side in px, labs: optional letters per cell.
function netBody(cells, u, x0, y0, labs, fill) {
  return cells.map((c, i) => `<rect x="${x0 + c[0] * u}" y="${y0 + c[1] * u}" width="${u}" height="${u}" fill="${fill || "#fff"}" stroke="${INK}" stroke-width="2"/>` + (labs ? t(x0 + c[0] * u + u / 2, y0 + c[1] * u + u / 2, labs[i], { size: 16, b: true }) : "")).join("");
}
function cubeNets(list, label, u = 26) {
  let s = "", x = 10;
  list.forEach(n => { const cols = Math.max(...n.cells.map(c => c[0])) + 1; const rows = Math.max(...n.cells.map(c => c[1])) + 1; s += netBody(n.cells, u, x, 10) + t(x + cols * u / 2, 10 + rows * u + 18, n.lab, { size: 16, b: true }); x += cols * u + 40; });
  const R = Math.max(...list.map(n => Math.max(...n.cells.map(c => c[1])) + 1)); return big(svg(x - 20, R * u + 40, s, label, x - 20));
}
const NETA = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]];
const netCross = big(svg(200, 160, netBody(NETA, 46, 8, 10), "A net of a cube: four squares in a row with one square above and one below the second square.", 200));
// Rectangles net of a cuboid l × w × h (px) laid out as a cross.
function cuboidNet(l, w, h, labs, label) {
  const x0 = 10 + h, y0 = 10 + h;
  const R = (x, y, a, b) => `<rect x="${x}" y="${y}" width="${a}" height="${b}" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  let s = R(x0, 10, l, h) + R(10, y0, h, w) + R(x0, y0, l, w) + R(x0 + l, y0, h, w) + R(x0 + l + h, y0, l, w) + R(x0, y0 + w, l, h);
  (labs || []).forEach(L => { s += t(L[0], L[1], L[2], { size: 15, a: L[3] || "middle" }); });
  const W = x0 + 2 * l + h + 20, H = y0 + w + h + 20;
  return big(svg(W, H, s, label, W));
}
// Other nets.
const netTriPrism = (x, y, u = 0.8) => { const a = 60 * u, L = 90 * u, ht = a * 0.866; let s = ""; [0, 1, 2].forEach(i => { s += `<rect x="${x + i * a}" y="${y + ht}" width="${a}" height="${L}" fill="#fff" stroke="${INK}" stroke-width="2"/>`; }); s += poly([[x + a, y + ht], [x + 2 * a, y + ht], [x + 1.5 * a, y]], { fill: "#fff" }) + poly([[x + a, y + ht + L], [x + 2 * a, y + ht + L], [x + 1.5 * a, y + 2 * ht + L]], { fill: "#fff" }); return s; };
const netPyramid = (x, y, a = 50) => { const cx = x + 1.5 * a, cy = y + 1.5 * a, h = a * 0.9; let s = `<rect x="${cx - a / 2}" y="${cy - a / 2}" width="${a}" height="${a}" fill="#fff" stroke="${INK}" stroke-width="2"/>`; s += poly([[cx - a / 2, cy - a / 2], [cx + a / 2, cy - a / 2], [cx, cy - a / 2 - h]], { fill: "#fff" }) + poly([[cx - a / 2, cy + a / 2], [cx + a / 2, cy + a / 2], [cx, cy + a / 2 + h]], { fill: "#fff" }) + poly([[cx - a / 2, cy - a / 2], [cx - a / 2, cy + a / 2], [cx - a / 2 - h, cy]], { fill: "#fff" }) + poly([[cx + a / 2, cy - a / 2], [cx + a / 2, cy + a / 2], [cx + a / 2 + h, cy]], { fill: "#fff" }); return s; };
const netCylinder = (x, y) => `<rect x="${x}" y="${y + 32}" width="120" height="60" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="${x + 60}" cy="${y + 16}" r="16" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="${x + 60}" cy="${y + 108}" r="16" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
const netCone = (x, y) => { const cx = x + 60, cy = y + 10, R = 80; const p1 = [cx + R * Math.cos(1.1), cy + R * Math.sin(1.1)], p2 = [cx + R * Math.cos(2.04), cy + R * Math.sin(2.04)]; return path(`M${cx},${cy} L${r2(p1[0])},${r2(p1[1])} A${R},${R} 0 0 1 ${r2(p2[0])},${r2(p2[1])} Z`, { fill: "#fff" }) + `<circle cx="${cx}" cy="${cy + R + 20}" r="20" fill="#fff" stroke="${INK}" stroke-width="2"/>`; };
const netsRow = big(svg(660, 190, netTriPrism(10, 8) + t(82, 182, "A", { size: 16, b: true }) + netPyramid(170, 8, 40) + t(230, 182, "B", { size: 16, b: true }) + netCylinder(330, 20) + t(390, 182, "C", { size: 16, b: true }) + netCone(500, 20) + t(560, 182, "D", { size: 16, b: true }), "Four nets. A: three rectangles in a row with a triangle above and below the middle one. B: a square with a triangle on each side. C: a rectangle with a circle above and below. D: a sector of a circle with a small circle below it.", 660));
const pentPyrNet = (() => { const cx = 150, cy = 140, r = 42; const P = [90, 162, 234, 306, 18].map(a => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)]); let s = poly(P, { fill: "#fff" }); P.forEach((p, i) => { const q = P[(i + 1) % 5], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, k = 2.3; s += poly([p, q, [cx + (mx - cx) * k, cy + (my - cy) * k]], { fill: "#fff" }); }); return big(svg(300, 280, s, "A net of a pentagon-based pyramid: a regular pentagon with a triangle on each of its five sides.", 300)); })();
const hexPrismNet = (() => { const a = 34, L = 70, x0 = 20, y0 = 40; let s = ""; for (let i = 0; i < 6; i++) s += `<rect x="${x0 + i * a}" y="${y0}" width="${a}" height="${L}" fill="#fff" stroke="${INK}" stroke-width="2"/>`; const hex = (cx, cy, up) => poly([0, 60, 120, 180, 240, 300].map(d => [cx + a * Math.cos(d * Math.PI / 180), cy + a * Math.sin(d * Math.PI / 180)]), { fill: "#fff" }); s += hex(x0 + 1.5 * a, y0 - a * 0.866, true) + hex(x0 + 1.5 * a, y0 + L + a * 0.866, false); return big(svg(x0 + 6 * a + 20, y0 + L + 2 * a * 0.866 + 10, s, "A net of a hexagonal prism: six rectangles in a row with a hexagon above and below one of them.", x0 + 6 * a + 20)); })();
window.Y8S = { cuboid, triPrism, prismBody, cuboidBody, cuboidNet, netBody, cubeNets, solids, big, SOLID, netTriPrism, netPyramid, netCylinder, netCone };

NOTES.M767 = {
  notes: [
    { h: "Naming 3D shapes" },
    { svg: solids(["cube", "cuboid", "triPrism", "pyramid"], ["Cube", "Cuboid", "Triangular prism", "Square-based pyramid"], "A cube, a cuboid, a triangular prism and a square-based pyramid."), cap: "Dashed lines show edges hidden at the back." },
    { svg: solids(["cylinder", "cone", "sphere"], ["Cylinder", "Cone", "Sphere"], "A cylinder, a cone and a sphere."), cap: "These shapes have curved surfaces." },
    { h: "Prisms" },
    { p: "A **prism** has the same shape (cross-section) all the way through. It is named after its cross-section: a triangular prism has a triangle all the way through. Pyramids, cones and spheres are not prisms." },
    { svg: solids(["triPrism", "pentPrism", "hexPrism"], ["Triangular prism", "Pentagonal prism", "Hexagonal prism"], "A triangular prism, a pentagonal prism and a hexagonal prism."), cap: "Each prism has two identical end faces joined by rectangles." },
    { h: "Faces, edges and vertices" },
    { list: ["A **face** is a flat surface.", "An **edge** is where two faces meet.", "A **vertex** is a corner. The plural is **vertices**."] },
    { ex: { q: "How many faces, edges and vertices does a cuboid have?", w: ["Faces: **6**", "Edges: 4 on top, 4 on the bottom, 4 going down: **12**", "Vertices: 4 on top, 4 on the bottom: **8**"] } },
    { h: "Counting" },
    { table: { head: ["Shape", "Faces", "Edges", "Vertices"], rows: [["Triangular prism", "5", "9", "6"], ["Square-based pyramid", "5", "8", "5"]] } },
    { h: "Prisms and pyramids with more sides" },
    { p: "For a prism whose end has n sides: **n + 2** faces, **3n** edges and **2n** vertices. For a pyramid whose base has n sides: **n + 1** faces, **2n** edges and **n + 1** vertices." },
    { ex: { q: "Name this prism and find how many edges and vertices it has.", w: ["The end is a pentagon, so it is a **pentagonal prism**", "Edges: 5 + 5 + 5 = **15**", "Vertices: 5 + 5 = **10**"] } },
    { ex: { q: "How many faces, edges and vertices does a hexagonal-based pyramid have?", w: ["Faces: 6 triangles + 1 base = **7**", "Edges: 6 round the base + 6 up to the top = **12**", "Vertices: 6 + 1 = **7**"] } },
    { tip: "Count edges in groups (top, bottom, sides) so you don't miss any or count any twice." }
  ],
  sheet: {
    title: "Properties of 3D Shapes",
    intro: "Faces are flat surfaces, edges are where faces meet, vertices are corners.",
    toolkit: ["Prism with an n-sided end: n + 2 faces, 3n edges, 2n vertices", "Pyramid with an n-sided base: n + 1 faces, 2n edges, n + 1 vertices"],
    sections: [
      { name: "Section A – Fluency", note: "Name each 3D shape.", svg: solids(["cylinder", "pyramid", "triPrism", "cone", "cuboid", "sphere"], ["A", "B", "C", "D", "E", "F"], "Six 3D shapes labelled A to F: a cylinder, a square-based pyramid, a triangular prism, a cone, a cuboid and a sphere."), cols: true, qs: [
        { q: "A", a: "Cylinder" },
        { q: "B", a: "Square-based pyramid" },
        { q: "C", a: "Triangular prism" },
        { q: "D", a: "Cone" },
        { q: "E", a: "Cuboid" },
        { q: "F", a: "Sphere" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Shape", "Faces", "Edges", "Vertices"], rows: [
        { cells: ["Cube", null, null, null], ans: [null, "6", "12", "8"] },
        { cells: ["Triangular prism", null, null, null], ans: [null, "5", "9", "6"] },
        { cells: ["Square-based pyramid", null, null, null], ans: [null, "5", "8", "5"] },
        { cells: ["Pentagonal prism", null, null, null], ans: [null, "7", "15", "10"] },
        { cells: ["Triangle-based pyramid", null, null, null], ans: [null, "4", "6", "4"] }
      ] } },
      { name: "Section C – Prisms and curved shapes", qs: [
        { q: "Which of these are prisms? ~cuboid~, ~cone~, ~triangular prism~, ~square-based pyramid~, ~hexagonal prism~", a: "Cuboid, triangular prism and hexagonal prism", w: ["They have the same cross-section all the way through"] },
        { q: "Name a 3D shape with one flat face and one curved surface.", a: "Cone" },
        { q: "Name a 3D shape with two flat faces and one curved surface.", a: "Cylinder" },
        { q: "How many flat faces, edges and vertices does a sphere have?", a: "0 flat faces, 0 edges, 0 vertices (one curved surface)" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "How many faces, edges and vertices does an octagonal prism have?", a: "10 faces, 24 edges, 16 vertices", w: ["n = 8: 8 + 2, 3 × 8, 2 × 8"] },
        { q: "How many faces, edges and vertices does a hexagonal-based pyramid have?", a: "7 faces, 12 edges, 7 vertices", w: ["n = 6: 6 + 1, 2 × 6, 6 + 1"] },
        { q: "A prism has 18 edges. What is the name of the prism?", a: "Hexagonal prism", w: ["3n = 18, so n = 6"] },
        { q: "A pyramid has 9 faces. How many edges does it have?", a: "16 edges", w: ["n + 1 = 9, so the base has 8 sides", "2 × 8 = 16"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "How many faces, edges and vertices does a cuboid have?", lines: ["4 faces, 8 edges, 8 vertices"], a: "6 faces, 12 edges, 8 vertices", w: ["The top and bottom faces were missed", "The 4 edges going down were missed"] },
        { q: "Is a square-based pyramid a prism?", lines: ["Yes, because it has a square face"], a: "No", w: ["The cross-section gets smaller towards the top", "A prism has the same cross-section all the way through"] }
      ] }
    ],
    ext: { qs: [
      { q: "For any prism or pyramid, faces + vertices − edges = 2. Check this for a cube, a triangular prism and a pentagonal-based pyramid.", a: "6 + 8 − 12 = 2, 5 + 6 − 9 = 2, 6 + 6 − 10 = 2", w: ["Pentagonal-based pyramid: 6 faces, 10 edges, 6 vertices"] },
      { q: "A prism has 30 vertices. How many faces and edges does it have?", a: "17 faces, 45 edges", w: ["2n = 30, so n = 15", "Faces: 15 + 2, edges: 3 × 15"] },
      { q: "A square-based pyramid is glued on top of a cube so the square faces match. How many faces, edges and vertices does the new shape have?", svg: big(svg(200, 220, cuboidBody(40, 94, 90, 90, 70, { hidden: true }).s + ln(106, 20, 82, 94, { dash: "5 5", w: 1.4 }) + ln(106, 20, 40, 125.5) + ln(106, 20, 130, 125.5) + ln(106, 20, 172, 94), "A square-based pyramid sitting on top of a cube.", 200)), a: "9 faces, 16 edges, 9 vertices", w: ["The two glued squares are no longer on the outside", "Faces: 4 triangles + 5 squares = 9", "Edges: 12 from the cube + 4 sloping = 16", "Vertices: 8 + 1 = 9"] },
      { q: "A prism has an end with n sides. Explain why it has 3n edges.", a: "n edges round each end and n edges joining the ends", w: ["n + n + n = 3n"] }
    ] }
  }
};

NOTES.M518 = {
  notes: [
    { h: "What is a net?" },
    { p: "A **net** is a flat shape that folds up to make a 3D shape. Each face of the 3D shape appears once in the net." },
    { h: "Nets of a cube" },
    { svg: netCross, cap: "Six squares. There are 11 different nets of a cube." },
    { p: "To check a net, imagine folding it. No two squares can end up on the same face." },
    { svg: cubeNets([{ cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], lab: "Not a net" }, { cells: [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], lab: "A net" }], "Two arrangements of six squares. A 2 by 3 block is not a net of a cube. Two rows of three, stepped across, is a net."), cap: "A 2 by 3 block folds with two squares on top of each other, so it is not a net." },
    { h: "Nets of a cuboid" },
    { svg: cuboidNet(120, 60, 40, [[100, 80, "4 cm"], [36, 92, "3 cm", "end"], [210, 160, "2 cm"]], "A net of a cuboid 4 cm by 3 cm by 2 cm: six rectangles in a cross shape."), cap: "A cuboid 4 cm by 3 cm by 2 cm. Opposite faces are the same size, so the net has three pairs of rectangles." },
    { h: "Naming the shape from its net" },
    { svg: netsRow, cap: "A: triangular prism. B: square-based pyramid. C: cylinder. D: cone." },
    { h: "Sketching a net of a pyramid" },
    { p: "Draw the base, then a triangle on each side of it." },
    { svg: pentPyrNet, cap: "The net of a pentagon-based pyramid." },
    { h: "Sketching a net of a prism" },
    { p: "Draw one rectangle for each side of the end, all in a row. Then add the two ends." },
    { svg: hexPrismNet, cap: "The net of a hexagonal prism: 6 rectangles and 2 hexagons." },
    { h: "Drawing accurate nets" },
    { steps: ["Sketch the net first and label every length.", "Use a ruler and a sharp pencil. Measure every length exactly.", "Use a protractor or set square to make right angles.", "For triangle faces, use compasses to find the third corner."] },
    { ex: { q: "Draw an accurate net of a triangular prism with equilateral triangle ends of side 4 cm and length 6 cm.", w: ["Draw three rectangles 4 cm by 6 cm in a row", "On one rectangle, set the compasses to 4 cm and draw arcs from each end of a 4 cm edge", "Join to where the arcs cross. Do this at both ends"] } },
    { tip: "When you have drawn a net, check that every edge will meet an edge of the same length when it is folded." }
  ],
  sheet: {
    title: "Nets of 3D Shapes",
    intro: "A net folds up to make a 3D shape.",
    toolkit: ["Cube: 6 squares     Cuboid: 3 pairs of rectangles", "Prism: rectangles + 2 ends     Pyramid: base + triangles"],
    sections: [
      { name: "Section A – Fluency", note: "Which of these are nets of a cube? Write yes or no for each.", svg: cubeNets([{ cells: NETA, lab: "A" }, { cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], lab: "B" }, { cells: [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], lab: "C" }, { cells: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]], lab: "D" }, { cells: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], lab: "E" }], "Five arrangements of six squares labelled A to E."), cols: true, qs: [
        { q: "A", a: "Yes" },
        { q: "B", a: "No" },
        { q: "C", a: "Yes" },
        { q: "D", a: "No" },
        { q: "E", a: "Yes" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["The net is made of", "3D shape"], rows: [
        { cells: ["6 squares", null], ans: [null, "Cube"] },
        { cells: ["2 circles and a rectangle", null], ans: [null, "Cylinder"] },
        { cells: ["1 square and 4 triangles", null], ans: [null, "Square-based pyramid"] },
        { cells: ["2 triangles and 3 rectangles", null], ans: [null, "Triangular prism"] },
        { cells: ["1 circle and part of a bigger circle", null], ans: [null, "Cone"] },
        { cells: ["2 hexagons and 6 rectangles", null], ans: [null, "Hexagonal prism"] }
      ] } },
      { name: "Section C – Name the shape", note: "Name the 3D shape each net makes.", svg: netsRow, cols: true, qs: [
        { q: "A", a: "Triangular prism" },
        { q: "B", a: "Square-based pyramid" },
        { q: "C", a: "Cylinder" },
        { q: "D", a: "Cone" }
      ] },
      { name: "Section D – Sketching and drawing nets", qs: [
        { q: "Sketch a net of a pentagon-based pyramid.", a: "A pentagon with a triangle on each of its 5 sides" },
        { q: "Sketch a net of a hexagonal prism.", a: "6 rectangles in a row, with a hexagon attached above and below" },
        { q: "Draw an accurate net of a cuboid 5 cm by 3 cm by 2 cm.", a: "Six rectangles: two 5 cm by 3 cm, two 5 cm by 2 cm, two 3 cm by 2 cm, joined so the edges match" },
        { q: "Draw an accurate net of a triangular prism. The ends are equilateral triangles with sides of 4 cm. The prism is 6 cm long.", a: "Three 4 cm by 6 cm rectangles in a row, with an equilateral triangle of side 4 cm on each end of the middle one" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake.", qs: [
        { q: "Sam is drawing the net of a cuboid 4 cm by 3 cm by 2 cm.", lines: ["I need three rectangles:", "4 by 3, 4 by 2 and 3 by 2"], a: "He needs six rectangles", w: ["A cuboid has 6 faces in 3 pairs", "He needs two of each rectangle"] },
        { q: "Mia says this is a net of a cylinder.", svg: big(svg(170, 130, `<rect x="10" y="40" width="120" height="70" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="70" cy="22" r="18" fill="#fff" stroke="${INK}" stroke-width="2"/>`, "A rectangle with one circle attached above it.", 170)), lines: ["It folds into a cylinder."], a: "It needs a second circle", w: ["A cylinder has two circle ends", "With one circle it would be open at one end"] }
      ] }
    ],
    ext: { qs: [
      { q: "This net is folded to make a cube. Which face is opposite face A? Which face is opposite face C?", svg: big(svg(200, 160, netBody(NETA, 46, 8, 10, ["A", "B", "C", "D", "E", "F"]), "A cube net with faces labelled. A is above C. B, C, D and E are in a row. F is below C.", 200)), a: "F is opposite A. E is opposite C", w: ["A and F are either side of C in the column", "In the row B, C, D, E: faces with one square between them are opposite"] },
      { q: "A net of a cube is made from 6 squares with sides of 3 cm. Find the total area of the net.", a: "54 cm²", w: ["One square: 9 cm²", "6 × 9 = 54"] },
      { q: "The net of a cylinder has circles with radius 3 cm. How long must the rectangle be to wrap exactly round the circles? Give your answer to 1 decimal place.", a: "18.8 cm", w: ["It must be the circumference: 2 × π × 3 = 18.84..."] },
      { q: "There are 11 different nets of a cube. Sketch two nets of a cube that are not shown on this sheet.", a: "Any two of the other nets, e.g. a row of 4 with one square above the first and one below the last" }
    ] }
  }
};
const fev = (f, e, v) => [["Faces", f], ["Edges", e], ["Vertices", v]];
NOTES.M767.t = [
  ["How many faces, edges and vertices does a triangular prism have?", fev(5, 9, 6), "Count in groups: the two ends, then the sides.", ["Faces: 2 triangles + 3 rectangles = 5", "Edges: 3 + 3 + 3 = 9", "Vertices: 3 + 3 = 6"]],
  ["A prism has a hexagon at each end. Name the prism and find how many edges and vertices it has.", [["Name", "hexagonal prism|hexagonal"], ["Edges", 18], ["Vertices", 12]], "Count the edges on each end and the edges joining them.", ["The end is a hexagon, so it is a hexagonal prism", "Edges: 6 + 6 + 6 = 18", "Vertices: 6 + 6 = 12"]],
  ["How many faces, edges and vertices does a pentagon-based pyramid have?", fev(6, 10, 6), "5 triangles and the base.", ["Faces: 5 triangles + 1 base = 6", "Edges: 5 round the base + 5 up to the top = 10", "Vertices: 5 + 1 = 6"]]
];
NOTES.M767.g = [["A cube has [?6] faces, [?12] edges and [?8] vertices.", "A [?prism] has the same cross-section all the way through."], null, "Count the edges in groups: top, bottom, sides."];
NOTES.M518.t = [
  ["You draw the net of a triangular prism with equilateral triangle ends of side 5 cm and length 9 cm. How many rectangles and triangles does it have, and how long is each rectangle?", [["Rectangles", 3], ["Triangles", 2], ["Length of each rectangle", 9, { u: "cm" }]], "A triangular prism has 5 faces.", ["3 rectangles, 5 cm by 9 cm", "2 equilateral triangles of side 5 cm"]]
];
NOTES.M518.g = [["To draw an equilateral triangle on a net, set your [?compasses] to the side length and draw two arcs.", "When the net is folded, each edge must meet an edge of the same [?length]."], ["compasses", "ruler", "length"]];
})();
