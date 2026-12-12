// Year 9 Spring: Linear graphs. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { plot } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"'); // full-size grid on worksheets
// Grid from x −3..5, y −6..8 with optional lines [m, c, label] (m = null means vertical line x = c).
const G = (lines = [], o = {}) => plot({ xmin: o.x0 ?? -3, xmax: o.x1 ?? 5, ymin: o.y0 ?? -6, ymax: o.y1 ?? 8, u: o.u || 22 }, P => {
  let s = "";
  lines.forEach(([m, c, lab, lx]) => {
    if (m === null) { s += P.seg(c, o.y0 ?? -6, c, o.y1 ?? 8); if (lab) s += P.text(c + 0.2, (o.y1 ?? 8) - 0.6, lab, { size: 13, b: true, a: "start" }); return; }
    const x0 = o.x0 ?? -3, x1 = o.x1 ?? 5, y0 = o.y0 ?? -6, y1 = o.y1 ?? 8;
    let a = x0, b = x1;
    if (m) { const xa = (y0 - c) / m, xb = (y1 - c) / m; a = Math.max(x0, Math.min(xa, xb)); b = Math.min(x1, Math.max(xa, xb)); }
    s += P.seg(a, m * a + c, b, m * b + c);
    if (lab) { const x = lx ?? b - 0.3; s += P.text(x + (m > 0 ? 0.35 : 0.25), m * x + c + (m > 0 ? -0.9 : 0.6), lab, { size: 13, b: true, a: "start" }); }
  });
  return s + (o.extra ? o.extra(P) : "");
}, o.label || (lines.length ? "Coordinate grid showing " + lines.map(l => l[2] || (l[0] === null ? `x = ${l[1]}` : `a line`)).join(", ") + "." : "Blank coordinate grid from x = −3 to 5 and y = −6 to 8."));

const gradTri = plot({ xmin: -1, xmax: 5, ymin: -2, ymax: 10, u: 22 }, P =>
  P.seg(-1, -1, 4.5, 10) + P.seg(1, 3, 3, 3, { dash: "5 4", w: 1.8 }) + P.seg(3, 3, 3, 7, { dash: "5 4", w: 1.8 }) +
  P.text(2, 2.3, "across 2", { size: 13, b: true }) + P.text(3.2, 5, "up 4", { size: 13, b: true, a: "start" }) + P.pt(0, 1, "(0, 1)", { dx: -8, a: "end" }),
  "The line y = 2x + 1 with a right-angled triangle under it: across 2 and up 4, so the gradient is 2. The line crosses the y-axis at (0, 1).");

const pts = (f, xs) => P => xs.map(x => P.pt(x, f(x))).join("");
// Line y = mx + c with a dashed gradient triangle from x = a, dx across.
const eqG = (m, c, o = {}) => G([[m, c]], { ...o, extra: P => { let s = "";
  if (o.tri) { const [a, dx] = o.tri, y1 = m * a + c, y2 = m * (a + dx) + c;
    s += P.seg(a, y1, a + dx, y1, { dash: "5 4", w: 1.8 }) + P.seg(a + dx, y1, a + dx, y2, { dash: "5 4", w: 1.8 });
    s += P.text(a + dx / 2, y1 + (m > 0 ? -0.75 : 0.45), `across ${dx}`, { size: 13, b: true }) + P.text(a + dx + 0.2, (y1 + y2) / 2, `${m > 0 ? "up" : "down"} ${Math.abs(y2 - y1)}`, { size: 13, b: true, a: "start" }); }
  if (o.int !== false) s += P.pt(0, c);
  return s; }, label: o.label || `A straight line crossing the y-axis at (0, ${c}).` });
const wide = { x0: -8, x1: 8, y0: -2, y1: 6, u: 20 };
// Different scales: y = mx + c for x 0..xmax.
const scaled = (m, c, o) => plot({ xmin: 0, xmax: o.xmax, ymin: 0, ymax: o.ymax, ux: o.ux, uy: o.uy, xstep: 1, ystep: o.ystep, gx: 1, gy: o.ystep }, P => {
  const xEnd = m < 0 ? Math.min(o.xmax, -c / m) : Math.min(o.xmax, (o.ymax - c) / m);
  return P.seg(0, c, xEnd, m * xEnd + c) + (o.marks || []).map(x => P.pt(x, m * x + c)).join(""); }, o.label);

