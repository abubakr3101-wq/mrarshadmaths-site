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
// Space to draw a construction.
const box = (w = 320, h = 200) => svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="none" stroke="#000" stroke-width="1.2"/>`, "A box to draw in.", w);

// ---------- similarity ----------
const t345 = sss(4, 5, 3), t6810 = sss(8, 10, 6);

NOTES.U551 = {
  notes: [
    { h: "Similar shapes" },
    { p: "Two shapes are **similar** if one is an enlargement of the other. They have the same angles, and every length is multiplied by the same **scale factor**." },
    { svg: row([[t345, { sides: ["4 cm", "5 cm", "3 cm"], right: [0], title: "" }], [t6810, { sides: ["8 cm", "10 cm", "6 cm"], right: [0] }]], "A 3, 4, 5 right-angled triangle and a 6, 8, 10 right-angled triangle.", 340), cap: "Every side is doubled, so the scale factor is 2. The angles stay the same." },
    { key: ["Similar: same angles, and all sides in the same ratio", "Scale factor = new length ÷ matching old length"] },
    { p: "All circles are similar, and so are all squares. Two rectangles are only similar if their sides are in the same ratio." },
    { ex: { q: "Are a 3 cm by 5 cm rectangle and a 6 cm by 10 cm rectangle similar?", w: ["6 ÷ 3 = 2 and 10 ÷ 5 = 2", "The same scale factor, so **yes, they are similar**"] } },
    { ex: { q: "Are a 4 cm by 6 cm rectangle and a 6 cm by 8 cm rectangle similar?", svg: row([[rect(6, 4, 16), { sides: ["6 cm", "4 cm"] }], [rect(8, 6, 16), { sides: ["8 cm", "6 cm"] }]], "A 6 by 4 rectangle and an 8 by 6 rectangle.", 300), w: ["6 ÷ 4 = 1.5 but 8 ÷ 6 = 1.33...", "The scale factors are different: **not similar**"] } },
    { ex: { q: "Triangle P has angles 50° and 70°. Triangle Q has angles 70° and 60°. Are they similar?", w: ["The third angle of P is 180 − 50 − 70 = 60°", "Both triangles have angles 50°, 60° and 70°: **similar**"] } },
    { tip: "Adding the same amount to every side does **not** make a similar shape. You must multiply. Match shortest side with shortest side and longest with longest." }
  ],
  sheet: {
    title: "Understanding Similarity",
    intro: "Show the scale factors you use.",
    toolkit: ["Similar: same angles, sides in the same ratio", "Scale factor = new length ÷ matching old length"],
    sections: [
      { name: "Section A – Fluency", note: "Are the shapes similar? Write yes or no.", cols: true, qs: [
        { q: "Rectangles 2 cm × 5 cm and 4 cm × 10 cm", a: "Yes", w: ["Scale factor 2"] },
        { q: "Rectangles 3 cm × 4 cm and 5 cm × 6 cm", a: "No", w: ["5 ÷ 3 ≠ 6 ÷ 4"] },
        { q: "Any two squares", a: "Yes" },
        { q: "Any two circles", a: "Yes" },
        { q: "Any two rectangles", a: "No", w: ["For example 1 × 1 and 1 × 5"] },
        { q: "Triangles with angles 40°, 60°, 80° and 80°, 40°, 60°", a: "Yes", w: ["The same three angles"] }
      ] },
      { name: "Section B – Complete the table", note: "Shape B is similar to shape A. Find the scale factor from A to B.", table: { head: ["Length on A", "Matching length on B", "Scale factor"], rows: [
        { cells: ["4 cm", "12 cm", null], ans: [null, null, "3"] },
        { cells: ["6 cm", "9 cm", null], ans: [null, null, "1.5"] },
        { cells: ["10 cm", "5 cm", null], ans: [null, null, "0.5"] },
        { cells: ["2.5 cm", "10 cm", null], ans: [null, null, "4"] },
        { cells: ["8 cm", "6 cm", null], ans: [null, null, "0.75"] }
      ] } },
      { name: "Section C – Is it similar?", qs: [
        { q: "Show that triangles A and B are similar.", svg: row([[sss(5, 6, 4), { sides: ["5 cm", "6 cm", "4 cm"], title: "A" }], [sss(7.5, 9, 6), { sides: ["7.5 cm", "9 cm", "6 cm"], title: "B" }]], "Triangle A with sides 4, 5 and 6 cm and triangle B with sides 6, 7.5 and 9 cm."), a: "Every side × 1.5, so similar", w: ["6 ÷ 4 = 1.5, 7.5 ÷ 5 = 1.5, 9 ÷ 6 = 1.5"] },
        { q: "Are these two rectangles similar? Explain your answer.", svg: row([[rect(5, 2, 18), { sides: ["5 cm", "2 cm"] }], [rect(8, 4, 18), { sides: ["8 cm", "4 cm"] }]], "A 5 by 2 rectangle and an 8 by 4 rectangle."), a: "No", w: ["8 ÷ 5 = 1.6 but 4 ÷ 2 = 2"] },
        { q: "Triangle P has angles 35° and 75°. Triangle Q has angles 75° and 70°. Are they similar? Explain.", a: "Yes", w: ["P's third angle: 180 − 35 − 75 = 70°", "Both have angles 35°, 70°, 75°"] }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "Rectangle A is 4 cm by 10 cm. Rectangle B is similar to A with scale factor 2.5. Find the length and width of B.", a: "10 cm by 25 cm", w: ["4 × 2.5 and 10 × 2.5"] },
        { q: "Which two of these rectangles are similar? P: 2 cm × 3 cm, Q: 4 cm × 5 cm, R: 6 cm × 9 cm.", a: "P and R", w: ["6 ÷ 2 = 3 and 9 ÷ 3 = 3"] },
        { q: "Explain why two isosceles triangles are not always similar.", a: "Their angles can be different", w: ["For example, angles 80°, 50°, 50° and 20°, 80°, 80°"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Are a 2 cm × 3 cm rectangle and a 4 cm × 5 cm rectangle similar?", lines: ["Yes, because each side went up by 2."], a: "Not similar", w: ["Similar shapes multiply, not add: 4 ÷ 2 = 2 but 5 ÷ 3 = 1.67"] },
        { q: "Are triangles with sides 3, 4, 5 cm and 6, 8, 12 cm similar?", lines: ["Yes, the scale factor is 2."], a: "Not similar", w: ["5 × 2 = 10, not 12"] }
      ] }
    ],
    ext: { qs: [
      { q: "Rectangle A is 6 cm by 9 cm. Rectangle B is similar to A and has an area of 216 cm². Find the length and width of B.", a: "12 cm by 18 cm", w: ["Area of A = 54 cm²", "216 ÷ 54 = 4 = 2 × 2, so the scale factor is 2"] },
      { q: "A4 paper is 21 cm by 29.7 cm. A5 paper is 14.85 cm by 21 cm. Show that A4 and A5 are similar.", a: "Both scale factors are about 1.414", w: ["21 ÷ 14.85 = 1.414...", "29.7 ÷ 21 = 1.414..."] },
      { q: "Are all right-angled triangles similar? Explain.", a: "No", w: ["A 45°, 45°, 90° triangle and a 30°, 60°, 90° triangle have different angles"] }
    ] }
  }
};

NOTES.U578 = {
  notes: [
    { h: "Finding a missing side" },
    { steps: ["Match up the sides that correspond.", "Find the scale factor from a pair of matching sides you know both of.", "Multiply to go from the small shape to the big one. Divide to go from big to small."] },
    { ex: { q: "The triangles are similar. Find x.", svg: row([[sas(4, 6, 55, 18), { sides: ["4 cm", "", "6 cm"] }], [sas(10, 15, 55, 18), { sides: ["10 cm", "", "x"] }]], "A small triangle with sides 4 and 6 cm and a similar big triangle with sides 10 cm and x.", 380), w: ["Scale factor = 10 ÷ 4 = 2.5", "x = 6 × 2.5 **= 15 cm**"] } },
    { ex: { q: "Two similar shapes: a side of 12 cm on the big one matches 8 cm on the small one. Another side on the big one is 15 cm. Find the matching side on the small one.", w: ["Scale factor = 12 ÷ 8 = 1.5", "Going smaller, so divide: 15 ÷ 1.5 **= 10 cm**"] } },
    { h: "A triangle inside a triangle" },
    { p: "When a line is **parallel** to one side of a triangle, it cuts off a smaller triangle that is similar to the whole triangle." },
    { ex: { q: "DE is parallel to BC. Find BC.", svg: nested(3, 5, { AD: "3 cm", DB: "2 cm", DE: "6 cm", BC: "x" }, "Triangle ABC with DE parallel to BC. AD is 3 cm, DB is 2 cm, DE is 6 cm."), w: ["Triangle ADE is similar to triangle ABC", "AB = 3 + 2 = 5 cm, so the scale factor is 5 ÷ 3", "x = 6 × 5 ÷ 3 **= 10 cm**"] } },
    { tip: "Use the whole side AB = 5 cm, not just the piece DB = 2 cm." }
  ],
  sheet: {
    title: "Missing Sides in Similar Shapes",
    intro: "Each pair of shapes is similar. Diagrams are not drawn accurately.",
    toolkit: ["Scale factor = big length ÷ matching small length", "Small → big: × scale factor      Big → small: ÷ scale factor"],
    sections: [
      { name: "Section A – Fluency", qs: [
        { q: "Find x.", svg: row([[rect(5, 2, 16), { sides: ["5 cm", "2 cm"] }], [rect(15, 6, 16), { sides: ["x", "6 cm"] }]], "A 5 by 2 rectangle and a similar rectangle x by 6.", 400, 50), a: "x = 15 cm", w: ["Scale factor 3"] },
        { q: "Find x.", svg: row([[rect(6, 4, 16), { sides: ["6 cm", "4 cm"] }], [rect(9, 6, 16), { sides: ["9 cm", "x"] }]], "A 6 by 4 rectangle and a similar rectangle 9 by x.", 400, 50), a: "x = 6 cm", w: ["Scale factor 1.5"] },
        { q: "Find x.", svg: row([[sas(3, 5, 60, 16), { sides: ["3 cm", "", "5 cm"] }], [sas(6, 10, 60, 16), { sides: ["6 cm", "", "x"] }]], "A triangle with sides 3 and 5 cm and a similar triangle with sides 6 cm and x.", 400, 50), a: "x = 10 cm", w: ["Scale factor 2"] },
        { q: "Find x.", svg: row([[sas(4, 6, 50, 16), { sides: ["4 cm", "", "x"] }], [sas(10, 15, 50, 16), { sides: ["10 cm", "", "15 cm"] }]], "A triangle with sides 4 cm and x and a similar triangle with sides 10 and 15 cm.", 400, 50), a: "x = 6 cm", w: ["Scale factor 2.5", "15 ÷ 2.5"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Side on small shape", "Matching side on big shape", "Scale factor"], rows: [
        { cells: ["3 cm", "12 cm", null], ans: [null, null, "4"] },
        { cells: ["5 cm", null, "2.5"], ans: [null, "12.5 cm", null] },
        { cells: [null, "21 cm", "3"], ans: ["7 cm", null, null] },
        { cells: ["8 cm", "20 cm", null], ans: [null, null, "2.5"] },
        { cells: [null, "9 cm", "1.5"], ans: ["6 cm", null, null] }
      ] } },
      { name: "Section C – Problems", qs: [
        { q: "DE is parallel to BC. Find BC.", svg: nested(4, 6, { AD: "4 cm", DB: "2 cm", DE: "5 cm", BC: "x" }, "Triangle ABC with DE parallel to BC. AD is 4 cm, DB is 2 cm, DE is 5 cm."), a: "7.5 cm", w: ["AB = 6 cm, scale factor 6 ÷ 4 = 1.5", "5 × 1.5"] },
        { q: "A 1.5 m post casts a shadow 2 m long. At the same time a tree casts a shadow 12 m long. How tall is the tree?", a: "9 m", w: ["The triangles are similar: scale factor 12 ÷ 2 = 6", "1.5 × 6"] },
        { q: "A photo 10 cm by 15 cm is enlarged so the 10 cm side becomes 25 cm. Find the length of the other side.", a: "37.5 cm", w: ["Scale factor 2.5", "15 × 2.5"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "A small triangle has sides 5 cm, 6 cm and 8 cm. A similar triangle has a longest side of 20 cm. Find its other two sides.", a: "12.5 cm and 15 cm", w: ["Scale factor 20 ÷ 8 = 2.5", "5 × 2.5 and 6 × 2.5"] },
        { q: "Shape B is similar to shape A. A 9 cm side on B matches a 6 cm side on A. Another side on B is 21 cm. Find the matching side on A.", a: "14 cm", w: ["Scale factor A to B = 1.5", "21 ÷ 1.5"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A 4 cm × 6 cm rectangle is similar to a 10 cm × x rectangle. Find x.", lines: ["10 − 4 = 6, so x = 6 + 6 = 12 cm"], a: "15 cm", w: ["Use a scale factor, not a difference: 10 ÷ 4 = 2.5", "6 × 2.5"] },
        { q: "DE is parallel to BC, with AD = 3 cm, DB = 2 cm and DE = 6 cm. Find BC.", lines: ["Scale factor = 3 ÷ 2 = 1.5", "BC = 6 × 1.5 = 9 cm"], a: "10 cm", w: ["Compare AB with AD: AB = 5 cm, so the scale factor is 5 ÷ 3", "6 × 5 ÷ 3 = 10"] }
      ] }
    ],
    ext: { qs: [
      { q: "In triangle ABC, DE is parallel to BC with D on AB. AD = 6 cm, DE = 4 cm and BC = 10 cm. Find DB.", a: "9 cm", w: ["Scale factor 10 ÷ 4 = 2.5", "AB = 6 × 2.5 = 15 cm", "DB = 15 − 6"] },
      { q: "Two similar cylinders have heights 6 cm and 9 cm. The small one has radius 4 cm. Find the radius of the big one.", a: "6 cm", w: ["Scale factor 1.5", "4 × 1.5"] },
      { q: "A model car is made to a scale of 1 : 40. The model is 11 cm long. How long is the real car, in metres?", a: "4.4 m", w: ["11 × 40 = 440 cm"] }
    ] }
  }
};

// ---------- congruence ----------
const base = sas(4, 3, 70, 18);
NOTES.U790 = {
  notes: [
    { h: "Congruent shapes" },
    { p: "Congruent shapes are **identical**: the same shape and the same size. One might be turned round or flipped over, but it would fit exactly on top of the other." },
    { svg: row([[base, { title: "A" }], [turn(base, 60), { title: "B" }], [turn(base, 0, true), { title: "C" }], [sas(6, 4.5, 70, 18), { title: "D" }]], "Four triangles: B is A turned, C is A flipped, D is a bigger copy of A.", 420, 40), cap: "A, B and C are congruent: B is turned and C is flipped. D is similar to A, but bigger, so it is not congruent." },
    { key: ["Congruent: all sides equal and all angles equal", "Similar: same angles, sides in the same ratio"] },
    { list: ["Translations, reflections and rotations always give congruent shapes.", "An enlargement gives a similar shape. It is only congruent if the scale factor is 1."] },
    { ex: { q: "Is a 3 cm by 5 cm rectangle congruent to a 5 cm by 3 cm rectangle?", w: ["One is the other turned through 90°", "**Yes, congruent**"] } },
    { ex: { q: "Two triangles both have angles of 40°, 60° and 80°. Are they congruent?", w: ["Equal angles make them similar", "They could be different sizes, so **not necessarily congruent**"] } },
    { tip: "Equal angles on their own do not prove shapes are congruent. The sides must match too." }
  ],
  sheet: {
    title: "Understanding Congruence",
    intro: "Congruent means exactly the same shape and size.",
    toolkit: ["Congruent: same shape and same size", "Similar: same shape, maybe a different size"],
    sections: [
      { name: "Section A – Fluency", note: "Congruent or not congruent?", cols: true, qs: [
        { q: "A shape and its reflection", a: "Congruent" },
        { q: "A shape and its enlargement by scale factor 3", a: "Not congruent", w: ["Similar"] },
        { q: "A shape and its rotation", a: "Congruent" },
        { q: "Two circles of radius 4 cm", a: "Congruent" },
        { q: "Squares with sides 3 cm and 4 cm", a: "Not congruent", w: ["Similar"] },
        { q: "A shape and its translation", a: "Congruent" }
      ] },
      { name: "Section B – Congruent, similar or neither?", note: "Compare each shape with shape A.", svg: row([[sas(3, 2, 90, 28), { title: "A", right: [0] }], [turn(sas(3, 2, 90, 28), 90), { title: "B", right: [0] }], [sas(6, 4, 90, 28), { title: "C", right: [0] }], [turn(sas(3, 2, 90, 28), 0, true), { title: "D", right: [0] }], [sas(3, 3, 90, 28), { title: "E", right: [0] }]], "Five right-angled triangles. A has legs 3 and 2. B is A turned. C has legs 6 and 4. D is A flipped. E has legs 3 and 3.", 520, 40), table: { head: ["Shapes", "Congruent, similar or neither"], rows: [
        { cells: ["A and B", null], ans: [null, "congruent"] },
        { cells: ["A and C", null], ans: [null, "similar"] },
        { cells: ["A and D", null], ans: [null, "congruent"] },
        { cells: ["A and E", null], ans: [null, "neither"] }
      ] } },
      { name: "Section C – Problems", qs: [
        { q: "Triangle ABC has AB = 5 cm, BC = 7 cm and angle B = 40°. Triangle PQR is congruent to ABC, with P matching A, Q matching B and R matching C. Write down PQ, QR and angle Q.", a: "PQ = 5 cm, QR = 7 cm, angle Q = 40°" },
        { q: "The two triangles are congruent. Find x and y.", svg: row([[sas(6, 4, 50, 18), { sides: ["6 cm", "", "4 cm"], angs: ["50°", "", ""] }], [turn(sas(6, 4, 50, 18), 180, true), { sides: ["x", "", "4 cm"], angs: ["y", "", ""] }]], "Two congruent triangles. One has sides 6 cm and 4 cm with 50 degrees between them. The other is flipped and turned, with x for the matching side and y for the matching angle.", 380), a: "x = 6 cm, y = 50°", w: ["x matches the 6 cm side, y matches the 50° angle"] },
        { q: "Name a quadrilateral that a diagonal always splits into two congruent triangles.", a: "Parallelogram (or rectangle, rhombus, square)" }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "Shape P is a rectangle 4 cm by 7 cm. Shape Q is congruent to P. Find the perimeter and the area of Q.", a: "22 cm and 28 cm²", w: ["Q is also 4 cm by 7 cm"] },
        { q: "Two triangles are congruent. One has angles 35° and 85°. Write down all three angles of the other.", a: "35°, 85° and 60°", w: ["180 − 35 − 85 = 60"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Two triangles both have angles 30°, 60° and 90°.", lines: ["They are congruent."], a: "Not necessarily congruent", w: ["Equal angles only show they are similar. They could be different sizes"] },
        { q: "A square has sides of 3 cm. A rhombus has sides of 3 cm.", lines: ["They are congruent."], a: "Not necessarily congruent", w: ["The rhombus's angles do not have to be 90°"] }
      ] }
    ],
    ext: { qs: [
      { q: "Describe two different ways to cut a 4 cm by 4 cm square into four congruent pieces.", a: "For example: four 2 cm squares, or four 1 cm × 4 cm strips", w: ["Cutting along both diagonals into four triangles also works"] },
      { q: "Explain why a diagonal always splits a rectangle into two congruent triangles.", a: "The triangles have the same three sides", w: ["Opposite sides of a rectangle are equal, and the diagonal is shared"] },
      { q: "Two triangles have the same perimeter. Must they be congruent? Explain.", a: "No", w: ["Sides 3, 4, 5 and sides 4, 4, 4 both have perimeter 12"] }
    ] }
  }
};

// Pairs for the congruence tests (side labels follow pts[0]→pts[1]→pts[2]→pts[0]).
const pSSS = sss(6, 7, 5, 20), pSAS = sas(6, 8, 50, 18), pASA = asa(9, 40, 70, 17), pRHS = [[0, 0], [6 * 17, 0], [0, -8 * 17]];
const pair = (P, o1, o2, th, mir, label) => row([[P, o1], [turn(P, th, mir), o2]], label, 400, 60);

NOTES.U866 = {
  notes: [
    { h: "Proving triangles are congruent" },
    { p: "You do not need to check all six measurements. Any one of these four tests is enough." },
    { table: { head: ["Test", "What must match"], rows: [["SSS", "all three sides"], ["SAS", "two sides and the angle **between** them"], ["ASA", "two angles and a matching side"], ["RHS", "a right angle, the hypotenuse and one other side"]] } },
    { svg: row([[pSSS, { sides: ["6", "7", "5"], title: "SSS" }], [pSAS, { sides: ["6", "", "8"], angs: ["50°", "", ""], title: "SAS" }], [pASA, { sides: ["9", "", ""], angs: ["40°", "70°", ""], title: "ASA" }], [pRHS, { sides: ["6", "10", ""], right: [0], title: "RHS" }]], "One triangle for each test, showing which measurements are given.", 460, 40), cap: "The measurements each test needs." },
    { key: ["AAA is not a test: equal angles only make triangles similar.", "Two sides and an angle that is not between them is not a test either."] },
    { ex: { q: "Triangle 1 has sides 5 cm, 7 cm and 9 cm. Triangle 2 has sides 9 cm, 5 cm and 7 cm. Are they congruent?", w: ["All three sides match", "**Congruent (SSS)**"] } },
    { ex: { q: "Are these triangles congruent? Give a reason.", svg: pair(pSAS, { sides: ["6 cm", "", "8 cm"], angs: ["50°", "", ""] }, { sides: ["6 cm", "", "8 cm"], angs: ["50°", "", ""] }, 150, true, "Two triangles, each with sides 6 and 8 cm and a 50 degree angle between them."), w: ["Two sides and the angle between them match", "**Congruent (SAS)**"] } },
    { tip: "For SAS the angle must be **between** the two sides. Write the test you used as your reason." }
  ],
  sheet: {
    title: "Congruent Triangles",
    intro: "Diagrams are not drawn accurately. Give the test as your reason.",
    toolkit: ["SSS      SAS (angle between)      ASA      RHS", "AAA is not a test"],
    sections: [
      { name: "Section A – Fluency", qs: [
        { q: "Are the triangles congruent? If they are, name the test.", svg: pair(pSSS, { sides: ["6", "7", "5"] }, { sides: ["6", "7", "5"] }, 120, false, "Two triangles with sides 5, 6 and 7."), a: "Yes, SSS" },
        { q: "Are the triangles congruent? If they are, name the test.", svg: pair(pRHS, { sides: ["6", "10", ""], right: [0] }, { sides: ["6", "10", ""], right: [0] }, 90, true, "Two right-angled triangles, each with hypotenuse 10 and a side of 6."), a: "Yes, RHS" },
        { q: "Are the triangles congruent? If they are, name the test.", svg: pair(pASA, { sides: ["9", "", ""], angs: ["40°", "70°", ""] }, { sides: ["9", "", ""], angs: ["40°", "70°", ""] }, 200, false, "Two triangles, each with a side of 9 and angles of 40 and 70 degrees at its ends."), a: "Yes, ASA" },
        { q: "Are the triangles congruent? If they are, name the test.", svg: row([[asa(6, 50, 60, 17), { angs: ["50°", "60°", "70°"] }], [asa(9, 50, 60, 17), { angs: ["50°", "60°", "70°"] }]], "Two triangles with angles 50, 60 and 70 degrees, different sizes.", 400, 60), a: "Not proven", w: ["Only the angles match (AAA)"] },
        { q: "Are the triangles congruent? If they are, name the test.", svg: pair(pSAS, { sides: ["6", "", "8"], angs: ["50°", "", ""] }, { sides: ["6", "", "8"], angs: ["50°", "", ""] }, 60, false, "Two triangles, each with sides 6 and 8 and 50 degrees between them."), a: "Yes, SAS" },
        { q: "Are the triangles congruent? If they are, name the test.", svg: row([[pSAS, { sides: ["6", "", "8"], angs: ["50°", "", ""] }], [sas(6, 8, 70, 18), { sides: ["6", "", "8"], angs: ["70°", "", ""] }]], "Two triangles with sides 6 and 8. One has 50 degrees between them, the other 70 degrees.", 400, 60), a: "No", w: ["The angles between the sides are different"] }
      ] },
      { name: "Section B – Is it enough?", table: { head: ["What matches", "Enough to prove congruent? Which test?"], rows: [
        { cells: ["Three sides", null], ans: [null, "Yes, SSS"] },
        { cells: ["Three angles", null], ans: [null, "No"] },
        { cells: ["Two sides and the angle between them", null], ans: [null, "Yes, SAS"] },
        { cells: ["Two angles and a matching side", null], ans: [null, "Yes, ASA"] },
        { cells: ["Right angle, hypotenuse and one other side", null], ans: [null, "Yes, RHS"] },
        { cells: ["Two sides and an angle not between them", null], ans: [null, "No"] }
      ] } },
      { name: "Section C – Proofs", qs: [
        { q: "AB = AC and M is the midpoint of BC. Prove that triangles ABM and ACM are congruent.", svg: (() => { const A = [90, 0], B = [0, 150], C = [180, 150], M = [90, 150]; let s = poly([A, B, C], { fill: "rgba(29,78,216,0.08)" }) + ln(...A, ...M) + ticks(...A, ...B, 1) + ticks(...A, ...C, 1) + ticks(...B, ...M, 2) + ticks(...M, ...C, 2); [[A, "A", 0, -14], [B, "B", -12, 8], [C, "C", 12, 8], [M, "M", 0, 16]].forEach(([p, n, dx, dy]) => s += t(p[0] + dx, p[1] + dy, n, { size: 15, b: true })); return svg(240, 210, `<g transform="translate(30,26)">${s}</g>`, "Isosceles triangle ABC with AB equal to AC, and M the midpoint of BC joined to A.", 220); })(), a: "Congruent by SSS", w: ["AB = AC (given)", "BM = CM (M is the midpoint)", "AM is shared"] },
        { q: "ABCD is a parallelogram. Prove that triangles ABC and CDA are congruent.", a: "Congruent by SSS", w: ["AB = CD and BC = DA (opposite sides of a parallelogram)", "AC is shared"] },
        { q: "Two ladders of the same length lean against a vertical wall. Their feet are the same distance from the wall. Explain why the triangles they make with the wall and the ground are congruent.", a: "Congruent by RHS", w: ["Right angle between wall and ground", "The ladders are equal hypotenuses", "The distances from the wall are equal"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "Triangles PQR and XYZ are congruent with P ↔ X, Q ↔ Y, R ↔ Z. PQ = 7 cm, QR = 10 cm and angle Q = 55°. Find XY, YZ and angle Y.", a: "XY = 7 cm, YZ = 10 cm, angle Y = 55°" },
        { q: "Kite ABCD has AB = AD and CB = CD. Show that triangles ABC and ADC are congruent, and explain why angle ABC = angle ADC.", a: "Congruent by SSS, so matching angles are equal", w: ["AB = AD, CB = CD and AC is shared", "Angle ABC and angle ADC match in the congruent triangles"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Two triangles both have angles 50°, 60° and 70°.", lines: ["Congruent by AAA."], a: "Not proven", w: ["AAA is not a test: the triangles could be different sizes"] },
        { q: "Each triangle has sides 5 cm and 7 cm, and a 30° angle opposite the 5 cm side.", lines: ["Congruent by SAS."], a: "Not proven", w: ["The 30° angle is not between the two sides, so SAS does not apply"] }
      ] }
    ],
    ext: { qs: [
      { q: "Prove that the diagonals of a rectangle ABCD are equal in length.", a: "AC = BD", w: ["In triangles ABC and BAD: AB is shared, BC = AD, angle B = angle A = 90°", "Congruent by SAS, so AC = BD"] },
      { q: "Explain why RHS works, using Pythagoras' theorem.", a: "The third side is fixed, so it becomes SSS", w: ["Third side = √(hypotenuse² − side²), the same in both triangles"] },
      { q: "Use two equilateral triangles to explain why AAA does not prove congruence.", a: "Sides 2 cm and 5 cm both have three 60° angles", w: ["Same angles, different sizes"] }
    ] }
  }
};

// Construction drawings: base AB, arcs or angle marks, and the finished triangle.
function conSSS(ab, bc, ca, labs) {
  const P = sss(ab, bc, ca), [A, B, C] = P, aA = Math.atan2(C[1] - A[1], C[0] - A[0]), aB = Math.atan2(C[1] - B[1], C[0] - B[0]), rA = ca * S, rB = bc * S, w = 0.22;
  const arcAt = (O, r, a) => `<path d="M${f(O[0] + r * Math.cos(a - w))},${f(O[1] + r * Math.sin(a - w))} A${f(r)},${f(r)} 0 0 1 ${f(O[0] + r * Math.cos(a + w))},${f(O[1] + r * Math.sin(a + w))}" fill="none" stroke="${PEN}" stroke-width="1.4"/>`;
  let s = arcAt(A, rA, aA) + arcAt(B, rB, aB);
  return { s, P, o: { sides: labs, names: ["A", "B", "C"], fill: "none" } };
}
const drawCon = (c, label) => { const all = c.P, xs = all.map(p => p[0]), ys = all.map(p => p[1]), pad = 36, x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad;
  return svg(Math.max(...xs) - x0 + pad, Math.max(...ys) - y0 + pad, `<g transform="translate(${f(-x0)},${f(-y0)})">${c.s}${shape(c.P, c.o)}</g>`, label, 320); };
const sssFig = (ab, bc, ca) => drawCon(conSSS(ab, bc, ca, [`${ab} cm`, `${bc} cm`, `${ca} cm`]), `Triangle ABC constructed with AB ${ab} cm, BC ${bc} cm and CA ${ca} cm, with the arcs left showing.`);
const sasFig = (ab, ac, A) => drawCon({ s: "", P: sas(ab, ac, A), o: { sides: [`${ab} cm`, "", `${ac} cm`], angs: [`${A}°`, "", ""], names: ["A", "B", "C"], fill: "none" } }, `Triangle ABC with AB ${ab} cm, AC ${ac} cm and angle A ${A} degrees.`);
const asaFig = (ab, A, B) => drawCon({ s: "", P: asa(ab, A, B), o: { sides: [`${ab} cm`, "", ""], angs: [`${A}°`, `${B}°`, ""], names: ["A", "B", "C"], fill: "none" } }, `Triangle ABC with AB ${ab} cm and angles of ${A} and ${B} degrees at A and B.`);

NOTES.U187 = {
  notes: [
    { h: "Three sides (SSS)" },
    { svg: sssFig(11, 8, 6), cap: "Sides 11 cm, 8 cm and 6 cm. The arcs cross at C." },
    { steps: ["Draw the longest side with a ruler and label its ends A and B.", "Set your compasses to the second length. Draw an arc from A.", "Set your compasses to the third length. Draw an arc from B.", "Join A and B to the point where the arcs cross."] },
    { h: "Two sides and the angle between (SAS)" },
    { svg: sasFig(7, 5, 50), cap: "AB = 7 cm, angle A = 50°, AC = 5 cm." },
    { steps: ["Draw one side with a ruler.", "Put the protractor on one end and mark the angle.", "Draw a line through the mark and measure the second side along it.", "Join the two ends."] },
    { h: "Two angles and the side between (ASA)" },
    { svg: asaFig(8, 40, 65), cap: "AB = 8 cm with angles of 40° at A and 65° at B." },
    { steps: ["Draw the side with a ruler.", "Measure one angle at each end with a protractor.", "Draw long lines through both marks. Where they cross is the third corner."] },
    { key: ["Ruler for lengths, protractor for angles, compasses for a third side", "Never rub out construction arcs"] },
    { tip: "Use a sharp pencil. Accurate drawings are checked to within 1 mm and 1°. If the arcs do not meet, check the three lengths can make a triangle." }
  ],
  sheet: {
    title: "Constructing Triangles",
    intro: "You need a ruler, a protractor, compasses and a sharp pencil. Leave all construction lines.",
    toolkit: ["SSS: ruler and compasses", "SAS and ASA: ruler and protractor"],
    sections: [
      { name: "Section A – Fluency", note: "Can these three lengths make a triangle? Write yes or no.", cols: true, qs: [
        { q: "3 cm, 4 cm, 5 cm", a: "Yes" },
        { q: "2 cm, 3 cm, 6 cm", a: "No", w: ["2 + 3 is less than 6"] },
        { q: "5 cm, 5 cm, 5 cm", a: "Yes" },
        { q: "4 cm, 4 cm, 9 cm", a: "No", w: ["4 + 4 is less than 9"] },
        { q: "6 cm, 7 cm, 12 cm", a: "Yes", w: ["6 + 7 = 13, more than 12"] },
        { q: "1 cm, 2 cm, 3 cm", a: "No", w: ["1 + 2 = 3: the triangle would be flat"] }
      ] },
      { name: "Section B – Which equipment?", table: { head: ["What you are given", "Equipment you need"], rows: [
        { cells: ["Three sides", null], ans: [null, "Ruler and compasses"] },
        { cells: ["Two sides and the angle between them", null], ans: [null, "Ruler and protractor"] },
        { cells: ["Two angles and the side between them", null], ans: [null, "Ruler and protractor"] },
        { cells: ["Sides of 5 cm, 5 cm and 5 cm", null], ans: [null, "Ruler and compasses"] }
      ] } },
      { name: "Section C – Construct", qs: [
        { q: "Construct triangle ABC with AB = 7 cm, BC = 6 cm and CA = 5 cm. Measure the largest angle.", svg: box(), a: "About 78°", w: ["The largest angle is at C, opposite the 7 cm side"], asvg: sssFig(7, 6, 5) },
        { q: "Construct triangle ABC with AB = 8 cm, AC = 6 cm and angle A = 50°. Measure BC.", svg: box(), a: "About 6.2 cm", asvg: sasFig(8, 6, 50) },
        { q: "Construct triangle ABC with AB = 7 cm, angle A = 45° and angle B = 60°. Measure AC and BC.", svg: box(), a: "AC ≈ 6.3 cm, BC ≈ 5.1 cm", w: ["Angle C = 75°"], asvg: asaFig(7, 45, 60) }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "Construct an equilateral triangle with sides of 6 cm. Measure one of its angles.", svg: box(320, 170), a: "60°" },
        { q: "Construct a triangle with a base of 8 cm and an angle of 50° at each end of the base. Measure the other two sides.", svg: box(320, 170), a: "Both about 6.2 cm", w: ["It is isosceles"] },
        { q: "Explain why nobody can construct a triangle with angles of 100° and 90°.", a: "100 + 90 = 190°, more than 180°" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Construct a triangle with sides 3 cm, 4 cm and 8 cm.", lines: ["The arcs didn't meet, so I made them bigger until they did."], a: "This triangle is impossible", w: ["3 + 4 = 7, which is less than 8, so the arcs can never meet"] },
        { q: "Construct a triangle with sides 6 cm and 8 cm and a 50° angle between them.", lines: ["Drew the 8 cm side, put the 50° angle at one end, then drew the 6 cm side from the other end."], a: "The 50° angle must be between the two sides", w: ["Draw the 6 cm side from the same corner as the 50° angle"] }
      ] }
    ],
    ext: { qs: [
      { q: "Construct a rhombus with sides of 5 cm and one diagonal of 8 cm. Measure the other diagonal.", a: "6 cm", w: ["The diagonal splits it into two triangles with sides 5, 5 and 8", "Half the other diagonal is 3 cm (Pythagoras: 5² − 4² = 9)"] },
      { q: "Construct a triangle with sides 5 cm, 12 cm and 13 cm. What do you notice about its largest angle? Explain.", a: "It is 90°", w: ["5² + 12² = 25 + 144 = 169 = 13²"] },
      { q: "A triangle has sides 4 cm and 6 cm, and an angle of 30° opposite the 4 cm side. Show that two different triangles fit this description.", a: "The 4 cm arc crosses the line twice", w: ["Draw the 6 cm side and the 30° angle at one end", "An arc of radius 4 cm from the other end crosses the line in two places"] }
    ] }
  }
};
})();
