// Year 9 Summer: Quadratic graphs. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { plot, svg, t, ln, path } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');

// Grid with curves. curves: [[f, a, b, label, lx, ly]]; lines: [[m, c, a, b, label]]
const Q = (o, curves = [], extra, label) => big(plot({ xmin: o.x0, xmax: o.x1, ymin: o.y0, ymax: o.y1, ux: o.ux || 34, uy: o.uy || 17, ystep: o.ys || 1, gy: o.gy || 1, xlab: o.xl, ylab: o.yl },
  P => curves.map(([f, a, b, lab, lx, ly]) => P.fn(f, a, b) + (lab ? P.text(lx, ly, lab, { size: 13, b: true, a: "start" }) : "")).join("") + (extra ? extra(P) : ""), label));
const f1 = x => x * x - 2 * x - 3; // (x + 1)(x − 3)
const f4 = x => x * x - 4;
const g1 = { x0: -3, x1: 5, y0: -5, y1: 6, ux: 40, uy: 26 }, g4 = { x0: -3, x1: 3, y0: -5, y1: 6, ux: 46, uy: 26 };
const curve1 = (extra, label) => Q(g1, [[f1, 1 - Math.sqrt(10), 1 + Math.sqrt(10)]], extra, label || "Graph of y = x² − 2x − 3: a U-shaped curve crossing the x-axis at −1 and 3, the y-axis at −3, with its lowest point at (1, −4).");
const curve4 = (extra, label) => Q(g4, [[f4, -3, 3]], extra, label || "Graph of y = x² − 4: a U-shaped curve crossing the x-axis at −2 and 2, with its lowest point at (0, −4).");
const hline = (P, y, a, b) => P.seg(a, y, b, y, { dash: "6 4", w: 1.8 });
const vdrop = (P, x, y) => P.seg(x, y, x, 0, { dash: "3 3", w: 1.4 }) + P.pt(x, y);

// Sketch axes (no grid) with a parabola y = a(x − p)(x − q) scaled to fit, labelled points.
function sketch(a, p, q, labs = {}, label) {
  const W = 260, H = 200, ox = labs.ox ?? 130, oy = labs.oy ?? 110, sx = labs.sx ?? 22, sy = labs.sy ?? 8;
  const f = x => a * (x - p) * (x - q);
  let d = "", first = true;
  for (let i = 0; i <= 80; i++) { const x = (labs.xa ?? -5) + i * ((labs.xb ?? 5) - (labs.xa ?? -5)) / 80, y = f(x), X = ox + x * sx, Y = oy - y * sy;
    if (Y < 6 || Y > H - 6) { first = true; continue; } d += (first ? "M" : "L") + X.toFixed(1) + "," + Y.toFixed(1); first = false; }
  let s = ln(10, oy, W - 10, oy, { arrow: true }) + ln(ox, H - 6, ox, 8, { arrow: true }) + t(W - 8, oy + 14, "x", { size: 13 }) + t(ox + 10, 12, "y", { size: 13, a: "start" });
  s += path(d, { w: 2.5 });
  (labs.pts || []).forEach(([x, y, l, dx = 6, dy = -10]) => { s += `<circle cx="${ox + x * sx}" cy="${oy - y * sy}" r="3.5" fill="#17223b"/>` + t(ox + x * sx + dx, oy - y * sy + dy, l, { size: 12, a: dx < 0 ? "end" : "start" }); });
  return svg(W, H, s, label, W);
}
const blankAxes = svg(260, 200, ln(10, 110, 250, 110) + ln(130, 194, 130, 8) + t(252, 124, "x", { size: 13 }) + t(140, 12, "y", { size: 13, a: "start" }), "Blank axes for a sketch.", 260);

