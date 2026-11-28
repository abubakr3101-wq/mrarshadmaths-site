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
    if (lab) { const x = lx ?? b - 0.3; s += P.text(x + 0.25, m * x + c + 0.6, lab, { size: 13, b: true, a: "start" }); }
  });
  return s + (o.extra ? o.extra(P) : "");
}, o.label || (lines.length ? "Coordinate grid showing " + lines.map(l => l[2] || (l[0] === null ? `x = ${l[1]}` : `a line`)).join(", ") + "." : "Blank coordinate grid from x = −3 to 5 and y = −6 to 8."));

const gradTri = plot({ xmin: -1, xmax: 5, ymin: -2, ymax: 10, u: 22 }, P =>
  P.seg(-1, -1, 4.5, 10) + P.seg(1, 3, 3, 3, { dash: "5 4", w: 1.8 }) + P.seg(3, 3, 3, 7, { dash: "5 4", w: 1.8 }) +
  P.text(2, 2.3, "across 2", { size: 13, b: true }) + P.text(3.2, 5, "up 4", { size: 13, b: true, a: "start" }) + P.pt(0, 1, "(0, 1)", { dx: -8, a: "end" }),
  "The line y = 2x + 1 with a right-angled triangle under it: across 2 and up 4, so the gradient is 2. The line crosses the y-axis at (0, 1).");

