// Year 9 Spring: Pythagoras' theorem. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, dot, rightAngle, plot } = window.D;
const unit = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; };

// Draw a polygon with side labels. pts in screen coords; labs[i] labels side i → i+1. ra: indices with right angles.
function shape(pts, labs, o = {}) {
  const n = pts.length, cx = pts.reduce((a, p) => a + p[0], 0) / n, cy = pts.reduce((a, p) => a + p[1], 0) / n;
  let s = poly(pts, { fill: o.fill || "none" });
  (o.ra || []).forEach(i => { s += rightAngle(...pts[i], unit(pts[i], pts[(i + 1) % n]), unit(pts[i], pts[(i + n - 1) % n]), 11); });
  labs.forEach((L, i) => {
    if (!L) return;
    const p = pts[i], q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    let nx = -(q[1] - p[1]), ny = q[0] - p[0]; const d = Math.hypot(nx, ny); nx /= d; ny /= d;
    if ((m[0] - cx) * nx + (m[1] - cy) * ny < 0) { nx = -nx; ny = -ny; }
    const off = o.off || 18;
    s += t(m[0] + nx * (off + Math.abs(nx) * 16), m[1] + ny * off + 5, L, { size: 17, b: L === "x" });
  });
  (o.extra || []).forEach(e => s += e);
  return s;
}
// Right-angled triangle from leg lengths a (horizontal) and b (vertical). corner: "bl" | "br" | "tl" | "tr".
function rt(a, b, labs, o = {}) {
  const k = (o.size || 130) / Math.max(a, b), A = a * k, B = b * k, x0 = 40, y0 = 20;
  const C = { bl: [[x0, y0 + B], [x0 + A, y0 + B], [x0, y0]], br: [[x0 + A, y0 + B], [x0 + A, y0], [x0, y0 + B]],
    tl: [[x0, y0], [x0, y0 + B], [x0 + A, y0]], tr: [[x0 + A, y0], [x0, y0], [x0 + A, y0 + B]] }[o.corner || "bl"];
  // C[0] = right angle, C[1] and C[2] the other corners. labs = [leg on C0→C1, hypotenuse, leg on C2→C0]
  const L = ["br", "tl"].includes(o.corner) ? [labs[2], labs[1], labs[0]] : labs; // labs are always [horizontal, hypotenuse, vertical]
  const s = shape(C, L, { ra: [0] });
  return svg(A + 2 * x0 + 10, B + y0 + 34, s, o.label || `A right-angled triangle with sides labelled ${labs.filter(Boolean).join(", ")}.`, o.max || A + 90);
}

// 3-4-5 triangle with squares on each side.
const squares = (() => {
  const k = 26, P = [[110, 190], [110 + 4 * k, 190], [110, 190 - 3 * k]];
  const cx = (P[0][0] + P[1][0] + P[2][0]) / 3, cy = (P[0][1] + P[1][1] + P[2][1]) / 3;
  let s = "";
  const labs = ["16", "25", "9"], cols = ["rgba(29,78,216,0.10)", "rgba(29,78,216,0.22)", "rgba(29,78,216,0.10)"];
  [[0, 1], [1, 2], [2, 0]].forEach(([i, j], idx) => {
    const p = P[i], q = P[j]; let nx = -(q[1] - p[1]), ny = q[0] - p[0];
    const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if ((m[0] - cx) * nx + (m[1] - cy) * ny < 0) { nx = -nx; ny = -ny; }
    const sq = [p, q, [q[0] + nx, q[1] + ny], [p[0] + nx, p[1] + ny]];
    s += poly(sq, { fill: cols[idx], w: 1.6 });
    s += t((p[0] + q[0]) / 2 + nx / 2, (p[1] + q[1]) / 2 + ny / 2, labs[idx], { size: 16, b: true });
  });
  s += poly(P, { fill: "#fff" }) + rightAngle(...P[0], [1, 0], [0, -1], 10);
  s += t(110 + 2 * k, 205, "4", { size: 13 }) + t(98, 190 - 1.5 * k, "3", { size: 13, a: "end" }) + t(110 + 2 * k + 10, 190 - 1.5 * k - 8, "5", { size: 13 });
  return svg(320, 335, `<g transform="translate(10,30)">${s}</g>`, "A right-angled triangle with sides 3, 4 and 5, with a square drawn on each side. The squares have areas 9, 16 and 25.", 300);
})();