// Ball: h = 20t − 5t²
const ball = (ans) => Q({ x0: 0, x1: 4.5, y0: 0, y1: 22, ux: 70, uy: 10, ys: 2, gy: 1, xl: "Time (s)", yl: "Height (m)" }, [[t2 => 20 * t2 - 5 * t2 * t2, 0, 4]],
  ans ? P => P.seg(2, 20, 0, 20, { dash: "5 4", w: 1.5 }) + P.seg(2, 20, 2, 0, { dash: "5 4", w: 1.5 }) + P.pt(2, 20) + P.pt(4, 0) : null,
  "Height of a ball against time: a curve from (0, 0) up to a highest point of (2, 20) and back down to (4, 0).");

NOTES.U989 = {
  notes: [
    { h: "What a quadratic graph looks like" },
    { p: "A quadratic equation has an x² term, like y = x² − 4. Its graph is a smooth **U-shaped** curve called a **parabola**." },
    { h: "Table of values" },
    { ex: { q: "Complete a table for y = x² − 4 from x = −3 to 3.", w: ["x: −3, −2, −1, 0, 1, 2, 3", "x²: 9, 4, 1, 0, 1, 4, 9", "y: 5, 0, −3, −4, −3, 0, 5"] } },
    { svg: curve4(P => [-3, -2, -1, 0, 1, 2, 3].map(x => P.pt(x, f4(x))).join("")), cap: "Plot the points, then join them with one smooth curve." },
    { h: "Squaring negatives" },
    { p: "A negative number squared is **positive**: (−3)² = 9. On a calculator, put negative numbers in brackets." },
    { ex: { q: "Find y when x = −2 for y = x² + 3x − 1.", w: ["(−2)² + 3 × (−2) − 1", "= 4 − 6 − 1 **= −3**"] } },
    { tip: "Join the points with a smooth curve, not straight lines with a ruler. The bottom of the curve is rounded, not pointed or flat." }
  ],
  sheet: {
    title: "Plotting Quadratic Graphs",
    intro: "Use brackets for negative numbers. Draw smooth curves.",
    toolkit: ["(−3)² = 9, not −9", "Plot the points → join with a smooth curve"],
    sections: [
      { name: "Section A – Tables of values", table: { head: ["Equation", "−3", "−2", "−1", "0", "1", "2", "3"], rows: [
        { cells: ["y = x²", null, null, null, null, null, null, null], ans: [null, "9", "4", "1", "0", "1", "4", "9"] },
        { cells: ["y = x² − 4", null, null, null, null, null, null, null], ans: [null, "5", "0", "−3", "−4", "−3", "0", "5"] },
        { cells: ["y = x² + 2x", null, null, null, null, null, null, null], ans: [null, "3", "0", "−1", "0", "3", "8", "15"] },
        { cells: ["y = x² − 2x − 3", null, null, null, null, null, null, null], ans: [null, "12", "5", "0", "−3", "−4", "−3", "0"] }
      ] } },
      { name: "Section B – Draw the graphs", qs: [
        { q: "Draw y = x² − 4 for x from −3 to 3. Use your table from Section A.", svg: Q(g4), a: "See the graph", asvg: curve4(P => [-3, -2, -1, 0, 1, 2, 3].map(x => P.pt(x, f4(x))).join("")) },
        { q: "Draw y = x² − 2x − 3 for x from −2 to 4.", svg: Q(g1), a: "See the graph", asvg: curve1(P => [-2, -1, 0, 1, 2, 3, 4].filter(x => f1(x) <= 6).map(x => P.pt(x, f1(x))).join("")) }
      ] },
      { name: "Section C – Find the y value", cols: true, qs: [
        { q: "y = 2x² − 3 when x = −2", a: "5", w: ["2 × 4 − 3"] },
        { q: "y = x² + 3x − 1 when x = −4", a: "3", w: ["16 − 12 − 1"] },
        { q: "y = 3 − x² when x = 3", a: "−6", w: ["3 − 9"] }
      ] },
      { name: "Section D – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find y when x = −3 for y = x² − 4.", lines: ["−9 − 4 = −13"], a: "5", w: ["(−3)² = 9, so 9 − 4"] },
        { q: "Zara plotted the points for y = x² − 4.", lines: ["I joined the points with straight lines using a ruler."], a: "Use one smooth curve", w: ["A quadratic graph is a curve, with a rounded bottom at (0, −4)"] }
      ] }
    ],
    ext: { qs: [
      { q: "Complete a table for y = 4 − x² from x = −3 to 3. How is the shape of its graph different?", a: "−5, 0, 3, 4, 3, 0, −5: an upside-down U (∩ shape)", w: ["The −x² term turns the curve upside down"] },
      { q: "Which of these points lie on y = x² + 1?   (2, 5)   (−3, 10)   (0, 0)   (−1, 0)", a: "(2, 5) and (−3, 10)" },
      { q: "y = x² − 2x − 3. Find the two values of x that give y = 12.", a: "x = −3 and x = 5", w: ["x² − 2x − 15 = 0", "(x − 5)(x + 3) = 0"] }
    ] }
  }
};

