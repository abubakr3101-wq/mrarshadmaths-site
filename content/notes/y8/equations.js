// Year 8 Autumn: Solving equations. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, defs, path, arc, rectDim, pieLab } = window.D;

// Polygon with a label beside each side (pushed outwards from the centre). labs[i] labels side pts[i] → pts[i+1].
function shape(pts, labs, label, o = {}) {
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  let s = poly(pts, { fill: "#fff" });
  pts.forEach((p, i) => {
    if (!labs[i]) return;
    const q = pts[(i + 1) % pts.length], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    let nx = -(q[1] - p[1]), ny = q[0] - p[0]; const L = Math.hypot(nx, ny); nx /= L; ny /= L;
    if (nx * (mx - cx) + ny * (my - cy) < 0) { nx = -nx; ny = -ny; }
    const d = o.d || 16, x = mx + nx * d, y = my + ny * d;
    s += t(x, y, labs[i], { size: 16, a: Math.abs(nx) > 0.7 ? (nx > 0 ? "start" : "end") : "middle" });
  });
  if (o.inner) s += t(cx, cy, o.inner, { size: 16, b: true });
  const W = o.W || Math.max(...pts.map(p => p[0])) + 90, H = o.H || Math.max(...pts.map(p => p[1])) + 30;
  return svg(W, H, s, label, W).replace('class="dg"', 'class="dg big"');
}

// Function machine: input → box → box → output.
function machine(input, ops, output, label) {
  const bw = 78, gap = 34, x0 = 40; let s = defs, x = x0;
  s += t(16, 30, input, { size: 18, b: true });
  ops.forEach(op => { s += path(`M${x - 6},30 L${x + gap - 4},30`, { arrow: true }); x += gap; s += `<rect x="${x}" y="8" width="${bw}" height="44" rx="6" fill="#fff" stroke="#17223b" stroke-width="2"/>` + t(x + bw / 2, 30, op, { size: 18 }); x += bw; });
  s += path(`M${x + 4},30 L${x + gap},30`, { arrow: true }) + t(x + gap + 10, 30, output, { size: 18, b: true, a: "start" });
  const W = x + gap + 50;
  return svg(W, 60, s, label, W);
}

// Two angles on a straight line, split by a ray.
function lineAngles(l1, l2, label, split = 65) {
  const cx = 170, cy = 110, R = 130, a = split;
  const Rr = Math.min(R, (cy - 6) / Math.sin(a * Math.PI / 180)); // keep the ray inside the picture
  let s = ln(cx - R, cy, cx + R, cy) + ln(cx, cy, cx + Rr * Math.cos(a * Math.PI / 180), cy - Rr * Math.sin(a * Math.PI / 180));
  s += arc(cx, cy, 26, 0, a, { w: 1.6 }) + arc(cx, cy, 34, a, 180, { w: 1.6 });
  s += t(cx + 62 * Math.cos(a / 2 * Math.PI / 180), cy - 50 * Math.sin(a / 2 * Math.PI / 180) - 6, l1, { size: 16, a: "start" });
  s += t(cx + 62 * Math.cos((a + 180) / 2 * Math.PI / 180), cy - 62 * Math.sin((a + 180) / 2 * Math.PI / 180), l2, { size: 16 });
  return svg(340, 125, s, label, 340);
}

// Rectangle with all four sides labelled (for opposite sides being equal).
const rect4 = (top, right, bottom, left, label, sq) => shape(sq ? [[70, 30], [210, 30], [210, 170], [70, 170]] : [[70, 30], [290, 30], [290, 140], [70, 140]], [top, right, bottom, left], label, { W: sq ? 300 : 380, H: sq ? 200 : 168 });

