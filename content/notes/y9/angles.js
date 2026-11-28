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
function polyA(angles, lens, labs, o = {}) {
  const n = angles.length, dirs = []; let d = o.start || 0;
  for (let i = 0; i < n; i++) { dirs.push(d); d += 180 - angles[(i + 1) % n]; }
  const pts = [[0, 0]]; let p = [0, 0];
  for (let i = 0; i < n - 2; i++) { p = [p[0] + lens[i] * Math.cos(dirs[i] / R2D), p[1] - lens[i] * Math.sin(dirs[i] / R2D)]; pts.push(p); }
  // p + a*u + b*v = 0
  const u = [Math.cos(dirs[n - 2] / R2D), -Math.sin(dirs[n - 2] / R2D)], v = [Math.cos(dirs[n - 1] / R2D), -Math.sin(dirs[n - 1] / R2D)];
  const det = u[0] * v[1] - u[1] * v[0], a = (-p[0] * v[1] + p[1] * v[0]) / det;
  pts.push([p[0] + a * u[0], p[1] + a * u[1]]);
  let s = poly(pts);
  pts.forEach((V, i) => { if (labs[i] != null) s += mk(V, pts[(i + 1) % n], pts[(i + n - 1) % n], labs[i], { noRight: !!o.noRight, r: 18, lr: labs[i] && labs[i].length > 2 ? 18 : 12 }); });
  (o.par || []).forEach(([i, k, rev]) => s += rev ? par(pts[(i + 1) % n], pts[i], k) : par(pts[i], pts[(i + 1) % n], k));
  (o.ticks || []).forEach(([i, k]) => s += tick(pts[i], pts[(i + 1) % n], k));
  return fit(s, pts, o.label || `A shape with angles ${labs.filter(Boolean).join(", ")}.`, o.max || 240);
}
function regular(n, o = {}) {
  const V = [0, 0], R = 70, pts = [...Array(n)].map((_, i) => at(V, 90 + i * 360 / n, R));
  let s = poly(pts);
  if (o.tris) for (let i = 2; i < n - 1; i++) s += ln(...pts[0], ...pts[i], { dash: "5 4", w: 1.4 });
  if (o.ext) { const P = pts[1], Q = pts[2], E = [Q[0] + (Q[0] - P[0]) * 0.6, Q[1] + (Q[1] - P[1]) * 0.6]; s += ln(...Q, ...E, { dash: "5 4", w: 1.5 }) + mk(Q, E, pts[3], o.ext) + mk(Q, pts[3], P, o.int); pts.push(E); }
  return fit(s, pts, o.label || `A regular polygon with ${n} sides.`, o.max || 200);
}

// ---------- shared diagrams ----------
const zPair = parallel(60, [["T", "dl", "a"], ["B", "ur", "a"]], "Alternate angles: a Z shape. The two angles marked a are equal.");
const fPair = parallel(60, [["T", "ur", "b"], ["B", "ur", "b"]], "Corresponding angles: an F shape. The two angles marked b are equal.");
const cPair = parallel(60, [["T", "dl", "c"], ["B", "ul", "d"]], "Co-interior angles: a C shape. c + d = 180°.");
const letters = parallel(65, [["T", "ur", "a"], ["T", "ul", "b"], ["T", "dl", "c"], ["T", "dr", "d"], ["B", "ur", "e"], ["B", "ul", "f"], ["B", "dl", "g"], ["B", "dr", "h"]], "Parallel lines crossed by a third line, with eight angles labelled. Top crossing: a upper right, b upper left, c lower left, d lower right. Bottom crossing: e upper right, f upper left, g lower left, h lower right.");
const zig = (() => { const B = [60, 40], D = [60, 160], E = [131.0, 119.1];
  let s = ln(0, 40, 220, 40) + ln(0, 160, 220, 160) + par([170, 40], [210, 40]) + par([170, 160], [210, 160]) + ln(...B, ...E) + ln(...D, ...E);
  s += mk(B, [220, 40], E, "48°") + mk(D, [220, 160], E, "30°") + mk(E, B, D, "x");
  s += t(B[0], 26, "B", { size: 14, b: true }) + t(D[0], 178, "D", { size: 14, b: true }) + t(E[0] + 14, E[1], "E", { size: 14, b: true });
  return svg(240, 200, s, "Two parallel lines. B is on the top line and D on the bottom line. E is between them. The angle between BE and the top line, on the right, is 48 degrees. The angle between DE and the bottom line, on the right, is 30 degrees. x is angle BED.", 240); })();