// Isosceles triangle with its height.
function iso(base, side, labs, label) {
  const h = Math.sqrt(side * side - base * base / 4), k = 150 / Math.max(base, h), B = base * k, H = h * k, x0 = 30, y0 = 20;
  const P = [[x0, y0 + H], [x0 + B, y0 + H], [x0 + B / 2, y0]];
  let s = shape(P, [labs[0], labs[1], labs[1]]) + ln(x0 + B / 2, y0, x0 + B / 2, y0 + H, { dash: "5 4", w: 1.5 }) + rightAngle(x0 + B / 2, y0 + H, [1, 0], [0, -1], 10);
  if (labs[2]) s += t(x0 + B / 2 + 8, y0 + H * 0.72 + 5, labs[2], { size: 14, a: "start", b: labs[2] === "h" });
  return svg(B + 2 * x0, H + y0 + 34, s, label, B + 2 * x0);
}
const ladder = (L, foot, labs) => {
  const k = 150 / L, F = foot * k, Hh = Math.sqrt(L * L - foot * foot) * k, x0 = 60, y0 = 16;
  let s = ln(x0, y0 - 6, x0, y0 + Hh + 2, { w: 4 }) + ln(x0 - 20, y0 + Hh, x0 + F + 30, y0 + Hh, { w: 2 });
  s += ln(x0 + F, y0 + Hh, x0, y0, { w: 3 }) + rightAngle(x0, y0 + Hh, [1, 0], [0, -1], 10);
  s += t(x0 + F / 2 + 14, y0 + Hh / 2 - 6, labs[0], { size: 14, a: "start" }) + t(x0 + F / 2, y0 + Hh + 16, labs[1], { size: 14 }) + t(x0 - 10, y0 + Hh / 2, labs[2], { size: 14, a: "end", b: labs[2] === "h" });
  return svg(x0 + F + 50, y0 + Hh + 30, s, `A ladder leaning against a wall. Ladder ${labs[0]}, foot ${labs[1]} from the wall, height ${labs[2]}.`, 220);
};
const rectDiag = (w, h, labs) => { const k = 180 / Math.max(w, h), W = w * k, H = h * k, x = 20, y = 14;
  return svg(W + 60, H + 46, poly([[x, y], [x + W, y], [x + W, y + H], [x, y + H]]) + ln(x, y + H, x + W, y, { w: 2 }) + t(x + W / 2, y + H + 16, labs[0], { size: 14 }) + t(x + W + 8, y + H / 2, labs[1], { size: 14, a: "start" }) + t(x + W / 2 - 10, y + H / 2 - 12, labs[2], { size: 14, b: true }),
    `A rectangle ${labs[0]} by ${labs[1]} with a diagonal ${labs[2]}.`, W + 60); };
const coord = (A, B, show) => plot({ xmin: Math.min(A[0], B[0], 0) - 3, xmax: Math.max(A[0], B[0]) + 1, ymin: Math.min(A[1], B[1], 0) - 1, ymax: Math.max(A[1], B[1]) + 1, u: 26 }, P =>
  (show ? P.seg(A[0], A[1], B[0], A[1], { dash: "5 4", w: 1.6 }) + P.seg(B[0], A[1], B[0], B[1], { dash: "5 4", w: 1.6 }) + P.text((A[0] + B[0]) / 2, A[1] - 0.45 * Math.sign(B[1] - A[1] || 1), String(Math.abs(B[0] - A[0])), { size: 13, b: true }) + P.text(B[0] + 0.45, (A[1] + B[1]) / 2, String(Math.abs(B[1] - A[1])), { size: 13, b: true, a: "start" }) : "") +
  P.seg(...A, ...B) + P.pt(...A, `A(${A})`.replace(",", ", ").replace(/-/g, "−"), { dx: -10, dy: 5, a: "end" }) + P.pt(...B, `B(${B})`.replace(",", ", ").replace(/-/g, "−")),
  `Coordinate grid showing A(${A}) and B(${B}) joined by a line${show ? ", with a right-angled triangle drawn under it" : ""}.`);
const twoTri = (() => {
  const k = 9, A = [40, 40 + 12 * k], B = [40 + 9 * k, 40 + 12 * k], C = [40, 40];
  // CB = 15 (hypotenuse of first). D: from C, perpendicular to CB, length 8, on the far side from A.
  const u = unit(C, B), n = [u[1], -u[0]], D = [C[0] + n[0] * 8 * k, C[1] + n[1] * 8 * k];
  let s = shape([A, B, C], ["9 cm", "", "12 cm"], { ra: [0] }) + poly([C, B, D]) + rightAngle(...C, u, n, 11);
  s += t((C[0] + D[0]) / 2 - 14, (C[1] + D[1]) / 2 - 6, "8 cm", { size: 14, a: "end" }) + t((B[0] + D[0]) / 2 + 12, (B[1] + D[1]) / 2, "x", { size: 15, b: true, a: "start" });
  const xs = [A, B, C, D].map(p => p[0]), ys = [A, B, C, D].map(p => p[1]), mx = Math.min(...xs) - 60, my = Math.min(...ys) - 20;
  return svg(Math.max(...xs) - mx + 40, Math.max(...ys) - my + 34, `<g transform="translate(${-mx},${-my})">${s}</g>`, "Two right-angled triangles. The first has legs 9 cm and 12 cm. Its hypotenuse is a leg of the second triangle, whose other leg is 8 cm. The hypotenuse of the second triangle is x.", 300);
})();
const trapz = svg(260, 170, shape([[30, 140], [222, 140], [150, 44], [30, 44]], ["16 cm", "", "10 cm", "8 cm"], { ra: [0, 3] }), "A right-angled trapezium. Bottom 16 cm, top 10 cm, height 8 cm. The slanted side is unknown.", 260);