NOTES.M401 = {
  notes: [
    { h: "Undo in reverse order" },
    { p: "In {x + 5/4} = 7, x has had 5 added, then been divided by 4. To solve it, undo these in reverse order: **multiply by 4 first**, then subtract 5." },
    { svg: machine("x", ["+ 5", "÷ 4"], "7", "x goes through add 5, then divide by 4, giving 7."), cap: "Work backwards from 7: × 4 gives 28, then − 5 gives 23." },
    { ex: { q: "Solve {x + 5/4} = 7", w: ["× 4: x + 5 = 28", "− 5: **x = 23**"] } },
    { ex: { q: "Solve {x − 6/3} = 4", w: ["× 3: x − 6 = 12", "+ 6: **x = 18**"] } },
    { ex: { q: "Solve 3 = {w + 14/2}", w: ["× 2: 6 = w + 14", "− 14: **w = −8**"] } },
    { ex: { q: "Solve 2 = {20 − t/5}", w: ["× 5: 10 = 20 − t", "+ t: 10 + t = 20", "− 10: **t = 10**"] } },
    { h: "An extra term outside the fraction" },
    { p: "Get the fraction on its own first, then multiply." },
    { ex: { q: "Solve {x + 4/5} + 9 = 12", w: ["− 9: {x + 4/5} = 3", "× 5: x + 4 = 15", "− 4: **x = 11**"] } },
    { ex: { q: "Solve {2h − 3/4} = 5, giving your answer as a decimal.", w: ["× 4: 2h − 3 = 20", "+ 3: 2h = 23", "÷ 2: **h = 11.5**"] } },
    { tip: "Multiply the whole of the other side. In {x + 4/3} = 6, x + 4 = 18, not 2. Check by putting your answer back in." }
  ],
  sheet: {
    title: "Solving Equations with Fractions",
    intro: "Undo each operation in reverse order. Check your answers.",
    toolkit: ["{x + a/b} = c: multiply both sides by b first, then subtract a", "{x + a/b} + d = c: subtract d first, then multiply by b"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "{x + 2/3} = 5", a: "x = 13" },
        { q: "{x + 7/4} = 6", a: "x = 17" },
        { q: "{x − 3/2} = 9", a: "x = 21" },
        { q: "{x − 8/5} = 2", a: "x = 18" },
        { q: "{y + 10/3} = 2", a: "y = −4", w: ["y + 10 = 6"] },
        { q: "4 = {k + 9/2}", a: "k = −1", w: ["8 = k + 9"] },
        { q: "3 = {15 − t/2}", a: "t = 9", w: ["6 = 15 − t"] },
        { q: "6 = {40 − m/5}", a: "m = 10", w: ["30 = 40 − m"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Equation", "After the first step", "Solution"], rows: [
        { cells: ["{x + 6/2} + 4 = 9", null, null], ans: [null, "{x + 6/2} = 5", "x = 4"] },
        { cells: ["{x − 1/3} − 2 = 5", null, null], ans: [null, "{x − 1/3} = 7", "x = 22"] },
        { cells: ["{2x + 1/5} = 3", null, null], ans: [null, "2x + 1 = 15", "x = 7"] },
        { cells: ["{3x − 4/2} = 7", null, null], ans: [null, "3x − 4 = 14", "x = 6"] },
        { cells: ["{2x + 3/4} = 6", null, null], ans: [null, "2x + 3 = 24", "x = 10.5"] }
      ] } },
      { name: "Section C – Applying it", note: "Write an equation, then solve it.", qs: [
        { q: "Write an equation for this function machine. Find x.", svg: machine("x", ["+ 5", "÷ 3"], "8", "x goes through add 5, then divide by 3, giving 8."), a: "{x + 5/3} = 8, so x = 19", w: ["x + 5 = 24"] },
        { q: "I add 7 to my number, then divide by 4. The answer is 5. What is my number?", a: "13", w: ["{x + 7/4} = 5", "x + 7 = 20"] },
        { q: "Four friends share the cost of a meal and a £6 tip equally. They each pay £15. How much did the meal cost?", a: "£54", w: ["{m + 6/4} = 15", "m + 6 = 60"] },
        { q: "The mean of x and 12 is 17. Find x.", a: "x = 22", w: ["{x + 12/2} = 17", "x + 12 = 34"] }
      ] },
      { name: "Section D – Harder equations", note: "Give answers as decimals where needed.", cols: true, qs: [
        { q: "{2x − 5/4} = 3", a: "x = 8.5", w: ["2x − 5 = 12", "2x = 17"] },
        { q: "{4x + 3/6} = 2", a: "x = 2.25", w: ["4x + 3 = 12", "4x = 9"] },
        { q: "1 = {x + 9/5}", a: "x = −4", w: ["5 = x + 9"] },
        { q: "{x + 3/2} − 7 = −2", a: "x = 7", w: ["{x + 3/2} = 5", "x + 3 = 10"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve {x + 4/3} = 6", lines: ["x + 4 = 6 ÷ 3", "x + 4 = 2", "x = −2"], a: "x = 14", w: ["Undo ÷ 3 by multiplying by 3, not dividing", "x + 4 = 18"] },
        { q: "Solve {x − 2/4} + 3 = 7", lines: ["x − 2 + 3 = 28", "x + 1 = 28", "x = 27"], a: "x = 18", w: ["Subtract 3 first: {x − 2/4} = 4", "Then × 4: x − 2 = 16"] }
      ] }
    ],
    ext: { qs: [
      { q: "The mean of three numbers x, 8 and 13 is 11. Find x.", a: "x = 12", w: ["{x + 21/3} = 11", "x + 21 = 33"] },
      { q: "The area of this triangle is 30 cm². Find x.", svg: shape([[40, 170], [250, 170], [110, 40]], [], "A triangle with base 12 cm and perpendicular height x + 1 cm.", { W: 290, H: 200 }).replace("</svg>", `<line x1="110" y1="40" x2="110" y2="170" stroke="#17223b" stroke-width="1.6" stroke-dasharray="5 4"/><text x="145" y="188" font-size="16" text-anchor="middle" fill="#17223b" dominant-baseline="middle">12 cm</text><text x="116" y="110" font-size="16" text-anchor="start" fill="#17223b" dominant-baseline="middle">x + 1 cm</text></svg>`), a: "x = 4", w: ["Area = {12(x + 1)/2} = 30", "12(x + 1) = 60", "x + 1 = 5"] },
      { q: "Solve {3x + 2/4} = {x + 9/2}", a: "x = 16", w: ["Multiply both sides by 4: 3x + 2 = 2(x + 9)", "3x + 2 = 2x + 18"] },
      { q: "This function machine gives an output of 1.4. Find the input.", svg: machine("x", ["× 2", "− 3", "÷ 5"], "1.4", "x goes through multiply by 2, subtract 3, divide by 5, giving 1.4."), a: "x = 5", w: ["{2x − 3/5} = 1.4", "2x − 3 = 7", "2x = 10"] }
    ] }
  }
};

