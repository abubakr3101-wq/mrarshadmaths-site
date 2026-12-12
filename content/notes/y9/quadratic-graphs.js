// Year 9 Summer: Quadratic graphs. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { plot, svg, t, ln, path } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');

// Grid with curves. o: {x0, x1, y0, y1, ux, uy, xs, ys, gy, xl, yl}. curves: [[f, a, b, label, lx, ly]]
const G = (o, curves = [], extra, label) => big(plot({ xmin: o.x0, xmax: o.x1, ymin: o.y0, ymax: o.y1, ux: o.ux, uy: o.uy, xstep: o.xs || 1, ystep: o.ys || 1, gx: o.gx || 1, gy: o.gy || 1, xlab: o.xl, ylab: o.yl, zero: o.zero },
  P => curves.map(([f, a, b, lab, lx, ly]) => P.fn(f, a, b) + (lab ? P.text(lx, ly, lab, { size: 13, b: true, a: "start" }) : "")).join("") + (extra ? extra(P) : ""), label));
const dots = (f, xs) => P => xs.map(x => P.pt(x, f(x))).join("");
const both = (...fs) => P => fs.map(g => g(P)).join("");
const hline = (y, a, b) => P => P.seg(a, y, b, y, { dash: "6 4", w: 1.8 });
const drop = (x, y) => P => P.seg(x, y, x, 0, { dash: "3 3", w: 1.4 }) + P.pt(x, y);
const lineF = (m, c, a, b) => P => P.seg(a, m * a + c, b, m * b + c, { w: 2 });
const yvals = (f, xs) => xs.map(x => { const v = f(x); return v < 0 ? "−" + (-v) : String(v); });
const fmtN = v => v < 0 ? "−" + (-v) : String(v);

// Sketch axes (no grid) with any curve f. o: {xa, xb, ox, oy, sx, sy, W, H}. pts: [[x, y, label, dx, dy]]
function sk(f, o, pts = [], label, extra = "") {
  const W = o.W || 280, H = o.H || 220, ox = o.ox ?? W / 2, sx = o.sx || 20;
  // Fit the whole curve (and the x-axis) vertically.
  let lo = 0, hi = 0; for (let i = 0; i <= 120; i++) { const v = f(o.xa + i * (o.xb - o.xa) / 120); lo = Math.min(lo, v); hi = Math.max(hi, v); }
  const sy = (H - 44) / (hi - lo), oy = 24 + hi * sy;
  let d = "", first = true;
  for (let i = 0; i <= 120; i++) { const x = o.xa + i * (o.xb - o.xa) / 120, X = ox + x * sx, Y = oy - f(x) * sy;
    if (Y < 8 || Y > H - 8) { first = true; continue; } d += (first ? "M" : "L") + X.toFixed(1) + "," + Y.toFixed(1); first = false; }
  let s = ln(8, oy, W - 12, oy, { arrow: true }) + ln(ox, H - 4, ox, 10, { arrow: true }) + t(W - 6, oy + 15, "x", { size: 14 }) + t(ox + 10, 14, "y", { size: 14, a: "start" });
  s += path(d, { w: 2.5 }) + extra;
  pts.forEach(([x, y, l, dx = 6, dy = -10]) => { s += `<circle cx="${ox + x * sx}" cy="${oy - y * sy}" r="3.5" fill="#17223b"/>` + (l ? t(ox + x * sx + dx, oy - y * sy + dy, l, { size: 13, a: dx < 0 ? "end" : "start" }) : ""); });
  return svg(W, H, s, label, W);
}
const blank = svg(280, 220, ln(8, 110, 268, 110, { arrow: true }) + ln(140, 216, 140, 10, { arrow: true }) + t(274, 125, "x", { size: 14 }) + t(150, 14, "y", { size: 14, a: "start" }), "Blank axes for a sketch.", 280);

// Six small graphs A–F for "which are quadratic?"
function panels(fs, label) {
  const pw = 150, ph = 120; let s = "";
  fs.forEach((f, i) => {
    const gx = (i % 3) * (pw + 16) + 8, gy = Math.floor(i / 3) * (ph + 30) + 24, cx = gx + pw / 2, cy = gy + ph / 2;
    s += ln(gx, cy, gx + pw, cy, { w: 1.2 }) + ln(cx, gy + ph, cx, gy, { w: 1.2 });
    let d = "", first = true;
    for (let k = 0; k <= 100; k++) { const x = -3 + 6 * k / 100, y = f(x); if (!isFinite(y)) { first = true; continue; } const X = cx + x * 22, Y = cy - y * 18;
      if (Y < gy + 2 || Y > gy + ph - 2) { first = true; continue; } d += (first ? "M" : "L") + X.toFixed(1) + "," + Y.toFixed(1); first = false; }
    s += path(d, { w: 2.4 }) + t(gx + 6, gy - 6, "ABCDEF"[i], { size: 16, b: true, a: "start" });
  });
  return big(svg(3 * (pw + 16), 2 * (ph + 30) + 10, s, label, 500));
}

// ---------- U989 ----------
const fA = x => x * x + 1, fB = x => x * x - 3, fC = x => x * x + 4 * x + 3, fD = x => x * x - 4 * x + 3, fE = x => 2 * x * x + 4 * x - 3, fF = x => 5 - x * x, fP = x => 6 + 5 * x - x * x;
const gA = { x0: -3, x1: 3, y0: -1, y1: 11, ux: 60, uy: 22, ys: 1 };
const gB = { x0: -3, x1: 3, y0: -4, y1: 7, ux: 60, uy: 24 };
const gC = { x0: -5, x1: 1, y0: -2, y1: 9, ux: 60, uy: 24 };
const gD = { x0: -1, x1: 5, y0: -2, y1: 9, ux: 60, uy: 24 };
const gE = { x0: -3, x1: 1, y0: -6, y1: 4, ux: 80, uy: 24 };
const gF = { x0: -3, x1: 3, y0: -5, y1: 6, ux: 60, uy: 24 };
const gP = { x0: 0, x1: 6.5, y0: 0, y1: 14, ux: 64, uy: 18, ys: 2, gy: 1, zero: true, xl: "t (seconds)", yl: "h (metres)" };
const xs7 = [-3, -2, -1, 0, 1, 2, 3];

// sheet grids
const s1 = { x0: -3, x1: 3, y0: 0, y1: 12, ux: 60, uy: 20, ys: 2, gy: 1 }, f1 = x => x * x + 2;
const s2 = { x0: -4, x1: 2, y0: -5, y1: 6, ux: 60, uy: 24 }, f2 = x => x * x + 2 * x - 3;
const s3 = { x0: 0, x1: 6, y0: -5, y1: 6, ux: 60, uy: 24 }, f3 = x => x * x - 6 * x + 5;
const s4 = { x0: -3, x1: 1, y0: -4, y1: 6, ux: 80, uy: 24 }, f4 = x => 2 * x * x + 4 * x - 1;
const s5 = { x0: -3, x1: 3, y0: -6, y1: 5, ux: 60, uy: 24 }, f5 = x => 4 - x * x;
const sP = { x0: 0, x1: 5.5, y0: 0, y1: 10, ux: 76, uy: 24, zero: true, xl: "t (seconds)", yl: "h (metres)" }, fPs = x => 5 + 4 * x - x * x;
const sX = { x0: -2, x1: 4, y0: -6, y1: 5, ux: 60, uy: 24 }, fX = x => 3 + 2 * x - x * x;
const sT = { x0: 0, x1: 4.5, y0: 0, y1: 5, ux: 90, uy: 48, ys: 1, gy: 0.5, gx: 0.5, zero: true, xl: "t (seconds)", yl: "h (metres)" }, fTA = x => 4 * x - x * x, fTB = x => 3 + 2 * x - x * x;

