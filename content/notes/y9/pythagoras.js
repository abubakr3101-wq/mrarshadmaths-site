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
    const off = o.off || 16;
    s += t(m[0] + nx * (off + Math.abs(nx) * 10), m[1] + ny * off, L, { size: 14, b: L === "x" });
  });
  (o.extra || []).forEach(e => s += e);
  return s;
}
// Right-angled triangle from leg lengths a (horizontal) and b (vertical). corner: "bl" | "br" | "tl" | "tr".
function rt(a, b, labs, o = {}) {
  const k = (o.size || 140) / Math.max(a, b), A = a * k, B = b * k, x0 = 40, y0 = 20;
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
  if (labs[2]) s += t(x0 + B / 2 + 8, y0 + H / 2 + 10, labs[2], { size: 14, a: "start", b: labs[2] === "h" });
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
const coord = (A, B, show) => plot({ xmin: Math.min(A[0], B[0], 0) - 1, xmax: Math.max(A[0], B[0]) + 1, ymin: Math.min(A[1], B[1], 0) - 1, ymax: Math.max(A[1], B[1]) + 1, u: 26 }, P =>
  (show ? P.seg(A[0], A[1], B[0], A[1], { dash: "5 4", w: 1.6 }) + P.seg(B[0], A[1], B[0], B[1], { dash: "5 4", w: 1.6 }) + P.text((A[0] + B[0]) / 2, A[1] - 0.45 * Math.sign(B[1] - A[1] || 1), String(Math.abs(B[0] - A[0])), { size: 13, b: true }) + P.text(B[0] + 0.45, (A[1] + B[1]) / 2, String(Math.abs(B[1] - A[1])), { size: 13, b: true, a: "start" }) : "") +
  P.seg(...A, ...B) + P.pt(...A, `A(${A})`.replace(",", ", ")) + P.pt(...B, `B(${B})`.replace(",", ", ")),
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

NOTES.U385 = {
  notes: [
    { h: "The hypotenuse" },
    { p: "In a right-angled triangle, the longest side is called the **hypotenuse**. It is always opposite the right angle." },
    { key: ["a² + b² = c²", "c is the hypotenuse. a and b are the two shorter sides."] },
    { svg: squares, cap: "The squares on the two shorter sides add up to the square on the hypotenuse: 9 + 16 = 25." },
    { h: "Finding the hypotenuse" },
    { p: "Square the two shorter sides, **add**, then square root." },
    { ex: { q: "Find the hypotenuse.", svg: rt(8, 6, ["8 cm", "c", "6 cm"]), w: ["c² = 6² + 8² = 36 + 64 = 100", "c = √100 **= 10 cm**"] } },
    { ex: { q: "The shorter sides are 4 cm and 7 cm. Find the hypotenuse to 1 decimal place.", w: ["c² = 16 + 49 = 65", "c = √65 = 8.062… **= 8.1 cm**"] } },
    { h: "Finding a shorter side" },
    { p: "Square both sides you know, **subtract** (hypotenuse² − the other side²), then square root." },
    { ex: { q: "Find x.", svg: rt(5, 12, ["5 cm", "13 cm", "x"], { corner: "br" }), w: ["x² = 13² − 5² = 169 − 25 = 144", "x = √144 **= 12 cm**"] } },
    { tip: "Check your answer: the hypotenuse must be the longest side. If your 'shorter side' comes out longer than the hypotenuse, you added when you should have subtracted." }
  ],
  sheet: {
    title: "Pythagoras' Theorem",
    intro: "Give answers to 1 decimal place where needed.",
    toolkit: ["a² + b² = c²", "Hypotenuse: square, add, √      Shorter side: square, subtract, √"],
    sections: [
      { name: "Section A – Find the hypotenuse", cols: true, qs: [
        { q: "", svg: rt(4, 3, ["4 cm", "x", "3 cm"]), a: "5 cm", w: ["9 + 16 = 25"] },
        { q: "", svg: rt(12, 5, ["12 cm", "x", "5 cm"], { corner: "br" }), a: "13 cm", w: ["25 + 144 = 169"] },
        { q: "", svg: rt(8, 15, ["8 cm", "x", "15 cm"], { corner: "tl" }), a: "17 cm", w: ["64 + 225 = 289"] },
        { q: "", svg: rt(9, 7, ["9 cm", "x", "7 cm"], { corner: "tr" }), a: "11.4 cm", w: ["49 + 81 = 130", "√130 = 11.40…"] },
        { q: "", svg: rt(6, 2.5, ["6 m", "x", "2.5 m"]), a: "6.5 m", w: ["6.25 + 36 = 42.25"] },
        { q: "", svg: rt(10, 10, ["10 cm", "x", "10 cm"], { corner: "br" }), a: "14.1 cm", w: ["100 + 100 = 200", "√200 = 14.14…"] }
      ] },
      { name: "Section B – Find the shorter side", cols: true, qs: [
        { q: "", svg: rt(6, 8, ["6 cm", "10 cm", "x"]), a: "8 cm", w: ["100 − 36 = 64"] },
        { q: "", svg: rt(24, 7, ["x", "25 cm", "7 cm"], { corner: "br" }), a: "24 cm", w: ["625 − 49 = 576"] },
        { q: "", svg: rt(9, 12, ["9 cm", "15 cm", "x"], { corner: "tl" }), a: "12 cm", w: ["225 − 81 = 144"] },
        { q: "", svg: rt(5, 10.9, ["5 cm", "12 cm", "x"], { corner: "tr" }), a: "10.9 cm", w: ["144 − 25 = 119", "√119 = 10.90…"] }
      ] },
      { name: "Section C – Complete the table", note: "c is the hypotenuse.", table: { head: ["a", "b", "c"], rows: [
        { cells: ["9 cm", "12 cm", null], ans: [null, null, "15 cm"] },
        { cells: [null, "24 cm", "26 cm"], ans: ["10 cm", null, null] },
        { cells: ["20 cm", null, "29 cm"], ans: [null, "21 cm", null] },
        { cells: ["1.5 m", "2 m", null], ans: [null, null, "2.5 m"] },
        { cells: ["6 cm", null, "11 cm"], ans: [null, "9.2 cm", null] }
      ] } },
      { name: "Section D – Is it right-angled?", note: "Use Pythagoras to decide. Show your working.", cols: true, qs: [
        { q: "7 cm, 24 cm, 25 cm", a: "Yes", w: ["49 + 576 = 625 = 25²"] },
        { q: "6 cm, 9 cm, 11 cm", a: "No", w: ["36 + 81 = 117, but 11² = 121"] },
        { q: "20 cm, 21 cm, 29 cm", a: "Yes", w: ["400 + 441 = 841 = 29²"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "The shorter sides are 5 cm and 7 cm. Find the hypotenuse.", lines: ["5 + 7 = 12", "c = 12 cm"], a: "8.6 cm", w: ["The sides must be squared first: 25 + 49 = 74, √74 = 8.60…"] },
        { q: "The hypotenuse is 13 cm and one side is 12 cm. Find the other side.", lines: ["13² + 12² = 313", "√313 = 17.7 cm"], a: "5 cm", w: ["Finding a shorter side means subtracting: 169 − 144 = 25", "The answer can't be longer than the hypotenuse"] }
      ] }
    ],
    ext: { qs: [
      { q: "An isosceles triangle has two sides of 10 cm and a base of 12 cm. Find its height and its area.", svg: iso(12, 10, ["12 cm", "10 cm", "h"], "Isosceles triangle with equal sides 10 cm, base 12 cm and height h."), a: "Height 8 cm, area 48 cm²", w: ["Half the base is 6", "h² = 100 − 36 = 64", "Area = {1/2} × 12 × 8"] },
      { q: "Find x.", svg: twoTri, a: "17 cm", w: ["First hypotenuse: 81 + 144 = 225, so 15 cm", "x² = 15² + 8² = 289"] },
      { q: "Show that a triangle with sides 2n, n² − 1 and n² + 1 is always right-angled.", a: "(n² − 1)² + (2n)² = (n² + 1)²", w: ["(n² − 1)² + 4n² = n⁴ − 2n² + 1 + 4n²", "= n⁴ + 2n² + 1 = (n² + 1)²"] }
    ] }
  }
};

NOTES.U828 = {
  notes: [
    { h: "Find the hidden right-angled triangle" },
    { p: "Many problems contain a right-angled triangle. Sketch it, label the hypotenuse, and decide whether you are finding the hypotenuse or a shorter side." },
    { ex: { q: "A 5 m ladder leans against a wall. Its foot is 1.5 m from the wall. How high up the wall does it reach?", svg: ladder(5, 1.5, ["5 m", "1.5 m", "h"]), w: ["The ladder is the hypotenuse", "h² = 5² − 1.5² = 25 − 2.25 = 22.75", "h = √22.75 **= 4.77 m** (3 s.f.)"] } },
    { ex: { q: "Find the length of the diagonal of a 24 cm by 10 cm rectangle.", svg: rectDiag(24, 10, ["24 cm", "10 cm", "d"]), w: ["d² = 24² + 10² = 576 + 100 = 676", "d = √676 **= 26 cm**"] } },
    { h: "Distance between two points" },
    { p: "Draw a right-angled triangle under the line. Its sides are the difference in x and the difference in y." },
    { ex: { q: "Find the distance between A(1, 2) and B(7, 10).", svg: coord([1, 2], [7, 10], true), w: ["Across: 7 − 1 = 6. Up: 10 − 2 = 8", "AB² = 6² + 8² = 100", "AB **= 10 units**"] } },
    { h: "Isosceles triangles" },
    { p: "The height of an isosceles triangle splits it into two matching right-angled triangles, each with half the base." },
    { tip: "Always sketch a diagram and mark the right angle. The side opposite it is the hypotenuse." }
  ],
  sheet: {
    title: "Applying Pythagoras' Theorem",
    intro: "Draw a sketch for every question. Give answers to 3 significant figures where needed.",
    toolkit: ["a² + b² = c²", "Find the right-angled triangle and mark its hypotenuse first"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "Find the diagonal.", svg: rectDiag(12, 9, ["12 cm", "9 cm", "d"]), a: "15 cm", w: ["144 + 81 = 225"] },
        { q: "How high does the ladder reach?", svg: ladder(6, 2, ["6 m", "2 m", "h"]), a: "5.66 m", w: ["36 − 4 = 32", "√32 = 5.656…"] },
        { q: "Find the diagonal of a square with side 5 cm.", a: "7.07 cm", w: ["25 + 25 = 50", "√50 = 7.071…"] },
        { q: "Find the height.", svg: iso(10, 13, ["10 cm", "13 cm", "h"], "Isosceles triangle with equal sides 13 cm, base 10 cm and height h."), a: "12 cm", w: ["Half the base: 5", "169 − 25 = 144"] }
      ] },
      { name: "Section B – Distance between points", table: { head: ["Point A", "Point B", "Distance AB"], rows: [
        { cells: ["(0, 0)", "(3, 4)", null], ans: [null, null, "5"] },
        { cells: ["(1, 1)", "(7, 9)", null], ans: [null, null, "10"] },
        { cells: ["(−2, 3)", "(4, −5)", null], ans: [null, null, "10"] },
        { cells: ["(2, 5)", "(5, 1)", null], ans: [null, null, "5"] },
        { cells: ["(−1, −1)", "(4, 2)", null], ans: [null, null, "5.83"] }
      ] } },
      { name: "Section C – Problems", qs: [
        { q: "A ship sails 8 km north, then 15 km east. How far is it from its starting point?", a: "17 km", w: ["64 + 225 = 289"] },
        { q: "A TV screen is 48 cm wide and 36 cm tall. TV sizes are measured along the diagonal. Find the size of this TV.", a: "60 cm", w: ["2304 + 1296 = 3600"] },
        { q: "A ramp rises 1.2 m over a horizontal distance of 5 m. How long is the ramp?", a: "5.14 m", w: ["25 + 1.44 = 26.44", "√26.44 = 5.141…"] },
        { q: "A field is a 40 m by 30 m rectangle. How much shorter is it to walk across the diagonal than along two sides?", a: "20 m", w: ["Diagonal: 1600 + 900 = 2500, so 50 m", "Two sides: 70 m", "70 − 50"] },
        { q: "An equilateral triangle has sides of 8 cm. Find its height and its area.", a: "Height 6.93 cm, area 27.7 cm²", w: ["h² = 64 − 16 = 48", "h = 6.928…", "Area = {1/2} × 8 × 6.928… = 27.71…"] }
      ] },
      { name: "Section D – More than one step", qs: [
        { q: "A right-angled triangle has shorter sides 9 cm and 40 cm. Find its perimeter.", a: "90 cm", w: ["Hypotenuse: 81 + 1600 = 1681, so 41 cm", "9 + 40 + 41"] },
        { q: "Find the perimeter of this trapezium.", svg: trapz, a: "44 cm", w: ["Slanted side: across 16 − 10 = 6, up 8", "36 + 64 = 100, so 10 cm", "16 + 10 + 8 + 10"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A 10 m ladder has its foot 6 m from a wall. How high does it reach?", lines: ["10² + 6² = 136", "√136 = 11.7 m"], a: "8 m", w: ["The ladder is the hypotenuse, so subtract: 100 − 36 = 64"] },
        { q: "Find the distance between (1, 2) and (4, 6).", lines: ["(4 − 1) + (6 − 2) = 3 + 4 = 7"], a: "5", w: ["Square, add and square root: 9 + 16 = 25"] }
      ] }
    ],
    ext: { qs: [
      { q: "A 13 m ladder reaches 12 m up a wall. Its foot slides 2 m further away from the wall. How far down the wall does the top slide?", a: "1.05 m", w: ["Foot starts 5 m away (169 − 144 = 25)", "New foot distance 7 m: h² = 169 − 49 = 120, h = 10.954…", "12 − 10.954… = 1.045…"] },
      { q: "The point (a, 1) is 5 units from (1, −2). Find both possible values of a.", a: "a = 5 or a = −3", w: ["(a − 1)² + 3² = 25", "(a − 1)² = 16, so a − 1 = 4 or −4"] },
      { q: "A square fits exactly inside a circle of radius 5 cm, with its corners on the circle. Find the area of the square.", a: "50 cm²", w: ["The diagonal is a diameter: 10 cm", "side² + side² = 100, so side² = 50"] }
    ] }
  }
};
})();