// Fit any shape (screen points) into an svg. labs label sides i → i+1, verts label corners, ra marks right angles.
function fig(pts, labs, o = {}) {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), mx = Math.min(...xs) - 50, my = Math.min(...ys) - 30;
  const n = pts.length, cx = xs.reduce((a, b) => a + b, 0) / n, cy = ys.reduce((a, b) => a + b, 0) / n;
  let s = shape(pts, labs, { ra: o.ra || [], extra: o.extra });
  (o.verts || []).forEach((v, i) => { if (!v) return; const [x, y] = pts[i], d = Math.hypot(x - cx, y - cy); s += t(x + (x - cx) / d * 18, y + (y - cy) / d * 18 + 6, v, { size: 17, b: true }); });
  const W = Math.max(...xs) - mx + 50, H = Math.max(...ys) - my + 30;
  return svg(W, H, `<g transform="translate(${-mx},${-my})">${s}</g>`, o.label || "A shape.", o.max || W);
}
// Right-angled triangle at corner C, legs a and b (pixels), first leg at angle deg (screen, clockwise from east).
function rtAt(C, deg, a, b, labs, o = {}) {
  const r = deg * Math.PI / 180, u = [Math.cos(r), Math.sin(r)], v = [-u[1], u[0]];
  const pts = [C, [C[0] + u[0] * a, C[1] + u[1] * a], [C[0] + v[0] * b, C[1] + v[1] * b]];
  return fig(pts, labs, { ...o, ra: [0] });
}
const rhombus = (() => { const k = 12, c = [150, 100], P = [[c[0] - 8 * k, c[1]], [c[0], c[1] - 6 * k], [c[0] + 8 * k, c[1]], [c[0], c[1] + 6 * k]];
  let s = poly(P) + ln(...P[0], ...P[2], { dash: "5 4", w: 1.5 }) + ln(...P[1], ...P[3], { dash: "5 4", w: 1.5 }) + rightAngle(...c, [1, 0], [0, -1], 9);
    return svg(300, 200, s, "A rhombus with its two diagonals drawn dashed, crossing at right angles in the middle.", 300); })();
const splitTri = (() => { const k = 8, A = [40 + 5 * k, 20], B = [40, 20 + 12 * k], D = [40 + 5 * k, 20 + 12 * k], C = [40 + 21 * k, 20 + 12 * k];
  let s = poly([A, B, C]) + ln(...A, ...D, { dash: "5 4", w: 1.6 }) + rightAngle(...D, [1, 0], [0, -1], 10);
  s += t(A[0], A[1] - 6, "A", { size: 14, b: true }) + t(B[0] - 12, B[1] + 6, "B", { size: 14, b: true }) + t(C[0] + 12, C[1] + 6, "C", { size: 14, b: true }) + t(D[0], D[1] + 20, "D", { size: 15, b: true });
  s += t((A[0] + B[0]) / 2 - 14, (A[1] + B[1]) / 2, "13 cm", { size: 14, a: "end" }) + t((B[0] + D[0]) / 2, B[1] + 40, "5 cm", { size: 15 }) + t((D[0] + C[0]) / 2, D[1] + 40, "16 cm", { size: 15 });
  return svg(C[0] + 40, D[1] + 52, s, "Triangle ABC with a perpendicular from A to D on BC. AB = 13 cm, BD = 5 cm, DC = 16 cm.", 300); })();
const isoTrap = svg(300, 140, shape([[30, 110], [270, 110], [222, 38], [78, 38]], ["20 cm", "", "12 cm", ""], { ra: [] }) + ln(222, 38, 222, 110, { dash: "5 4", w: 1.5 }) + rightAngle(222, 110, [-1, 0], [0, -1], 9) + t(214, 80, "6 cm", { size: 15, a: "end" }), "An isosceles trapezium. Bottom 20 cm, top 12 cm, height 6 cm. The two slanted sides are equal.", 300);
const trap2 = svg(280, 170, shape([[30, 140], [246, 140], [162, 20], [30, 20]], ["18 cm", "", "11 cm", "10 cm"], { ra: [0, 3] }), "A right-angled trapezium. Bottom 18 cm, top 11 cm, height 10 cm. The slanted side is unknown.", 280);
const circSq = (() => { const c = [110, 110], r = 80, d = r / Math.SQRT2; let s = `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke="#111" stroke-width="2"/>`;
  s += poly([[c[0] - d, c[1] - d], [c[0] + d, c[1] - d], [c[0] + d, c[1] + d], [c[0] - d, c[1] + d]]) + dot(...c) + ln(...c, c[0] + d, c[1] - d, { w: 1.6 }) + t(c[0] + 26, c[1] - 22, "5 cm", { size: 14, a: "end" });
  return svg(220, 220, s, "A square drawn inside a circle with its four corners on the circle. The circle's radius, from the centre to a corner of the square, is 5 cm.", 220); })();
const rectV = (w, h, labs, V, label) => fig([[20, 20], [20 + w, 20], [20 + w, 20 + h], [20, 20 + h]], labs, { verts: V, extra: [ln(20, 20, 20 + w, 20 + h, { w: 1.6, dash: "5 4" })], label });
const proveTri = (a, b, c, label) => { // sides a (base), b (left), c (right), drawn to scale
  const k = 150 / Math.max(a, b, c), x = (a * a + b * b - c * c) / (2 * a), y = Math.sqrt(b * b - x * x);
  return fig([[0, y * k], [a * k, y * k], [x * k, 0]], [a + " cm", c + " cm", b + " cm"], { label }); };

const hyp1 = rtAt([150, 30], 135, 110, 150, ["p", "q", "r"], { label: "A right-angled triangle tilted on its side, with sides labelled p, q and r. The right angle is at the top." });

