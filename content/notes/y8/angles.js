// Year 8 Summer: Finding unknown angles. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, path, rightAngle } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');
const r2 = v => Math.round(v * 100) / 100;
const unit = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); return [dx / L, dy / L]; };

// Mark the angle at V between the directions to A and B. reflex: mark the big angle. lab "R" draws a right-angle box.
function mark(V, A, B, lab, o = {}) {
  const u = unit(V, A), w = unit(V, B);
  if (lab === "R") return rightAngle(V[0], V[1], u, w, 13);
  const cr = u[0] * w[1] - u[1] * w[0], dt = u[0] * w[0] + u[1] * w[1], ang = Math.atan2(cr, dt), deg = Math.abs(ang) * 180 / Math.PI;
  const r = o.r || (deg < 45 ? 30 : 22);
  let bx = u[0] + w[0], by = u[1] + w[1]; const bl = Math.hypot(bx, by) || 1; bx /= bl; by /= bl;
  if (o.reflex) { bx = -bx; by = -by; }
  const large = o.reflex ? 1 : 0, sweep = o.reflex ? (ang > 0 ? 0 : 1) : (ang > 0 ? 1 : 0);
  let s = path(`M${r2(V[0] + r * u[0])},${r2(V[1] + r * u[1])} A${r},${r} 0 ${large} ${sweep} ${r2(V[0] + r * w[0])},${r2(V[1] + r * w[1])}`, { w: 1.5 });
  if (lab) {
    // Far enough out to clear the arc, and deep enough into the corner that the label fits between the two arms.
    const L = String(lab), hw = Math.hypot(L.length * 4.6 + 2, 7.5), half = (o.reflex ? 360 - deg : deg) / 2 * Math.PI / 180;
    const d = o.d || Math.max(r + hw + 3, (hw + 2) / Math.sin(Math.min(half, Math.PI / 2)));
    s += t(V[0] + d * bx, V[1] + d * by, lab, { size: 15, b: true });
  }
  return s;
}
// The angle (in degrees) a label stands for: "78°" -> 78, "R" -> 90, anything else -> null (unknown).
const angOf = l => l === "R" ? 90 : (m => m ? +m[1] : null)(/^(\d+(?:\.\d+)?)°$/.exec(String(l == null ? "" : l)));
// Redraw a polygon so its corners really have the given interior angles (listed anticlockwise on the page).
// The first side keeps its direction; side lengths stay close to the template's. Returns null if no good shape is found.
function shapeFor(pts, angs) {
  const n = pts.length, D2R = Math.PI / 180;
  const sideLen = pts.map((p, i) => Math.hypot(pts[(i + 1) % n][0] - p[0], pts[(i + 1) % n][1] - p[1]));
  const h0 = Math.atan2(-(pts[1][1] - pts[0][1]), pts[1][0] - pts[0][0]) / D2R; // maths direction of side 0
  const H = [h0]; for (let i = 1; i < n; i++) H.push(H[i - 1] + 180 - angs[i]);
  const U = H.map(h => [Math.cos(h * D2R), Math.sin(h * D2R)]);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const L0 = sideLen.map(l => l / Math.max(...sideLen));
  let best = null, bestScore = -1;
  for (let it = 0; it < 1500; it++) {
    const L = L0.slice(0, n - 2).map(l => it === 0 ? l : Math.max(0.2, l * (0.5 + rnd())));
    let sx = 0, sy = 0; L.forEach((l, i) => { sx += l * U[i][0]; sy += l * U[i][1]; });
    const a = U[n - 2], b = U[n - 1], det = a[0] * b[1] - a[1] * b[0]; if (Math.abs(det) < 1e-9) continue;
    const c = (-sx * b[1] + sy * b[0]) / det, d = (-a[0] * sy + a[1] * sx) / det; // c*a + d*b = -(sx, sy)
    const all = [...L, c, d]; if (Math.min(...all) <= 0.05) continue;
    // corners in maths coordinates
    const P = [[0, 0]]; for (let i = 0; i < n - 1; i++) P.push([P[i][0] + all[i] * U[i][0], P[i][1] + all[i] * U[i][1]]);
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    // Prefer even sides, close to the template, and a shape that is not too thin.
    const sc = Math.min(...all) / Math.max(...all) - 0.25 * all.reduce((t, l, i) => t + Math.abs(l / Math.max(...all) - L0[i]), 0) / n + 0.3 * Math.min(w, h) / Math.max(w, h);
    if (sc > bestScore) { bestScore = sc; best = P; }
  }
  if (!best) return null;
  // A tall thin shape is turned on its side so it fits the page better.
  const ext = (P, a) => { const c = Math.cos(a), sn = Math.sin(a), X = P.map(p => p[0] * c - p[1] * sn), Y = P.map(p => p[0] * sn + p[1] * c); return [Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y)]; };
  const [w0, h0b] = ext(best, 0);
  if (h0b > 1.25 * w0) { let ba = 0, bh = Infinity; for (let a = 0; a < Math.PI; a += Math.PI / 36) { const [w, h] = ext(best, a); if (h / w < bh) { bh = h / w; ba = a; } } const c = Math.cos(ba), sn = Math.sin(ba); best = best.map(p => [p[0] * c - p[1] * sn, p[0] * sn + p[1] * c]); }
  // Fit into the template's box, top-left corner kept.
  const tx = pts.map(p => p[0]), ty = pts.map(p => p[1]);
  const tw = Math.max(...tx) - Math.min(...tx), th = Math.max(...ty) - Math.min(...ty);
  const bx = best.map(p => p[0]), by = best.map(p => -p[1]);
  const w = Math.max(...bx) - Math.min(...bx), h = Math.max(...by) - Math.min(...by);
  const k = Math.min(tw / w, th / h) * (Math.max(tw / w, th / h) / Math.min(tw / w, th / h) > 1.6 ? 1.15 : 1);
  const ox = Math.min(...tx) + (tw - w * k) / 2, oy = Math.min(...ty);
  return best.map(p => [ox + (p[0] - Math.min(...bx)) * k, oy + (-p[1] - Math.min(...by)) * k]);
}
// Polygon with angle labels at each vertex. labs[i] for vertex i; reflex: list of vertex indexes that are reflex.
// The shape is redrawn to match the labelled angles (o.angs gives them all; o.fixed keeps the template).
function angPoly(pts, labs, label, o = {}) {
  const n = pts.length, S = (n - 2) * 180;
  let angs = o.angs;
  if (!angs && !o.fixed) {
    const k = pts.map((_, i) => angOf(labs[i])), known = k.filter(v => v != null);
    if (known.length && known.length < n) { const each = (S - known.reduce((a, b) => a + b, 0)) / (n - known.length); angs = k.map(v => v == null ? each : v); }
  }
  const tW = o.W || Math.max(...pts.map(p => p[0])) + 30, tH = o.H || Math.max(...pts.map(p => p[1])) + 24;
  const mR = tW - Math.max(...pts.map(p => p[0])), mB = tH - Math.max(...pts.map(p => p[1]));
  if (angs && angs.every(a => a > 3 && a < 357)) { const np = shapeFor(pts, angs); if (np) pts = np; }
  let s = poly(pts, { fill: "#fff" });
  pts.forEach((V, i) => { if (labs[i] == null || labs[i] === "") return; const A = pts[(i + n - 1) % n], B = pts[(i + 1) % n]; s += mark(V, A, B, labs[i], { reflex: (o.reflex || []).includes(i) }); });
  if (o.names) pts.forEach((V, i) => { const A = pts[(i + n - 1) % n], B = pts[(i + 1) % n], u = unit(V, A), w = unit(V, B); let bx = -(u[0] + w[0]), by = -(u[1] + w[1]); const bl = Math.hypot(bx, by) || 1; s += t(V[0] + bx / bl * 17, V[1] + by / bl * 17, o.names[i], { size: 15, b: true }); });
  if (o.extra) s += typeof o.extra === "function" ? o.extra(pts) : o.extra;
  const W = Math.max(...pts.map(p => p[0])) + Math.max(mR, 34), H = Math.max(...pts.map(p => p[1])) + Math.max(mB, 26);
  return big(svg(W, H, s, label, W));
}
// Small arrow marks showing parallel lines.
const arrowMark = (x, y, n = 1, dir = [1, 0]) => { const L = Math.hypot(dir[0], dir[1]), ux = dir[0] / L, uy = dir[1] / L, nx = -uy, ny = ux; let s = ""; for (let k = 0; k < n; k++) { const cx = x + ux * k * 8, cy = y + uy * k * 8; s += path(`M${r2(cx - 6 * ux + 6 * nx)},${r2(cy - 6 * uy + 6 * ny)} L${r2(cx)},${r2(cy)} L${r2(cx - 6 * ux - 6 * nx)},${r2(cy - 6 * uy - 6 * ny)}`, { w: 1.8 }); } return s; };