NOTES.U667 = {
  notes: [
    { h: "Key features of a quadratic graph" },
    { list: ["**Roots**: where the curve crosses the x-axis (y = 0).", "**y-intercept**: where it crosses the y-axis (x = 0).", "**Turning point**: the lowest (or highest) point.", "**Line of symmetry**: the vertical line through the turning point, halfway between the roots."] },
    { svg: curve1(P => P.pt(-1, 0, "root (−1, 0)", { dx: -6, dy: -12, a: "end" }) + P.pt(3, 0, "root (3, 0)", { dx: 6, dy: -12 }) + P.pt(0, -3, "y-intercept (0, −3)", { dx: -8, dy: 14, a: "end" }) + P.pt(1, -4, "turning point (1, −4)", { dx: 8, dy: 6 }) + P.seg(1, -5, 1, 6, { dash: "6 4", w: 1.4 }) + P.text(1.1, 5.4, "x = 1", { size: 12, a: "start" })), cap: "y = x² − 2x − 3" },
    { ex: { q: "For y = x² − 6x + 5, find the roots, the y-intercept, the line of symmetry and the turning point.", w: ["Roots: (x − 1)(x − 5) = 0, so x = 1 and x = 5", "y-intercept: put x = 0, so y = 5", "Line of symmetry: halfway between 1 and 5, so x = 3", "Turning point: y = 9 − 18 + 5 = −4, so **(3, −4)**"] } },
    { tip: "The y-intercept is the number on its own in y = x² + bx + c. The line of symmetry is always halfway between the roots." }
  ],
  sheet: {
    title: "Interpreting Quadratic Graphs",
    intro: "Write coordinates in brackets.",
    toolkit: ["Roots: y = 0      y-intercept: x = 0", "Line of symmetry: halfway between the roots"],
    sections: [
      { name: "Section A – Reading the graph", note: "The graph shows y = x² − 2x − 3.", qs: [
        { q: "Write down the roots.", svg: curve1(), a: "x = −1 and x = 3" },
        { q: "Write down the y-intercept.", a: "(0, −3)" },
        { q: "Write down the equation of the line of symmetry.", a: "x = 1" },
        { q: "Write down the coordinates of the turning point.", a: "(1, −4)" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Equation", "Roots", "y-intercept", "Line of symmetry", "Turning point"], rows: [
        { cells: ["y = x² − 6x + 5", null, null, null, null], ans: [null, "1 and 5", "5", "x = 3", "(3, −4)"] },
        { cells: ["y = x² − 4", null, null, null, null], ans: [null, "−2 and 2", "−4", "x = 0", "(0, −4)"] },
        { cells: ["y = x² + 4x − 5", null, null, null, null], ans: [null, "−5 and 1", "−5", "x = −2", "(−2, −9)"] },
        { cells: ["y = x² − 8x + 7", null, null, null, null], ans: [null, "1 and 7", "7", "x = 4", "(4, −9)"] }
      ] } },
      { name: "Section C – A thrown ball", note: "The height of a ball is h = 20t − 5t² metres after t seconds.", qs: [
        { q: "What is the greatest height of the ball? When does it reach it?", svg: ball(false), a: "20 m at 2 seconds", asvg: ball(true) },
        { q: "When does the ball land?", a: "After 4 seconds" },
        { q: "For how long is the ball higher than 15 m?", a: "2 seconds (from 1 s to 3 s)", w: ["20t − 5t² = 15 when t = 1 and t = 3"] }
      ] },
      { name: "Section D – Using symmetry", qs: [
        { q: "A quadratic graph has roots −1 and 7. Find its line of symmetry.", a: "x = 3", w: ["(−1 + 7) ÷ 2"] },
        { q: "A quadratic graph has line of symmetry x = 4. The point (2, 5) is on it. Write down another point on the graph.", a: "(6, 5)", w: ["2 is 2 left of x = 4, so the mirror point is 2 right of it"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the roots of y = (x − 2)(x + 5).", lines: ["x = −2 and x = 5"], a: "x = 2 and x = −5", w: ["x − 2 = 0 gives x = 2, and x + 5 = 0 gives x = −5"] },
        { q: "Find the turning point of y = x² − 6x + 5.", lines: ["Line of symmetry x = 3, so (3, 5)"], a: "(3, −4)", w: ["5 is the y-intercept. Put x = 3 into the equation: 9 − 18 + 5"] }
      ] }
    ],
    ext: { qs: [
      { q: "y = x² + bx + c has roots 2 and 6. Find b and c.", a: "b = −8, c = 12", w: ["y = (x − 2)(x − 6) = x² − 8x + 12"] },
      { q: "A U-shaped quadratic y = x² + bx + c has turning point (1, −9). Find its equation and its roots.", a: "y = x² − 2x − 8, roots −2 and 4", w: ["y = (x − 1)² − 9 = x² − 2x + 1 − 9", "(x − 4)(x + 2) = 0"] }
    ] }
  }
};

NOTES.U310 = {
  notes: [
    { h: "A sketch, not a plot" },
    { p: "A **sketch** shows the shape and the key points, without plotting every point. Label where it crosses the axes and the turning point if you know it." },
    { steps: ["Shape: +x² is a U shape, −x² is an upside-down U.", "y-intercept: put x = 0.", "Roots: factorise and solve = 0.", "Turning point: halfway between the roots."] },
    { ex: { q: "Sketch y = x² − x − 6.", svg: sketch(1, 3, -2, { pts: [[-2, 0, "−2", -6, -10], [3, 0, "3", 6, -10], [0, -6, "−6", 6, 6]] }, "Sketch of y = x² − x − 6: a U shape crossing the x-axis at −2 and 3 and the y-axis at −6."),
      w: ["U shape", "y-intercept: −6", "(x − 3)(x + 2) = 0, so roots 3 and −2"] } },
    { ex: { q: "Sketch y = x² − 4x.", w: ["x(x − 4) = 0, so roots 0 and 4", "It passes through the origin", "Turning point: x = 2, y = 4 − 8 = −4, so (2, −4)"] } },
    { tip: "If both brackets are the same, like (x + 3)², the curve just touches the x-axis at one point." }
  ],
  sheet: {
    title: "Sketching Quadratic Graphs",
    intro: "Label every point where the curve meets an axis.",
    toolkit: ["x = 0 → y-intercept      y = 0 → roots", "Turning point: halfway between the roots"],
    sections: [
      { name: "Section A – Key points", note: "Find the y-intercept and the roots.", cols: true, qs: [
        { q: "y = x² − x − 6", a: "y-int −6, roots −2 and 3" }, { q: "y = x² − 9", a: "y-int −9, roots −3 and 3" }, { q: "y = x² + 5x + 4", a: "y-int 4, roots −4 and −1" },
        { q: "y = x² − 7x + 10", a: "y-int 10, roots 2 and 5" }, { q: "y = x² − 4x", a: "y-int 0, roots 0 and 4" }, { q: "y = x² + 6x + 9", a: "y-int 9, root −3 only", w: ["(x + 3)², so it touches the x-axis"] }
      ] },
      { name: "Section B – Sketch", qs: [
        { q: "Sketch y = x² − 9.", svg: blankAxes, a: "U shape through (−3, 0), (3, 0) and (0, −9)", asvg: sketch(1, 3, -3, { sy: 9, oy: 100, pts: [[-3, 0, "−3", -6, -10], [3, 0, "3", 6, -10], [0, -9, "−9", 6, 4]] }, "Sketch of y = x² − 9.") },
        { q: "Sketch y = x² − 4x. Mark the turning point.", svg: blankAxes, a: "Through (0, 0) and (4, 0), turning point (2, −4)", asvg: sketch(1, 0, 4, { ox: 80, sx: 26, sy: 14, oy: 90, xa: -2, xb: 6, pts: [[0, 0, "0", -6, -10], [4, 0, "4", 6, -10], [2, -4, "(2, −4)", 8, 8]] }, "Sketch of y = x² − 4x.") }
      ] },
      { name: "Section C – Match the sketches", note: "Match each sketch to y = x² − 4, y = (x − 1)(x − 5) or y = 4 − x².", qs: [
        { q: "Sketch A", svg: sketch(1, 1, 5, { ox: 50, sx: 26, sy: 12, oy: 100, xa: -1, xb: 7, pts: [[1, 0, "1", -6, -10], [5, 0, "5", 6, -10]] }, "Sketch A: a U shape crossing the x-axis at 1 and 5."), a: "y = (x − 1)(x − 5)" },
        { q: "Sketch B", svg: sketch(-1, 2, -2, { sy: 12, oy: 110, pts: [[0, 4, "4", 6, -8]] }, "Sketch B: an upside-down U with its highest point at (0, 4)."), a: "y = 4 − x²" },
        { q: "Sketch C", svg: sketch(1, 2, -2, { sy: 12, oy: 80, pts: [[0, -4, "−4", 6, 6]] }, "Sketch C: a U shape with its lowest point at (0, −4)."), a: "y = x² − 4" }
      ] },
      { name: "Section D – Explain", qs: [
        { q: "Explain why the graph of y = x² + 4 never crosses the x-axis.", a: "x² is never negative, so y is always at least 4" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the roots of y = x² + 2x − 8.", lines: ["(x + 4)(x − 2) = 0", "Roots 4 and −2"], a: "−4 and 2", w: ["x + 4 = 0 means x = −4"] },
        { q: "Ben sketched y = x² − 9.", lines: ["I marked the y-intercept at (0, 9)."], a: "(0, −9)", w: ["When x = 0, y = 0 − 9 = −9"] }
      ] }
    ],
    ext: { qs: [
      { q: "Sketch y = −(x − 1)(x − 3). Mark the roots, the y-intercept and the turning point.", svg: blankAxes, a: "∩ shape, roots 1 and 3, y-intercept −3, turning point (2, 1)", asvg: sketch(-1, 1, 3, { ox: 60, sx: 30, sy: 14, oy: 80, xa: -1, xb: 5, pts: [[1, 0, "1", -6, 14], [3, 0, "3", 6, 14], [0, -3, "−3", -6, 4], [2, 1, "(2, 1)", 8, -8]] }, "Sketch of y = −(x − 1)(x − 3).") },
      { q: "A U-shaped quadratic crosses the x-axis at −2 and 3 and the y-axis at −6. Find its equation.", a: "y = x² − x − 6", w: ["y = (x + 2)(x − 3)"] }
    ] }
  }
};

NOTES.U601 = {
  notes: [
    { h: "Roots solve the equation = 0" },
    { p: "The solutions of x² − 2x − 3 = 0 are the x-values where the curve y = x² − 2x − 3 crosses the x-axis: **x = −1 and x = 3**." },
    { h: "Solving = a number" },
    { p: "To solve x² − 2x − 3 = 5, draw the line **y = 5** and read the x-values where it meets the curve." },
    { svg: curve1(P => hline(P, 5, -3, 5) + vdrop(P, -2, 5) + vdrop(P, 4, 5) + P.text(-2.9, 5.5, "y = 5", { size: 12, a: "start" })), cap: "The line y = 5 meets the curve at x = −2 and x = 4." },
    { h: "How many solutions?" },
    { list: ["The line meets the curve twice: **2 solutions**.", "The line just touches the turning point: **1 solution**.", "The line misses the curve: **no solutions**."] },
    { ex: { q: "How many solutions does x² − 2x − 3 = −5 have?", w: ["The lowest point of the curve is y = −4", "y = −5 is below it, so **no solutions**"] } },
    { tip: "Give x-values as your answers, not y-values. Answers read from a graph are estimates, so give them to 1 decimal place." }
  ],
  sheet: {
    title: "Solving Quadratics Graphically",
    intro: "Draw the horizontal line, then read down to the x-axis.",
    toolkit: ["To solve f(x) = k, draw y = k", "Read the x-values where the line meets the curve"],
    sections: [
      { name: "Section A – Using y = x² − 2x − 3", note: "Use the graph to solve each equation.", qs: [
        { q: "x² − 2x − 3 = 0", svg: curve1(), a: "x = −1 and x = 3" },
        { q: "x² − 2x − 3 = 5", a: "x = −2 and x = 4" },
        { q: "x² − 2x − 3 = −3", a: "x = 0 and x = 2" },
        { q: "x² − 2x − 3 = −4", a: "x = 1 (one solution)" },
        { q: "x² − 2x − 3 = −5", a: "No solutions", w: ["The curve never goes below −4"] }
      ] },
      { name: "Section B – Estimates", note: "Use the graph of y = x² − 4 to estimate the solutions to 1 decimal place.", qs: [
        { q: "x² − 4 = 2", svg: curve4(), a: "x ≈ −2.4 and x ≈ 2.4", asvg: curve4(P => hline(P, 2, -3, 3) + vdrop(P, -Math.sqrt(6), 2) + vdrop(P, Math.sqrt(6), 2)) },
        { q: "x² − 4 = −1", a: "x ≈ −1.7 and x ≈ 1.7" }
      ] },
      { name: "Section C – A curve and a line", qs: [
        { q: "On the graph of y = x² − 4, draw the line y = x + 2. Write down the coordinates where they meet.", svg: curve4(), a: "(−2, 0) and (3, 5)", asvg: curve4(P => P.seg(-3, -1, 3, 5) + P.pt(-2, 0) + P.pt(3, 5)) },
        { q: "Which equation do these x-values solve? Simplify it.", a: "x² − x − 6 = 0", w: ["x² − 4 = x + 2"] }
      ] },
      { name: "Section D – Number of solutions", note: "For x² − 2x − 3 = k, how many solutions are there when:", cols: true, qs: [
        { q: "k = 2", a: "2" }, { q: "k = −4", a: "1" }, { q: "k = −6", a: "0" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve x² − 2x − 3 = 5 using the graph.", lines: ["It crosses the x-axis at −1 and 3, so x = −1 and x = 3."], a: "x = −2 and x = 4", w: ["Read where the curve meets y = 5, not the x-axis"] },
        { q: "Solve x² − 4 = 5 using the graph of y = x² − 4.", lines: ["y = 5"], a: "x = −3 and x = 3", w: ["The answer is the x-values where y = 5 meets the curve"] }
      ] }
    ],
    ext: { qs: [
      { q: "What line would you draw on the graph of y = x² − 2x − 3 to solve x² − 2x − 3 = x + 1? Find the solutions.", a: "y = x + 1; x = −1 and x = 4", w: ["x² − 3x − 4 = 0", "(x − 4)(x + 1) = 0"] },
      { q: "For which value of k does x² − 2x − 3 = k have exactly one solution? Explain.", a: "k = −4", w: ["The line y = −4 only touches the curve at its turning point (1, −4)"] }
    ] }
  }
};
})();