NOTES.U989 = {
  notes: [
    { h: "What a quadratic graph looks like" },
    { p: "A quadratic has an x² term and no higher power, like y = x² − 3. Its graph is a smooth curve called a **parabola**. With +x² it is a **U shape**. With −x² it is an upside-down **∩ shape**." },
    { steps: ["Make a table of values. Put each x into the equation, using brackets for negatives.", "Plot each point.", "Join the points with **one smooth curve**, not a ruler."] },
    { h: "1. Graphs of y = x² + a" },
    { ex: { q: "Draw the graph of y = x² + 1 for x from −3 to 3.", table: { head: ["x", ...xs7.map(fmtN)], rows: [["y", ...yvals(fA, xs7)]] }, svg: G(gA, [[fA, -3, 3]], dots(fA, xs7), "Graph of y = x² + 1, a U shape with lowest point (0, 1)."), w: ["x = −2: (−2)² + 1 = 4 + 1 = 5"] } },
    { h: "2. Graphs of y = x² − a" },
    { ex: { q: "Draw the graph of y = x² − 3 for x from −3 to 3.", table: { head: ["x", ...xs7.map(fmtN)], rows: [["y", ...yvals(fB, xs7)]] }, svg: G(gB, [[fB, -3, 3]], dots(fB, xs7), "Graph of y = x² − 3, a U shape with lowest point (0, −3)."), w: ["x = −3: (−3)² − 3 = 9 − 3 = 6"] } },
    { h: "3. Graphs of y = x² + ax + b" },
    { ex: { q: "Draw the graph of y = x² + 4x + 3 for x from −5 to 1.", table: { head: ["x", "−5", "−4", "−3", "−2", "−1", "0", "1"], rows: [["x²", "25", "16", "9", "4", "1", "0", "1"], ["+ 4x", "−20", "−16", "−12", "−8", "−4", "0", "4"], ["+ 3", "3", "3", "3", "3", "3", "3", "3"], ["y", ...yvals(fC, [-5, -4, -3, -2, -1, 0, 1])]] }, svg: G(gC, [[fC, -5, 1]], dots(fC, [-5, -4, -3, -2, -1, 0, 1]), "Graph of y = x² + 4x + 3, lowest point (−2, −1)."), w: ["Add the rows to get y"] } },
    { h: "4. Graphs of y = x² − ax + b" },
    { ex: { q: "Draw the graph of y = x² − 4x + 3 for x from −1 to 5.", table: { head: ["x", "−1", "0", "1", "2", "3", "4", "5"], rows: [["y", ...yvals(fD, [-1, 0, 1, 2, 3, 4, 5])]] }, svg: G(gD, [[fD, -1, 5]], dots(fD, [-1, 0, 1, 2, 3, 4, 5]), "Graph of y = x² − 4x + 3, lowest point (2, −1)."), w: ["x = −1: (−1)² − 4 × (−1) + 3 = 1 + 4 + 3 = 8"] } },
    { h: "5. Graphs of y = ax² + bx − c" },
    { ex: { q: "Draw the graph of y = 2x² + 4x − 3 for x from −3 to 1.", table: { head: ["x", "−3", "−2", "−1", "0", "1"], rows: [["y", ...yvals(fE, [-3, -2, -1, 0, 1])]] }, svg: G(gE, [[fE, -3, 1]], dots(fE, [-3, -2, -1, 0, 1]), "Graph of y = 2x² + 4x − 3, lowest point (−1, −5)."), w: ["Square first, then multiply by 2", "x = −3: 2 × 9 − 12 − 3 = 3"] } },
    { h: "6. Graphs of y = a − x²" },
    { ex: { q: "Draw the graph of y = 5 − x² for x from −3 to 3.", table: { head: ["x", ...xs7.map(fmtN)], rows: [["y", ...yvals(fF, xs7)]] }, svg: G(gF, [[fF, -3, 3]], dots(fF, xs7), "Graph of y = 5 − x², an upside-down U with highest point (0, 5)."), w: ["x = −3: 5 − (−3)² = 5 − 9 = −4", "−x² makes a ∩ shape"] } },
    { h: "7. A thrown ball" },
    { ex: { q: "The height of a ball is h = 6 + 5t − t² metres after t seconds. Draw the graph for t from 0 to 6.", table: { head: ["t", "0", "1", "2", "3", "4", "5", "6"], rows: [["h", ...yvals(fP, [0, 1, 2, 3, 4, 5, 6])]] }, svg: G(gP, [[fP, 0, 6]], dots(fP, [0, 1, 2, 3, 4, 5, 6]), "Graph of h = 6 + 5t − t² from (0, 6) up to about (2.5, 12.25) and down to (6, 0)."), w: ["The curve keeps rising between t = 2 and t = 3: the top is halfway, at t = 2.5"] } },
    { tip: "(−3)² = 9, not −9. The bottom (or top) of the curve is rounded, and it may fall between two plotted points." }
  ],
  sheet: {
    title: "Plotting Quadratic Graphs",
    intro: "Use brackets for negative numbers. Draw one smooth curve through the points.",
    toolkit: ["(−3)² = 9, not −9", "2x² means square x, then double", "+x² → U shape      −x² → ∩ shape"],
    sections: [
      { name: "Section A – Fluency", note: "Find the value of y.", cols: 2, qs: [
        { q: "y = x² + 5 when x = −2", a: "9" },
        { q: "y = x² − 7 when x = −3", a: "2" },
        { q: "y = x² + 3x + 1 when x = −4", a: "5", w: ["16 − 12 + 1"] },
        { q: "y = x² − 5x + 2 when x = −1", a: "8", w: ["1 + 5 + 2"] },
        { q: "y = 2x² + x − 4 when x = −2", a: "2", w: ["8 − 2 − 4"] },
        { q: "y = 6 − x² when x = −3", a: "−3", w: ["6 − 9"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Equation", "x = −3", "−2", "−1", "0", "1", "2", "3"], rows: [
        { cells: ["y = x² + 2", null, null, null, null, null, null, null], ans: [null, ...yvals(f1, xs7)] },
        { cells: ["y = x² − 5", null, null, null, null, null, null, null], ans: [null, ...yvals(x => x * x - 5, xs7)] },
        { cells: ["y = x² + 2x − 3", null, null, null, null, null, null, null], ans: [null, ...yvals(f2, xs7)] },
        { cells: ["y = x² − 2x + 1", null, null, null, null, null, null, null], ans: [null, ...yvals(x => x * x - 2 * x + 1, xs7)] },
        { cells: ["y = 2x² + x − 4", null, null, null, null, null, null, null], ans: [null, ...yvals(x => 2 * x * x + x - 4, xs7)] },
        { cells: ["y = 4 − x²", null, null, null, null, null, null, null], ans: [null, ...yvals(f5, xs7)] }
      ] } },
      { name: "Section C – Draw the graphs", note: "Make a table of values first, then plot and join with a smooth curve.", qs: [
        { q: "y = x² + 2 for x from −3 to 3", svg: G(s1), a: "y: " + yvals(f1, xs7).join(", "), asvg: G(s1, [[f1, -3, 3]], dots(f1, xs7), "Graph of y = x² + 2.") },
        { q: "y = x² + 2x − 3 for x from −4 to 2", svg: G(s2), a: "y: " + yvals(f2, [-4, -3, -2, -1, 0, 1, 2]).join(", "), asvg: G(s2, [[f2, -4, 2]], dots(f2, [-4, -3, -2, -1, 0, 1, 2]), "Graph of y = x² + 2x − 3.") },
        { q: "y = x² − 6x + 5 for x from 0 to 6", svg: G(s3), a: "y: " + yvals(f3, [0, 1, 2, 3, 4, 5, 6]).join(", "), asvg: G(s3, [[f3, 0, 6]], dots(f3, [0, 1, 2, 3, 4, 5, 6]), "Graph of y = x² − 6x + 5.") },
        { q: "y = 2x² + 4x − 1 for x from −3 to 1", svg: G(s4), a: "y: " + yvals(f4, [-3, -2, -1, 0, 1]).join(", "), w: ["x = −3: 2 × 9 − 12 − 1 = 5"], asvg: G(s4, [[f4, -3, 1]], dots(f4, [-3, -2, -1, 0, 1]), "Graph of y = 2x² + 4x − 1.") },
        { q: "y = 4 − x² for x from −3 to 3", svg: G(s5), a: "y: " + yvals(f5, xs7).join(", "), asvg: G(s5, [[f5, -3, 3]], dots(f5, xs7), "Graph of y = 4 − x².") }
      ] },
      { name: "Section D – A thrown ball", note: "The height of a ball is h = 5 + 4t − t² metres after t seconds.", qs: [
        { q: "Make a table of values for t = 0, 1, 2, 3, 4, 5 and draw the graph.", svg: G(sP), a: "h: 5, 8, 9, 8, 5, 0", asvg: G(sP, [[fPs, 0, 5]], dots(fPs, [0, 1, 2, 3, 4, 5]), "Graph of h = 5 + 4t − t².") },
        { q: "What is the greatest height of the ball, and when does it reach it?", a: "9 m, after 2 seconds" },
        { q: "When does the ball hit the ground?", a: "After 5 seconds" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find y when x = −3 for y = x² − 4.", lines: ["−9 − 4 = −13"], a: "5", w: ["(−3)² = 9, so 9 − 4"] },
        { q: "Find y when x = −3 for y = 2x².", lines: ["(2 × −3)² = 36"], a: "18", w: ["Square first, then multiply by 2: 2 × 9"] },
        { q: "Zara plotted the points for y = x² − 4.", lines: ["I joined the points with straight lines using a ruler."], a: "Use one smooth curve", w: ["A quadratic graph is a curve, with a rounded bottom at (0, −4)"] }
      ] }
    ],
    ext: { qs: [
      { q: "Draw the graph of y = 3 + 2x − x² for x from −2 to 4. Write down the coordinates of its highest point.", svg: G(sX), a: "(1, 4)", w: ["y: −5, 0, 3, 4, 3, 0, −5"], asvg: G(sX, [[fX, -2, 4]], dots(fX, [-2, -1, 0, 1, 2, 3, 4]), "Graph of y = 3 + 2x − x², highest point (1, 4).") },
      { q: "Ball A has height h = 4t − t². Ball B has height h = 3 + 2t − t². Draw both graphs for t from 0 to 4. (a) Which ball lands first? (b) At what time are they at the same height?", svg: G(sT), a: "(a) B, after 3 seconds  (b) t = 1.5 seconds", w: ["A: 0, 3, 4, 3, 0.  B: 3, 4, 3, 0", "4t − t² = 3 + 2t − t² gives 2t = 3"], asvg: G(sT, [[fTA, 0, 4, "A", 3.6, 1.9], [fTB, 0, 3, "B", 2.75, 1.6]], P => P.pt(1.5, 3.75), "Ball A: (0, 0) up to (2, 4) and down to (4, 0). Ball B: (0, 3) up to (1, 4) and down to (3, 0). They cross at t = 1.5.") }
    ] }
  }
};

// ---------- U667 ----------
const recog = panels([x => x * x - 2, x => 2 * x - 1, x => 2 - 0.5 * x * x, x => 0.15 * x * x * x, x => 1 / x, x => 0.4 * (x - 1) * (x - 1) - 1],
  "Six graphs. A: U-shaped curve. B: straight line. C: upside-down U curve. D: S-shaped cubic curve. E: two separate curves in opposite corners. F: U-shaped curve shifted to the right.");
const recog2 = panels([x => -0.5 * x * x + 1.5, x => 0.2 * x * x * x - x, x => 0.6 * x * x - 2, x => 1 - x, x => 2 / (x * x + 0.6) - 1.5, x => 0.5 * (x + 1) * (x + 1) - 2],
  "Six graphs. A: upside-down U curve. B: S-shaped cubic curve. C: U-shaped curve. D: straight line sloping down. E: bell-shaped curve. F: U-shaped curve shifted to the left.");
const q1 = x => x * x - 8 * x + 12, g1 = { x0: -1, x1: 9, y0: -5, y1: 13, ux: 46, uy: 17, ys: 2 };
const q1ann = P => P.pt(0, 12, "(0, 12)", { dx: 8, dy: 4 }) + P.pt(2, 0, "(2, 0)", { dx: -8, dy: -10, a: "end" }) + P.pt(6, 0, "(6, 0)", { dx: 8, dy: -10 }) + P.pt(4, -4, "(4, −4)", { dx: 8, dy: 12 }) + P.seg(4, -5, 4, 13, { dash: "6 4", w: 1.4 }) + P.text(4.15, 12.2, "x = 4", { size: 13, a: "start" });
const q2 = x => x * x - 2 * x - 8, g2 = { x0: -3, x1: 5, y0: -10, y1: 8, ux: 56, uy: 16, ys: 2 };
const q3 = x => -x * x + 2 * x + 3, g3 = { x0: -2, x1: 4, y0: -6, y1: 5, ux: 66, uy: 24 };
const proj1 = x => 4 + 3 * x - x * x, gp1 = { x0: 0, x1: 4.5, y0: 0, y1: 7, ux: 90, uy: 36, gx: 0.5, gy: 0.5, zero: true, xl: "Time (s)", yl: "Height (m)" };
const proj2 = x => 6 + 5 * x - x * x, gp2 = { x0: 0, x1: 6.5, y0: 0, y1: 14, ux: 64, uy: 18, ys: 2, gx: 0.5, gy: 1, zero: true, xl: "Time (s)", yl: "Height (m)" };
const tp1 = sk(x => -x * x + 6 * x - 2, { xa: -0.6, xb: 6.6, ox: 50, oy: 160, sx: 30, sy: 14, W: 300, H: 280 }, [[0, -2, "(0, −2)", 8, 14], [6, -2, "(6, −2)", 8, 14]], "Sketch of y = −x² + 6x − 2, an upside-down U through (0, −2) and (6, −2).");
const tp2 = sk(x => -x * x + 8 * x - 5, { xa: -0.4, xb: 8.4, ox: 40, oy: 170, sx: 28, sy: 11, W: 300, H: 280 }, [[0, -5, "(0, −5)", 8, 14], [8, -5, "(8, −5)", -8, 14]], "Sketch of y = −x² + 8x − 5, an upside-down U through (0, −5) and (8, −5).");
const tp3 = sk(x => x * x - 10 * x + 18, { xa: 1, xb: 9, ox: 20, oy: 120, sx: 28, sy: 11, W: 300, H: 240 }, [[2, 2, "(2, 2)", 8, 16], [8, 2, "(8, 2)", -8, 16]], "Sketch of y = x² − 10x + 18, a U shape through (2, 2) and (8, 2).");
const tp4 = sk(x => (x + 1) * (x - 5), { xa: -1.8, xb: 5.8, ox: 80, oy: 80, sx: 30, sy: 9, W: 320, H: 240 }, [[-1, 0, "(−1, 0)", -6, 18], [5, 0, "(5, 0)", 6, 18], [0, -5, "(0, −5)", -8, 4]], "Sketch of a U-shaped curve through (−1, 0), (5, 0) and (0, −5).");

NOTES.U667 = {
  notes: [
    { h: "1. Recognising a quadratic graph" },
    { p: "The graph of a quadratic is a **parabola**: a symmetrical U or ∩ shape. Straight lines, S-shaped curves and curves in two separate parts are **not** quadratic." },
    { ex: { q: "Which of these graphs show quadratic functions?", svg: recog, w: ["A and F are U shapes, C is a ∩ shape", "**A, C and F**"] } },
    { h: "2. The intercepts" },
    { list: ["The **y-intercept** is where the curve crosses the y-axis.", "The **x-intercepts** (also called the **roots**) are where it crosses the x-axis."] },
    { ex: { q: "The graph of y = x² − 8x + 12 is shown. Write down (a) the coordinates of the y-intercept (b) the x-intercepts.", svg: G(g1, [[q1, 0, 8]], q1ann, "Graph of y = x² − 8x + 12 crossing the y-axis at (0, 12), the x-axis at 2 and 6, with turning point (4, −4) and line of symmetry x = 4."), w: ["(a) **(0, 12)**", "(b) **x = 2 and x = 6**"] } },
    { h: "3. Turning point and line of symmetry" },
    { ex: { q: "For the same graph, write down (a) the coordinates of the turning point (b) the equation of the line of symmetry.", w: ["(a) The lowest point is **(4, −4)**", "(b) The vertical line through it: **x = 4**", "Check: 4 is halfway between the roots 2 and 6"] } },
    { h: "4. Turning point from two points" },
    { p: "Two points with the **same y-value** are mirror images. The line of symmetry is halfway between them." },
    { ex: { q: "The sketch shows y = −x² + 6x − 2. Work out the coordinates of the turning point.", svg: tp1, w: ["(0, −2) and (6, −2) have the same y-value", "Line of symmetry: x = (0 + 6) ÷ 2 = 3", "y = −(3)² + 6 × 3 − 2 = −9 + 18 − 2 = 7", "Turning point **(3, 7)**"] } },
    { h: "5. A thrown object" },
    { ex: { q: "The graph models the height of a ball. (a) From what height was it thrown? (b) When did it reach its maximum height? (c) For how many seconds was it in the air?", svg: G(gp1, [[proj1, 0, 4]], null, "Height of a ball: starts at (0, 4), highest at (1.5, 6.25), lands at (4, 0)."), w: ["(a) The h-intercept: **4 m**", "(b) The turning point is at **1.5 seconds**", "(c) It lands where h = 0: **4 seconds**"] } },
    { tip: "Write intercepts and turning points as coordinates. A line of symmetry is a vertical line, so its equation is x = …" }
  ],
  sheet: {
    title: "Interpreting Quadratic Graphs",
    intro: "Write points as coordinates, and lines as equations.",
    toolkit: ["y-intercept: where x = 0      Roots: where y = 0", "Line of symmetry: x = halfway between two points with the same y"],
    sections: [
      { name: "Section A – Recognising quadratics", qs: [
        { q: "Which of these graphs show quadratic functions?", svg: recog2, a: "A, C and F" },
        { q: "Which one of your answers has a maximum (highest) turning point?", a: "A", w: ["It is a ∩ shape"] }
      ] },
      { name: "Section B – Reading a U-shaped graph", note: "The graph shows y = x² − 2x − 8.", qs: [
        { q: "Write down the coordinates of the y-intercept.", svg: G(g2, [[q2, -2.7, 4.7]], null, "Graph of y = x² − 2x − 8."), a: "(0, −8)" },
        { q: "Write down the x-intercepts.", a: "x = −2 and x = 4" },
        { q: "Write down the coordinates of the turning point.", a: "(1, −9)" },
        { q: "Write down the equation of the line of symmetry.", a: "x = 1" }
      ] },
      { name: "Section C – Reading a ∩-shaped graph", note: "The graph shows y = −x² + 2x + 3.", qs: [
        { q: "Write down the x-intercepts.", svg: G(g3, [[q3, -1.9, 3.9]], null, "Graph of y = −x² + 2x + 3."), a: "x = −1 and x = 3" },
        { q: "Write down the coordinates of the y-intercept.", a: "(0, 3)" },
        { q: "Write down the coordinates of the turning point and the line of symmetry.", a: "(1, 4) and x = 1" }
      ] },
      { name: "Section D – Turning point from two points", cols: 2, qs: [
        { q: "The sketch shows y = −x² + 8x − 5. Work out the turning point.", svg: tp2, a: "(4, 11)", w: ["x = (0 + 8) ÷ 2 = 4", "−16 + 32 − 5 = 11"] },
        { q: "The sketch shows y = x² − 10x + 18. Work out the turning point.", svg: tp3, a: "(5, −7)", w: ["x = (2 + 8) ÷ 2 = 5", "25 − 50 + 18 = −7"] }
      ] },
      { name: "Section E – A thrown ball", note: "The graph models the height of a ball.", qs: [
        { q: "From what height was the ball thrown?", svg: G(gp2, [[proj2, 0, 6]], null, "Height of a ball: starts at (0, 6), highest at (2.5, 12.25), lands at (6, 0)."), a: "6 m" },
        { q: "At what time did it reach its maximum height?", a: "2.5 seconds" },
        { q: "Estimate its maximum height.", a: "About 12.3 m (12.25 m)" },
        { q: "For how many seconds was the ball in the air?", a: "6 seconds" }
      ] },
      { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write down the roots of the graph in Section B.", lines: ["(0, −8)"], a: "x = −2 and x = 4", w: ["(0, −8) is the y-intercept. The roots are where the curve crosses the x-axis"] },
        { q: "Write down the line of symmetry of the graph in Section C.", lines: ["y = 1"], a: "x = 1", w: ["The line of symmetry is vertical, so it is x = …"] },
        { q: "Find the turning point in Section D, question 1.", lines: ["Halfway between 0 and 8 is 4, so the turning point is (4, −5)."], a: "(4, 11)", w: ["−5 is the y-value of the two points. Put x = 4 into the equation"] }
      ] }
    ],
    ext: { qs: [
      { q: "The sketch shows a U-shaped quadratic. Find its equation in the form y = x² + bx + c, then find its turning point.", svg: tp4, a: "y = x² − 4x − 5, turning point (2, −9)", w: ["Roots −1 and 5: y = (x + 1)(x − 5) = x² − 4x − 5", "This gives y-intercept −5 ✓", "x = 2: 4 − 8 − 5 = −9"] },
      { q: "Use the graph in Section E. For how long was the ball higher than 10 m?", svg: G(gp2, [[proj2, 0, 6]], hline(10, 0, 6.5), "The ball's height graph with the line h = 10 drawn."), a: "3 seconds (from 1 s to 4 s)", w: ["The line h = 10 meets the curve at t = 1 and t = 4", "4 − 1 = 3"], asvg: G(gp2, [[proj2, 0, 6]], both(hline(10, 0, 6.5), drop(1, 10), drop(4, 10)), "The line h = 10 meets the curve at t = 1 and t = 4.") }
    ] }
  }
};

// ---------- U310 ----------
const skO = (o = {}) => ({ xa: -6, xb: 6, ox: 140, oy: 110, sx: 20, sy: 5, W: 280, H: 220, ...o });

NOTES.U310 = {
  notes: [
    { h: "A sketch, not a plot" },
    { p: "A **sketch** shows the shape of the curve and labels the points where it meets the axes. You don't need a grid." },
    { list: ["+x² gives a **U shape**. −x² gives a **∩ shape**.", "**y-intercept**: put x = 0.", "**x-intercepts**: put y = 0 and solve."] },
    { h: "1. y = x² − c" },
    { ex: { q: "Sketch y = x² − 16. Label the intercepts.", svg: sk(x => x * x - 16, skO({ sx: 20, sy: 5, oy: 150 }), [[-4, 0, "(−4, 0)", -6, -10], [4, 0, "(4, 0)", 6, -10], [0, -16, "(0, −16)", 8, 8]], "Sketch of y = x² − 16 through (−4, 0), (4, 0) and (0, −16)."), w: ["x = 0: y = −16", "y = 0: x² = 16, so x = 4 or x = −4"] } },
    { h: "2. y = x² + c" },
    { ex: { q: "Sketch y = x² + 9. Label the intercepts.", svg: sk(x => x * x + 9, skO({ xa: -4, xb: 4, sx: 28, sy: 5, oy: 200 }), [[0, 9, "(0, 9)", 8, 10]], "Sketch of y = x² + 9: a U shape above the x-axis with lowest point (0, 9)."), w: ["x = 0: y = 9", "x² = −9 has no solutions, so the curve **never meets the x-axis**"] } },
    { h: "3. y = −x² + c" },
    { ex: { q: "Sketch y = −x² + 25. Label the intercepts.", svg: sk(x => 25 - x * x, skO({ xa: -6, xb: 6, sx: 20, sy: 5, oy: 150 }), [[-5, 0, "(−5, 0)", -6, 16], [5, 0, "(5, 0)", 6, 16], [0, 25, "(0, 25)", 8, 2]], "Sketch of y = −x² + 25: a ∩ shape through (−5, 0), (5, 0) and (0, 25)."), w: ["−x², so a ∩ shape", "x = 0: y = 25", "y = 0: x² = 25, so x = ±5"] } },
    { h: "4. y = x² ± bx" },
    { ex: { q: "Sketch y = x² − 6x. Label the intercepts.", svg: sk(x => x * x - 6 * x, skO({ xa: -1.2, xb: 7.2, ox: 60, sx: 26, sy: 8, oy: 100 }), [[0, 0, "(0, 0)", -6, -10], [6, 0, "(6, 0)", 6, -10]], "Sketch of y = x² − 6x through (0, 0) and (6, 0)."), w: ["Factorise: y = x(x − 6)", "y = 0 when x = 0 or x = 6", "x = 0 gives y = 0, so it passes through the **origin**"] } },
    { h: "5. y = x² ± bx − c" },
    { ex: { q: "Sketch y = x² − 2x − 15. Label the intercepts.", svg: sk(x => x * x - 2 * x - 15, skO({ xa: -4.6, xb: 6.6, ox: 110, sx: 22, sy: 5.5, oy: 120 }), [[-3, 0, "(−3, 0)", -6, -10], [5, 0, "(5, 0)", 6, -10], [0, -15, "(0, −15)", -8, 10]], "Sketch of y = x² − 2x − 15 through (−3, 0), (5, 0) and (0, −15)."), w: ["x = 0: y = −15", "Factorise: (x − 5)(x + 3) = 0", "x = 5 or x = −3"] } },
    { tip: "Check the signs: (x − 5) = 0 gives x = +5. A U shape with a negative y-intercept must cross the x-axis twice." }
  ],
  sheet: {
    title: "Sketching Quadratic Graphs",
    intro: "Label every point where the curve meets an axis, as coordinates.",
    toolkit: ["x = 0 → y-intercept      y = 0 → x-intercepts", "+x² → U      −x² → ∩"],
    sections: [
      { name: "Section A – Find the intercepts", note: "Write down the coordinates of every intercept.", cols: 2, qs: [
        { q: "y = x² − 25", a: "(0, −25), (−5, 0), (5, 0)" },
        { q: "y = x² + 4", a: "(0, 4) only" },
        { q: "y = −x² + 36", a: "(0, 36), (−6, 0), (6, 0)" },
        { q: "y = x² + 7x", a: "(0, 0), (−7, 0)" },
        { q: "y = x² − 3x − 10", a: "(0, −10), (5, 0), (−2, 0)", w: ["(x − 5)(x + 2)"] },
        { q: "y = x² + 2x − 24", a: "(0, −24), (−6, 0), (4, 0)", w: ["(x + 6)(x − 4)"] }
      ] },
      { name: "Section B – Sketch", note: "Sketch each graph. Label the coordinates of any intercepts.", cols: 2, qs: [
        { q: "y = x² − 49", svg: blank, a: "U through (−7, 0), (7, 0), (0, −49)", asvg: sk(x => x * x - 49, skO({ xa: -9, xb: 9, sx: 14, sy: 2, oy: 130 }), [[-7, 0, "(−7, 0)", -6, -10], [7, 0, "(7, 0)", 6, -10], [0, -49, "(0, −49)", 8, 8]], "Sketch of y = x² − 49.") },
        { q: "y = x² + 16", svg: blank, a: "U with lowest point (0, 16), no x-intercepts", asvg: sk(x => x * x + 16, skO({ xa: -5, xb: 5, sx: 24, sy: 3.5, oy: 200 }), [[0, 16, "(0, 16)", 8, 10]], "Sketch of y = x² + 16.") },
        { q: "y = −x² + 4", svg: blank, a: "∩ through (−2, 0), (2, 0), (0, 4)", asvg: sk(x => 4 - x * x, skO({ xa: -3.5, xb: 3.5, sx: 34, sy: 16, oy: 140 }), [[-2, 0, "(−2, 0)", -6, 16], [2, 0, "(2, 0)", 6, 16], [0, 4, "(0, 4)", 8, 0]], "Sketch of y = −x² + 4.") },
        { q: "y = x² − 5x", svg: blank, a: "U through (0, 0) and (5, 0)", asvg: sk(x => x * x - 5 * x, skO({ xa: -1, xb: 6, ox: 60, sx: 30, sy: 10, oy: 90 }), [[0, 0, "(0, 0)", -6, -10], [5, 0, "(5, 0)", 6, -10]], "Sketch of y = x² − 5x.") },
        { q: "y = x² + 4x − 21", svg: blank, a: "U through (−7, 0), (3, 0), (0, −21)", w: ["(x + 7)(x − 3)"], asvg: sk(x => x * x + 4 * x - 21, skO({ xa: -8.4, xb: 4.4, ox: 180, sx: 18, sy: 4, oy: 120 }), [[-7, 0, "(−7, 0)", -6, -10], [3, 0, "(3, 0)", 6, -10], [0, -21, "(0, −21)", 8, 8]], "Sketch of y = x² + 4x − 21.") },
        { q: "y = x² + 3x", svg: blank, a: "U through (−3, 0) and (0, 0)", asvg: sk(x => x * x + 3 * x, skO({ xa: -4, xb: 1.5, ox: 200, sx: 30, sy: 10, oy: 100 }), [[-3, 0, "(−3, 0)", -6, -10], [0, 0, "(0, 0)", 6, -10]], "Sketch of y = x² + 3x.") }
      ] },
      { name: "Section C – Match the sketches", note: "Match each sketch to one of: y = x² − 4,  y = x² + 4,  y = 4 − x²,  y = x² − 4x", cols: 2, qs: [
        { q: "Sketch A", svg: sk(x => x * x - 4 * x, skO({ xa: -1, xb: 5, ox: 70, sx: 34, sy: 12, oy: 90 }), [[0, 0, "", 0, 0], [4, 0, "4", 6, -10]], "Sketch A: a U shape through the origin and (4, 0)."), a: "y = x² − 4x" },
        { q: "Sketch B", svg: sk(x => 4 - x * x, skO({ xa: -3, xb: 3, sx: 34, sy: 14, oy: 130 }), [[0, 4, "4", 8, 0]], "Sketch B: a ∩ shape with highest point (0, 4)."), a: "y = 4 − x²" },
        { q: "Sketch C", svg: sk(x => x * x + 4, skO({ xa: -3, xb: 3, sx: 34, sy: 12, oy: 200 }), [[0, 4, "4", 8, 10]], "Sketch C: a U shape above the x-axis, lowest point (0, 4)."), a: "y = x² + 4" },
        { q: "Sketch D", svg: sk(x => x * x - 4, skO({ xa: -3, xb: 3, sx: 34, sy: 14, oy: 80 }), [[0, -4, "−4", 8, 8]], "Sketch D: a U shape with lowest point (0, −4)."), a: "y = x² − 4" }
      ] },
      { name: "Section D – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the x-intercepts of y = x² + 2x − 8.", lines: ["(x + 4)(x − 2) = 0", "x = 4 and x = −2"], a: "x = −4 and x = 2", w: ["x + 4 = 0 means x = −4"] },
        { q: "Ben sketched y = x² + 9.", lines: ["It crosses the x-axis at (−3, 0) and (3, 0)."], a: "It does not cross the x-axis", w: ["x² + 9 is always at least 9, so x² = −9 has no solutions"] },
        { q: "Mia sketched y = −x² + 16.", lines: ["I drew a U shape through (0, 16)."], a: "It is a ∩ shape", w: ["−x² turns the curve upside down"] }
      ] }
    ],
    ext: { qs: [
      { q: "Sketch y = −x² + 2x + 8. Label the intercepts and the turning point.", svg: blank, a: "∩ through (−2, 0), (4, 0), (0, 8), turning point (1, 9)", w: ["−(x² − 2x − 8) = −(x − 4)(x + 2)", "Line of symmetry x = 1: y = −1 + 2 + 8 = 9"], asvg: sk(x => -x * x + 2 * x + 8, skO({ xa: -3, xb: 5, ox: 100, sx: 26, sy: 9, oy: 140 }), [[-2, 0, "(−2, 0)", -6, 16], [4, 0, "(4, 0)", 6, 16], [0, 8, "(0, 8)", -8, -4], [1, 9, "(1, 9)", 8, -6]], "Sketch of y = −x² + 2x + 8.") },
      { q: "The sketch shows y = x² + bx + c. Find b and c, and the coordinates of the y-intercept.", svg: sk(x => (x + 3) * (x - 5), skO({ xa: -4.6, xb: 6.6, ox: 110, sx: 22, sy: 5.5, oy: 120 }), [[-3, 0, "(−3, 0)", -6, -10], [5, 0, "(5, 0)", 6, -10]], "A U-shaped curve crossing the x-axis at (−3, 0) and (5, 0)."), a: "b = −2, c = −15, (0, −15)", w: ["y = (x + 3)(x − 5) = x² − 2x − 15"] }
    ] }
  }
};

