// Year 8 Summer: Plotting graphs and finding equations. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { plot } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');

// Grid with lines [m, c, label, labelX]. m = null draws the vertical line x = c.
function G(lines = [], o = {}) {
  const x0 = o.x0 ?? -5, x1 = o.x1 ?? 5, y0 = o.y0 ?? -5, y1 = o.y1 ?? 5;
  return big(plot({ xmin: x0, xmax: x1, ymin: y0, ymax: y1, u: o.u || 24 }, P => {
    let s = "";
    lines.forEach(([m, c, lab, lx]) => {
      if (m === null) { s += P.seg(c, y0, c, y1); if (lab) s += P.text(c + 0.25, y1 - 0.5, lab, { size: 14, b: true, a: "start" }); return; }
      let a = x0, b = x1;
      if (m) { const xa = (y0 - c) / m, xb = (y1 - c) / m; a = Math.max(x0, Math.min(xa, xb)); b = Math.min(x1, Math.max(xa, xb)); }
      s += P.seg(a, m * a + c, b, m * b + c);
      if (lab) { const x = lx ?? b - 0.4, y = m * x + c; s += P.text(x + 0.35, y + (m > 0 ? -0.6 : m < 0 ? 0.6 : 0.5), lab, { size: 14, b: true, a: "start" }); }
    });
    if (o.poly) s += P.poly(o.poly, { fill: "none", c: "#17223b" });
    (o.pts || []).forEach(p => { s += P.pt(p[0], p[1], p[2], { dx: p[3] ?? 8, dy: p[4] ?? -12 }); });
    return s;
  }, o.label || "Coordinate grid."));
}
const blank = (o = {}) => G([], { ...o, label: `Blank coordinate grid from x = ${o.x0 ?? -5} to ${o.x1 ?? 5} and y = ${o.y0 ?? -5} to ${o.y1 ?? 5}.` });