NOTES.U385 = {
  notes: [
    { h: "The hypotenuse" },
    { p: "In a right-angled triangle, the longest side is called the **hypotenuse**. It is always opposite the right angle, so it never touches the right-angle box." },
    { ex: { q: "Which side is the hypotenuse?", svg: hyp1, w: ["Find the right angle, then look at the side opposite it", "**q is the hypotenuse**"] } },
    { key: ["a² + b² = c²", "c is the hypotenuse. a and b are the two shorter sides."] },
    { svg: squares, cap: "The squares on the two shorter sides add up to the square on the hypotenuse: 9 + 16 = 25." },
    { h: "Finding the hypotenuse" },
    { p: "Square the two shorter sides, **add**, then square root." },
    { ex: { q: "Work out the length of the hypotenuse.", svg: rt(12, 9, ["12 cm", "c", "9 cm"]), w: ["c² = 9² + 12² = 81 + 144 = 225", "c = √225 **= 15 cm**"] } },
    { ex: { q: "Work out the length of x. Give your answer to 1 decimal place.", svg: rt(11, 7, ["11 mm", "x", "7 mm"], { corner: "tr" }), w: ["x² = 7² + 11² = 49 + 121 = 170", "x = √170 = 13.038…", "x **= 13.0 mm** (1 d.p.)"] } },
    { h: "Finding a shorter side" },
    { p: "Square both sides you know, **subtract** (hypotenuse² − the other side²), then square root." },
    { ex: { q: "Calculate the length of x.", svg: rt(20, 15, ["20 cm", "25 cm", "x"], { corner: "br" }), w: ["The hypotenuse is 25 cm, so subtract", "x² = 25² − 20² = 625 − 400 = 225", "x = √225 **= 15 cm**"] } },
    { ex: { q: "Calculate the length of EF. Give your answer to 1 decimal place.", svg: fig([[40, 150], [200, 150], [40, 30]], ["", "16 km", "9 km"], { ra: [0], verts: ["E", "F", "D"], label: "Triangle DEF with a right angle at E. DF = 16 km is the hypotenuse, DE = 9 km and EF is unknown." }), w: ["DF is opposite the right angle, so DF is the hypotenuse", "EF² = 16² − 9² = 256 − 81 = 175", "EF = √175 = 13.228…", "EF **= 13.2 km** (1 d.p.)"] } },
    { tip: "Check your answer: the hypotenuse must be the longest side. If your 'shorter side' comes out longer than the hypotenuse, you added when you should have subtracted." }
  ],
  sheet: {
    title: "Pythagoras' Theorem",
    intro: "Give answers to 1 decimal place where needed.",
    toolkit: ["a² + b² = c²", "Hypotenuse: square, add, √      Shorter side: square, subtract, √"],
    sections: [
      { name: "Section A – Find the hypotenuse", note: "Write the letter of the hypotenuse.", cols: 2, qs: [
        { q: "", svg: rtAt([40, 140], -90, 120, 90, ["a", "b", "c"], { label: "Right-angled triangle with the right angle at the bottom left. Sides a (upright), b (sloping) and c (along the bottom)." }), a: "b" },
        { q: "", svg: rtAt([160, 20], 120, 120, 90, ["p", "q", "r"], { label: "A tilted right-angled triangle with the right angle at the top. Sides p, q and r." }), a: "q" },
        { q: "", svg: rtAt([40, 40], 30, 140, 70, ["x", "y", "z"], { label: "A tilted right-angled triangle with the right angle on the left. Sides x, y and z." }), a: "y" }
      ] },
      { name: "Section B – Calculate the hypotenuse", cols: 2, qs: [
        { q: "", svg: rt(12, 5, ["12 cm", "x", "5 cm"], { corner: "br" }), a: "13 cm", w: ["5² + 12² = 25 + 144 = 169", "√169 = 13"] },
        { q: "", svg: rt(8, 15, ["8 mm", "x", "15 mm"], { corner: "tl" }), a: "17 mm", w: ["8² + 15² = 64 + 225 = 289", "√289 = 17"] },
        { q: "", svg: rt(9, 7, ["9 cm", "x", "7 cm"], { corner: "tr" }), a: "11.4 cm", w: ["7² + 9² = 49 + 81 = 130", "√130 = 11.401…"] },
        { q: "", svg: rt(6, 11, ["6 mm", "x", "11 mm"]), a: "12.5 mm", w: ["6² + 11² = 36 + 121 = 157", "√157 = 12.529…"] },
        { q: "", svg: rt(14, 5, ["14 km", "x", "5 km"], { corner: "br" }), a: "14.9 km", w: ["14² + 5² = 196 + 25 = 221", "√221 = 14.866…"] },
        { q: "", svg: rt(2.4, 1, ["2.4 m", "x", "1 m"], { corner: "tl" }), a: "2.6 m", w: ["2.4² + 1² = 5.76 + 1 = 6.76", "√6.76 = 2.6"] }
      ] },
      { name: "Section C – Calculate a shorter side", cols: 2, qs: [
        { q: "", svg: rt(6, 8, ["6 cm", "10 cm", "x"]), a: "8 cm", w: ["10² − 6² = 100 − 36 = 64", "√64 = 8"] },
        { q: "", svg: rt(24, 7, ["x", "25 m", "7 m"], { corner: "br" }), a: "24 m", w: ["25² − 7² = 625 − 49 = 576", "√576 = 24"] },
        { q: "", svg: rt(5, 10.9, ["5 cm", "12 cm", "x"], { corner: "tr" }), a: "10.9 cm", w: ["12² − 5² = 144 − 25 = 119", "√119 = 10.908…"] },
        { q: "", svg: rt(7, 12.1, ["7 mm", "14 mm", "x"], { corner: "tl" }), a: "12.1 mm", w: ["14² − 7² = 196 − 49 = 147", "√147 = 12.124…"] },
        { q: "Calculate PQ.", svg: fig([[30, 30], [30, 150], [190, 150]], ["", "13 m", "20 m"], { ra: [1], verts: ["P", "Q", "R"], label: "Triangle PQR with a right angle at Q. PR = 20 m, QR = 13 m and PQ is unknown." }), a: "15.2 m", w: ["PR is the hypotenuse", "20² − 13² = 400 − 169 = 231", "√231 = 15.198…"] },
        { q: "Calculate ST.", svg: fig([[30, 140], [200, 140], [30, 30]], ["8.5 cm", "11 cm", ""], { ra: [0], verts: ["S", "U", "T"], label: "Triangle STU with a right angle at S. SU = 8.5 cm, TU = 11 cm is the hypotenuse, ST is unknown." }), a: "7.0 cm", w: ["TU is the hypotenuse", "11² − 8.5² = 121 − 72.25 = 48.75", "√48.75 = 6.982…"] }
      ] },
      { name: "Section D – Complete the table", note: "c is the hypotenuse. Give answers to 1 d.p. where needed.", table: { head: ["a", "b", "c"], rows: [
        { cells: ["9 cm", "12 cm", null], ans: [null, null, "15 cm"] },
        { cells: [null, "24 cm", "26 cm"], ans: ["10 cm", null, null] },
        { cells: ["4 cm", "9 cm", null], ans: [null, null, "9.8 cm"] },
        { cells: ["20 m", null, "29 m"], ans: [null, "21 m", null] },
        { cells: ["6 cm", null, "11 cm"], ans: [null, "9.2 cm", null] }
      ] } },
      { name: "Section E – Working backwards", qs: [
        { q: "A right-angled triangle has two equal shorter sides. Its hypotenuse is 10 cm. Find the length of each shorter side.", a: "7.1 cm", w: ["x² + x² = 10²", "2x² = 100, so x² = 50", "x = √50 = 7.071…"] },
        { q: "A right-angled triangle has a hypotenuse of 20 cm and one side of 12 cm. Sam says the third side is 23.3 cm. Explain how you know Sam is wrong without working it out. Then find the correct length.", a: "16 cm", w: ["The hypotenuse is the longest side, so the third side must be less than 20 cm", "20² − 12² = 400 − 144 = 256", "√256 = 16"] }
      ] },
      { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "The shorter sides are 5 cm and 7 cm. Find the hypotenuse.", lines: ["5 + 7 = 12", "c = 12 cm"], a: "8.6 cm", w: ["The sides must be squared first", "5² + 7² = 25 + 49 = 74", "√74 = 8.602…"] },
        { q: "The hypotenuse is 13 cm and one side is 12 cm. Find the other side.", lines: ["13² + 12² = 313", "√313 = 17.7 cm"], a: "5 cm", w: ["Finding a shorter side means subtracting", "13² − 12² = 169 − 144 = 25", "√25 = 5"] }
      ] }
    ],
    ext: { qs: [
      { q: "The diagonals of this rhombus are 16 cm and 12 cm long. They cross at right angles and cut each other in half. Find the perimeter of the rhombus.", svg: rhombus, a: "40 cm", w: ["Half the diagonals: 8 cm and 6 cm", "Side² = 8² + 6² = 64 + 36 = 100, so each side is 10 cm", "Perimeter = 4 × 10"] },
      { q: "Find x.", svg: twoTri, a: "17 cm", w: ["First triangle: 9² + 12² = 81 + 144 = 225, so its hypotenuse is 15 cm", "x² = 15² + 8² = 225 + 64 = 289", "x = √289"] },
      { q: "Find the length of AC.", svg: splitTri, a: "20 cm", w: ["Triangle ABD: AD² = 13² − 5² = 169 − 25 = 144, so AD = 12 cm", "Triangle ADC: AC² = 12² + 16² = 144 + 256 = 400", "AC = √400"] }
    ] }
  }
};

