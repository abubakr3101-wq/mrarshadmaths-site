// Year 9 Summer: Similarity and Congruence. Style guide: docs/worksheet-style.md
// Shapes are drawn from their real measurements (1 cm = 22 px) unless a caption says otherwise.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, path, rightAngle, ticks, dot } = window.D;
const PEN = "#1d4ed8", R2D = 180 / Math.PI, S = 22;
const f = v => v.toFixed(1);

// ---------- triangle builders (screen coordinates, y down) ----------
const sas = (ab, ac, A, s = S) => [[0, 0], [ab * s, 0], [ac * s * Math.cos(A / R2D), -ac * s * Math.sin(A / R2D)]];
const sss = (ab, bc, ca, s = S) => { const x = (ca * ca + ab * ab - bc * bc) / (2 * ab); return [[0, 0], [ab * s, 0], [x * s, -Math.sqrt(ca * ca - x * x) * s]]; };
const asa = (ab, A, B, s = S) => { const ac = ab * Math.sin(B / R2D) / Math.sin((180 - A - B) / R2D); return sas(ab, ac, A, s); };
const rect = (w, h, s = S) => [[0, 0], [w * s, 0], [w * s, -h * s], [0, -h * s]];
const cen = P => [P.reduce((a, p) => a + p[0], 0) / P.length, P.reduce((a, p) => a + p[1], 0) / P.length];
// Rotate about the centroid by th degrees (clockwise on screen), optionally mirror first.
const turn = (P, th, mirror) => { const c = cen(P), r = th / R2D; return P.map(([x, y]) => { let dx = x - c[0], dy = y - c[1]; if (mirror) dx = -dx; return [c[0] + dx * Math.cos(r) - dy * Math.sin(r), c[1] + dx * Math.sin(r) + dy * Math.cos(r)]; }); };