NOTES.M797 = {
  notes: [
    { h: "Vertical lines: x = a" },
    { p: "Every point on a vertical line has the **same x-coordinate**. The line through (3, −2), (3, 0) and (3, 4) is called **x = 3**." },
    { h: "Horizontal lines: y = b" },
    { p: "Every point on a horizontal line has the **same y-coordinate**. The line through (−4, 2), (0, 2) and (5, 2) is called **y = 2**." },
    { svg: G([[null, 3, "x = 3"], [0, 2, "y = 2", -4.6]], { label: "Grid showing the vertical line x = 3 and the horizontal line y = 2." }), cap: "x = 3 is vertical. y = 2 is horizontal." },
    { key: ["x = a is a vertical line", "y = b is a horizontal line"] },
    { ex: { q: "Write the equation of the line through (−1, 4), (2, 4) and (5, 4).", w: ["The y-coordinates are all 4", "**y = 4**"] } },
    { h: "Negative values" },
    { svg: G([[null, -2, "x = −2"], [0, -3, "y = −3", 1.5]], { label: "Grid showing the vertical line x = −2 and the horizontal line y = −3." }), cap: "x = −2 is left of the y-axis. y = −3 is below the x-axis." },
    { h: "Where lines cross" },
    { ex: { q: "Where do the lines x = 4 and y = −1 cross?", w: ["The point has x-coordinate 4 and y-coordinate −1", "**(4, −1)**"] } },
    { h: "y = x and y = −x" },
    { p: "On **y = x**, the y-coordinate is the same as the x-coordinate: (−2, −2), (0, 0), (3, 3). On **y = −x**, the y-coordinate is the negative of the x-coordinate: (−2, 2), (0, 0), (3, −3)." },
    { svg: G([[1, 0, "y = x", 3.6], [-1, 0, "y = −x", 3.6]], { label: "Grid showing the lines y = x, going up from left to right, and y = −x, going down." }), cap: "y = x slopes up. y = −x slopes down. Both go through (0, 0)." },
    { ex: { q: "Write the equation of the line through (−3, 3), (1, −1) and (4, −4).", w: ["Each y-coordinate is the negative of the x-coordinate", "**y = −x**"] } },
    { tip: "The x-axis is the line y = 0 and the y-axis is the line x = 0." }
  ],
  sheet: {
    title: "Horizontal, Vertical and Diagonal Lines",
    intro: "x = a is vertical. y = b is horizontal.",
    toolkit: ["x = a: vertical line     y = b: horizontal line", "y = x: (1, 1), (2, 2), ...     y = −x: (1, −1), (2, −2), ..."],
    sections: [
      { name: "Section A – Fluency", note: "Write the equation of each line.", svg: G([[null, 2, "A"], [0, 3, "B", -2.2], [null, -4, "C"], [0, -2, "D", 2.6], [1, 0, "E", 3.6], [-1, 0, "F", 3.6]], { u: 28, label: "Grid with six lines. A is vertical through x = 2. B is horizontal through y = 3. C is vertical through x = −4. D is horizontal through y = −2. E slopes up through the origin. F slopes down through the origin." }), cols: true, qs: [
        { q: "A", a: "x = 2" },
        { q: "B", a: "y = 3" },
        { q: "C", a: "x = −4" },
        { q: "D", a: "y = −2" },
        { q: "E", a: "y = x" },
        { q: "F", a: "y = −x" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Points on the line", "Equation of the line"], rows: [
        { cells: ["(3, 1), (3, 5), (3, −2)", null], ans: [null, "x = 3"] },
        { cells: ["(−1, 6), (4, 6), (0, 6)", null], ans: [null, "y = 6"] },
        { cells: ["(−5, 0), (−5, 2), (−5, −7)", null], ans: [null, "x = −5"] },
        { cells: ["(2, 2), (−3, −3), (5, 5)", null], ans: [null, "y = x"] },
        { cells: ["(1, −1), (−4, 4), (0, 0)", null], ans: [null, "y = −x"] }
      ] } },
      { name: "Section C – Where lines cross", note: "Write the coordinates of the point where the lines cross.", cols: true, qs: [
        { q: "x = 5 and y = 2", a: "(5, 2)" },
        { q: "x = −3 and y = 4", a: "(−3, 4)" },
        { q: "y = −1 and x = 0", a: "(0, −1)" },
        { q: "y = x and x = 3", a: "(3, 3)" },
        { q: "y = −x and y = 2", a: "(−2, 2)" },
        { q: "y = 0 and x = −6", a: "(−6, 0)" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Draw the lines x = 1, x = 5, y = −2 and y = 3 on the grid. What shape do they make? Find its area.", svg: blank({ x0: -2, x1: 6, y0: -3, y1: 4 }), a: "A rectangle, area 20 square units", w: ["Width: 5 − 1 = 4", "Height: 3 − (−2) = 5"] },
        { q: "Which of these points lie on the line y = −x? ~(3, −3)~, ~(−2, −2)~, ~(−4, 4)~, ~(0, 0)~", a: "(3, −3), (−4, 4) and (0, 0)" },
        { q: "The vertical line x = a passes through (7, −2). Find a.", a: "a = 7" },
        { q: "Write down the equation of the x-axis.", a: "y = 0" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write the equation of the line through (4, 1), (4, 3) and (4, −2).", lines: ["y = 4"], a: "x = 4", w: ["The x-coordinates are all 4, so the line is vertical"] },
        { q: "Is (2, 2) on the line y = −x?", lines: ["Yes, because 2 and 2 are the same"], a: "No", w: ["On y = −x, when x = 2, y = −2", "(2, 2) is on y = x"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find the area of the triangle made by the lines y = x, x = 4 and the x-axis.", a: "8 square units", w: ["The corners are (0, 0), (4, 0) and (4, 4)", "{1/2} × 4 × 4"] },
      { q: "The lines x = −2, x = 3 and y = 1 are three sides of a square. Find the two possible equations of the fourth side.", a: "y = 6 or y = −4", w: ["Side length: 3 − (−2) = 5", "1 + 5 = 6 or 1 − 5 = −4"] },
      { q: "Where do the lines y = x and y = −x cross? What is the angle between them?", a: "(0, 0), 90°", w: ["Each line makes 45° with the x-axis", "45 + 45 = 90"] },
      { q: "The point P lies on both y = x and x = −3.5. Find the coordinates of P.", a: "(−3.5, −3.5)" }
    ] }
  }
};

NOTES.M932 = {
  notes: [
    { h: "Plotting a straight line" },
    { steps: ["Make a table of values: choose some x values.", "Substitute each x into the equation to find y.", "Plot the points and join them with a ruler. Extend the line across the grid."] },
    { h: "y = x + c" },
    { ex: { q: "Draw the graph of y = x + 2 for x from −2 to 3.", table: { head: ["x", "−2", "−1", "0", "1", "2", "3"], rows: [["y", "0", "1", "2", "3", "4", "5"]] }, w: ["Add 2 to each x value, then plot and join"] } },
    { h: "y = mx" },
    { ex: { q: "Draw the graph of y = 3x for x from −1 to 2.", table: { head: ["x", "−1", "0", "1", "2"], rows: [["y", "−3", "0", "3", "6"]] }, w: ["Multiply each x value by 3"] } },
    { h: "y = mx + c and y = mx − c" },
    { ex: { q: "Make a table of values for y = 2x + 1.", table: { head: ["x", "−1", "0", "1", "2", "3"], rows: [["y", "−1", "1", "3", "5", "7"]] }, w: ["When x = −1: 2 × −1 + 1 = −1"] } },
    { ex: { q: "Make a table of values for y = 2x − 3.", table: { head: ["x", "0", "1", "2", "3", "4"], rows: [["y", "−3", "−1", "1", "3", "5"]] }, w: ["When x = 1: 2 × 1 − 3 = −1"] } },
    { svg: G([[2, 1, "y = 2x + 1", 1.5], [2, -3, "y = 2x − 3", 3.4]], { pts: [[0, 1], [1, 3], [-1, -1], [0, -3], [1, -1], [2, 1]], label: "Grid showing y = 2x + 1 and y = 2x − 3. They are parallel." }), cap: "The two lines are parallel, because they both have 2x." },
    { h: "y = −mx + c" },
    { ex: { q: "Make a table of values for y = −2x + 4.", table: { head: ["x", "−1", "0", "1", "2", "3"], rows: [["y", "6", "4", "2", "0", "−2"]] }, w: ["When x = −1: −2 × −1 + 4 = 2 + 4 = 6", "The line slopes down"] } },
    { h: "x + y = a" },
    { p: "For x + y = 5, the two coordinates always add up to 5: (0, 5), (2, 3), (5, 0)." },
    { svg: G([[-2, 4, "y = −2x + 4", -0.6], [-1, 5, "x + y = 5", 4.2]], { x0: -2, x1: 6, y0: -3, y1: 7, label: "Grid showing y = −2x + 4 and x + y = 5. Both slope down." }), cap: "Both lines slope down from left to right." },
    { tip: "Plot at least three points. If they are not in a straight line, check your table." }
  ],
  sheet: {
    title: "Plotting Straight-Line Graphs",
    intro: "Make a table of values, plot the points and join them with a ruler.",
    toolkit: ["Substitute each x value into the equation to find y", "A negative times a negative is positive: −2 × −1 = 2"],
    sections: [
      { name: "Section A – Fluency", note: "Find the value of y.", cols: true, qs: [
        { q: "y = x + 4 when x = 3", a: "7" },
        { q: "y = 3x when x = −2", a: "−6" },
        { q: "y = 2x + 5 when x = 4", a: "13" },
        { q: "y = 4x − 1 when x = 0", a: "−1" },
        { q: "y = −2x + 3 when x = 2", a: "−1" },
        { q: "y = −x + 6 when x = −3", a: "9" },
        { q: "x + y = 8 when x = 3", a: "5" },
        { q: "x + y = 4 when x = 6", a: "−2" }
      ] },
      { name: "Section B – Complete the table of values", table: { head: ["Equation", "x = −1", "x = 0", "x = 1", "x = 2", "x = 3"], rows: [
        { cells: ["y = x + 3", null, null, null, null, null], ans: [null, "2", "3", "4", "5", "6"] },
        { cells: ["y = 2x", null, null, null, null, null], ans: [null, "−2", "0", "2", "4", "6"] },
        { cells: ["y = 3x − 2", null, null, null, null, null], ans: [null, "−5", "−2", "1", "4", "7"] },
        { cells: ["y = −2x + 5", null, null, null, null, null], ans: [null, "7", "5", "3", "1", "−1"] },
        { cells: ["x + y = 4", null, null, null, null, null], ans: [null, "5", "4", "3", "2", "1"] }
      ] } },
      { name: "Section C – Drawing graphs", note: "Use your tables from Section B. Draw each graph on the grid, for x from −1 to 3.", svg: blank({ x0: -2, x1: 4, y0: -6, y1: 8 }), qs: [
        { q: "y = x + 3", a: "A straight line through (−1, 2), (0, 3) and (3, 6)" },
        { q: "y = 3x − 2", a: "A straight line through (−1, −5), (0, −2) and (3, 7)" },
        { q: "y = −2x + 5", a: "A straight line through (−1, 7), (0, 5) and (3, −1)" },
        { q: "x + y = 4", a: "A straight line through (−1, 5), (0, 4) and (3, 1)" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Does the point (3, 10) lie on the line y = 3x + 1? Show how you know.", a: "Yes", w: ["3 × 3 + 1 = 10"] },
        { q: "Where does the line y = 2x − 6 cross the x-axis?", a: "(3, 0)", w: ["On the x-axis y = 0", "2x − 6 = 0, so x = 3"] },
        { q: "Where does the line y = −3x + 9 cross the y-axis?", a: "(0, 9)", w: ["On the y-axis x = 0", "−3 × 0 + 9 = 9"] },
        { q: "The line y = 4x + c passes through (2, 5). Find c.", a: "c = −3", w: ["5 = 4 × 2 + c", "5 = 8 + c"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find y on y = 2x + 1 when x = −2.", lines: ["y = 2 × −2 + 1", "= −5"], a: "y = −3", w: ["2 × −2 = −4, and −4 + 1 = −3, not −5"] },
        { q: "Find y on y = −x + 4 when x = −1.", lines: ["y = −1 + 4", "= 3"], a: "y = 5", w: ["−x means −(−1) = +1", "1 + 4 = 5"] }
      ] }
    ],
    ext: { qs: [
      { q: "Draw y = x + 1 and y = −x + 5 on the same grid. Where do they cross?", svg: blank({ x0: -1, x1: 6, y0: -1, y1: 7 }), a: "(2, 3)", w: ["y = x + 1: (0, 1), (2, 3), (4, 5)", "y = −x + 5: (0, 5), (2, 3), (5, 0)"] },
      { q: "Find the area of the triangle made by the line x + y = 6 and the two axes.", a: "18 square units", w: ["It crosses the axes at (6, 0) and (0, 6)", "{1/2} × 6 × 6"] },
      { q: "Which line is steeper: y = 3x − 1 or y = 2x + 5? Explain how you know.", a: "y = 3x − 1", w: ["When x goes up by 1, y goes up by 3 instead of 2"] },
      { q: "Show that the points (−1, 7), (1, 3) and (4, −3) all lie on the line y = −2x + 5.", a: "All three points fit the equation", w: ["−2 × −1 + 5 = 7", "−2 × 1 + 5 = 3", "−2 × 4 + 5 = −3"] }
    ] }
  }
};

NOTES.M544 = {
  notes: [
    { h: "The equation y = mx + c" },
    { list: ["**m** is the **gradient**: how many squares the line goes up for every 1 square across. If the line goes down, m is negative.", "**c** is where the line crosses the y-axis, at (0, c). This is the **y-intercept**."] },
    { key: ["Gradient = up ÷ across", "y = gradient × x + y-intercept"] },
    { h: "y = x + c" },
    { svg: G([[1, 3, "", 0]], { pts: [[0, 3, "(0, 3)", -8, -12]], x0: -4, x1: 4, y0: -2, y1: 6, label: "A line with gradient 1 crossing the y-axis at (0, 3)." }), cap: "It goes up 1 for every 1 across and crosses the y-axis at 3." },
    { ex: { q: "Find the equation of this line.", w: ["Gradient: 1", "y-intercept: 3", "**y = x + 3**"] } },
    { h: "y = mx" },
    { ex: { q: "A line goes through (0, 0) and (2, 4). Find its equation.", w: ["Up 4, across 2: gradient = 4 ÷ 2 = 2", "It goes through the origin, so c = 0", "**y = 2x**"] } },
    { h: "y = mx + c" },
    { svg: G([[3, 1]], { pts: [[0, 1, "(0, 1)", -8, -12], [1, 4, "(1, 4)", 10, 4]], x0: -3, x1: 3, y0: -5, y1: 7, label: "A line through (0, 1) and (1, 4)." }), cap: "From (0, 1) to (1, 4): up 3, across 1." },
    { ex: { q: "Find the equation of this line.", w: ["Gradient: 3 ÷ 1 = 3", "y-intercept: 1", "**y = 3x + 1**"] } },
    { h: "y = mx − c" },
    { ex: { q: "A line goes through (0, −4) and (3, 2). Find its equation.", w: ["Up 6, across 3: gradient = 6 ÷ 3 = 2", "y-intercept: −4", "**y = 2x − 4**"] } },
    { h: "A negative gradient" },
    { svg: G([[-2, 5]], { pts: [[0, 5, "(0, 5)", 8, -10], [2, 1, "(2, 1)", 8, -8]], x0: -2, x1: 4, y0: -3, y1: 7, label: "A line sloping down through (0, 5) and (2, 1)." }), cap: "From (0, 5) to (2, 1): down 4, across 2." },
    { ex: { q: "Find the equation of this line.", w: ["Down 4, across 2: gradient = −4 ÷ 2 = −2", "y-intercept: 5", "**y = −2x + 5**"] } },
    { tip: "Lines going up from left to right have a positive gradient. Lines going down have a negative gradient." }
  ],
  sheet: {
    title: "Finding the Equation of a Line",
    intro: "Find the gradient and where the line crosses the y-axis.",
    toolkit: ["y = mx + c     m = gradient = up ÷ across     c = y-intercept", "Line going down: the gradient is negative"],
    sections: [
      { name: "Section A – Fluency", note: "Find the equation of each line.", cols: 2, qs: [
        { q: "Find the equation of this line.", svg: G([[1, 2]], { x0: -3, x1: 3, y0: -3, y1: 5, u: 20, label: "A line with gradient 1 crossing the y-axis at 2." }), a: "y = x + 2" },
        { q: "Find the equation of this line.", svg: G([[3, 0]], { x0: -3, x1: 3, y0: -5, y1: 5, u: 20, label: "A line through the origin, going up 3 for every 1 across." }), a: "y = 3x" },
        { q: "Find the equation of this line.", svg: G([[2, 1]], { x0: -3, x1: 3, y0: -5, y1: 5, u: 20, label: "A line crossing the y-axis at 1, going up 2 for every 1 across." }), a: "y = 2x + 1" },
        { q: "Find the equation of this line.", svg: G([[2, -3]], { x0: -3, x1: 3, y0: -5, y1: 5, u: 20, label: "A line crossing the y-axis at −3, going up 2 for every 1 across." }), a: "y = 2x − 3" },
        { q: "Find the equation of this line.", svg: G([[-1, 4]], { x0: -3, x1: 5, y0: -2, y1: 6, u: 20, label: "A line crossing the y-axis at 4, going down 1 for every 1 across." }), a: "y = −x + 4" },
        { q: "Find the equation of this line.", svg: G([[-3, 2]], { x0: -3, x1: 3, y0: -5, y1: 5, u: 20, label: "A line crossing the y-axis at 2, going down 3 for every 1 across." }), a: "y = −3x + 2" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Gradient", "y-intercept", "Equation"], rows: [
        { cells: ["4", "(0, 1)", null], ans: [null, null, "y = 4x + 1"] },
        { cells: ["−1", "(0, 7)", null], ans: [null, null, "y = −x + 7"] },
        { cells: ["1", "(0, −5)", null], ans: [null, null, "y = x − 5"] },
        { cells: ["5", "(0, 0)", null], ans: [null, null, "y = 5x"] },
        { cells: [null, null, "y = −2x + 6"], ans: ["−2", "(0, 6)", null] }
      ] } },
      { name: "Section C – From two points", note: "Find the equation of the line through each pair of points.", qs: [
        { q: "(0, −1) and (2, 5)", a: "y = 3x − 1", w: ["Up 6, across 2: gradient 3", "Crosses the y-axis at −1"] },
        { q: "(0, 4) and (4, 0)", a: "y = −x + 4", w: ["Down 4, across 4: gradient −1"] },
        { q: "(1, 3) and (3, 7)", a: "y = 2x + 1", w: ["Up 4, across 2: gradient 2", "Go back 1 from (1, 3): (0, 1)"] },
        { q: "(−2, −4) and (0, 0)", a: "y = 2x", w: ["Up 4, across 2: gradient 2", "Through the origin"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Find the equation of the line parallel to y = 3x + 2 that crosses the y-axis at (0, −4).", a: "y = 3x − 4", w: ["Parallel lines have the same gradient"] },
        { q: "Find the equation of the line from this table of values.", svg: (() => { const { tbl } = window.D; return tbl([["x", "0", "1", "2", "3"], ["y", "5", "3", "1", "−1"]], "Table of values: x 0, 1, 2, 3 and y 5, 3, 1, −1.", 70); })(), a: "y = −2x + 5", w: ["y goes down 2 each time: gradient −2", "When x = 0, y = 5"] },
        { q: "Which of these lines goes through (0, −3)? ~y = 2x + 3~, ~y = 3x + 2~, ~y = 2x − 3~", a: "y = 2x − 3" },
        { q: "Find the equation of the line through (2, 9) and (5, 18).", a: "y = 3x + 3", w: ["Up 9, across 3: gradient 3", "9 = 3 × 2 + c, so c = 3"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the equation of the line through (0, 2) and (1, 5).", lines: ["Gradient 2, y-intercept 3", "y = 2x + 3"], a: "y = 3x + 2", w: ["The gradient and the intercept are swapped", "Up 3 for 1 across: gradient 3. It crosses the y-axis at 2"] },
        { q: "A line crosses the y-axis at (0, 4) and goes down 2 for every 1 across. Find its equation.", lines: ["y = 2x + 4"], a: "y = −2x + 4", w: ["The line goes down, so the gradient is negative"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find the equation of the line through (−1, 8) and (3, −4).", a: "y = −3x + 5", w: ["Down 12, across 4: gradient −3", "8 = −3 × −1 + c, so 8 = 3 + c and c = 5"] },
      { q: "The lines y = 2x + 1 and y = −x + 7 cross. Find the point where they cross.", a: "(2, 5)", w: ["2x + 1 = −x + 7", "3x = 6, x = 2", "y = 2 × 2 + 1 = 5"] },
      { q: "A line has gradient 4 and passes through (2, 3). Find its equation.", a: "y = 4x − 5", w: ["3 = 4 × 2 + c", "c = 3 − 8 = −5"] },
      { q: "A square has corners A (0, 0), B (4, 0), C (4, 4) and D (0, 4). Find the equations of its diagonals AC and BD.", svg: G([[1, 0, "", 0], [-1, 4, "", 0]], { x0: -1, x1: 5, y0: -1, y1: 5, poly: [[0, 0], [4, 0], [4, 4], [0, 4]], pts: [[0, 0, "A", -14, 12], [4, 0, "B", 6, 12], [4, 4, "C", 8, -8], [0, 4, "D", -16, -8]], label: "A square with corners A (0, 0), B (4, 0), C (4, 4) and D (0, 4), with both diagonals drawn." }), a: "AC: y = x, BD: y = −x + 4", w: ["AC: gradient 1 through the origin", "BD: down 4, across 4: gradient −1, crosses the y-axis at 4"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8LG = { G, blank };
const E = (a, o = {}) => ({ kind: "eqn", ans: a, keys: [], label: "Equation (like y = 2x + 1)", ...o });
const YS = (xs, ys) => xs.map((x, i) => [`y when x = ${x}`, ys[i]]);
NOTES.M797.t = [
  ["Write the equation of the line through (3, −2), (3, 1) and (3, 5).", E("x = 3"), "Which coordinate is the same for every point?", ["The x-coordinates are all 3", "x = 3"]],
  ["Where do the lines x = −3 and y = 2 cross?", { kind: "pts", ans: [[-3, 2]], label: "Point (like (1, 4))" }, "The point is on both lines.", ["x-coordinate −3 and y-coordinate 2", "(−3, 2)"]],
  ["Write the equation of the line through (−2, −2), (1, 1) and (3, 3).", E("y = x"), "Compare each x-coordinate with its y-coordinate.", ["Each y-coordinate is the same as the x-coordinate", "y = x"]]
];
NOTES.M797.g = [["The line x = 2 is [?vertical].", "The line y = 2 is [?horizontal].", "The x-axis is the line [?y = 0|y=0]."], ["vertical", "horizontal", "y = 0", "x = 0"]];
NOTES.M932.t = [
  ["Complete the table of values to draw y = x + 4 for x from −2 to 2.", YS(["−2", "−1", "0", "1", "2"], [2, 3, 4, 5, 6]), "Add 4 to each x value.", ["−2 + 4 = 2, −1 + 4 = 3, 0 + 4 = 4, 1 + 4 = 5, 2 + 4 = 6"]],
  ["Complete the table of values to draw y = 4x for x from −1 to 2.", YS(["−1", "0", "1", "2"], [-4, 0, 4, 8]), "Multiply each x value by 4.", ["4 × −1 = −4, 4 × 0 = 0, 4 × 1 = 4, 4 × 2 = 8"]],
  ["Make a table of values for y = 3x + 2.", YS(["−1", "0", "1", "2"], [-1, 2, 5, 8]), "Multiply by 3, then add 2.", ["When x = −1: 3 × −1 + 2 = −1", "When x = 0: 2, x = 1: 5, x = 2: 8"]],
  ["Make a table of values for y = 3x − 4.", YS(["0", "1", "2", "3"], [-4, -1, 2, 5]), "Multiply by 3, then subtract 4.", ["When x = 1: 3 × 1 − 4 = −1", "x = 0: −4, x = 2: 2, x = 3: 5"]],
  ["Make a table of values for y = −3x + 1.", YS(["−1", "0", "1", "2"], [4, 1, -2, -5]), "−3 × −1 = +3.", ["When x = −1: −3 × −1 + 1 = 3 + 1 = 4", "x = 0: 1, x = 1: −2, x = 2: −5"]]
];
NOTES.M932.g = [["To draw a straight-line graph, make a [?table] of values, plot the points and join them with a [?ruler|straight line]."], ["table", "ruler", "curve"]];
NOTES.M544.t = [
  ["Find the equation of this line.", E("y = x − 2"), "How far up for 1 across? Where does it cross the y-axis?", ["Gradient: 1", "y-intercept: −2", "y = x − 2"], { svg: G([[1, -2, "", 0]], { pts: [[0, -2, "(0, −2)", 8, 14]], x0: -3, x1: 5, y0: -4, y1: 4, label: "A line with gradient 1 crossing the y-axis at (0, −2)." }) }],
  ["A line goes through (0, 0) and (3, 12). Find its equation.", E("y = 4x"), "Gradient = up ÷ across.", ["Up 12, across 3: gradient = 12 ÷ 3 = 4", "It goes through the origin, so c = 0", "y = 4x"]],
  ["Find the equation of this line.", E("y = 2x + 3"), "From (0, 3) to (1, 5): up 2, across 1.", ["Gradient: 2 ÷ 1 = 2", "y-intercept: 3", "y = 2x + 3"], { svg: G([[2, 3]], { pts: [[0, 3, "(0, 3)", -8, -12], [1, 5, "(1, 5)", 10, 4]], x0: -3, x1: 3, y0: -4, y1: 8, label: "A line through (0, 3) and (1, 5)." }) }],
  ["A line goes through (0, −1) and (2, 5). Find its equation.", E("y = 3x − 1"), "Up 6, across 2.", ["Up 6, across 2: gradient = 6 ÷ 2 = 3", "y-intercept: −1", "y = 3x − 1"]],
  ["Find the equation of this line.", E("y = −3x + 4"), "The line slopes down, so the gradient is negative.", ["Down 3, across 1: gradient = −3", "y-intercept: 4", "y = −3x + 4"], { svg: G([[-3, 4]], { pts: [[0, 4, "(0, 4)", 8, -10], [1, 1, "(1, 1)", 8, -8]], x0: -2, x1: 4, y0: -3, y1: 8, label: "A line sloping down through (0, 4) and (1, 1)." }) }]
];
NOTES.M544.g = [["In y = 5x + 2, the gradient is [?5] and the y-intercept is [?2].", "A line that slopes down has a [?negative] gradient."], ["5", "2", "negative", "positive"]];
})();