const zigAns = zig.replace("</svg>", ln(131, 119.1, 220, 119.1, { dash: "5 4", w: 1.4 }) + "</svg>");

NOTES.U655 = {
  notes: [
    { h: "The basic angle facts" },
    { table: { head: ["Fact", "Rule"], rows: [["Angles on a straight line", "add up to 180°"], ["Angles around a point", "add up to 360°"], ["Angles in a triangle", "add up to 180°"], ["Vertically opposite angles", "are equal"], ["Base angles of an isosceles triangle", "are equal"]] } },
    { svg: straight([130, 50], ["130°", "50°"]), cap: "On a straight line: 130 + 50 = 180" },
    { svg: cross(40, ["40°", "140°", "40°", "140°"], "Two lines crossing: opposite angles are equal, 40 and 40, 140 and 140."), cap: "Vertically opposite angles are equal." },
    { svg: tri(70, 70, ["70°", "70°", "40°"], { ticks: true, label: "Isosceles triangle with its two equal sides marked. Base angles 70 and 70, top angle 40." }), cap: "Isosceles: the two equal sides (marked) give two equal base angles." },
    { h: "Combining facts" },
    { p: "Most problems need two or more facts. Write the reason next to each step." },
    { ex: { q: "Find angle x.", svg: tri(55, 55, ["55°", "", "70°"], { ext: "x", label: "Triangle with angles 55 and 70 degrees. Its base is extended to the right, and x is the angle outside the triangle." }),
      w: ["Angle at the right corner: 180 − 55 − 70 = 55° (angles in a triangle)", "x = 180 − 55 **= 125°** (angles on a straight line)"] } },
    { tip: "Shortcut: the exterior angle of a triangle equals the two opposite interior angles added together. 55 + 70 = 125 ✓" }
  ],
  sheet: {
    title: "Combining Angle Facts",
    intro: "Give a reason for each answer. Diagrams are not drawn accurately.",
    toolkit: ["Straight line 180°      Around a point 360°      Triangle 180°", "Vertically opposite: equal      Isosceles: base angles equal"],
    sections: [
      { name: "Section A – Fluency", note: "Find x.", cols: true, qs: [
        { q: "", svg: straight([125, 55], ["125°", "x"]), a: "55°", w: ["Straight line"] },
        { q: "", svg: around([110, 140, 110], ["110°", "140°", "x"]), a: "110°", w: ["Around a point"] },
        { q: "", svg: tri(48, 67, ["48°", "67°", "x"]), a: "65°", w: ["Triangle"] },
        { q: "", svg: cross(72, ["72°", "", "x", ""]), a: "72°", w: ["Vertically opposite"] },
        { q: "", svg: tri(70, 70, ["x", "", "40°"], { ticks: true }), a: "70°", w: ["Isosceles: (180 − 40) ÷ 2"] },
        { q: "", svg: straight([47, 65, 68], ["47°", "x", "68°"]), a: "65°", w: ["180 − 47 − 68"] }
      ] },
      { name: "Section B – Using algebra", note: "Find x.", cols: true, qs: [
        { q: "", svg: straight([45, 135], ["x", "3x"]), a: "x = 45°", w: ["4x = 180"] },
        { q: "", svg: tri(30, 60, ["x", "2x", "3x"]), a: "x = 30°", w: ["6x = 180"] },
        { q: "", svg: around([72, 108, 144, 36], ["2x", "3x", "4x", "x"]), a: "x = 36°", w: ["10x = 360"] }
      ] },
      { name: "Section C – More than one step", qs: [
        { q: "Find angle BCD.", svg: tri(55, 55, ["55°", "", "70°"], { ext: "x", names: ["A", "C", "B", "D"], label: "Triangle ABC with angle A = 55 and angle B = 70. AC is extended to D. x is angle BCD." }), a: "125°", w: ["Angle BCA = 180 − 55 − 70 = 55° (angles in a triangle)", "x = 180 − 55 (angles on a straight line)"] },
        { q: "An isosceles triangle has base angles of x and a top angle of 2x. Find x.", a: "x = 45°", w: ["x + x + 2x = 180"] },
        { q: "Two angles on a straight line are ~(2x + 10)°~ and ~(3x − 20)°~. Find x.", a: "x = 38", w: ["5x − 10 = 180"] },
        { q: "In triangle ABC, AB = AC and angle B = 72°. Find angle A.", a: "36°", w: ["Angle C = 72° (isosceles)", "180 − 144"] }
      ] },
      { name: "Section D – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Two angles on a straight line are 130° and x. Find x.", lines: ["x = 360 − 130 = 230°"], a: "50°", w: ["Angles on a straight line add up to 180°, not 360°"] },
        { q: "An isosceles triangle has a top angle of 50°. Find each base angle.", lines: ["The base angles are also 50°."], a: "65°", w: ["The two base angles are equal to each other: (180 − 50) ÷ 2"] }
      ] }
    ],
    ext: { qs: [
      { q: "In triangle ABC, angle A = x, angle B = x + 20 and angle C = 2x. Find all three angles.", a: "40°, 60° and 80°", w: ["4x + 20 = 180, so x = 40"] },
      { q: "Prove that the exterior angle of a triangle equals the sum of the two opposite interior angles.", a: "Exterior = 180 − c = a + b", w: ["Call the interior angles a, b and c, with the exterior angle next to c", "a + b + c = 180 (triangle) and exterior + c = 180 (straight line)", "So exterior = a + b"] }
    ] }
  }
};

