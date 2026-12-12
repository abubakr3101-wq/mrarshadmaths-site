// Year 9 Summer: Angles. Style guide: docs/worksheet-style.md
// Diagrams are drawn from the real angle sizes unless a caption says otherwise.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, path, pol, rightAngle } = window.D;
const R2D = 180 / Math.PI;
const dirA = (V, P) => Math.atan2(-(P[1] - V[1]), P[0] - V[0]) * R2D; // maths angle of V→P
const at = (V, a, r) => pol(V[0], V[1], r, a);

// Angle mark at V between rays to P1 and P2 (the smaller angle), with a label.
function mk(V, P1, P2, lab, o = {}) {
  let a1 = dirA(V, P1), a2 = dirA(V, P2);
  let d = ((a2 - a1) % 360 + 360) % 360;
  if (d > 180) { [a1, a2] = [a2, a1]; d = 360 - d; }
  const r = o.r || (d < 40 ? 30 : 22);
  let s = "";
  if (Math.abs(d - 90) < 0.5 && !o.noRight) {
    const u = [Math.cos(a1 / R2D), -Math.sin(a1 / R2D)], v = [Math.cos(a2 / R2D), -Math.sin(a2 / R2D)];
    s += rightAngle(V[0], V[1], u, v, 11);
  } else {
    const [x1, y1] = at(V, a1, r), [x2, y2] = at(V, a2, r);
    s += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0 0 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>`;
  }
  if (lab) { const [lx, ly] = at(V, a1 + d / 2, r + (o.lr || (lab.length > 3 ? 20 : 14))); s += t(lx, ly, lab, { size: 14, b: lab === "x" || lab === "y" }); }
  return s;
}
// Parallel arrows on segment p→q.
function par(p, q, n = 1) {
  const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], nn = [-u[1], u[0]];
  let s = "";
  for (let k = 0; k < n; k++) { const c = [m[0] + u[0] * (k * 7 - (n - 1) * 3.5), m[1] + u[1] * (k * 7 - (n - 1) * 3.5)];
    s += path(`M${c[0] - u[0] * 6 + nn[0] * 5},${c[1] - u[1] * 6 + nn[1] * 5} L${c[0]},${c[1]} L${c[0] - u[0] * 6 - nn[0] * 5},${c[1] - u[1] * 6 - nn[1] * 5}`, { w: 1.8 }); }
  return s;
}
const tick = (p, q, n = 1) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L];
  let s = ""; for (let k = 0; k < n; k++) { const c = [m[0] + u[0] * (k - (n - 1) / 2) * 5, m[1] + u[1] * (k - (n - 1) / 2) * 5]; s += ln(c[0] + u[1] * 6, c[1] - u[0] * 6, c[0] - u[1] * 6, c[1] + u[0] * 6, { w: 1.6 }); } return s; };
// Fit content: points list for bbox.
const fit = (s, pts, label, max, pad = 34) => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad;
  return svg(Math.max(...xs) - x0 + pad, Math.max(...ys) - y0 + pad, `<g transform="translate(${(-x0).toFixed(1)},${(-y0).toFixed(1)})">${s}</g>`, label, max || 260); };

// Angles on a straight line: sizes from the left, labels.
function straight(sizes, labs, label) {
  const V = [150, 120], L = 120; let s = ln(V[0] - L, V[1], V[0] + L, V[1]); let a = 180; const pts = [[V[0] - L, V[1]], [V[0] + L, V[1]]];
  const rays = [[V[0] - L, V[1]]];
  sizes.slice(0, -1).forEach(sz => { a -= sz; const P = at(V, a, 95); s += ln(...V, ...P); rays.push(P); pts.push(P); });
  rays.push([V[0] + L, V[1]]);
  sizes.forEach((sz, i) => s += mk(V, rays[i], rays[i + 1], labs[i]));
  return fit(s, pts, label || `Angles on a straight line: ${labs.join(", ")}.`);
}
function around(sizes, labs, label) {
  const V = [120, 120]; let s = "", a = 90; const rays = [], pts = [];
  for (let i = 0; i < sizes.length; i++) { const P = at(V, a, 85); rays.push(P); pts.push(P); s += ln(...V, ...P); a -= sizes[i]; }
  sizes.forEach((sz, i) => { const P1 = rays[i], P2 = rays[(i + 1) % sizes.length];
    // draw the clockwise angle from P1 to P2 (may be over 180 for big ones)
    s += sz > 180 ? mkBig(V, P2, P1, labs[i]) : mk(V, P2, P1, labs[i]); });
  return fit(s, pts.concat([V]), label || `Angles around a point: ${labs.join(", ")}.`);
}
function mkBig(V, P1, P2, lab) { const a1 = dirA(V, P1), a2 = dirA(V, P2), d = ((a2 - a1) % 360 + 360) % 360, r = 18;
  const [x1, y1] = at(V, a1, r), [x2, y2] = at(V, a2, r);
  return `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${d > 180 ? 1 : 0} 0 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>` + t(...at(V, a1 + d / 2, r + 16), lab, { size: 14, b: lab === "x" }); }
// Triangle from two base angles; labs [A(left), B(right), C(top)]; o.ticks for isosceles; o.ext extends base to the right.
function tri(A, B, labs, o = {}) {
  const L = o.L || 200, P = [0, 0], Q = [L, 0];
  const tA = Math.tan(A / R2D), tB = Math.tan(B / R2D), x = L * tB / (tA + tB), h = x * tA, C = [x, -h];
  let s = poly([P, Q, C]) + mk(P, Q, C, labs[0]) + mk(Q, C, P, labs[1]) + mk(C, P, Q, labs[2]);
  const pts = [P, Q, C];
  if (o.ticks) s += tick(P, C) + tick(Q, C);
  if (o.ext) { const D = [L + 80, 0]; s += ln(...Q, ...D) + mk(Q, D, C, o.ext); pts.push(D); }
  if (o.names) { s += t(P[0] - 10, P[1] + 12, o.names[0], { size: 14, b: true }) + t(Q[0] + 6, Q[1] + 14, o.names[1], { size: 14, b: true }) + t(C[0], C[1] - 12, o.names[2], { size: 14, b: true }); if (o.ext) s += t(L + 86, 12, o.names[3], { size: 14, b: true }); }
  return fit(s, pts, o.label || `Triangle with angles ${labs.filter(Boolean).join(", ")}.`, o.max);
}
// Two lines crossing at angle a.
function cross(a, labs, label) { const V = [120, 90]; let s = ""; const P = [at(V, 0, 100), at(V, a, 90), at(V, 180, 100), at(V, 180 + a, 90)];
  s += ln(...P[0], ...P[2]) + ln(...P[1], ...P[3]);
  labs.forEach((l, i) => { if (l) s += mk(V, P[i], P[(i + 1) % 4], l); });
  return fit(s, P, label || "Two straight lines crossing."); }
// Parallel lines cut by a transversal at angle th. marks: [["T"|"B", "ur"|"ul"|"dl"|"dr", label]]
function parallel(th, marks, label, names) {
  const yT = 0, yB = 110, xB = 150, xT = xB + 110 / Math.tan(th / R2D), T = [xT, yT], B = [xB, yB];
  const L0 = Math.min(xT, xB) - 110, L1 = Math.max(xT, xB) + 110;
  let s = ln(L0, yT, L1, yT) + ln(L0, yB, L1, yB) + par([L0, yT], [L0 + 60, yT]) + par([L0, yB], [L0 + 60, yB]);
  const top = at(T, th, 45), bot = at(B, th + 180, 45); s += ln(...top, ...bot);
  const ray = (V, pos) => ({ ur: [at(V, 0, 50), at(V, th, 50)], ul: [at(V, th, 50), at(V, 180, 50)], dl: [at(V, 180, 50), at(V, th + 180, 50)], dr: [at(V, th + 180, 50), at(V, 360, 50)] })[pos];
  marks.forEach(([w, pos, lab]) => { const V = w === "T" ? T : B, [p1, p2] = ray(V, pos); s += mk(V, p1, p2, lab, { r: 20 }); });
  return fit(s, [[L0, yT], [L1, yB], top, bot], label || "Two parallel lines crossed by a third line.", 300, 20);
}
// Polygon from interior angles (degrees, anticlockwise walk). The last two sides are solved so it closes.
// Polygon corner points from interior angles (anticlockwise walk). The last two sides are solved so it closes.
function polyPts(angles, lens, start = 0) {
  const n = angles.length, dirs = []; let d = start;
  for (let i = 0; i < n; i++) { dirs.push(d); d += 180 - angles[(i + 1) % n]; }
  const pts = [[0, 0]]; let p = [0, 0];
  for (let i = 0; i < n - 2; i++) { p = [p[0] + lens[i] * Math.cos(dirs[i] / R2D), p[1] - lens[i] * Math.sin(dirs[i] / R2D)]; pts.push(p); }
  const u = [Math.cos(dirs[n - 2] / R2D), -Math.sin(dirs[n - 2] / R2D)], v = [Math.cos(dirs[n - 1] / R2D), -Math.sin(dirs[n - 1] / R2D)];
  const det = u[0] * v[1] - u[1] * v[0], a = (-p[0] * v[1] + p[1] * v[0]) / det;
  pts.push([p[0] + a * u[0], p[1] + a * u[1]]);
  return pts;
}
// Draw a polygon from its points. labs: interior angle labels per corner (null = none).
// o: par [[i, k, rev]], ticks [[i, k]], diag [[i, k]], marks [[v, p1, p2, lab, r]], exts [[i, lab]] (extend the side arriving at corner i),
//    reflex [[i, lab]] (outside angle), names [..], noRight, label, max
function drawPoly(pts, labs, o = {}) {
  const n = pts.length, all = pts.slice();
  let s = poly(pts);
  (o.diag || []).forEach(([i, k]) => s += ln(...pts[i], ...pts[k], { w: 1.8 }));
  pts.forEach((V, i) => { if (labs[i] != null && labs[i] !== "") s += mk(V, pts[(i + 1) % n], pts[(i + n - 1) % n], labs[i], { noRight: !!o.noRight, r: o.r || 20, lr: labs[i].length > 4 ? 32 : labs[i].length > 2 ? 18 : 13 }); });
  (o.marks || []).forEach(([v, p1, p2, lab, r]) => s += mk(pts[v], pts[p1], pts[p2], lab, { r: r || 30, lr: 16 }));
  (o.exts || []).forEach(([i, lab]) => { const P = pts[(i + n - 1) % n], V = pts[i], L = Math.hypot(V[0] - P[0], V[1] - P[1]), E = [V[0] + (V[0] - P[0]) / L * 55, V[1] + (V[1] - P[1]) / L * 55];
    s += ln(...V, ...E, { dash: "5 4", w: 1.5 }) + mk(V, E, pts[(i + 1) % n], lab, { r: 20, lr: 15 }); all.push(E); });
  (o.reflex || []).forEach(([i, lab]) => s += mkBig(pts[i], pts[(i + n - 1) % n], pts[(i + 1) % n], lab));
  (o.par || []).forEach(([i, k, rev]) => s += rev ? par(pts[(i + 1) % n], pts[i], k) : par(pts[i], pts[(i + 1) % n], k));
  (o.ticks || []).forEach(([i, k]) => s += tick(pts[i], pts[(i + 1) % n], k));
  if (o.names) { const c = [pts.reduce((a, p) => a + p[0], 0) / n, pts.reduce((a, p) => a + p[1], 0) / n];
    pts.forEach((V, i) => { const d = Math.hypot(V[0] - c[0], V[1] - c[1]); s += t(V[0] + (V[0] - c[0]) / d * 17, V[1] + (V[1] - c[1]) / d * 17 + 5, o.names[i], { size: 15, b: true }); }); }
  return fit(s, all, o.label || `A shape with angles ${labs.filter(Boolean).join(", ")}.`, o.max || 260);
}
const polyA = (angles, lens, labs, o = {}) => drawPoly(polyPts(angles, lens, o.start || 0), labs, o);
function regular(n, o = {}) {
  const V = [0, 0], R = o.R || 70, pts = [...Array(n)].map((_, i) => at(V, 90 + i * 360 / n, R));
  let s = poly(pts); const all = pts.slice();
  if (o.tris) for (let i = 2; i < n - 1; i++) s += ln(...pts[0], ...pts[i], { dash: "5 4", w: 1.4 });
  const P = pts[1], Q = pts[2];
  if (o.ext) { const E = [Q[0] + (Q[0] - P[0]) * 0.7, Q[1] + (Q[1] - P[1]) * 0.7]; s += ln(...Q, ...E, { dash: "5 4", w: 1.5 }) + mk(Q, E, pts[3], o.ext, { r: 20, lr: 15 }); all.push(E); }
  if (o.int) s += mk(Q, pts[3], P, o.int, { r: 20, lr: 16 });
  if (o.ticks) for (let i = 0; i < n; i++) s += tick(pts[i], pts[(i + 1) % n]);
  return fit(s, all, o.label || `A regular polygon with ${n} sides.`, o.max || 200);
}
// An irregular-looking polygon with n corners (for "sum of interior angles" questions).
function blob(n, jit, label) {
  const V = [0, 0], pts = [...Array(n)].map((_, i) => at(V, 90 + i * 360 / n + (jit[i] || 0), 80 * (1 + ((i * 37) % 7 - 3) * 0.04)));
  return fit(poly(pts), pts, label, 200);
}

// Triangle OPQ with a point at O: aO inside, the outside split into r1 (next to OP) and the rest. labs {O, r1, r2, P, Q}
function triPoint(aO, r1, aP, labs, label) {
  const aQ = 180 - aO - aP, O = [0, 0], dP = -90 - aO / 2, dQ = -90 + aO / 2, b = 190;
  const P = at(O, dP, b * Math.sin(aQ / R2D) / Math.sin(aO / R2D)), Q = at(O, dQ, b * Math.sin(aP / R2D) / Math.sin(aO / R2D)), Rr = at(O, dP - r1, 85);
  let s = poly([O, P, Q]) + ln(...O, ...Rr) + mk(O, P, Q, labs.O) + mk(O, Rr, P, labs.r1) + mk(O, Rr, Q, labs.r2) + mk(P, O, Q, labs.P) + mk(Q, O, P, labs.Q);
  return fit(s, [O, P, Q, Rr], label, 260);
}
// Two straight lines crossing at X form a triangle XYZ with a third line. The angle vertically opposite X is shown.
function triVO(aX, aY, labs, label) {
  const aZ = 180 - aX - aY, X = [0, 0], dY = -15, dZ = -15 - aX, b = 180;
  const Y = at(X, dY, b * Math.sin(aZ / R2D) / Math.sin(aX / R2D)), Z = at(X, dZ, b * Math.sin(aY / R2D) / Math.sin(aX / R2D));
  const E1 = at(X, dY + 180, 70), E2 = at(X, dZ + 180, 70);
  let s = ln(...E1, ...Y) + ln(...E2, ...Z) + ln(...Y, ...Z) + mk(X, E1, E2, labs.vo) + (labs.X ? mk(X, Y, Z, labs.X) : "") + mk(Y, X, Z, labs.Y) + mk(Z, X, Y, labs.Z);
  return fit(s, [X, Y, Z, E1, E2], label, 260);
}
// Triangle between two parallel lines: A on the top line, B and C on the bottom line.
function parTri(aB, aC, labs, label) {
  const A = [150, 0], h = 130, B = [150 - h / Math.tan(aB / R2D), h], C = [150 + h / Math.tan(aC / R2D), h], x0 = Math.min(B[0], 0) - 40, x1 = Math.max(C[0], 260) + 60;
  let s = ln(x0, 0, x1, 0) + ln(x0, h, x1, h) + par([x1 - 60, 0], [x1 - 20, 0]) + par([x1 - 60, h], [x1 - 20, h]) + poly([A, B, C]);
  s += (labs.alt ? mk(A, [x0, 0], B, labs.alt, { r: 26 }) : "") + (labs.altR ? mk(A, [x1, 0], C, labs.altR, { r: 26 }) : "") + (labs.ext ? mk(C, [x1, h], A, labs.ext, { r: 22 }) : "") + (labs.x ? mk(A, B, C, labs.x, { r: 24 }) : "") + (labs.B ? mk(B, C, A, labs.B) : "") + (labs.C ? mk(C, A, B, labs.C) : "");
  s += t(A[0], -12, "A", { size: 14, b: true }) + t(B[0] - 4, h + 20, "B", { size: 14, b: true }) + t(C[0] + 4, h + 20, "C", { size: 14, b: true });
  return fit(s, [[x0, 0], [x1, h], A, B, C], label, 320, 26);
}
// A point E between two parallel lines, joined to B (top) and D (bottom). a1, a2 are the angles each line makes on the right.
function zigF(a1, a2, labs, label) {
  const B = [60, 40], D = [60, 160], c1 = Math.cos(a1 / R2D), s1 = Math.sin(a1 / R2D), c2 = Math.cos(a2 / R2D), s2 = Math.sin(a2 / R2D);
  const k = 120 / (s1 + c1 * s2 / c2), E = [B[0] + k * c1, B[1] + k * s1];
  let s = ln(0, 40, 260, 40) + ln(0, 160, 260, 160) + par([200, 40], [240, 40]) + par([200, 160], [240, 160]) + ln(...B, ...E) + ln(...D, ...E);
  s += mk(B, [260, 40], E, labs.a1) + mk(D, [260, 160], E, labs.a2) + (labs.reflex ? mkBig(E, D, B, labs.reflex) : mk(E, B, D, labs.x));
  s += t(B[0], 26, "B", { size: 14, b: true }) + t(D[0], 180, "D", { size: 14, b: true }) + t(E[0] + 16, E[1] + 4, "E", { size: 14, b: true, a: "start" });
  return { svg: svg(280, 200, s, label, 280), E };
}

// ---------- shared diagrams ----------
const letters = parallel(65, [["T", "ur", "a"], ["T", "ul", "b"], ["T", "dl", "c"], ["T", "dr", "d"], ["B", "ur", "e"], ["B", "ul", "f"], ["B", "dl", "g"], ["B", "dr", "h"]], "Parallel lines crossed by a third line, with eight angles labelled. Top crossing: a upper right, b upper left, c lower left, d lower right. Bottom crossing: e upper right, f upper left, g lower left, h lower right.");
const letters2 = parallel(115, [["T", "ur", "p"], ["T", "ul", "q"], ["T", "dl", "r"], ["T", "dr", "s"], ["B", "ur", "t"], ["B", "ul", "u"], ["B", "dl", "v"], ["B", "dr", "w"]], "Parallel lines crossed by a third line sloping the other way, with eight angles labelled. Top crossing: p upper right, q upper left, r lower left, s lower right. Bottom crossing: t upper right, u upper left, v lower left, w lower right.");
const zPair = parallel(60, [["T", "dl", "a"], ["B", "ur", "a"]], "Alternate angles: a Z shape. The two angles marked a are equal.");
const fPair = parallel(60, [["T", "ur", "b"], ["B", "ur", "b"]], "Corresponding angles: an F shape. The two angles marked b are equal.");
const cPair = parallel(60, [["T", "dl", "c"], ["B", "ul", "d"]], "Co-interior angles: a C shape. c + d = 180°.");

// ---------- U655 ----------
const quadT = (A, B, C, D, labsQ, o) => polyA([A, B, C, D], [170, 120], labsQ, o);

NOTES.U655 = {
  notes: [
    { h: "The angle facts" },
    { table: { head: ["Fact", "Rule"], rows: [["Angles on a straight line", "add up to 180°"], ["Angles around a point", "add up to 360°"], ["Vertically opposite angles", "are equal"], ["Angles in a triangle", "add up to 180°"], ["Angles in a quadrilateral", "add up to 360°"]] } },
    { p: "Most problems need **two facts**. Find the angle you can, then use it to find the next one. Write the reason next to each step." },
    { h: "1. Straight line and triangle" },
    { ex: { q: "Work out angles q and r.", svg: tri(52, 52, ["52°", "q", "r"], { ext: "128°", label: "Triangle with a left angle of 52 degrees. The base is extended to the right, making an angle of 128 degrees outside. q is the right angle inside, r is the top angle." }), w: ["q = 180 − 128 **= 52°** (angles on a straight line)", "r = 180 − 52 − 52 **= 76°** (angles in a triangle)"] } },
    { h: "2. Around a point and triangle" },
    { ex: { q: "Work out angles a and b.", svg: triPoint(95, 145, 41, { O: "a", r1: "145°", r2: "120°", P: "41°", Q: "b" }, "A triangle with its top corner at a point. Outside the triangle at that point are angles of 145 and 120 degrees. a is the triangle's top angle. The bottom left angle is 41 degrees and the bottom right angle is b."), w: ["a = 360 − 145 − 120 **= 95°** (angles around a point)", "b = 180 − 95 − 41 **= 44°** (angles in a triangle)"] } },
    { h: "3. Vertically opposite angles and triangle" },
    { ex: { q: "Work out angle c.", svg: triVO(64, 50, { vo: "64°", Y: "50°", Z: "c" }, "Two straight lines cross. The angle between them on one side is 64 degrees. On the other side, a third line joins them to make a triangle with angles 50 degrees and c."), w: ["The angle inside the triangle at the crossing is 64° (vertically opposite angles are equal)", "c = 180 − 64 − 50 **= 66°** (angles in a triangle)"] } },
    { h: "4. Straight line and quadrilateral" },
    { ex: { q: "Work out angle t.", svg: quadT(80, 95, 110, 75, ["t", "95°", "110°", null], { exts: [[3, "105°"]], label: "A quadrilateral with angles t, 95 and 110 degrees. One side is extended at the fourth corner, making 105 degrees outside." }), w: ["The fourth angle inside is 180 − 105 = 75° (angles on a straight line)", "t = 360 − 95 − 110 − 75 **= 80°** (angles in a quadrilateral)"] } },
    { h: "5. Triangle and quadrilateral" },
    { ex: { q: "ABCD is a quadrilateral with diagonal AC. Angle DAB = 70°. Work out angle t.", svg: polyA([70, 85, 105, 100], [170, 133], [null, "85°", null, "100°"], { diag: [[0, 2]], marks: [[0, 1, 2, "40°", 46], [2, 0, 3, "t", 30]], names: ["A", "B", "C", "D"], label: "Quadrilateral ABCD with diagonal AC. Angle A is 70 degrees, angle B is 85, angle D is 100. Angle BAC is 40 degrees. t is angle ACD." }), w: ["Angle BCD = 360 − 70 − 85 − 100 = 105° (angles in a quadrilateral)", "Angle ACB = 180 − 40 − 85 = 55° (angles in a triangle)", "t = 105 − 55 **= 50°**"] } },
    { tip: "Diagrams are not drawn accurately, so never measure. Mark each angle you find on the diagram as you go." }
  ],
  sheet: {
    title: "Combining Angle Facts",
    intro: "Give a reason for each step. Diagrams are not drawn accurately.",
    toolkit: ["Straight line 180°      Around a point 360°      Vertically opposite: equal", "Triangle 180°      Quadrilateral 360°"],
    sections: [
      { name: "Section A – Straight line and triangle", note: "Work out the lettered angles.", cols: 2, qs: [
        { q: "", svg: tri(47, 47, ["47°", "p", "q"], { ext: "133°" }), a: "p = 47°, q = 86°", w: ["p = 180 − 133", "q = 180 − 47 − 47"] },
        { q: "", svg: tri(38, 64, ["38°", "u", "v"], { ext: "116°" }), a: "u = 64°, v = 78°", w: ["u = 180 − 116", "v = 180 − 38 − 64"] }
      ] },
      { name: "Section B – Around a point, or vertically opposite", note: "Work out the lettered angles.", cols: 2, qs: [
        { q: "", svg: triPoint(80, 130, 55, { O: "a", r1: "130°", r2: "150°", P: "55°", Q: "b" }, "A triangle with its top corner at a point. Outside it at that point are angles of 130 and 150 degrees. a is the top angle; the other angles are 55 degrees and b."), a: "a = 80°, b = 45°", w: ["a = 360 − 130 − 150", "b = 180 − 80 − 55"] },
        { q: "", svg: triVO(72, 58, { vo: "72°", Y: "58°", Z: "c" }, "Two lines cross with an angle of 72 degrees on one side. On the other side a triangle has angles 58 degrees and c."), a: "c = 50°", w: ["Vertically opposite: 72°", "180 − 72 − 58"] }
      ] },
      { name: "Section C – Quadrilaterals", note: "Work out angle t.", cols: 2, qs: [
        { q: "", svg: quadT(85, 100, 95, 80, ["t", "100°", "95°", null], { exts: [[3, "100°"]] }), a: "t = 85°", w: ["Inside angle: 180 − 100 = 80°", "360 − 100 − 95 − 80"] },
        { q: "ABCD has diagonal AC. Angle DAB = 75°.", svg: quadT(75, 80, 110, 95, [null, "80°", null, "95°"], { diag: [[0, 2]], marks: [[0, 1, 2, "35°", 46], [2, 0, 3, "t", 30]], names: ["A", "B", "C", "D"] }), a: "t = 45°", w: ["Angle BCD = 360 − 75 − 80 − 95 = 110°", "Angle ACB = 180 − 35 − 80 = 65°", "110 − 65"] }
      ] },
      { name: "Section D – Complete the table", note: "Each row is about the same triangle ABC. Angle A and the angle outside the triangle at C (on a straight line with BC extended) are given.", table: { head: ["Angle A", "Angle outside at C", "Angle ACB", "Angle B"], rows: [
        { cells: ["50°", "120°", null, null], ans: [null, null, "60°", "70°"] },
        { cells: ["35°", "110°", null, null], ans: [null, null, "70°", "75°"] },
        { cells: ["62°", "141°", null, null], ans: [null, null, "39°", "79°"] },
        { cells: [null, "100°", null, "45°"], ans: ["55°", null, "80°", null] }
      ] } },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Section A, question 1: find q.", lines: ["q = 180 − 133 = 47°"], a: "q = 86°", w: ["47° is angle p, the bottom right angle. q = 180 − 47 − 47"] },
        { q: "Section B, question 1: find a.", lines: ["a = 180 − 130 − 150 = −100°"], a: "a = 80°", w: ["Angles around a point add up to 360°, not 180°"] },
        { q: "A quadrilateral has angles 95°, 110° and 80°. Find the fourth angle.", lines: ["180 − 95 − 110 − 80 = −105, so it can't exist."], a: "75°", w: ["Angles in a quadrilateral add up to 360°"] }
      ] }
    ],
    ext: { qs: [
      { q: "Two straight lines cross, and a third line makes a triangle. Work out x, then the three angles in the triangle.", svg: triVO(80, 40, { vo: "2x", Y: "x", Z: "x + 20" }, "Two lines cross with an angle of 2x on one side. On the other side a triangle has angles x and x + 20."), a: "x = 40°; the angles are 80°, 40° and 60°", w: ["The angle inside the triangle at the crossing is 2x (vertically opposite)", "2x + x + x + 20 = 180 (angles in a triangle)", "4x = 160, so x = 40"] },
      { q: "ABCD has diagonal AC. AB = BC. Work out angle t.", svg: quadT(65, 100, 115, 80, [null, "100°", "115°", "80°"], { diag: [[0, 2]], marks: [[0, 2, 3, "t", 40]], ticks: [[0, 1], [1, 1]], names: ["A", "B", "C", "D"], label: "Quadrilateral ABCD with diagonal AC. AB and BC are marked equal. Angle B is 100 degrees, angle BCD is 115 degrees and angle D is 80 degrees. t is angle CAD." }), a: "t = 25°", w: ["Triangle ABC is isosceles, so angle BCA = (180 − 100) ÷ 2 = 40°", "Angle ACD = 115 − 40 = 75°", "t = 180 − 80 − 75 = 25° (angles in a triangle)"] }
    ] }
  }
};

// ---------- U826 ----------
const zigTask = zigF(40, 35, { a1: "40°", a2: "35°", x: "x" }, "Two parallel lines. B is on the top line and D on the bottom line. E is between them. BE makes 40 degrees with the top line on the right. DE makes 35 degrees with the bottom line on the right. x is angle BED.");
const zigRef = zigF(38, 57, { a1: "38°", a2: "57°", reflex: "y" }, "Two parallel lines with a point E between them, joined to B on the top line and D on the bottom line. BE makes 38 degrees with the top line and DE makes 57 degrees with the bottom line, both on the right. y is the reflex angle BED.");
const withPar = z => z.svg.replace("</svg>", ln(z.E[0] - 30, z.E[1], 260, z.E[1], { dash: "5 4", w: 1.4 }) + "</svg>");

NOTES.U826 = {
  notes: [
    { h: "Angles on parallel lines" },
    { p: "Parallel lines never meet. They are marked with matching arrows. A line crossing them makes the same four angles at each crossing." },
    { svg: fPair, cap: "Corresponding angles are equal. They are in the same position at each crossing: an F shape." },
    { svg: zPair, cap: "Alternate angles are equal. They are between the parallel lines, on opposite sides of the crossing line: a Z shape." },
    { svg: cPair, cap: "Co-interior angles add up to 180°. They are between the lines, on the same side: a C shape." },
    { h: "1. Corresponding angles" },
    { ex: { q: "Which angle is corresponding to angle b?", svg: letters, w: ["b is upper left at the top crossing", "The angle in the same position at the bottom crossing is **f**"] } },
    { h: "2. Alternate angles" },
    { ex: { q: "Which angle is alternate to angle d?", w: ["d is between the lines, on the right of the crossing line", "The alternate angle is between the lines on the left: **f**"] } },
    { h: "3. Naming a pair of angles" },
    { ex: { q: "Are these pairs corresponding, alternate or vertically opposite? (a) a and c (b) c and g (c) c and e", w: ["(a) Opposite each other at one crossing: **vertically opposite**", "(b) Same position at each crossing: **corresponding**", "(c) Between the lines, opposite sides: **alternate**"] } },
    { h: "4. Vertically opposite, then corresponding" },
    { ex: { q: "Work out angle t. Give a reason for each step.", svg: parallel(70, [["T", "ur", "70°"], ["B", "dl", "t"]], "Parallel lines crossed by a third line. At the top crossing the upper right angle is 70 degrees. t is the lower left angle at the bottom crossing."), w: ["The lower left angle at the top crossing is 70° (vertically opposite angles are equal)", "t **= 70°** (corresponding angles are equal)"] } },
    { h: "5. Straight line, then alternate" },
    { ex: { q: "Work out angle p. Give a reason for each step.", svg: parallel(65, [["T", "ul", "115°"], ["B", "ur", "p"]], "Parallel lines crossed by a third line. At the top crossing the upper left angle is 115 degrees. p is the upper right angle at the bottom crossing."), w: ["The lower left angle at the top crossing is 180 − 115 = 65° (angles on a straight line add up to 180°)", "p **= 65°** (alternate angles are equal)"] } },
    { h: "6. Co-interior angles" },
    { ex: { q: "(a) Use corresponding angles to work out x. (b) What single angle fact could you have used instead?", svg: parallel(66, [["T", "dl", "66°"], ["B", "ul", "x"]], "Parallel lines crossed by a third line. At the top crossing the lower left angle is 66 degrees. x is the upper left angle at the bottom crossing."), w: ["(a) The lower left angle at the bottom crossing is 66° (corresponding angles are equal)", "x = 180 − 66 **= 114°** (angles on a straight line)", "(b) **Co-interior angles add up to 180°**"] } },
    { h: "7. Parallel lines and triangles" },
    { ex: { q: "Work out angle x. Give a reason for each step.", svg: parTri(58, 60, { alt: "58°", ext: "120°", x: "x" }, "Two parallel lines. A is on the top line, B and C on the bottom line, making triangle ABC. At A, the angle between the top line (to the left) and AB is 58 degrees. At C, the angle outside the triangle on the bottom line is 120 degrees. x is angle BAC."), w: ["Angle ABC = 58° (alternate angles are equal)", "Angle ACB = 180 − 120 = 60° (angles on a straight line)", "x = 180 − 58 − 60 **= 62°** (angles in a triangle)"] } },
    { tip: "Name the rule in full: 'alternate angles are equal', not 'Z angles'. Co-interior angles are the only pair that are not equal." }
  ],
  sheet: {
    title: "Angles on Parallel Lines",
    intro: "Give a reason for each step. Diagrams are not drawn accurately.",
    toolkit: ["Corresponding (F): equal      Alternate (Z): equal", "Co-interior (C): add up to 180°      Vertically opposite: equal"],
    sections: [
      { name: "Section A – Finding the pair", note: "Use the diagram.", qs: [
        { q: "Which angle is corresponding to angle p?", svg: letters2, a: "t" },
        { q: "Which angle is corresponding to angle w?", a: "s" },
        { q: "Which angle is alternate to angle s?", a: "u" },
        { q: "Which angle is alternate to angle r?", a: "t" }
      ] },
      { name: "Section B – Name the pair", note: "Use the diagram in Section A. Write corresponding, alternate or vertically opposite.", table: { head: ["Angles", "Type of pair"], rows: [
        { cells: ["p and r", null], ans: [null, "vertically opposite"] },
        { cells: ["q and u", null], ans: [null, "corresponding"] },
        { cells: ["s and u", null], ans: [null, "alternate"] },
        { cells: ["r and v", null], ans: [null, "corresponding"] },
        { cells: ["t and v", null], ans: [null, "vertically opposite"] },
        { cells: ["r and t", null], ans: [null, "alternate"] }
      ] } },
      { name: "Section C – Two steps", note: "Work out each lettered angle. Give a reason for each step.", cols: 2, qs: [
        { q: "", svg: parallel(75, [["T", "ur", "75°"], ["B", "dl", "t"]]), a: "t = 75°", w: ["Vertically opposite, then corresponding"] },
        { q: "", svg: parallel(58, [["T", "ul", "122°"], ["B", "ur", "p"]]), a: "p = 58°", w: ["Straight line: 180 − 122 = 58°", "Then alternate angles"] },
        { q: "", svg: parallel(48, [["T", "dr", "132°"], ["B", "ur", "q"]]), a: "q = 48°", w: ["Straight line: 180 − 132 = 48°", "Then alternate angles"] },
        { q: "", svg: parallel(110, [["T", "dl", "110°"], ["B", "dr", "r"]]), a: "r = 70°", w: ["Corresponding: 110°", "Straight line: 180 − 110"] }
      ] },
      { name: "Section D – Co-interior angles", note: "(a) Use corresponding angles to work out x. (b) Name the single fact you could have used instead.", cols: 2, qs: [
        { q: "", svg: parallel(71, [["T", "dl", "71°"], ["B", "ul", "x"]]), a: "x = 109°; co-interior angles add up to 180°", w: ["Corresponding: 71°", "180 − 71"] },
        { q: "", svg: parallel(124, [["T", "dl", "124°"], ["B", "ul", "x"]]), a: "x = 56°; co-interior angles add up to 180°", w: ["Corresponding: 124°", "180 − 124"] }
      ] },
      { name: "Section E – Parallel lines and triangles", cols: 2, qs: [
        { q: "Work out angle x.", svg: parTri(47, 65, { alt: "47°", ext: "115°", x: "x" }, "Two parallel lines with triangle ABC between them. At A the angle between the top line (to the left) and AB is 47 degrees. Outside the triangle at C on the bottom line the angle is 115 degrees. x is angle BAC."), a: "x = 68°", w: ["Angle ABC = 47° (alternate)", "Angle ACB = 180 − 115 = 65° (straight line)", "180 − 47 − 65 (triangle)"] },
        { q: "Work out angle x. Hint: draw a line through E parallel to the others.", svg: zigTask.svg, a: "x = 75°", w: ["Alternate angles: 40° above the new line and 35° below it", "40 + 35"], asvg: withPar(zigTask) }
      ] },
      { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Section D, question 1: find x.", lines: ["Co-interior angles are equal, so x = 71°."], a: "x = 109°", w: ["Co-interior angles add up to 180°"] },
        { q: "Name the pair of angles in an F shape.", lines: ["Alternate angles"], a: "Corresponding angles", w: ["Alternate angles make a Z shape"] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out the reflex angle y. Give a reason for each step.", svg: zigRef.svg, a: "y = 265°", w: ["Draw a line through E parallel to the others", "Alternate angles: angle BED = 38 + 57 = 95°", "Angles around a point: y = 360 − 95"], asvg: withPar(zigRef) },
      { q: "Use the diagram to prove that the angles in a triangle add up to 180°.", svg: parTri(55, 65, { alt: "a", altR: "b", x: "c", B: "a", C: "b" }, "Triangle ABC between two parallel lines. The base angles are a at B and b at C, and c at A. At A, the angles between the top line and the sides are a on the left and b on the right."), a: "a + b + c = 180°", w: ["The angle a at A equals angle ABC (alternate angles are equal)", "The angle b at A equals angle ACB (alternate angles are equal)", "At A, a, c and b lie on a straight line, so a + c + b = 180°"] }
    ] }
  }
};

// ---------- U329 ----------
// Kite with a vertical line of symmetry: top angle, bottom angle, half-width w. Corners: top, right, bottom, left.
const kitePts = (top, bot, w = 80) => [[0, -w / Math.tan(top / 2 / R2D)], [w, 0], [0, w / Math.tan(bot / 2 / R2D)], [-w, 0]];
const kiteT = [[0, 1], [1, 2], [2, 2], [3, 1]];
// Trapezium ABCD (AB above DC) with AB = BC and diagonal AC. angB = angle ABC, angD = angle ADC.
function isoTrapPts(angB, angD, L = 130) {
  const C = [0, 0], BCD = 180 - angB, B = at(C, 180 - BCD, L), A = [B[0] - L, B[1]], h = -B[1], D = [A[0] - h / Math.tan(angD / R2D), 0];
  return [D, C, B, A];
}
const isoTrap = (angB, angD, labs, marks, label) => drawPoly(isoTrapPts(angB, angD), labs, { par: [[0, 1], [2, 1, 1]], ticks: [[1, 1], [2, 1]], diag: [[3, 1]], marks, names: ["D", "C", "B", "A"], label, max: 300 });

NOTES.U329 = {
  notes: [
    { h: "Angles in quadrilaterals" },
    { key: ["The angles in any quadrilateral add up to 360°."] },
    { table: { head: ["Shape", "Angle facts"], rows: [
      ["Parallelogram", "Opposite angles are equal. Angles next to each other add up to 180°."],
      ["Trapezium", "The two angles between the parallel sides, on the same side, add up to 180° (co-interior)."],
      ["Kite", "One pair of opposite angles is equal: the angles between the unequal sides."]] } },
    { h: "1. Parallelograms" },
    { ex: { q: "Work out angle t.", svg: polyA([71, 109, 71, 109], [160, 90], ["71°", "t", null, null], { par: [[0, 1], [2, 1, 1], [1, 2], [3, 2, 1]], label: "A parallelogram with one angle of 71 degrees and the angle next to it marked t." }), w: ["Angles next to each other in a parallelogram add up to 180° (co-interior angles)", "t = 180 − 71 **= 109°**"] } },
    { h: "2. Trapeziums" },
    { ex: { q: "Work out angles g and h.", svg: polyA([72, 63, 117, 108], [200, 80], ["72°", "63°", "h", "g"], { par: [[0, 1], [2, 1, 1]], label: "A trapezium with parallel top and bottom sides. The bottom angles are 72 and 63 degrees. h is top right and g is top left." }), w: ["g = 180 − 72 **= 108°** (co-interior angles add up to 180°)", "h = 180 − 63 **= 117°** (co-interior angles add up to 180°)"] } },
    { h: "3. Kites, using letters" },
    { p: "Angle WXY means the angle at **X**, between the lines XW and XY. The middle letter is the corner." },
    { ex: { q: "WXYZ is a kite. Calculate angle WXY.", svg: drawPoly(kitePts(120, 70), ["120°", null, "70°", null], { ticks: kiteT, names: ["W", "X", "Y", "Z"], label: "Kite WXYZ with WX = WZ and XY = ZY. Angle W is 120 degrees and angle Y is 70 degrees." }), w: ["The angles at X and Z are equal (kite)", "Angle WXY = (360 − 120 − 70) ÷ 2 **= 85°**"] } },
    { h: "4. Isosceles triangles in a trapezium" },
    { ex: { q: "ABCD is a trapezium with AB parallel to DC, and AB = BC. Calculate angle ACD.", svg: isoTrap(112, 75, [null, null, "112°", null], [[1, 3, 0, "x", 40]], "Trapezium ABCD with AB parallel to DC and diagonal AC. AB and BC are marked equal. Angle ABC is 112 degrees. x is angle ACD."), w: ["Triangle ABC is isosceles, so angle BAC = (180 − 112) ÷ 2 = 34° (base angles are equal)", "x = angle BAC **= 34°** (alternate angles are equal)"] } },
    { tip: "The middle letter tells you the corner. Mark the equal sides and parallel sides on the diagram before you start." }
  ],
  sheet: {
    title: "Using Quadrilateral Properties",
    intro: "Give a reason for each step. Diagrams are not drawn accurately.",
    toolkit: ["Quadrilateral: angles add up to 360°", "Parallel sides: co-interior angles add up to 180°      Kite: one pair of equal angles"],
    sections: [
      { name: "Section A – Parallelograms", note: "Work out the lettered angles.", cols: 2, qs: [
        { q: "", svg: polyA([64, 116, 64, 116], [150, 90], ["64°", "a", "b", null], { par: [[0, 1], [2, 1, 1], [1, 2], [3, 2, 1]] }), a: "a = 116°, b = 64°", w: ["Neighbours add up to 180°", "Opposite angles are equal"] },
        { q: "", svg: polyA([58, 122, 58, 122], [150, 80], [null, null, "58°", "c"], { par: [[0, 1], [2, 1, 1], [1, 2], [3, 2, 1]] }), a: "c = 122°", w: ["180 − 58"] }
      ] },
      { name: "Section B – Trapeziums", note: "Work out the lettered angles.", cols: 2, qs: [
        { q: "", svg: polyA([76, 58, 122, 104], [200, 90], ["76°", "58°", "m", "n"], { par: [[0, 1], [2, 1, 1]] }), a: "m = 122°, n = 104°", w: ["180 − 58", "180 − 76"] },
        { q: "", svg: polyA([90, 67, 113, 90], [180, 100], [" ", "67°", "p", " "], { par: [[0, 1], [2, 1, 1]] }), a: "p = 113°", w: ["180 − 67"] }
      ] },
      { name: "Section C – Kites", cols: 2, qs: [
        { q: "PQRS is a kite. Calculate angle PQR.", svg: drawPoly(kitePts(100, 60), ["100°", null, "60°", null], { ticks: kiteT, names: ["P", "Q", "R", "S"], label: "Kite PQRS with PQ = PS and QR = SR. Angle P is 100 degrees and angle R is 60 degrees." }), a: "100°", w: ["(360 − 100 − 60) ÷ 2"] },
        { q: "KLMN is a kite. Calculate angle LMN.", svg: drawPoly(kitePts(48, 88), ["48°", "112°", null, null], { ticks: kiteT, names: ["K", "L", "M", "N"], label: "Kite KLMN with KL = KN and LM = NM. Angle K is 48 degrees and angle L is 112 degrees." }), a: "88°", w: ["Angle N = angle L = 112° (kite)", "360 − 48 − 112 − 112"] }
      ] },
      { name: "Section D – Isosceles triangles in trapeziums", note: "AB is parallel to DC and AB = BC.", cols: 2, qs: [
        { q: "Calculate angle ACD.", svg: isoTrap(124, 70, [null, null, "124°", null], [[1, 3, 0, "x", 40]], "Trapezium ABCD with AB parallel to DC and diagonal AC. AB = BC. Angle ABC is 124 degrees. x is angle ACD."), a: "28°", w: ["Angle BAC = (180 − 124) ÷ 2 = 28° (isosceles)", "Angle ACD = 28° (alternate)"] },
        { q: "Calculate angle BCD.", svg: isoTrap(106, 70, [null, null, "106°", null], [[1, 3, 0, "37°", 40]], "Trapezium ABCD with AB parallel to DC and diagonal AC. AB = BC. Angle ABC is 106 degrees. Angle ACD is 37 degrees."), a: "74°", w: ["Angle BCA = (180 − 106) ÷ 2 = 37° (isosceles)", "37 + 37 = 74°", "Check: 106 + 74 = 180 (co-interior)"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A parallelogram has an angle of 64°. Find the angle next to it.", lines: ["Opposite angles are equal, so it is 64°."], a: "116°", w: ["Angles next to each other add up to 180°"] },
        { q: "A kite has angles of 100° and 60°, and two equal angles x. Find x.", lines: ["x = (180 − 160) ÷ 2 = 10°"], a: "100°", w: ["Angles in a quadrilateral add up to 360°: (360 − 160) ÷ 2"] },
        { q: "In kite WXYZ, angle W = 130° and angle Y = 50°. Find angle WXY.", lines: ["Angle WXY is the angle at W, so it is 130°."], a: "90°", w: ["WXY is the angle at X (the middle letter)", "(360 − 130 − 50) ÷ 2 = 90°"] }
      ] }
    ],
    ext: { qs: [
      { q: "This kite has angles 2x, x + 50, x − 10 and x + 50. Work out x, then the size of each angle.", svg: drawPoly(kitePts(108, 60, 100), ["2x", "x + 50", "x − 10", "x + 50"], { ticks: kiteT, label: "A kite with top angle 2x, bottom angle x − 10, and side angles x + 50 each." }).replace('class="dg"', 'class="dg big"'), a: "x = 54; 108°, 104°, 44° and 104°", w: ["2x + x − 10 + 2(x + 50) = 360", "5x + 90 = 360, so x = 54"] },
      { q: "ABCD is a trapezium with AB parallel to DC, and AB = BC. Angle DAC = 50°. Calculate angle ADC.", svg: isoTrap(128, 104, [null, null, "128°", null], [[3, 1, 0, "50°", 40]], "Trapezium ABCD with AB parallel to DC and diagonal AC. AB = BC. Angle ABC is 128 degrees. Angle DAC is 50 degrees."), a: "104°", w: ["Angle BAC = (180 − 128) ÷ 2 = 26° (isosceles)", "Angle ACD = 26° (alternate)", "Angle ADC = 180 − 50 − 26 = 104° (triangle ACD)"] }
    ] }
  }
};

// ---------- U427 ----------
const idPent = polyA([100, 120, 95, 110, 115], [120, 95, 105], [null, "a", null, null, null], { exts: [[3, "b"]], reflex: [[4, "c"]], diag: [[0, 2]], marks: [[0, 1, 2, "d", 40]], label: "A pentagon. a is an angle inside at a corner. b is between an extended side and the next side. c is the angle outside the shape at a corner. d is between a side and a diagonal." });
const idHex = polyA([130, 110, 140, 120, 100, 120], [95, 85, 95, 85], [null, "p", null, null, null, null], { exts: [[3, "q"]], reflex: [[5, "r"]], diag: [[0, 3]], marks: [[0, 1, 3, "s", 40]], label: "A hexagon. p is an angle inside at a corner. q is between an extended side and the next side. r is the angle outside the shape at a corner. s is between a side and a diagonal." });
const pent = polyA([100, 120, 95, 110, 115], [110, 90, 100], ["100°", "120°", "95°", "110°", "x"], { label: "A pentagon with angles 100, 120, 95, 110 and x." });
const hex = polyA([130, 110, 140, 120, 100, 120], [90, 80, 90, 80], ["130°", "110°", "140°", "120°", "100°", "x"], { label: "A hexagon with angles 130, 110, 140, 120, 100 and x." });
const extPent = polyA([110, 95, 120, 100, 115], [130, 100, 110], [null, null, null, null, null], { exts: [[0, "70°"], [1, "85°"], [2, "60°"], [3, "80°"], [4, "x"]], label: "A pentagon with every side extended. The exterior angles are 70, 85, 60, 80 degrees and x.", max: 280 });
const extHex = polyA([130, 115, 110, 125, 120, 120], [90, 80, 90, 80], [null, null, null, null, null, null], { exts: [[0, "50°"], [1, "65°"], [2, "70°"], [3, "55°"], [4, "60°"], [5, "x"]], label: "A hexagon with every side extended. The exterior angles are 50, 65, 70, 55, 60 degrees and x.", max: 280 });
const hexSq = (() => { const V = [0, 0], h = [...Array(6)].map((_, i) => at(V, i * 60, 70)), a = h[4], b = h[5], sq = [b, a, [a[0], a[1] + 70], [b[0], b[1] + 70]];
  const s = poly(h) + poly(sq) + mk(b, h[0], sq[3], "x", { r: 22, lr: 16 });
  return fit(s, h.concat(sq), "A regular hexagon with a square joined to its bottom side. x is the angle outside both shapes at the bottom right corner of the hexagon.", 220); })();

NOTES.U427 = {
  notes: [
    { h: "1. Interior and exterior angles" },
    { list: ["An **interior** angle is inside the polygon, between two sides.", "An **exterior** angle is between one side and the next side **extended**.", "At each corner: interior + exterior = 180°."] },
    { ex: { q: "Is each angle interior, exterior or neither?", svg: idPent, w: ["a: **interior**", "b: **exterior** (between an extended side and the next side)", "c: **neither** (it is outside, but no side is extended)", "d: **neither** (it is between a side and a diagonal)"] } },
    { h: "2. Sum of the interior angles" },
    { p: "From one corner, diagonals split a polygon with n sides into **n − 2** triangles." },
    { svg: regular(5, { tris: true, label: "A pentagon split into 3 triangles by diagonals from one corner." }), cap: "5 sides make 3 triangles: 3 × 180 = 540°." },
    { key: ["Sum of interior angles = (n − 2) × 180°"] },
    { ex: { q: "Work out the sum of the interior angles of this polygon.", svg: blob(7, [0, 8, -6, 10, -4, 6, -8], "An irregular polygon with 7 sides."), w: ["It has 7 sides", "(7 − 2) × 180 = 5 × 180 **= 900°**"] } },
    { h: "3. An interior angle in an irregular polygon" },
    { ex: { q: "Work out angle x.", svg: pent, w: ["Sum = (5 − 2) × 180 = 540°", "x = 540 − 100 − 120 − 95 − 110 **= 115°**"] } },
    { h: "4. Interior angles of regular polygons" },
    { ex: { q: "Here is a regular decagon (10 sides). Calculate the interior angle w.", svg: regular(10, { int: "w", ticks: true, label: "A regular decagon with one interior angle marked w." }), w: ["Sum = 8 × 180 = 1440°", "All 10 angles are equal: w = 1440 ÷ 10 **= 144°**"] } },
    { h: "5. Exterior angles of irregular polygons" },
    { key: ["The exterior angles of any polygon add up to 360°."] },
    { ex: { q: "Work out angle x.", svg: extPent, w: ["x = 360 − 70 − 85 − 60 − 80 **= 65°**"] } },
    { h: "6. Exterior angles of regular polygons" },
    { ex: { q: "Work out each exterior angle of a regular 15-sided polygon.", w: ["The 15 exterior angles are equal and add up to 360°", "360 ÷ 15 **= 24°**"] } },
    { h: "7. Number of sides from the exterior angle" },
    { ex: { q: "Each exterior angle of a regular polygon is 40°. How many sides does it have?", w: ["360 ÷ 40 **= 9 sides**"] } },
    { h: "8. Number of sides from the interior angle" },
    { ex: { q: "Each interior angle of a regular polygon is 135°. How many sides does it have?", w: ["Exterior angle = 180 − 135 = 45°", "360 ÷ 45 **= 8 sides**"] } },
    { tip: "For regular polygons, work with the exterior angle: it is always 360 ÷ n. Then interior = 180 − exterior." }
  ],
  sheet: {
    title: "Angles in Polygons",
    intro: "Show your working. Diagrams are not drawn accurately.",
    toolkit: ["Interior sum = (n − 2) × 180°      Exterior angles add up to 360°", "Regular: exterior = 360 ÷ n      interior = 180 − exterior"],
    sections: [
      { name: "Section A – Interior, exterior or neither?", note: "Use the diagram.", svg: idHex, table: { head: ["Angle", "Interior, exterior or neither?"], rows: [
        { cells: ["p", null], ans: [null, "interior"] },
        { cells: ["q", null], ans: [null, "exterior"] },
        { cells: ["r", null], ans: [null, "neither"] },
        { cells: ["s", null], ans: [null, "neither"] }
      ] } },
      { name: "Section B – Sum of the interior angles", cols: 2, qs: [
        { q: "Work out the sum of the interior angles.", svg: blob(6, [0, 10, -8, 6, -6, 8], "An irregular polygon with 6 sides."), a: "720°", w: ["4 × 180"] },
        { q: "Work out the sum of the interior angles.", svg: blob(9, [0, 6, -5, 8, -6, 4, -4, 7, -3], "An irregular polygon with 9 sides."), a: "1260°", w: ["7 × 180"] },
        { q: "A polygon with 12 sides", a: "1800°", w: ["10 × 180"] },
        { q: "A polygon with 20 sides", a: "3240°", w: ["18 × 180"] }
      ] },
      { name: "Section C – Irregular polygons", note: "Work out angle x.", cols: 2, qs: [
        { q: "", svg: pent, a: "115°", w: ["540 − 425"] },
        { q: "", svg: hex, a: "120°", w: ["720 − 600"] }
      ] },
      { name: "Section D – Regular polygons: interior angles", cols: 2, qs: [
        { q: "A regular octagon. Calculate angle a.", svg: regular(8, { int: "a", ticks: true, label: "A regular octagon with one interior angle marked a." }), a: "135°", w: ["1080 ÷ 8"] },
        { q: "A regular dodecagon (12 sides). Calculate angle b.", svg: regular(12, { int: "b", ticks: true, label: "A regular dodecagon with one interior angle marked b." }), a: "150°", w: ["1800 ÷ 12"] }
      ] },
      { name: "Section E – Exterior angles", cols: 2, qs: [
        { q: "Work out angle x.", svg: extHex, a: "60°", w: ["360 − 300"] },
        { q: "Work out each exterior angle of a regular 18-sided polygon.", a: "20°", w: ["360 ÷ 18"] },
        { q: "Work out each exterior angle of a regular 24-sided polygon.", a: "15°", w: ["360 ÷ 24"] }
      ] },
      { name: "Section F – How many sides?", note: "Each polygon is regular.", cols: 2, qs: [
        { q: "Each exterior angle is 30°.", a: "12", w: ["360 ÷ 30"] },
        { q: "Each exterior angle is 72°.", a: "5", w: ["360 ÷ 72"] },
        { q: "Each interior angle is 156°.", a: "15", w: ["Exterior 24°, 360 ÷ 24"] },
        { q: "Each interior angle is 162°.", a: "20", w: ["Exterior 18°, 360 ÷ 18"] }
      ] },
      { name: "Section G – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the sum of the interior angles of a decagon.", lines: ["10 × 180 = 1800°"], a: "1440°", w: ["Use (n − 2) × 180 = 8 × 180"] },
        { q: "Find each interior angle of a regular octagon.", lines: ["360 ÷ 8 = 45°"], a: "135°", w: ["45° is the exterior angle. Interior = 180 − 45"] },
        { q: "Each interior angle of a regular polygon is 120°. How many sides?", lines: ["360 ÷ 120 = 3 sides"], a: "6 sides", w: ["Divide 360 by the exterior angle: 180 − 120 = 60°, 360 ÷ 60"] }
      ] }
    ],
    ext: { qs: [
      { q: "In this regular polygon, each interior angle is 4 times each exterior angle. How many sides does it have?", svg: regular(10, { int: "4x", ext: "x", max: 320, label: "A regular polygon with an interior angle 4x and the exterior angle x next to it." }).replace('class="dg"', 'class="dg big"'), a: "10 sides", w: ["x + 4x = 180 (angles on a straight line)", "x = 36°", "360 ÷ 36 = 10"] },
      { q: "A square is joined to one side of a regular hexagon. Work out angle x.", svg: hexSq.replace('class="dg"', 'class="dg big"'), a: "150°", w: ["Hexagon interior angle = 720 ÷ 6 = 120°", "Square: 90°", "x = 360 − 120 − 90 (angles around a point)"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9A = { mk, mkBig, par, tick, fit, straight, around, tri, cross, parallel, parTri, polyA, drawPoly, polyPts, regular, triVO, triPoint, zigF, withPar, blob, kitePts, kiteT, isoTrap, at };
// ---------- Your turn ----------
const DG = { u: "°" };
const PK3 = ["corresponding", "alternate", "vertically opposite"];
NOTES.U655.t = [
  ["Work out angles q and r.", [["q", 70, DG], ["r", 45, DG]], "Start with the straight line, then use the triangle.", ["q = 180 − 110 = 70° (angles on a straight line)", "r = 180 − 65 − 70 = 45° (angles in a triangle)"], { svg: tri(65, 70, ["65°", "q", "r"], { ext: "110°", label: "Triangle with a left angle of 65 degrees. The base is extended to the right, making an angle of 110 degrees outside. q is the right angle inside, r is the top angle." }) }],
  ["Work out angles a and b.", [["a", 80, DG], ["b", 55, DG]], "Angles around a point add up to 360°.", ["a = 360 − 150 − 130 = 80° (angles around a point)", "b = 180 − 80 − 45 = 55° (angles in a triangle)"], { svg: triPoint(80, 150, 45, { O: "a", r1: "150°", r2: "130°", P: "45°", Q: "b" }, "A triangle with its top corner at a point. Outside the triangle at that point are angles of 150 and 130 degrees. a is the triangle's top angle. The bottom left angle is 45 degrees and the bottom right angle is b.") }],
  ["Work out angle c.", 60, "Vertically opposite angles are equal.", ["The angle inside the triangle at the crossing is 72° (vertically opposite angles are equal)", "c = 180 − 72 − 48 = 60° (angles in a triangle)"], { u: "°", svg: triVO(72, 48, { vo: "72°", Y: "48°", Z: "c" }, "Two straight lines cross. The angle between them on one side is 72 degrees. On the other side, a third line joins them to make a triangle with angles 48 degrees and c.") }],
  ["Work out angle t.", 85, "First find the fourth angle inside the shape.", ["The fourth angle inside is 180 − 100 = 80° (angles on a straight line)", "t = 360 − 100 − 95 − 80 = 85° (angles in a quadrilateral)"], { u: "°", svg: quadT(85, 100, 95, 80, ["t", "100°", "95°", null], { exts: [[3, "100°"]], label: "A quadrilateral with angles t, 100 and 95 degrees. One side is extended at the fourth corner, making 100 degrees outside." }) }],
  ["ABCD is a quadrilateral with diagonal AC. Angle DAB = 75°. Work out angle t.", 40, "Find angle BCD first, then angle ACB.", ["Angle BCD = 360 − 75 − 95 − 100 = 90° (angles in a quadrilateral)", "Angle ACB = 180 − 35 − 95 = 50° (angles in a triangle)", "t = 90 − 50 = 40°"], { u: "°", svg: polyA([75, 95, 90, 100], [170, 128], [null, "95°", null, "100°"], { diag: [[0, 2]], marks: [[0, 1, 2, "35°", 46], [2, 0, 3, "t", 30]], names: ["A", "B", "C", "D"], label: "Quadrilateral ABCD with diagonal AC. Angle A is 75 degrees, angle B is 95, angle D is 100. Angle BAC is 35 degrees. t is angle ACD." }) }]
];
NOTES.U655.g = [["Angles on a straight line add up to [?180]°.", "Angles around a point add up to [?360]°.", "Vertically [?opposite] angles are equal."], ["180", "360", "opposite"]];

NOTES.U826.t = [
  ["Which angle is corresponding to angle r?", "v", "r is lower left at the top crossing. Find the same position at the bottom crossing.", ["r is lower left at the top crossing", "The angle in the same position at the bottom crossing is v"], { svg: letters2, label: "Letter" }],
  ["Which angle is alternate to angle s?", "u", "Alternate angles are between the lines, on opposite sides of the crossing line.", ["s is between the lines, on the right of the crossing line", "The alternate angle is between the lines on the left: u"], { svg: letters2, label: "Letter" }],
  ["Are these pairs corresponding, alternate or vertically opposite?", [["p and r", { pick: PK3, i: 2 }], ["q and u", { pick: PK3, i: 0 }], ["s and u", { pick: PK3, i: 1 }]], "Same position at each crossing: corresponding. Between the lines, opposite sides: alternate.", ["p and r: opposite each other at one crossing, vertically opposite", "q and u: same position at each crossing, corresponding", "s and u: between the lines, opposite sides, alternate"], { svg: letters2 }],
  ["Work out angle t.", 55, "Use vertically opposite angles, then corresponding angles.", ["The lower left angle at the top crossing is 55° (vertically opposite angles are equal)", "t = 55° (corresponding angles are equal)"], { u: "°", svg: parallel(55, [["T", "ur", "55°"], ["B", "dl", "t"]], "Parallel lines crossed by a third line. At the top crossing the upper right angle is 55 degrees. t is the lower left angle at the bottom crossing.") }],
  ["Work out angle p.", 72, "Use angles on a straight line first, then alternate angles.", ["The lower left angle at the top crossing is 180 − 108 = 72° (angles on a straight line add up to 180°)", "p = 72° (alternate angles are equal)"], { u: "°", svg: parallel(72, [["T", "ul", "108°"], ["B", "ur", "p"]], "Parallel lines crossed by a third line. At the top crossing the upper left angle is 108 degrees. p is the upper right angle at the bottom crossing.") }],
  ["Work out x, then choose the single angle fact you could have used instead.", [["x", 122, DG], ["Single fact", { pick: ["Co-interior angles add up to 180°", "Alternate angles are equal", "Vertically opposite angles are equal"], i: 0 }]], "Both angles are between the lines, on the same side.", ["The lower left angle at the bottom crossing is 58° (corresponding angles are equal)", "x = 180 − 58 = 122° (angles on a straight line)", "Co-interior angles add up to 180°"], { svg: parallel(58, [["T", "dl", "58°"], ["B", "ul", "x"]], "Parallel lines crossed by a third line. At the top crossing the lower left angle is 58 degrees. x is the upper left angle at the bottom crossing.") }],
  ["Work out angle x.", 65, "Find angle ABC with alternate angles and angle ACB with a straight line.", ["Angle ABC = 50° (alternate angles are equal)", "Angle ACB = 180 − 115 = 65° (angles on a straight line)", "x = 180 − 50 − 65 = 65° (angles in a triangle)"], { u: "°", svg: parTri(50, 65, { alt: "50°", ext: "115°", x: "x" }, "Two parallel lines. A is on the top line, B and C on the bottom line, making triangle ABC. At A, the angle between the top line (to the left) and AB is 50 degrees. At C, the angle outside the triangle on the bottom line is 115 degrees. x is angle BAC.") }]
];
NOTES.U826.g = [["[?Corresponding] angles are equal: they make an F shape.", "[?Alternate] angles are equal: they make a Z shape.", "Co-interior angles add up to [?180]°: they make a C shape."], ["Corresponding", "Alternate", "180", "360"]];

NOTES.U329.t = [
  ["Work out angle t.", 116, "Angles next to each other in a parallelogram add up to 180°.", ["Co-interior angles add up to 180°", "t = 180 − 64 = 116°"], { u: "°", svg: polyA([64, 116, 64, 116], [160, 90], ["64°", "t", null, null], { par: [[0, 1], [2, 1, 1], [1, 2], [3, 2, 1]], label: "A parallelogram with one angle of 64 degrees and the angle next to it marked t." }) }],
  ["Work out angles g and h.", [["g", 112, DG], ["h", 105, DG]], "Each top angle pairs with the bottom angle below it.", ["g = 180 − 68 = 112° (co-interior angles add up to 180°)", "h = 180 − 75 = 105° (co-interior angles add up to 180°)"], { svg: polyA([68, 75, 105, 112], [200, 80], ["68°", "75°", "h", "g"], { par: [[0, 1], [2, 1, 1]], label: "A trapezium with parallel top and bottom sides. The bottom angles are 68 and 75 degrees. h is top right and g is top left." }) }],
  ["WXYZ is a kite. Calculate angle WXY.", 95, "In a kite, the two angles between the unequal sides are equal.", ["The angles at X and Z are equal (kite)", "Angle WXY = (360 − 110 − 60) ÷ 2 = 95°"], { u: "°", svg: drawPoly(kitePts(110, 60), ["110°", null, "60°", null], { ticks: kiteT, names: ["W", "X", "Y", "Z"], label: "Kite WXYZ with WX = WZ and XY = ZY. Angle W is 110 degrees and angle Y is 60 degrees." }) }],
  ["ABCD is a trapezium with AB parallel to DC, and AB = BC. Calculate angle ACD.", 36, "Triangle ABC is isosceles. Then look for alternate angles.", ["Angle BAC = (180 − 108) ÷ 2 = 36° (base angles are equal)", "x = angle BAC = 36° (alternate angles are equal)"], { u: "°", svg: isoTrap(108, 72, [null, null, "108°", null], [[1, 3, 0, "x", 40]], "Trapezium ABCD with AB parallel to DC and diagonal AC. AB and BC are marked equal. Angle ABC is 108 degrees. x is angle ACD.") }]
];
NOTES.U329.g = [["The angles in any quadrilateral add up to [?360]°.", "In a parallelogram, [?opposite] angles are equal.", "A kite has [?one] pair of equal angles."], ["360", "opposite", "one", "two"]];

const PK = ["interior", "exterior", "neither"];
const idHex2 = polyA([120, 135, 105, 125, 115, 120], [95, 85, 95, 85], [null, null, null, "r", null, null], { exts: [[0, "p"]], reflex: [[2, "q"]], diag: [[2, 5]], marks: [[5, 0, 2, "s", 40]], label: "A hexagon. p is between an extended side and the next side. q is the angle outside the shape at a corner. r is an angle inside at a corner. s is between a side and a diagonal." });
const extHex2 = polyA([125, 110, 130, 115, 120, 120], [90, 80, 90, 80], [null, null, null, null, null, null], { exts: [[0, "55°"], [1, "70°"], [2, "50°"], [3, "65°"], [4, "60°"], [5, "x"]], label: "A hexagon with every side extended. The exterior angles are 55, 70, 50, 65, 60 degrees and x.", max: 280 });
NOTES.U427.t = [
  ["Is each angle interior, exterior or neither?", [["p", { pick: PK, i: 1 }], ["q", { pick: PK, i: 2 }], ["r", { pick: PK, i: 0 }], ["s", { pick: PK, i: 2 }]], "An exterior angle is between an extended side and the next side.", ["p: exterior (between an extended side and the next side)", "q: neither (outside, but no side is extended)", "r: interior", "s: neither (between a side and a diagonal)"], { svg: idHex2 }],
  ["Work out the sum of the interior angles of this polygon.", 1260, "Count the sides, then use (n − 2) × 180.", ["It has 9 sides", "(9 − 2) × 180 = 7 × 180 = 1260°"], { u: "°", svg: blob(9, [0, 6, -5, 8, -4, 5, -7, 4, -3], "An irregular polygon with 9 sides.") }],
  ["Work out angle x.", 105, "A hexagon has 6 sides.", ["Sum = (6 − 2) × 180 = 720°", "x = 720 − 125 − 115 − 135 − 110 − 130 = 105°"], { u: "°", svg: polyA([125, 115, 135, 110, 130, 105], [90, 80, 90, 80], ["125°", "115°", "135°", "110°", "130°", "x"], { label: "A hexagon with angles 125, 115, 135, 110, 130 and x." }) }],
  ["Here is a regular dodecagon (12 sides). Calculate the interior angle w.", 150, "Find the sum first, then share it between 12 equal angles.", ["Sum = 10 × 180 = 1800°", "w = 1800 ÷ 12 = 150°"], { u: "°", svg: regular(12, { int: "w", ticks: true, label: "A regular dodecagon with one interior angle marked w." }) }],
  ["Work out angle x.", 60, "The exterior angles add up to 360°.", ["x = 360 − 55 − 70 − 50 − 65 − 60 = 60°"], { u: "°", svg: extHex2 }],
  ["Work out each exterior angle of a regular 20-sided polygon.", 18, "The exterior angles are equal and add up to 360°.", ["360 ÷ 20 = 18°"], { u: "°" }],
  ["Each exterior angle of a regular polygon is 30°. How many sides does it have?", 12, "How many 30s make 360?", ["360 ÷ 30 = 12 sides"], { u: "sides" }],
  ["Each interior angle of a regular polygon is 156°. How many sides does it have?", 15, "Find the exterior angle first.", ["Exterior angle = 180 − 156 = 24°", "360 ÷ 24 = 15 sides"], { u: "sides" }]
];
NOTES.U427.g = [["The sum of the interior angles of an n-sided polygon is ([?n − 2|n-2|n - 2]) × 180°.", "The exterior angles of any polygon add up to [?360]°.", "An interior angle and its exterior angle add up to [?180]°."], ["n − 2", "360", "180"]];
})();