NOTES.U828 = {
  notes: [
    { h: "Find the hidden right-angled triangle" },
    { p: "Many shapes contain a right-angled triangle. Find it, mark the hypotenuse, then decide whether you are finding the hypotenuse or a shorter side." },
    { h: "The diagonal of a rectangle" },
    { ex: { q: "Calculate the length of the diagonal PR of rectangle PQRS. Give your answer to 3 significant figures.", svg: rectV(195, 120, ["13 cm", "8 cm", "", ""], ["P", "Q", "R", "S"], "Rectangle PQRS, 13 cm by 8 cm, with the diagonal PR drawn dashed."), w: ["The diagonal makes a right-angled triangle with sides 13 cm and 8 cm", "d² = 13² + 8² = 169 + 64 = 233", "d = √233 = 15.264…", "d **= 15.3 cm** (3 s.f.)"] } },
    { h: "The perimeter of a trapezium" },
    { ex: { q: "Work out the perimeter of the trapezium. Give your answer to 1 decimal place.", svg: trap2, w: ["Draw a height down from the top corner. The triangle is 18 − 11 = 7 cm across and 10 cm up", "slant² = 7² + 10² = 49 + 100 = 149, so slant = 12.206…", "Perimeter = 18 + 11 + 10 + 12.206… = 51.206…", "**= 51.2 cm** (1 d.p.)"] } },
    { h: "Isosceles and equilateral triangles" },
    { p: "The height of an isosceles or equilateral triangle splits it into two matching right-angled triangles, each with **half the base**." },
    { ex: { q: "Work out the perpendicular height of an equilateral triangle with sides of 10 cm. Give your answer to 1 d.p.", svg: iso(10, 10, ["10 cm", "10 cm", "h"], "Equilateral triangle with sides 10 cm and its height h drawn from the top to the middle of the base."), w: ["Half the base is 5 cm", "h² = 10² − 5² = 100 − 25 = 75", "h = √75 = 8.660…", "h **= 8.7 cm** (1 d.p.)"] } },
    { ex: { q: "Work out the area of this isosceles triangle. Give your answer to 1 d.p.", svg: iso(8, 9, ["8 cm", "9 cm", ""], "Isosceles triangle with two sides of 9 cm and a base of 8 cm, with its height drawn dashed."), w: ["Half the base is 4 cm", "h² = 9² − 4² = 81 − 16 = 65, so h = 8.062…", "Area = {1/2} × 8 × 8.062… = 32.249…", "**= 32.2 cm²** (1 d.p.)"] } },
    { h: "Distance between two points" },
    { p: "Draw a right-angled triangle under the line. Its shorter sides are the difference in x and the difference in y." },
    { ex: { q: "Calculate the distance between A and B. Give your answer to 1 d.p.", svg: coord([-1, 1], [4, 7], true), w: ["Across: 4 − (−1) = 5. Up: 7 − 1 = 6", "AB² = 5² + 6² = 25 + 36 = 61", "AB = √61 = 7.810…", "AB **= 7.8 units** (1 d.p.)"] } },
    { ex: { q: "Calculate the distance between (−4, 2) and (3, −5). Give your answer to 1 d.p.", w: ["Difference in x: 3 − (−4) = 7", "Difference in y: −5 − 2 = −7, so 7 down", "d² = 7² + 7² = 49 + 49 = 98", "d = √98 = 9.899… **= 9.9 units**"] } },
    { h: "Is it right-angled?" },
    { p: "Square the two shorter sides and add. If the total equals the longest side squared, the triangle **is** right-angled. If not, it **is not**." },
    { ex: { q: "Decide if the triangle is right-angled.", svg: proveTri(15, 8, 17, "A triangle with sides 15 cm, 8 cm and 17 cm. No right angle is marked."), w: ["8² + 15² = 64 + 225 = 289", "17² = 289", "They are equal, so **it is right-angled**"] } },
    { ex: { q: "Decide if a triangle with sides 7 cm, 9 cm and 12 cm is right-angled.", w: ["7² + 9² = 49 + 81 = 130", "12² = 144", "130 ≠ 144, so **it is not right-angled**"] } },
    { tip: "Always sketch a diagram and mark the right angle. The side opposite it is the hypotenuse." }
  ],
  sheet: {
    title: "Applying Pythagoras' Theorem",
    intro: "Draw a sketch for every question. Give answers to 1 decimal place where needed.",
    toolkit: ["a² + b² = c²", "Find the right-angled triangle and mark its hypotenuse first"],
    sections: [
      { name: "Section A – Fluency", cols: 2, qs: [
        { q: "Find the diagonal of rectangle ABCD.", svg: rectV(165, 90, ["11 cm", "6 cm", "", ""], ["A", "B", "C", "D"], "Rectangle ABCD, 11 cm by 6 cm, with a diagonal drawn dashed."), a: "12.5 cm", w: ["11² + 6² = 121 + 36 = 157", "√157 = 12.529…"] },
        { q: "Find the diagonal of a square with sides of 5 cm.", a: "7.1 cm", w: ["5² + 5² = 25 + 25 = 50", "√50 = 7.071…"] },
        { q: "Find the perpendicular height of the equilateral triangle.", svg: iso(8, 8, ["8 cm", "8 cm", "h"], "Equilateral triangle with sides 8 cm and height h."), a: "6.9 cm", w: ["Half the base is 4 cm", "8² − 4² = 64 − 16 = 48", "√48 = 6.928…"] },
        { q: "Find the area of the isosceles triangle.", svg: iso(10, 13, ["10 cm", "13 cm", ""], "Isosceles triangle with two sides of 13 cm and a base of 10 cm."), a: "60 cm²", w: ["Half the base is 5 cm", "h² = 13² − 5² = 169 − 25 = 144, so h = 12 cm", "Area = {1/2} × 10 × 12"] }
      ] },
      { name: "Section B – Distance between two points", note: "Give answers to 1 d.p. where needed.", table: { head: ["Point A", "Point B", "Distance AB"], rows: [
        { cells: ["(0, 0)", "(3, 4)", null], ans: [null, null, "5"] },
        { cells: ["(1, 1)", "(7, 9)", null], ans: [null, null, "10"] },
        { cells: ["(−2, 3)", "(4, −5)", null], ans: [null, null, "10"] },
        { cells: ["(−1, −1)", "(4, 2)", null], ans: [null, null, "5.8"] },
        { cells: ["(−3, 4)", "(5, −2)", null], ans: [null, null, "10"] },
        { cells: ["(2, −6)", "(−4, 1)", null], ans: [null, null, "9.2"] }
      ] } },
      { name: "Section C – Problems", qs: [
        { q: "Work out the perimeter of the trapezium.", svg: trapz, a: "44 cm", w: ["The triangle is 16 − 10 = 6 cm across and 8 cm up", "slant² = 6² + 8² = 36 + 64 = 100, so 10 cm", "16 + 10 + 8 + 10 = 44"] },
        { q: "Work out the perimeter of the isosceles trapezium.", svg: isoTrap, a: "46.4 cm", w: ["Each triangle is (20 − 12) ÷ 2 = 4 cm across and 6 cm up", "slant² = 4² + 6² = 16 + 36 = 52, so slant = 7.211…", "20 + 12 + 2 × 7.211… = 46.42…"] },
        { q: "Calculate the distance between P and Q.", svg: coord([-2, -1], [3, 5], false).replace(/A\(/g, "P(").replace(/B\(/g, "Q(").replace('class="dg"', 'class="dg big"'), a: "7.8 units", w: ["Across: 3 − (−2) = 5. Up: 5 − (−1) = 6", "5² + 6² = 25 + 36 = 61", "√61 = 7.810…"] },
        { q: "A 6 m ladder leans against a wall. Its foot is 2 m from the wall. How high up the wall does it reach?", svg: ladder(6, 2, ["6 m", "2 m", "h"]), a: "5.7 m", w: ["The ladder is the hypotenuse", "6² − 2² = 36 − 4 = 32", "√32 = 5.656…"] },
        { q: "A TV screen is 48 cm wide and 36 cm tall. TV sizes are measured along the diagonal. Find the size of this TV.", a: "60 cm", w: ["48² + 36² = 2304 + 1296 = 3600", "√3600 = 60"] }
      ] },
      { name: "Section D – Is it right-angled?", note: "Use Pythagoras to decide. Show your working.", cols: 2, qs: [
        { q: "7 cm, 24 cm, 25 cm", a: "Yes", w: ["7² + 24² = 49 + 576 = 625", "25² = 625"] },
        { q: "6 cm, 9 cm, 11 cm", a: "No", w: ["6² + 9² = 36 + 81 = 117", "11² = 121"] },
        { q: "", svg: proveTri(21, 20, 29, "A triangle with sides 21 cm, 20 cm and 29 cm. No right angle is marked."), a: "Yes", w: ["20² + 21² = 400 + 441 = 841", "29² = 841"] },
        { q: "", svg: proveTri(12, 7, 14, "A triangle with sides 12 cm, 7 cm and 14 cm. No right angle is marked."), a: "No", w: ["7² + 12² = 49 + 144 = 193", "14² = 196"] }
      ] },
      { name: "Section E – Working backwards", qs: [
        { q: "A rectangle has a diagonal of 25 cm. It is 7 cm wide. Find its length and its area.", a: "Length 24 cm, area 168 cm²", w: ["25² − 7² = 625 − 49 = 576", "Length = √576 = 24 cm", "Area = 24 × 7"] },
        { q: "A square has a diagonal of 12 cm. Find its area.", a: "72 cm²", w: ["side² + side² = 12² = 144", "2 × side² = 144, so side² = 72", "Area = side² = 72"] }
      ] },
      { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A 10 m ladder has its foot 6 m from a wall. How high does it reach?", lines: ["10² + 6² = 136", "√136 = 11.7 m"], a: "8 m", w: ["The ladder is the hypotenuse, so subtract", "10² − 6² = 100 − 36 = 64", "√64 = 8"] },
        { q: "Find the distance between (1, 2) and (4, 6).", lines: ["(4 − 1) + (6 − 2) = 3 + 4 = 7"], a: "5 units", w: ["The differences must be squared, added, then square rooted", "3² + 4² = 9 + 16 = 25", "√25 = 5"] }
      ] }
    ],
    ext: { qs: [
      { q: "A 13 m ladder reaches 12 m up a wall. Its foot slides 2 m further away from the wall. How far down the wall does the top slide? Give your answer to 2 d.p.", svg: ladder(13, 5, ["13 m", "", "12 m"]), a: "1.05 m", w: ["Foot starts 13² − 12² = 25, so 5 m from the wall", "New foot distance 7 m: h² = 13² − 7² = 169 − 49 = 120, h = 10.954…", "12 − 10.954… = 1.045…"] },
      { q: "A square fits exactly inside a circle of radius 5 cm, with its corners on the circle. Find the area of the square.", svg: circSq, a: "50 cm²", w: ["The diagonal of the square is a diameter: 10 cm", "side² + side² = 10² = 100", "So side² = 50, and the area is side²"] },
      { q: "An equilateral triangle has a perpendicular height of 6 cm. Find the length of its sides. Give your answer to 1 d.p.", svg: iso(6.928, 6.928, ["x", "x", "6 cm"], "Equilateral triangle with sides x and perpendicular height 6 cm."), a: "6.9 cm", w: ["Half the base is {x/2}", "x² = 6² + ({x/2})², so x² − {x²/4} = 36", "{3x²/4} = 36, so x² = 48", "x = √48 = 6.928…"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9PY = { shape, rt, fig, rtAt, coord, proveTri };
const CM = { u: "cm" };
NOTES.U385.t = [
  ["Which side is the hypotenuse?", { pick: ["k", "m", "n"], i: 1 }, "The hypotenuse is opposite the right angle.", ["Find the right angle, then look at the side opposite it", "m is the hypotenuse"], { svg: rtAt([60, 120], -60, 100, 130, ["k", "m", "n"], { label: "A right-angled triangle tilted on its side, with sides labelled k, m and n." }) }],
  ["Work out the length of the hypotenuse.", 10, "Square, add, then square root.", ["c² = 6² + 8² = 36 + 64 = 100", "c = √100 = 10 cm"], { svg: rt(8, 6, ["8 cm", "c", "6 cm"]), ...CM }],
  ["Work out the length of x. Give your answer to 1 decimal place.", 11.2, "x² = 5² + 10².", ["x² = 5² + 10² = 25 + 100 = 125", "x = √125 = 11.180…", "x = 11.2 mm"], { svg: rt(10, 5, ["10 mm", "x", "5 mm"], { corner: "tr" }), u: "mm" }],
  ["Calculate the length of x.", 7, "The hypotenuse is 25 cm, so subtract.", ["x² = 25² − 24² = 625 − 576 = 49", "x = √49 = 7 cm"], { svg: rt(24, 7, ["24 cm", "25 cm", "x"], { corner: "br" }), ...CM }],
  ["Calculate the length of GH. Give your answer to 1 decimal place.", 9.8, "GK is opposite the right angle, so it is the hypotenuse: subtract.", ["GH² = 14² − 10² = 196 − 100 = 96", "GH = √96 = 9.797…", "GH = 9.8 m"], { svg: fig([[40, 150], [177, 150], [40, 10]], ["", "14 m", "10 m"], { ra: [0], verts: ["H", "G", "K"], label: "Triangle GHK with a right angle at H. GK = 14 m is the hypotenuse, HK = 10 m and GH is unknown." }), u: "m" }]
];
NOTES.U385.g = [["The longest side of a right-angled triangle is the [?hypotenuse].", "To find the hypotenuse, square the two shorter sides and [?add].", "To find a shorter side, [?subtract]."], ["hypotenuse", "add", "subtract"]];
const trap3 = svg(250, 165, shape([[30, 130], [210, 130], [138, 34], [30, 34]], ["15 cm", "", "9 cm", "8 cm"], { ra: [0, 3] }), "A right-angled trapezium. Bottom 15 cm, top 9 cm, height 8 cm. The slanted side is unknown.");
NOTES.U828.t = [
  ["Calculate the length of the diagonal AC of rectangle ABCD. Give your answer to 3 significant figures.", 12.5, "The diagonal is the hypotenuse.", ["d² = 11² + 6² = 121 + 36 = 157", "d = √157 = 12.529…", "12.5 cm"], { svg: rectV(198, 108, ["11 cm", "6 cm", "", ""], ["A", "B", "C", "D"], "Rectangle ABCD, 11 cm by 6 cm, with the diagonal AC drawn dashed."), ...CM }],
  ["Work out the perimeter of the trapezium.", 42, "Make a right-angled triangle 15 − 9 = 6 cm across and 8 cm up.", ["slant² = 6² + 8² = 36 + 64 = 100, so slant = 10", "Perimeter = 15 + 9 + 8 + 10 = 42 cm"], { svg: trap3, ...CM }],
  ["Work out the perpendicular height of an equilateral triangle with sides of 8 cm. Give your answer to 1 d.p.", 6.9, "Half the base is 4 cm.", ["h² = 8² − 4² = 64 − 16 = 48", "h = √48 = 6.928…", "6.9 cm"], { svg: iso(8, 8, ["8 cm", "8 cm", "h"], "Equilateral triangle with sides 8 cm and its height h drawn from the top to the middle of the base."), ...CM }],
  ["Work out the area of this isosceles triangle. Give your answer to 1 d.p.", 31.2, "Find the height first: half the base is 5 cm.", ["h² = 8² − 5² = 64 − 25 = 39, so h = 6.244…", "Area = {1/2} × 10 × 6.244… = 31.22…", "31.2 cm²"], { svg: iso(10, 8, ["10 cm", "8 cm", ""], "Isosceles triangle with two sides of 8 cm and a base of 10 cm, with its height drawn dashed."), u: "cm²" }],
  ["Calculate the distance between A and B.", 10, "Across 6, up 8.", ["Across: 4 − (−2) = 6. Up: 9 − 1 = 8", "AB² = 6² + 8² = 100", "AB = 10 units"], { svg: coord([-2, 1], [4, 9], true), u: "units" }],
  ["Calculate the distance between (−3, 4) and (2, −6). Give your answer to 1 d.p.", 11.2, "Difference in x: 5. Difference in y: 10.", ["d² = 5² + 10² = 25 + 100 = 125", "d = √125 = 11.180…", "11.2 units"], { u: "units" }],
  ["Decide if the triangle is right-angled.", { pick: ["It is right-angled", "It is not right-angled"], i: 0 }, "Does 20² + 21² = 29²?", ["20² + 21² = 400 + 441 = 841", "29² = 841", "Equal, so it is right-angled"], { svg: proveTri(21, 20, 29, "A triangle with sides 21 cm, 20 cm and 29 cm. No right angle is marked.") }],
  ["Decide if a triangle with sides 6 cm, 8 cm and 11 cm is right-angled.", { pick: ["It is right-angled", "It is not right-angled"], i: 1 }, "Does 6² + 8² = 11²?", ["6² + 8² = 36 + 64 = 100", "11² = 121", "100 ≠ 121, so it is not right-angled"]]
];
NOTES.U828.g = [["The distance between two points: find the difference in x and in y, then use [?Pythagoras|Pythagoras' theorem]."], null, "Draw a right-angled triangle under the line."];
})();