NOTES.U826 = {
  notes: [
    { h: "Parallel lines" },
    { p: "Parallel lines never meet. They are marked with matching arrows. A line crossing them makes angles that are linked." },
    { svg: zPair, cap: "Alternate angles are equal. Look for a Z shape." },
    { svg: fPair, cap: "Corresponding angles are equal. Look for an F shape." },
    { svg: cPair, cap: "Co-interior angles add up to 180°. Look for a C (or U) shape." },
    { ex: { q: "One angle between two parallel lines is 72°. Find its alternate angle and its co-interior angle.", w: ["Alternate angle = **72°** (alternate angles are equal)", "Co-interior angle = 180 − 72 **= 108°** (co-interior angles add up to 180°)"] } },
    { tip: "Always name the rule. 'Z angles' is not enough in an exam: write 'alternate angles are equal'." }
  ],
  sheet: {
    title: "Angles on Parallel Lines",
    intro: "Give a reason for each answer.",
    toolkit: ["Alternate (Z): equal      Corresponding (F): equal", "Co-interior (C): add up to 180°"],
    sections: [
      { name: "Section A – Fluency", note: "Find x and name the rule.", cols: true, qs: [
        { q: "", svg: parallel(72, [["T", "dl", "72°"], ["B", "ur", "x"]]), a: "72°", w: ["Alternate"] },
        { q: "", svg: parallel(65, [["T", "ul", "115°"], ["B", "ul", "x"]]), a: "115°", w: ["Corresponding"] },
        { q: "", svg: parallel(64, [["T", "dl", "64°"], ["B", "ul", "x"]]), a: "116°", w: ["Co-interior"] },
        { q: "", svg: parallel(98, [["T", "dl", "98°"], ["B", "ul", "x"]]), a: "82°", w: ["Co-interior"] },
        { q: "", svg: parallel(41, [["T", "ur", "41°"], ["B", "dl", "x"]]), a: "41°", w: ["Corresponding, then vertically opposite"] },
        { q: "", svg: parallel(50, [["T", "ul", "130°"], ["B", "dr", "x"]]), a: "130°", w: ["Vertically opposite, then corresponding"] }
      ] },
      { name: "Section B – Name the pair", note: "Use the diagram. Write alternate, corresponding, co-interior or vertically opposite.", svg: letters, table: { head: ["Angles", "Type of pair"], rows: [
        { cells: ["a and e", null], ans: [null, "corresponding"] },
        { cells: ["c and e", null], ans: [null, "alternate"] },
        { cells: ["c and f", null], ans: [null, "co-interior"] },
        { cells: ["d and f", null], ans: [null, "alternate"] },
        { cells: ["b and d", null], ans: [null, "vertically opposite"] },
        { cells: ["d and e", null], ans: [null, "co-interior"] }
      ] } },
      { name: "Section C – Using algebra", qs: [
        { q: "In the Section B diagram, angle c = 4x − 20 and angle e = 2x + 30. Find x.", a: "x = 25", w: ["Alternate angles are equal: 4x − 20 = 2x + 30"] },
        { q: "Two co-interior angles are ~(2x + 10)°~ and ~(3x − 10)°~. Find x and both angles.", a: "x = 36; 82° and 98°", w: ["5x = 180"] }
      ] },
      { name: "Section D – Hidden parallels", qs: [
        { q: "Find angle x.", svg: zig, a: "78°", w: ["Draw a line through E parallel to the others", "Alternate angles: 48° + 30°"], asvg: zigAns }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Two co-interior angles: one is 64°. Find the other.", lines: ["Co-interior angles are equal, so 64°."], a: "116°", w: ["Co-interior angles add up to 180°"] },
        { q: "Name the pair of angles in an F shape.", lines: ["Alternate angles"], a: "Corresponding angles", w: ["Alternate angles make a Z shape"] }
      ] }
    ],
    ext: { qs: [
      { q: "Use parallel lines to prove that the angles in a triangle add up to 180°.", a: "The three angles fit on a straight line", w: ["Draw a line through the top corner parallel to the base", "The two base angles reappear at the top as alternate angles", "Together with the top angle they make a straight line: 180°"] },
      { q: "Explain why co-interior angles add up to 180°.", a: "Corresponding angle + the angle next to it on a straight line = 180°", w: ["Replace one co-interior angle by its corresponding angle", "That angle and the other co-interior angle lie on a straight line"] }
    ] }
  }
};