NOTES.U741 = {
  notes: [
    { h: "Using a table of values" },
    { p: "To draw a straight line, choose some x values, work out y for each one, then plot the points and join them with a ruler." },
    { ex: { q: "Complete a table of values for y = 2x + 3, then draw the graph.", table: { head: ["x", "−2", "−1", "0", "1", "2"], rows: [["y", "−1", "1", "3", "5", "7"]] }, w: ["x = −2: 2 × −2 + 3 = −1", "Plot (−2, −1), (−1, 1), (0, 3), (1, 5), (2, 7) and join them"], svg: G([[2, 3, "y = 2x + 3", 2.2]], { extra: pts(x => 2 * x + 3, [-2, -1, 0, 1, 2]) }) } },
    { ex: { q: "Draw the graph of y = −2x − 1.", table: { head: ["x", "−2", "−1", "0", "1", "2"], rows: [["y", "3", "1", "−1", "−3", "−5"]] }, w: ["x = −2: −2 × −2 − 1 = 4 − 1 = 3", "x = 2: −2 × 2 − 1 = −4 − 1 = −5"], svg: G([[-2, -1, "y = −2x − 1", 2.3]], { extra: pts(x => -2 * x - 1, [-2, -1, 0, 1, 2]) }) } },
    { tip: "Be careful with negatives: when x = −2, −2x = +4." },
    { h: "Fractions of x" },
    { p: "For y = {1/4}x + 2, choose x values that are **multiples of 4** so that y is a whole number." },
    { ex: { q: "Draw the graph of y = {1/4}x + 2.", table: { head: ["x", "−8", "−4", "0", "4", "8"], rows: [["y", "0", "1", "2", "3", "4"]] }, w: ["x = −8: {1/4} × −8 + 2 = −2 + 2 = 0"], svg: G([[0.25, 2, "y = {1/4}x + 2"]], { ...wide, extra: pts(x => x / 4 + 2, [-8, -4, 0, 4, 8]) }).replace(/\{1\/4\}/g, "¼") } },
    { h: "Equations like x + y = 4 and 2x − y = 3" },
    { p: "Choose x, then work out the y that makes the equation true. You can also rearrange to make y the subject first." },
    { ex: { q: "Draw the graph of x + y = 4.", table: { head: ["x", "−1", "0", "1", "2", "3"], rows: [["y", "5", "4", "3", "2", "1"]] }, w: ["The two numbers must add to 4", "When x = −1, y = 5"], svg: G([[-1, 4, "x + y = 4", 1.2]], { extra: pts(x => 4 - x, [-1, 0, 1, 2, 3]) }) } },
    { ex: { q: "Draw the graph of 2x − y = 3.", table: { head: ["x", "−1", "0", "1", "2", "3"], rows: [["y", "−5", "−3", "−1", "1", "3"]] }, w: ["Rearrange: y = 2x − 3", "x = −1: y = −2 − 3 = −5"], svg: G([[2, -3, "2x − y = 3", 3.4]], { extra: pts(x => 2 * x - 3, [-1, 0, 1, 2, 3]) }) } },
    { h: "Choosing suitable x values" },
    { ex: { q: "Draw the graph of 2y − 3x = 4.", table: { head: ["x", "−2", "0", "2"], rows: [["y", "−1", "2", "5"]] }, w: ["Rearrange: 2y = 3x + 4, so y = {3x + 4/2}", "Odd x values give halves, so choose **even** x values", "x = −2: y = {−6 + 4/2} = −1"], svg: G([[1.5, 2, "2y − 3x = 4", 2.6]], { extra: pts(x => 1.5 * x + 2, [-2, 0, 2]) }) } },
    { h: "Using where the line crosses the axes" },
    { p: "For ax + by = c, put **x = 0** to find where it crosses the y-axis, and **y = 0** to find where it crosses the x-axis. Join the two points." },
    { ex: { q: "Draw the graph of 3x + 2y = 12.", w: ["x = 0: 2y = 12, so y = 6. Point (0, 6)", "y = 0: 3x = 12, so x = 4. Point (4, 0)", "Join the points and extend the line"], svg: G([[-1.5, 6, "3x + 2y = 12", 2]], { extra: P => P.pt(0, 6, "(0, 6)") + P.pt(4, 0, "(4, 0)", { dy: 18 }) }) } }
  ],
  sheet: {
    title: "Plotting Straight-line Graphs",
    intro: "Use a ruler. Plot at least three points for each line.",
    toolkit: ["Choose x → work out y → plot → join", "ax + by = c: put x = 0, then y = 0"],
    sections: [
      { name: "Section A – Tables of values", note: "Complete each row.", table: { head: ["Equation", "x = −2", "x = −1", "x = 0", "x = 1", "x = 2"], rows: [
        { cells: ["y = 3x + 1", null, null, null, null, null], ans: [null, "−5", "−2", "1", "4", "7"] },
        { cells: ["y = −2x − 3", null, null, null, null, null], ans: [null, "1", "−1", "−3", "−5", "−7"] },
        { cells: ["y = {1/2}x + 2", null, null, null, null, null], ans: [null, "1", "1.5", "2", "2.5", "3"] },
        { cells: ["x + y = 3", null, null, null, null, null], ans: [null, "5", "4", "3", "2", "1"] },
        { cells: ["3x − y = 2", null, null, null, null, null], ans: [null, "−8", "−5", "−2", "1", "4"] }
      ] } },
      { name: "Section B – Draw the lines", qs: [
        { q: "Draw y = 2x − 1 for x from −2 to 4.", svg: big(G()), a: "See the graph", asvg: big(G([[2, -1, "y = 2x − 1"]])) },
        { q: "Draw y = −x − 2 for x from −3 to 4.", svg: big(G()), a: "See the graph", asvg: big(G([[-1, -2, "y = −x − 2", 2]])) },
        { q: "Draw y = {1/3}x + 1. Use x values that are multiples of 3.", svg: big(G([], { x0: -6, x1: 6, y0: -2, y1: 4, u: 26 })), a: "See the graph", w: ["x: −6, −3, 0, 3, 6", "y: −1, 0, 1, 2, 3"], asvg: big(G([[1 / 3, 1, "y = ⅓x + 1", 2.5]], { x0: -6, x1: 6, y0: -2, y1: 4, u: 26 })) },
        { q: "Draw x + y = 5 and 2x − y = 4 on the same grid. Where do they cross?", svg: big(G()), a: "(3, 2)", w: ["x + y = 5 is y = 5 − x", "2x − y = 4 is y = 2x − 4"], asvg: big(G([[-1, 5, "x + y = 5", 0.8], [2, -4, "2x − y = 4", 4.4]])) }
      ] },
      { name: "Section C – Choose your own x values", qs: [
        { q: "Draw the graph of 2y − 5x = 2. Choose x values that give whole-number y values.", svg: big(G()), a: "See the graph", w: ["y = {5x + 2/2}", "Even x values: x = −2, 0, 2", "y = −4, 1, 6"], asvg: big(G([[2.5, 1, "2y − 5x = 2", 2.2]], { extra: pts(x => 2.5 * x + 1, [-2, 0, 2]) })) }
      ] },
      { name: "Section D – Use where the line crosses the axes", note: "Find where each line crosses the axes.", cols: 2, qs: [
        { q: "x + y = 6", a: "(0, 6) and (6, 0)", w: ["x = 0: y = 6", "y = 0: x = 6"] },
        { q: "2x + 3y = 12", a: "(0, 4) and (6, 0)", w: ["x = 0: 3y = 12, y = 4", "y = 0: 2x = 12, x = 6"] },
        { q: "4x + 5y = 20", a: "(0, 4) and (5, 0)", w: ["x = 0: 5y = 20, y = 4", "y = 0: 4x = 20, x = 5"] },
        { q: "3x + 2y = −12", a: "(0, −6) and (−4, 0)", w: ["x = 0: 2y = −12, y = −6", "y = 0: 3x = −12, x = −4"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find y when x = −1 for y = 2x − 3.", lines: ["2 × −1 = 2, and 2 − 3 = −1"], a: "y = −5", w: ["2 × −1 = −2, not 2", "−2 − 3 = −5"] },
        { q: "Find where 2x + 5y = 10 crosses the y-axis.", lines: ["y = 0, so 2x = 10", "(5, 0)"], a: "(0, 2)", w: ["(5, 0) is on the x-axis", "On the y-axis x = 0, so 5y = 10, y = 2"] }
      ] }
    ],
    ext: { qs: [
      { q: "Draw y = 2x + 1 and y = 7 − x on the same grid. Write down the point where they cross.", svg: big(G()), a: "(2, 5)", asvg: big(G([[2, 1, "y = 2x + 1", 3], [-1, 7, "y = 7 − x", 4.2]])) },
      { q: "Draw 3x + 4y = 24. Find the area of the triangle it makes with the x-axis and y-axis.", svg: big(G([], { x0: -1, x1: 9, y0: -1, y1: 7, u: 26 })), a: "24 square units", w: ["Crosses at (0, 6) and (8, 0)", "Area = {1/2} × 8 × 6"], asvg: big(G([[-0.75, 6]], { x0: -1, x1: 9, y0: -1, y1: 7, u: 26, extra: P => P.poly([[0, 0], [8, 0], [0, 6]]) })) },
      { q: "Draw x + y = 6, x = 1 and y = 1. Find the area of the triangle they enclose.", svg: big(G([], { x0: -1, x1: 7, y0: -1, y1: 7, u: 26 })), a: "8 square units", w: ["Corners: (1, 1), (5, 1) and (1, 5)", "Area = {1/2} × 4 × 4"], asvg: big(G([[-1, 6, "x + y = 6", 3.5], [null, 1, "x = 1"], [0, 1, "y = 1", 6]], { x0: -1, x1: 7, y0: -1, y1: 7, u: 26, extra: P => P.poly([[1, 1], [5, 1], [1, 5]]) })) }
    ] }
  }
};

NOTES.U315 = {
  notes: [
    { h: "y = mx + c" },
    { p: "A straight line can be written as **y = mx + c**. **m** is the gradient (how steep it is) and **c** is the y-intercept, where the line crosses the y-axis." },
    { key: ["Gradient = {change in y/change in x}"] },
    { h: "Lines like y = x + c" },
    { ex: { q: "Work out the equation of the line.", svg: eqG(1, 2, { x0: -3, x1: 4, y0: -2, y1: 6, label: "The line y = x + 2 on a grid." }), w: ["It goes up 1 for every 1 across, so m = 1", "It crosses the y-axis at 2, so c = 2", "**y = x + 2**"] } },
    { h: "Lines like y = mx" },
    { ex: { q: "Work out the equation of the line.", svg: eqG(3, 0, { x0: -2, x1: 3, y0: -6, y1: 8, tri: [1, 1], label: "The line y = 3x through the origin, with a triangle across 1 and up 3." }), w: ["Across 1, up 3: m = {3/1} = 3", "It goes through (0, 0), so c = 0", "**y = 3x**"] } },
    { h: "Lines like y = mx + c" },
    { ex: { q: "Work out the equation of the line.", svg: eqG(2, 3, { x0: -3, x1: 3, y0: -3, y1: 9, tri: [0, 2], label: "The line y = 2x + 3 with a triangle across 2 and up 4." }), w: ["Across 2, up 4: m = {4/2} = 2", "c = 3", "**y = 2x + 3**"] } },
    { ex: { q: "Work out the equation of the line.", svg: eqG(3, -4, { x0: -1, x1: 4, y0: -6, y1: 8, tri: [1, 2], label: "The line y = 3x − 4 with a triangle across 2 and up 6." }), w: ["Across 2, up 6: m = 3", "It crosses the y-axis below 0, at −4", "**y = 3x − 4**"] } },
    { ex: { q: "Work out the equation of the line.", svg: eqG(-2, 3, { x0: -2, x1: 4, y0: -5, y1: 7, tri: [0, 2], label: "The line y = −2x + 3 with a triangle across 2 and down 4." }), w: ["Across 2, **down** 4: m = {−4/2} = −2", "c = 3", "**y = −2x + 3**"] } },
    { ex: { q: "Work out the equation of the line.", svg: eqG(0.5, -1, { x0: -4, x1: 6, y0: -4, y1: 4, tri: [-2, 4], label: "The line y = half x − 1 with a triangle across 4 and up 2." }), w: ["Across 4, up 2: m = {2/4} = {1/2}", "c = −1", "**y = {1/2}x − 1**"] } },
    { h: "Different scales on the axes" },
    { p: "Read the scales carefully. Use the numbers on the axes, not the number of squares." },
    { ex: { q: "Work out the equation of the line.", svg: scaled(-20, 80, { xmax: 4, ymax: 80, ux: 50, uy: 2.4, ystep: 10, marks: [0, 2], label: "A line from (0, 80) to (4, 0). The y-axis goes up in 10s." }), w: ["It crosses the y-axis at 80, so c = 80", "From (0, 80) to (2, 40): across 2, down 40", "m = {−40/2} = −20", "**y = −20x + 80**"] } },
    { tip: "Subtract in the same order: (y₂ − y₁) on top and (x₂ − x₁) underneath." }
  ],
  sheet: {
    title: "Finding the Equation of a Line",
    intro: "Write each equation in the form y = mx + c.",
    toolkit: ["m = change in y ÷ change in x", "c = where the line crosses the y-axis"],
    sections: [
      { name: "Section A – Lines like y = x + c and y = mx", cols: 2, qs: [
        { q: "", svg: eqG(1, 1, { x0: -3, x1: 4, y0: -3, y1: 5, label: "A straight line on a grid." }), a: "y = x + 1", w: ["m = 1, c = 1"] },
        { q: "", svg: eqG(1, -2, { x0: -2, x1: 5, y0: -4, y1: 4, label: "A straight line on a grid." }), a: "y = x − 2", w: ["m = 1, c = −2"] },
        { q: "", svg: eqG(2, 0, { x0: -3, x1: 3, y0: -5, y1: 5, label: "A straight line through the origin." }), a: "y = 2x", w: ["Across 1, up 2", "c = 0"] },
        { q: "", svg: eqG(-3, 0, { x0: -2, x1: 2, y0: -6, y1: 6, label: "A straight line through the origin." }), a: "y = −3x", w: ["Across 1, down 3", "c = 0"] }
      ] },
      { name: "Section B – Lines like y = mx + c", cols: 2, qs: [
        { q: "", svg: eqG(2, 1, { x0: -3, x1: 3, y0: -4, y1: 7, label: "A straight line on a grid." }), a: "y = 2x + 1", w: ["Across 1, up 2", "c = 1"] },
        { q: "", svg: eqG(3, -2, { x0: -1, x1: 3, y0: -5, y1: 7, label: "A straight line on a grid." }), a: "y = 3x − 2", w: ["Across 1, up 3", "c = −2"] },
        { q: "", svg: eqG(-2, 4, { x0: -1, x1: 4, y0: -4, y1: 6, label: "A straight line on a grid." }), a: "y = −2x + 4", w: ["Across 1, down 2", "c = 4"] },
        { q: "", svg: eqG(0.5, -2, { x0: -4, x1: 6, y0: -4, y1: 2, label: "A straight line on a grid." }), a: "y = {1/2}x − 2", w: ["Across 2, up 1", "c = −2"] }
      ] },
      { name: "Section C – Different scales", qs: [
        { q: "Work out the equation of the line.", svg: big(scaled(10, 20, { xmax: 5, ymax: 80, ux: 50, uy: 2.4, ystep: 10, label: "A straight line from (0, 20) to (5, 70). The y-axis goes up in 10s." })), a: "y = 10x + 20", w: ["c = 20", "From (0, 20) to (5, 70): across 5, up 50", "m = {50/5} = 10"] },
        { q: "Work out the equation of the line.", svg: big(scaled(-25, 100, { xmax: 4, ymax: 100, ux: 50, uy: 2, ystep: 20, label: "A straight line from (0, 100) to (4, 0). The y-axis goes up in 20s." })), a: "y = −25x + 100", w: ["c = 100", "From (0, 100) to (4, 0): across 4, down 100", "m = {−100/4} = −25"] }
      ] },
      { name: "Section D – Complete the table", note: "The line passes through points A and B.", table: { head: ["Point A", "Point B", "Gradient", "Equation"], rows: [
        { cells: ["(0, −4)", "(3, 5)", null, null], ans: [null, null, "3", "y = 3x − 4"] },
        { cells: ["(0, 9)", "(4, 1)", null, null], ans: [null, null, "−2", "y = −2x + 9"] },
        { cells: ["(0, 2)", "(6, 5)", null, null], ans: [null, null, "{1/2}", "y = {1/2}x + 2"] },
        { cells: ["(1, 2)", "(3, 8)", null, null], ans: [null, null, "3", "y = 3x − 1"] }
      ] } },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the gradient of the line through (1, 2) and (3, 8).", lines: ["{3 − 1/8 − 2} = {2/6} = {1/3}"], a: "3", w: ["The change in y goes on top", "{8 − 2/3 − 1} = {6/2} = 3"] },
        { q: "A line has gradient 2 and crosses the y-axis at (0, 5). Write its equation.", lines: ["y = 5x + 2"], a: "y = 2x + 5", w: ["The gradient multiplies x, and the y-intercept is added on"] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out the equation of the line.", svg: big(eqG(-2 / 3, 4, { x0: -3, x1: 7, y0: -2, y1: 6, label: "A straight line crossing the y-axis at 4 and the x-axis at 6." })), a: "y = −{2/3}x + 4", w: ["c = 4", "From (0, 4) to (6, 0): across 6, down 4", "m = {−4/6} = −{2/3}"] },
      { q: "Work out the equation of the line through A and B.", svg: big(G([[2, -1]], { x0: -3, x1: 4, y0: -6, y1: 6, extra: P => P.pt(-2, -5, "A", { dx: -10, a: "end" }) + P.pt(3, 5, "B", { dx: -12, a: "end" }) })), a: "y = 2x − 1", w: ["A(−2, −5) and B(3, 5)", "m = {5 − (−5)/3 − (−2)} = {10/5} = 2", "c = −1"] },
      { q: "Work out the equation of the line. Then find the area of the triangle it makes with the axes.", svg: big(eqG(-0.5, 3, { x0: -1, x1: 7, y0: -1, y1: 4, u: 26, label: "A straight line crossing the y-axis at 3 and the x-axis at 6." })), a: "y = −{1/2}x + 3; area 9 square units", w: ["Across 6, down 3: m = −{1/2}", "c = 3", "Area = {1/2} × 6 × 3"] }
    ] }
  }
};

NOTES.U669 = {
  notes: [
    { h: "Reading y = mx + c" },
    { p: "In **y = mx + c**, the number multiplying x is the **gradient** and the number on its own is the **y-intercept**. The line crosses the y-axis at **(0, c)**." },
    { ex: { q: "The equation of a line is y = 7x + 11. Where does it cross the y-axis?", w: ["c = 11", "**(0, 11)**"] } },
    { ex: { q: "Work out the gradient and y-intercept of y = 6x − 9.", w: ["**Gradient 6, y-intercept −9**", "Keep the sign with the number"] } },
    { h: "When the x term comes second" },
    { ex: { q: "Work out the gradient and y-intercept of y = 12 − 4x.", w: ["Rewrite it as y = −4x + 12", "**Gradient −4, y-intercept 12**"] } },
    { h: "Rearrange first" },
    { p: "If the equation is not y = …, rearrange it to make y the subject." },
    { ex: { q: "Work out the gradient and y-intercept of y − 5 = 2x.", w: ["Add 5 to both sides: y = 2x + 5", "**Gradient 2, y-intercept 5**"] } },
    { ex: { q: "Work out the gradient and y-intercept of y + 3 = 4x − 7.", w: ["Subtract 3 from both sides: y = 4x − 10", "**Gradient 4, y-intercept −10**"] } },
    { h: "Fraction gradients" },
    { ex: { q: "Work out the gradient and y-intercept of y = {1/5}x − 3.", w: ["**Gradient {1/5}, y-intercept −3**"] } },
    { ex: { q: "Work out the gradient and y-intercept of 3y = 2x − 5.", w: ["Divide every term by 3: y = {2/3}x − {5/3}", "**Gradient {2/3}, y-intercept −{5/3}**"] } },
    { h: "Using the gradient" },
    { list: ["A **positive** gradient slopes up from left to right. A **negative** gradient slopes down.", "A bigger number (ignoring the sign) means a **steeper** line.", "Lines with the **same gradient** are **parallel**."] },
    { svg: G([[2, 1, "y = 2x + 1", 2.2], [2, -3, "y = 2x − 3", 3.4], [-1, 4, "y = −x + 4", 4]]), cap: "y = 2x + 1 and y = 2x − 3 are parallel. y = −x + 4 slopes down." },
    { tip: "In y = 5 − 2x the gradient is −2, not 5. The gradient is the number multiplying x, with its sign." }
  ],
  sheet: {
    title: "Interpreting y = mx + c",
    intro: "Rearrange into y = mx + c first if you need to.",
    toolkit: ["m = gradient      c = y-intercept, the line crosses the y-axis at (0, c)", "Same gradient → parallel"],
    sections: [
      { name: "Section A – Where does it cross the y-axis?", note: "Write the coordinates.", cols: 2, qs: [
        { q: "y = 9x + 14", a: "(0, 14)" }, { q: "y = 3x − 8", a: "(0, −8)" },
        { q: "y = 6 − 7x", a: "(0, 6)", w: ["y = −7x + 6"] }, { q: "y + 8 = 2x", a: "(0, −8)", w: ["y = 2x − 8"] }
      ] },
      { name: "Section B – Gradient and y-intercept", table: { head: ["Equation", "Gradient", "y-intercept"], rows: [
        { cells: ["y = 8x − 5", null, null], ans: [null, "8", "−5"] },
        { cells: ["y = 10 − 3x", null, null], ans: [null, "−3", "10"] },
        { cells: ["y − 4 = 5x", null, null], ans: [null, "5", "4"] },
        { cells: ["y + 2 = 3x − 6", null, null], ans: [null, "3", "−8"] },
        { cells: ["y = {1/4}x − 7", null, null], ans: [null, "{1/4}", "−7"] },
        { cells: ["2y = 6x + 8", null, null], ans: [null, "3", "4"] },
        { cells: ["4y = 3x + 2", null, null], ans: [null, "{3/4}", "{1/2}"] }
      ] } },
      { name: "Section C – Comparing lines", qs: [
        { q: "Which of these are parallel to y = 3x − 2?   y = 3x + 5   y = 2x − 2   y = −3x + 1   2y = 6x + 1", a: "y = 3x + 5 and 2y = 6x + 1", w: ["2y = 6x + 1 is y = 3x + {1/2}, gradient 3"] },
        { q: "Which is the steepest?   y = 2x + 9   y = −5x + 1   y = 4x − 3", a: "y = −5x + 1", w: ["Ignoring the sign, 5 is the biggest gradient"] },
        { q: "Match each line A, B and C to an equation:   y = 2x + 1   y = −x + 4   y = 3", svg: big(G([[2, 1, "A", 2.6], [-1, 4, "B", 4.2], [0, 3, "C", -2.6]])), a: "A: y = 2x + 1, B: y = −x + 4, C: y = 3", w: ["A slopes up steeply, B slopes down, C is horizontal"] }
      ] },
      { name: "Section D – Real life", qs: [
        { q: "A plumber charges C = 30h + 45 pounds for h hours of work. What do the 30 and the 45 mean? How much does a 3-hour job cost?", a: "£30 per hour, £45 call-out charge; £135", w: ["The gradient 30 is the cost per hour", "The intercept 45 is paid even for 0 hours", "30 × 3 + 45 = 135"] },
        { q: "A tank holds V = 200 − 15t litres of water after t minutes. How much water is in it at the start? How fast does it drain?", a: "200 litres; 15 litres per minute", w: ["When t = 0, V = 200", "The gradient is −15, so it loses 15 litres each minute"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write down the gradient of y = 5 − 2x.", lines: ["Gradient = 5"], a: "−2", w: ["5 is the y-intercept", "The gradient is the number multiplying x, with its sign"] },
        { q: "Write down the gradient of 3y = 6x + 9.", lines: ["Gradient = 6"], a: "2", w: ["Divide every term by 3 first: y = 2x + 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "Match each line to an equation:   2y = 4x − 2   y + x = 5", svg: big(G([[2, -1, "P", 3.2], [-1, 5, "Q", 4.4]])), a: "P: 2y = 4x − 2, Q: y + x = 5", w: ["2y = 4x − 2 is y = 2x − 1: gradient 2, crosses at (0, −1)", "y + x = 5 is y = −x + 5: gradient −1, crosses at (0, 5)"] },
      { q: "Is the line shown parallel to 2y = 6x − 8? Explain.", svg: big(G([[3, 1]], { x0: -2, x1: 3, y0: -4, y1: 8, extra: P => P.pt(0, 1, "(0, 1)", { dx: -8, a: "end" }) + P.pt(2, 7, "(2, 7)", { dx: -8, a: "end" }) })), a: "Yes", w: ["The line: m = {7 − 1/2 − 0} = 3", "2y = 6x − 8 is y = 3x − 4: gradient 3", "Same gradient, so parallel"] },
      { q: "The line y = 2x + 3 is drawn below. Use the equation to find exactly where it crosses the x-axis.", svg: big(G([[2, 3, "y = 2x + 3", 1.6]], { x0: -4, x1: 3, y0: -3, y1: 8 })), a: "(−1.5, 0)", w: ["On the x-axis, y = 0", "0 = 2x + 3, so x = −1.5"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9LG = { G, eqG, scaled, pts };
const E = a => ({ kind: "eqn", ans: a, keys: [], label: "Equation (like y = 2x + 1)" });
const YT = (xs, ys) => xs.map((x, i) => [`y when x = ${x}`, ys[i]]);
const GI = (m, c) => [["Gradient", m], ["y-intercept", c]];
NOTES.U741.t = [
  ["Complete the table of values for y = 3x − 2, ready to draw the graph.", YT(["−2", "−1", "0", "1", "2"], [-8, -5, -2, 1, 4]), "Multiply x by 3, then subtract 2.", ["x = −2: 3 × −2 − 2 = −8", "−8, −5, −2, 1, 4"]],
  ["Complete the table of values for y = −3x + 2.", YT(["−2", "−1", "0", "1", "2"], [8, 5, 2, -1, -4]), "When x = −2, −3x = +6.", ["x = −2: −3 × −2 + 2 = 6 + 2 = 8", "8, 5, 2, −1, −4"]],
  ["Complete the table of values for y = {1/2}x + 1.", YT(["−4", "−2", "0", "2", "4"], [-1, 0, 1, 2, 3]), "Half of x, then add 1.", ["x = −4: {1/2} × −4 + 1 = −1", "−1, 0, 1, 2, 3"]],
  ["Complete the table of values for x + y = 6.", YT(["−1", "0", "1", "2", "3"], [7, 6, 5, 4, 3]), "The two numbers add to 6.", ["When x = −1, y = 7", "7, 6, 5, 4, 3"]],
  ["Complete the table of values for 3x − y = 1.", YT(["−1", "0", "1", "2"], [-4, -1, 2, 5]), "Rearrange: y = 3x − 1.", ["y = 3x − 1", "x = −1: y = −3 − 1 = −4", "−4, −1, 2, 5"]],
  ["Complete the table of values for 2y − x = 6.", YT(["−2", "0", "2"], [2, 3, 4]), "Rearrange: y = {x + 6/2}.", ["2y = x + 6, so y = {x + 6/2}", "x = −2: y = {4/2} = 2", "2, 3, 4"]],
  ["Where does 4x + 3y = 12 cross the axes?", [["Crosses the y-axis at y =", 3], ["Crosses the x-axis at x =", 4]], "Put x = 0, then y = 0.", ["x = 0: 3y = 12, so y = 3. Point (0, 3)", "y = 0: 4x = 12, so x = 4. Point (3, 0)… (4, 0)"]]
];
NOTES.U741.t[6][3] = ["x = 0: 3y = 12, so y = 3. Point (0, 3)", "y = 0: 4x = 12, so x = 4. Point (4, 0)", "Join the points and extend the line"];
NOTES.U741.g = [["To draw y = 2x + 1, make a [?table] of values, plot the points and join them with a straight line.", "For x + y = 5, when x = 0, y = [?5]."], ["table", "5", "0"]];
NOTES.U315.t = [
  ["Work out the equation of the line.", E("y = x − 1"), "How much up for 1 across? Where does it cross the y-axis?", ["Up 1 for every 1 across, so m = 1", "It crosses the y-axis at −1, so c = −1", "y = x − 1"], { svg: eqG(1, -1, { x0: -3, x1: 5, y0: -4, y1: 5, label: "The line y = x − 1 on a grid." }) }],
  ["Work out the equation of the line.", E("y = 2x"), "It goes through the origin.", ["Across 1, up 2: m = 2", "c = 0", "y = 2x"], { svg: eqG(2, 0, { x0: -3, x1: 4, y0: -6, y1: 8, tri: [1, 1], label: "The line y = 2x through the origin, with a triangle across 1 and up 2." }) }],
  ["Work out the equation of the line.", E("y = 3x + 1"), "Use the triangle: up ÷ across.", ["Across 2, up 6: m = 3", "c = 1", "y = 3x + 1"], { svg: eqG(3, 1, { x0: -3, x1: 3, y0: -5, y1: 9, tri: [0, 2], label: "The line y = 3x + 1 with a triangle across 2 and up 6." }) }],
  ["Work out the equation of the line.", E("y = 2x − 5"), "It crosses the y-axis below 0.", ["Across 2, up 4: m = 2", "c = −5", "y = 2x − 5"], { svg: eqG(2, -5, { x0: -1, x1: 6, y0: -6, y1: 7, tri: [1, 2], label: "The line y = 2x − 5 with a triangle across 2 and up 4." }) }],
  ["Work out the equation of the line.", E("y = −3x + 2"), "The line goes down, so the gradient is negative.", ["Across 1, down 3: m = −3", "c = 2", "y = −3x + 2"], { svg: eqG(-3, 2, { x0: -2, x1: 3, y0: -6, y1: 8, tri: [0, 1], label: "The line y = −3x + 2 with a triangle across 1 and down 3." }) }],
  ["Work out the equation of the line.", E("y = 1/3x + 1"), "Across 3, up 1.", ["Across 3, up 1: m = {1/3}", "c = 1", "y = {1/3}x + 1"], { svg: eqG(1 / 3, 1, { x0: -4, x1: 6, y0: -3, y1: 5, tri: [0, 3], label: "The line y = one third x + 1 with a triangle across 3 and up 1." }) }],
  ["Work out the equation of the line.", E("y = −30x + 90"), "Look at the scale on the y-axis.", ["It crosses the y-axis at 90, so c = 90", "From (0, 90) to (2, 30): across 2, down 60", "m = −30", "y = −30x + 90"], { svg: scaled(-30, 90, { xmax: 3, ymax: 90, ux: 60, uy: 2, ystep: 10, marks: [0, 2], label: "A line from (0, 90) to (3, 0). The y-axis goes up in 10s." }) }]
];
NOTES.U315.g = [["Gradient = change in [?y] ÷ change in [?x].", "In y = mx + c, c is where the line crosses the [?y-axis|y axis]."], ["y", "x", "y-axis"]];
NOTES.U669.t = [
  ["The equation of a line is y = 5x + 8. Where does it cross the y-axis?", { kind: "pts", ans: [[0, 8]], label: "Point (like (0, 2))" }, "c is the y-intercept.", ["c = 8", "(0, 8)"]],
  ["Work out the gradient and y-intercept of y = 4x − 7.", GI(4, -7), "Keep the sign with the number.", ["Gradient 4, y-intercept −7"]],
  ["Work out the gradient and y-intercept of y = 9 − 3x.", GI(-3, 9), "Rewrite it as y = −3x + 9.", ["y = −3x + 9", "Gradient −3, y-intercept 9"]],
  ["Work out the gradient and y-intercept of y − 8 = 5x.", GI(5, 8), "Add 8 to both sides.", ["y = 5x + 8", "Gradient 5, y-intercept 8"]],
  ["Work out the gradient and y-intercept of y + 6 = 2x − 1.", GI(2, -7), "Subtract 6 from both sides.", ["y = 2x − 7", "Gradient 2, y-intercept −7"]],
  ["Work out the gradient and y-intercept of y = {3/4}x + 2.", GI("3/4", 2), "The gradient is the number in front of x.", ["Gradient {3/4}, y-intercept 2"]],
  ["Work out the gradient and y-intercept of 2y = 3x − 7.", GI("3/2", "-7/2"), "Divide every term by 2.", ["y = {3/2}x − {7/2}", "Gradient {3/2}, y-intercept −{7/2}"]]
];
NOTES.U669.g = [["In y = mx + c, m is the [?gradient] and c is the [?y-intercept|y intercept]."], ["gradient", "y-intercept"]];
})();
