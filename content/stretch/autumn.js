// Year 8 Accelerated, Autumn: Stretch and challenge sheets (STRETCH["<topic id>"]).
// Worksheet style: docs/worksheet-style.md. Pitched above KS3 (IGCSE grades 6 to 8). Every answer checked by calculation.
window.STRETCH = window.STRETCH || {};
(() => {
const ST = window.STRETCH;
const { svg, t, ln, dot, poly, plot, tbl } = window.D;
const { fig, shape, triSSS } = window.SD;
const QG = window.Y9QG;
const big = s => s.replace('class="dg"', 'class="dg big"');
const intro = "Show your working. The questions get harder as you go.";
const title = s => s + " – Stretch and Challenge";
const GREY = "rgba(29,78,216,0.28)";

// ---------- Quadratics ----------
const rectQ = fig([[[[0, 0], [8, 0], [8, 4], [0, 4]], { sides: ["", "x − 1", "x + 3", ""], right: [0] }]], { scale: 26 }, "A rectangle with length x + 3 and width x − 1.");
const triQ = shape([[0, 0], [12, 0], [0, 5]], { sides: ["x + 7", "13 cm", "x"], right: [0], scale: 18 }, "A right-angled triangle with shorter sides x and x + 7 and hypotenuse 13 cm.");
const skQ = big(QG.sk(x => x * x - 2 * x - 8, { xa: -3, xb: 5, sx: 26, W: 280, H: 230 }, [[-2, 0, "A", -8, -12], [4, 0, "B", 6, -12], [0, -8, "C", 8, 2]], "A U-shaped curve crossing the x-axis at A and B and the y-axis at C."));
const garden = fig([[[[0, 0], [12, 0], [12, 8], [0, 8]], { sides: ["", "", "", ""] }], [[[1, 1], [11, 1], [11, 7], [1, 7]], { fill: "#fff" }]],
  { scale: 22, extra: (X, Y) => `<rect x="${X(0)}" y="${Y(8)}" width="${X(12) - X(0)}" height="${Y(0) - Y(8)}" fill="${GREY}" stroke="none"/>` + `<rect x="${X(1)}" y="${Y(7)}" width="${X(11) - X(1)}" height="${Y(1) - Y(7)}" fill="#fff" stroke="#17223b" stroke-width="2"/>` + `<rect x="${X(0)}" y="${Y(8)}" width="${X(12) - X(0)}" height="${Y(0) - Y(8)}" fill="none" stroke="#17223b" stroke-width="2"/>` + t(X(6), Y(4), "Garden", { size: 15 }) + t(X(6), Y(0.5), "Path, width x m", { size: 13 }) + t(X(6), Y(7) - 15, "10 m", { size: 15 }) + t(X(11) - 22, Y(4), "6 m", { size: 15 }) },
  "A 10 m by 6 m garden with a path of width x m all the way round it.");

ST["quadratics"] = {
  title: title("Quadratics"), intro,
  toolkit: ["(x + a)(x + b) = x² + (a + b)x + ab", "x² − a² = (x + a)(x − a)   If AB = 0, then A = 0 or B = 0"],
  sections: [
    { name: "Section A – Fluency", cols: 2, qs: [
      { q: "Expand and simplify ~(x + 7)(x − 3)~", a: "x² + 4x − 21", w: ["x² − 3x + 7x − 21"] },
      { q: "Expand and simplify ~(2x − 5)²~", a: "4x² − 20x + 25", w: ["(2x − 5)(2x − 5) = 4x² − 10x − 10x + 25"] },
      { q: "Expand and simplify ~(3x + 2)(2x − 1)~", a: "6x² + x − 2", w: ["6x² − 3x + 4x − 2"] },
      { q: "Factorise ~x² − 3x − 40~", a: "(x − 8)(x + 5)", w: ["Two numbers that multiply to −40 and add to −3: −8 and 5"] },
      { q: "Factorise ~x² − 81~", a: "(x + 9)(x − 9)", w: ["Difference of two squares: 81 = 9²"] },
      { q: "Factorise ~2x² + 7x + 3~", a: "(2x + 1)(x + 3)", w: ["Check: 2x² + 6x + x + 3 = 2x² + 7x + 3"] },
      { q: "Solve ~x² + 2x − 24 = 0~", a: "x = 4 or x = −6", w: ["(x − 4)(x + 6) = 0"] },
      { q: "Solve ~x² = 7x~", a: "x = 0 or x = 7", w: ["x² − 7x = 0", "x(x − 7) = 0"] }
    ] },
    { name: "Section B – Fill in the gaps", note: "Each row is one quadratic, written three ways.", table: { head: ["Expanded", "Factorised", "Solutions of … = 0"], rows: [
      { cells: ["~x² + 9x + 20~", null, null], ans: [null, "(x + 4)(x + 5)", "x = −4 or −5"] },
      { cells: [null, "~(x − 6)(x + 2)~", null], ans: ["x² − 4x − 12", null, "x = 6 or −2"] },
      { cells: ["~x² − 49~", null, null], ans: [null, "(x + 7)(x − 7)", "x = 7 or −7"] },
      { cells: [null, null, "x = 3 or 5"], ans: ["x² − 8x + 15", "(x − 3)(x − 5)", null] },
      { cells: ["~3x² − 10x − 8~", null, null], ans: [null, "(3x + 2)(x − 4)", "x = −{2/3} or 4"] },
      { cells: [null, null, "x = {1/2} or −3"], ans: ["2x² + 5x − 3", "(2x − 1)(x + 3)", null] }
    ] } },
    { name: "Section C – Problems", qs: [
      { q: "The area of this rectangle is 32 cm².", svg: rectQ, parts: ["Show that ~x² + 2x − 35 = 0~", "Find the perimeter of the rectangle."], a: "(b) 24 cm", w: ["(a) (x + 3)(x − 1) = 32", "x² + 2x − 3 = 32, so x² + 2x − 35 = 0", "(b) (x + 7)(x − 5) = 0, so x = 5 (a length can't be negative)", "Sides 8 cm and 4 cm: 2 × (8 + 4)"] },
      { q: "Form and solve an equation to find x. Then find the area of the triangle.", svg: triQ, a: "x = 5, area 30 cm²", w: ["x² + (x + 7)² = 13²", "2x² + 14x + 49 = 169, so x² + 7x − 60 = 0", "(x + 12)(x − 5) = 0, so x = 5", "Area = {1/2} × 5 × 12"] },
      { q: "This is a sketch of ~y = x² − 2x − 8~. Find the coordinates of A, B, C and the turning point.", svg: skQ, a: "A(−2, 0), B(4, 0), C(0, −8), turning point (1, −9)", w: ["(x + 2)(x − 4) = 0 gives x = −2 and x = 4", "x = 0 gives y = −8", "The turning point is halfway between −2 and 4, at x = 1", "y = 1 − 2 − 8 = −9"] },
      { q: "The product of two consecutive odd numbers is 143. Form and solve a quadratic equation to find the two numbers.", a: "11 and 13 (or −13 and −11)", w: ["n(n + 2) = 143", "n² + 2n − 143 = 0", "(n + 13)(n − 11) = 0"] },
      { q: "A ball is thrown upwards. Its height after t seconds is ~h = 20t − 5t²~ metres.", parts: ["Find the two times when the ball is 15 m high.", "Explain why there are two answers."], a: "(a) t = 1 and t = 3 seconds (b) once on the way up, once on the way down", w: ["20t − 5t² = 15", "5t² − 20t + 15 = 0, so t² − 4t + 3 = 0", "(t − 1)(t − 3) = 0"] }
    ] },
    { name: "Section D – Working backwards", qs: [
      { q: "The equation ~x² + bx + c = 0~ has solutions x = −3 and x = 8. Find b and c.", a: "b = −5, c = −24", w: ["(x + 3)(x − 8) = x² − 8x + 3x − 24 = x² − 5x − 24"] },
      { q: "~x² + kx + 36~ is a perfect square, ~(x + a)²~. Find the two possible values of k.", a: "k = 12 or k = −12", w: ["(x + 6)² = x² + 12x + 36", "(x − 6)² = x² − 12x + 36"] },
      { q: "~(2x + p)(x + q) = 2x² + 11x + 12~, where p and q are positive whole numbers. Find p and q.", a: "p = 3, q = 4", w: ["Expanding gives 2x² + (2q + p)x + pq", "pq = 12 and 2q + p = 11", "Try pairs: p = 3, q = 4 gives 8 + 3 = 11"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "Solve ~x² − 5x − 14 = 0~", lines: ["(x − 7)(x + 2) = 0", "x = −7 or x = 2"], a: "x = 7 or x = −2", w: ["The factorising is right, but the signs of the solutions are wrong", "x − 7 = 0 gives x = 7, and x + 2 = 0 gives x = −2"] },
      { q: "Expand ~(x + 6)²~", lines: ["(x + 6)² = x² + 36"], a: "x² + 12x + 36", w: ["(x + 6)² means (x + 6)(x + 6), so there is a middle term", "x² + 6x + 6x + 36"] },
      { q: "Solve ~x² = 5x~", lines: ["Divide both sides by x", "x = 5"], a: "x = 0 or x = 5", w: ["Dividing by x loses the solution x = 0", "x² − 5x = 0, so x(x − 5) = 0"] }
    ] }
  ],
  ext: { qs: [
    { q: "Show that ~(n + 3)² − (n − 3)²~ is always a multiple of 12.", a: "12n, which is 12 × a whole number", w: ["(n² + 6n + 9) − (n² − 6n + 9)", "= 12n"] },
    { q: "A garden is 10 m by 6 m. A path of width x m goes all the way round it. The garden and path together have an area of 96 m². Show that ~x² + 8x − 9 = 0~ and find the width of the path.", svg: garden, a: "1 m", w: ["(10 + 2x)(6 + 2x) = 96", "60 + 32x + 4x² = 96", "4x² + 32x − 36 = 0, then divide by 4", "(x + 9)(x − 1) = 0, so x = 1"] },
    { q: "Solve ~(x + 1)(x − 4) = 2(x + 1)~", a: "x = −1 or x = 6", w: ["Don't divide by (x + 1): you would lose a solution", "(x + 1)(x − 4) − 2(x + 1) = 0", "(x + 1)(x − 6) = 0"] },
    { q: "Use the difference of two squares to work out ~1003² − 997²~ without a calculator.", a: "12 000", w: ["(1003 + 997)(1003 − 997)", "= 2000 × 6"] },
    { q: "Solve ~x⁴ − 13x² + 36 = 0~", a: "x = 2, −2, 3 or −3", w: ["Let y = x²: y² − 13y + 36 = 0", "(y − 4)(y − 9) = 0, so x² = 4 or x² = 9"] }
  ] }
};

// ---------- Proportion ----------
const cheese = big(plot({ xmin: 0, xmax: 5, ymin: 0, ymax: 35, ux: 56, uy: 6.4, xstep: 1, ystep: 5, gx: 0.5, gy: 5, zero: true, xlab: "Mass (kg)", ylab: "Cost (£)" },
  P => P.seg(0, 0, 5, 35, { w: 2.5 }), "A straight line through the origin and the point (4, 28): the cost of cheese against its mass."));
ST["proportion"] = {
  title: title("Proportion"), intro,
  toolkit: ["Direct proportion: y = kx (double x, double y)", "Inverse proportion: y = {k/x} (double x, halve y)   y proportional to x² means y = kx²"],
  sections: [
    { name: "Section A – Fluency", cols: 2, qs: [
      { q: "5 pens cost £3.40. Find the cost of 8 pens.", a: "£5.44", w: ["1 pen: 3.40 ÷ 5 = £0.68", "0.68 × 8"] },
      { q: "6 workers build a wall in 10 days. How long would 4 workers take?", a: "15 days", w: ["6 × 10 = 60 worker-days", "60 ÷ 4"] },
      { q: "y is directly proportional to x. y = 21 when x = 3. Find y when x = 8.", a: "56", w: ["y = kx: 21 = 3k, so k = 7", "y = 7 × 8"] },
      { q: "y is inversely proportional to x. y = 12 when x = 5. Find y when x = 4.", a: "15", w: ["y = {k/x}: k = 12 × 5 = 60", "y = 60 ÷ 4"] },
      { q: "A recipe for 4 people uses 300 g of flour. How much flour is needed for 10 people?", a: "750 g", w: ["1 person: 75 g", "75 × 10"] },
      { q: "A car uses 9 litres of petrol to travel 120 km. How far can it travel on 15 litres?", a: "200 km", w: ["120 ÷ 9 × 15"] }
    ] },
    { name: "Section B – Complete the table", note: "Find k first for each row.", table: { head: ["y is …", "x = 2", "x = 4", "x = 5", "x = 10"], rows: [
      { cells: ["directly proportional to x", "y = 8", null, null, null], ans: [null, null, "16", "20", "40"] },
      { cells: ["inversely proportional to x", "y = 10", null, null, null], ans: [null, null, "5", "4", "2"] },
      { cells: ["directly proportional to x²", "y = 12", null, null, null], ans: [null, null, "48", "75", "300"] },
      { cells: ["inversely proportional to x", null, null, "y = 6", null], ans: [null, "15", "7.5", null, "3"] },
      { cells: ["directly proportional to x", null, "y = 14", null, null], ans: [null, "7", null, "17.5", "35"] },
      { cells: ["inversely proportional to x²", "y = 25", null, null, null], ans: [null, null, "6.25", "4", "1"] }
    ] } },
    { name: "Section C – Problems", qs: [
      { q: "Shampoo comes in two sizes: 250 ml for £1.80, or 400 ml for £2.75. Which size is better value? Show your working.", a: "The 400 ml bottle", w: ["250 ml: 180 ÷ 250 = 0.72p per ml", "400 ml: 275 ÷ 400 = 0.6875p per ml", "The 400 ml bottle costs less per ml"] },
      { q: "£1 = 4.6 dirhams (AED). A pair of trainers costs 1150 AED in Dubai and £245 in London. Where are they cheaper, and by how much in pounds?", a: "London, by £5", w: ["1150 ÷ 4.6 = £250", "250 − 245 = 5"] },
      { q: "The graph shows the cost of buying cheese.", svg: cheese, parts: ["How does the graph show that cost is directly proportional to mass?", "Find the cost of 3.5 kg of cheese."], a: "(a) It is a straight line through (0, 0) (b) £24.50", w: ["(b) 4 kg costs £28, so 1 kg costs £7", "7 × 3.5"] },
      { q: "A journey takes 3 hours at an average speed of 60 mph. How long would it take at 50 mph? Give your answer in hours and minutes.", a: "3 hours 36 minutes", w: ["Distance = 60 × 3 = 180 miles", "180 ÷ 50 = 3.6 hours", "0.6 × 60 = 36 minutes"] },
      { q: "A farmer has enough hay to feed 12 horses for 15 days. She sells 3 horses. How many extra days will the hay now last?", a: "5 extra days", w: ["12 × 15 = 180 horse-days", "180 ÷ 9 = 20 days", "20 − 15"] }
    ] },
    { name: "Section D – Working backwards", qs: [
      { q: "y is directly proportional to x². When x = 4, y = 40.", parts: ["Find a formula for y in terms of x.", "Find y when x = 6.", "Find x when y = 160, given that x is positive."], a: "(a) y = 2.5x² (b) 90 (c) 8", w: ["(a) 40 = k × 16, so k = 2.5", "(b) 2.5 × 36 = 90", "(c) 160 = 2.5x², so x² = 64"] },
      { q: "p is inversely proportional to q. p = 9 when q = 4. Find q when p = 3.", a: "q = 12", w: ["k = 9 × 4 = 36", "3 = {36/q}, so q = 36 ÷ 3"] },
      { q: "The time to cook a turkey is directly proportional to its mass. A 5 kg turkey takes 3 hours 20 minutes. How long does a 7.5 kg turkey take?", a: "5 hours", w: ["3 hours 20 minutes = 200 minutes", "7.5 kg is 1.5 times as heavy: 200 × 1.5 = 300 minutes"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "y is inversely proportional to x, and y = 8 when x = 3. Find y when x = 6.", lines: ["k = 8 ÷ 3 = {8/3}", "y = {8/3} × 6 = 16"], a: "y = 4", w: ["They used direct proportion (y = kx)", "Inverse: k = xy = 3 × 8 = 24", "y = 24 ÷ 6"] },
      { q: "4 people paint a fence in 6 hours. How long would 8 people take?", lines: ["Double the people, double the time", "6 × 2 = 12 hours"], a: "3 hours", w: ["More people means less time: this is inverse proportion", "4 × 6 = 24 person-hours, 24 ÷ 8"] }
    ] }
  ],
  ext: { qs: [
    { q: "y is directly proportional to x². Show that when x is increased by 50%, y increases by 125%.", a: "y is multiplied by 2.25, an increase of 125%", w: ["x becomes 1.5x", "y = k(1.5x)² = 2.25kx²", "× 2.25 is an increase of 125%"] },
    { q: "The force F between two magnets is inversely proportional to the square of the distance d between them. F = 20 when d = 3.", parts: ["Find F when d = 5.", "Find d when F = 5."], a: "(a) 7.2 (b) 6", w: ["F = {k/d²}: k = 20 × 9 = 180", "(a) 180 ÷ 25 = 7.2", "(b) 5 = {180/d²}, so d² = 36"] },
    { q: "Tap A fills a tank in 40 minutes. Tap B fills the same tank in 60 minutes. How long do they take with both taps on?", a: "24 minutes", w: ["In 1 minute A fills {1/40} and B fills {1/60} of the tank", "{1/40} + {1/60} = {3/120} + {2/120} = {5/120} = {1/24}"] },
    { q: "a is directly proportional to b. b is inversely proportional to c. When c = 2, b = 15 and a = 6. Find a when c = 5.", a: "2.4", w: ["b = {k/c}: k = 30, so when c = 5, b = 6", "a = mb: 6 = 15m, so m = 0.4", "a = 0.4 × 6"] }
  ] }
};

// ---------- Similarity and congruence ----------
const simPair = fig([
  [[[0, 0], [8, 0], [0, 6]], { sides: ["8 cm", "", "6 cm"], verts: ["B", "C", "A"], right: [0] }],
  [[[13, 0], [25, 0], [13, 9]], { sides: ["", "", "9 cm"], verts: ["Q", "R", "P"], right: [0] }]
], { scale: 15 }, "Triangle ABC with AB = 6 cm, BC = 8 cm and a right angle at B. Triangle PQR is similar with PQ = 9 cm and a right angle at Q.");
const sasA = window.SD.triSAS(5, 40, 7), sasB = sasA.map(p => [p[0] + 10.5, p[1]]);
const sasPair = fig([
  [sasA, { sides: ["5 cm", "", "7 cm"], angles: { 1: "40°" } }],
  [sasB, { sides: ["5 cm", "", "7 cm"], angles: { 1: "40°" } }]
], { scale: 24, maxw: 440 }, "Two triangles. Each has sides 5 cm and 7 cm with an angle of 40° between them.");
// Triangle ABC with D on AB and E on AC, DE parallel to BC (A at the top). Drawn to scale: AB, BC (units), k1 = AD ÷ AB.
const nest = (AB, BC, AC, k1, lab, label) => {
  const B = [0, 0], C = [BC, 0], ax = (AB * AB + BC * BC - AC * AC) / (2 * BC), A = [ax, Math.sqrt(AB * AB - ax * ax)];
  const D = [A[0] + (B[0] - A[0]) * k1, A[1] + (B[1] - A[1]) * k1], E = [A[0] + (C[0] - A[0]) * k1, A[1] + (C[1] - A[1]) * k1];
  return fig([[[A, B, C], { verts: ["A", "B", "C"] }], [[D, E], {}]], { scale: 34, extra: (X, Y) => {
    const tx = (p, q, s, dx, dy) => t((X(p[0]) + X(q[0])) / 2 + dx, (Y(p[1]) + Y(q[1])) / 2 + dy, s, { size: 15 });
    return t(X(D[0]) - 14, Y(D[1]), "D", { size: 15, b: true }) + t(X(E[0]) + 14, Y(E[1]), "E", { size: 15, b: true }) +
      (lab.AD ? tx(A, D, lab.AD, -26, 0) : "") + (lab.DB ? tx(D, B, lab.DB, -26, 0) : "") + (lab.AE ? tx(A, E, lab.AE, 22, 0) : "") + (lab.EC ? tx(E, C, lab.EC, 22, 0) : "") +
      (lab.DE ? tx(D, E, lab.DE, 0, -11) : "") + (lab.BC ? tx(B, C, lab.BC, 0, 15) : "");
  } }, label);
};
// 1 unit = 1.6 cm: AB = 10, BC = 12.5, AC = 11 (any third side).
const nestC = nest(6.25, 7.8125, 6.9, 0.4, { AD: "4 cm", DB: "6 cm", DE: "5 cm" }, "Triangle ABC with D on AB and E on AC, DE parallel to BC. AD = 4 cm, DB = 6 cm, DE = 5 cm.");
// AD = 6, DB = 3, AE = 4, EC = 2: AB = 9, AC = 6 (to scale, 1 unit = 1.4).
const nestE = nest(9 / 1.4, 8 / 1.4, 6 / 1.4, 2 / 3, { AD: "x", DB: "3", AE: "4", EC: "2" }, "Triangle ABC with D on AB and E on AC, DE parallel to BC. AD = x, DB = 3, AE = 4, EC = 2.");
// Hourglass, to scale (1 unit = 2 cm): AB = 4, AC = 3, BC = 2.5, and triangle EDC is 1.5 times as big.
const hg = (() => {
  const A = [0, 4.5], B = [4, 4.5], cx = (9 - 6.25 + 16) / 8, C = [cx, 4.5 - Math.sqrt(9 - cx * cx)];
  const E = [C[0] + 1.5 * (C[0] - A[0]), C[1] + 1.5 * (C[1] - A[1])], D = [C[0] + 1.5 * (C[0] - B[0]), C[1] + 1.5 * (C[1] - B[1])];
  return fig([[[A, B], {}], [[D, E], {}], [[A, E], {}], [[B, D], {}]], { scale: 40, extra: (X, Y) => {
    const L = (p, s, dx, dy) => t(X(p[0]) + dx, Y(p[1]) + dy, s, { size: 15, b: true });
    const M = (p, q, s, dx, dy) => t((X(p[0]) + X(q[0])) / 2 + dx, (Y(p[1]) + Y(q[1])) / 2 + dy, s, { size: 15 });
    const arrow = (p, q) => { const mx = (X(p[0]) + X(q[0])) / 2, my = Y(p[1]); return `<path d="M${mx - 6},${my - 6} L${mx + 2},${my} L${mx - 6},${my + 6}" fill="none" stroke="#17223b" stroke-width="2"/>`; };
    return L(A, "A", -12, -6) + L(B, "B", 12, -6) + L(D, "D", -12, 8) + L(E, "E", 12, 8) + L(C, "C", 18, 0) + arrow(A, B) + arrow(D, E) +
      M(A, B, "8 cm", 0, -14) + M(A, C, "6 cm", -14, 12) + M(C, E, "9 cm", 18, -4) + M(B, C, "5 cm", 20, -4);
  } }, "AB is parallel to DE. Lines AE and BD cross at C. AB = 8 cm, AC = 6 cm, CE = 9 cm, BC = 5 cm.");
})();
const para = fig([[[[0, 0], [6, 0], [8, 3.5], [2, 3.5]], { verts: ["A", "B", "C", "D"] }], [[[6, 0], [2, 3.5]], { dash: "" }]], { scale: 30, extra: (X, Y) => {
  const ar = (x, y, n) => Array.from({ length: n }, (_, i) => `<path d="M${X(x) - 6 + i * 7},${Y(y) - 6} L${X(x) + i * 7},${Y(y)} L${X(x) - 6 + i * 7},${Y(y) + 6}" fill="none" stroke="#17223b" stroke-width="2"/>`).join("");
  return ar(3, 0, 1) + ar(5, 3.5, 1);
} }, "Parallelogram ABCD with the diagonal BD drawn.");
const isoM = fig([[[[0, 0], [8, 0], [4, 6]], { verts: ["B", "C", "A"], ticks: { 1: 1, 2: 1 } }], [[[4, 6], [4, 0]], {}]], { scale: 28, extra: (X, Y) =>
  t(X(4), Y(0) + 17, "M", { size: 15, b: true }) + window.D.ticks(X(0), Y(0), X(4), Y(0), 2) + window.D.ticks(X(4), Y(0), X(8), Y(0), 2) }, "Isosceles triangle ABC with AB = AC. M is the midpoint of BC and AM is drawn.");

ST["similarity-congruence"] = {
  title: title("Similarity and Congruence"), intro,
  toolkit: ["Similar: same shape, every length × k (the scale factor)   Area × k²   Volume × k³", "Congruent triangles: SSS, SAS, ASA or RHS"],
  sections: [
    { name: "Section A – Fluency", qs: [
      { q: "Triangles ABC and PQR are similar. Find QR and PR.", svg: simPair, a: "QR = 12 cm, PR = 15 cm", w: ["Scale factor = 9 ÷ 6 = 1.5", "QR = 8 × 1.5 = 12", "AC = √(6² + 8²) = 10, so PR = 10 × 1.5"] },
      { q: "A 4 cm by 6 cm rectangle is enlarged to make a similar rectangle 10 cm wide. The 10 cm side matches the 4 cm side. How long is the other side?", a: "15 cm", w: ["Scale factor = 10 ÷ 4 = 2.5", "6 × 2.5"] },
      { q: "Explain why these two triangles are congruent. Give the condition.", svg: sasPair, a: "SAS", w: ["Two sides and the angle between them are the same in both"] },
      { q: "Two similar cylinders have heights of 5 cm and 15 cm. Write down the scale factor for their lengths, their surface areas and their volumes.", a: "Length 3, area 9, volume 27", w: ["15 ÷ 5 = 3", "3² = 9, 3³ = 27"] }
    ] },
    { name: "Section B – Scale factors", note: "Shapes A and B are similar. Complete the table.", table: { head: ["Length factor", "Area factor", "Volume factor"], rows: [
      { cells: ["2", null, null], ans: [null, "4", "8"] },
      { cells: [null, "9", null], ans: ["3", null, "27"] },
      { cells: [null, null, "64"], ans: ["4", "16", null] },
      { cells: ["{1/2}", null, null], ans: [null, "{1/4}", "{1/8}"] },
      { cells: [null, "25", null], ans: ["5", null, "125"] },
      { cells: ["1.5", null, null], ans: [null, "2.25", "3.375"] }
    ] } },
    { name: "Section C – Problems", qs: [
      { q: "DE is parallel to BC. Find the length of BC.", svg: nestC, a: "12.5 cm", w: ["Triangles ADE and ABC are similar", "AB = 4 + 6 = 10 cm, so the scale factor is 10 ÷ 4 = 2.5", "BC = 5 × 2.5"] },
      { q: "AB is parallel to DE. Find the lengths of DE and CD.", svg: hg, a: "DE = 12 cm, CD = 7.5 cm", w: ["Triangles ABC and EDC are similar", "Scale factor = CE ÷ AC = 9 ÷ 6 = 1.5", "DE = 8 × 1.5, CD = 5 × 1.5"] },
      { q: "A girl 1.8 m tall casts a shadow 2.4 m long. At the same time, a tree casts a shadow 14 m long. How tall is the tree?", a: "10.5 m", w: ["Scale factor = 14 ÷ 2.4", "1.8 × 14 ÷ 2.4 = 10.5"] },
      { q: "Two photo frames are similar. The small one is 12 cm wide with an area of 96 cm². The large one is 30 cm wide. Find the area of the large frame.", a: "600 cm²", w: ["Length factor = 30 ÷ 12 = 2.5", "Area factor = 2.5² = 6.25", "96 × 6.25"] },
      { q: "ABCD is a parallelogram. Prove that triangles ABD and CDB are congruent.", svg: para, a: "Congruent by SSS", w: ["AB = CD (opposite sides of a parallelogram are equal)", "AD = CB (opposite sides of a parallelogram are equal)", "BD is shared by both triangles"] }
    ] },
    { name: "Section D – Working backwards", qs: [
      { q: "Two similar cones have volumes of 54 cm³ and 250 cm³. The small cone is 6 cm tall. How tall is the large cone?", a: "10 cm", w: ["Volume factor = {250/54} = {125/27}", "Length factor = cube root of {125/27} = {5/3}", "6 × {5/3}"] },
      { q: "Two similar shapes have areas of 20 cm² and 45 cm². The larger one has a perimeter of 24 cm. Find the perimeter of the smaller one.", a: "16 cm", w: ["Area factor = 45 ÷ 20 = 2.25", "Length factor = √2.25 = 1.5", "24 ÷ 1.5"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "A shape with an area of 10 cm² is enlarged by scale factor 3. Find its new area.", lines: ["10 × 3 = 30 cm²"], a: "90 cm²", w: ["Areas are multiplied by the scale factor squared", "10 × 3² = 10 × 9"] },
      { q: "Two triangles both have angles of 50°, 60° and 70°.", lines: ["All three angles match (AAA),", "so the triangles are congruent."], a: "They are similar, but not necessarily congruent", w: ["Matching angles only prove the shape is the same", "One triangle could be an enlargement of the other"] }
    ] }
  ],
  ext: { qs: [
    { q: "DE is parallel to BC. Find x.", svg: nestE, a: "x = 6", w: ["{AD/AB} = {AE/AC}", "{x/x + 3} = {4/6}", "6x = 4x + 12, so x = 6"] },
    { q: "A model car is made to a scale of 1 : 20. The model's windscreen has an area of 45 cm². Find the area of the real windscreen in m².", a: "1.8 m²", w: ["Area factor = 20² = 400", "45 × 400 = 18 000 cm²", "1 m² = 10 000 cm²"] },
    { q: "When a sheet of A4 paper is folded in half, the half is similar to the whole sheet. Show that the length of the sheet is √2 times its width.", a: "L = √2 × W", w: ["Let the width be 1 and the length L. The half is 1 by {L/2}", "Similar, so {L/1} = {1/L ÷ 2}, which gives {L²/2} = 1", "L² = 2, so L = √2"] },
    { q: "AB = AC and M is the midpoint of BC. Prove that triangles ABM and ACM are congruent. Hence show that AM is perpendicular to BC.", svg: isoM, a: "Congruent by SSS, so angle AMB = angle AMC = 90°", w: ["AB = AC (given), BM = CM (M is the midpoint), AM is shared: SSS", "So angle AMB = angle AMC", "They add up to 180° on a straight line, so each is 90°"] }
  ] }
};

// ---------- Sequences ----------
const sticks = (() => {
  let s = "", x = 10;
  [1, 2, 3].forEach(n => {
    const u = 30;
    for (let i = 0; i <= n; i++) s += ln(x + i * u, 20, x + i * u, 20 + u, { w: 3 });
    for (let i = 0; i < n; i++) s += ln(x + i * u, 20, x + (i + 1) * u, 20, { w: 3 }) + ln(x + i * u, 20 + u, x + (i + 1) * u, 20 + u, { w: 3 });
    s += t(x + n * u / 2, 70, "Pattern " + n, { size: 14 });
    x += n * u + 40;
  });
  return big(svg(x - 20, 82, s, "Patterns 1, 2 and 3: a row of 1, 2 and 3 squares made from matchsticks.", 360));
})();
const tiles = (() => {
  let s = "", x = 6; const u = 13;
  [1, 2, 3].forEach(n => {
    const m = n + 2;
    for (let r = 0; r < m; r++) for (let c = 0; c < m; c++) {
      const edge = r === 0 || c === 0 || r === m - 1 || c === m - 1;
      s += `<rect x="${x + c * u}" y="${10 + (5 - m) * u + r * u}" width="${u}" height="${u}" fill="${edge ? GREY : "#fff"}" stroke="#17223b" stroke-width="1.4"/>`;
    }
    s += t(x + m * u / 2, 5 * u + 26, "Pattern " + n, { size: 14 });
    x += m * u + 34;
  });
  return big(svg(x - 26, 5 * u + 36, s, "Patterns 1, 2 and 3: a square of white tiles (1 by 1, 2 by 2, 3 by 3) with a border of grey tiles.", 340));
})();
ST["sequences"] = {
  title: title("Sequences"), intro,
  toolkit: ["Arithmetic: nth term = dn + c, where d is the common difference", "Geometric: multiply by r each time   Quadratic: the second differences are equal"],
  sections: [
    { name: "Section A – Fluency", cols: 2, qs: [
      { q: "Find the nth term of 7, 11, 15, 19, …", a: "4n + 3", w: ["Difference 4, so 4n. 7 − 4 = 3"] },
      { q: "Find the nth term of 20, 17, 14, 11, …", a: "23 − 3n", w: ["Difference −3, so −3n. 20 + 3 = 23"] },
      { q: "Find the 100th term of the sequence ~5n − 12~", a: "488", w: ["5 × 100 − 12"] },
      { q: "Is 150 a term of the sequence ~4n + 3~? Explain.", a: "No", w: ["4n + 3 = 150 gives n = 36.75, which is not a whole number"] },
      { q: "Write the next two terms of 3, 12, 48, …", a: "192, 768", w: ["Multiply by 4 each time"] },
      { q: "Write the next two terms of 2, 5, 10, 17, 26, …", a: "37, 50", w: ["Differences 3, 5, 7, 9, so next 11 and 13"] },
      { q: "Write the first three terms of ~n² + 3n~", a: "4, 10, 18", w: ["1 + 3, 4 + 6, 9 + 9"] },
      { q: "Each term is the sum of the two before. Write the next two terms of 1, 3, 4, 7, 11, …", a: "18, 29", w: ["7 + 11 = 18, 11 + 18 = 29"] }
    ] },
    { name: "Section B – Name the sequence", table: { head: ["Sequence", "Type", "Next term", "nth term"], rows: [
      { cells: ["5, 8, 11, 14", null, null, null], ans: [null, "Arithmetic", "17", "3n + 2"] },
      { cells: ["2, 4, 8, 16", null, null, null], ans: [null, "Geometric", "32", "2ⁿ"] },
      { cells: ["1, 4, 9, 16", null, null, null], ans: [null, "Quadratic", "25", "n²"] },
      { cells: ["3, 6, 11, 18", null, null, null], ans: [null, "Quadratic", "27", "n² + 2"] },
      { cells: ["−4, 1, 6, 11", null, null, null], ans: [null, "Arithmetic", "16", "5n − 9"] },
      { cells: ["3, 12, 27, 48", null, null, null], ans: [null, "Quadratic", "75", "3n²"] }
    ] } },
    { name: "Section C – Patterns and problems", qs: [
      { q: "These patterns are made from matchsticks.", svg: sticks, parts: ["Find an expression for the number of matchsticks in Pattern n.", "Which pattern uses 301 matchsticks?", "Can a pattern use exactly 200 matchsticks? Explain."], a: "(a) 3n + 1 (b) Pattern 100 (c) No", w: ["(a) 4, 7, 10: difference 3", "(b) 3n + 1 = 301, so n = 100", "(c) 3n + 1 = 200 gives n = 66.3…, not a whole number"] },
      { q: "A gym costs £35 to join, then £18 a month.", parts: ["Write an expression for the total cost after n months.", "After how many months does the total cost first go over £400?"], a: "(a) 18n + 35 (b) 21 months", w: ["(b) 18n + 35 > 400, so 18n > 365", "n > 20.27…, so n = 21"] },
      { q: "Each pattern is a square of white tiles with a border of grey tiles.", svg: tiles, parts: ["Show that Pattern n has ~4n + 4~ grey tiles.", "How many tiles altogether are in Pattern 10?"], a: "(b) 144", w: ["(a) Pattern n is (n + 2) by (n + 2) with n by n white in the middle", "(n + 2)² − n² = n² + 4n + 4 − n² = 4n + 4", "(b) 12 × 12 = 144"] },
      { q: "Sequence A has nth term ~3n + 40~. Sequence B has nth term ~7n~. Find the first term number where B's term is bigger than A's.", a: "n = 11", w: ["7n > 3n + 40", "4n > 40, so n > 10"] }
    ] },
    { name: "Section D – Working backwards", qs: [
      { q: "The 3rd term of an arithmetic sequence is 17 and the 7th term is 37. Find the nth term.", a: "5n + 2", w: ["4 differences = 37 − 17 = 20, so d = 5", "1st term = 17 − 2 × 5 = 7", "5n + 2"] },
      { q: "A geometric sequence has 2nd term 6 and 4th term 54. All its terms are positive. Find the 1st term and the 5th term.", a: "1st term 2, 5th term 162", w: ["6 × r × r = 54, so r² = 9 and r = 3", "6 ÷ 3 = 2, 54 × 3 = 162"] },
      { q: "Find the nth term of the quadratic sequence 3, 10, 21, 36, 55, …", a: "2n² + n", w: ["Differences 7, 11, 15, 19. Second difference 4, so 2n²", "Subtract 2n²: 3 − 2, 10 − 8, 21 − 18 = 1, 2, 3, which is n"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "Find the nth term of 6, 10, 14, 18, …", lines: ["The sequence goes up in 4s", "nth term = n + 4"], a: "4n + 2", w: ["Going up in 4s means 4n, not + 4", "4n gives 4, 8, 12, … so add 2"] },
      { q: "Find the nth term of 9, 7, 5, 3, …", lines: ["The difference is 2, so 2n", "9 − 2 = 7", "nth term = 2n + 7"], a: "11 − 2n", w: ["The sequence goes down, so the difference is −2", "−2n gives −2, −4, … so add 11"] }
    ] }
  ],
  ext: { qs: [
    { q: "The nth term of a sequence is ~n² − 6n + 10~. Show that every term is positive.", a: "(n − 3)² + 1 is always at least 1", w: ["n² − 6n + 10 = (n − 3)² − 9 + 10 = (n − 3)² + 1", "A square is never negative, so the term is at least 1"] },
    { q: "Find the nth term of 2, 9, 20, 35, 54, …", a: "2n² + n − 1", w: ["Differences 7, 11, 15, 19. Second difference 4, so 2n²", "Subtract 2n²: 0, 1, 2, 3, 4, which is n − 1"] },
    { q: "In an arithmetic sequence, the first two terms add up to 11 and the 5th term is 23. Find the nth term.", a: "5n − 2", w: ["a + (a + d) = 11 and a + 4d = 23", "a = 23 − 4d, so 46 − 8d + d = 11, giving d = 5", "a = 3"] },
    { q: "Is 2025 a term of the sequence 3, 8, 15, 24, 35, …? Explain.", a: "No", w: ["nth term = n² + 2n = (n + 1)² − 1", "(n + 1)² = 2026, but 2026 is not a square number (45² = 2025, 46² = 2116)"] },
    { q: "Which term of the sequence 2, 6, 18, 54, … is the first to be over 10 000?", a: "The 9th term (13 122)", w: ["nth term = 2 × 3ⁿ⁻¹", "3⁷ = 2187 gives 4374; 3⁸ = 6561 gives 13 122"] }
  ] }
};

// ---------- Equation of a line ----------
const lineG = big(plot({ xmin: -2, xmax: 5, ymin: -3, ymax: 9, ux: 38, uy: 24 }, P => P.seg(-1, -3, 5, 9, { w: 2.5 }) + P.text(4.4, 8.6, "L", { size: 15, b: true, a: "end" }), "A straight line L through (0, −1) and (3, 5) on a grid."));
ST["equation-of-a-line"] = {
  title: title("Equation of a Line"), intro,
  toolkit: ["y = mx + c: m is the gradient, c is the y-intercept   Gradient = {change in y/change in x}", "Parallel lines: same gradient   Perpendicular lines: gradients multiply to −1"],
  sections: [
    { name: "Section A – Fluency", cols: 2, qs: [
      { q: "Write down the gradient and y-intercept of ~y = 3x − 5~", a: "m = 3, c = −5" },
      { q: "Find the gradient and y-intercept of ~2y = 8x + 6~", a: "m = 4, c = 3", w: ["Divide by 2: y = 4x + 3"] },
      { q: "Find the gradient and y-intercept of ~x + y = 7~", a: "m = −1, c = 7", w: ["y = −x + 7"] },
      { q: "Find the gradient of the line through (1, 4) and (5, 16).", a: "3", w: ["{16 − 4/5 − 1} = {12/4}"] },
      { q: "Find the gradient of the line through (−2, 7) and (4, −5).", a: "−2", w: ["{−5 − 7/4 − (−2)} = {−12/6}"] },
      { q: "Find the midpoint of (−3, 8) and (5, 2).", a: "(1, 5)", w: ["({−3 + 5/2}, {8 + 2/2})"] },
      { q: "Does the point (3, 10) lie on the line ~y = 4x − 2~?", a: "Yes", w: ["4 × 3 − 2 = 10"] },
      { q: "Write the equation of the line with gradient −2 that passes through (0, 9).", a: "y = −2x + 9" }
    ] },
    { name: "Section B – Read the line", table: { head: ["Line", "Gradient", "y-intercept", "Crosses the x-axis at"], rows: [
      { cells: ["~y = 2x − 6~", null, null, null], ans: [null, "2", "−6", "(3, 0)"] },
      { cells: ["~y = 12 − 3x~", null, null, null], ans: [null, "−3", "12", "(4, 0)"] },
      { cells: ["~3y = 6x + 9~", null, null, null], ans: [null, "2", "3", "(−1.5, 0)"] },
      { cells: ["~4x + 2y = 8~", null, null, null], ans: [null, "−2", "4", "(2, 0)"] },
      { cells: ["~y = {1/2}x + 1~", null, null, null], ans: [null, "{1/2}", "1", "(−2, 0)"] },
      { cells: ["~x + 5y = 10~", null, null, null], ans: [null, "−{1/5}", "2", "(10, 0)"] }
    ] } },
    { name: "Section C – Problems", qs: [
      { q: "Find the equation of line L.", svg: lineG, a: "y = 2x − 1", w: ["It crosses the y-axis at −1", "From (0, −1) to (3, 5): up 6, across 3, so the gradient is 2"] },
      { q: "Find the equation of the line through (2, 7) and (6, 19).", a: "y = 3x + 1", w: ["m = {19 − 7/6 − 2} = 3", "7 = 3 × 2 + c, so c = 1"] },
      { q: "Find the equation of the line parallel to ~y = 5x − 2~ that passes through (3, 4).", a: "y = 5x − 11", w: ["Parallel, so m = 5", "4 = 5 × 3 + c, so c = −11"] },
      { q: "A taxi charges a fixed fee plus a cost per km. A 4 km trip costs £9.40 and a 10 km trip costs £18.40.", parts: ["Find the cost per km and the fixed fee.", "Write a formula for the cost, C, of a d km trip.", "What does the gradient of the graph of C against d mean?"], a: "(a) £1.50 per km, fee £3.40 (b) C = 1.5d + 3.4 (c) the cost per km", w: ["(a) 6 more km cost £9, so £1.50 per km", "9.40 − 4 × 1.50 = 3.40"] },
      { q: "Show that A(1, 3), B(3, 7) and C(6, 13) lie on a straight line.", a: "AB and BC both have gradient 2 and share point B", w: ["Gradient AB = {7 − 3/3 − 1} = 2", "Gradient BC = {13 − 7/6 − 3} = 2"] }
    ] },
    { name: "Section D – Working backwards", qs: [
      { q: "The line ~y = mx + 4~ passes through (6, −8). Find m.", a: "m = −2", w: ["−8 = 6m + 4", "6m = −12"] },
      { q: "M(3, 5) is the midpoint of AB. A is the point (−1, 2). Find B.", a: "B(7, 8)", w: ["From A to M: +4 across, +3 up", "Do the same again from M"] },
      { q: "Find the equation of the line perpendicular to ~y = 2x + 3~ that passes through (4, 1).", a: "y = −{1/2}x + 3", w: ["Perpendicular gradient = −{1/2} (2 × −{1/2} = −1)", "1 = −{1/2} × 4 + c, so c = 3"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "Find the gradient of the line through (2, 5) and (6, 7).", lines: ["Gradient = {6 − 2/7 − 5} = {4/2} = 2"], a: "{1/2}", w: ["The fraction is upside down: it should be change in y over change in x", "{7 − 5/6 − 2} = {2/4}"] },
      { q: "Find the gradient and y-intercept of ~2y = 6x − 4~", lines: ["Gradient = 6", "y-intercept = −4"], a: "Gradient 3, y-intercept −2", w: ["Make y the subject first: divide everything by 2", "y = 3x − 2"] }
    ] }
  ],
  ext: { qs: [
    { q: "Find the equation of the perpendicular bisector of A(2, 1) and B(6, 9).", a: "y = −{1/2}x + 7", w: ["Midpoint (4, 5)", "Gradient AB = {8/4} = 2, so the perpendicular gradient is −{1/2}", "5 = −{1/2} × 4 + c, so c = 7"] },
    { q: "The lines ~y = 2x + 1~ and ~y = 7 − x~ meet at P. Find P. Then find the area of the triangle made by the two lines and the x-axis.", a: "P(2, 5), area 18.75 units²", w: ["2x + 1 = 7 − x, so x = 2 and y = 5", "The lines cross the x-axis at −0.5 and 7: base 7.5", "Area = {1/2} × 7.5 × 5"] },
    { q: "A line through (k, 3) and (5, k) has a gradient of 2. Find k.", a: "k = {13/3}", w: ["{k − 3/5 − k} = 2", "k − 3 = 10 − 2k", "3k = 13"] },
    { q: "A(0, 0), B(4, 2) and C(2, 6) are the corners of a triangle. Show that angle ABC is 90°, then find the area of the triangle.", a: "Area 10 units²", w: ["Gradient AB = {2/4} = {1/2}. Gradient BC = {6 − 2/2 − 4} = −2", "{1/2} × −2 = −1, so AB is perpendicular to BC", "AB = √(4² + 2²) = √20, BC = √(2² + 4²) = √20", "Area = {1/2} × √20 × √20 = 10"] }
  ] }
};

// ---------- Averages and range ----------
const grouped = tbl([["Time (t min)", "0 < t ≤ 10", "10 < t ≤ 20", "20 < t ≤ 30", "30 < t ≤ 40"], ["Frequency", "5", "12", "8", "5"]], "Grouped frequency table of times: 0 to 10 minutes 5, 10 to 20 minutes 12, 20 to 30 minutes 8, 30 to 40 minutes 5.", [120, 104, 104, 104, 104]);
const groupedE = tbl([["Mass (m kg)", "0 < m ≤ 10", "10 < m ≤ 20"], ["Frequency", "3", "7"]], "Grouped table: 0 to 10 kg frequency 3, 10 to 20 kg frequency 7.", [120, 110, 110]);
const missing = tbl([["Score", "1", "2", "3"], ["Frequency", "5", "x", "3"]], "Table: score 1 frequency 5, score 2 frequency x, score 3 frequency 3.", [104, 70, 70, 70]);
ST["averages"] = {
  title: title("Averages and Range"), intro,
  toolkit: ["Mean = total ÷ how many   Median = middle value   Mode = most common", "Grouped data: estimate the mean using midpoints   Compare an average AND the range"],
  sections: [
    { name: "Section A – Fluency", cols: 2, qs: [
      { q: "Find the mean, median, mode and range of", line: "7, 3, 9, 3, 12, 8", a: "Mean 7, median 7.5, mode 3, range 9", w: ["Total 42, and 42 ÷ 6 = 7", "In order: 3, 3, 7, 8, 9, 12. Median = (7 + 8) ÷ 2"] },
      { q: "The mean of 5 numbers is 12. What is their total?", a: "60", w: ["5 × 12"] },
      { q: "The mean of 4 numbers is 9. A fifth number is added and the mean becomes 10. Find the fifth number.", a: "14", w: ["Before: 4 × 9 = 36. After: 5 × 10 = 50", "50 − 36"] },
      { q: "Write down five whole numbers with a mean of 6, a median of 5 and a mode of 4.", a: "For example 4, 4, 5, 8, 9", w: ["The total must be 5 × 6 = 30", "4 + 4 + 5 = 13, so the last two add to 17"] }
    ] },
    { name: "Section B – Frequency table", note: "Goals scored in 20 football matches. Complete the last column.", table: { head: ["Goals", "Frequency", "Goals × frequency"], rows: [
      { cells: ["0", "4", null], ans: [null, null, "0"] },
      { cells: ["1", "6", null], ans: [null, null, "6"] },
      { cells: ["2", "5", null], ans: [null, null, "10"] },
      { cells: ["3", "3", null], ans: [null, null, "9"] },
      { cells: ["4", "2", null], ans: [null, null, "8"] }
    ] } },
    { name: "Section C – Problems", qs: [
      { q: "Use your table from Section B. Find the mean, median and mode number of goals.", a: "Mean 1.65, median 1.5, mode 1", w: ["Total goals = 33, and 33 ÷ 20 = 1.65", "The median is between the 10th and 11th values: 1 and 2"] },
      { q: "The table shows how long 30 students took to finish a puzzle.", svg: grouped, parts: ["Write down the modal class.", "Which class contains the median?", "Work out an estimate of the mean.", "Why is your answer to (c) only an estimate?"], a: "(a) 10 < t ≤ 20 (b) 10 < t ≤ 20 (c) 19.3 minutes (d) we don't know the exact times", w: ["(b) The median is between the 15th and 16th values: 5 + 12 = 17", "(c) Midpoints 5, 15, 25, 35: 25 + 180 + 200 + 175 = 580", "580 ÷ 30 = 19.33…"] },
      { q: "Class A got a mean test mark of 64 with a range of 30. Class B got a mean of 58 with a range of 12. Compare the two classes.", a: "A did better on average; B's marks were more consistent", w: ["Compare the means: 64 > 58", "Compare the ranges: 12 < 30, so B's marks were closer together"] },
      { q: "The mean height of 12 boys is 158 cm. The mean height of 18 girls is 153 cm. Find the mean height of all 30 students.", a: "155 cm", w: ["12 × 158 = 1896 and 18 × 153 = 2754", "(1896 + 2754) ÷ 30 = 4650 ÷ 30"] }
    ] },
    { name: "Section D – Working backwards", qs: [
      { q: "Four whole numbers have a mean of 7, a median of 6, a mode of 3 and a range of 10. Find the four numbers.", a: "3, 3, 9, 13", w: ["The total is 28. Mode 3 means two 3s, the smallest", "Range 10, so the largest is 13", "28 − 3 − 3 − 13 = 9. Check the median: (3 + 9) ÷ 2 = 6"] },
      { q: "The mean score in this table is 1.9. Find x.", svg: missing, a: "x = 12", w: ["{5 + 2x + 9/8 + x} = 1.9", "14 + 2x = 15.2 + 1.9x", "0.1x = 1.2"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "Find the median of 8, 2, 9, 5, 4.", lines: ["8, 2, 9, 5, 4", "The middle number is 9"], a: "5", w: ["The numbers must be put in order first", "2, 4, 5, 8, 9"] },
      { q: "Estimate the mean mass.", svg: groupedE, lines: ["Mean = (3 + 7) ÷ 2 = 5 kg"], a: "12 kg", w: ["They found the mean of the frequencies, not the masses", "Midpoints 5 and 15: (5 × 3 + 15 × 7) ÷ 10 = 120 ÷ 10"] }
    ] }
  ],
  ext: { qs: [
    { q: "The mean of n numbers is 8. When the number 20 is added, the mean becomes 9. Find n.", a: "n = 11", w: ["8n + 20 = 9(n + 1)", "8n + 20 = 9n + 9"] },
    { q: "Five positive whole numbers have a mean of 6, a median of 7, a mode of 8 and a range of 7. Find them.", a: "1, 6, 7, 8, 8", w: ["Mode 8 and median 7: the two largest are 8 and 8", "Range 7, so the smallest is 1", "Total 30: 30 − 1 − 7 − 8 − 8 = 6"] },
    { q: "Show that the mean of five consecutive whole numbers is always the middle number.", a: "The mean is n, the middle number", w: ["Call them n − 2, n − 1, n, n + 1, n + 2", "Total = 5n, so the mean = 5n ÷ 5 = n"] },
    { q: "A student's mean mark in 6 tests is 72. What mark do they need in the 7th test to raise their mean to 75?", a: "93", w: ["7 × 75 = 525 and 6 × 72 = 432", "525 − 432"] }
  ] }
};
})();