const quadG = polyA([90, 85, 110, 75], [150, 120], ["90°", "85°", "110°", "x"], { label: "A quadrilateral with angles 90, 85, 110 and x." });
const para = polyA([65, 115, 65, 115], [160, 90], ["65°", "x", "y", "115°"], { par: [[0, 1], [2, 1, 1], [1, 2], [3, 2, 1]], label: "A parallelogram with one angle 115 degrees and angles x and y." });
const kite = polyA([120, 85, 70, 85], [95, 143.5], ["120°", "x", "70°", "x"], { start: -30, ticks: [[0, 1], [1, 2], [2, 2], [3, 1]], label: "A kite with angles 120, 70 and two equal angles x." });
const trap = polyA([70, 80, 100, 110], [200, 80], ["70°", "80°", "100°", "x"], { par: [[0, 1], [2, 1, 1]], label: "A trapezium with parallel top and bottom. Bottom angles 70 and 80, top right 100, top left x." });
const rhom = polyA([48, 132, 48, 132], [110, 110], ["48°", "x", "", ""], { par: [[0, 1], [2, 1, 1], [1, 2], [3, 2, 1]], label: "A rhombus with an angle of 48 degrees and angle x next to it." });

NOTES.U329 = {
  notes: [
    { h: "Angles in a quadrilateral" },
    { key: ["The angles in any quadrilateral add up to 360°."] },
    { p: "A diagonal splits a quadrilateral into two triangles, and 2 × 180° = 360°." },
    { ex: { q: "A quadrilateral has angles 90°, 85° and 110°. Find the fourth angle.", w: ["360 − 90 − 85 − 110 **= 75°**"] } },
    { h: "Special quadrilaterals" },
    { table: { head: ["Shape", "Sides", "Angles", "Diagonals"], rows: [
      ["Square", "4 equal, 2 pairs parallel", "all 90°", "equal, cross at 90°"],
      ["Rectangle", "opposite sides equal and parallel", "all 90°", "equal"],
      ["Parallelogram", "opposite sides equal and parallel", "opposite angles equal", "bisect each other"],
      ["Rhombus", "4 equal, 2 pairs parallel", "opposite angles equal", "cross at 90°"],
      ["Kite", "2 pairs of equal adjacent sides", "one pair of equal angles", "cross at 90°"],
      ["Trapezium", "1 pair of parallel sides", "co-interior pairs add to 180°", "—"]] } },
    { svg: para, cap: "Parallelogram: opposite angles are equal, and angles next to each other add up to 180°." },
    { ex: { q: "A parallelogram has one angle of 115°. Find the other three.", w: ["The opposite angle is also **115°**", "The other two are 180 − 115 **= 65°** each"] } },
    { tip: "In a kite, the equal angles are the ones between the unequal sides, not the top and bottom." }
  ],
  sheet: {
    title: "Properties of Quadrilaterals",
    intro: "Give a reason for each answer. Diagrams are not drawn accurately.",
    toolkit: ["Angles in a quadrilateral add up to 360°", "Parallel sides: co-interior angles add up to 180°"],
    sections: [
      { name: "Section A – Fluency", note: "Find the missing angles.", cols: true, qs: [
        { q: "", svg: quadG, a: "x = 75°", w: ["360 − 285"] },
        { q: "", svg: para, a: "x = 115°, y = 65°", w: ["Opposite angles equal; neighbours add to 180°"] },
        { q: "", svg: kite, a: "x = 85°", w: ["(360 − 190) ÷ 2"] },
        { q: "", svg: trap, a: "x = 110°", w: ["Co-interior with 70°"] },
        { q: "", svg: rhom, a: "x = 132°", w: ["180 − 48"] }
      ] },
      { name: "Section B – Properties", note: "Answer yes or no.", table: { head: ["Shape", "All sides equal?", "Opposite angles equal?", "Diagonals cross at 90°?"], rows: [
        { cells: ["Square", null, null, null], ans: [null, "yes", "yes", "yes"] },
        { cells: ["Rectangle", null, null, null], ans: [null, "no", "yes", "no"] },
        { cells: ["Parallelogram", null, null, null], ans: [null, "no", "yes", "no"] },
        { cells: ["Rhombus", null, null, null], ans: [null, "yes", "yes", "yes"] },
        { cells: ["Kite", null, null, null], ans: [null, "no", "no (one pair)", "yes"] }
      ] } },
      { name: "Section C – Using algebra", qs: [
        { q: "A quadrilateral has angles x, 2x, 3x and 4x. Find each angle.", a: "36°, 72°, 108° and 144°", w: ["10x = 360"] },
        { q: "Two angles next to each other in a parallelogram are ~(3x + 10)°~ and ~(2x + 20)°~. Find both angles.", a: "100° and 80°", w: ["5x + 30 = 180, so x = 30"] }
      ] },
      { name: "Section D – Which shape?", cols: true, qs: [
        { q: "4 equal sides, but no right angles", a: "Rhombus" },
        { q: "Exactly one pair of parallel sides", a: "Trapezium" },
        { q: "4 right angles, diagonals not at 90°", a: "Rectangle" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A kite has angles of 100° and 60°, and two equal angles x. Find x.", lines: ["x = (180 − 160) ÷ 2 = 10°"], a: "100°", w: ["Angles in a quadrilateral add up to 360°: (360 − 160) ÷ 2"] },
        { q: "Is a square a rhombus?", lines: ["No, because a rhombus can't have right angles."], a: "Yes", w: ["A square has 4 equal sides, so it is a special rhombus"] }
      ] }
    ],
    ext: { qs: [
      { q: "ABCD is a parallelogram. Angle A is twice angle B. Find all four angles.", a: "120°, 60°, 120°, 60°", w: ["A + B = 180 and A = 2B, so 3B = 180"] },
      { q: "Explain why a trapezium can't have exactly three right angles.", a: "The fourth angle would also be 90°", w: ["360 − 270 = 90"] }
    ] }
  }
};

const pent = polyA([100, 120, 95, 110, 115], [110, 90, 100], ["100°", "120°", "95°", "110°", "x"], { label: "A pentagon with angles 100, 120, 95, 110 and x." });
const hex = polyA([130, 110, 140, 120, 100, 120], [90, 80, 90, 80], ["130°", "110°", "140°", "120°", "100°", "x"], { label: "A hexagon with angles 130, 110, 140, 120, 100 and x." });

NOTES.U427 = {
  notes: [
    { h: "Sum of the interior angles" },
    { p: "From one corner, draw diagonals to split a polygon into triangles. A polygon with n sides makes **n − 2** triangles." },
    { svg: regular(5, { tris: true, label: "A pentagon split into 3 triangles by diagonals from one corner." }), cap: "A pentagon makes 3 triangles: 3 × 180 = 540°." },
    { key: ["Sum of interior angles = (n − 2) × 180°"] },
    { table: { head: ["Sides", "3", "4", "5", "6", "8", "10"], rows: [["Sum", "180°", "360°", "540°", "720°", "1080°", "1440°"]] } },
    { h: "Regular polygons" },
    { p: "In a **regular** polygon every side and every angle is the same. The exterior angles always add up to **360°**." },
    { svg: regular(6, { ext: "60°", int: "120°", label: "A regular hexagon with one side extended: exterior angle 60, interior angle 120." }), cap: "Exterior angle = 360 ÷ 6 = 60°. Interior = 180 − 60 = 120°." },
    { key: ["Exterior angle = 360° ÷ n", "Interior angle = 180° − exterior angle"] },
    { ex: { q: "A regular polygon has exterior angles of 24°. How many sides does it have?", w: ["360 ÷ 24 **= 15 sides**"] } },
    { tip: "Find the exterior angle first. It is much easier than working with the interior angle sum." }
  ],
  sheet: {
    title: "Angles in Polygons",
    intro: "Show your working.",
    toolkit: ["Interior sum = (n − 2) × 180°", "Regular: exterior = 360 ÷ n      interior = 180 − exterior"],
    sections: [
      { name: "Section A – Complete the table", table: { head: ["Polygon", "Sides", "Sum of interior angles", "Each interior angle (regular)", "Each exterior angle (regular)"], rows: [
        { cells: ["Triangle", "3", null, null, null], ans: [null, null, "180°", "60°", "120°"] },
        { cells: ["Square", "4", null, null, null], ans: [null, null, "360°", "90°", "90°"] },
        { cells: ["Pentagon", "5", null, null, null], ans: [null, null, "540°", "108°", "72°"] },
        { cells: ["Hexagon", "6", null, null, null], ans: [null, null, "720°", "120°", "60°"] },
        { cells: ["Octagon", "8", null, null, null], ans: [null, null, "1080°", "135°", "45°"] },
        { cells: ["Decagon", "10", null, null, null], ans: [null, null, "1440°", "144°", "36°"] }
      ] } },
      { name: "Section B – Irregular polygons", note: "Diagrams are not drawn accurately.", qs: [
        { q: "Find angle x in this pentagon.", svg: pent, a: "115°", w: ["540 − 425"] },
        { q: "Find angle x in this hexagon.", svg: hex, a: "120°", w: ["720 − 600"] }
      ] },
      { name: "Section C – How many sides?", cols: true, qs: [
        { q: "A regular polygon has exterior angles of 24°.", a: "15 sides", w: ["360 ÷ 24"] },
        { q: "A regular polygon has interior angles of 140°.", a: "9 sides", w: ["Exterior 40°, 360 ÷ 40"] },
        { q: "A regular polygon has interior angles of 150°.", a: "12 sides", w: ["Exterior 30°"] },
        { q: "Can a regular polygon have interior angles of 100°? Explain.", a: "No", w: ["Exterior 80°, and 360 ÷ 80 = 4.5 is not a whole number"] }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "A regular hexagon and a square share a side and meet at a point. Find the angle left over at that point.", a: "150°", w: ["360 − 120 − 90"] },
        { q: "Explain why regular pentagons do not tessellate (fit together with no gaps).", a: "108° does not divide exactly into 360°", w: ["360 ÷ 108 = 3.33…"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the sum of the interior angles of a decagon.", lines: ["10 × 180 = 1800°"], a: "1440°", w: ["Use (n − 2) × 180 = 8 × 180"] },
        { q: "Find each interior angle of a regular octagon.", lines: ["360 ÷ 8 = 45°"], a: "135°", w: ["45° is the exterior angle. Interior = 180 − 45"] }
      ] }
    ],
    ext: { qs: [
      { q: "The interior angles of a polygon add up to 2340°. How many sides does it have?", a: "15", w: ["(n − 2) × 180 = 2340", "n − 2 = 13"] },
      { q: "Each interior angle of a regular polygon is 4 times its exterior angle. How many sides does it have?", a: "10", w: ["5 × exterior = 180, so exterior = 36°", "360 ÷ 36"] }
    ] }
  }
};
})();