// ---------- U601 ----------
const h1 = x => x * x - x - 6, gh1 = { x0: -3, x1: 4, y0: -7, y1: 7, ux: 64, uy: 20 };
const h2 = x => x * x - 4 * x + 1, gh2 = { x0: -1, x1: 5, y0: -4, y1: 7, ux: 70, uy: 24, gx: 0.2, gy: 0.5 };
const h3 = x => x * x - 2 * x - 4, gh3 = { x0: -2, x1: 4, y0: -6, y1: 5, ux: 70, uy: 24, gx: 0.2, gy: 0.5 };
const h5 = x => x * x - 3 * x - 2, gh5 = { x0: -2, x1: 5, y0: -5, y1: 9, ux: 62, uy: 20 };
const h6 = x => x * x - 2 * x - 3, gh6 = { x0: -3, x1: 5, y0: -5, y1: 7, ux: 56, uy: 22 };
const k1 = x => x * x - 2 * x - 8, gk1 = { x0: -3, x1: 5, y0: -10, y1: 8, ux: 56, uy: 16, ys: 2 };
const k2 = x => x * x + 3 * x - 4, gk2 = { x0: -5, x1: 2, y0: -7, y1: 7, ux: 64, uy: 20 };
const k3 = x => x * x - 6 * x + 6, gk3 = { x0: 0, x1: 6, y0: -4, y1: 7, ux: 70, uy: 24, gx: 0.2, gy: 0.5 };
const k4 = x => x * x + 2 * x - 1, gk4 = { x0: -4, x1: 2, y0: -3, y1: 8, ux: 70, uy: 24, gx: 0.2, gy: 0.5 };
const k5 = x => x * x - 3 * x - 1, gk5 = { x0: -2, x1: 5, y0: -4, y1: 10, ux: 62, uy: 20, gx: 0.2, gy: 0.5 };
const k6 = x => x * x - 4 * x + 1, gk6 = { x0: -1, x1: 5, y0: -4, y1: 7, ux: 70, uy: 24 };
const r = v => Math.round(v * 100) / 100;

