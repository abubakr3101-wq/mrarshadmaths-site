// Year 8 Accelerated notes, Autumn term. One set of notes per subtopic, in Mr Arshad's order.
// Y8ANOTES[topic id][section letter] = blocks (same blocks as the KS3 notes: h, p, key, list, steps, svg, table, ex, tip).
window.Y8ANOTES = window.Y8ANOTES || {};
(() => {
const N = window.Y8ANOTES;
const { plot, svg, t, ln, poly, path, dot, INK, PEN } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');
const FILL = "rgba(29,78,216,0.12)";

// Sketch of a curve on plain axes. o: {xa, xb, sx, W, H, ox}. pts: [[x, y, label, dx, dy]]
function sk(f, o, pts = [], label) {
  const W = o.W || 300, H = o.H || 230, ox = o.ox ?? W / 2, sx = o.sx || 22;
  let lo = 0, hi = 0; for (let i = 0; i <= 120; i++) { const v = f(o.xa + i * (o.xb - o.xa) / 120); lo = Math.min(lo, v); hi = Math.max(hi, v); }
  const sy = (H - 50) / (hi - lo), oy = 26 + hi * sy;
  let d = "", first = true;
  for (let i = 0; i <= 120; i++) { const x = o.xa + i * (o.xb - o.xa) / 120, X = ox + x * sx, Y = oy - f(x) * sy;
    if (Y < 6 || Y > H - 6) { first = true; continue; } d += (first ? "M" : "L") + X.toFixed(1) + "," + Y.toFixed(1); first = false; }
  let s = ln(8, oy, W - 14, oy, { arrow: true }) + ln(ox, H - 4, ox, 10, { arrow: true }) + t(W - 6, oy + 15, "x", { size: 14 }) + t(ox + 10, 14, "y", { size: 14, a: "start" });
  s += path(d, { w: 2.6, c: PEN });
  pts.forEach(([x, y, l, dx = 6, dy = -12]) => { s += dot(ox + x * sx, oy - y * sy) + (l ? t(ox + x * sx + dx, oy - y * sy + dy, l, { size: 13, a: dx < 0 ? "end" : "start" }) : ""); });
  return svg(W, H, s, label, W);
}
// A grid graph. g: {x0, x1, y0, y1, u}. draw(P)
const G = (g, draw, label) => big(plot({ xmin: g.x0, xmax: g.x1, ymin: g.y0, ymax: g.y1, u: g.u || 26, ux: g.ux, uy: g.uy, xstep: g.xs || 1, ystep: g.ys || 1 }, draw, label));

/* ======================= QUADRATICS ======================= */
const quadFig = G({ x0: -7, x1: 1, y0: -8, y1: 4, u: 24 }, P => P.fn(x => (x + 3) ** 2 - 7, -5.8, -0.2) + P.pt(-3, -7, "(−3, −7)", { dx: 8, dy: 4 }),
  "Graph of y = (x + 3)² − 7, a U shape with its lowest point at (−3, −7).");
const skA = sk(x => x * x - 2 * x - 8, { xa: -3, xb: 5, sx: 26, ox: 110, W: 320 }, [[-2, 0, "(−2, 0)", -6, -12], [4, 0, "(4, 0)", 6, -12], [0, -8, "(0, −8)", -8, 2], [1, -9, "(1, −9)", 10, 8]],
  "Sketch of y = x² − 2x − 8: a U shape crossing the x-axis at −2 and 4, the y-axis at −8, lowest point (1, −9).");
const skB = sk(x => -x * x + 4 * x + 5, { xa: -1.8, xb: 5.8, sx: 26, ox: 90, W: 320 }, [[-1, 0, "(−1, 0)", -6, 14], [5, 0, "(5, 0)", 6, 14], [0, 5, "(0, 5)", -8, 0], [2, 9, "(2, 9)", 8, 0]],
  "Sketch of y = −x² + 4x + 5: an upside-down U crossing the x-axis at −1 and 5, the y-axis at 5, highest point (2, 9).");

N.quadratics = {
  a: [
    { h: "What factorising means" },
    { p: "Factorising is the opposite of expanding. ~(x + 3)(x + 4)~ expands to ~x² + 7x + 12~, so ~x² + 7x + 12~ factorises to ~(x + 3)(x + 4)~." },
    { key: "x² + bx + c = (x + p)(x + q), where **p × q = c** and **p + q = b**" },
    { ex: { q: "Factorise ~x² + 7x + 12~", w: ["Two numbers that multiply to 12 and add to 7: **3 and 4**", "= **(x + 3)(x + 4)**"] } },
    { ex: { q: "Factorise ~x² − 2x − 15~", w: ["Multiply to −15 and add to −2: **3 and −5**", "= **(x + 3)(x − 5)**"] } },
    { h: "Difference of two squares" },
    { key: "x² − a² = (x + a)(x − a)" },
    { ex: { q: "Factorise ~x² − 49~", w: ["49 = 7²", "= **(x + 7)(x − 7)**"] } },
    { h: "Solving by factorising" },
    { p: "Make one side 0 and factorise. If two brackets multiply to 0, one of them must be 0." },
    { ex: { q: "Solve ~x² + x = 20~", w: ["~x² + x − 20 = 0~", "~(x + 5)(x − 4) = 0~", "**x = −5 or x = 4**"] } },
    { h: "In context" },
    { ex: { q: "A rectangle is x cm wide and (x + 3) cm long. Its area is 40 cm². Find its width.", w: ["~x(x + 3) = 40~", "~x² + 3x − 40 = 0~", "~(x + 8)(x − 5) = 0~", "x = −8 or x = 5. A length cannot be negative, so the width is **5 cm**."] } },
    { tip: "Check by expanding your brackets. When c is negative, the two numbers have different signs. In context, reject answers that make no sense, like a negative length." }
  ],
  b: [
    { h: "When x² has a number in front" },
    { p: "For ~ax² + bx + c~, find two numbers that **multiply to a × c** and **add to b**. Use them to split the middle term, then factorise in pairs." },
    { ex: { q: "Factorise ~2x² + 7x + 3~", w: ["a × c = 2 × 3 = 6. Multiply to 6 and add to 7: **6 and 1**", "~2x² + 6x + x + 3~", "~2x(x + 3) + 1(x + 3)~", "= **(2x + 1)(x + 3)**"] } },
    { ex: { q: "Factorise ~3x² − 10x − 8~", w: ["a × c = −24. Multiply to −24 and add to −10: **−12 and 2**", "~3x² − 12x + 2x − 8~", "~3x(x − 4) + 2(x − 4)~", "= **(3x + 2)(x − 4)**"] } },
    { h: "Take out a common factor first" },
    { ex: { q: "Factorise fully ~4x² − 12x + 8~", w: ["~4(x² − 3x + 2)~", "= **4(x − 1)(x − 2)**"] } },
    { h: "Solving" },
    { ex: { q: "Solve ~2x² + 7x + 3 = 0~", w: ["~(2x + 1)(x + 3) = 0~", "~2x + 1 = 0~ gives ~x = −{1/2}~", "~x + 3 = 0~ gives ~x = −3~", "**x = −{1/2} or x = −3**"] } },
    { ex: { q: "A triangle has base (2x + 1) cm and height x cm. Its area is 14 cm². Find x.", w: ["~{1/2}x(2x + 1) = 14~", "~2x² + x = 28~", "~2x² + x − 28 = 0~", "a × c = −56: 8 and −7", "~(2x − 7)(x + 4) = 0~", "**x = 3.5** (x = −4 is not a length)"] } },
    { tip: "The pair of numbers must multiply to **a × c**, not just c. Always expand your answer to check it." }
  ],
  c: [
    { h: "Completing the square" },
    { p: "Write a quadratic as a squared bracket plus a number. Halve the x number to get the bracket, then take away what the bracket adds." },
    { key: ["x² + bx + c = (x + {b/2})² − ({b/2})² + c"] },
    { ex: { q: "Write ~x² + 6x + 2~ in the form ~(x + p)² + q~", w: ["Half of 6 is 3", "~(x + 3)² = x² + 6x + 9~, which is 9 too many with the +2 still to add", "~(x + 3)² − 9 + 2~", "= **(x + 3)² − 7**"] } },
    { ex: { q: "Write ~x² − 10x + 30~ in the form ~(x + p)² + q~", w: ["Half of −10 is −5", "~(x − 5)² − 25 + 30~", "= **(x − 5)² + 5**"] } },
    { h: "Finding the turning point" },
    { key: "y = (x + p)² + q has turning point (−p, q)" },
    { p: "A squared bracket is never negative, so the smallest value of ~(x + 3)² − 7~ is −7, when x = −3." },
    { svg: quadFig, cap: "y = x² + 6x + 2 = (x + 3)² − 7. Turning point (−3, −7)." },
    { ex: { q: "Find the turning point of ~y = x² − 10x + 30~", w: ["~y = (x − 5)² + 5~", "Turning point **(5, 5)**. The minimum value of y is 5."] } },
    { h: "When a is not 1" },
    { ex: { q: "Write ~2x² + 12x + 5~ in the form ~a(x + b)² + c~", w: ["Take the 2 out of the x terms: ~2(x² + 6x) + 5~", "~2[(x + 3)² − 9] + 5~", "~2(x + 3)² − 18 + 5~", "= **2(x + 3)² − 13**. Turning point (−3, −13)"] } },
    { h: "Solving by completing the square" },
    { ex: { q: "Solve ~x² + 6x + 2 = 0~. Leave your answer in surd form.", w: ["~(x + 3)² − 7 = 0~", "~(x + 3)² = 7~", "~x + 3 = ±√7~", "**x = −3 ± √7**"] } },
    { tip: "The turning point has the **opposite sign** to the number in the bracket: (x − 5)² gives x = 5. Remember the ± when you square root." }
  ],
  d: [
    { h: "The quadratic formula" },
    { p: "Use it when a quadratic will not factorise, or when the question asks for decimals or surds." },
    { key: "For ax² + bx + c = 0:   x = {−b ± √(b² − 4ac)/2a}" },
    { steps: ["Make one side 0 and write down a, b and c, with their signs.", "Work out ~b² − 4ac~ first.", "Put everything into the formula. Work out the + answer and the − answer."] },
    { ex: { q: "Solve ~2x² + 5x − 4 = 0~. Give your answers to 2 decimal places.", w: ["a = 2, b = 5, c = −4", "~b² − 4ac = 25 − 4 × 2 × (−4) = 25 + 32 = 57~", "~x = {−5 ± √57/4}~", "~x = {−5 + 7.5498…/4}~ = 0.6374…, ~x = {−5 − 7.5498…/4}~ = −3.1374…", "**x = 0.64 or x = −3.14**"] } },
    { ex: { q: "Solve ~x² − 6x + 4 = 0~. Give your answers in surd form.", w: ["a = 1, b = −6, c = 4", "~b² − 4ac = (−6)² − 16 = 20~", "~x = {6 ± √20/2}~", "√20 = 2√5, so ~x = {6 ± 2√5/2}~", "**x = 3 ± √5**"] } },
    { h: "In context" },
    { ex: { q: "A ball is thrown. Its height after t seconds is ~h = 2 + 15t − 5t²~ metres. When does it hit the ground?", w: ["It hits the ground when h = 0: ~−5t² + 15t + 2 = 0~", "Multiply by −1: ~5t² − 15t − 2 = 0~", "~b² − 4ac = 225 + 40 = 265~", "~t = {15 ± √265/10}~ = 3.127… or −0.127…", "Time cannot be negative, so **t = 3.13 seconds** (3 s.f.)"] } },
    { tip: "Careful with negative b: −b is then positive, and b² is always positive, e.g. (−6)² = 36. Divide the **whole** top line by 2a." }
  ],
  e: [
    { h: "What to show on a sketch" },
    { p: "A sketch does not need a grid, but it must show the right shape and the important points, with their coordinates." },
    { steps: ["**Shape:** +x² gives a U shape. −x² gives an upside-down ∩ shape.", "**y-intercept:** put x = 0.", "**Roots:** put y = 0 and solve (factorise, or use the formula).", "**Turning point:** halfway between the roots, or complete the square."] },
    { ex: { q: "Sketch ~y = x² − 2x − 8~", svg: skA, w: ["U shape. When x = 0, y = −8", "~x² − 2x − 8 = 0~ gives ~(x − 4)(x + 2) = 0~, so x = −2 or x = 4", "Halfway between −2 and 4 is x = 1. y = 1 − 2 − 8 = −9", "Turning point **(1, −9)**"] } },
    { ex: { q: "Sketch ~y = −x² + 4x + 5~", svg: skB, w: ["∩ shape. When x = 0, y = 5", "~−x² + 4x + 5 = 0~ gives ~x² − 4x − 5 = 0~, so ~(x − 5)(x + 1) = 0~: x = −1 or x = 5", "Halfway is x = 2. y = −4 + 8 + 5 = 9", "Turning point **(2, 9)**, a maximum"] } },
    { h: "From completed square form" },
    { ex: { q: "Sketch ~y = (x − 3)² + 2~", w: ["Turning point (3, 2), a minimum", "x = 0: y = 9 + 2 = 11", "The lowest point is above the x-axis, so the curve has **no roots**"] } },
    { h: "In context" },
    { ex: { q: "The path of a ball is ~h = 6t − t²~. Sketch it and find the greatest height.", w: ["~h = t(6 − t)~: h = 0 when t = 0 and t = 6", "∩ shape. The top is halfway: t = 3, h = 18 − 9 = 9", "Greatest height **9 m**, after 3 seconds"] } },
    { tip: "Label every point with coordinates. The curve is smooth and symmetrical about the line through the turning point. Never draw a sharp point at the bottom." }
  ]
};

/* ======================= PROPORTION ======================= */
// Three small graphs: y = kx, y = kx², y = k/x
const propPanels = (() => {
  const pw = 150, ph = 120; let s = "";
  const fs = [[x => 0.8 * x, "y = kx"], [x => 0.12 * x * x, "y = kx²"], [x => 1.6 / x, "y = {k/x}"]];
  fs.forEach(([f, lab], i) => {
    const gx = i * (pw + 26) + 14, oy = 20 + ph, ox = gx;
    s += ln(ox, oy, ox + pw, oy, { arrow: true }) + ln(ox, oy, ox, 18, { arrow: true });
    let d = "", first = true;
    for (let k = 1; k <= 100; k++) { const x = 0.05 + 4.6 * k / 100, y = f(x), X = ox + x * 30, Y = oy - y * 30;
      if (Y < 22) { first = true; continue; } d += (first ? "M" : "L") + X.toFixed(1) + "," + Y.toFixed(1); first = false; }
    s += path(d, { w: 2.6, c: PEN }) + t(ox + pw / 2, oy + 22, ["Direct: y = kx", "Direct: y = kx²", "Inverse: y = k ÷ x"][i], { size: 14 });
  });
  return big(svg(3 * (pw + 26) + 10, ph + 56, s, "Three graphs: y = kx is a straight line through the origin, y = kx² is a curve through the origin, y = k ÷ x is a curve that gets closer to both axes but never touches them.", 560));
})();
const propLine = G({ x0: 0, x1: 6, y0: 0, y1: 15, ux: 40, uy: 14, ys: 5 }, P => P.seg(0, 0, 6, 15) + P.pt(4, 10, "(4, 10)", { dx: -10, a: "end" }), "A straight line through the origin and the point (4, 10).");

N.proportion = {
  a: [
    { h: "Direct proportion" },
    { p: "Two amounts are in **direct proportion** if they go up at the same rate: double one and the other doubles. They are always in the same ratio." },
    { ex: { q: "5 kg of rice costs £8.40. How much do 8 kg cost?", w: ["1 kg costs £8.40 ÷ 5 = £1.68", "8 kg cost 8 × £1.68 = **£13.44**"] } },
    { h: "Inverse proportion" },
    { p: "Two amounts are in **inverse proportion** if one goes up as the other goes down at the same rate: double one and the other halves. Their **product stays the same**." },
    { ex: { q: "6 builders take 10 days to build a wall. How long would 4 builders take?", w: ["Total work = 6 × 10 = 60 builder-days", "4 builders: 60 ÷ 4 = **15 days**"] } },
    { ex: { q: "At 60 km/h a journey takes 3 hours. How long does it take at 45 km/h?", w: ["Distance = 60 × 3 = 180 km (this stays the same)", "180 ÷ 45 = **4 hours**"] } },
    { h: "Which one is it?" },
    { table: { head: ["Ask yourself", "Proportion"], rows: [["More of one means more of the other", "Direct: divide, then multiply"], ["More of one means less of the other, and the job stays the same", "Inverse: multiply to find the total, then divide"]] } },
    { ex: { q: "A recipe for 4 people uses 300 g of flour. 3 people share a cake that takes 2 hours to bake. Which of these are in proportion?", w: ["Flour and number of people: **direct** (more people, more flour)", "Baking time and number of people: **not in proportion** (the oven takes the same time)"] } },
    { tip: "Not everything is in proportion. Check that doubling one really doubles (or halves) the other before you use it." }
  ],
  b: [
    { h: "Writing proportion as an equation" },
    { table: { head: ["In words", "Equation"], rows: [["y is directly proportional to x", "y = kx"], ["y is directly proportional to x²", "y = kx²"], ["y is directly proportional to x³", "y = kx³"], ["y is directly proportional to √x", "y = k√x"], ["y is inversely proportional to x", "y = {k/x}"], ["y is inversely proportional to x²", "y = {k/x²}"]] } },
    { p: "k is the **constant of proportionality**. It is the same number for every pair of values." },
    { steps: ["Write the equation with k.", "Put in the pair of values you are given and solve for k.", "Write the formula with the value of k.", "Use the formula to answer the question."] },
    { ex: { q: "y is directly proportional to x². When x = 4, y = 48. Find y when x = 5, and x when y = 27.", w: ["~y = kx²~", "~48 = k × 16~, so ~k = 3~", "~y = 3x²~", "x = 5: y = 3 × 25 = **75**", "y = 27: ~3x² = 27~, ~x² = 9~, **x = 3** (or −3)"] } },
    { ex: { q: "F is inversely proportional to the square of d. When d = 3, F = 20. Find F when d = 6.", w: ["~F = {k/d²}~", "~20 = {k/9}~, so ~k = 180~", "~F = {180/d²}~", "d = 6: F = 180 ÷ 36 = **5**"] } },
    { ex: { q: "The mass of a ball bearing, m grams, is directly proportional to the cube of its radius, r cm. A ball of radius 2 cm has mass 64 g. Find the mass of a ball of radius 3 cm.", w: ["~m = kr³~", "~64 = 8k~, so ~k = 8~", "~m = 8r³~", "r = 3: m = 8 × 27 = **216 g**"] } },
    { tip: "Always find k first and write the full formula. Read carefully: \"the square of d\" means d², and \"the square root of d\" means √d." }
  ],
  c: [
    { h: "What happens when one amount changes" },
    { p: "Replace x with (multiplier × x) in the formula and see what y is multiplied by. k does not matter." },
    { table: { head: ["Formula", "x is doubled", "x is tripled"], rows: [["y = kx", "y × 2", "y × 3"], ["y = kx²", "y × 4", "y × 9"], ["y = kx³", "y × 8", "y × 27"], ["y = {k/x}", "y × {1/2}", "y × {1/3}"], ["y = {k/x²}", "y × {1/4}", "y × {1/9}"]] } },
    { ex: { q: "y is directly proportional to x². x is increased by 20%. Find the percentage increase in y.", w: ["x is multiplied by 1.2", "y is multiplied by 1.2² = 1.44", "**y increases by 44%**"] } },
    { ex: { q: "y is inversely proportional to x². x is increased by 25%. Find the percentage decrease in y.", w: ["x is multiplied by 1.25", "y is multiplied by ~{1/1.25²}~ = 0.64", "**y decreases by 36%**"] } },
    { ex: { q: "The time for a pendulum to swing, T, is directly proportional to the square root of its length, L. How must L change to double T?", w: ["~T = k√L~", "To double √L, L must be multiplied by 2² = 4", "**L must be 4 times as long** (an increase of 300%)"] } },
    { tip: "Use multipliers, not the percentage itself: a 20% increase is × 1.2, a 10% decrease is × 0.9. Square or cube the **multiplier**, not the percentage." }
  ],
  d: [
    { h: "The shapes of the graphs" },
    { svg: propPanels },
    { list: ["**y = kx** is a straight line through the origin (0, 0).", "**y = kx²** is a curve through the origin that gets steeper.", "**y = {k/x}** is a curve that gets closer and closer to both axes but **never touches them**. As x doubles, y halves."] },
    { h: "Using a graph" },
    { ex: { q: "The graph shows that y is directly proportional to x. Find a formula for y in terms of x.", svg: propLine, w: ["The line goes through (0, 0), so it is direct proportion: ~y = kx~", "Use the point (4, 10): ~10 = 4k~, so ~k = 2.5~", "**y = 2.5x**"] } },
    { ex: { q: "A graph of y against x is a curve. It passes through (1, 12), (2, 6) and (3, 4). What kind of proportion is it?", w: ["Check x × y: 1 × 12 = 12, 2 × 6 = 12, 3 × 4 = 12", "The product is always 12, so y is **inversely proportional** to x: ~y = {12/x}~"] } },
    { tip: "A straight line that does **not** go through the origin is not direct proportion. Test a curve: if x × y is always the same, it is inverse proportion." }
  ]
};

/* ======================= SIMILARITY AND CONGRUENCE ======================= */
const tri = (pts, labs, o = {}) => poly(pts, { fill: o.fill || FILL, c: INK, w: 2 }) + (labs || []).map(([x, y, s]) => t(x, y, s, { size: 14 })).join("");
const congFig = big(svg(560, 170,
  tri([[20, 140], [170, 140], [60, 30]], [[95, 156, "7 cm"], [16, 82, "5 cm"], [130, 80, "8 cm"]]) +
  tri([[380, 30], [530, 30], [490, 140]], [[455, 16, "7 cm"], [528, 88, "5 cm"], [418, 92, "8 cm"]]) +
  t(275, 90, "SSS", { size: 18, b: true, c: PEN }),
  "Two triangles with sides 5 cm, 7 cm and 8 cm. The second is rotated. They are congruent by SSS.", 560));
const simFig = big(svg(500, 210,
  tri([[50, 185], [146, 185], [50, 113]], [[98, 199, "4 cm"], [28, 149, "3 cm"], [112, 140, "5 cm"]]) +
  tri([[230, 185], [470, 185], [230, 5]], [[350, 199, "10 cm"], [216, 95, "x"], [362, 85, "y"]]),
  "A small right-angled triangle with sides 3, 4 and 5 cm, and a similar larger triangle with base 10 cm and unknown sides x and y.", 500));
const parFig = big(svg(330, 230,
  poly([[165, 15], [20, 215], [310, 215]], { fill: FILL, w: 2 }) + ln(92, 115, 238, 115, { w: 2.4, c: PEN }) +
  t(165, 8, "A", { size: 15, b: true }) + t(84, 112, "D", { size: 15, b: true, a: "end" }) + t(246, 112, "E", { size: 15, b: true, a: "start" }) + t(10, 220, "B", { size: 15, b: true, a: "end" }) + t(320, 220, "C", { size: 15, b: true, a: "start" }) +
  t(118, 58, "4 cm", { size: 13, a: "end" }) + t(48, 160, "6 cm", { size: 13, a: "end" }) + t(165, 104, "5 cm", { size: 13 }),
  "Triangle ABC with D on AB and E on AC. DE is parallel to BC. AD = 4 cm, DB = 6 cm, DE = 5 cm.", 330));
const hourFig = big(svg(330, 200,
  ln(30, 20, 300, 180, { w: 2 }) + ln(30, 180, 300, 20, { w: 2 }) + ln(30, 20, 30, 180, { w: 2.4, c: PEN }) + ln(300, 20, 300, 180, { w: 2.4, c: PEN }) +
  t(20, 16, "A", { size: 15, b: true, a: "end" }) + t(20, 186, "B", { size: 15, b: true, a: "end" }) + t(310, 16, "D", { size: 15, b: true, a: "start" }) + t(310, 186, "C", { size: 15, b: true, a: "start" }) + t(165, 82, "X", { size: 15, b: true }) +
  t(84, 40, "4 cm", { size: 13 }) + t(240, 40, "6 cm", { size: 13 }) + t(18, 100, "5 cm", { size: 13, a: "end" }),
  "Lines AC and BD cross at X. AB is parallel to DC. AX = 4 cm, XC = 6 cm, AB = 5 cm.", 330));
const frustFig = big(svg(300, 240, (() => {
  const cx = 150, top = 16, by = 210, R = 110, cy = by, ry = 18, h = by - top, cut = top + h / 3, r = R / 3;
  return path(`M${cx - R},${by} L${cx},${top} L${cx + R},${by}`, { w: 2 }) +
    `<ellipse cx="${cx}" cy="${by}" rx="${R}" ry="${ry}" fill="${FILL}" stroke="${INK}" stroke-width="2"/>` +
    `<ellipse cx="${cx}" cy="${cut}" rx="${r}" ry="${ry / 3}" fill="none" stroke="${PEN}" stroke-width="2.2" stroke-dasharray="5 4"/>` +
    ln(cx, top, cx, by, { dash: "4 4", w: 1.4 }) + ln(cx, by, cx + R, by, { dash: "4 4", w: 1.4 }) +
    t(cx + 6, (top + cut) / 2, "4 cm", { size: 13, a: "start" }) + t(cx - 6, (cut + by) / 2, "12 cm", { size: 13, a: "end" }) + t(cx + R / 2, by + 30, "6 cm", { size: 13 }) + t(cx + r + 6, cut, "cut", { size: 12, a: "start", c: PEN });
})(), "A cone of height 12 cm and base radius 6 cm, cut parallel to its base 4 cm from the top. The bottom part is a frustum.", 300));

N["similarity-congruence"] = {
  a: [
    { h: "What congruent means" },
    { p: "Two shapes are **congruent** if they are exactly the same shape **and** the same size. One may be rotated, reflected or translated, but all matching sides and angles are equal." },
    { h: "How to spot congruent triangles" },
    { p: "You do not need all six facts. Any one of these four conditions proves two triangles are congruent." },
    { table: { head: ["Condition", "What you need"], rows: [["SSS", "All three sides equal"], ["SAS", "Two sides and the angle **between** them"], ["ASA", "Two angles and a matching side"], ["RHS", "Right angle, hypotenuse and one other side"]] } },
    { svg: congFig },
    { tip: "AAA (three angles) is **not** enough: the triangles could be different sizes, so they are only similar. Two sides and an angle that is **not** between them is not enough either." },
    { ex: { q: "Triangle P has sides 6 cm and 9 cm with an angle of 40° between them. Triangle Q has sides 9 cm and 6 cm with an angle of 40° between them. Are they congruent?", w: ["Two sides and the included angle match", "**Yes, congruent by SAS**"] } },
    { ex: { q: "ABC is an isosceles triangle with AB = AC. M is the midpoint of BC. Prove that triangles ABM and ACM are congruent.", w: ["AB = AC (given)", "BM = CM (M is the midpoint)", "AM is shared by both triangles", "So triangles ABM and ACM are **congruent (SSS)**"] } },
    { tip: "In a proof, give a reason for every fact, then name the condition at the end." }
  ],
  b: [
    { h: "Similar shapes" },
    { p: "Two shapes are **similar** if one is an enlargement of the other. The angles are the same, and every length is multiplied by the same **scale factor**." },
    { key: "Length scale factor = {new length/matching old length}" },
    { svg: simFig },
    { ex: { q: "The two triangles are similar. Find x and y.", w: ["Matching sides: 4 cm and 10 cm", "Scale factor = 10 ÷ 4 = 2.5", "x = 3 × 2.5 = **7.5 cm**", "y = 5 × 2.5 = **12.5 cm**"] } },
    { ex: { q: "A photo 8 cm wide and 5 cm tall is enlarged to make a similar poster 60 cm wide. How tall is the poster?", w: ["Scale factor = 60 ÷ 8 = 7.5", "Height = 5 × 7.5 = **37.5 cm**"] } },
    { h: "Going the other way" },
    { ex: { q: "Two similar rectangles. The big one is 18 cm by 12 cm. The small one is 4 cm wide (matching the 12 cm side). Find its length.", w: ["Scale factor from big to small = 4 ÷ 12 = {1/3}", "Length = 18 × {1/3} = **6 cm**"] } },
    { tip: "Match the sides correctly: shortest with shortest, longest with longest. A shape may be turned round, so redraw it the same way up first. Angles do **not** change." }
  ],
  c: [
    { h: "Area and volume scale factors" },
    { p: "If lengths are multiplied by k, areas are multiplied by k² and volumes by k³." },
    { table: { head: ["Length scale factor", "Area scale factor", "Volume scale factor"], rows: [["k", "k²", "k³"], ["2", "4", "8"], ["3", "9", "27"], ["{3/2}", "{9/4}", "{27/8}"]] } },
    { ex: { q: "Two similar triangles have matching sides 3 cm and 5 cm. The small one has area 18 cm². Find the area of the large one.", w: ["Length scale factor = {5/3}", "Area scale factor = ({5/3})² = {25/9}", "Area = 18 × {25/9} = **50 cm²**"] } },
    { ex: { q: "Two similar bottles are 10 cm and 15 cm tall. The small one holds 400 ml. How much does the large one hold?", w: ["Length scale factor = 1.5", "Volume scale factor = 1.5³ = 3.375", "400 × 3.375 = **1350 ml**"] } },
    { h: "Working backwards" },
    { p: "Square root an area scale factor to get the length scale factor. Cube root a volume scale factor to get the length scale factor." },
    { ex: { q: "Two similar solids have surface areas 50 cm² and 200 cm². The small one has volume 30 cm³. Find the volume of the large one.", w: ["Area scale factor = 200 ÷ 50 = 4", "Length scale factor = √4 = 2", "Volume scale factor = 2³ = 8", "Volume = 30 × 8 = **240 cm³**"] } },
    { ex: { q: "Two similar cans have volumes 64 cm³ and 216 cm³. The small can is 8 cm tall. How tall is the large can?", w: ["Volume scale factor = {216/64} = {27/8}", "Length scale factor = cube root of {27/8} = {3/2}", "Height = 8 × 1.5 = **12 cm**"] } },
    { tip: "Always go through the **length** scale factor. Never multiply an area by the length scale factor." }
  ],
  d: [
    { h: "Parallel lines make similar triangles" },
    { p: "If DE is parallel to BC, triangle ADE is similar to triangle ABC. They share angle A, and the other angles are equal because they are **corresponding angles**." },
    { svg: parFig },
    { ex: { q: "DE is parallel to BC. AD = 4 cm, DB = 6 cm and DE = 5 cm. Find BC.", w: ["AB = 4 + 6 = 10 cm (use the **whole** side)", "Scale factor = 10 ÷ 4 = 2.5", "BC = 5 × 2.5 = **12.5 cm**"] } },
    { ex: { q: "DE is parallel to BC. AD = 6 cm, DE = 8 cm and BC = 12 cm. Find DB.", w: ["Scale factor = 12 ÷ 8 = 1.5", "AB = 6 × 1.5 = 9 cm", "DB = 9 − 6 = **3 cm**"] } },
    { h: "Crossing lines (an hourglass)" },
    { p: "If AB is parallel to DC and the lines cross at X, triangles ABX and CDX are similar: the angles at X are vertically opposite, and the others are alternate angles." },
    { svg: hourFig },
    { ex: { q: "AB is parallel to DC. AX = 4 cm, XC = 6 cm and AB = 5 cm. Find DC.", w: ["AX matches XC. Scale factor = 6 ÷ 4 = 1.5", "DC = 5 × 1.5 = **7.5 cm**"] } },
    { tip: "Redraw the two triangles separately, the same way round, and label the matching sides. Use the whole side AB, not just DB." }
  ],
  e: [
    { h: "Volume of a frustum" },
    { p: "A **frustum** is what is left when the top of a cone (or pyramid) is cut off parallel to the base. The part cut off is a small cone **similar** to the whole cone." },
    { key: ["Volume of a cone = {1/3}πr²h", "Volume of frustum = volume of big cone − volume of small cone"] },
    { svg: frustFig },
    { ex: { q: "A cone has height 12 cm and radius 6 cm. It is cut 4 cm from the top. Find the volume of the frustum.", w: ["Small cone: height 4 cm. Scale factor = 4 ÷ 12 = {1/3}, so radius = 2 cm", "Big cone: ~{1/3} × π × 36 × 12 = 144π~", "Small cone: ~{1/3} × π × 4 × 4 = {16/3}π~", "Frustum = ~144π − {16/3}π = {416/3}π~ = **435.6 cm³** (1 d.p.)"] } },
    { h: "A quicker way with scale factors" },
    { ex: { q: "Same cone. Use the volume scale factor.", w: ["Length scale factor from small to big = 3, so volume scale factor = 27", "Small cone = {1/27} of the big cone", "Frustum = {26/27} × 144π = **435.6 cm³**"] } },
    { h: "Difference between similar solids" },
    { ex: { q: "Two similar vases. The small one holds 54 ml. The large one is 1.5 times as tall. How much more does the large one hold?", w: ["Volume scale factor = 1.5³ = 3.375", "Large = 54 × 3.375 = 182.25 ml", "Difference = 182.25 − 54 = **128.25 ml**"] } },
    { tip: "Find the small cone's radius with the length scale factor before working out its volume. Keep π in until the last line." }
  ]
};

/* ======================= SEQUENCES ======================= */
N.sequences = {
  a: [
    { h: "Linear sequences" },
    { p: "In a **linear** (arithmetic) sequence the terms go up or down by the same amount each time. This is the **common difference**." },
    { ex: { q: "Find the next two terms: 7, 11, 15, 19, …", w: ["The difference is +4", "**23, 27**"] } },
    { ex: { q: "Find the next two terms: 12, 9.5, 7, 4.5, …", w: ["The difference is −2.5", "**2, −0.5**"] } },
    { h: "Term-to-term rule" },
    { p: "The **term-to-term rule** says how to get from one term to the next, e.g. \"start at 7 and add 4\"." },
    { h: "Missing terms" },
    { ex: { q: "Fill in the gaps: 5, □, □, 20", w: ["From 5 to 20 is 3 steps: 15 ÷ 3 = 5", "**5, 10, 15, 20**"] } },
    { ex: { q: "The 2nd term of a linear sequence is 11 and the 6th term is 31. Find the 1st term.", w: ["From the 2nd to the 6th term is 4 steps: 20 ÷ 4 = 5", "1st term = 11 − 5 = **6**"] } },
    { h: "Is it linear?" },
    { list: ["2, 6, 10, 14: **linear** (+4 each time)", "2, 4, 8, 16: **not** linear (× 2 each time, a geometric sequence)", "1, 4, 9, 16: **not** linear (the differences 3, 5, 7 change, a quadratic sequence)"] },
    { tip: "Count the **steps** between terms, not the terms: from the 2nd to the 6th term is 4 steps." }
  ],
  b: [
    { h: "The nth term" },
    { p: "The **nth term** is a rule that gives any term from its position n. For a linear sequence:" },
    { key: "nth term = (difference) × n + (the term before the first)" },
    { ex: { q: "Find the nth term of 7, 11, 15, 19, …", w: ["Difference = 4, so start with 4n", "4n gives 4, 8, 12, … We need 3 more each time", "nth term = **4n + 3**"] } },
    { ex: { q: "Find the nth term of 20, 17, 14, 11, …", w: ["Difference = −3, so start with −3n", "−3n gives −3, −6, −9, … We need 23 more", "nth term = **23 − 3n**"] } },
    { h: "Using the nth term" },
    { ex: { q: "The nth term is 4n + 3. Find the 50th term.", w: ["4 × 50 + 3 = **203**"] } },
    { ex: { q: "Is 100 a term of 4n + 3?", w: ["~4n + 3 = 100~", "~4n = 97~, n = 24.25", "n is not a whole number, so **100 is not a term**"] } },
    { ex: { q: "Find the first term of 9n − 5 that is greater than 291.", w: ["~9n − 5 > 291~", "~9n > 296~, n > 32.9", "n = 33: 9 × 33 − 5 = **292**"] } },
    { h: "Patterns" },
    { ex: { q: "Pattern 1 has 4 sticks, pattern 2 has 7, pattern 3 has 10. How many sticks are in pattern n? In pattern 45?", w: ["Difference 3: ~3n + 1~", "Pattern 45: 3 × 45 + 1 = **136 sticks**"] } },
    { tip: "Check your nth term by putting n = 1 and n = 2 in: you must get the first two terms." }
  ],
  c: [
    { h: "Quadratic sequences" },
    { p: "In a **quadratic** sequence the first differences change, but the **second differences** are the same. The nth term has an n² in it." },
    { ex: { q: "Is 3, 10, 21, 36, 55 quadratic?", table: { head: ["Term", "3", "10", "21", "36", "55"], rows: [["1st difference", "", "7", "11", "15", "19"], ["2nd difference", "", "", "4", "4", "4"]] }, w: ["The second difference is always 4, so **yes**"] } },
    { h: "Finding the nth term" },
    { steps: ["Find the second difference. The n² number is **half of it**.", "Take an² away from each term.", "Find the nth term of what is left (a linear sequence) and add it on."] },
    { ex: { q: "Find the nth term of 3, 10, 21, 36, 55", table: { head: ["n", "1", "2", "3", "4", "5"], rows: [["Term", "3", "10", "21", "36", "55"], ["2n²", "2", "8", "18", "32", "50"], ["Term − 2n²", "1", "2", "3", "4", "5"]] }, w: ["Second difference 4, so 2n²", "What is left is 1, 2, 3, 4, 5, which is n", "nth term = **2n² + n**"] } },
    { ex: { q: "Find the nth term of 2, 7, 14, 23, 34", w: ["Differences 5, 7, 9, 11. Second difference 2, so n²", "Term − n²: 1, 3, 5, 7, 9, which is 2n − 1", "nth term = **n² + 2n − 1**"] } },
    { h: "Using it" },
    { ex: { q: "Which term of n² + 2n − 1 is 98?", w: ["~n² + 2n − 1 = 98~", "~n² + 2n − 99 = 0~", "~(n + 11)(n − 9) = 0~", "n = 9 (n cannot be negative), so the **9th term**"] } },
    { tip: "The n² number is **half** the second difference, not the second difference itself. Check with n = 3." }
  ]
};

/* ======================= EQUATION OF A LINE ======================= */
const g1 = { x0: -3, x1: 4, y0: -5, y1: 7, u: 24 };
const lineA = G(g1, P => P.seg(-2, -5, 4, 7) + [-2, -1, 0, 1, 2, 3, 4].map(x => P.pt(x, 2 * x - 1)).join("") + P.text(3.2, 6.6, "y = 2x − 1", { size: 13, a: "end", c: PEN, b: true }), "Graph of y = 2x − 1, a straight line through (0, −1) and (3, 5).");
const lineHV = G({ x0: -4, x1: 4, y0: -3, y1: 4, u: 24 }, P => P.seg(-4, 3, 4, 3) + P.seg(-2, -3, -2, 4) + P.seg(-3, -3, 4, 4, { dash: "6 4" }) + P.text(3.9, 3.4, "y = 3", { size: 13, a: "end", c: PEN, b: true }) + P.text(-1.8, -2.6, "x = −2", { size: 13, a: "start", c: PEN, b: true }) + P.text(2.2, 1.6, "y = x", { size: 13, a: "start", c: PEN, b: true }),
  "The horizontal line y = 3, the vertical line x = −2 and the dashed diagonal line y = x.");
const gradFig = G({ x0: 0, x1: 6, y0: 0, y1: 12, u: 22, ys: 2 }, P => P.seg(0, 1, 5.5, 12) + P.pt(1, 3, "(1, 3)", { dx: -8, a: "end" }) + P.pt(5, 11, "(5, 11)", { dx: -8, a: "end" }) + P.seg(1, 3, 5, 3, { dash: "5 4", w: 1.6 }) + P.seg(5, 3, 5, 11, { dash: "5 4", w: 1.6 }) + P.text(3, 2.3, "across 4", { size: 12 }) + P.text(5.2, 7, "up 8", { size: 12, a: "start" }),
  "A line through (1, 3) and (5, 11). Across 4, up 8, so the gradient is 2.");
const eqFig = G({ x0: -2, x1: 4, y0: -4, y1: 6, u: 24 }, P => P.seg(-1, -4, 4, 6) + P.pt(0, -2, "(0, −2)", { dx: 8 }) + P.pt(3, 4, "(3, 4)", { dx: -8, a: "end" }), "A straight line crossing the y-axis at (0, −2) and passing through (3, 4).");
const perpFig = G({ x0: -1, x1: 9, y0: -1, y1: 9, u: 22 }, P => P.seg(2, 1, 6, 9) + P.seg(-0.5, 7.25, 9, 2.5, { c: INK }) + P.pt(2, 1, "A (2, 1)", { dx: 8, dy: 8 }) + P.pt(6, 9, "B (6, 9)", { dx: 8 }) + P.pt(4, 5, "M (4, 5)", { dx: 10, dy: -12 }),
  "Segment AB from (2, 1) to (6, 9) with midpoint M (4, 5). The perpendicular bisector crosses AB at M at right angles.");

N["equation-of-a-line"] = {
  a: [
    { h: "Straight-line graphs" },
    { p: "An equation like ~y = 2x − 1~ gives a straight line. Make a table of values, plot the points and join them with a ruler." },
    { ex: { q: "Draw the graph of ~y = 2x − 1~ for x from −2 to 4.", table: { head: ["x", "−2", "−1", "0", "1", "2", "3", "4"], rows: [["y", "−5", "−3", "−1", "1", "3", "5", "7"]] }, svg: lineA, w: ["x = −2: 2 × (−2) − 1 = −5"] } },
    { h: "Special lines" },
    { svg: lineHV },
    { list: ["**y = 3** is a horizontal line. Every point has y-coordinate 3.", "**x = −2** is a vertical line. Every point has x-coordinate −2.", "**y = x** goes diagonally through the origin."] },
    { h: "y = mx + c" },
    { key: "y = mx + c:   m is the gradient (steepness), c is where the line crosses the y-axis" },
    { ex: { q: "Write down the gradient and y-intercept of ~y = 5 − 3x~", w: ["~y = −3x + 5~", "Gradient **−3**, y-intercept **(0, 5)**"] } },
    { ex: { q: "Does the point (4, 9) lie on ~y = 3x − 2~?", w: ["x = 4: 3 × 4 − 2 = 10, not 9", "**No**"] } },
    { tip: "If one of your plotted points is not in line with the others, recheck that point. Rearrange to y = … before reading m and c." }
  ],
  b: [
    { h: "Gradient" },
    { p: "The **gradient** tells you how steep a line is: how far it goes up for every 1 across." },
    { key: "Gradient = {change in y/change in x} = {y₂ − y₁/x₂ − x₁}" },
    { svg: gradFig },
    { ex: { q: "Find the gradient of the line through (1, 3) and (5, 11).", w: ["~{11 − 3/5 − 1} = {8/4}~ = **2**"] } },
    { ex: { q: "Find the gradient of the line through (−2, 7) and (4, −2).", w: ["~{−2 − 7/4 − (−2)} = {−9/6}~ = **−{3/2}**"] } },
    { list: ["Up from left to right: **positive** gradient.", "Down from left to right: **negative** gradient.", "Horizontal: gradient **0**."] },
    { h: "From an equation" },
    { ex: { q: "Find the gradient of ~2y + 6x = 5~", w: ["~2y = −6x + 5~", "~y = −3x + {5/2}~", "Gradient = **−3**"] } },
    { h: "Using the gradient" },
    { ex: { q: "A (2, −3), B (5, k) and C (9, −24) lie on a straight line. Find k.", w: ["Gradient AC = {−24 − (−3)/9 − 2} = {−21/7} = −3", "From A to B is 3 across, so down 9: k = −3 − 9 = **−12**"] } },
    { tip: "Keep the same order on top and bottom: (y₂ − y₁) with (x₂ − x₁). Use brackets for negatives." }
  ],
  c: [
    { h: "Equation from a graph" },
    { steps: ["Read **c**: where the line crosses the y-axis.", "Find **m**: pick two points on the line where it crosses grid corners. Gradient = up ÷ across.", "Write y = mx + c."] },
    { ex: { q: "Find the equation of this line.", svg: eqFig, w: ["It crosses the y-axis at −2, so c = −2", "From (0, −2) to (3, 4): up 6, across 3. m = 6 ÷ 3 = 2", "**y = 2x − 2**"] } },
    { ex: { q: "A line goes down from (0, 6) to (4, 0). Find its equation.", w: ["c = 6", "Down 6, across 4: m = −{6/4} = −{3/2}", "**y = −{3/2}x + 6**"] } },
    { h: "In context" },
    { ex: { q: "A graph shows the cost of a plumber. It starts at £40 and goes up £30 for every hour. Write its equation.", w: ["c = 40 (the call-out charge), m = 30 (cost per hour)", "**C = 30h + 40**"] } },
    { tip: "Read the scales on both axes. One square might not be 1 unit." }
  ],
  d: [
    { h: "From a point and the gradient" },
    { steps: ["Write y = mx + c with the gradient in place of m.", "Put in the x and y of the point.", "Solve to find c, then write the equation."] },
    { ex: { q: "Find the equation of the line with gradient 3 through (2, 5).", w: ["~y = 3x + c~", "~5 = 3 × 2 + c~", "~5 = 6 + c~, so ~c = −1~", "**y = 3x − 1**"] } },
    { ex: { q: "Find the equation of the line with gradient −{1/2} through (4, 1).", w: ["~1 = −{1/2} × 4 + c~", "~1 = −2 + c~, so ~c = 3~", "**y = −{1/2}x + 3**"] } },
    { ex: { q: "Find the equation of the line with gradient −2 through (−3, 4).", w: ["~4 = −2 × (−3) + c~", "~4 = 6 + c~, so ~c = −2~", "**y = −2x − 2**"] } },
    { tip: "Check your answer: put the x of the point into your equation and make sure you get its y." }
  ],
  e: [
    { h: "From two points" },
    { steps: ["Find the gradient from the two points.", "Put one of the points into y = mx + c to find c.", "Write the equation."] },
    { ex: { q: "Find the equation of the line through (1, 4) and (3, 10).", w: ["m = {10 − 4/3 − 1} = {6/2} = 3", "~4 = 3 × 1 + c~, so ~c = 1~", "**y = 3x + 1**"] } },
    { ex: { q: "Find the equation of the line through (−2, 5) and (4, −1).", w: ["m = {−1 − 5/4 − (−2)} = {−6/6} = −1", "~5 = −1 × (−2) + c~, so ~5 = 2 + c~, ~c = 3~", "**y = −x + 3**"] } },
    { h: "In context" },
    { ex: { q: "A taxi charges a fixed amount plus a cost per km. 4 km costs £9 and 10 km costs £18. Find a formula for the cost, C, of d km.", w: ["Gradient = {18 − 9/10 − 4} = {9/6} = 1.5 (£1.50 per km)", "~9 = 1.5 × 4 + c~, so ~c = 3~ (the fixed charge)", "**C = 1.5d + 3**"] } },
    { tip: "Check with the **other** point: for y = 3x + 1, x = 3 gives 10, which is right." }
  ],
  f: [
    { h: "Parallel lines" },
    { key: "Parallel lines have the same gradient" },
    { p: "y = 2x + 1, y = 2x − 4 and y = 2x are all parallel: they all have gradient 2." },
    { ex: { q: "Find the equation of the line parallel to ~y = 4x − 3~ through (1, 7).", w: ["Gradient = 4", "~7 = 4 × 1 + c~, so ~c = 3~", "**y = 4x + 3**"] } },
    { ex: { q: "Are ~y = 3x − 5~ and ~2y = 6x + 1~ parallel?", w: ["~2y = 6x + 1~ gives ~y = 3x + {1/2}~", "Both have gradient 3, so **yes**"] } },
    { ex: { q: "Find the equation of the line parallel to ~3y − 3x = 27~ through (1, 4).", w: ["~3y = 3x + 27~, so ~y = x + 9~. Gradient 1", "~4 = 1 + c~, so ~c = 3~", "**y = x + 3**"] } },
    { tip: "Always rearrange to y = mx + c before reading the gradient." }
  ],
  g: [
    { h: "Perpendicular lines" },
    { p: "Perpendicular lines meet at a right angle." },
    { key: ["The gradients multiply to −1", "Perpendicular gradient = −{1/m} (flip it and change the sign)"] },
    { table: { head: ["Gradient", "Perpendicular gradient"], rows: [["2", "−{1/2}"], ["−3", "{1/3}"], ["{3/4}", "−{4/3}"], ["−{2/5}", "{5/2}"]] } },
    { ex: { q: "Find the equation of the line perpendicular to ~y = 2x + 1~ through (4, 3).", w: ["Perpendicular gradient = −{1/2}", "~3 = −{1/2} × 4 + c~, so ~3 = −2 + c~, ~c = 5~", "**y = −{1/2}x + 5**"] } },
    { ex: { q: "Are ~y = 3x + 2~ and ~x + 3y = 6~ perpendicular?", w: ["~3y = −x + 6~, so ~y = −{1/3}x + 2~", "3 × −{1/3} = −1, so **yes**"] } },
    { ex: { q: "Line L has gradient 2. The line through A (−2, −6) and B (0, k) is perpendicular to L. Find k.", w: ["Gradient AB = −{1/2}", "From A to B is 2 across, so down 1", "k = −6 − 1 = **−7**"] } },
    { tip: "Do both steps: flip the fraction **and** change the sign. A gradient of 3 is {3/1}, so its perpendicular is −{1/3}." }
  ],
  h: [
    { h: "Perpendicular bisectors" },
    { p: "The **perpendicular bisector** of AB cuts AB in half at a right angle. It goes through the **midpoint** of AB, with the **perpendicular gradient**." },
    { key: "Midpoint of (x₁, y₁) and (x₂, y₂) = ({x₁ + x₂/2}, {y₁ + y₂/2})" },
    { svg: perpFig },
    { steps: ["Find the midpoint of AB.", "Find the gradient of AB.", "Find the perpendicular gradient.", "Use the midpoint to find c."] },
    { ex: { q: "A is (2, 1) and B is (6, 9). Find the equation of the perpendicular bisector of AB.", w: ["Midpoint = ({2 + 6/2}, {1 + 9/2}) = (4, 5)", "Gradient AB = {9 − 1/6 − 2} = 2", "Perpendicular gradient = −{1/2}", "~5 = −{1/2} × 4 + c~, so ~c = 7~", "**y = −{1/2}x + 7**"] } },
    { ex: { q: "A is (−1, 3) and B is (5, −1). Find the equation of the perpendicular bisector of AB.", w: ["Midpoint = (2, 1)", "Gradient AB = {−1 − 3/5 − (−1)} = {−4/6} = −{2/3}", "Perpendicular gradient = {3/2}", "~1 = {3/2} × 2 + c~, so ~c = −2~", "**y = {3/2}x − 2**"] } },
    { ex: { q: "The midpoint of AB is M (2, −1). A is (3, −4). Find B.", w: ["From A to M: x goes −1, y goes +3", "Do the same again from M: **B = (1, 2)**"] } },
    { tip: "Use the **midpoint**, not A or B, to find c. Every point on the perpendicular bisector is the same distance from A and B." }
  ]
};

/* ======================= AVERAGES AND RANGE ======================= */
N.averages = {
  a: [
    { h: "The four measures" },
    { table: { head: ["Measure", "How to find it"], rows: [["Mean", "Add them all up, divide by how many"], ["Median", "Put them in order, take the middle one"], ["Mode", "The most common value"], ["Range", "Largest − smallest"]] } },
    { p: "The mean, median and mode are **averages**: they give a typical value. The range measures how **spread out** the values are." },
    { ex: { q: "Find the mean, median, mode and range of 7, 3, 9, 3, 12, 6, 2, 10", w: ["In order: 2, 3, 3, 6, 7, 9, 10, 12", "Mean = 52 ÷ 8 = **6.5**", "8 values, so the median is halfway between the 4th and 5th: ~{6 + 7/2}~ = **6.5**", "Mode = **3**", "Range = 12 − 2 = **10**"] } },
    { key: "The median is the {n + 1/2}th value" },
    { ex: { q: "Find the median of 15 numbers that are in order.", w: ["{15 + 1/2} = 8, so the median is the **8th** value"] } },
    { h: "Comparing" },
    { ex: { q: "Team A: mean 24 points, range 6. Team B: mean 27 points, range 15. Compare them.", w: ["Team B scored more on average (higher mean)", "Team A was more consistent (smaller range)"] } },
    { tip: "Put the values in order before finding the median. A set can have more than one mode, or no mode." }
  ],
  b: [
    { h: "Discrete frequency tables" },
    { p: "A frequency table shows how many times each value appears. Add an **fx** column (value × frequency) to find the total." },
    { ex: { q: "The table shows the goals scored by a team in 20 matches. Find the mean, median, mode and range.", table: { head: ["Goals (x)", "Frequency (f)", "fx"], rows: [["0", "4", "0"], ["1", "7", "7"], ["2", "5", "10"], ["3", "3", "9"], ["4", "1", "4"], ["Total", "20", "30"]] }, w: ["Mean = {Σfx/Σf} = 30 ÷ 20 = **1.5 goals**", "Median: {20 + 1/2} = 10.5th value. Running totals 4, 11, … so the 10th and 11th are both 1. Median = **1**", "Mode = **1** (highest frequency)", "Range = 4 − 0 = **4**"] } },
    { key: "Mean = {total of fx/total frequency}" },
    { h: "Finding a missing frequency" },
    { ex: { q: "Values 1, 2, 3, 4 have frequencies 5, x, 4, 2. The mean is 2.2. Find x.", w: ["Total = 5 + 2x + 12 + 8 = 25 + 2x", "Frequency = 11 + x", "~25 + 2x = 2.2(11 + x)~", "~25 + 2x = 24.2 + 2.2x~", "~0.8 = 0.2x~, **x = 4**"] } },
    { tip: "Divide by the total **frequency**, not by how many rows the table has. The mode is the value with the highest frequency, not the frequency itself." }
  ],
  c: [
    { h: "Changing means" },
    { key: "Total = mean × how many" },
    { p: "When values are added or taken away, work with **totals**, not means." },
    { ex: { q: "The mean of 5 numbers is 12. A sixth number is added and the mean becomes 13. Find the sixth number.", w: ["Total of 5 = 5 × 12 = 60", "Total of 6 = 6 × 13 = 78", "Sixth number = 78 − 60 = **18**"] } },
    { ex: { q: "12 boys have a mean test mark of 70. 18 girls have a mean of 60. Find the mean for all 30.", w: ["Boys' total = 840, girls' total = 1080", "Mean = {840 + 1080/30} = {1920/30} = **64**"] } },
    { ex: { q: "8 people have a mean age of 30. One person leaves. The mean age of the other 7 is 28. How old is the person who left?", w: ["8 × 30 = 240", "7 × 28 = 196", "240 − 196 = **44**"] } },
    { ex: { q: "Jo's mean for 5 tests is 74. What must she score in the 6th test to get a mean of 77?", w: ["She needs a total of 6 × 77 = 462", "She has 5 × 74 = 370", "462 − 370 = **92**"] } },
    { tip: "You cannot just average two means unless the groups are the same size. Find each total first." }
  ],
  d: [
    { h: "Finding values from clues" },
    { p: "Draw a box for each value, in order. Then use one clue at a time." },
    { list: ["**Median**: fills the middle box (or the middle two must average to it).", "**Mode**: that value appears more than once.", "**Mean**: tells you the total (mean × how many).", "**Range**: largest − smallest."] },
    { ex: { q: "Three whole numbers have a mean of 6, a median of 5 and a range of 7. Find them.", w: ["□, 5, □", "Total = 3 × 6 = 18, so the other two add to 13", "Largest − smallest = 7", "Two numbers adding to 13 and 7 apart: 3 and 10", "**3, 5, 10**"] } },
    { ex: { q: "Five whole numbers have a mode of 4, a median of 5, a mean of 7 and a range of 10. Find them.", w: ["□, □, 5, □, □", "The mode is 4, and 4 is less than 5: **4, 4**, 5, □, □", "Range 10: largest = 4 + 10 = 14", "Total = 5 × 7 = 35. 4 + 4 + 5 + 14 = 27, so the 4th number is 8", "**4, 4, 5, 8, 14**"] } },
    { ex: { q: "Here are 5 numbers: 4, 14, 21, 8, x. The mean is 15. Find x.", w: ["Total = 5 × 15 = 75", "4 + 14 + 21 + 8 = 47", "x = 75 − 47 = **28**"] } },
    { tip: "Check your answer against **every** clue at the end, including that the mode is the only mode." }
  ]
};
})();