// ---------- Quadrilaterals ----------
const QUAD = [[40, 170], [300, 170], [260, 30], [90, 60]];
const quad = (labs, label) => angPoly(QUAD, labs, label, { W: 330, H: 196 });
const QUADR = [[50, 170], [300, 170], [240, 40], [50, 40]];
const quadR = (labs, label) => angPoly(QUADR, labs, label, { W: 330, H: 196 });
const DART = [[40, 170], [180, 110], [320, 170], [180, 20]];
const dart = (labs, label) => angPoly(DART, labs, label, { reflex: [1], W: 350, H: 196 });

NOTES.M679 = {
  notes: [
    { h: "Angles in a quadrilateral" },
    { p: "A quadrilateral can be cut into two triangles. The angles in each triangle add up to 180°, so the angles in a quadrilateral add up to **360°**." },
    { key: ["Angles in a quadrilateral add up to 360°"] },
    { svg: quad(["85°", "70°", "x", "110°"], "A quadrilateral with angles 85°, 70°, 110° and x."), cap: "Not drawn accurately." },
    { ex: { q: "Find the size of angle x.", w: ["85 + 70 + 110 = 265", "x = 360 − 265 = **95°**"] } },
    { h: "With a right angle" },
    { p: "A small square in the corner means a right angle: 90°." },
    { svg: quadR(["R", "60°", "x", "115°"], "A quadrilateral with a right angle, and angles 60°, 115° and x."), cap: "Not drawn accurately." },
    { ex: { q: "Find the size of angle x.", w: ["90 + 60 + 115 = 265", "x = 360 − 265 = **95°**"] } },
    { h: "With a reflex angle" },
    { p: "This quadrilateral has a **reflex** angle (more than 180°) pointing inwards. The four angles still add up to 360°." },
    { svg: dart(["30°", "x", "35°", "40°"], "An arrowhead-shaped quadrilateral with angles 30°, 35°, 40° and a reflex angle x."), cap: "Not drawn accurately." },
    { ex: { q: "Find the size of the reflex angle x.", w: ["30 + 35 + 40 = 105", "x = 360 − 105 = **255°**"] } },
    { tip: "Check your answer makes sense: a reflex angle must be bigger than 180°." }
  ],
  sheet: {
    title: "Angles in Quadrilaterals",
    intro: "The four angles add up to 360°.",
    toolkit: ["Angles in a quadrilateral add up to 360°", "Right angle = 90°     Reflex angle: more than 180°"],
    sections: [
      { name: "Section A – Fluency", note: "Three angles of a quadrilateral are given. Find the fourth angle.", cols: true, qs: [
        { q: "90°, 90°, 100°", a: "80°" },
        { q: "120°, 75°, 85°", a: "80°" },
        { q: "60°, 110°, 95°", a: "95°" },
        { q: "135°, 45°, 100°", a: "80°" },
        { q: "72°, 108°, 72°", a: "108°" },
        { q: "90°, 125°, 48°", a: "97°" }
      ] },
      { name: "Section B – Complete the table", note: "Each row shows the four angles of a quadrilateral.", table: { head: ["Angle 1", "Angle 2", "Angle 3", "Angle 4"], rows: [
        { cells: ["100°", "80°", "95°", null], ans: [null, null, null, "85°"] },
        { cells: ["64°", null, "116°", "64°"], ans: [null, "116°", null, null] },
        { cells: [null, "90°", "90°", "37°"], ans: ["143°", null, null, null] },
        { cells: ["210°", "25°", null, "40°"], ans: [null, null, "85°", null] },
        { cells: ["47.5°", "132.5°", "90°", null], ans: [null, null, null, "90°"] }
      ] } },
      { name: "Section C – Diagrams", note: "Find the size of each angle marked x. The diagrams are not drawn accurately.", qs: [
        { q: "Find x.", svg: quad(["78°", "96°", "x", "104°"], "A quadrilateral with angles 78°, 96°, 104° and x."), a: "82°", w: ["360 − 78 − 96 − 104"] },
        { q: "Find x.", svg: quadR(["R", "57°", "x", "128°"], "A quadrilateral with a right angle and angles 57°, 128° and x."), a: "85°", w: ["360 − 90 − 57 − 128"] },
        { q: "Find the reflex angle x.", svg: dart(["25°", "x", "32°", "40°"], "An arrowhead quadrilateral with angles 25°, 32°, 40° and reflex angle x."), a: "263°", w: ["360 − 25 − 32 − 40"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "The angles of a quadrilateral are x, 2x, 3x and 4x. Find x and the size of each angle.", a: "x = 36°: 36°, 72°, 108°, 144°", w: ["10x = 360"] },
        { q: "A quadrilateral has angles x, x, 80° and 120°. Find x.", a: "80°", w: ["2x = 360 − 200 = 160"] },
        { q: "Can a quadrilateral have angles of 95°, 85°, 100° and 90°? Explain.", a: "No", w: ["95 + 85 + 100 + 90 = 370, not 360"] },
        { q: "A quadrilateral has angles (x + 20)°, (x + 40)°, 2x° and 100°. Find the size of each angle.", a: "70°, 90°, 100°, 100°", w: ["4x + 160 = 360", "x = 50"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A quadrilateral has angles 80°, 95°, 105° and x. Find x.", lines: ["x = 360 − 80 − 95", "x = 185°"], a: "80°", w: ["The 105° angle was left out", "360 − 80 − 95 − 105 = 80"] },
        { q: "An arrowhead quadrilateral has angles 30°, 40° and 50° and a reflex angle x. Find x.", lines: ["30 + 40 + 50 = 120", "x = 180 − 120 = 60°"], a: "240°", w: ["Angles in a quadrilateral add to 360°, not 180°", "360 − 120 = 240"] }
      ] }
    ],
    ext: { qs: [
      { q: "The angles of a quadrilateral are in the ratio 2 : 3 : 5 : 8. Find the size of each angle.", a: "40°, 60°, 100°, 160°", w: ["2 + 3 + 5 + 8 = 18 parts", "360 ÷ 18 = 20° per part"] },
      { q: "Use the diagram to explain why the angles in a quadrilateral add up to 360°.", svg: angPoly(QUAD, [], "A quadrilateral split into two triangles by a diagonal.", { W: 330, H: 196, extra: ln(40, 170, 260, 30, { dash: "6 5", w: 1.6 }) }), a: "The diagonal splits it into two triangles, and 180 + 180 = 360", w: ["The angles of the two triangles make up the angles of the quadrilateral"] },
      { q: "A quadrilateral has three angles of 100°. Find the fourth angle.", a: "60°", w: ["360 − 300"] },
      { q: "Can a quadrilateral have four obtuse angles? Explain.", a: "No", w: ["Four angles over 90° would add up to more than 360°"] }
    ] }
  }
};

// ---------- Combining angle facts ----------
// Triangle on a straight line, with the exterior angle at B.
// Fill in the one missing angle of a set that adds up to `sum` (labels like "64°"; letters are unknown).
function solve(vals, sum, dflt) {
  const miss = vals.filter(v => v == null).length;
  if (miss === 0) return vals;
  const rest = (sum - vals.filter(v => v != null).reduce((a, b) => a + b, 0)) / miss;
  return rest > 5 ? vals.map(v => v == null ? rest : v) : dflt;
}
const D2R = Math.PI / 180;
// Triangle with base A-B on the line y = Y, angle a at A and b at B, apex above. Fits the base inside [x0, x1] and the apex below yTop.
function triFit(a, b, Y, x0, x1, yTop) {
  const ta = Math.tan(a * D2R), tb = Math.tan(b * D2R);
  const hPerBase = 1 / (1 / ta + 1 / tb), base = Math.min(x1 - x0, (Y - yTop) / hPerBase);
  const h = base * hPerBase, cx = h / ta; // apex x measured from A
  const span = Math.max(base, cx) - Math.min(0, cx), Ax = x0 + (x1 - x0 - span) / 2 - Math.min(0, cx);
  return { A: [Ax, Y], B: [Ax + base, Y], C: [Ax + cx, Y - h] };
}
// Triangle on a straight line, with the exterior angle at B.
const triLine = (lA, lB, lC, label) => {
  const e = angOf(lB); let [a, bi, c] = solve([angOf(lA), e == null ? null : 180 - e, angOf(lC)], 180, [64, 59, 57]);
  const { A, B, C } = triFit(a, bi, 170, 80, 290, 30);
  let s = ln(20, 170, 380, 170) + poly([A, B, C], { fill: "none" }) + mark(A, B, C, lA) + mark(B, [380, 170], C, lB) + mark(C, A, B, lC);
  return big(svg(400, 195, s, label, 400));
};
// Angles around the top vertex C of a triangle: lC1 between CA and the line going up, lC2 between that line and CB.
const triPoint = (lA, lB, lC1, lC2, label) => {
  let c1 = angOf(lC1), c2 = angOf(lC2), ci = c1 != null && c2 != null ? 360 - c1 - c2 : null;
  let [a, b, c] = solve([angOf(lA), angOf(lB), ci], 180, [55, 55, 70]);
  if (c1 == null || c2 == null) { c1 = (360 - c) / 2; c2 = c1; }
  const { A, B, C } = triFit(a, b, 200, 50, 310, 80);
  const dCA = Math.atan2(A[1] - C[1], A[0] - C[0]), dir = dCA + c1 * D2R; // screen angles: turn from CA away from the triangle
  const P = [C[0] + 75 * Math.cos(dir), C[1] + 75 * Math.sin(dir)];
  let s = poly([A, B, C], { fill: "none" }) + ln(C[0], C[1], P[0], P[1]) + mark(A, B, C, lA) + mark(B, A, C, lB) + mark(C, A, P, lC1) + mark(C, P, B, lC2);
  const top = Math.min(P[1], C[1]) - 12, sh = top < 0 ? -top : 0;
  return big(svg(360, 225 + sh, sh ? `<g transform="translate(0 ${sh})">${s}</g>` : s, label, 360));
};
// Two lines cross above a triangle: the angle above the crossing is vertically opposite the top angle of the triangle.
const triVert = (lTop, lA, lB, label) => {
  const [c, a, b] = solve([angOf(lTop), angOf(lA), angOf(lB)], 180, [50, 65, 65]);
  const { A, B, C: V } = triFit(a, b, 210, 60, 320, 80);
  const ex = [V[0] + (V[0] - A[0]) * 0.45, V[1] + (V[1] - A[1]) * 0.45], ey = [V[0] + (V[0] - B[0]) * 0.45, V[1] + (V[1] - B[1]) * 0.45];
  const s = ln(A[0], A[1], ex[0], ex[1]) + ln(B[0], B[1], ey[0], ey[1]) + ln(A[0], A[1], B[0], B[1]) + mark(V, ex, ey, lTop) + mark(A, B, V, lA) + mark(B, A, V, lB);
  const top = Math.min(ex[1], ey[1]) - 10, sh = top < 0 ? -top : 0;
  return big(svg(380, 235 + sh, sh ? `<g transform="translate(0 ${sh})">${s}</g>` : s, label, 380));
};
// Quadrilateral on a straight line, exterior angle at B.
const quadLine = (lA, lBext, lC, lD, label) => {
  const e = angOf(lBext), angs = solve([angOf(lA), e == null ? null : 180 - e, angOf(lC), angOf(lD)], 360, [90, 72, 100, 98]);
  const [A, B, C, D] = shapeFor([[60, 180], [250, 180], [220, 50], [90, 70]], angs);
  const s = ln(20, B[1], 360, B[1]) + poly([A, B, C, D], { fill: "none" }) + mark(A, B, D, lA) + mark(B, [360, B[1]], C, lBext) + mark(C, B, D, lC) + mark(D, C, A, lD);
  return big(svg(380, B[1] + 25, s, label, 380));
};
// Triangle ABE and quadrilateral BCDE, with A, B and C on a straight line.
const triQuad = (lA, lE1, lC, lD, lE2, label) => {
  let a = angOf(lA) || 50, e1 = angOf(lE1) || 60, b1 = 180 - a - e1, b2 = 180 - b1;
  let [c, d] = [angOf(lC) || 85, angOf(lD) || 95];
  const { A, B, C: E } = triFit(a, b1, 190, 30, 175, 50);
  // Sides B->C (along the line), C->D, D->E with the right turns; pick |BC| so the sides come out even.
  const H = [0, 180 - c, 360 - c - d].map(h => [Math.cos(h * D2R), -Math.sin(h * D2R)]), R = [E[0] - B[0], E[1] - B[1]];
  let best = null;
  for (let p = 60; p <= 220; p += 2) {
    const rx = R[0] - p * H[0][0], ry = R[1] - p * H[0][1], det = H[1][0] * H[2][1] - H[1][1] * H[2][0]; if (Math.abs(det) < 1e-9) continue;
    const q = (rx * H[2][1] - ry * H[2][0]) / det, r = (H[1][0] * ry - H[1][1] * rx) / det;
    if (q < 30 || r < 30) continue;
    const sc = Math.min(p, q, r) / Math.max(p, q, r); if (!best || sc > best.sc) best = { sc, p, q };
  }
  const p = best ? best.p : 150, q = best ? best.q : 120;
  const C = [B[0] + p, B[1]], D = [C[0] + q * H[1][0], C[1] + q * H[1][1]];
  const k = Math.min(1, 340 / C[0]), Z = P => [P[0] * k + (1 - k) * 20, 190 - (190 - P[1]) * k];
  const [A2, B2, C2, D2, E2] = [A, B, C, D, E].map(Z);
  let s = ln(A2[0], A2[1], C2[0], C2[1]) + poly([A2, B2, E2], { fill: "none" }) + poly([B2, C2, D2, E2], { fill: "none" }) + mark(A2, B2, E2, lA) + mark(E2, A2, B2, lE1) + mark(C2, D2, B2, lC) + mark(D2, E2, C2, lD) + mark(E2, B2, D2, lE2);
  s += [["A", A2, 0, 18], ["B", B2, 0, 18], ["C", C2, 0, 18], ["D", D2, 12, -8], ["E", E2, -6, -14]].map(n => t(n[1][0] + n[2], n[1][1] + n[3], n[0], { size: 15, b: true })).join("");
  const top = Math.min(D2[1], E2[1]) - 26, sh = top < 0 ? -top : 0;
  return big(svg(380, 220 + sh, sh ? `<g transform="translate(0 ${sh})">${s}</g>` : s, label, 380));
};

NOTES.M319 = {
  notes: [
    { h: "Angle facts" },
    { list: ["Angles on a **straight line** add up to 180°.", "Angles **around a point** add up to 360°.", "**Vertically opposite** angles are equal.", "Angles in a **triangle** add up to 180°.", "Angles in a **quadrilateral** add up to 360°."] },
    { p: "Often you need to use two facts, one after the other. Work out any angle you can, then see what it lets you find next." },
    { h: "Straight line and triangle" },
    { svg: triLine("70°", "130°", "x", "A triangle on a straight line. The angle at the left corner is 70°. The angle outside the triangle on the line at the right corner is 130°. The top angle is x."), cap: "Not drawn accurately." },
    { ex: { q: "Find x.", w: ["Inside angle at the right corner: 180 − 130 = 50° (angles on a straight line)", "x = 180 − 70 − 50 = **60°** (angles in a triangle)"] } },
    { h: "Around a point and triangle" },
    { svg: triPoint("55°", "x", "150°", "140°", "A triangle with a line going up from its top corner. The angles at the top corner, outside the triangle, are 150° and 140°. The bottom left angle is 55°. The bottom right angle is x."), cap: "Not drawn accurately." },
    { ex: { q: "Find x.", w: ["Top angle of the triangle: 360 − 150 − 140 = 70° (angles around a point)", "x = 180 − 55 − 70 = **55°** (angles in a triangle)"] } },
    { h: "Vertically opposite and triangle" },
    { svg: triVert("48°", "75°", "x", "Two lines cross above a triangle. The angle between them above the crossing point is 48°. The bottom left angle of the triangle is 75°. The bottom right angle is x."), cap: "Not drawn accurately." },
    { ex: { q: "Find x.", w: ["Top angle of the triangle: 48° (vertically opposite)", "x = 180 − 75 − 48 = **57°** (angles in a triangle)"] } },
    { h: "Straight line and quadrilateral" },
    { svg: quadLine("100°", "115°", "x", "95°", "A quadrilateral on a straight line. Angles 100° and 95° inside, an angle of 115° outside on the line, and the angle x."), cap: "Not drawn accurately." },
    { ex: { q: "Find x.", w: ["Inside angle: 180 − 115 = 65° (angles on a straight line)", "x = 360 − 100 − 95 − 65 = **100°** (angles in a quadrilateral)"] } },
    { h: "Triangle and quadrilateral" },
    { svg: triQuad("50°", "60°", "85°", "95°", "x", "Triangle ABE and quadrilateral BCDE. A, B and C are on a straight line. Angle A is 50°, angle AEB is 60°, angle C is 85°, angle D is 95°. Angle BED is x."), cap: "A, B and C are on a straight line. Not drawn accurately." },
    { ex: { q: "Find x.", w: ["Angle ABE = 180 − 50 − 60 = 70° (angles in a triangle)", "Angle EBC = 180 − 70 = 110° (angles on a straight line)", "x = 360 − 110 − 85 − 95 = **70°** (angles in a quadrilateral)"] } },
    { tip: "Write the reason next to each step. It helps you see which fact to use next." }
  ],
  sheet: {
    title: "Combining Angle Facts",
    intro: "Find the angles you can, then use them to find x. Give a reason for each step.",
    toolkit: ["Straight line: 180°     Around a point: 360°     Vertically opposite: equal", "Triangle: 180°     Quadrilateral: 360°"],
    sections: [
      { name: "Section A – Fluency", note: "Find each angle.", cols: true, qs: [
        { q: "Two angles on a straight line. One is 132°.", a: "48°" },
        { q: "Three angles around a point: 120°, 95° and x.", a: "145°" },
        { q: "Vertically opposite to 74°.", a: "74°" },
        { q: "A triangle with angles 64°, 38° and x.", a: "78°" },
        { q: "Two angles in a triangle are 90° and 27°.", a: "63°" },
        { q: "A quadrilateral with angles 90°, 90° and 115°.", a: "65°" }
      ] },
      { name: "Section B – Complete the table", note: "A triangle sits on a straight line, like the first diagram in Section C.", table: { head: ["Angle outside, on the line", "Inside angle next to it", "Another angle of the triangle", "Third angle of the triangle"], rows: [
        { cells: ["140°", null, "65°", null], ans: [null, "40°", null, "75°"] },
        { cells: ["105°", null, "30°", null], ans: [null, "75°", null, "75°"] },
        { cells: ["122°", null, "90°", null], ans: [null, "58°", null, "32°"] },
        { cells: [null, "45°", "100°", null], ans: ["135°", null, null, "35°"] }
      ] } },
      { name: "Section C – Diagrams", note: "Find x. Give a reason for each step. The diagrams are not drawn accurately.", qs: [
        { q: "Find x.", svg: triLine("64°", "121°", "x", "A triangle on a straight line. Left angle 64°, outside angle on the line at the right corner 121°, top angle x."), a: "57°", w: ["180 − 121 = 59° (angles on a straight line)", "180 − 64 − 59 = 57° (angles in a triangle)"] },
        { q: "Find x.", svg: triPoint("48°", "x", "160°", "130°", "A triangle with a line going up from its top corner. The outside angles at the top are 160° and 130°. Bottom left angle 48°. Bottom right angle x."), a: "62°", w: ["360 − 160 − 130 = 70° (angles around a point)", "180 − 48 − 70 = 62° (angles in a triangle)"] },
        { q: "Find x.", svg: triVert("52°", "68°", "x", "Two lines cross above a triangle. The angle above the crossing is 52°. Bottom left angle 68°. Bottom right angle x."), a: "60°", w: ["Top angle: 52° (vertically opposite)", "180 − 68 − 52 = 60° (angles in a triangle)"] },
        { q: "Find x.", svg: quadLine("92°", "108°", "x", "103°", "A quadrilateral on a straight line with inside angles 92° and 103°, an outside angle of 108° on the line, and x."), a: "93°", w: ["180 − 108 = 72° (angles on a straight line)", "360 − 92 − 103 − 72 = 93° (angles in a quadrilateral)"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "A, B and C are on a straight line. Find x.", svg: triQuad("45°", "70°", "80°", "100°", "x", "Triangle ABE and quadrilateral BCDE. A, B and C are on a straight line. Angle A 45°, angle AEB 70°, angle C 80°, angle D 100°. Angle BED is x."), a: "65°", w: ["Angle ABE = 180 − 45 − 70 = 65° (angles in a triangle)", "Angle EBC = 180 − 65 = 115° (angles on a straight line)", "360 − 115 − 80 − 100 = 65° (angles in a quadrilateral)"] },
        { q: "An isosceles triangle sits on a straight line. The angle outside the triangle on the line, next to one base angle, is 118°. Find the top angle of the triangle.", a: "56°", w: ["Base angle: 180 − 118 = 62°", "Both base angles are 62°", "180 − 124 = 56°"] },
        { q: "Three angles around a point are 2x, 3x and 130°. Find x.", a: "x = 46°", w: ["5x + 130 = 360", "5x = 230"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A triangle sits on a straight line. The outside angle on the line is 110° and another angle of the triangle is 50°. Find the third angle.", lines: ["180 − 110 − 50 = 20°"], a: "60°", w: ["The 110° angle is outside the triangle", "Inside angle: 180 − 110 = 70°", "180 − 70 − 50 = 60"] },
        { q: "Two angles around a point are 150° and 140°. Find the third angle.", lines: ["180 − 150 − 140 = −110", "So the third angle is 110°"], a: "70°", w: ["Angles around a point add up to 360°, not 180°", "360 − 290 = 70"] }
      ] }
    ],
    ext: { qs: [
      { q: "The diagram shows a triangle on a straight line. Show that the outside angle y is equal to a + b.", svg: triLine("a", "y", "b", "A triangle on a straight line. The left angle is a, the top angle is b, and the outside angle on the line at the right corner is y."), a: "Both y and a + b are equal to 180 minus the inside angle at the right corner", w: ["Inside angle = 180 − y (straight line)", "Inside angle = 180 − a − b (triangle)", "So y = a + b"] },
      { q: "In triangle PQR, angle P = 2x, angle Q = 3x and the angle outside the triangle at R, on a straight line with QR, is 125°. Find x.", a: "x = 25°", w: ["Inside angle at R: 180 − 125 = 55°", "2x + 3x + 55 = 180", "5x = 125"] },
      { q: "Two lines cross. One angle is 3x and the angle vertically opposite it is x + 50. Find all four angles.", a: "75°, 105°, 75°, 105°", w: ["3x = x + 50, so x = 25", "3 × 25 = 75", "180 − 75 = 105"] },
      { q: "A quadrilateral has angles 85°, 95° and 110°. One of its sides is extended to make a straight line at the fourth corner. Find the angle outside the quadrilateral at this corner.", a: "110°", w: ["Fourth angle: 360 − 290 = 70°", "Outside angle: 180 − 70 = 110°"] }
    ] }
  }
};

// ---------- Parallel lines ----------
// Two horizontal parallel lines crossed by a transversal. labs: [upper tl, tr, bl, br, lower tl, tr, bl, br].
function par(labs, label, o = {}) {
  // The crossing line is drawn at the real angle: th is the angle between "up the crossing line" and "right along a parallel line".
  let th = 59;
  for (let i = 0; i < 8; i++) { const v = angOf(labs[i]); if (v != null) { th = [1, 2].includes(i % 4) ? v : 180 - v; break; } }
  const y1 = 60, y2 = 160, W = 380, k = 1 / Math.tan(th * D2R), X1 = 180 + k * 50, X2 = 180 - k * 50;
  const top = [X1 + k * 50, 10], bot = [X2 - k * 50, 210];
  let s = ln(20, y1, W - 20, y1) + ln(20, y2, W - 20, y2) + ln(bot[0], bot[1], top[0], top[1]) + arrowMark(320, y1) + arrowMark(320, y2);
  const U = [X1, y1], L = [X2, y2];
  [[U, 0], [L, 4]].forEach(([P, i]) => {
    const up = top, dn = bot, left = [20, P[1]], right = [W - 20, P[1]];
    const mo = o.letters ? { r: 12, d: 28 } : {};
    if (labs[i]) s += mark(P, left, up, labs[i], mo);
    if (labs[i + 1]) s += mark(P, up, right, labs[i + 1], mo);
    if (labs[i + 2]) s += mark(P, dn, left, labs[i + 2], mo);
    if (labs[i + 3]) s += mark(P, right, dn, labs[i + 3], mo);
  });
  return big(svg(W, 220, s, label, o.maxw || W));
}
const LET = ["a", "b", "c", "d", "e", "f", "g", "h"];

NOTES.M606 = {
  notes: [
    { h: "Angles on parallel lines" },
    { p: "Arrows on lines show that they are **parallel**. A line that crosses them makes eight angles. Some pairs are equal and some add up to 180°." },
    { svg: par(LET, "Two parallel lines crossed by a third line, making eight angles labelled a to h. At the top crossing: a top left, b top right, c bottom left, d bottom right. At the bottom crossing: e top left, f top right, g bottom left, h bottom right.", { letters: true }), cap: "a, b, c, d at the top crossing. e, f, g, h at the bottom crossing." },
    { h: "Corresponding angles are equal" },
    { p: "**Corresponding** angles are in the same position at each crossing. They make an F shape. Here: a and e, b and f, c and g, d and h." },
    { svg: par([null, "65°", null, null, null, "x", null, null], "Parallel lines with angle 65° top right at the top crossing and angle x top right at the bottom crossing."), cap: "Not drawn accurately." },
    { ex: { q: "Find x.", w: ["x = **65°** (corresponding angles are equal)"] } },
    { h: "Alternate angles are equal" },
    { p: "**Alternate** angles are between the parallel lines, on opposite sides of the crossing line. They make a Z shape. Here: c and f, d and e." },
    { svg: par([null, null, "x", null, null, "65°", null, null], "Parallel lines with angle x bottom left at the top crossing and angle 65° top right at the bottom crossing."), cap: "Not drawn accurately." },
    { ex: { q: "Find x.", w: ["x = **65°** (alternate angles are equal)"] } },
    { h: "Vertically opposite angles are equal" },
    { p: "At each crossing, opposite angles are equal: a and d, b and c, e and h, f and g." },
    { h: "Giving reasons" },
    { svg: par(["120°", null, null, null, null, null, null, "x"], "Parallel lines with angle 120° top left at the top crossing and angle x bottom right at the bottom crossing."), cap: "Not drawn accurately." },
    { ex: { q: "Find x. Give reasons.", w: ["d = 120° (vertically opposite angles are equal)", "x = **120°** (corresponding angles are equal)"] } },
    { svg: par([null, "70°", null, "y", "x", null, null, null], "Parallel lines with angle 70° top right and angle y bottom right at the top crossing, and angle x top left at the bottom crossing."), cap: "Not drawn accurately." },
    { ex: { q: "Find x. Give reasons.", w: ["y = 180 − 70 = 110° (angles on a straight line)", "x = **110°** (alternate angles are equal)"] } },
    { h: "Co-interior angles add up to 180°" },
    { p: "**Co-interior** angles are between the parallel lines, on the same side. They make a C shape: c and e, d and f." },
    { ex: { q: "In the diagram above, find angle f.", w: ["f = 70° (corresponding to b)", "Check: d + f = 110 + 70 = 180 (co-interior angles add up to 180°)"] } },
    { tip: "Use the full reason: 'alternate angles are equal', not just 'alternate'." }
  ],
  sheet: {
    title: "Angles on Parallel Lines",
    intro: "Look for F, Z and C shapes.",
    toolkit: ["Corresponding angles are equal (F)     Alternate angles are equal (Z)", "Co-interior angles add up to 180° (C)     Vertically opposite angles are equal"],
    sections: [
      { name: "Section A – Fluency", note: "Use the diagram.", svg: par(LET, "Two parallel lines crossed by a third line, making eight angles labelled a to h. Top crossing: a top left, b top right, c bottom left, d bottom right. Bottom crossing: e top left, f top right, g bottom left, h bottom right.", { letters: true }), cols: 2, qs: [
        { q: "Which angle corresponds to b?", a: "f" },
        { q: "Which angle corresponds to g?", a: "c" },
        { q: "Which angle is alternate to c?", a: "f" },
        { q: "Which angle is alternate to e?", a: "d" },
        { q: "Which angle is vertically opposite a?", a: "d" },
        { q: "Which angle is vertically opposite f?", a: "g" },
        { q: "Which angle is co-interior with d?", a: "f" },
        { q: "Which angle is co-interior with c?", a: "e" }
      ] },
      { name: "Section B – Complete the table", note: "Use the diagram in Section A.", table: { head: ["Pair of angles", "Type of angles", "Equal or add to 180°?"], rows: [
        { cells: ["b and f", null, null], ans: [null, "Corresponding", "Equal"] },
        { cells: ["c and f", null, null], ans: [null, "Alternate", "Equal"] },
        { cells: ["e and h", null, null], ans: [null, "Vertically opposite", "Equal"] },
        { cells: ["d and f", null, null], ans: [null, "Co-interior", "Add to 180°"] },
        { cells: ["a and e", null, null], ans: [null, "Corresponding", "Equal"] }
      ] } },
      { name: "Section C – Find the angle", note: "Find x. Give reasons. The diagrams are not drawn accurately.", qs: [
        { q: "Find x.", svg: par([null, "58°", null, null, null, "x", null, null], "Parallel lines with 58° top right at the top crossing and x top right at the bottom crossing."), a: "58°", w: ["Corresponding angles are equal"] },
        { q: "Find x.", svg: par([null, null, "x", null, null, "63°", null, null], "Parallel lines with x bottom left at the top crossing and 63° top right at the bottom crossing."), a: "63°", w: ["Alternate angles are equal"] },
        { q: "Find x.", svg: par(["125°", null, null, null, null, null, null, "x"], "Parallel lines with 125° top left at the top crossing and x bottom right at the bottom crossing."), a: "125°", w: ["Bottom right at the top crossing: 125° (vertically opposite angles are equal)", "x = 125° (corresponding angles are equal)"] },
        { q: "Find x.", svg: par([null, "72°", null, null, "x", null, null, null], "Parallel lines with 72° top right at the top crossing and x top left at the bottom crossing."), a: "108°", w: ["Bottom right at the top crossing: 180 − 72 = 108° (angles on a straight line)", "x = 108° (alternate angles are equal)"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Find x. Give reasons.", svg: par([null, null, null, "115°", null, "x", null, null], "Parallel lines with 115° bottom right at the top crossing and x top right at the bottom crossing."), a: "65°", w: ["Co-interior angles add up to 180°", "180 − 115 = 65"] },
        { q: "Two corresponding angles are (2x + 10)° and 70°. Find x.", a: "x = 30", w: ["Corresponding angles are equal: 2x + 10 = 70"] },
        { q: "Two co-interior angles are (x + 30)° and 2x°. Find x.", a: "x = 50", w: ["Co-interior angles add up to 180°: 3x + 30 = 180"] },
        { q: "A line crosses two other lines. Two co-interior angles are 62° and 118°. Are the two lines parallel? Explain.", a: "Yes", w: ["62 + 118 = 180, so the co-interior angles add up to 180°"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Angles c and f are alternate. c = 64°. Find f.", lines: ["Alternate angles add up to 180°", "f = 180 − 64 = 116°"], a: "64°", w: ["Alternate angles are equal. Co-interior angles add up to 180°"] },
        { q: "Angles b and f are in the same position at each crossing. b = 55°. Find f and give a reason.", lines: ["f = 55° (alternate angles are equal)"], a: "f = 55° (corresponding angles are equal)", w: ["The angle is right but the reason is wrong", "Angles in the same position are corresponding (F shape)"] }
      ] }
    ],
    ext: { qs: [
      { q: "The two horizontal lines are parallel. Find angle x.", svg: big(svg(360, 200, ln(20, 30, 340, 30) + ln(20, 170, 340, 170) + arrowMark(300, 30) + arrowMark(300, 170) + ln(60, 30, 200, 100) + ln(200, 100, 80, 170) + mark([60, 30], [340, 30], [200, 100], "40°") + mark([80, 170], [200, 100], [340, 170], "35°") + mark([200, 100], [60, 30], [80, 170], "x", { reflex: false }), "Two parallel horizontal lines. A zigzag goes from the top line to a point between the lines and back to the bottom line. The angle at the top line is 40°, at the bottom line 35°, and at the point between the lines x.", 360)), a: "75°", w: ["Draw a third parallel line through the point", "The two parts of x are alternate to 40° and 35°", "x = 40 + 35"] },
      { q: "A triangle is drawn between two parallel lines, with one side along the bottom line and the top corner on the top line. Use alternate angles to explain why the angles in a triangle add up to 180°.", a: "The three angles at the top corner match the three angles of the triangle, and they lie on a straight line", w: ["The two base angles are alternate to the two outer angles at the top corner", "These two angles and the top angle of the triangle make a straight line: 180°"] },
      { q: "ABCD is a parallelogram. Angle A is 65°. Use co-interior angles to find the other three angles.", a: "B = 115°, C = 65°, D = 115°", w: ["AD is parallel to BC: A + B = 180", "AB is parallel to DC: B + C = 180"] },
      { q: "Two corresponding angles are (3x − 20)° and (x + 40)°. Find the size of the angles.", a: "70°", w: ["3x − 20 = x + 40", "2x = 60, x = 30"] }
    ] }
  }
};

// ---------- Quadrilateral properties ----------
// Arrow marks (n of them) at the middle of side i -> j, pointing from i to j.
const sideArrow = (P, i, j, n = 1) => { const m = [(P[i][0] + P[j][0]) / 2, (P[i][1] + P[j][1]) / 2]; return arrowMark(m[0], m[1], n, [P[j][0] - P[i][0], P[j][1] - P[i][1]]); };
const firstAng = labs => { for (let i = 0; i < labs.length; i++) { const v = angOf(labs[i]); if (v != null) return [i, v]; } return null; };
const PARA = [[40, 160], [250, 160], [320, 40], [110, 40]];
const para = (labs, label, names) => { const f = firstAng(labs), a0 = f ? (f[0] % 2 ? 180 - f[1] : f[1]) : 60; return angPoly(PARA, labs, label, { W: 350, H: 190, names, fixed: !f, angs: f ? [a0, 180 - a0, a0, 180 - a0] : null, extra: P => sideArrow(P, 0, 1) + sideArrow(P, 3, 2) + sideArrow(P, 0, 3, 2) + sideArrow(P, 1, 2, 2) }); };
const TRAP = [[40, 160], [330, 160], [250, 40], [110, 40]];
const trap = (labs, label) => { const a = angOf(labs[0]) || 65, b = angOf(labs[1]) || 65; return angPoly(TRAP, labs, label, { W: 360, H: 190, angs: [a, b, 180 - b, 180 - a], extra: P => sideArrow(P, 0, 1) + sideArrow(P, 3, 2) }); };
// Kite ABCD (A top, C bottom) drawn with its real angles at A and C.
const kite = (labs, label) => {
  const a = (angOf(labs[0]) || 100) * Math.PI / 360, c = (angOf(labs[2]) || 50) * Math.PI / 360;
  const bx = Math.sin(a), by = Math.cos(a), cy = by + bx / Math.tan(c), k = Math.min(210 / cy, 95 / bx);
  const P = [[180, 20], [180 - bx * k, 20 + by * k], [180, 20 + cy * k], [180 + bx * k, 20 + by * k]], tk = window.D.ticks;
  return angPoly(P, labs, label, { fixed: true, W: 320, H: 20 + cy * k + 25, names: ["A", "B", "C", "D"], extra: tk(...P[0], ...P[1]) + tk(...P[0], ...P[3]) + tk(...P[1], ...P[2], 2) + tk(...P[3], ...P[2], 2) });
};

NOTES.M393 = {
  notes: [
    { h: "Parallelograms" },
    { p: "A parallelogram has two pairs of parallel sides. So its **opposite angles are equal**, and angles next to each other are co-interior, so they **add up to 180°**." },
    { svg: para(["70°", "x", "y", "z"], "A parallelogram with one angle 70° and the other angles x, y and z."), cap: "Not drawn accurately." },
    { ex: { q: "Find x, y and z.", w: ["x = 180 − 70 = **110°** (co-interior angles add up to 180°)", "y = **70°** (opposite angles of a parallelogram are equal)", "z = **110°**"] } },
    { h: "Trapeziums" },
    { p: "A trapezium has one pair of parallel sides. The two angles on each slanted side are co-interior, so they **add up to 180°**." },
    { svg: trap(["65°", "120°", "x", "y"], "A trapezium with parallel top and bottom. Bottom angles 65° and 120°. Top angles x and y."), cap: "Not drawn accurately." },
    { ex: { q: "Find x and y.", w: ["x = 180 − 120 = **60°** (co-interior angles)", "y = 180 − 65 = **115°** (co-interior angles)"] } },
    { h: "Kites and three-letter names" },
    { p: "**Angle ABC** means the angle at B, between the lines BA and BC. The middle letter tells you the corner." },
    { p: "A kite has two pairs of equal sides next to each other. The angles between the unequal sides are **equal**." },
    { svg: kite(["100°", "x", "50°", ""], "Kite ABCD with AB = AD and CB = CD. Angle BAD is 100°, angle BCD is 50°, angle ABC is x."), cap: "AB = AD and CB = CD. Not drawn accurately." },
    { ex: { q: "Find angle ABC.", w: ["Angle ABC = angle ADC (the kite's equal angles)", "2 × ABC = 360 − 100 − 50 = 210", "Angle ABC = **105°**"] } },
    { tip: "Mark the parallel sides before you start. They tell you which angles add up to 180°." }
  ],
  sheet: {
    title: "Angles in Special Quadrilaterals",
    intro: "Use the properties of each shape.",
    toolkit: ["Parallelogram: opposite angles equal, angles next to each other add up to 180°", "Trapezium: angles on each slanted side add up to 180°     Kite: one pair of equal angles", "Angle ABC is the angle at B"],
    sections: [
      { name: "Section A – Fluency", note: "Find the other three angles of each parallelogram.", cols: 2, qs: [
        { q: "One angle is 50°", a: "130°, 50°, 130°" },
        { q: "One angle is 112°", a: "68°, 112°, 68°" },
        { q: "One angle is 75°", a: "105°, 75°, 105°" },
        { q: "One angle is 145°", a: "35°, 145°, 35°" }
      ] },
      { name: "Section B – Complete the table", note: "ABCD is a kite with AB = AD and CB = CD, so angle B = angle D.", table: { head: ["Angle A", "Angle C", "Angle B", "Angle D"], rows: [
        { cells: ["100°", "60°", null, null], ans: [null, null, "100°", "100°"] },
        { cells: ["80°", "40°", null, null], ans: [null, null, "120°", "120°"] },
        { cells: ["130°", "50°", null, null], ans: [null, null, "90°", "90°"] },
        { cells: [null, "70°", "115°", "115°"], ans: ["60°", null, null, null] },
        { cells: ["90°", null, "110°", "110°"], ans: [null, "50°", null, null] }
      ] } },
      { name: "Section C – Diagrams", note: "The diagrams are not drawn accurately.", qs: [
        { q: "Find x and y.", svg: para(["63°", "x", "y", ""], "A parallelogram with one angle 63°, the next angle x and the opposite angle y."), a: "x = 117°, y = 63°", w: ["x: co-interior angles add up to 180°", "y: opposite angles of a parallelogram are equal"] },
        { q: "Find x and y.", svg: trap(["72°", "105°", "x", "y"], "A trapezium with parallel top and bottom. Bottom angles 72° and 105°. Top angles x and y."), a: "x = 75°, y = 108°", w: ["x = 180 − 105", "y = 180 − 72"] },
        { q: "Find angle ABC.", svg: kite(["84°", "x", "56°", ""], "Kite ABCD with AB = AD and CB = CD. Angle BAD 84°, angle BCD 56°, angle ABC x."), a: "110°", w: ["360 − 84 − 56 = 220", "220 ÷ 2"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Two angles next to each other in a parallelogram are 3x and x + 40. Find both angles.", a: "105° and 75°", w: ["3x + x + 40 = 180", "4x = 140, x = 35"] },
        { q: "An isosceles trapezium has two base angles of 68°. Find its other two angles.", a: "112° and 112°", w: ["180 − 68"] },
        { q: "ABCD is a rhombus. Angle ABC = 70°. Find angle BAC.", a: "55°", w: ["AB = BC, so triangle ABC is isosceles", "(180 − 70) ÷ 2"] },
        { q: "ABCD is a kite with angle ABC = angle ADC = 120°. Angle BAD is twice angle BCD. Find angle BCD.", a: "40°", w: ["BAD + BCD = 360 − 240 = 120", "3 × BCD = 120"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "One angle of a parallelogram is 70°. Find the angle next to it.", lines: ["Angles in a parallelogram are equal, so 70°"], a: "110°", w: ["Only opposite angles are equal", "Angles next to each other add up to 180°"] },
        { q: "In kite ABCD, which corner is angle ABC at?", lines: ["Angle ABC is at A, because A comes first"], a: "At B", w: ["The middle letter tells you the corner"] }
      ] }
    ],
    ext: { qs: [
      { q: "ABCD is a parallelogram. Angle ABD = 40° and angle ADB = 35°. Find angle BCD.", svg: para(["", "", "", ""], "Parallelogram ABCD with diagonal BD.", ["A", "B", "C", "D"]).replace("</svg>", `<line x1="250" y1="160" x2="110" y2="40" stroke="#17223b" stroke-width="1.6"/></svg>`), a: "105°", w: ["Angle BAD = 180 − 40 − 35 = 105° (angles in a triangle)", "Angle BCD = angle BAD (opposite angles of a parallelogram)"] },
      { q: "The angles on one slanted side of a trapezium are (2x + 15)° and (3x − 35)°. Find both angles.", a: "95° and 85°", w: ["5x − 20 = 180", "x = 40"] },
      { q: "Can a kite have two right angles? Explain your answer.", a: "Yes", w: ["The equal pair can both be 90°", "The other two angles then add up to 180°, for example 120° and 60°"] },
      { q: "One angle of a parallelogram is 90°. Show that all its angles are 90°. What special parallelogram is it?", a: "A rectangle", w: ["The angles next to it are 180 − 90 = 90°", "The opposite angle is also 90°"] }
    ] }
  }
};

// ---------- Polygons ----------
const regPts = (n, cx, cy, R, rot = 90) => Array.from({ length: n }, (_, i) => [cx + R * Math.cos((rot + 360 * i / n) * Math.PI / 180), cy - R * Math.sin((rot + 360 * i / n) * Math.PI / 180)]);
const PENT = regPts(5, 150, 120, 90, 90 - 36);
const pentExt = (() => { const A = PENT[0], B = PENT[1], C = PENT[2]; const ext = [B[0] + (B[0] - A[0]) * 0.7, B[1] + (B[1] - A[1]) * 0.7]; return angPoly(PENT, ["", "interior", "", "", ""], "A pentagon. At one corner the interior angle is marked inside, and one side is extended to show the exterior angle outside.", { W: 330, H: 230, extra: ln(B[0], B[1], ext[0], ext[1], { dash: "6 5", w: 1.6 }) + mark(B, ext, C, "exterior", { d: 60 }) }); })();
const HEX = [[60, 150], [150, 190], [270, 170], [300, 80], [200, 20], [80, 50]].map(([x, y]) => [x * 1.25 - 15, y * 1.25]);

NOTES.M653 = {
  notes: [
    { h: "Interior and exterior angles" },
    { p: "An **interior angle** is inside the polygon, at a corner. If you extend one side, the angle between the extended side and the next side is the **exterior angle**." },
    { svg: pentExt, cap: "Interior angle + exterior angle = 180°, because they make a straight line." },
    { h: "The sum of the interior angles" },
    { p: "From one corner, a polygon with n sides can be split into **n − 2 triangles**." },
    { key: ["Sum of interior angles = (n − 2) × 180°"] },
    { ex: { q: "Find the sum of the interior angles of a pentagon.", w: ["n = 5: (5 − 2) × 180", "= 3 × 180 = **540°**"] } },
    { h: "An interior angle of an irregular polygon" },
    { svg: angPoly(HEX, ["120°", "130°", "110°", "125°", "115°", "x"], "A hexagon with angles 120°, 130°, 110°, 125°, 115° and x.", { W: 380, H: 265 }), cap: "Not drawn accurately." },
    { ex: { q: "Find x.", w: ["Sum: (6 − 2) × 180 = 720°", "120 + 130 + 110 + 125 + 115 = 600", "x = 720 − 600 = **120°**"] } },
    { h: "An interior angle of a regular polygon" },
    { p: "In a **regular** polygon all the angles are equal. Divide the sum by the number of angles." },
    { ex: { q: "Find the size of each interior angle of a regular octagon.", w: ["Sum: (8 − 2) × 180 = 1080°", "1080 ÷ 8 = **135°**"] } },
    { h: "Exterior angles" },
    { p: "Walk all the way round any polygon and you turn through one full turn. So the **exterior angles add up to 360°**." },
    { key: ["Exterior angles add up to 360°", "Interior angle + exterior angle = 180°"] },
    { ex: { q: "An irregular polygon has an interior angle of 128°. Find the exterior angle at that corner.", w: ["180 − 128 = **52°**"] } },
    { ex: { q: "Find the size of each exterior angle of a regular decagon.", w: ["360 ÷ 10 = **36°**"] } },
    { h: "Finding the number of sides" },
    { ex: { q: "Each exterior angle of a regular polygon is 24°. How many sides does it have?", w: ["360 ÷ 24 = **15 sides**"] } },
    { tip: "For a regular polygon, the exterior angle is often the quickest way in: exterior = 360 ÷ n, then interior = 180 − exterior." }
  ],
  sheet: {
    title: "Angles in Polygons",
    intro: "Interior angles add up to (n − 2) × 180°. Exterior angles add up to 360°.",
    toolkit: ["Sum of interior angles = (n − 2) × 180°", "Exterior angles add up to 360°     Interior + exterior = 180°", "Regular polygon: exterior angle = 360 ÷ n"],
    sections: [
      { name: "Section A – Fluency", note: "Questions 1 to 4: find the sum of the interior angles. Questions 5 to 8: find each exterior angle of the regular polygon.", cols: true, qs: [
        { q: "Quadrilateral", a: "360°" },
        { q: "Hexagon", a: "720°" },
        { q: "Octagon", a: "1080°" },
        { q: "Decagon (10 sides)", a: "1440°" },
        { q: "Regular hexagon", a: "60°" },
        { q: "Regular pentagon", a: "72°" },
        { q: "Regular octagon", a: "45°" },
        { q: "Regular 20-sided polygon", a: "18°" }
      ] },
      { name: "Section B – Complete the table", note: "Each row is a regular polygon.", table: { head: ["Number of sides", "Name", "Sum of interior angles", "Each interior angle", "Each exterior angle"], rows: [
        { cells: ["5", null, null, null, null], ans: [null, "Pentagon", "540°", "108°", "72°"] },
        { cells: ["6", null, null, null, null], ans: [null, "Hexagon", "720°", "120°", "60°"] },
        { cells: ["8", null, null, null, null], ans: [null, "Octagon", "1080°", "135°", "45°"] },
        { cells: ["9", null, null, null, null], ans: [null, "Nonagon", "1260°", "140°", "40°"] },
        { cells: ["12", null, null, null, null], ans: [null, "Dodecagon", "1800°", "150°", "30°"] }
      ] } },
      { name: "Section C – Irregular polygons", qs: [
        { q: "Find x.", svg: angPoly(regPts(5, 170, 140, 125, 90 - 36), ["100°", "120°", "95°", "110°", "x"], "A pentagon with angles 100°, 120°, 95°, 110° and x.", { W: 360, H: 280 }), a: "115°", w: ["Sum: 540°", "540 − 425"] },
        { q: "A hexagon has angles 130°, 140°, 100°, 125°, 95° and x. Find x.", a: "130°", w: ["Sum: 720°", "720 − 590"] },
        { q: "The exterior angles of a pentagon are 70°, 80°, 65°, 75° and x. Find x.", a: "70°", w: ["360 − 290"] },
        { q: "An interior angle of a polygon is 145°. Find the exterior angle at that corner.", a: "35°", w: ["180 − 145"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Each exterior angle of a regular polygon is 40°. How many sides does it have?", a: "9", w: ["360 ÷ 40"] },
        { q: "Each interior angle of a regular polygon is 156°. How many sides does it have?", a: "15", w: ["Exterior: 180 − 156 = 24°", "360 ÷ 24"] },
        { q: "Can a regular polygon have an exterior angle of 50°? Explain.", a: "No", w: ["360 ÷ 50 = 7.2, which is not a whole number of sides"] },
        { q: "Each interior angle of a regular polygon is 160°. How many sides does it have?", a: "18", w: ["Exterior: 20°", "360 ÷ 20"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the sum of the interior angles of a hexagon.", lines: ["6 × 180 = 1080°"], a: "720°", w: ["A hexagon splits into 6 − 2 = 4 triangles", "4 × 180 = 720"] },
        { q: "Find each interior angle of a regular octagon.", lines: ["360 ÷ 8 = 45°"], a: "135°", w: ["45° is the exterior angle", "180 − 45 = 135"] }
      ] }
    ],
    ext: { qs: [
      { q: "Explain why regular hexagons fit together with no gaps, but regular pentagons do not.", a: "3 × 120 = 360, but 108 does not divide into 360", w: ["Each interior angle of a regular hexagon is 120°, and three meet at a point", "360 ÷ 108 = 3.33..., so pentagons leave a gap"] },
      { q: "A regular pentagon and a square share a side. Find the angle x between them.", svg: (() => { const P = [[110, 190], [210, 190], [241, 95], [160, 36], [79, 95]], S = [[110, 190], [210, 190], [210, 290], [110, 290]]; return big(svg(320, 310, poly(P, { fill: "#fff" }) + poly(S, { fill: "#fff" }) + mark([210, 190], [241, 95], [210, 290], "x", { reflex: false, r: 22 }), "A regular pentagon on top of a square, sharing the square's top side. The angle x is between the pentagon and the square at the right-hand shared corner, outside both shapes.", 320)); })(), a: "162°", w: ["Pentagon interior angle: 108°", "Square: 90°", "Angles around a point: 360 − 108 − 90"] },
      { q: "The interior angles of a polygon add up to 2340°. How many sides does it have?", a: "15", w: ["(n − 2) × 180 = 2340", "n − 2 = 13"] },
      { q: "In a regular polygon, each interior angle is 4 times the exterior angle. How many sides does it have?", a: "10", w: ["e + 4e = 180, so e = 36°", "360 ÷ 36 = 10"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8AN = { mark, angPoly, arrowMark, quad, quadR, dart, triLine, triPoint, triVert, quadLine, triQuad, par, para, trap, kite, regPts };
const DG = { u: "°" };
NOTES.M679.t = [
  ["Find the size of angle x.", 70, "Angles in a quadrilateral add up to 360°.", ["75 + 95 + 120 = 290", "x = 360 − 290 = 70°"], { svg: quad(["75°", "95°", "x", "120°"], "A quadrilateral with angles 75°, 95°, 120° and x."), ...DG }],
  ["Find the size of angle x.", 85, "The square corner is 90°.", ["90 + 65 + 120 = 275", "x = 360 − 275 = 85°"], { svg: quadR(["R", "65°", "x", "120°"], "A quadrilateral with a right angle, and angles 65°, 120° and x."), ...DG }],
  ["Find the size of the reflex angle x.", 250, "Add the other three angles and take from 360°.", ["25 + 40 + 45 = 110", "x = 360 − 110 = 250°"], { svg: dart(["25°", "x", "40°", "45°"], "An arrowhead-shaped quadrilateral with angles 25°, 40°, 45° and a reflex angle x."), ...DG }]
];
NOTES.M679.g = [["The angles in a quadrilateral add up to [?360]°.", "A [?reflex] angle is bigger than 180°."], ["360", "180", "reflex", "obtuse"]];
NOTES.M319.t = [
  ["Find x.", 55, "Find the inside angle at the right corner first.", ["Inside angle: 180 − 120 = 60° (angles on a straight line)", "x = 180 − 65 − 60 = 55° (angles in a triangle)"], { svg: triLine("65°", "120°", "x", "A triangle on a straight line. The angle at the left corner is 65°. The angle outside the triangle on the line at the right corner is 120°. The top angle is x."), ...DG }],
  ["Find x.", 60, "Find the top angle of the triangle first: angles around a point.", ["Top angle: 360 − 160 − 130 = 70° (angles around a point)", "x = 180 − 50 − 70 = 60° (angles in a triangle)"], { svg: triPoint("50°", "x", "160°", "130°", "A triangle with a line going up from its top corner. The angles at the top corner, outside the triangle, are 160° and 130°. The bottom left angle is 50°. The bottom right angle is x."), ...DG }],
  ["Find x.", 60, "The top angle of the triangle is vertically opposite the 52° angle.", ["Top angle: 52° (vertically opposite)", "x = 180 − 68 − 52 = 60° (angles in a triangle)"], { svg: triVert("52°", "68°", "x", "Two lines cross above a triangle. The angle between them above the crossing point is 52°. The bottom left angle of the triangle is 68°. The bottom right angle is x."), ...DG }],
  ["Find x.", 95, "Find the inside angle next to the 110° first.", ["Inside angle: 180 − 110 = 70° (angles on a straight line)", "x = 360 − 105 − 90 − 70 = 95° (angles in a quadrilateral)"], { svg: quadLine("105°", "110°", "x", "90°", "A quadrilateral on a straight line. Angles 105° and 90° inside, an angle of 110° outside on the line, and the angle x."), ...DG }],
  ["Find x.", 80, "Find angle ABE, then angle EBC.", ["Angle ABE = 180 − 55 − 45 = 80° (angles in a triangle)", "Angle EBC = 180 − 80 = 100° (angles on a straight line)", "x = 360 − 100 − 80 − 100 = 80° (angles in a quadrilateral)"], { svg: triQuad("55°", "45°", "80°", "100°", "x", "Triangle ABE and quadrilateral BCDE. A, B and C are on a straight line. Angle A is 55°, angle AEB is 45°, angle C is 80°, angle D is 100°. Angle BED is x."), ...DG }]
];
NOTES.M319.g = [["Angles on a straight line add up to [?180]°.", "Angles around a point add up to [?360]°.", "Vertically opposite angles are [?equal]."], ["180", "360", "equal"]];
NOTES.M606.t = [
  ["Find x.", 72, "The angles are in the same position at each crossing.", ["x = 72° (corresponding angles are equal)"], { svg: par([null, "72°", null, null, null, "x", null, null], "Parallel lines with angle 72° top right at the top crossing and angle x top right at the bottom crossing."), ...DG }],
  ["Find x.", 58, "The angles make a Z shape.", ["x = 58° (alternate angles are equal)"], { svg: par([null, null, "x", null, null, "58°", null, null], "Parallel lines with angle x bottom left at the top crossing and angle 58° top right at the bottom crossing."), ...DG }],
  ["Find x. Give reasons.", 115, "Use vertically opposite angles first.", ["d = 115° (vertically opposite angles are equal)", "x = 115° (corresponding angles are equal)"], { svg: par(["115°", null, null, null, null, null, null, "x"], "Parallel lines with angle 115° top left at the top crossing and angle x bottom right at the bottom crossing."), ...DG }],
  ["Find x. Give reasons.", 105, "Find y first.", ["y = 180 − 75 = 105° (angles on a straight line)", "x = 105° (alternate angles are equal)"], { svg: par([null, "75°", null, "y", "x", null, null, null], "Parallel lines with angle 75° top right and angle y bottom right at the top crossing, and angle x top left at the bottom crossing."), ...DG }],
  ["Find x.", 116, "The angles are between the parallel lines, on the same side: co-interior.", ["x = 180 − 64 = 116° (co-interior angles add up to 180°)"], { svg: par([null, null, null, "64°", null, "x", null, null], "Parallel lines with angle 64° bottom right at the top crossing and angle x top right at the bottom crossing."), ...DG }]
];
NOTES.M606.g = [["Corresponding angles are [?equal].", "Alternate angles are [?equal].", "Co-interior angles add up to [?180]°."], ["equal", "180", "360"]];
NOTES.M393.t = [
  ["Find x, y and z.", [["x", 115, DG], ["y", 65, DG], ["z", 115, DG]], "Angles next to each other add up to 180°. Opposite angles are equal.", ["x = 180 − 65 = 115° (co-interior angles add up to 180°)", "y = 65° (opposite angles of a parallelogram are equal)", "z = 115°"], { svg: para(["65°", "x", "y", "z"], "A parallelogram with one angle 65° and the other angles x, y and z.") }],
  ["Find x and y.", [["x", 55, DG], ["y", 122, DG]], "Each top angle pairs with the bottom angle below it.", ["x = 180 − 125 = 55° (co-interior angles)", "y = 180 − 58 = 122° (co-interior angles)"], { svg: trap(["58°", "125°", "x", "y"], "A trapezium with parallel top and bottom. Bottom angles 58° and 125°. Top angles x and y.") }],
  ["Find angle ABC.", 95, "Angle ABC = angle ADC.", ["Angle ABC = angle ADC (the kite's equal angles)", "2 × ABC = 360 − 110 − 60 = 190", "Angle ABC = 95°"], { svg: kite(["110°", "x", "60°", ""], "Kite ABCD with AB = AD and CB = CD. Angle BAD is 110°, angle BCD is 60°, angle ABC is x."), ...DG }]
];
NOTES.M393.g = [["In a parallelogram, [?opposite] angles are equal.", "In a kite, there is one pair of [?equal] opposite angles."], ["opposite", "equal", "next to each other"]];
NOTES.M653.t = [
  ["Find the sum of the interior angles of an octagon.", 1080, "n = 8.", ["(8 − 2) × 180", "= 6 × 180 = 1080°"], DG],
  ["Find x.", 115, "First find the sum of the angles in a hexagon.", ["Sum: (6 − 2) × 180 = 720°", "135 + 100 + 140 + 110 + 120 = 605", "x = 720 − 605 = 115°"], { svg: angPoly(HEX, ["135°", "100°", "140°", "110°", "120°", "x"], "A hexagon with angles 135°, 100°, 140°, 110°, 120° and x.", { W: 380, H: 265 }), ...DG }],
  ["Find the size of each interior angle of a regular decagon.", 144, "Find the sum, then divide by 10.", ["Sum: (10 − 2) × 180 = 1440°", "1440 ÷ 10 = 144°"], DG],
  ["An irregular polygon has an interior angle of 143°. Find the exterior angle at that corner.", 37, "Interior + exterior = 180°.", ["180 − 143 = 37°"], DG],
  ["Find the size of each exterior angle of a regular hexagon.", 60, "Exterior angles add up to 360°.", ["360 ÷ 6 = 60°"], DG],
  ["Each exterior angle of a regular polygon is 30°. How many sides does it have?", 12, "360 ÷ exterior angle.", ["360 ÷ 30 = 12 sides"], { u: "sides" }]
];
NOTES.M653.g = [["The interior angles of a polygon with n sides add up to ([?n − 2|n-2]) × 180°.", "The exterior angles of any polygon add up to [?360]°."], null, "A triangle has n = 3: (3 − 2) × 180 = 180°."];
})();