// Angle arc at V between rays to P and Q (the interior angle), with a label.
function ang(V, P, Q, lab, r = 18) {
  let a1 = Math.atan2(P[1] - V[1], P[0] - V[0]), a2 = Math.atan2(Q[1] - V[1], Q[0] - V[0]);
  let d = ((a2 - a1) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
  if (d > Math.PI) { [a1, a2] = [a2, a1]; d = 2 * Math.PI - d; }
  const p1 = [V[0] + r * Math.cos(a1), V[1] + r * Math.sin(a1)], p2 = [V[0] + r * Math.cos(a1 + d), V[1] + r * Math.sin(a1 + d)];
  let s = `<path d="M${f(p1[0])},${f(p1[1])} A${r},${r} 0 0 1 ${f(p2[0])},${f(p2[1])}" fill="none" stroke="${PEN}" stroke-width="1.6"/>`;
  if (lab) { const m = a1 + d / 2, R = r + 8 + lab.length * 3.2; s += t(V[0] + R * Math.cos(m), V[1] + R * Math.sin(m), lab, { size: 13, b: lab.length === 1 }); }
  return s;
}
// A polygon with side labels outside, angle marks inside, vertex names, right angles and equal-side ticks.
// sides[i] labels pts[i] → pts[i+1]. angs[i], names[i], right (indices), ticks [[i, n]].
function shape(P, o = {}) {
  const n = P.length, c = cen(P);
  let s = poly(P, { fill: o.fill || "rgba(29,78,216,0.08)" });
  (o.ticks || []).forEach(([i, k]) => s += ticks(...P[i], ...P[(i + 1) % n], k));
  (o.right || []).forEach(i => { const V = P[i], A = P[(i + n - 1) % n], B = P[(i + 1) % n], u = [A[0] - V[0], A[1] - V[1]], v = [B[0] - V[0], B[1] - V[1]], lu = Math.hypot(...u), lv = Math.hypot(...v); s += rightAngle(V[0], V[1], [u[0] / lu, u[1] / lu], [v[0] / lv, v[1] / lv], 10); });
  (o.angs || []).forEach((lab, i) => { if (lab) s += ang(P[i], P[(i + n - 1) % n], P[(i + 1) % n], lab === "•" ? "" : lab, o.r || 18); });
  (o.sides || []).forEach((lab, i) => {
    if (!lab) return;
    const p = P[i], q = P[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    let nx = -(q[1] - p[1]), ny = q[0] - p[0]; const L = Math.hypot(nx, ny); nx /= L; ny /= L;
    if ((m[0] - c[0]) * nx + (m[1] - c[1]) * ny < 0) { nx = -nx; ny = -ny; }
    const off = 9 + Math.abs(nx) * lab.length * 3.6 + Math.abs(ny) * 3;
    s += t(m[0] + nx * off, m[1] + ny * off, lab, { size: 14, b: lab.length === 1 });
  });
  (o.names || []).forEach((nm, i) => { if (!nm) return; const V = P[i], dx = V[0] - c[0], dy = V[1] - c[1], L = Math.hypot(dx, dy); s += t(V[0] + dx / L * 14, V[1] + dy / L * 14, nm, { size: 15, b: true }); });
  if (o.title) s += t(c[0], c[1] + 4, o.title, { size: 15, b: true });
  return s;
}
// Lay shapes out left to right, bottoms lined up. parts: [[pts, opts], ...]
function row(parts, label, max, gap = 70) {
  let x = 0, s = "", all = [];
  parts.forEach(([P, o]) => {
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]), dx = x - Math.min(...xs), dy = -Math.max(...ys);
    const Q = P.map(([a, b]) => [a + dx, b + dy]);
    s += shape(Q, o); all = all.concat(Q); x = Math.max(...Q.map(p => p[0])) + gap;
  });
  const xs = all.map(p => p[0]), ys = all.map(p => p[1]), pad = 34, x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad;
  return svg(Math.max(...xs) - x0 + pad, Math.max(...ys) - y0 + pad, `<g transform="translate(${f(-x0)},${f(-y0)})">${s}</g>`, label, max || 360);
}
const one = (P, o, label, max) => row([[P, o]], label, max || 240);
// A triangle with a line parallel to its base: AD along AB, DE parallel to BC.
function nested(AD, AB, labs, label) {
  const A = [70, 0], B = [0, 150], C = [180, 150], k = AD / AB, D = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k], E = [A[0] + (C[0] - A[0]) * k, A[1] + (C[1] - A[1]) * k];
  let s = poly([A, B, C], { fill: "rgba(29,78,216,0.08)" }) + ln(...D, ...E);
  const par = (p, q, n) => { const m = [p[0] + (q[0] - p[0]) * 0.3, p[1] + (q[1] - p[1]) * 0.3]; let o = ""; for (let i = 0; i < n; i++) { const c = [m[0] + (i - (n - 1) / 2) * 7, m[1]]; o += path(`M${f(c[0] - 6)},${f(c[1] - 5)} L${f(c[0])},${f(c[1])} L${f(c[0] - 6)},${f(c[1] + 5)}`, { w: 1.6 }); } return o; };
  s += par(D, E, 1) + par(B, C, 1);
  [[A, "A", 0, -14], [B, "B", -12, 8], [C, "C", 12, 8], [D, "D", -14, 0], [E, "E", 14, 0]].forEach(([p, n, dx, dy]) => s += t(p[0] + dx, p[1] + dy, n, { size: 15, b: true }));
  const side = (p, q, lab, dx, dy) => lab ? t((p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2 + dy, lab, { size: 14 }) : "";
  s += side(A, D, labs.AD, -26, 0) + side(D, B, labs.DB, -26, 0) + side(D, E, labs.DE, 0, -11) + side(B, C, labs.BC, 0, 16) + side(A, E, labs.AE, 26, 0) + side(E, C, labs.EC, 26, 0);
  return svg(260, 210, `<g transform="translate(40,30)">${s}</g>`, label, 260);
}
// Two similar triangles meeting at C (an hourglass), AB parallel to DE.
function hourglass(labs, label) {
  const A = [10, 24], B = [100, 24], C = [70, 92], k = 2.5, E = [C[0] + k * (C[0] - A[0]), C[1] + k * (C[1] - A[1])], D = [C[0] + k * (C[0] - B[0]), C[1] + k * (C[1] - B[1])];
  let s = poly([A, B, C], { fill: "rgba(29,78,216,0.08)" }) + poly([C, D, E], { fill: "rgba(29,78,216,0.08)" });
  const par = (p, q) => { const m = [(p[0] + q[0]) / 2, p[1]]; return path(`M${f(m[0] - 6)},${f(m[1] - 5)} L${f(m[0])},${f(m[1])} L${f(m[0] - 6)},${f(m[1] + 5)}`, { w: 1.6 }); };
  s += par(A, B) + par(D, E);
  [[A, "A", -12, -8], [B, "B", 12, -8], [C, "C", 16, 0], [D, "D", -12, 10], [E, "E", 12, 10]].forEach(([p, n, dx, dy]) => s += t(p[0] + dx, p[1] + dy, n, { size: 15, b: true }));
  const mid = (p, q, dx, dy, lab) => lab ? t((p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2 + dy, lab, { size: 14 }) : "";
  s += mid(A, B, 0, -12, labs.AB) + mid(A, C, -24, 4, labs.AC) + mid(B, C, 26, 0, labs.BC) + mid(C, E, 30, 0, labs.CE) + mid(C, D, -26, 0, labs.CD) + mid(D, E, 0, 16, labs.DE);
  return svg(330, 300, `<g transform="translate(60,4)">${s}</g>`, label, 360);
}
// Space to draw a construction.
const box = (w = 320, h = 200) => svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="none" stroke="#000" stroke-width="1.2"/>`, "A box to draw in.", w);

// ---------- similarity ----------
// Pairs for the congruence tests (side labels follow pts[0]→pts[1]→pts[2]→pts[0]).
const pSSS = sss(6, 7, 5, 20), pSAS = sas(6, 8, 50, 18), pASA = asa(9, 40, 70, 17), pRHS = [[0, 0], [6 * 17, 0], [0, -8 * 17]];
const pair = (P, o1, o2, th, mir, label) => row([[P, o1], [turn(P, th, mir), o2]], label, 400, 60);
// Construction drawings: base AB, arcs or angle marks, and the finished triangle.
function conSSS(ab, bc, ca, labs) {
  const P = sss(ab, bc, ca), [A, B, C] = P, aA = Math.atan2(C[1] - A[1], C[0] - A[0]), aB = Math.atan2(C[1] - B[1], C[0] - B[0]), rA = ca * S, rB = bc * S, w = 0.22;
  const arcAt = (O, r, a) => `<path d="M${f(O[0] + r * Math.cos(a - w))},${f(O[1] + r * Math.sin(a - w))} A${f(r)},${f(r)} 0 0 1 ${f(O[0] + r * Math.cos(a + w))},${f(O[1] + r * Math.sin(a + w))}" fill="none" stroke="${PEN}" stroke-width="1.4"/>`;
  let s = arcAt(A, rA, aA) + arcAt(B, rB, aB);
  return { s, P, o: { sides: labs, names: ["A", "B", "C"], fill: "none" } };
}
const drawCon = (c, label) => { const all = c.P, xs = all.map(p => p[0]), ys = all.map(p => p[1]), pad = 36, x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad;
  return svg(Math.max(...xs) - x0 + pad, Math.max(...ys) - y0 + pad, `<g transform="translate(${f(-x0)},${f(-y0)})">${c.s}${shape(c.P, c.o)}</g>`, label, Math.min(320, Math.max(...xs) - x0 + pad)); };
const sssFig = (ab, bc, ca) => drawCon(conSSS(ab, bc, ca, [`${ab} cm`, `${bc} cm`, `${ca} cm`]), `Triangle ABC constructed with AB ${ab} cm, BC ${bc} cm and CA ${ca} cm, with the arcs left showing.`);
const sasFig = (ab, ac, A) => drawCon({ s: "", P: sas(ab, ac, A), o: { sides: [`${ab} cm`, "", `${ac} cm`], angs: [`${A}°`, "", ""], names: ["A", "B", "C"], fill: "none" } }, `Triangle ABC with AB ${ab} cm, AC ${ac} cm and angle A ${A} degrees.`);
const asaFig = (ab, A, B) => drawCon({ s: "", P: asa(ab, A, B), o: { sides: [`${ab} cm`, "", ""], angs: [`${A}°`, `${B}°`, ""], names: ["A", "B", "C"], fill: "none" } }, `Triangle ABC with AB ${ab} cm and angles of ${A} and ${B} degrees at A and B.`);
const big = s => s.replace('class="dg"', 'class="dg big"');

// ---------- shapes on squared paper (grid units, y down) ----------
const nrm = P => { const mx = Math.min(...P.map(p => p[0])), my = Math.min(...P.map(p => p[1])); return P.map(([x, y]) => [x - mx, y - my]); };
const gr = (w, h) => [[0, 0], [w, 0], [w, h], [0, h]];
const rt = (w, h) => [[0, 0], [0, h], [w, h]];                       // right angle bottom left
const r90 = P => nrm(P.map(([x, y]) => [-y, x]));                    // quarter turn
const r180 = P => r90(r90(P)), r270 = P => r90(r90(r90(P)));
const fx = P => nrm(P.map(([x, y]) => [-x, y]));                     // flip left-right
const kk = (P, sx, sy = sx) => nrm(P).map(([x, y]) => [x * sx, y * sy]);
const at = (P, x, y) => nrm(P).map(([a, b]) => [a + x, b + y]);
const TRAP = [[0, 0], [1, 0], [2, 3], [0, 3]];                       // right trapezium
const PARA = [[1, 0], [3, 0], [2, 2], [0, 2]];                       // parallelogram
const LL = [[0, 0], [1, 0], [1, 2], [3, 2], [3, 3], [0, 3]];         // L shape, arms 3 and 3
function inside(P, x, y) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; }
function labelAt(P) { // the point deepest inside the shape
  let best = cen(P), bd = -1; const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  for (let x = Math.min(...xs); x <= Math.max(...xs); x += 0.125) for (let y = Math.min(...ys); y <= Math.max(...ys); y += 0.125) {
    if (!inside(P, x, y)) continue;
    let d = 1e9; for (let i = 0; i < P.length; i++) { const [ax, ay] = P[i], [bx, by] = P[(i + 1) % P.length], L2 = (bx - ax) ** 2 + (by - ay) ** 2, u = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / L2)); d = Math.min(d, Math.hypot(x - ax - u * (bx - ax), y - ay - u * (by - ay))); }
    if (d > bd + 1e-9) { bd = d; best = [x, y]; }
  }
  return best;
}
function sqgrid(ox, oy, c, r, u) { let s = ""; for (let i = 0; i <= c; i++) s += ln(ox + i * u, oy, ox + i * u, oy + r * u, { c: "#c9d6f0", w: 1 }); for (let j = 0; j <= r; j++) s += ln(ox, oy + j * u, ox + c * u, oy + j * u, { c: "#c9d6f0", w: 1 }); return s; }
const gshape = (P, lab, ox, oy, u) => { const Q = P.map(([x, y]) => [ox + x * u, oy + y * u]), L = labelAt(P); return poly(Q, { fill: "rgba(29,78,216,0.10)" }) + (lab ? t(ox + L[0] * u, oy + L[1] * u + 5, lab, { size: 14, b: true }) : ""); };
// ref: [shape, label] on its own small grid (or null). items: [[shape placed with at(), label], ...] on a cols × rows grid.
function gpick(ref, items, cols, rows, label, o = {}) {
  const u = o.u || 19; let s = "", x2 = 0;
  if (ref) {
    const R = nrm(ref[0]), rw = Math.max(...R.map(p => p[0])) + 2, rh = Math.max(...R.map(p => p[1])) + 2, oy = Math.max(0, Math.round((rows - rh) / 2)) * u;
    s += sqgrid(0, oy, rw, rh, u) + gshape(at(R, 1, 1), ref[1], 0, oy, u); x2 = rw * u + 34;
  }
  s += sqgrid(x2, 0, cols, rows, u); items.forEach(([P, lab]) => s += gshape(P, lab, x2, 0, u));
  const W = x2 + cols * u + 2, H = Math.max(rows * u, ref ? (Math.max(...nrm(ref[0]).map(p => p[1])) + 2) * u : 0) + 2;
  return svg(W, H, `<g transform="translate(1,1)">${s}</g>`, label, o.max ? Math.max(o.max, W * 1.3) : W);
}

// Right-angled triangle construction (RHS): perpendicular at A, then an arc of the hypotenuse from B.
function conRHS(base, hyp) {
  const h = Math.sqrt(hyp * hyp - base * base), A = [0, 0], B = [base * S, 0], C = [0, -h * S], P = [A, B, C], d = 1.6 * S, w = 0.2;
  const arc = (O, r, a, ww = w) => `<path d="M${f(O[0] + r * Math.cos(a - ww))},${f(O[1] + r * Math.sin(a - ww))} A${f(r)},${f(r)} 0 0 1 ${f(O[0] + r * Math.cos(a + ww))},${f(O[1] + r * Math.sin(a + ww))}" fill="none" stroke="${PEN}" stroke-width="1.4"/>`;
  let s = ln(-2.4 * S, 0, 0, 0, { w: 1.2 }) + arc(A, d, 0, 0.35) + arc(A, d, Math.PI, 0.35);
  const top = [0, -2.6 * S], r2 = Math.hypot(d, 2.6 * S);
  s += arc([-d, 0], r2, Math.atan2(top[1], d)) + arc([d, 0], r2, Math.atan2(top[1], -d));
  s += ln(0, 0, 0, Math.min(C[1], top[1]) - 0.8 * S, { w: 1.2 }) + arc(B, hyp * S, Math.atan2(C[1] - B[1], C[0] - B[0]));
  return { s, P, o: { sides: [`${base} cm`, `${hyp} cm`, ""], names: ["A", "B", "C"], right: [0], fill: "none" } };
}
const rhsFig = (b, hy) => drawCon(conRHS(b, hy), `A right-angled triangle with base ${b} cm and hypotenuse ${hy} cm, constructed with compasses. The arcs are left showing.`);
const eqFig = a => drawCon(conSSS(a, a, a, [`${a} cm`, `${a} cm`, `${a} cm`]), `An equilateral triangle with sides of ${a} cm, constructed with compasses.`);
// A sketch (not to scale) for construction questions.
const sketch = (P, o, label) => one(P, Object.assign({ fill: "rgba(29,78,216,0.06)" }, o), label, 230);
// Two shapes with lengths labelled (not drawn to scale). P is a polygon in px with y up.
const two = (A, oa, B, ob, label, max = 420) => row([[A, oa], [B, ob]], label, max, 80);
const trapz = (s) => [[0, 0], [3 * s, 0], [3 * s, 2 * s], [1.2 * s, 2 * s]];
const kite = s => [[0, 0], [2.2 * s, -0.6 * s], [3 * s, 1.4 * s], [0.6 * s, 1.6 * s]];

// =====================================================================
NOTES.U551 = {
  notes: [
    { h: "What similar means" },
    { p: "Two shapes are **similar** if one is an enlargement of the other. Every length is multiplied by the same **scale factor**, and the angles stay the same." },
    { svg: gpick(null, [[at(gr(3, 2), 1, 1), "P"], [at(gr(6, 4), 5, 1), "A"], [at(gr(5, 4), 12, 1), "B"]], 18, 6, "Rectangle P is 3 by 2. Rectangle A is 6 by 4. Rectangle B is 5 by 4.", { max: 420 }), cap: "A is similar to P: 3 × 2 = 6 and 2 × 2 = 4. B is not: 5 ÷ 3 and 4 ÷ 2 are different." },
    { key: ["Similar shapes: every length × the same scale factor", "The angles do not change", "A similar shape can be rotated or reflected"] },
    { steps: ["Find a side on the shape and the matching side on the other shape.", "Divide to find the scale factor.", "Check that every other pair of matching sides gives the same scale factor."] },
    { ex: { q: "Which shape is similar to shape T?", svg: gpick([TRAP, "T"], [[at(kk(TRAP, 2), 1, 1), "A"], [at(kk(TRAP, 2, 1), 6, 1), "B"]], 11, 8, "T is a trapezium 1 then 2 squares wide and 3 tall. A is 2 then 4 wide and 6 tall. B is 2 then 4 wide and 3 tall.", { max: 330 }), w: ["A: 1 → 2, 2 → 4, 3 → 6. Every length × 2", "B: the widths × 2 but the height × 1", "**A**"] } },
    { ex: { q: "Which triangle is similar to K? (The shapes may be rotated.)", svg: gpick([rt(3, 2), "K"], [[at(r90(rt(6, 4)), 1, 1), "A"], [at(rt(6, 3), 6, 2), "B"]], 13, 8, "K is a right-angled triangle 3 wide and 2 tall. A is rotated: 4 wide and 6 tall. B is 6 wide and 3 tall.", { max: 360 }), w: ["Match the long side with the long side", "A: 3 → 6 and 2 → 4, both × 2", "B: 3 → 6 is × 2 but 2 → 3 is × 1.5", "**A**"] } },
    { ex: { q: "Which shapes are similar to shape R?", svg: gpick([PARA, "R"], [[at(fx(PARA), 1, 1), "A"], [at(kk(PARA, 2), 6, 1), "B"], [at(kk(PARA, 1, 2), 14, 1), "C"]], 18, 6, "R is a parallelogram 3 wide and 2 tall. A is R reflected. B is R doubled. C is R stretched upwards only.", { max: 420 }), w: ["A is R reflected, the same size: scale factor 1. It is similar, and also **congruent**", "B: every length × 2", "C: only the height is doubled", "**A and B**"] } },
    { tip: "Adding the same amount to every side does not make a similar shape: a 3 by 2 rectangle and a 5 by 4 rectangle are not similar. When a shape is rotated, match the long side with the long side." }
  ],
  sheet: {
    title: "Understanding Similarity",
    intro: "Check that every length is multiplied by the same scale factor.",
    toolkit: ["Similar: every length × the same scale factor, the angles are the same", "Similar shapes can be rotated or reflected"],
    sections: [
      { name: "Section A – Fluency", note: "The shapes are the same way round.", qs: [
        { q: "Which rectangle is similar to rectangle P?", svg: big(gpick([gr(2, 3), "P"], [[at(gr(4, 5), 1, 1), "A"], [at(gr(4, 6), 6, 1), "B"], [at(gr(3, 4), 11, 1), "C"], [at(gr(6, 7), 15, 1), "D"], [at(gr(1, 2), 11, 6), "E"]], 22, 9, "P is 2 wide and 3 tall. A is 4 by 5, B is 4 by 6, C is 3 by 4, D is 6 by 7 and E is 1 by 2 (width by height).")), a: "B", w: ["B: 2 × 2 = 4 and 3 × 2 = 6"] },
        { q: "Which triangle is similar to triangle T?", svg: big(gpick([rt(2, 3), "T"], [[at(rt(3, 4), 1, 1), "A"], [at(rt(6, 4), 5, 1), "B"], [at(rt(4, 5), 12, 1), "C"], [at(rt(4, 6), 17, 1), "D"], [at(rt(2, 2), 5, 6), "E"]], 22, 9, "T is a right-angled triangle 2 wide and 3 tall. A is 3 by 4, B is 6 by 4, C is 4 by 5, D is 4 by 6 and E is 2 by 2 (width by height).")), a: "D", w: ["D: 2 × 2 = 4 and 3 × 2 = 6"] }
      ] },
      { name: "Section B – Complete the table", note: "Rectangle P is 3 cm wide and 2 cm tall. Is each rectangle similar to P?", table: { head: ["Width", "Height", "Width ÷ 3", "Height ÷ 2", "Similar to P?"], rows: [
        { cells: ["6 cm", "4 cm", null, null, null], ans: [null, null, "2", "2", "Yes"] },
        { cells: ["9 cm", "5 cm", null, null, null], ans: [null, null, "3", "2.5", "No"] },
        { cells: ["12 cm", "8 cm", null, null, null], ans: [null, null, "4", "4", "Yes"] },
        { cells: ["15 cm", "8 cm", null, null, null], ans: [null, null, "5", "4", "No"] },
        { cells: ["7.5 cm", "5 cm", null, null, null], ans: [null, null, "2.5", "2.5", "Yes"] },
        { cells: ["1.5 cm", "1 cm", null, null, null], ans: [null, null, "0.5", "0.5", "Yes"] }
      ] } },
      { name: "Section C – Reflected and rotated shapes", qs: [
        { q: "Which shape is similar to shape T? Some shapes are reflected.", svg: big(gpick([TRAP, "T"], [[at(kk(TRAP, 1, 2), 1, 1), "A"], [at(fx(kk(TRAP, 2, 1)), 4, 1), "B"], [at(fx(kk(TRAP, 2)), 10, 1), "C"], [at(fx(kk(TRAP, 3, 2)), 15, 1), "D"]], 22, 8, "T is a trapezium 1 then 2 wide and 3 tall. A is 1 then 2 wide and 6 tall. B is reflected, 2 then 4 wide and 3 tall. C is reflected, 2 then 4 wide and 6 tall. D is reflected, 3 then 6 wide and 6 tall.")), a: "C", w: ["C is T reflected, with 1 → 2, 2 → 4 and 3 → 6: all × 2"] },
        { q: "Which triangle is similar to triangle K? Some shapes are rotated.", svg: big(gpick([rt(3, 2), "K"], [[at(r90(rt(4, 3)), 1, 1), "A"], [at(r180(rt(5, 3)), 5, 1), "B"], [at(r90(rt(6, 4)), 11, 1), "C"], [at(r270(rt(6, 2)), 16, 1), "D"], [at(r180(rt(3, 3)), 6, 5), "E"]], 19, 9, "K is a right-angled triangle 3 wide and 2 tall. A, B, C, D and E are right-angled triangles in different rotated positions.")), a: "C", w: ["C is rotated: its sides are 6 and 4", "3 × 2 = 6 and 2 × 2 = 4"] }
      ] },
      { name: "Section D – More than one", qs: [
        { q: "Which shapes are similar to shape R? Which one is also congruent to R?", svg: big(gpick([PARA, "R"], [[at(kk(PARA, 2), 1, 1), "A"], [at(fx(PARA), 8, 1), "B"], [at(kk(PARA, 2, 1), 12, 1), "C"], [at(r90(kk(PARA, 1, 2)), 9, 4), "D"]], 19, 8, "R is a parallelogram 3 wide and 2 tall. A is 6 by 4. B is R reflected. C is 6 wide and 2 tall. D is rotated, 4 wide and 3 tall.")), a: "A and B are similar. B is also congruent", w: ["A: every length × 2", "B: R reflected, scale factor 1, so it is congruent too", "C and D are stretched in one direction only"] },
        { q: "Write down all the triangles that are similar to triangle W.", svg: big(gpick([rt(4, 2), "W"], [[at(r180(rt(8, 4)), 1, 1), "A"], [at(r90(rt(6, 3)), 10, 1), "B"], [at(fx(rt(4, 2)), 14, 1), "C"], [at(rt(4, 4), 14, 4), "D"], [at(r90(rt(6, 4)), 19, 1), "E"]], 24, 9, "W is a right-angled triangle 4 wide and 2 tall. A, B, C, D and E are right-angled triangles, some rotated or reflected.")), a: "A, B and C", w: ["A: 8 and 4, scale factor 2", "B: 6 and 3, scale factor 1.5", "C: W reflected, scale factor 1 (also congruent)", "D: 4 and 4, E: 6 and 4, not similar"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Rectangle P is 4 cm by 2 cm. Is a 6 cm by 4 cm rectangle similar to P?", lines: ["Yes, because I added 2 cm to both sides."], a: "No", w: ["Similar means multiply, not add", "6 ÷ 4 = 1.5 but 4 ÷ 2 = 2"] },
        { q: "Shape B is shape A rotated 180° and made 3 times as big. Are A and B similar?", lines: ["No, B has been rotated, so it is a different shape."], a: "Yes, with scale factor 3", w: ["Rotating or reflecting does not change the shape"] }
      ] }
    ],
    ext: { qs: [
      { q: "Are all squares similar? Are all rectangles similar? Explain.", a: "All squares are similar. Rectangles are not always similar", w: ["Any square is another square × a scale factor", "A 1 by 2 and a 1 by 3 rectangle are not similar"] },
      { q: "Rectangle A is 4 cm by 6 cm. Which of these rectangles are similar to A: 2 by 3, 6 by 8, 10 by 15, 9 by 6?", a: "2 by 3, 10 by 15 and 9 by 6", w: ["2 by 3: × 0.5. 10 by 15: × 2.5", "9 by 6 is 6 by 9 rotated: × 1.5", "6 by 8: 6 ÷ 4 = 1.5 but 8 ÷ 6 ≠ 1.5"] },
      { q: "Show that a 5 cm by 12 cm rectangle and a 7.5 cm by 18 cm rectangle are similar.", a: "Both sides × 1.5", w: ["7.5 ÷ 5 = 1.5 and 18 ÷ 12 = 1.5"] },
      { q: "A photo 3 cm by 5 cm has a border 1 cm wide all the way round. Are the photo and the outer rectangle similar? Explain.", svg: gpick(null, [[at(gr(5, 7), 1, 1), ""], [at(gr(3, 5), 2, 2), "photo"]], 7, 9, "A 3 by 5 photo inside a 5 by 7 frame, with a border 1 square wide.", { max: 160 }), a: "No", w: ["Outer rectangle: 5 cm by 7 cm", "5 ÷ 3 = 1.67 but 7 ÷ 5 = 1.4: the scale factors are different"] }
    ] }
  }
};

// Shapes for U578, drawn in proportion only roughly ("not drawn accurately").
const nda = "Not drawn accurately.";
const RA = (w, h, s) => rect(w, h, s);
NOTES.U578 = {
  notes: [
    { h: "Scale factor" },
    { p: "If shape B is similar to shape A, every length on B = the matching length on A × the **scale factor**." },
    { key: ["Length on B = length on A × scale factor", "Scale factor = length on B ÷ matching length on A"] },
    { ex: { q: "The rectangles are similar. The sides of T are 3 times as long as the sides of S. Find the height h of T.", svg: two(RA(3.5, 1, 26), { sides: ["7 cm", "2 cm", "", ""], title: "S" }, RA(3.5, 1.6, 52), { sides: ["21 cm", "h", "", ""], title: "T" }, "Rectangle S is 7 cm by 2 cm. Rectangle T is 21 cm wide with height h. " + nda, 380), w: ["h = matching side on S × scale factor", "h = 2 × 3", "**h = 6 cm**"] } },
    { ex: { q: "Shapes A and B are similar. Find the scale factor from A to B.", svg: two(trapz(22), { sides: ["6 m", "4 m", "", ""], title: "A" }, trapz(46), { sides: ["30 m", "", "", ""], title: "B" }, "Trapezium A has a 6 m base and a 4 m side. Trapezium B has a 30 m base. " + nda, 380), w: ["6 × scale factor = 30", "scale factor = 30 ÷ 6", "**5**"] } },
    { ex: { q: "Shapes A and B are similar. Find x on the smaller shape A.", svg: two(trapz(18), { sides: ["x", "3 cm", "", ""], title: "A" }, trapz(54), { sides: ["20 cm", "12 cm", "", ""], title: "B" }, "Trapezium A has base x and side 3 cm. Trapezium B has base 20 cm and side 12 cm. " + nda, 380), w: ["12 × scale factor = 3, so scale factor = {1/4}", "x = 20 × {1/4}", "**x = 5 cm**"] } },
    { h: "Similar triangles" },
    { p: "In similar triangles the matching angles are equal. The side opposite an angle matches the side opposite the same angle in the other triangle." },
    { ex: { q: "The triangles are similar. Find x.", svg: two(asa(6, 50, 60, 20), { sides: ["6 mm", "4.9 mm", ""], angs: ["50°", "60°", "70°"] }, turn(asa(6, 50, 60, 30), 200, true), { sides: ["12 mm", "x", ""], angs: ["50°", "60°", "70°"] }, "Two similar triangles with angles 50, 60 and 70 degrees. The small one has 6 mm opposite 70 degrees and 4.9 mm opposite 50 degrees. The big one has 12 mm opposite 70 degrees and x opposite 50 degrees.", 440), w: ["6 mm and 12 mm are both opposite 70°", "6 × scale factor = 12, so scale factor = 2", "x = 4.9 × 2 = **9.8 mm**"] } },
    { h: "A triangle inside a triangle" },
    { ex: { q: "DE is parallel to BC. AD = 4 cm, AB = 12 cm and DE = 3 cm. Find BC.", svg: nested(4, 12, { AD: "4 cm", DE: "3 cm", BC: "x" }, "Triangle ABC with D on AB and E on AC. DE is parallel to BC."), w: ["Triangles ADE and ABC are similar", "4 × scale factor = 12, so scale factor = 3", "BC = 3 × 3 = **9 cm**"] } },
    { tip: "Always divide new ÷ old. For a triangle inside a triangle, use the whole side AB, not just DB." }
  ],
  sheet: {
    title: "Missing Sides in Similar Shapes",
    intro: "Find the scale factor first. Diagrams are not drawn accurately.",
    toolkit: ["Length on B = length on A × scale factor", "Scale factor = length on B ÷ matching length on A"],
    sections: [
      { name: "Section A – Fluency", qs: [
        { q: "The rectangles are similar. The sides of T are 4 times as long as the sides of S. Find h.", svg: two(RA(3, 1, 26), { sides: ["5 cm", "2 cm", "", ""], title: "S" }, RA(3, 1.4, 56), { sides: ["20 cm", "h", "", ""], title: "T" }, "Rectangle S is 5 cm by 2 cm. Rectangle T is 20 cm by h. " + nda, 380), a: "8 cm", w: ["2 × 4"] },
        { q: "Shape B is an enlargement of shape A with scale factor 6. A side on A is 2.5 cm. How long is the matching side on B?", a: "15 cm", w: ["2.5 × 6"] },
        { q: "Shapes A and B are similar. Find the scale factor from A to B.", svg: two(trapz(22), { sides: ["3 m", "4 m", "", ""], title: "A" }, trapz(50), { sides: ["21 m", "28 m", "", ""], title: "B" }, "Trapezium A has a 3 m base and a 4 m side. Trapezium B has a 21 m base and a 28 m side. " + nda, 380), a: "7", w: ["4 × scale factor = 28"] },
        { q: "Shapes A and B are similar. Find the scale factor from A to B.", svg: two(kite(40), { sides: ["30 cm", "", "", ""], title: "A" }, kite(10), { sides: ["6 cm", "", "", ""], title: "B" }, "Shape A has a side of 30 cm. The smaller shape B has the matching side of 6 cm. " + nda, 330), a: "{1/5} (or 0.2)", w: ["30 × scale factor = 6"] }
      ] },
      { name: "Section B – Complete the table", note: "Shapes A and B are similar.", table: { head: ["Side on A", "Matching side on B", "Scale factor A → B", "Another side on A", "Matching side on B"], rows: [
        { cells: ["3 cm", "12 cm", null, "5 cm", null], ans: [null, null, "4", null, "20 cm"] },
        { cells: ["4 cm", "10 cm", null, "6 cm", null], ans: [null, null, "2.5", null, "15 cm"] },
        { cells: ["10 cm", "5 cm", null, "7 cm", null], ans: [null, null, "{1/2}", null, "3.5 cm"] },
        { cells: ["6 cm", null, "3", "4 cm", null], ans: [null, "18 cm", null, null, "12 cm"] },
        { cells: [null, "24 cm", "3", null, "15 cm"], ans: ["8 cm", null, null, "5 cm", null] }
      ] } },
      { name: "Section C – Larger and smaller shapes", qs: [
        { q: "Shapes A and B are similar. Find x.", svg: two(trapz(20), { sides: ["6 cm", "4 cm", "", ""], title: "A" }, trapz(52), { sides: ["21 cm", "x", "", ""], title: "B" }, "Trapezium A has base 6 cm and side 4 cm. Trapezium B has base 21 cm and side x. " + nda, 380), a: "14 cm", w: ["6 × scale factor = 21, so scale factor = 3.5", "x = 4 × 3.5"] },
        { q: "Shapes A and B are similar. Find x.", svg: two(kite(18), { sides: ["", "", "x", "3 cm"], title: "A" }, kite(54), { sides: ["", "", "48 cm", "18 cm"], title: "B" }, "Shape A has sides x and 3 cm. The bigger shape B has the matching sides 48 cm and 18 cm. " + nda, 380), a: "8 cm", w: ["18 × scale factor = 3, so scale factor = {1/6}", "x = 48 × {1/6}"] }
      ] },
      { name: "Section D – Similar triangles", qs: [
        { q: "The triangles are similar. Find x.", svg: two(asa(10, 55, 45, 12), { sides: ["10 mm", "8.3 mm", ""], angs: ["55°", "45°", "80°"] }, turn(asa(10, 55, 45, 18), 150, true), { sides: ["15 mm", "x", ""], angs: ["55°", "45°", "80°"] }, "Two similar triangles with angles 55, 45 and 80 degrees. The small one has 10 mm opposite 80 degrees and 8.3 mm opposite 55 degrees. The big one has 15 mm opposite 80 degrees and x opposite 55 degrees.", 440), a: "12.45 mm", w: ["10 mm and 15 mm are both opposite 80°: scale factor 1.5", "x = 8.3 × 1.5"] },
        { q: "DE is parallel to BC. AD = 6 cm, AB = 15 cm and DE = 4 cm. Find BC.", svg: nested(6, 15, { AD: "6 cm", DE: "4 cm", BC: "x" }, "Triangle ABC with D on AB and E on AC. DE is parallel to BC."), a: "10 cm", w: ["15 ÷ 6 = 2.5", "4 × 2.5"] },
        { q: "DE is parallel to BC. AE = 3 cm, EC = 6 cm and BC = 12 cm. Find DE.", svg: nested(3, 9, { AE: "3 cm", EC: "6 cm", BC: "12 cm", DE: "x" }, "Triangle ABC with D on AB and E on AC. DE is parallel to BC."), a: "4 cm", w: ["AC = 3 + 6 = 9", "Scale factor from ABC to ADE = 3 ÷ 9 = {1/3}", "12 × {1/3}"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Rectangle A is 4 cm by 6 cm. In similar rectangle B the 4 cm side is now 10 cm. Find the other side of B.", lines: ["10 − 4 = 6, so the other side is 6 + 6 = 12 cm."], a: "15 cm", w: ["Multiply, do not add: scale factor = 10 ÷ 4 = 2.5", "6 × 2.5 = 15"] },
        { q: "DE is parallel to BC. AD = 5 cm, DB = 10 cm and DE = 4 cm. Find BC.", lines: ["Scale factor = 10 ÷ 5 = 2, so BC = 4 × 2 = 8 cm."], a: "12 cm", w: ["Use the whole side: AB = 5 + 10 = 15", "Scale factor = 15 ÷ 5 = 3, so BC = 4 × 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "AB is parallel to DE. The lines AE and BD cross at C. AC = 4 cm, CE = 10 cm, AB = 3 cm and BC = 3.6 cm. Find DE and CD.", svg: hourglass({ AC: "4 cm", CE: "10 cm", AB: "3 cm", BC: "3.6 cm", DE: "x", CD: "y" }, "Two triangles meeting at C: ABC on top and EDC below, with AB parallel to DE."), a: "DE = 7.5 cm, CD = 9 cm", w: ["Triangles ABC and EDC are similar (angles in parallel lines, vertically opposite angles)", "Scale factor = 10 ÷ 4 = 2.5", "DE = 3 × 2.5, CD = 3.6 × 2.5"] },
      { q: "DE is parallel to BC. AD = 6 cm, DE = 4 cm and BC = 10 cm. Find the length x of DB.", svg: nested(6, 15, { AD: "6 cm", DB: "x", DE: "4 cm", BC: "10 cm" }, "Triangle ABC with DE parallel to BC. AD is 6 cm, DB is x, DE is 4 cm and BC is 10 cm."), a: "9 cm", w: ["Scale factor = 10 ÷ 4 = 2.5", "AB = 6 × 2.5 = 15", "x = 15 − 6"] },
      { q: "DE is parallel to BC. AE = 5 cm, EC = 7 cm, DE = x cm and BC = (x + 7) cm. Find x.", svg: nested(5, 12, { AE: "5 cm", EC: "7 cm", DE: "x", BC: "x + 7" }, "Triangle ABC with DE parallel to BC. AE is 5 cm, EC is 7 cm, DE is x and BC is x + 7."), a: "x = 5", w: ["AC = 12, so the scale factor is 12 ÷ 5 = 2.4", "x + 7 = 2.4x", "7 = 1.4x, so x = 5"] },
      { q: "Rectangles A and B are similar. Rectangle B has a perimeter of 50 cm. Find the length and width of B.", svg: two(RA(3, 2, 26), { sides: ["6 cm", "4 cm", "", ""], title: "A" }, RA(3, 2, 56), { sides: ["?", "?", "", ""], title: "B" }, "Rectangle A is 6 cm by 4 cm. Rectangle B is a bigger similar rectangle with unknown sides.", 380), a: "15 cm by 10 cm", w: ["Perimeter of A = 20 cm", "Scale factor = 50 ÷ 20 = 2.5", "6 × 2.5 and 4 × 2.5"] }
    ] }
  }
};

// =====================================================================
const cABC = asa(7, 40, 75, 20);
const xy1 = sss(7, 4, 6, 20);
NOTES.U790 = {
  notes: [
    { h: "What congruent means" },
    { p: "Two shapes are **congruent** if they are exactly the same shape and size. One may be rotated or reflected." },
    { svg: gpick([LL, "L"], [[at(r90(LL), 1, 1), "A"], [at(fx(LL), 6, 1), "B"], [at(kk(LL, 2), 11, 1), "C"]], 18, 8, "Shape L is an L shape 3 squares by 3 squares. A is L rotated. B is L reflected. C is L doubled.", { max: 420 }), cap: "A and B are congruent to L: A is rotated and B is reflected. C is the same shape but bigger, so it is similar, not congruent." },
    { key: ["Congruent: same shape and same size", "Congruent shapes can be rotated or reflected"] },
    { steps: ["Count the length of each side on the grid.", "Rotate or reflect the shape in your head so the sides line up.", "Every side must match exactly."] },
    { ex: { q: "Which rectangle is congruent to R?", svg: gpick([gr(3, 2), "R"], [[at(gr(3, 3), 1, 1), "A"], [at(gr(3, 2), 5, 1), "B"], [at(gr(6, 4), 9, 1), "C"]], 16, 6, "R is 3 by 2. A is 3 by 3. B is 3 by 2. C is 6 by 4.", { max: 380 }), w: ["A is too tall. C is too big", "**B**: 3 by 2, the same as R"] } },
    { h: "Matching sides and angles" },
    { p: "In congruent shapes, matching sides are equal and matching angles are equal. Use the parts you know to match them up." },
    { ex: { q: "The triangles are congruent. Work out x and y.", svg: two(xy1, { sides: ["7 cm", "4 cm", "6 cm"], angs: ["35°", "59°", "86°"] }, turn(xy1, 200, true), { sides: ["x", "4 cm", ""], angs: ["35°", "y", ""] }, "Triangle with sides 7, 4 and 6 cm and angles 35, 59 and 86 degrees. A congruent triangle, reflected, shows 4 cm, 35 degrees, side x and angle y.", 420), w: ["x is the side between the 35° angle and y, like the 7 cm side", "**x = 7 cm**", "y is at the other end of the 7 cm side, opposite 6 cm", "**y = 59°**"] } },
    { tip: "Congruent shapes must be the same size. A bigger copy is similar, not congruent. A reflected or rotated copy is still congruent." }
  ],
  sheet: {
    title: "Understanding Congruence",
    intro: "Congruent shapes are the same shape and the same size.",
    toolkit: ["Congruent: same shape, same size", "Congruent shapes can be rotated or reflected"],
    sections: [
      { name: "Section A – Fluency", note: "The shapes are the same way round.", qs: [
        { q: "Which rectangle is congruent to rectangle R?", svg: big(gpick([gr(4, 2), "R"], [[at(gr(5, 2), 1, 1), "A"], [at(gr(4, 3), 7, 1), "B"], [at(gr(4, 2), 12, 1), "C"], [at(gr(3, 2), 1, 5), "D"], [at(gr(8, 4), 12, 4), "E"]], 21, 9, "R is 4 by 2. A is 5 by 2, B is 4 by 3, C is 4 by 2, D is 3 by 2 and E is 8 by 4 (width by height).")), a: "C" },
        { q: "Which triangle is congruent to triangle T?", svg: big(gpick([rt(2, 3), "T"], [[at(rt(1, 3), 1, 1), "A"], [at(rt(2, 4), 3, 1), "B"], [at(rt(4, 6), 6, 1), "C"], [at(rt(2, 3), 11, 1), "D"], [at(rt(3, 3), 14, 1), "E"]], 18, 8, "T is a right-angled triangle 2 wide and 3 tall. A is 1 by 3, B is 2 by 4, C is 4 by 6, D is 2 by 3 and E is 3 by 3.")), a: "D" }
      ] },
      { name: "Section B – Matching parts", note: "Triangle ABC is congruent to triangle PQR. A matches P, B matches Q and C matches R.", svg: two(cABC, { sides: ["7 cm", "5 cm", "7.5 cm"], angs: ["40°", "75°", ""], names: ["A", "B", "C"] }, turn(cABC, 150, true), { names: ["P", "Q", "R"] }, "Triangle ABC with AB 7 cm, BC 5 cm, CA 7.5 cm, angle A 40 degrees and angle B 75 degrees. Triangle PQR is the same triangle reflected.", 440), table: { head: ["In triangle ABC", "Matching part in PQR", "Size"], rows: [
        { cells: ["Side AB", null, null], ans: [null, "Side PQ", "7 cm"] },
        { cells: ["Side BC", null, null], ans: [null, "Side QR", "5 cm"] },
        { cells: ["Side CA", null, null], ans: [null, "Side RP", "7.5 cm"] },
        { cells: ["Angle A", null, null], ans: [null, "Angle P", "40°"] },
        { cells: ["Angle C", null, null], ans: [null, "Angle R", "65°"] }
      ] } },
      { name: "Section C – Reflected and rotated shapes", qs: [
        { q: "Which shape is congruent to shape P? Some shapes are reflected.", svg: big(gpick([PARA, "P"], [[at(kk(PARA, 2, 1), 1, 1), "A"], [at(fx(PARA), 8, 1), "B"], [at([[2, 0], [4, 0], [2, 2], [0, 2]], 12, 1), "C"], [at(kk(PARA, 1, 1.5), 4, 4), "D"]], 17, 8, "P is a parallelogram 3 wide and 2 tall. A is 6 wide and 2 tall. B is P reflected. C is a parallelogram 4 wide and 2 tall. D is 3 wide and 3 tall.")), a: "B", w: ["B is P reflected: the same size"] },
        { q: "Which shape is congruent to shape L? Some shapes are rotated.", svg: big(gpick([LL, "L"], [[at(r90([[0, 0], [1, 0], [1, 2], [4, 2], [4, 3], [0, 3]]), 1, 1), "A"], [at(r180([[0, 0], [2, 0], [2, 2], [3, 2], [3, 3], [0, 3]]), 5, 1), "B"], [at(kk(LL, 2), 9, 1), "C"], [at(r270(LL), 16, 1), "D"], [at(r90([[0, 0], [1, 0], [1, 3], [3, 3], [3, 4], [0, 4]]), 16, 5), "E"]], 21, 9, "L is an L shape 3 by 3 with arms 1 square thick. A, B, C, D and E are L shapes in different positions and sizes.")), a: "D", w: ["D is L rotated 90°: every side matches"] }
      ] },
      { name: "Section D – More than one", qs: [
        { q: "Which two shapes are congruent?", svg: big(gpick(null, [[at([[0, 0], [1, 0], [1, 2], [4, 2], [4, 3], [0, 3]], 1, 1), "A"], [at(r90([[0, 0], [2, 0], [2, 2], [3, 2], [3, 3], [0, 3]]), 6, 1), "B"], [at(fx(r90(LL)), 10, 1), "C"], [at([[0, 0], [1, 0], [1, 3], [2, 3], [2, 4], [0, 4]], 14, 1), "D"], [at([[0, 0], [3, 0], [3, 1], [2, 1], [2, 3], [1, 3], [1, 1], [0, 1]], 1, 5), "E"], [at(r180(LL), 6, 5), "F"]], 17, 9, "Six shapes A to F on a grid: L shapes of different sizes and a T shape.")), a: "C and F", w: ["C and F are both the 3 by 3 L shape with arms 1 square thick, reflected or rotated"] },
        { q: "The triangles are congruent. Work out x and y.", svg: two(sss(8, 6, 5, 18), { sides: ["8 cm", "6 cm", "5 cm"], angs: ["48°", "39°", "93°"] }, turn(sss(8, 6, 5, 18), 120), { sides: ["", "x", "5 cm"], angs: ["y", "39°", ""] }, "Triangle with sides 8, 6 and 5 cm and angles 48, 39 and 93 degrees. A congruent triangle, rotated, shows 5 cm, 39 degrees, side x and angle y.", 420), a: "x = 6 cm, y = 48°", w: ["The 39° angle is between the 8 cm and 6 cm sides", "x is opposite the 48° angle, like the 6 cm side", "y is between the 8 cm and 5 cm sides: 48°"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Are shapes A and B congruent?", svg: gpick(null, [[at(TRAP, 1, 1), "A"], [at(r180(TRAP), 5, 1), "B"]], 9, 5, "Shape A is a trapezium. Shape B is A rotated 180°.", { max: 220 }), lines: ["No, because B has been rotated."], a: "Yes", w: ["Rotating a shape does not change its size or shape"] },
        { q: "Are a 2 cm by 3 cm rectangle and a 4 cm by 6 cm rectangle congruent?", lines: ["Yes, they are the same shape."], a: "No: they are similar, not congruent", w: ["Congruent shapes must also be the same size"] }
      ] }
    ],
    ext: { qs: [
      { q: "How many rectangles with whole-number sides and an area of 12 cm² are there, if congruent rectangles count as the same?", a: "3", w: ["1 by 12, 2 by 6 and 3 by 4", "4 by 3 is 3 by 4 rotated, so it is congruent"] },
      { q: "Triangles ABC and DEF are congruent, with A matching D, B matching E and C matching F. Angle A = 50° and angle E = 70°. Find angle F.", svg: two(asa(6, 50, 70, 20), { angs: ["50°", "", ""], names: ["A", "B", "C"] }, turn(asa(6, 50, 70, 20), 160, true), { angs: ["", "70°", "F = ?"], names: ["D", "E", "F"] }, "Triangle ABC with angle A 50 degrees. Congruent triangle DEF, reflected, with angle E 70 degrees and angle F unknown.", 420), a: "60°", w: ["Angle B = angle E = 70°", "Angle C = 180 − 50 − 70 = 60°, and F matches C"] },
      { q: "Two triangles have the same perimeter. Must they be congruent? Explain.", a: "No", w: ["Sides 3, 4, 5 and sides 4, 4, 4 both have perimeter 12 cm"] }
    ] }
  }
};

// =====================================================================
const ssa = (() => { const c = 50 / R2D, b = (30 * Math.cos(c) + Math.sqrt((30 * Math.cos(c)) ** 2 - 4 * 81)) / 2; return sas(15, b, 50, 11); })(); // 15, 12 with 50° not between
const box4 = (parts, label) => { // four labelled triangles in a 2 × 2 layout
  const cells = parts.map(([P, o]) => row([[P, o]], "", 200)), inner = cells.map(c => c.replace(/^<svg[^>]*>|<\/svg>$/g, ""));
  const dims = cells.map(c => { const m = c.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/); return m ? [+m[1], +m[2]] : [200, 160]; });
  const W = 250, H = Math.max(...dims.map(d => d[1])) + 30;
  let s = "";
  parts.forEach((_, i) => { const x = (i % 2) * (W + 12), y = Math.floor(i / 2) * (H + 12), [w, h] = dims[i];
    s += `<rect x="${x + 1}" y="${y + 1}" width="${W}" height="${H}" fill="none" stroke="#000" stroke-width="1"/>` + t(x + 14, y + 20, "ABCD"[i], { size: 15, b: true }) + `<g transform="translate(${f(x + (W - w) / 2)},${f(y + 24 + (H - 30 - h) / 2)})">${inner[i]}</g>`; });
  return big(svg(2 * W + 14, 2 * H + 14, s, label, 520));
};
NOTES.U866 = {
  notes: [
    { h: "Proving triangles are congruent" },
    { p: "You do not need all six measurements. Any one of these four conditions is enough." },
    { table: { head: ["Condition", "What must match"], rows: [["SSS (Side Side Side)", "all three sides"], ["SAS (Side Angle Side)", "two sides and the angle **between** them"], ["ASA (Angle Side Angle)", "two angles and the side between them"], ["RHS (Right angle Hypotenuse Side)", "a right angle, the hypotenuse and one other side"]] } },
    { svg: row([[pSSS, { sides: ["6", "7", "5"], title: "SSS" }], [pSAS, { sides: ["6", "", "8"], angs: ["50°", "", ""], title: "SAS" }], [pASA, { sides: ["9", "", ""], angs: ["40°", "70°", ""], title: "ASA" }], [pRHS, { sides: ["6", "10", ""], right: [0], title: "RHS" }]], "One triangle for each condition, showing which measurements are given.", 600, 40), cap: "The measurements each condition needs." },
    { ex: { q: "Write down the condition that proves these triangles are congruent.", svg: pair(pSAS, { sides: ["6 cm", "", "8 cm"], angs: ["50°", "", ""] }, { sides: ["6 cm", "", "8 cm"], angs: ["50°", "", ""] }, 150, true, "Two triangles, each with sides 6 and 8 cm and a 50 degree angle between them."), w: ["Two sides match, and the angle between them", "**SAS**"] } },
    { h: "Congruent, not congruent or impossible to tell?" },
    { key: ["Matching angles only (AAA): impossible to tell. The triangles could be different sizes", "A matching condition: congruent", "A side or angle that is different: not congruent"] },
    { ex: { q: "Triangle 1 has angles 45° and 70° with 8 cm between them. Triangle 2 has angles 45° and 70° with 6 cm between them. Congruent, not congruent or impossible to tell?", w: ["The side between the angles is different", "**Not congruent**"] } },
    { ex: { q: "Both triangles have angles of 40°, 60° and 80°. Congruent, not congruent or impossible to tell?", w: ["We only know the angles, not the sides", "**Impossible to tell**"] } },
    { h: "Work out the missing angle first" },
    { ex: { q: "Triangle 1 has a 9 cm side with angles 58° and 47° at its ends. Triangle 2 has a 9 cm side with 47° at one end, and 75° at the opposite corner. Are they congruent?", w: ["Angles in a triangle sum to 180°", "Triangle 2: 180 − 47 − 75 = 58°, so the angles at the ends of 9 cm are 47° and 58°", "**Congruent (ASA)**"] } },
    { tip: "SAS needs the angle **between** the two sides. Two sides and a different angle is not enough." }
  ],
  sheet: {
    title: "Congruent Triangles",
    intro: "Give the condition: SSS, SAS, ASA or RHS.",
    toolkit: ["SSS: three sides", "SAS: two sides and the angle between", "ASA: two angles and the side between", "RHS: right angle, hypotenuse and a side"],
    sections: [
      { name: "Section A – Fluency", note: "Write down the condition that proves each pair of triangles is congruent.", qs: [
        { q: "Pair 1", svg: pair(sss(8, 6, 5, 16), { sides: ["8 cm", "6 cm", "5 cm"] }, { sides: ["8 cm", "6 cm", "5 cm"] }, 140, true, "Two triangles, each with sides 8, 6 and 5 cm."), a: "SSS" },
        { q: "Pair 2", svg: pair(sas(7, 5, 48, 18), { sides: ["7 cm", "", "5 cm"], angs: ["48°", "", ""] }, { sides: ["7 cm", "", "5 cm"], angs: ["48°", "", ""] }, 200, false, "Two triangles, each with sides 7 and 5 cm and a 48 degree angle between them."), a: "SAS" },
        { q: "Pair 3", svg: pair(asa(7, 45, 65, 17), { sides: ["7 cm", "", ""], angs: ["45°", "65°", ""] }, { sides: ["7 cm", "", ""], angs: ["45°", "65°", ""] }, 160, true, "Two triangles, each with a 7 cm side and angles of 45 and 65 degrees at its ends."), a: "ASA" },
        { q: "Pair 4", svg: pair([[0, 0], [5 * 13, 0], [0, -12 * 13]], { sides: ["5 cm", "13 cm", ""], right: [0] }, { sides: ["5 cm", "13 cm", ""], right: [0] }, 200, true, "Two right-angled triangles, each with a 13 cm hypotenuse and a 5 cm side."), a: "RHS" },
        { q: "Pair 5", svg: pair(sas(9, 6, 110, 13), { sides: ["9 cm", "", "6 cm"], angs: ["110°", "", ""] }, { sides: ["9 cm", "", "6 cm"], angs: ["110°", "", ""] }, 170, true, "Two triangles, each with sides 9 and 6 cm and a 110 degree angle between them."), a: "SAS" },
        { q: "Pair 6", svg: pair(asa(6, 30, 100, 18), { sides: ["6 cm", "", ""], angs: ["30°", "100°", ""] }, { sides: ["6 cm", "", ""], angs: ["30°", "100°", ""] }, 200, false, "Two triangles, each with a 6 cm side and angles of 30 and 100 degrees at its ends."), a: "ASA" }
      ] },
      { name: "Section B – Complete the table", note: "Write congruent (with the condition), not congruent or impossible to tell.", table: { head: ["Triangle 1", "Triangle 2", "Answer"], rows: [
        { cells: ["40°, 60°, 80°", "40°, 60°, 80°", null], ans: [null, null, "Impossible to tell"] },
        { cells: ["5 cm, 7 cm, 50° between", "5 cm, 7 cm, 50° between", null], ans: [null, null, "Congruent (SAS)"] },
        { cells: ["5 cm, 7 cm, 50° between", "5 cm, 7 cm, 60° between", null], ans: [null, null, "Not congruent"] },
        { cells: ["4, 6 and 9 cm", "9, 4 and 6 cm", null], ans: [null, null, "Congruent (SSS)"] },
        { cells: ["30°, 70°, 8 cm between", "30°, 70°, 8 cm between", null], ans: [null, null, "Congruent (ASA)"] },
        { cells: ["90°, hyp. 10 cm, 6 cm", "90°, hyp. 12 cm, 6 cm", null], ans: [null, null, "Not congruent"] }
      ] } },
      { name: "Section C – Congruent, not congruent or impossible to tell?", qs: [
        { q: "Look at the angles.", svg: two(asa(6, 50, 60, 16), { angs: ["50°", "60°", "70°"] }, turn(asa(9, 50, 60, 16), 160), { angs: ["50°", "60°", "70°"] }, "Two triangles of different sizes. Both have angles 50, 60 and 70 degrees. No sides are given.", 420), a: "Impossible to tell", w: ["Only the angles are given"] },
        { q: "Look at the side between the angles.", svg: two(asa(8, 45, 70, 16), { sides: ["8 cm", "", ""], angs: ["45°", "70°", ""] }, turn(asa(6, 45, 70, 16), 200, true), { sides: ["6 cm", "", ""], angs: ["45°", "70°", ""] }, "Triangle 1 has angles 45 and 70 degrees with 8 cm between them. Triangle 2 has angles 45 and 70 degrees with 6 cm between them.", 420), a: "Not congruent", w: ["The side between the angles is different"] },
        { q: "Look at the sides and the angle between them.", svg: two(sas(10, 12, 68, 13), { sides: ["10 cm", "", "12 cm"], angs: ["68°", "", ""] }, turn(sas(10, 12, 68, 13), 120), { sides: ["10 cm", "", "12 cm"], angs: ["68°", "", ""] }, "Two triangles, each with sides 10 and 12 cm and a 68 degree angle between them.", 420), a: "Congruent (SAS)" }
      ] },
      { name: "Section D – Find the congruent pair", qs: [
        { q: "Which two triangles can you be certain are congruent?", svg: box4([[sas(15, 12, 50, 11), { sides: ["15 cm", "", "12 cm"], angs: ["50°", "", ""] }], [turn(ssa, 30, true), { sides: ["15 cm", "12 cm", ""], angs: ["50°", "", ""] }], [sas(15, 12, 60, 11), { sides: ["15 cm", "", "12 cm"], angs: ["60°", "", ""] }], [turn(sas(12, 15, 50, 11), 140, true), { sides: ["12 cm", "", "15 cm"], angs: ["50°", "", ""] }]], "Four triangles A to D. Each has sides of 15 cm and 12 cm and one angle marked."), a: "A and D", w: ["A and D: 15 cm and 12 cm with 50° between them (SAS)", "B: the 50° angle is not between the sides", "C: the angle between is 60°"] },
        { q: "Which two triangles are congruent? Work out the missing angles first.", svg: box4([[asa(9, 58, 47, 17), { sides: ["9 cm", "", ""], angs: ["58°", "47°", ""] }], [turn(asa(9, 47, 58, 17), 150, true), { sides: ["9 cm", "", ""], angs: ["47°", "", "75°"] }], [asa(9, 58, 75, 17), { sides: ["9 cm", "", ""], angs: ["58°", "75°", ""] }], [turn(asa(9, 47, 75, 17), 210), { sides: ["9 cm", "", ""], angs: ["47°", "", "58°"] }]], "Four triangles A to D, each with a 9 cm side and two angles marked."), a: "A and B", w: ["B: 180 − 47 − 75 = 58°, so 47° and 58° are at the ends of 9 cm, like A (ASA)", "C has 58° and 75° at the ends", "D: 180 − 47 − 58 = 75°, so it has 47° and 75° at the ends"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Both triangles have angles of 35°, 65° and 80°. Are they congruent?", lines: ["Yes, they are congruent by AAA."], a: "Impossible to tell", w: ["Matching angles only show the triangles are similar", "AAA is not a condition for congruence"] },
        { q: "Triangle 1 has sides 6 cm and 9 cm with a 40° angle between them. Triangle 2 has sides 6 cm and 9 cm with a 40° angle that is not between them. Are they congruent?", lines: ["Yes, by SAS."], a: "SAS does not apply", w: ["In triangle 2 the 40° angle is not between the two sides"] }
      ] }
    ],
    ext: { qs: [
      { q: "Prove that the diagonals of a rectangle ABCD are equal in length.", svg: svg(240, 150, poly([[30, 20], [210, 20], [210, 125], [30, 125]], { fill: "rgba(29,78,216,0.08)" }) + ln(30, 20, 210, 125) + ln(210, 20, 30, 125) + t(18, 14, "A", { size: 15, b: true }) + t(222, 14, "B", { size: 15, b: true }) + t(222, 134, "C", { size: 15, b: true }) + t(18, 134, "D", { size: 15, b: true }), "Rectangle ABCD with diagonals AC and BD.", 240), a: "AC = BD", w: ["In triangles ABC and BAD: AB is shared, BC = AD, angle B = angle A = 90°", "Congruent by SAS, so AC = BD"] },
      { q: "Explain why RHS works, using Pythagoras' theorem.", a: "The third side is fixed, so it becomes SSS", w: ["Third side = √(hypotenuse² − side²), the same in both triangles"] },
      { q: "Triangle 1 has angles 50° and 60° with 8 cm between them. Triangle 2 has angles 50° and 70° with 8 cm between them. Are they congruent? Explain.", svg: two(asa(8, 50, 60, 18), { sides: ["8 cm", "", ""], angs: ["50°", "60°", ""], title: "1" }, asa(8, 50, 70, 18), { sides: ["8 cm", "", ""], angs: ["50°", "70°", ""], title: "2" }, "Triangle 1: 8 cm side with angles 50 and 60 degrees at its ends. Triangle 2: 8 cm side with angles 50 and 70 degrees at its ends.", 440), a: "Not congruent", w: ["Both have angles 50°, 60° and 70°", "In triangle 1 the 8 cm side is opposite 70°. In triangle 2 it is opposite 60°"] }
    ] }
  }
};

// =====================================================================
const bigBox = (h = 300) => big(box(640, h));
NOTES.U187 = {
  notes: [
    { h: "Two angles and the side between (ASA)" },
    { svg: asaFig(8, 40, 65), cap: "AB = 8 cm with angles of 40° at A and 65° at B." },
    { steps: ["Draw the side with a ruler. Label its ends.", "Use a protractor to mark one angle at each end.", "Draw long lines through both marks. Where they cross is the third corner."] },
    { h: "Two sides and the angle between (SAS)" },
    { svg: sasFig(7, 5, 50), cap: "AB = 7 cm, AC = 5 cm and angle BAC = 50°." },
    { steps: ["Draw AB with a ruler.", "Put the protractor at A and mark the angle.", "Draw a line through the mark and measure AC along it.", "Join C to B."] },
    { h: "Three sides (SSS)" },
    { svg: sssFig(11, 8, 6), cap: "Sides 11 cm, 8 cm and 6 cm. The arcs cross at C." },
    { steps: ["Draw the longest side with a ruler.", "Open your compasses to the second length and draw an arc from A.", "Open your compasses to the third length and draw an arc from B.", "Join A and B to the point where the arcs cross."] },
    { h: "Equilateral triangles" },
    { svg: eqFig(5), cap: "All three sides 5 cm. Keep the compasses at 5 cm the whole time." },
    { h: "Right angle, hypotenuse and side (RHS)" },
    { svg: rhsFig(5, 8), cap: "Base AB = 5 cm and hypotenuse BC = 8 cm." },
    { steps: ["Draw the base AB and extend the line past A.", "Construct a perpendicular at A: arcs the same distance either side of A, then two arcs above that cross. Draw the line up through A.", "Open your compasses to the hypotenuse and draw an arc from B. It crosses the perpendicular at C.", "Join B to C."] },
    { tip: "Never rub out construction arcs. Accurate drawings are checked to within 1 mm and 1°. For SAS, the angle must be between the two sides you are given." }
  ],
  sheet: {
    title: "Constructing Triangles",
    intro: "You need a ruler, a protractor, compasses and a sharp pencil. Leave all construction lines.",
    toolkit: ["ASA and SAS: ruler and protractor", "SSS, equilateral and RHS: ruler and compasses"],
    sections: [
      { name: "Section A – From a sketch (ASA)", note: "Use a ruler and a protractor to make an accurate drawing of each triangle. Sketches are not drawn accurately.", qs: [
        { q: "Draw the triangle. Then measure the other two sides.", svg: sketch(asa(8, 45, 60, 16), { sides: ["8 cm", "", ""], angs: ["45°", "60°", ""] }, "A sketch of a triangle with an 8 cm base and angles of 45 and 60 degrees at its ends.") + bigBox(260), a: "About 7.2 cm and 5.9 cm", w: ["The side next to 45° is about 7.2 cm", "The side next to 60° is about 5.9 cm"], asvg: asaFig(8, 45, 60) },
        { q: "Draw the triangle. Then measure the other two sides.", svg: sketch(asa(9, 35, 70, 16), { sides: ["9 cm", "", ""], angs: ["35°", "70°", ""] }, "A sketch of a triangle with a 9 cm base and angles of 35 and 70 degrees at its ends.") + bigBox(260), a: "About 8.8 cm and 5.3 cm", w: ["The side next to 35° is about 8.8 cm", "The side next to 70° is about 5.3 cm"], asvg: asaFig(9, 35, 70) }
      ] },
      { name: "Section B – Complete the table", table: { head: ["You are given", "Condition", "Equipment"], rows: [
        { cells: ["two angles and the side between them", null, null], ans: [null, "ASA", "ruler and protractor"] },
        { cells: ["two sides and the angle between them", null, null], ans: [null, "SAS", "ruler and protractor"] },
        { cells: ["three sides", null, null], ans: [null, "SSS", "ruler and compasses"] },
        { cells: ["an equilateral triangle with sides of 6 cm", null, null], ans: [null, "SSS", "ruler and compasses"] },
        { cells: ["a right angle, the hypotenuse and the base", null, null], ans: [null, "RHS", "ruler and compasses"] }
      ] } },
      { name: "Section C – SAS and SSS", qs: [
        { q: "Accurately draw triangle ABC with AB = 8 cm, AC = 5 cm and angle BAC = 70°. Measure BC.", svg: bigBox(260), a: "About 7.9 cm", asvg: sasFig(8, 5, 70) },
        { q: "Using a ruler and compasses, construct the triangle in the sketch. Show all your construction lines. Then measure the largest angle.", svg: sketch(sss(10, 8, 6, 14), { sides: ["10 cm", "8 cm", "6 cm"] }, "A sketch of a triangle with sides 10, 8 and 6 cm.") + bigBox(280), a: "90°", w: ["The largest angle is opposite the 10 cm side", "6² + 8² = 10², so it is a right angle"], asvg: sssFig(10, 8, 6) }
      ] },
      { name: "Section D – Equilateral and right-angled triangles", qs: [
        { q: "Use a ruler and compasses to construct an equilateral triangle with sides of 6 cm. Show all your construction lines.", svg: bigBox(240), a: "All sides 6 cm, all angles 60°", asvg: eqFig(6) },
        { q: "Use a ruler and compasses to construct a right-angled triangle with a base of 6 cm and a hypotenuse of 10 cm. Show all your construction lines. Measure the third side.", svg: bigBox(340), a: "8 cm", w: ["Check: 10² − 6² = 64 = 8²"], asvg: rhsFig(6, 10) }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Draw a triangle with sides 6 cm and 8 cm and a 50° angle between them.", lines: ["Drew the 8 cm side, put the 50° angle at one end, then drew the 6 cm side from the other end."], a: "The 50° angle must be between the two sides", w: ["Draw the 6 cm side from the same corner as the 50° angle"] },
        { q: "Construct a right-angled triangle with a base of 5 cm and a hypotenuse of 7 cm.", lines: ["Drew the 5 cm base, then a 7 cm line straight up from one end at 90°."], a: "The 7 cm side must be the hypotenuse, opposite the right angle", w: ["Construct the perpendicular at one end, then draw a 7 cm arc from the other end of the base", "The third side is about 4.9 cm"] }
      ] }
    ],
    ext: { qs: [
      { q: "Construct a triangle with sides 5 cm, 12 cm and 13 cm. What do you notice about its largest angle? Explain.", a: "It is 90°", w: ["5² + 12² = 25 + 144 = 169 = 13²"] },
      { q: "Construct an isosceles triangle with a base of 6 cm and two sides of 8 cm. Measure the angle at the top.", svg: sketch(sss(6, 8, 8, 14), { sides: ["6 cm", "8 cm", "8 cm"], angs: ["", "", "?"] }, "A sketch of an isosceles triangle with base 6 cm and two 8 cm sides."), a: "About 44°", w: ["Half the base is 3 cm, and the angle is 2 × the angle whose sine is 3 ÷ 8, about 44°"] },
      { q: "A triangle has sides 4 cm and 6 cm, and an angle of 30° opposite the 4 cm side. Show that two different triangles fit this description.", a: "The 4 cm arc crosses the line twice", w: ["Draw the 6 cm side with the 30° angle at one end", "An arc of radius 4 cm from the other end crosses the line in two places"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9S = { sas, sss, asa, rect, turn, shape, row, one, nested, hourglass, box, sssFig, sasFig, asaFig, gpick, nrm, gr, rt, r90, r180, r270, fx, kk, at, TRAP, PARA, LL, two, sketch };
// ---------- Your turn ----------
const CM = { u: "cm" };
const CC = ["Congruent", "Not congruent", "Impossible to tell"], COND = ["SSS", "SAS", "ASA", "RHS"];
NOTES.U551.t = [
  ["Which shape is similar to shape T?", "B", "Check that every length is multiplied by the same number.", ["A: the widths × 1 but the height × 2", "B: 1 → 2, 2 → 4, 3 → 6. Every length × 2", "B"], { label: "Letter", svg: gpick([TRAP, "T"], [[at(kk(TRAP, 1, 2), 1, 1), "A"], [at(kk(TRAP, 2), 5, 1), "B"]], 10, 8, "T is a trapezium 1 then 2 squares wide and 3 tall. A is 1 then 2 wide and 6 tall. B is 2 then 4 wide and 6 tall.", { max: 320 }) }],
  ["Which triangle is similar to K? (The shapes may be rotated.)", "B", "Match the long side with the long side.", ["K is 2 wide and 3 tall", "A: 2 → 4 is × 2 but 3 → 5 is not × 2", "B is rotated: 3 → 6 and 2 → 4, both × 2", "B"], { label: "Letter", svg: gpick([rt(2, 3), "K"], [[at(rt(4, 5), 1, 1), "A"], [at(r90(rt(4, 6)), 7, 1), "B"]], 14, 7, "K is a right-angled triangle 2 wide and 3 tall. A is 4 wide and 5 tall. B is rotated: 6 wide and 4 tall.", { max: 360 }) }],
  ["Which shapes are similar to shape R?", { set: "A, B" }, "A similar shape can be bigger, rotated or reflected, but every length must use the same scale factor.", ["A: every length × 2", "B is R rotated, the same size: similar (and congruent)", "C: only the width is doubled", "A and B"], { label: "Letters (like A, B)", svg: gpick([LL, "R"], [[at(kk(LL, 2), 1, 1), "A"], [at(r90(LL), 8, 1), "B"], [at(kk(LL, 2, 1), 12, 1), "C"]], 19, 8, "R is an L-shape 3 wide and 3 tall. A is R doubled. B is R rotated. C is R stretched sideways only.", { max: 440 }) }]
];
NOTES.U551.g = [["In similar shapes, every length is multiplied by the same [?scale factor|scale-factor].", "The angles in similar shapes do not [?change]."], ["scale factor", "change", "add"]];

NOTES.U578.t = [
  ["The rectangles are similar. The sides of T are 4 times as long as the sides of S. Find the height h of T.", 12, "Multiply the matching side on S by the scale factor.", ["h = matching side on S × scale factor", "h = 3 × 4", "h = 12 cm"], { ...CM, svg: two(RA(3.3, 2, 26), { sides: ["5 cm", "3 cm", "", ""], title: "S" }, RA(3.3, 2.6, 52), { sides: ["20 cm", "h", "", ""], title: "T" }, "Rectangle S is 5 cm by 3 cm. Rectangle T is 20 cm wide with height h. " + nda, 380) }],
  ["Shapes A and B are similar. Find the scale factor from A to B.", 7, "Scale factor = new length ÷ old length.", ["4 × scale factor = 28", "scale factor = 28 ÷ 4 = 7"], { svg: two(trapz(22), { sides: ["4 m", "5 m", "", ""], title: "A" }, trapz(50), { sides: ["28 m", "", "", ""], title: "B" }, "Trapezium A has a 4 m base and a 5 m side. Trapezium B has a 28 m base. " + nda, 380) }],
  ["Shapes A and B are similar. Find x on the smaller shape A.", 6, "Find the scale factor from B to A using the sides you know on both.", ["6 × scale factor = 2, so scale factor = {1/3}", "x = 18 × {1/3}", "x = 6 cm"], { ...CM, svg: two(trapz(18), { sides: ["x", "2 cm", "", ""], title: "A" }, trapz(54), { sides: ["18 cm", "6 cm", "", ""], title: "B" }, "Trapezium A has base x and side 2 cm. Trapezium B has base 18 cm and side 6 cm. " + nda, 380) }],
  ["The triangles are similar. Find x.", 10.5, "Find two matching sides: they are opposite the same angle.", ["5 mm and 15 mm are both opposite 65°", "5 × scale factor = 15, so scale factor = 3", "x = 3.5 × 3 = 10.5 mm"], { u: "mm", svg: two(asa(5, 40, 75, 32), { sides: ["5 mm", "3.5 mm", ""], angs: ["40°", "75°", "65°"] }, turn(asa(5, 40, 75, 56), 200, true), { sides: ["15 mm", "x", ""], angs: ["40°", "75°", "65°"] }, "Two similar triangles with angles 40, 75 and 65 degrees. The small one has 5 mm opposite 65 degrees and 3.5 mm opposite 40 degrees. The big one has 15 mm opposite 65 degrees and x opposite 40 degrees.", 440) }],
  ["DE is parallel to BC. AD = 5 cm, AB = 15 cm and DE = 4 cm. Find BC.", 12, "Triangles ADE and ABC are similar. Use the whole side AB.", ["Triangles ADE and ABC are similar", "5 × scale factor = 15, so scale factor = 3", "BC = 4 × 3 = 12 cm"], { ...CM, svg: nested(5, 15, { AD: "5 cm", DE: "4 cm", BC: "x" }, "Triangle ABC with D on AB and E on AC. DE is parallel to BC.") }]
];
NOTES.U578.g = [["Scale factor = length on the new shape ÷ matching length on the [?old|original] shape.", "If DE is parallel to BC, triangles ADE and ABC are [?similar]."], ["old", "similar", "congruent"]];

const xy2 = sss(8, 7, 5, 20);
NOTES.U790.t = [
  ["Which rectangle is congruent to R?", "C", "Congruent shapes are the same size, but they can be rotated.", ["A is too tall. B is too big", "C is R rotated: 4 by 2, the same as R"], { label: "Letter", svg: gpick([gr(4, 2), "R"], [[at(gr(4, 3), 1, 1), "A"], [at(gr(8, 4), 6, 1), "B"], [at(gr(2, 4), 15, 1), "C"]], 18, 6, "R is 4 by 2. A is 4 by 3. B is 8 by 4. C is 2 by 4.", { max: 400 }) }],
  ["The triangles are congruent. Work out x and y.", [["x", 8, CM], ["y", 38, { u: "°" }]], "Match the sides and angles: the 7 cm side is in both triangles.", ["x is between the 60° angle and y, like the 8 cm side", "x = 8 cm", "y is at the other end of the 8 cm side, opposite 5 cm", "y = 38°"], { svg: two(xy2, { sides: ["8 cm", "7 cm", "5 cm"], angs: ["60°", "38°", "82°"] }, turn(xy2, 200, true), { sides: ["x", "7 cm", ""], angs: ["60°", "y", ""] }, "Triangle with sides 8, 7 and 5 cm and angles 60, 38 and 82 degrees. A congruent triangle, reflected, shows 7 cm, 60 degrees, side x and angle y.", 420) }]
];
NOTES.U790.g = [["Congruent shapes are the same shape and the same [?size].", "Congruent shapes can be rotated or [?reflected]."], ["size", "reflected", "enlarged"]];

NOTES.U866.t = [
  ["Write down the condition that proves these triangles are congruent.", { pick: COND, i: 0 }, "Which sides and angles are marked?", ["All three sides match", "SSS"], { svg: pair(sss(5, 6, 4, 22), { sides: ["5 cm", "6 cm", "4 cm"] }, { sides: ["5 cm", "6 cm", "4 cm"] }, 150, true, "Two triangles, each with sides of 5, 6 and 4 cm.") }],
  ["Triangle 1 has sides 5 cm and 9 cm with 40° between them. Triangle 2 has sides 5 cm and 9 cm with 55° between them. Congruent, not congruent or impossible to tell?", { pick: CC, i: 1 }, "Compare the angle between the two sides.", ["The angle between the sides is different", "Not congruent"]],
  ["Both triangles have angles of 30°, 70° and 80°. Congruent, not congruent or impossible to tell?", { pick: CC, i: 2 }, "Do you know anything about the sides?", ["We only know the angles, not the sides", "Impossible to tell"]],
  ["Triangle 1 has an 8 cm side with angles 52° and 63° at its ends. Triangle 2 has an 8 cm side with 63° at one end, and 65° at the opposite corner. Are they congruent?", [["Answer", { pick: CC, i: 0 }], ["Condition", { pick: COND, i: 2 }]], "Work out the third angle of triangle 2.", ["Angles in a triangle add up to 180°", "Triangle 2: 180 − 63 − 65 = 52°, so the angles at the ends of 8 cm are 63° and 52°", "Congruent (ASA)"]]
];
NOTES.U866.g = [["SAS means two sides and the angle [?between] them.", "Knowing only the three angles does [?not] prove that two triangles are congruent.", "RHS is only for [?right-angled|right angled] triangles."], ["between", "not", "right-angled", "opposite"]];
NOTES.U187.g = [["To construct a triangle from three sides, use a ruler and [?compasses|a pair of compasses|compass].", "Never rub out the construction [?arcs].", "For SAS and ASA, measure the angles with a [?protractor]."], ["compasses", "arcs", "protractor"]];
})();