NOTES.U741 = {
  notes: [
    { h: "Table of values" },
    { p: "To draw a straight line from its equation, choose some x values, work out y for each one, then plot the points and join them with a ruler." },
    { ex: { q: "Draw y = 2x − 1 for x from −1 to 3.", w: ["x: −1, 0, 1, 2, 3", "y: −3, −1, 1, 3, 5", "Plot (−1, −3), (0, −1), (1, 1), (2, 3), (3, 5) and join them"], svg: G([[2, -1, "y = 2x − 1"]], { extra: P => [-1, 0, 1, 2, 3].map(x => P.pt(x, 2 * x - 1)).join("") }) } },
    { tip: "If one point is not in line with the others, recheck that y value. Be careful with negatives: when x = −1, 2x − 1 = −2 − 1 = −3." },
    { h: "Horizontal and vertical lines" },
    { list: ["**y = 3** is a horizontal line: every point has y-coordinate 3.", "**x = 2** is a vertical line: every point has x-coordinate 2."] },
    { svg: G([[0, 3, "y = 3", 3.2], [null, 2, "x = 2"]]), cap: "y = a number is horizontal. x = a number is vertical." },
    { h: "Lines like x + y = 5" },
    { ex: { q: "Draw x + y = 5.", w: ["When x = 0, y = 5: point (0, 5)", "When y = 0, x = 5: point (5, 0)", "Join the two points and extend the line"] } }
  ],
  sheet: {
    title: "Plotting Straight-line Graphs",
    intro: "Use a ruler. Plot at least three points for each line.",
    toolkit: ["Choose x → work out y → plot → join", "y = a is horizontal      x = a is vertical"],
    sections: [
      { name: "Section A – Tables of values", note: "Complete each row.", table: { head: ["Equation", "x = −2", "x = −1", "x = 0", "x = 1", "x = 2"], rows: [
        { cells: ["y = 3x + 1", null, null, null, null, null], ans: [null, "−5", "−2", "1", "4", "7"] },
        { cells: ["y = 5 − 2x", null, null, null, null, null], ans: [null, "9", "7", "5", "3", "1"] },
        { cells: ["y = {1/2}x + 2", null, null, null, null, null], ans: [null, "1", "1.5", "2", "2.5", "3"] }
      ] } },
      { name: "Section B – Draw the lines", qs: [
        { q: "Draw y = 2x − 1 for x from −2 to 4.", svg: big(G()), a: "See the graph", asvg: big(G([[2, -1, "y = 2x − 1"]])) },
        { q: "Draw y = 4 − x for x from −2 to 5.", svg: big(G()), a: "See the graph", asvg: big(G([[-1, 4, "y = 4 − x", 4]])) },
        { q: "Draw x = 3 and y = −2 on the same grid. Where do they cross?", svg: big(G()), a: "(3, −2)", asvg: big(G([[null, 3, "x = 3"], [0, -2, "y = −2", 3.8]])) }
      ] },
      { name: "Section C – On the line?", note: "Does the point lie on the line? Show how you know.", cols: true, qs: [
        { q: "(2, 7) and y = 3x + 1", a: "Yes", w: ["3 × 2 + 1 = 7"] },
        { q: "(−1, −4) and y = 3x + 1", a: "No", w: ["3 × −1 + 1 = −2"] },
        { q: "(4, −3) and y = 5 − 2x", a: "Yes", w: ["5 − 8 = −3"] }
      ] },
      { name: "Section D – Where does it cross the axes?", cols: true, qs: [
        { q: "x + y = 6", a: "(0, 6) and (6, 0)" },
        { q: "2x + 3y = 12", a: "(0, 4) and (6, 0)", w: ["x = 0: 3y = 12", "y = 0: 2x = 12"] },
        { q: "y = 2x − 4", a: "(0, −4) and (2, 0)", w: ["y = 0: 2x = 4"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find y when x = −1 for y = 2x − 3.", lines: ["2 × −1 = 2, and 2 − 3 = −1"], a: "y = −5", w: ["2 × −1 = −2, and −2 − 3 = −5"] },
        { q: "Ben drew the line y = 3.", lines: ["He drew a vertical line through 3 on the x-axis."], a: "A horizontal line through (0, 3)", w: ["On y = 3 every point has y-coordinate 3, so the line is horizontal"] }
      ] }
    ],
    ext: { qs: [
      { q: "Draw y = 2x + 1 and y = 7 − x on the same grid. Write down the point where they cross.", svg: big(G()), a: "(2, 5)", asvg: big(G([[2, 1, "y = 2x + 1", 3], [-1, 7, "y = 7 − x", 4.2]])) },
      { q: "The point (k, 11) lies on y = 4x − 1. Find k.", a: "k = 3", w: ["4k − 1 = 11"] },
      { q: "The point (3, p) lies on the line 2x + 3y = 18. Find p.", a: "p = 4", w: ["6 + 3p = 18"] }
    ] }
  }
};

NOTES.U315 = {
  notes: [
    { h: "y = mx + c" },
    { p: "Every straight line (except vertical ones) can be written as **y = mx + c**. **m** is the gradient and **c** is the y-intercept, where the line crosses the y-axis." },
    { h: "Gradient" },
    { key: ["Gradient = {change in y/change in x}"] },
    { svg: gradTri, cap: "Across 2, up 4: gradient = {4/2} = 2. It crosses the y-axis at 1, so the line is y = 2x + 1." },
    { p: "A line going **down** from left to right has a **negative** gradient." },
    { ex: { q: "Find the gradient of the line through (1, 5) and (3, 1).", w: ["Change in y: 1 − 5 = −4", "Change in x: 3 − 1 = 2", "Gradient = {−4/2} **= −2**"] } },
    { h: "Finding the equation" },
    { ex: { q: "A line passes through (0, 3) and (2, 11). Find its equation.", w: ["m = (11 − 3) ÷ (2 − 0) = 4", "It crosses the y-axis at (0, 3), so c = 3", "**y = 4x + 3**"] } },
    { ex: { q: "A line passes through (1, 7) and (4, 1). Find its equation.", w: ["m = (1 − 7) ÷ (4 − 1) = −2", "Put (1, 7) into y = −2x + c: 7 = −2 + c, so c = 9", "**y = −2x + 9**"] } },
    { tip: "Always subtract in the same order: (y₂ − y₁) on top and (x₂ − x₁) underneath." }
  ],
  sheet: {
    title: "Finding the Equation of a Line",
    intro: "Write each equation in the form y = mx + c.",
    toolkit: ["m = change in y ÷ change in x", "c = where the line crosses the y-axis"],
    sections: [
      { name: "Section A – Gradients", note: "Find the gradient of the line through:", cols: true, qs: [
        { q: "(0, 1) and (2, 7)", a: "3" }, { q: "(1, 5) and (3, 1)", a: "−2" }, { q: "(−2, −3) and (2, 5)", a: "2", w: ["{8/4}"] },
        { q: "(0, 4) and (6, 7)", a: "{1/2}", w: ["{3/6}"] }, { q: "(1, 1) and (4, 1)", a: "0" }, { q: "(2, −1) and (5, −7)", a: "−2", w: ["{−6/3}"] }
      ] },
      { name: "Section B – Equation from a graph", cols: true, qs: [
        { q: "", svg: G([[2, 1]], { x0: -2, x1: 4, y0: -4, y1: 8 }), a: "y = 2x + 1" },
        { q: "", svg: G([[-1, 3]], { x0: -2, x1: 4, y0: -4, y1: 8 }), a: "y = −x + 3" },
        { q: "", svg: G([[0.5, -2]], { x0: -2, x1: 4, y0: -4, y1: 8 }), a: "y = {1/2}x − 2" }
      ] },
      { name: "Section C – Complete the table", table: { head: ["Point A", "Point B", "Gradient", "Equation"], rows: [
        { cells: ["(0, −4)", "(3, 5)", null, null], ans: [null, null, "3", "y = 3x − 4"] },
        { cells: ["(1, 7)", "(4, 1)", null, null], ans: [null, null, "−2", "y = −2x + 9"] },
        { cells: ["(2, 3)", "(6, 5)", null, null], ans: [null, null, "{1/2}", "y = {1/2}x + 2"] },
        { cells: ["(−1, 6)", "(1, 2)", null, null], ans: [null, null, "−2", "y = −2x + 4"] }
      ] } },
      { name: "Section D – Gradient and a point", qs: [
        { q: "A line has gradient 4 and passes through (2, 5). Find its equation.", a: "y = 4x − 3", w: ["5 = 8 + c"] },
        { q: "A line has gradient −3 and passes through (1, 2). Find its equation.", a: "y = −3x + 5", w: ["2 = −3 + c"] },
        { q: "A line is parallel to y = 2x + 7 and passes through (3, 1). Find its equation.", a: "y = 2x − 5", w: ["Parallel, so m = 2", "1 = 6 + c"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the gradient of the line through (1, 2) and (3, 8).", lines: ["{3 − 1/8 − 2} = {2/6} = {1/3}"], a: "3", w: ["The change in y goes on top: {8 − 2/3 − 1} = {6/2}"] },
        { q: "A line has gradient 2 and crosses the y-axis at (0, 5). Write its equation.", lines: ["y = 5x + 2"], a: "y = 2x + 5", w: ["The gradient goes in front of x; the intercept is added on"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find the equation of the line through (2, 9) and (−1, 0). Where does it cross the x-axis?", a: "y = 3x + 3, crossing at (−1, 0)", w: ["m = {9/3} = 3", "9 = 6 + c"] },
      { q: "Show that (1, 2), (3, 6) and (6, 12) all lie on the same straight line.", a: "They all lie on y = 2x", w: ["Gradient from the first to the second: {4/2} = 2", "Gradient from the second to the third: {6/3} = 2", "Same gradient and a shared point, so one line"] },
      { q: "The line through (1, 3) and (4, k) has gradient −2. Find k.", a: "k = −3", w: ["{k − 3/3} = −2", "k − 3 = −6"] }
    ] }
  }
};

NOTES.U669 = {
  notes: [
    { h: "Reading y = mx + c" },
    { table: { head: ["Equation", "Gradient m", "y-intercept c"], rows: [["y = 3x + 2", "3", "2"], ["y = 5 − 2x", "−2", "5"], ["y = −x", "−1", "0"], ["y = 4", "0", "4"]] } },
    { list: ["A **positive** gradient slopes up from left to right.", "A **negative** gradient slopes down.", "A **bigger** number (ignoring the sign) means a **steeper** line.", "Lines with the **same gradient** are **parallel**."] },
    { svg: G([[2, 1, "y = 2x + 1", 2.2], [2, -3, "y = 2x − 3", 3.4], [-1, 4, "y = −x + 4", 4]]), cap: "y = 2x + 1 and y = 2x − 3 are parallel. y = −x + 4 slopes down." },
    { h: "Rearrange first" },
    { ex: { q: "Find the gradient and y-intercept of 2y = 6x + 8.", w: ["Divide everything by 2: y = 3x + 4", "**Gradient 3, y-intercept 4**"] } },
    { h: "Real-life graphs" },
    { ex: { q: "A taxi fare is C = 2n + 3, where n is the number of miles. What do the 2 and the 3 mean?", w: ["**2**: the fare goes up by £2 for every mile (the gradient)", "**3**: a fixed charge of £3 before you go anywhere (the intercept)"] } },
    { tip: "In y = 5 − 2x the gradient is −2, not 5. The gradient is the number multiplying x, with its sign." }
  ],
  sheet: {
    title: "Interpreting y = mx + c",
    intro: "Rearrange into y = mx + c first if you need to.",
    toolkit: ["m = gradient (steepness)      c = y-intercept", "Same gradient → parallel"],
    sections: [
      { name: "Section A – Complete the table", table: { head: ["Equation", "Gradient", "y-intercept"], rows: [
        { cells: ["y = 3x + 2", null, null], ans: [null, "3", "2"] },
        { cells: ["y = 5 − 2x", null, null], ans: [null, "−2", "5"] },
        { cells: ["y = −x", null, null], ans: [null, "−1", "0"] },
        { cells: ["y = 4", null, null], ans: [null, "0", "4"] },
        { cells: ["y = {1/2}x − 6", null, null], ans: [null, "{1/2}", "−6"] },
        { cells: ["2y = 6x + 8", null, null], ans: [null, "3", "4"] }
      ] } },
      { name: "Section B – Comparing lines", qs: [
        { q: "Which of these are parallel to y = 3x − 2?   y = 3x + 5   y = 2x − 2   y = −3x + 1   2y = 6x + 1", a: "y = 3x + 5 and 2y = 6x + 1", w: ["2y = 6x + 1 is y = 3x + {1/2}"] },
        { q: "Which is the steepest?   y = 2x + 9   y = −5x + 1   y = 4x − 3", a: "y = −5x + 1", w: ["Ignoring the sign, 5 is the biggest"] },
        { q: "Match each line A, B and C to an equation:   y = 2x + 1   y = −x + 4   y = 3", svg: G([[2, 1, "A", 2.6], [-1, 4, "B", 4.2], [0, 3, "C", -2.6]]), a: "A: y = 2x + 1, B: y = −x + 4, C: y = 3" }
      ] },
      { name: "Section C – Real life", qs: [
        { q: "A plumber charges C = 30h + 45 pounds for h hours of work. What do the 30 and the 45 mean? How much does a 3-hour job cost?", a: "£30 per hour, £45 call-out charge; £135", w: ["30 × 3 + 45"] },
        { q: "A tank holds V = 200 − 15t litres of water after t minutes. How much water is in it at the start? How fast does it drain? After how many minutes is it empty?", a: "200 litres; 15 litres per minute; 13.3 minutes", w: ["200 ÷ 15 = 13.33…"] }
      ] },
      { name: "Section D – Write the equation", cols: true, qs: [
        { q: "Parallel to y = 4x + 1, crossing the y-axis at (0, −3)", a: "y = 4x − 3" },
        { q: "Parallel to y = −x, crossing the y-axis at (0, 2)", a: "y = −x + 2" },
        { q: "A horizontal line through (5, −1)", a: "y = −1" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write down the gradient of y = 5 − 2x.", lines: ["Gradient = 5"], a: "−2", w: ["5 is the y-intercept. The gradient is the number multiplying x"] },
        { q: "Write down the gradient of 3y = 6x + 9.", lines: ["Gradient = 6"], a: "2", w: ["Divide everything by 3 first: y = 2x + 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "Is the line through (0, 1) and (2, 7) parallel to y = 3x − 4? Explain.", a: "Yes", w: ["Its gradient is {6/2} = 3, the same as y = 3x − 4"] },
      { q: "Where does y = 2x + 3 cross the x-axis?", a: "(−1.5, 0)", w: ["0 = 2x + 3"] },
      { q: "The line y = ax + 4 passes through (2, 10). Find a.", a: "a = 3", w: ["10 = 2a + 4"] }
    ] }
  }
};
})();