NOTES.U601 = {
  notes: [
    { h: "Solutions are where the curve meets a line" },
    { p: "The solutions of x² − x − 6 = 0 are the x-values where the curve y = x² − x − 6 meets the line **y = 0**, the x-axis." },
    { h: "1. Solutions that are whole numbers" },
    { ex: { q: "Use the graph of y = x² − x − 6 to solve x² − x − 6 = 0.", svg: G(gh1, [[h1, -2.9, 3.9]], both(P => P.pt(-2, 0), P => P.pt(3, 0)), "Graph of y = x² − x − 6 crossing the x-axis at −2 and 3."), w: ["The curve crosses the x-axis at x = −2 and x = 3", "**x = −2 and x = 3**"] } },
    { h: "2. Estimating solutions" },
    { ex: { q: "Use the graph of y = x² − 4x + 1 to estimate the solutions of x² − 4x + 1 = 0 to 1 decimal place.", svg: G(gh2, [[h2, -0.9, 4.9]], both(P => P.pt(2 - Math.sqrt(3), 0), P => P.pt(2 + Math.sqrt(3), 0)), "Graph of y = x² − 4x + 1 crossing the x-axis at about 0.3 and 3.7."), w: ["Each small square across is 0.2", "**x ≈ 0.3 and x ≈ 3.7**"] } },
    { h: "3. Draw the graph, then solve" },
    { ex: { q: "Draw the graph of y = x² − 2x − 4 for x from −2 to 4. Use it to estimate the solutions of x² − 2x − 4 = 0.", table: { head: ["x", "−2", "−1", "0", "1", "2", "3", "4"], rows: [["y", ...yvals(h3, [-2, -1, 0, 1, 2, 3, 4])]] }, svg: G(gh3, [[h3, -2, 4]], both(dots(h3, [-2, -1, 0, 1, 2, 3, 4]), P => P.pt(1 - Math.sqrt(5), 0), P => P.pt(1 + Math.sqrt(5), 0)), "Graph of y = x² − 2x − 4 crossing the x-axis at about −1.2 and 3.2."), w: ["Read where the curve crosses the x-axis", "**x ≈ −1.2 and x ≈ 3.2**"] } },
    { h: "4. Solving = a number" },
    { p: "To solve x² − 4x + 1 = 6, draw the line **y = 6** and read the x-values where it meets the curve." },
    { ex: { q: "Use the graph of y = x² − 4x + 1 to solve x² − 4x + 1 = 6.", svg: G(gk6, [[h2, -1, 5]], both(hline(6, -1, 5), drop(-1, 6), drop(5, 6), P => P.text(1.6, 6.4, "y = 6", { size: 13, a: "start" })), "The line y = 6 meets y = x² − 4x + 1 at x = −1 and x = 5."), w: ["Draw y = 6", "It meets the curve at **x = −1 and x = 5**"] } },
    { h: "5. A curve and a straight line" },
    { ex: { q: "The graphs of y = x² − 3x − 2 and y = x − 2 are shown. Solve x² − 3x − 2 = x − 2.", svg: G(gh5, [[h5, -1.9, 4.9]], both(lineF(1, -2, -2, 5), P => P.pt(0, -2), P => P.pt(4, 2), P => P.text(4.3, 3.2, "y = x − 2", { size: 13, a: "start" })), "The curve y = x² − 3x − 2 and the line y = x − 2 meet at (0, −2) and (4, 2)."), w: ["The two graphs cross at (0, −2) and (4, 2)", "Use the x-values: **x = 0 and x = 4**"] } },
    { h: "6. Solving a related equation" },
    { p: "Rearrange the new equation so one side matches the curve you have. The other side is the line to draw." },
    { ex: { q: "The graph of y = x² − 2x − 3 is shown. Use it to solve x² − x − 6 = 0.", svg: G(gh6, [[h6, -2.5, 4.5]], both(lineF(-1, 3, -3, 5), P => P.pt(-2, 5), P => P.pt(3, 0), P => P.text(-2.9, 6.4, "y = 3 − x", { size: 13, a: "start" })), "The curve y = x² − 2x − 3 and the line y = 3 − x meet at (−2, 5) and (3, 0)."), w: ["x² − x − 6 = 0", "Subtract x and add 3 to both sides: x² − 2x − 3 = 3 − x", "Draw y = 3 − x. It meets the curve at **x = −2 and x = 3**"] } },
    { tip: "Always give the **x-values** as the solutions. Answers read from a graph are estimates, so give them to 1 decimal place." }
  ],
  sheet: {
    title: "Solving Quadratics Graphically",
    intro: "Draw the line you need, then read down to the x-axis.",
    toolkit: ["To solve f(x) = 0, read where the curve crosses the x-axis", "To solve f(x) = k, draw y = k      To solve f(x) = mx + c, draw y = mx + c"],
    sections: [
      { name: "Section A – Whole-number solutions", qs: [
        { q: "The graph shows y = x² − 2x − 8. Solve x² − 2x − 8 = 0.", svg: G(gk1, [[k1, -3, 5]], null, "Graph of y = x² − 2x − 8."), a: "x = −2 and x = 4" },
        { q: "The graph shows y = x² + 3x − 4. Solve x² + 3x − 4 = 0.", svg: G(gk2, [[k2, -4.9, 1.9]], null, "Graph of y = x² + 3x − 4."), a: "x = −4 and x = 1" }
      ] },
      { name: "Section B – Estimates", note: "Give your answers to 1 decimal place.", qs: [
        { q: "The graph shows y = x² − 6x + 6. Estimate the solutions of x² − 6x + 6 = 0.", svg: G(gk3, [[k3, 0, 6]], null, "Graph of y = x² − 6x + 6."), a: "x ≈ 1.3 and x ≈ 4.7" },
        { q: "The graph shows y = x² + 2x − 1. Estimate the solutions of x² + 2x − 1 = 0.", svg: G(gk4, [[k4, -4, 2]], null, "Graph of y = x² + 2x − 1."), a: "x ≈ −2.4 and x ≈ 0.4" }
      ] },
      { name: "Section C – Draw and solve", qs: [
        { q: "Draw the graph of y = x² − 3x − 1 for x from −2 to 5. Use it to estimate the solutions of x² − 3x − 1 = 0.", svg: G(gk5), a: "x ≈ −0.3 and x ≈ 3.3", w: ["y: " + yvals(k5, [-2, -1, 0, 1, 2, 3, 4, 5]).join(", ")], asvg: G(gk5, [[k5, -2, 5]], dots(k5, [-2, -1, 0, 1, 2, 3, 4, 5]), "Graph of y = x² − 3x − 1 crossing the x-axis at about −0.3 and 3.3.") }
      ] },
      { name: "Section D – Solving = a number", note: "Use the graph of y = x² − 2x − 8 from Section A.", cols: true, qs: [
        { q: "x² − 2x − 8 = −5", a: "x = −1 and x = 3" },
        { q: "x² − 2x − 8 = 7", a: "x = −3 and x = 5" },
        { q: "x² − 2x − 8 = −9", a: "x = 1 only" },
        { q: "x² − 2x − 8 = −10", a: "No solutions", w: ["The curve never goes below −9"] }
      ] },
      { name: "Section E – A curve and a line", note: "The graph shows y = x² − 4x + 1.", qs: [
        { q: "Draw the line y = x − 3. Use it to solve x² − 4x + 1 = x − 3.", svg: G(gk6, [[h2, -1, 5]], null, "Graph of y = x² − 4x + 1."), a: "x = 1 and x = 4", asvg: G(gk6, [[h2, -1, 5]], both(lineF(1, -3, -1, 5), P => P.pt(1, -2), P => P.pt(4, 1)), "The line y = x − 3 meets the curve at (1, −2) and (4, 1).") },
        { q: "Draw the line y = 1 − x. Use it to solve x² − 4x + 1 = 1 − x.", a: "x = 0 and x = 3", asvg: G(gk6, [[h2, -1, 5]], both(lineF(-1, 1, -1, 5), P => P.pt(0, 1), P => P.pt(3, -2)), "The line y = 1 − x meets the curve at (0, 1) and (3, −2).") }
      ] },
      { name: "Section F – A related equation", note: "Use the graph of y = x² − 2x − 8 from Section A.", qs: [
        { q: "What line should you draw to solve x² − 3x − 4 = 0?", a: "y = x − 4", w: ["x² − 3x − 4 = 0", "Add x and take away 4 from both sides: x² − 2x − 8 = x − 4"] },
        { q: "Draw the line and solve x² − 3x − 4 = 0.", a: "x = −1 and x = 4", asvg: G(gk1, [[k1, -3, 5]], both(lineF(1, -4, -3, 5), P => P.pt(-1, -5), P => P.pt(4, 0)), "The line y = x − 4 meets the curve at (−1, −5) and (4, 0).") }
      ] },
      { name: "Section G – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve x² − 2x − 8 = 7 using the graph in Section A.", lines: ["It crosses the x-axis at −2 and 4, so x = −2 and x = 4."], a: "x = −3 and x = 5", w: ["Read where the curve meets y = 7, not the x-axis"] },
        { q: "Solve x² − 4x + 1 = x − 3 using the graphs in Section E.", lines: ["They meet at (1, −2) and (4, 1), so x = −2 and x = 1."], a: "x = 1 and x = 4", w: ["The solutions are the x-coordinates"] }
      ] }
    ],
    ext: { qs: [
      { q: "The graph shows y = x² − 2x − 8. By drawing a suitable straight line, estimate the solutions of x² − 8 = 0 to 1 decimal place.", svg: G(gk1, [[k1, -3, 5]], null, "Graph of y = x² − 2x − 8."), a: "x ≈ −2.8 and x ≈ 2.8", w: ["x² − 8 = 0 becomes x² − 2x − 8 = −2x", "Draw y = −2x"], asvg: G(gk1, [[k1, -3, 5]], both(lineF(-2, 0, -3, 4), P => P.pt(-Math.sqrt(8), 2 * Math.sqrt(8)), P => P.pt(Math.sqrt(8), -2 * Math.sqrt(8))), "The line y = −2x meets the curve at about x = −2.8 and x = 2.8.") },
      { q: "The graph shows y = x² − 6x + 6. (a) For which value of k does x² − 6x + 6 = k have exactly one solution? (b) For which values of k does it have no solutions?", svg: G(gk3, [[k3, 0, 6]], null, "Graph of y = x² − 6x + 6 with lowest point (3, −3)."), a: "(a) k = −3  (b) k < −3", w: ["The turning point is (3, −3)", "y = −3 just touches the curve", "Any line below it misses the curve"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9QG = { G, sk, dots, both, hline, lineF, yvals, blank };
// ---------- Your turn ----------
const YV = (v, xs, ys) => xs.map((x, i) => [`${v} when ${v === "h" ? "t" : "x"} = ${x}`, ys[i]]);
const SO = (a, o = {}) => ({ kind: "sols", ans: a, keys: ["or"], label: "Solutions (like x = 2 or x = −3)", ...o });
const PT = (a, label = "Coordinates (like (2, 3))") => ({ kind: "pts", ans: a, label });
const PTS = a => PT(a, "All the points (like (2, 0), (0, 5))");
NOTES.U989.t = [
  ["Complete the table of values for y = x² + 3, ready to draw the graph.", YV("y", ["−3", "−2", "−1", "0", "1", "2", "3"], [12, 7, 4, 3, 4, 7, 12]), "Square x first, then add 3. (−3)² = 9.", ["x = −3: (−3)² + 3 = 9 + 3 = 12", "12, 7, 4, 3, 4, 7, 12"]],
  ["Complete the table of values for y = x² − 5.", YV("y", ["−3", "−2", "−1", "0", "1", "2", "3"], [4, -1, -4, -5, -4, -1, 4]), "Square x first, then subtract 5.", ["x = −2: (−2)² − 5 = 4 − 5 = −1", "4, −1, −4, −5, −4, −1, 4"]],
  ["Complete the table of values for y = x² + 2x − 3.", YV("y", ["−4", "−3", "−2", "−1", "0", "1", "2"], [5, 0, -3, -4, -3, 0, 5]), "Work out x², then 2x, then − 3, and add them.", ["x = −4: 16 − 8 − 3 = 5", "5, 0, −3, −4, −3, 0, 5"]],
  ["Complete the table of values for y = x² − 6x + 5.", YV("y", ["0", "1", "2", "3", "4", "5", "6"], [5, 0, -3, -4, -3, 0, 5]), "−6x for x = 2 is −12.", ["x = 2: 4 − 12 + 5 = −3", "5, 0, −3, −4, −3, 0, 5"]],
  ["Complete the table of values for y = 2x² − 4x + 1.", YV("y", ["−1", "0", "1", "2", "3"], [7, 1, -1, 1, 7]), "Square x first, then multiply by 2.", ["x = −1: 2 × 1 + 4 + 1 = 7", "x = 3: 2 × 9 − 12 + 1 = 7", "7, 1, −1, 1, 7"]],
  ["Complete the table of values for y = 8 − x².", YV("y", ["−3", "−2", "−1", "0", "1", "2", "3"], [-1, 4, 7, 8, 7, 4, -1]), "(−3)² = 9, so 8 − 9 = −1.", ["x = −3: 8 − (−3)² = 8 − 9 = −1", "−1, 4, 7, 8, 7, 4, −1", "−x² makes a ∩ shape"]],
  ["The height of a ball is h = 4 + 3t − t² metres after t seconds. Complete the table, then say when the ball is highest.", [...YV("h", ["0", "1", "2", "3", "4"], [4, 6, 6, 4, 0]), ["Highest at t =", 1.5, { unit: "seconds" }]], "h is the same at t = 1 and t = 2, so the top is halfway between.", ["t = 1: 4 + 3 − 1 = 6", "4, 6, 6, 4, 0", "The top is halfway between t = 1 and t = 2: t = 1.5"]]
];
NOTES.U989.g = [["A quadratic with +x² makes a [?U] shape. With −x² it makes an [?upside-down|upside down] U shape.", "Join the plotted points with one smooth [?curve], not a ruler.", "Put negative x-values in [?brackets] before you square them."], ["U", "upside-down", "curve", "ruler", "brackets"]];

const recog3 = panels([x => 0.15 * x * x * x - 0.8 * x, x => 0.5 * x * x - 1.5, x => 0.8 * x + 0.5, x => 2 - 0.6 * (x - 0.5) * (x - 0.5), x => 1.2 / x, x => 0.5 * (x + 1) * (x + 1) - 2.2],
  "Six graphs. A: S-shaped cubic curve. B: U-shaped curve. C: straight line. D: upside-down U curve. E: two separate curves in opposite corners. F: U-shaped curve shifted to the left.");
const yq = x => x * x - 6 * x + 8, gyq = { x0: -1, x1: 7, y0: -2, y1: 9, ux: 46, uy: 22 };
const yqG = G(gyq, [[yq, 0, 6]], null, "Graph of y = x² − 6x + 8. It crosses the y-axis at 8, the x-axis at 2 and 4, and its lowest point is (3, −1).");
const tpT = sk(x => -x * x + 4 * x + 1, { xa: -0.6, xb: 4.6, ox: 60, sx: 42, W: 300, H: 260 }, [[0, 1, "(0, 1)", -8, 16], [4, 1, "(4, 1)", 8, 16]], "Sketch of y = −x² + 4x + 1, an upside-down U through (0, 1) and (4, 1).");
const ball = x => 3 + 2 * x - x * x, gball = { x0: 0, x1: 3.5, y0: 0, y1: 5, ux: 100, uy: 40, gx: 0.5, gy: 0.5, zero: true, xl: "Time (s)", yl: "Height (m)" };
NOTES.U667.t = [
  ["Which of these graphs show quadratic functions?", { set: "B, D, F" }, "Look for U shapes and upside-down U shapes.", ["B and F are U shapes, D is a ∩ shape", "B, D and F"], { svg: recog3, label: "Letters (like A, B)" }],
  ["The graph of y = x² − 6x + 8 is shown. Write down the y-intercept and the x-intercepts.", [["y-intercept", PT([[0, 8]])], ["x-intercepts", SO([2, 4])]], "Where does the curve cross each axis?", ["It crosses the y-axis at (0, 8)", "It crosses the x-axis at x = 2 and x = 4"], { svg: yqG }],
  ["For the same graph of y = x² − 6x + 8, write down the turning point and the line of symmetry.", [["Turning point", PT([[3, -1]])], ["Line of symmetry", { kind: "eqn", ans: "x = 3", keys: [], label: "Equation (like x = 1)" }]], "The lowest point is halfway between the roots 2 and 4.", ["The lowest point is (3, −1)", "The vertical line through it: x = 3"], { svg: yqG }],
  ["The sketch shows y = −x² + 4x + 1. Work out the coordinates of the turning point.", PT([[2, 5]]), "(0, 1) and (4, 1) have the same y-value, so the line of symmetry is halfway.", ["Line of symmetry: x = (0 + 4) ÷ 2 = 2", "y = −(2)² + 4 × 2 + 1 = −4 + 8 + 1 = 5", "Turning point (2, 5)"], { svg: tpT }],
  ["The graph models the height of a ball. Answer each part.", [["Height it was thrown from", 3, { unit: "m" }], ["Time of maximum height", 1, { unit: "seconds" }], ["Time in the air", 3, { unit: "seconds" }]], "Thrown: where t = 0. Highest: the turning point. Lands: where h = 0.", ["Thrown from the h-intercept: 3 m", "The turning point is at 1 second", "It lands where h = 0: 3 seconds"], { svg: G(gball, [[ball, 0, 3]], null, "Height of a ball: starts at (0, 3), highest at (1, 4), lands at (3, 0).") }]
];
NOTES.U667.g = [["The highest or lowest point of a quadratic graph is called the [?turning] point.", "The line of symmetry is a [?vertical] line through the turning point, so its equation is x = ….", "The points where the curve crosses the x-axis are called the [?roots]."], ["turning", "vertical", "roots", "horizontal"]];

NOTES.U310.t = [
  ["Sketch y = x² − 9. Write down the coordinates of every point where it crosses the axes.", PTS([[-3, 0], [3, 0], [0, -9]]), "Put x = 0. Then put y = 0 and solve x² = 9.", ["x = 0: y = −9", "y = 0: x² = 9, so x = 3 or x = −3", "(−3, 0), (3, 0) and (0, −9)"]],
  ["Sketch y = x² + 4.", [["y-intercept", PT([[0, 4]])], ["Does it cross the x-axis?", { pick: ["Yes", "No"], i: 1 }]], "Can x² ever equal −4?", ["x = 0: y = 4", "x² = −4 has no solutions", "It never meets the x-axis"]],
  ["Sketch y = −x² + 36.", [["Shape", { pick: ["U shape", "∩ shape"], i: 1 }], ["Points on the axes", PTS([[-6, 0], [6, 0], [0, 36]])]], "−x² gives which shape? Then put x = 0 and y = 0.", ["−x², so a ∩ shape", "x = 0: y = 36", "y = 0: x² = 36, so x = ±6"]],
  ["Sketch y = x² + 5x. Write down the coordinates of every point where it crosses the axes.", PTS([[0, 0], [-5, 0]]), "Factorise: y = x(x + 5).", ["y = x(x + 5)", "y = 0 when x = 0 or x = −5", "(0, 0) and (−5, 0)"]],
  ["Sketch y = x² + 2x − 8. Write down the coordinates of every point where it crosses the axes.", PTS([[-4, 0], [2, 0], [0, -8]]), "Factorise into two brackets, then set each one to 0.", ["x = 0: y = −8", "(x + 4)(x − 2) = 0", "x = −4 or x = 2", "(−4, 0), (2, 0) and (0, −8)"]]
];
NOTES.U310.g = [["To find the y-intercept, put [?x] = 0.", "To find the x-intercepts, put [?y] = 0 and solve, often by [?factorising|factorizing|factorise].", "If x² = a negative number, the curve [?never] meets the x-axis."], ["x", "y", "factorising", "never"]];

const p1 = x => x * x + x - 6, gp1t = { x0: -4, x1: 3, y0: -7, y1: 7, ux: 64, uy: 20 };
const p2 = x => x * x - 6 * x + 4, gp2t = { x0: 0, x1: 7, y0: -6, y1: 8, ux: 60, uy: 22, gx: 0.2, gy: 0.5 };
const p3 = x => x * x - 2 * x - 2, gp3t = { x0: -2, x1: 4, y0: -4, y1: 7, ux: 70, uy: 24, gx: 0.2, gy: 0.5 };
const p4 = x => x * x - 2 * x - 3, gp4t = { x0: -3, x1: 5, y0: -5, y1: 9, ux: 56, uy: 20 };
const p5 = x => x * x - 4 * x + 1, gp5t = { x0: -1, x1: 6, y0: -4, y1: 7, ux: 62, uy: 22 };
const gp6t = { x0: -3, x1: 5, y0: -5, y1: 8, ux: 56, uy: 22 };
NOTES.U601.t = [
  ["Use the graph of y = x² + x − 6 to solve x² + x − 6 = 0.", SO([-3, 2]), "Where does the curve cross the x-axis?", ["The curve crosses the x-axis at x = −3 and x = 2", "x = −3 or x = 2"], { svg: G(gp1t, [[p1, -3.9, 2.9]], null, "Graph of y = x² + x − 6 crossing the x-axis at −3 and 2.") }],
  ["Use the graph of y = x² − 6x + 4 to estimate the solutions of x² − 6x + 4 = 0 to 1 decimal place.", SO([0.8, 5.2], { tol: 0.11 }), "Each small square across is 0.2.", ["The curve crosses the x-axis at about 0.8 and 5.2", "x ≈ 0.8 or x ≈ 5.2"], { svg: G(gp2t, [[p2, 0, 6.4]], null, "Graph of y = x² − 6x + 4 crossing the x-axis at about 0.8 and 5.2.") }],
  ["The table for y = x² − 2x − 2 gives y = 6, 1, −2, −3, −2, 1, 6 for x = −2 to 4. Here is its graph. Estimate the solutions of x² − 2x − 2 = 0.", SO([-0.7, 2.7], { tol: 0.11 }), "Read where the curve crosses the x-axis. Each small square across is 0.2.", ["Read where the curve crosses the x-axis", "x ≈ −0.7 or x ≈ 2.7"], { svg: G(gp3t, [[p3, -1.9, 3.9]], dots(p3, [-1, 0, 1, 2, 3]), "Graph of y = x² − 2x − 2 crossing the x-axis at about −0.7 and 2.7.") }],
  ["Use the graph of y = x² − 2x − 3 to solve x² − 2x − 3 = 5.", SO([-2, 4]), "Draw the line y = 5 and see where it meets the curve.", ["Draw y = 5", "It meets the curve at x = −2 and x = 4"], { svg: G(gp4t, [[p4, -2.5, 4.5]], null, "Graph of y = x² − 2x − 3.") }],
  ["The graphs of y = x² − 4x + 1 and y = x − 3 are shown. Solve x² − 4x + 1 = x − 3.", SO([1, 4]), "Find where the curve and the line cross. Use the x-values.", ["The two graphs cross at (1, −2) and (4, 1)", "x = 1 or x = 4"], { svg: G(gp5t, [[p5, -0.9, 4.9]], both(lineF(1, -3, -1, 6), P => P.text(5.1, 2.4, "y = x − 3", { size: 13, a: "start" })), "The curve y = x² − 4x + 1 and the line y = x − 3 meet at (1, −2) and (4, 1).") }],
  ["The graph of y = x² − 2x − 3 is shown. You want to solve x² − 3x − 4 = 0. Which line should you draw, and what are the solutions?", [["Line to draw", { kind: "eqn", ans: "y = x + 1", keys: [], label: "Equation (like y = 2x + 1)" }], ["Solutions", SO([-1, 4])]], "Rearrange x² − 3x − 4 = 0 so the left side is x² − 2x − 3.", ["Add x and add 1 to both sides: x² − 2x − 3 = x + 1", "Draw y = x + 1", "It meets the curve at x = −1 and x = 4"], { svg: G(gp6t, [[p4, -2.4, 4.4]], null, "Graph of y = x² − 2x − 3.") }]
];
NOTES.U601.g = [["The solutions of x² − 4x + 1 = 0 are where the curve crosses the [?x-axis|x axis].", "To solve x² − 4x + 1 = 6, draw the line y = [?6] and read off the [?x]-values where it meets the curve.", "Answers read from a graph are [?estimates|estimate]."], ["x-axis", "6", "x", "estimates", "y-axis"]];
})();