NOTES.M902 = {
  notes: [
    { h: "Two ways to start" },
    { p: "You can **expand the bracket** first, or **divide both sides** by the number outside the bracket. Dividing is quicker when it goes exactly." },
    { ex: { q: "Solve 4(y + 3) = 36 by expanding the bracket.", w: ["4y + 12 = 36", "− 12: 4y = 24", "÷ 4: **y = 6**"] } },
    { ex: { q: "Solve 5(x − 4) = 35 by dividing first.", w: ["÷ 5: x − 4 = 7", "+ 4: **x = 11**"] } },
    { ex: { q: "Solve 2(3a − 4) = 10", w: ["Expand: 6a − 8 = 10", "+ 8: 6a = 18", "÷ 6: **a = 3**"] } },
    { ex: { q: "Solve 47 = 5(2t + 3), giving your answer as a decimal.", w: ["Expand: 47 = 10t + 15", "− 15: 32 = 10t", "÷ 10: **t = 3.2**"] } },
    { h: "Brackets and another term" },
    { p: "Expand the bracket, then **collect like terms** before solving." },
    { ex: { q: "Solve 2(x + 7) + 5x = 0", w: ["Expand: 2x + 14 + 5x = 0", "Collect: 7x + 14 = 0", "− 14: 7x = −14", "÷ 7: **x = −2**"] } },
    { svg: rectDim({ w: 200, h: 70, top: "x + 5", side: "3" }, "A rectangle 3 by x + 5."), cap: "If this rectangle has area 24, then 3(x + 5) = 24, so x + 5 = 8 and x = 3." },
    { tip: "Multiply everything inside the bracket: 3(x + 4) = 3x + 12, not 3x + 4." }
  ],
  sheet: {
    title: "Solving Equations with Brackets",
    intro: "Expand the bracket or divide first, then solve.",
    toolkit: ["a(x + b) = ax + ab   e.g. 3(x − 2) = 3x − 6", "Collect like terms before you solve"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "3(x + 2) = 21", a: "x = 5" },
        { q: "5(y + 1) = 40", a: "y = 7" },
        { q: "2(x − 6) = 14", a: "x = 13" },
        { q: "6(m − 3) = 30", a: "m = 8" },
        { q: "4(2a + 1) = 36", a: "a = 4", w: ["2a + 1 = 9"] },
        { q: "3(2b − 5) = 9", a: "b = 4", w: ["2b − 5 = 3"] },
        { q: "2(5c − 3) = 14", a: "c = 2", w: ["10c − 6 = 14"] },
        { q: "7(x + 4) = 21", a: "x = −1", w: ["x + 4 = 3"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Equation", "Expanded", "Solution"], rows: [
        { cells: ["3(x + 4) = 27", null, null], ans: [null, "3x + 12 = 27", "x = 5"] },
        { cells: ["4(x − 5) = 8", null, null], ans: [null, "4x − 20 = 8", "x = 7"] },
        { cells: ["5(2x + 1) = 45", null, null], ans: [null, "10x + 5 = 45", "x = 4"] },
        { cells: ["2(4x − 3) = 22", null, null], ans: [null, "8x − 6 = 22", "x = 3.5"] },
        { cells: ["6(x + 2) = 9", null, null], ans: [null, "6x + 12 = 9", "x = −0.5"] }
      ] } },
      { name: "Section C – Applying it", note: "Write an equation, then solve it.", qs: [
        { q: "The area of this rectangle is 36 cm². Find x.", svg: rectDim({ w: 200, h: 80, top: "x + 3 cm", side: "4 cm" }, "A rectangle 4 cm by x + 3 cm."), a: "x = 6", w: ["4(x + 3) = 36", "x + 3 = 9"] },
        { q: "I add 5 to my number, then multiply by 3. The answer is 39. What is my number?", a: "8", w: ["3(x + 5) = 39", "x + 5 = 13"] },
        { q: "Three friends each buy a ticket costing £x and a £2 programme. They pay £45 in total. How much is one ticket?", a: "£13", w: ["3(x + 2) = 45", "x + 2 = 15"] },
        { q: "Solve 41 = 5(2t + 3), giving your answer as a decimal.", a: "t = 2.6", w: ["41 = 10t + 15", "26 = 10t"] }
      ] },
      { name: "Section D – Collecting like terms", cols: true, qs: [
        { q: "3(x + 5) + 2x = 5", a: "x = −2", w: ["5x + 15 = 5", "5x = −10"] },
        { q: "4(x − 2) + x = 17", a: "x = 5", w: ["5x − 8 = 17", "5x = 25"] },
        { q: "2(x + 9) + 4x = 6", a: "x = −2", w: ["6x + 18 = 6", "6x = −12"] },
        { q: "33 = 4(2x + 3)", a: "x = 2.625", w: ["33 = 8x + 12", "21 = 8x"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve 3(x + 4) = 18", lines: ["3x + 4 = 18", "3x = 14", "x = 4.67"], a: "x = 2", w: ["The 4 was not multiplied by 3: 3x + 12 = 18", "3x = 6"] },
        { q: "Solve 2(x − 3) = 10", lines: ["2x − 6 = 10", "2x = 4", "x = 2"], a: "x = 8", w: ["To undo − 6, add 6 to both sides: 2x = 16"] }
      ] }
    ],
    ext: { qs: [
      { q: "The area of this rectangle is 45 cm². Find x, then find the perimeter of the rectangle.", svg: rectDim({ w: 220, h: 80, top: "2x − 1 cm", side: "5 cm" }, "A rectangle 5 cm by 2x − 1 cm."), a: "x = 5, perimeter = 28 cm", w: ["5(2x − 1) = 45", "2x − 1 = 9, 2x = 10", "Length = 9 cm, perimeter = 9 + 5 + 9 + 5"] },
      { q: "Solve 3(x + 4) = 2(x + 9)", a: "x = 6", w: ["3x + 12 = 2x + 18", "x = 6"] },
      { q: "Show that 4(2x + 5) − 3(x + 2) = 5x + 14. Use this to solve 4(2x + 5) − 3(x + 2) = 29.", a: "x = 3", w: ["8x + 20 − 3x − 6 = 5x + 14", "5x + 14 = 29", "5x = 15"] },
      { q: "This isosceles triangle has a perimeter of 42 cm. Find x.", svg: shape([[50, 180], [230, 180], [140, 30]], ["x cm", "2(x + 3) cm", "2(x + 3) cm"], "An isosceles triangle with base x cm and two equal sides of 2(x + 3) cm.", { W: 340, H: 205 }), a: "x = 6", w: ["2(x + 3) + 2(x + 3) + x = 42", "2x + 6 + 2x + 6 + x = 42", "5x + 12 = 42", "5x = 30"] }
    ] }
  }
};

NOTES.M387 = {
  notes: [
    { h: "The unknown on the bottom" },
    { p: "When x is in the denominator, **multiply both sides by x** to bring it to the top. Then solve as normal." },
    { ex: { q: "Solve {20/k} = 4", w: ["× k: 20 = 4k", "÷ 4: **k = 5**"] } },
    { ex: { q: "Solve {37/2x} = 5, giving your answer as a decimal.", w: ["× 2x: 37 = 10x", "÷ 10: **x = 3.7**"] } },
    { h: "An extra term" },
    { p: "Get the fraction on its own first." },
    { ex: { q: "Solve {36/h} − 4 = 6, giving your answer as a decimal.", w: ["+ 4: {36/h} = 10", "× h: 36 = 10h", "÷ 10: **h = 3.6**"] } },
    { ex: { q: "Solve 12 = {24/3x} + 10", w: ["− 10: 2 = {24/3x}", "× 3x: 6x = 24", "÷ 6: **x = 4**"] } },
    { tip: "Check by putting the answer back in: {20/5} = 4, which is correct. A common mistake is multiplying 20 × 4 instead of dividing." }
  ],
  sheet: {
    title: "Equations with the Unknown in the Denominator",
    intro: "Get the fraction on its own, then multiply both sides by the denominator.",
    toolkit: ["{a/x} = c, so a = cx and x = {a/c}", "{a/bx} = c, so a = bcx"],
    sections: [
      { name: "Section A – Fluency", note: "Give answers as decimals where needed.", cols: true, qs: [
        { q: "{24/x} = 6", a: "x = 4" },
        { q: "{35/y} = 7", a: "y = 5" },
        { q: "{18/m} = 3", a: "m = 6" },
        { q: "{50/k} = 10", a: "k = 5" },
        { q: "{9/x} = 2", a: "x = 4.5", w: ["9 = 2x"] },
        { q: "{21/2x} = 3", a: "x = 3.5", w: ["21 = 6x"] },
        { q: "{45/5x} = 3", a: "x = 3", w: ["45 = 15x"] },
        { q: "{26/4x} = 5", a: "x = 1.3", w: ["26 = 20x"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Equation", "Fraction on its own", "Solution"], rows: [
        { cells: ["{28/x} + 3 = 10", null, null], ans: [null, "{28/x} = 7", "x = 4"] },
        { cells: ["{45/x} − 4 = 5", null, null], ans: [null, "{45/x} = 9", "x = 5"] },
        { cells: ["{16/x} − 2 = 3", null, null], ans: [null, "{16/x} = 5", "x = 3.2"] },
        { cells: ["9 = {30/2x} + 6", null, null], ans: [null, "{30/2x} = 3", "x = 5"] },
        { cells: ["15 = {42/3x} + 8", null, null], ans: [null, "{42/3x} = 7", "x = 2"] }
      ] } },
      { name: "Section C – Applying it", note: "Write an equation, then solve it.", qs: [
        { q: "A 60 m rope is cut into n equal pieces. Each piece is 7.5 m long. Find n.", a: "n = 8", w: ["{60/n} = 7.5", "60 = 7.5n"] },
        { q: "This rectangle has an area of 48 cm² and a width of x cm. Its length is 6 cm. Find x.", svg: rectDim({ w: 180, h: 100, top: "6 cm", side: "x cm" }, "A rectangle with length 6 cm and width x cm."), a: "x = 8", w: ["{48/x} = 6", "48 = 6x"] },
        { q: "A car travels 150 km in t hours at an average speed of 60 km/h. Find t.", a: "t = 2.5 hours", w: ["{150/t} = 60", "150 = 60t"] },
        { q: "I divide 36 by my number, then add 5. The answer is 14. What is my number?", a: "4", w: ["{36/x} + 5 = 14", "{36/x} = 9"] }
      ] },
      { name: "Section D – Harder equations", cols: true, qs: [
        { q: "{7/x} = 0.5", a: "x = 14", w: ["7 = 0.5x"] },
        { q: "3 = {5/x} + 1", a: "x = 2.5", w: ["{5/x} = 2", "5 = 2x"] },
        { q: "{20/x + 1} = 4", a: "x = 4", w: ["20 = 4(x + 1)", "x + 1 = 5"] },
        { q: "{9/4x} − 1 = 2", a: "x = 0.75", w: ["{9/4x} = 3", "9 = 12x"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve {24/x} = 3", lines: ["x = 3 × 24", "x = 72"], a: "x = 8", w: ["Multiplying by x gives 24 = 3x", "Then divide by 3"] },
        { q: "Solve {30/x} − 1 = 5", lines: ["{30/x} = 4", "x = 7.5"], a: "x = 5", w: ["To undo − 1, add 1: {30/x} = 6", "30 = 6x"] }
      ] }
    ],
    ext: { qs: [
      { q: "A pizza is cut into n equal slices. The angle of each slice is 45°. Write and solve an equation to find n.", svg: pieLab(Array.from({ length: 8 }, (_, i) => ({ deg: 45, lab: i === 0 ? "45°" : "" })), { r: 80, pad: 30, size: 15 }, "A circle cut into equal slices, one marked 45 degrees."), a: "n = 8", w: ["{360/n} = 45", "360 = 45n"] },
      { q: "Solve {12/x} = {18/x + 2}", a: "x = 4", w: ["12(x + 2) = 18x", "12x + 24 = 18x", "24 = 6x"] },
      { q: "Show that x = 1.2 is the solution of 7 = {18/5x} + 4.", a: "{18/6} + 4 = 7, so x = 1.2 is correct", w: ["5 × 1.2 = 6", "18 ÷ 6 = 3", "3 + 4 = 7"] },
      { q: "Each exterior angle of a regular polygon is 24°. The exterior angles add up to 360°. How many sides does the polygon have?", a: "15 sides", w: ["{360/n} = 24", "360 = 24n"] }
    ] }
  }
};

NOTES.M554 = {
  notes: [
    { h: "Unknowns on both sides" },
    { p: "Get all the letters on one side first. It is easiest to move the **smaller** amount of x so you keep a positive number of x." },
    { steps: ["Add or subtract an x term so the letters are on one side only.", "Add or subtract numbers so the numbers are on the other side.", "Divide to find x."] },
    { ex: { q: "Solve 20 − 3p = 2p", w: ["+ 3p: 20 = 5p", "÷ 5: **p = 4**"] } },
    { ex: { q: "Solve 21 + 4c = 7c", w: ["− 4c: 21 = 3c", "÷ 3: **c = 7**"] } },
    { ex: { q: "Solve 8n = 5n − 18", w: ["− 5n: 3n = −18", "÷ 3: **n = −6**"] } },
    { ex: { q: "Solve 3y + 7 = 7y − 13", w: ["− 3y: 7 = 4y − 13", "+ 13: 20 = 4y", "÷ 4: **y = 5**"] } },
    { ex: { q: "Solve 11 − 3x = 19 − 7x", w: ["+ 7x: 11 + 4x = 19", "− 11: 4x = 8", "÷ 4: **x = 2**"] } },
    { tip: "Do the same to both sides. Moving 2x from one side means subtracting 2x from both sides, not adding it to the other side." }
  ],
  sheet: {
    title: "Equations with the Unknown on Both Sides",
    intro: "Collect the letters on one side and the numbers on the other.",
    toolkit: ["Remove the smaller x term from both sides first", "Then add or subtract the numbers, then divide"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "12 − x = 3x", a: "x = 3", w: ["12 = 4x"] },
        { q: "24 − 2a = 4a", a: "a = 4", w: ["24 = 6a"] },
        { q: "15 + 2b = 5b", a: "b = 5", w: ["15 = 3b"] },
        { q: "28 + 3m = 7m", a: "m = 7", w: ["28 = 4m"] },
        { q: "6n = 2n − 20", a: "n = −5", w: ["4n = −20"] },
        { q: "9k = 4k − 35", a: "k = −7", w: ["5k = −35"] },
        { q: "5x + 2 = 3x + 10", a: "x = 4", w: ["2x + 2 = 10"] },
        { q: "7y − 4 = 3y + 16", a: "y = 5", w: ["4y − 4 = 16"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Equation", "After collecting the x terms", "Solution"], rows: [
        { cells: ["4x + 5 = 2x + 17", null, null], ans: [null, "2x + 5 = 17", "x = 6"] },
        { cells: ["6x − 3 = 2x + 25", null, null], ans: [null, "4x − 3 = 25", "x = 7"] },
        { cells: ["10 − 2x = 3x − 15", null, null], ans: [null, "10 = 5x − 15", "x = 5"] },
        { cells: ["8x + 1 = 3x − 14", null, null], ans: [null, "5x + 1 = −14", "x = −3"] },
        { cells: ["9 − 4x = 21 − 7x", null, null], ans: [null, "9 + 3x = 21", "x = 4"] }
      ] } },
      { name: "Section C – Applying it", note: "Write an equation, then solve it.", qs: [
        { q: "This shape is a rectangle. Find x.", svg: rect4("3x + 2", "", "5x − 6", "", "A rectangle with top side 3x + 2 and bottom side 5x − 6."), a: "x = 4", w: ["Opposite sides are equal: 3x + 2 = 5x − 6", "8 = 2x"] },
        { q: "This shape is a square. Find x, then find the length of one side.", svg: rect4("2x + 7", "4x − 1", "", "", "A square with top side 2x + 7 and right side 4x − 1.", true), a: "x = 4, side = 15", w: ["2x + 7 = 4x − 1", "8 = 2x", "2 × 4 + 7 = 15"] },
        { q: "I multiply my number by 5 and subtract 8. I get the same answer when I multiply my number by 3 and add 6. What is my number?", a: "7", w: ["5x − 8 = 3x + 6", "2x = 14"] },
        { q: "Phone plan A costs £15 plus £2 per GB. Plan B costs £5 plus £4 per GB. For how many GB do the plans cost the same?", a: "5 GB", w: ["15 + 2g = 5 + 4g", "10 = 2g"] }
      ] },
      { name: "Section D – Harder equations", cols: true, qs: [
        { q: "2(x + 5) = 4x − 2", a: "x = 6", w: ["2x + 10 = 4x − 2", "12 = 2x"] },
        { q: "7 − 2x = 1 − 5x", a: "x = −2", w: ["7 + 3x = 1", "3x = −6"] },
        { q: "3x + 4.5 = x + 8", a: "x = 1.75", w: ["2x = 3.5"] },
        { q: "5(x − 1) = 2(x + 8)", a: "x = 7", w: ["5x − 5 = 2x + 16", "3x = 21"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve 5x + 3 = 2x + 15", lines: ["7x + 3 = 15", "7x = 12", "x = 1.71"], a: "x = 4", w: ["2x must be subtracted from both sides, not added", "3x + 3 = 15, 3x = 12"] },
        { q: "Solve 4x = 7x − 9", lines: ["4x − 7x = −9", "−3x = −9", "x = −3"], a: "x = 3", w: ["−9 ÷ −3 = 3, not −3"] }
      ] }
    ],
    ext: { qs: [
      { q: "This triangle is isosceles. The two marked sides are equal. Find x, then find the perimeter.", svg: shape([[50, 180], [250, 180], [150, 30]], ["2x", "5x − 7", "3x + 1"], "An isosceles triangle with equal sides 3x + 1 and 5x − 7, and base 2x.", { W: 350, H: 205 }), a: "x = 4, perimeter = 34", w: ["3x + 1 = 5x − 7, so 8 = 2x", "Sides: 13, 13 and 8"] },
      { q: "This shape is a square. Find its area.", svg: rect4("4x − 3", "", "", "2x + 5", "A square with top side 4x − 3 and left side 2x + 5.", true), a: "169", w: ["4x − 3 = 2x + 5, so x = 4", "Side = 13, area = 13 × 13"] },
      { q: "Two vertically opposite angles are 3x + 20 and 5x − 30 degrees. Find the size of each angle.", a: "95°", w: ["Vertically opposite angles are equal: 3x + 20 = 5x − 30", "50 = 2x, x = 25", "3 × 25 + 20"] },
      { q: "Sam is three times as old as Ali. In 10 years' time, Sam will be twice as old as Ali. How old is Ali now?", a: "10", w: ["Ali = a, Sam = 3a", "3a + 10 = 2(a + 10)", "3a + 10 = 2a + 20"] }
    ] }
  }
};

NOTES.M957 = {
  notes: [
    { h: "Writing your own equation" },
    { steps: ["Choose a letter for the unknown.", "Write the information as an equation.", "Solve it, and answer the question that was asked."] },
    { ex: { q: "Ben had x stickers. He gave away 18 and has 7 left. Write an equation and find x.", w: ["x − 18 = 7", "**x = 25** stickers"] } },
    { ex: { q: "I think of a number, triple it and subtract 8. The answer is 13. Find my number.", w: ["3x − 8 = 13", "3x = 21", "**x = 7**"] } },
    { ex: { q: "A gym costs £25 to join and £6 per visit. Ella has spent £115. How many visits has she made?", w: ["25 + 6v = 115", "6v = 90", "**v = 15** visits"] } },
    { h: "Shapes" },
    { svg: shape([[40, 160], [260, 160], [150, 30]], ["2x", "x + 2", "x + 4"], "A triangle with sides x + 4, 2x and x + 2.", { W: 330, H: 185 }), cap: "Perimeter: add all the sides." },
    { ex: { q: "The perimeter of the triangle above is 30 cm. Find x.", w: ["x + 4 + 2x + x + 2 = 30", "4x + 6 = 30", "4x = 24", "**x = 6**"] } },
    { ex: { q: "Ria is m years old. Her sister is 11. Her brother is three times Ria's age. Their ages add up to 35. How old is Ria?", w: ["m + 11 + 3m = 35", "4m + 11 = 35", "4m = 24", "**6 years old**"] } },
    { ex: { q: "A rectangle is 4 cm by (x − 2) cm. Its area is 24 cm². Find x.", w: ["4(x − 2) = 24", "x − 2 = 6", "**x = 8**"] } },
    { ex: { q: "A function machine adds 4, then divides by 6. The output is 3. Find the input.", w: ["{x + 4/6} = 3", "x + 4 = 18", "**x = 14**"] } },
    { svg: lineAngles("3x − 5", "2x + 10", "Two angles on a straight line: 3x − 5 and 2x + 10."), cap: "Angles on a straight line add up to 180°." },
    { ex: { q: "Find the size of the larger angle in the diagram above.", w: ["2x + 10 + 3x − 5 = 180", "5x + 5 = 180, so x = 35", "2 × 35 + 10 = 80° and 3 × 35 − 5 = 100°", "Larger angle: **100°**"] } },
    { ex: { q: "A rectangle has opposite sides 5x − 3 and 2x + 9. Find x.", w: ["Opposite sides are equal: 5x − 3 = 2x + 9", "3x = 12", "**x = 4**"] } },
    { tip: "Answer the question asked. If it asks for an angle, substitute x back in: x = 35 is not the angle." }
  ],
  sheet: {
    title: "Constructing and Solving Equations",
    intro: "Write an equation for each problem, then solve it.",
    toolkit: ["Choose a letter, write the equation, solve it, then answer the question", "Angles on a straight line = 180°   Opposite sides of a rectangle are equal"],
    sections: [
      { name: "Section A – Fluency", qs: [
        { q: "Kim had x sweets. She ate 9 and has 15 left. Write an equation and find x.", a: "x − 9 = 15, x = 24" },
        { q: "I think of a number, double it and add 7. The answer is 31. What is my number?", a: "2x + 7 = 31, x = 12" },
        { q: "I think of a number, multiply it by 4 and subtract 6. The answer is 26. What is my number?", a: "4x − 6 = 26, x = 8" },
        { q: "Ali had £x. He spent £12.50 and has £7.50 left. How much did he have?", a: "x − 12.50 = 7.50, £20" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Description", "Write the equation", "Solve to find x"], rows: [
        { cells: ["I add 11 to x and get 30", null, null], ans: [null, "x + 11 = 30", "19"] },
        { cells: ["I multiply x by 5, then subtract 4 to get 26", null, null], ans: [null, "5x − 4 = 26", "6"] },
        { cells: ["I subtract 3 from x, then multiply by 4 to get 20", null, null], ans: [null, "4(x − 3) = 20", "8"] },
        { cells: ["I add 9 to x, then divide by 2 to get 10", null, null], ans: [null, "{x + 9/2} = 10", "11"] },
        { cells: ["I divide x by 3, then add 5 to get 12", null, null], ans: [null, "{x/3} + 5 = 12", "21"] }
      ] } },
      { name: "Section C – Shapes and diagrams", qs: [
        { q: "The perimeter of this triangle is 40 cm. Find x.", svg: shape([[40, 160], [260, 160], [130, 30]], ["2x", "x + 5", "x + 3"], "A triangle with sides x + 3, 2x and x + 5.", { W: 330, H: 185 }), a: "x = 8", w: ["4x + 8 = 40", "4x = 32"] },
        { q: "The area of this rectangle is 45 cm². Find x.", svg: rectDim({ w: 200, h: 80, top: "x + 4 cm", side: "5 cm" }, "A rectangle 5 cm by x + 4 cm."), a: "x = 5", w: ["5(x + 4) = 45", "x + 4 = 9"] },
        { q: "Write an equation for this function machine. Find x.", svg: machine("x", ["− 3", "÷ 4"], "6", "x goes through subtract 3, then divide by 4, giving 6."), a: "{x − 3/4} = 6, x = 27", w: ["x − 3 = 24"] },
        { q: "Find the size of the smaller angle.", svg: lineAngles("2x + 10", "x + 20", "Two angles on a straight line: 2x + 10 and x + 20.", 70), a: "70°", w: ["x + 20 + 2x + 10 = 180", "3x + 30 = 180, x = 50", "Angles: 70° and 110°"] }
      ] },
      { name: "Section D – Harder problems", qs: [
        { q: "A taxi charges £3.50 plus £1.75 per mile. A journey costs £22.75. How many miles was it?", a: "11 miles", w: ["3.50 + 1.75m = 22.75", "1.75m = 19.25"] },
        { q: "Sam is t years old. His brother is twice his age. His cousin is 9. Their ages add up to 39. How old is Sam?", a: "10", w: ["t + 2t + 9 = 39", "3t = 30"] },
        { q: "This shape is a rectangle. Find x.", svg: rect4("4x − 1", "", "2x + 7", "", "A rectangle with top side 4x − 1 and bottom side 2x + 7."), a: "x = 4", w: ["4x − 1 = 2x + 7", "2x = 8"] },
        { q: "This shape is a square. Find its perimeter.", svg: rect4("3x + 2", "5x − 4", "", "", "A square with top side 3x + 2 and right side 5x − 4.", true), a: "44", w: ["3x + 2 = 5x − 4, so x = 3", "Side = 11, perimeter = 4 × 11"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "I think of a number, add 4, then multiply by 3. The answer is 27. What is my number?", lines: ["x + 4 × 3 = 27", "x + 12 = 27", "x = 15"], a: "5", w: ["The add 4 happens first, so a bracket is needed: 3(x + 4) = 27", "x + 4 = 9"] },
        { q: "A rectangle is (x + 3) cm long and x cm wide. Its perimeter is 26 cm. Find x.", lines: ["x + 3 + x = 26", "2x = 23", "x = 11.5"], a: "x = 5", w: ["A rectangle has four sides: x + 3 + x + x + 3 + x = 26", "4x + 6 = 26"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find the size of the largest angle in this triangle.", svg: shape([[40, 170], [280, 170], [90, 40]], [], "A triangle with angles x, 2x and 3x.", { W: 320, H: 195 }).replace("</svg>", `<text x="72" y="155" font-size="16" fill="#17223b" dominant-baseline="middle">2x</text><text x="232" y="158" font-size="16" fill="#17223b" dominant-baseline="middle">x</text><text x="93" y="72" font-size="16" fill="#17223b" dominant-baseline="middle">3x</text></svg>`), a: "90°", w: ["x + 2x + 3x = 180", "6x = 180, x = 30", "3 × 30"] },
      { q: "The angles in a quadrilateral are x + 10, 2x, 3x − 20 and 2x + 50 degrees. Find each angle.", a: "50°, 80°, 100° and 130°", w: ["Angles in a quadrilateral add up to 360°", "8x + 40 = 360, x = 40"] },
      { q: "Three consecutive whole numbers add up to 96. Find the numbers.", a: "31, 32 and 33", w: ["n + (n + 1) + (n + 2) = 96", "3n + 3 = 96, n = 31"] },
      { q: "Rectangles A and B have the same perimeter. Find x, then show that B has the larger area.", svg: shape([[20, 40], [180, 40], [180, 100], [20, 100]], ["2x", "3", "", ""], "Rectangle A: 2x by 3.", { W: 230, H: 120, inner: "A" }) + shape([[20, 30], [100, 30], [100, 190], [20, 190]], ["x", "9", "", ""], "Rectangle B: x by 9.", { W: 150, H: 210, inner: "B" }), a: "x = 6; A = 36, B = 54", w: ["Perimeter A = 4x + 6, perimeter B = 2x + 18", "4x + 6 = 2x + 18, so x = 6", "A: 12 × 3 = 36, B: 6 × 9 = 54"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8E = { shape, machine, lineAngles, rect4 };

// ---------- Your turn and Fill in the gaps ----------
const X = v => ({ pre: v + " =" });
NOTES.M401.t = [
  ["Solve ~{x + 3/5} = 6~", 27, "Multiply both sides by 5 first.", ["x + 3 = 30", "x = 27"], X("x")],
  ["Solve ~{x − 4/2} = 9~", 22, "Multiply both sides by 2 first.", ["x − 4 = 18", "x = 22"], X("x")],
  ["Solve ~4 = {w + 15/3}~", -3, "Multiply both sides by 3.", ["12 = w + 15", "w = −3"], X("w")],
  ["Solve ~3 = {18 − t/4}~", 6, "Multiply both sides by 4, then add t.", ["12 = 18 − t", "12 + t = 18", "t = 6"], X("t")],
  ["Solve ~{x + 2/3} + 5 = 9~", 10, "Subtract 5 first.", ["{x + 2/3} = 4", "x + 2 = 12", "x = 10"], X("x")],
  ["Solve ~{2h + 1/4} = 6~, giving your answer as a decimal.", 11.5, "× 4, − 1, ÷ 2.", ["2h + 1 = 24", "2h = 23", "h = 11.5"], X("h")]
];
NOTES.M401.g = [["To solve {x/3} = 5, [?multiply] both sides by 3.", "If {x + 1/2} = 4, then x + 1 = [?8]."], ["multiply", "divide", "8", "2"]];
NOTES.M902.t = [
  ["Solve 3(y + 4) = 27 by expanding the bracket.", 5, "3y + 12 = 27.", ["3y + 12 = 27", "3y = 15", "y = 5"], X("y")],
  ["Solve 6(x − 2) = 42 by dividing first.", 9, "Divide both sides by 6.", ["x − 2 = 7", "x = 9"], X("x")],
  ["Solve 4(2a − 3) = 20.", 4, "Expand: 8a − 12 = 20.", ["8a − 12 = 20", "8a = 32", "a = 4"], X("a")],
  ["Solve 53 = 5(2t + 3), giving your answer as a decimal.", 3.8, "Expand: 53 = 10t + 15.", ["38 = 10t", "t = 3.8"], X("t")],
  ["Solve 3(x + 5) + 2x = 0.", -3, "Expand, then collect the x terms.", ["3x + 15 + 2x = 0", "5x + 15 = 0", "5x = −15", "x = −3"], X("x")]
];
NOTES.M902.g = [["5(x + 2) = 5x + [?10]", "To solve 2(x + 1) = 8, you can [?divide] both sides by 2 first."], ["10", "divide", "multiply"]];
NOTES.M554.t = [
  ["Solve 24 − 5p = 3p.", 3, "Add 5p to both sides.", ["24 = 8p", "p = 3"], X("p")],
  ["Solve 18 + 3c = 9c.", 3, "Subtract 3c from both sides.", ["18 = 6c", "c = 3"], X("c")],
  ["Solve 7n = 3n − 20.", -5, "Subtract 3n from both sides.", ["4n = −20", "n = −5"], X("n")],
  ["Solve 2y + 9 = 5y − 6.", 5, "Subtract 2y, then add 6.", ["9 = 3y − 6", "15 = 3y", "y = 5"], X("y")],
  ["Solve 13 − 2x = 25 − 6x.", 3, "Add 6x to both sides.", ["13 + 4x = 25", "4x = 12", "x = 3"], X("x")]
];
NOTES.M554.g = [["To solve 5x = 2x + 9, first [?subtract] 2x from both sides.", "Then 3x = 9, so x = [?3]."], ["subtract", "add", "3"]];
NOTES.M387.t = [
  ["Solve ~{30/k} = 6~", 5, "Multiply both sides by k.", ["30 = 6k", "k = 5"], X("k")],
  ["Solve ~{43/2x} = 5~, giving your answer as a decimal.", 4.3, "Multiply both sides by 2x.", ["43 = 10x", "x = 4.3"], X("x")],
  ["Solve ~{27/h} − 3 = 7~, giving your answer as a decimal.", 2.7, "Add 3 first.", ["{27/h} = 10", "27 = 10h", "h = 2.7"], X("h")],
  ["Solve ~14 = {40/4x} + 9~", 2, "Subtract 9 first.", ["5 = {40/4x}", "20x = 40", "x = 2"], X("x")]
];
NOTES.M387.g = [["To solve {12/x} = 3, multiply both sides by [?x].", "Then 12 = 3x, so x = [?4]."], ["x", "3", "4"]];
NOTES.M957.t = [
  ["Kim had x sweets. She ate 9 and has 14 left. Find x.", 23, "x − 9 = 14.", ["x − 9 = 14", "x = 23"], X("x")],
  ["I think of a number, multiply it by 4 and add 5. The answer is 33. Find my number.", 7, "4x + 5 = 33.", ["4x = 28", "x = 7"]],
  ["A taxi costs £3 plus £2 per mile. A journey cost £27. How many miles was it?", 12, "3 + 2m = 27.", ["2m = 24", "m = 12 miles"], { u: "miles" }],
  ["A triangle has sides x + 5, 3x and x − 1 cm. Its perimeter is 34 cm. Find x.", 6, "Add the sides and set equal to 34.", ["5x + 4 = 34", "5x = 30", "x = 6"], X("x")],
  ["Sam is y years old. His brother is 9. His mum is four times Sam's age. Their ages add up to 59. How old is Sam?", 10, "y + 9 + 4y = 59.", ["5y + 9 = 59", "5y = 50", "y = 10"], { u: "years old" }],
  ["A rectangle is 5 cm by (x + 3) cm. Its area is 45 cm². Find x.", 6, "5(x + 3) = 45.", ["x + 3 = 9", "x = 6"], X("x")],
  ["A function machine subtracts 3, then divides by 4. The output is 5. Find the input.", 23, "{x − 3/4} = 5.", ["x − 3 = 20", "x = 23"]],
  ["Two angles on a straight line are 3x + 15 and 2x + 15. Find the larger angle.", 105, "They add to 180°.", ["5x + 30 = 180", "x = 30", "3 × 30 + 15 = 105° and 2 × 30 + 15 = 75°", "105°"], { u: "°" }],
  ["A rectangle has opposite sides 4x − 5 and x + 10. Find x.", 5, "Opposite sides are equal.", ["4x − 5 = x + 10", "3x = 15", "x = 5"], X("x")]
];
NOTES.M957.g = [["\"I think of a number and double it\" is written as [?2x|2n].", "Always answer the [?question] asked: if it asks for an angle, substitute x back in."], ["2x", "x + 2", "question"]];
})();
