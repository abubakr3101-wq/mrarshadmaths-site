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
const garden = fig([[[[0, 0], [12, 0], [12, 8], [0, 8]], { sides: ["", "", "", ""] }], [[[1, 1], [11, 1], [11, 7], [1, 7]], { fill: "#fff" }]],
  { scale: 22, extra: (X, Y) => `<rect x="${X(0)}" y="${Y(8)}" width="${X(12) - X(0)}" height="${Y(0) - Y(8)}" fill="${GREY}" stroke="none"/>` + `<rect x="${X(1)}" y="${Y(7)}" width="${X(11) - X(1)}" height="${Y(1) - Y(7)}" fill="#fff" stroke="#17223b" stroke-width="2"/>` + `<rect x="${X(0)}" y="${Y(8)}" width="${X(12) - X(0)}" height="${Y(0) - Y(8)}" fill="none" stroke="#17223b" stroke-width="2"/>` + t(X(6), Y(4), "Garden", { size: 15 }) + t(X(6), Y(0.5), "Path, width x m", { size: 13 }) + t(X(6), Y(7) - 15, "10 m", { size: 15 }) + t(X(11) - 22, Y(4), "6 m", { size: 15 }) },
  "A 10 m by 6 m garden with a path of width x m all the way round it.");
// Sketches (answers and question diagrams)
const sk1 = QG.sk(x => x * x - 2 * x - 8, { xa: -3, xb: 5, sx: 26, W: 280, H: 230, ox: 110 }, [[-2, 0, "(−2, 0)", -6, 16], [4, 0, "(4, 0)", 6, 16], [0, -8, "(0, −8)", -8, 4], [1, -9, "(1, −9)", 8, 14]], "Sketch of y = x² − 2x − 8: a U-shaped curve crossing the x-axis at −2 and 4, the y-axis at −8, with turning point (1, −9).");
const sk2 = QG.sk(x => (x + 2) ** 2 + 1, { xa: -5, xb: 1, sx: 30, W: 280, H: 230, ox: 200 }, [[-2, 1, "(−2, 1)", -6, 27], [0, 5, "(0, 5)", 8, 6]], "Sketch of y = (x + 2)² + 1: a U-shaped curve above the x-axis with turning point (−2, 1), crossing the y-axis at 5.");
const sk3 = QG.sk(x => 3 + 2 * x - x * x, { xa: -2, xb: 4, sx: 30, W: 280, H: 230, ox: 110 }, [[-1, 0, "(−1, 0)", -6, -8], [3, 0, "(3, 0)", 6, -8], [0, 3, "(0, 3)", -8, -6], [1, 4, "(1, 4)", 10, 6]], "Sketch of y = 3 + 2x − x²: an n-shaped curve crossing the x-axis at −1 and 3, the y-axis at 3, with turning point (1, 4).");
const skW = big(QG.sk(x => 2 * (x + 1) * (x - 5), { xa: -2, xb: 6, sx: 26, W: 280, H: 230, ox: 90 }, [[-1, 0, "(−1, 0)", -6, 16], [5, 0, "(5, 0)", 6, 16], [0, -10, "(0, −10)", -8, 4]], "A U-shaped curve crossing the x-axis at (−1, 0) and (5, 0) and the y-axis at (0, −10)."));
const arch = big(plot({ xmin: 0, xmax: 8, ymin: 0, ymax: 9, ux: 40, uy: 26, xstep: 1, ystep: 1, gx: 1, gy: 1, zero: true, xlab: "x (m)", ylab: "y (m)" },
  P => P.fn(x => -0.5 * (x * x - 8 * x), 0, 8) + P.seg(2.5, 0, 2.5, 6, { dash: "6 4", w: 2 }) + P.seg(2.5, 6, 5.5, 6, { dash: "6 4", w: 2 }) + P.seg(5.5, 6, 5.5, 0, { dash: "6 4", w: 2 }) + P.text(4, 3, "Lorry", { size: 14 }),
  "A tunnel arch from (0, 0) to (8, 0) with its highest point at (4, 8). A lorry 3 m wide and 6 m tall is drawn dashed in the middle."));

ST["quadratics"] = {
  title: title("Quadratics"), intro,
  toolkit: ["Factorising ax² + bx + c: find two numbers that multiply to ac and add to b, then split the middle term.",
    "Completing the square: x² + bx + c = (x + {b/2})² − ({b/2})² + c. The turning point of y = (x + p)² + q is (−p, q).",
    "Quadratic formula: if ax² + bx + c = 0, then ~x = {−b ± √(b² − 4ac)/2a}~"],
  sections: [
    { name: "Section A – Factorising when a = 1", qs: [
      { q: "Factorise ~x² + 11x + 28~", a: "(x + 4)(x + 7)", w: ["4 × 7 = 28 and 4 + 7 = 11"] },
      { q: "Factorise ~x² − 2x − 35~", a: "(x − 7)(x + 5)", w: ["−7 × 5 = −35 and −7 + 5 = −2"] },
      { q: "Factorise ~x² − 81~", a: "(x + 9)(x − 9)", w: ["Difference of two squares: 81 = 9²"] },
      { q: "Solve ~x² + 2x − 24 = 0~", a: "x = 4 or x = −6", w: ["(x − 4)(x + 6) = 0"] },
      { q: "Solve ~x² = 7x~", a: "x = 0 or x = 7", w: ["x² − 7x = 0", "x(x − 7) = 0"] },
      { q: "The area of this rectangle is 32 cm².", svg: rectQ, parts: ["Show that ~x² + 2x − 35 = 0~", "Find the perimeter of the rectangle."], a: "(b) 24 cm", w: ["(a) (x + 3)(x − 1) = 32", "x² + 2x − 3 = 32, so x² + 2x − 35 = 0", "(b) (x + 7)(x − 5) = 0, so x = 5 (a length can't be negative)", "Sides 8 cm and 4 cm: 2 × (8 + 4)"] },
      { q: "Form and solve an equation to find x. Then find the area of the triangle.", svg: triQ, a: "x = 5, area 30 cm²", w: ["x² + (x + 7)² = 13²", "2x² + 14x + 49 = 169, so x² + 7x − 60 = 0", "(x + 12)(x − 5) = 0, so x = 5", "Area = {1/2} × 5 × 12"] },
      { q: "The product of two consecutive odd numbers is 143. Form and solve an equation to find the two numbers.", a: "11 and 13 (or −13 and −11)", w: ["n(n + 2) = 143", "n² + 2n − 143 = 0", "(n + 13)(n − 11) = 0"] },
      { q: "The equation ~x² + bx + c = 0~ has solutions x = −3 and x = 8. Find b and c.", a: "b = −5, c = −24", w: ["(x + 3)(x − 8) = x² − 8x + 3x − 24 = x² − 5x − 24"] },
      { q: "Spot the mistake: explain it, then correct it. Solve ~x² − 5x − 14 = 0~", lines: ["(x − 7)(x + 2) = 0", "x = −7 or x = 2"], a: "x = 7 or x = −2", w: ["The factorising is right, but the signs of the solutions are wrong", "x − 7 = 0 gives x = 7, and x + 2 = 0 gives x = −2"] }
    ] },
    { name: "Section B – Factorising when a is bigger than 1", qs: [
      { q: "Factorise ~2x² + 7x + 3~", a: "(2x + 1)(x + 3)", w: ["ac = 6: 6 × 1 = 6 and 6 + 1 = 7", "2x² + 6x + x + 3 = 2x(x + 3) + 1(x + 3)"] },
      { q: "Factorise ~3x² + 14x + 8~", a: "(3x + 2)(x + 4)", w: ["ac = 24: 12 × 2 = 24 and 12 + 2 = 14", "3x² + 12x + 2x + 8 = 3x(x + 4) + 2(x + 4)"] },
      { q: "Factorise ~6x² − x − 2~", a: "(3x − 2)(2x + 1)", w: ["ac = −12: −4 × 3 = −12 and −4 + 3 = −1", "6x² − 4x + 3x − 2 = 2x(3x − 2) + 1(3x − 2)"] },
      { q: "Solve ~5x² + 13x − 6 = 0~", a: "x = {2/5} or x = −3", w: ["ac = −30: 15 × (−2) = −30 and 15 − 2 = 13", "5x² + 15x − 2x − 6 = 5x(x + 3) − 2(x + 3)", "(5x − 2)(x + 3) = 0"] },
      { q: "A tile pattern grows so that pattern number n uses ~2n² + 3n~ tiles. Which pattern uses exactly 230 tiles?", a: "Pattern 10", w: ["2n² + 3n − 230 = 0", "ac = −460: 23 × (−20) = −460 and 23 − 20 = 3", "(2n + 23)(n − 10) = 0", "n must be a positive whole number, so n = 10"] },
      { q: "~(2x + p)(x + q) = 2x² + 11x + 12~, where p and q are positive whole numbers. Find p and q.", a: "p = 3, q = 4", w: ["Expanding gives 2x² + (2q + p)x + pq", "pq = 12 and 2q + p = 11", "Try pairs: p = 3, q = 4 gives 8 + 3 = 11"] },
      { q: "Spot the mistake: explain it, then correct it. Factorise ~3x² + 10x − 8~", lines: ["(3x + 4)(x − 2)"], a: "(3x − 2)(x + 4)", w: ["Check: (3x + 4)(x − 2) = 3x² − 2x − 8, which has the wrong middle term", "ac = −24: 12 × (−2) = −24 and 12 − 2 = 10", "3x² + 12x − 2x − 8 = 3x(x + 4) − 2(x + 4)"] }
    ] },
    { name: "Section C – Completing the square and finding the turning point", qs: [
      { q: "Write ~x² + 8x + 5~ in the form ~(x + p)² + q~", a: "(x + 4)² − 11", w: ["(x + 4)² = x² + 8x + 16", "x² + 8x + 5 = (x + 4)² − 16 + 5"] },
      { q: "Write ~x² − 6x + 14~ in the form ~(x + p)² + q~. Write down the turning point of ~y = x² − 6x + 14~.", a: "(x − 3)² + 5, turning point (3, 5)", w: ["(x − 3)² = x² − 6x + 9", "x² − 6x + 14 = (x − 3)² − 9 + 14"] },
      { q: "Write down the turning point of ~y = (x − 5)² − 2~. Is it a maximum or a minimum?", a: "(5, −2), a minimum", w: ["(x − 5)² is smallest (0) when x = 5", "The curve is U-shaped, so the turning point is a minimum"] },
      { q: "Write ~x² − 3x + 1~ in the form ~(x + p)² + q~ and find the turning point of ~y = x² − 3x + 1~.", a: "(x − {3/2})² − {5/4}, turning point ({3/2}, −{5/4})", w: ["(x − {3/2})² = x² − 3x + {9/4}", "1 − {9/4} = −{5/4}"] },
      { q: "Write ~2x² + 12x + 13~ in the form ~a(x + p)² + q~", a: "2(x + 3)² − 5", w: ["2(x² + 6x) + 13", "2[(x + 3)² − 9] + 13 = 2(x + 3)² − 18 + 13"] },
      { q: "A firework is launched upwards. Its height after t seconds is ~h = 30t − 5t²~ metres.", parts: ["Write h in the form ~a − 5(t − b)²~.", "Find the greatest height and when it happens."], a: "(a) h = 45 − 5(t − 3)² (b) 45 m after 3 seconds", w: ["(a) h = −5(t² − 6t) = −5[(t − 3)² − 9] = 45 − 5(t − 3)²", "(b) 5(t − 3)² is smallest (0) when t = 3, so h = 45"] },
      { q: "A shop sells phone cases for £x each. Its daily profit is ~P = 24x − x² − 80~ pounds. Use completing the square to find the price that gives the greatest profit, and that profit.", a: "£12 gives £64", w: ["P = −(x² − 24x) − 80 = −[(x − 12)² − 144] − 80", "P = 64 − (x − 12)², greatest when x = 12"] },
      { q: "The graph of ~y = x² + bx + c~ has its turning point at (4, −9). Find b and c.", a: "b = −8, c = 7", w: ["y = (x − 4)² − 9 = x² − 8x + 16 − 9"] },
      { q: "Spot the mistake: explain it, then correct it. Write ~x² − 8x + 3~ in the form ~(x + p)² + q~", lines: ["(x − 4)² = x² − 8x + 16", "x² − 8x + 3 = (x − 4)² + 16 + 3 = (x − 4)² + 19"], a: "(x − 4)² − 13", w: ["The 16 must be subtracted, not added, to cancel the extra 16", "(x − 4)² − 16 + 3"] }
    ] },
    { name: "Section D – Quadratic formula", qs: [
      { q: "Solve ~x² + 4x − 3 = 0~. Give your answers to 2 decimal places.", a: "x = 0.65 or x = −4.65", w: ["a = 1, b = 4, c = −3", "b² − 4ac = 16 + 12 = 28", "~x = {−4 ± √28/2}~"] },
      { q: "Solve ~2x² − 3x − 7 = 0~. Give your answers to 2 decimal places.", a: "x = 2.77 or x = −1.27", w: ["a = 2, b = −3, c = −7", "b² − 4ac = 9 + 56 = 65", "~x = {3 ± √65/4}~"] },
      { q: "A rectangular field is 5 m longer than it is wide. Its area is 60 m². Find the width of the field, correct to 2 decimal places.", a: "5.64 m", w: ["w(w + 5) = 60, so w² + 5w − 60 = 0", "b² − 4ac = 25 + 240 = 265", "~w = {−5 ± √265/2}~ = 5.639… or −10.6…", "A width can't be negative"] },
      { q: "A ball is thrown from a balcony. Its height after t seconds is ~h = 2 + 15t − 5t²~ metres. Find when the ball hits the ground, correct to 2 decimal places.", a: "3.13 seconds", w: ["5t² − 15t − 2 = 0", "b² − 4ac = 225 + 40 = 265", "~t = {15 ± √265/10}~ = 3.127… or −0.127…", "Time can't be negative"] },
      { q: "Spot the mistake: explain it, then correct it. Solve ~2x² + 5x − 1 = 0~ to 2 decimal places.", lines: ["b² − 4ac = 25 − 4 × 2 × 1 = 17", "~x = {−5 ± √17/4}~ = −0.22 or −2.28"], a: "x = 0.19 or x = −2.69", w: ["c = −1, so −4ac = −4 × 2 × (−1) = +8", "b² − 4ac = 25 + 8 = 33", "~x = {−5 ± √33/4}~"] }
    ] },
    { name: "Section E – Sketching quadratics", note: "On each sketch, label where the curve crosses the axes and its turning point.", qs: [
      { q: "Sketch the graph of ~y = x² − 2x − 8~", svg: QG.blank, a: "Crosses at (−2, 0), (4, 0) and (0, −8). Turning point (1, −9).", asvg: sk1, w: ["Roots: (x + 2)(x − 4) = 0, so x = −2 or 4", "y-axis: x = 0 gives y = −8", "Turning point: (x − 1)² − 9, so (1, −9)"] },
      { q: "Sketch the graph of ~y = (x + 2)² + 1~", svg: QG.blank, a: "Turning point (−2, 1). Crosses the y-axis at (0, 5). It does not cross the x-axis.", asvg: sk2, w: ["Turning point (−2, 1), a minimum", "x = 0 gives y = 4 + 1 = 5", "The lowest point is above the x-axis, so there are no roots"] },
      { q: "Sketch the graph of ~y = 3 + 2x − x²~", svg: QG.blank, a: "Crosses at (−1, 0), (3, 0) and (0, 3). Turning point (1, 4), a maximum.", asvg: sk3, w: ["−x² means an n-shaped curve", "3 + 2x − x² = (3 − x)(1 + x), so x = 3 or −1", "Turning point halfway between: x = 1, y = 3 + 2 − 1 = 4"] },
      { q: "Use completing the square to show that the graph of ~y = x² − 4x + 7~ never crosses the x-axis.", a: "y = (x − 2)² + 3, which is always at least 3", w: ["x² − 4x + 7 = (x − 2)² − 4 + 7 = (x − 2)² + 3", "(x − 2)² ≥ 0, so y ≥ 3 for every x", "y is never 0, so the curve never crosses the x-axis"] },
      { q: "This is a sketch of ~y = ax² + bx + c~. Find a, b and c.", svg: skW, a: "a = 2, b = −8, c = −10", w: ["Roots −1 and 5, so y = a(x + 1)(x − 5)", "x = 0: a × 1 × (−5) = −10, so a = 2", "2(x² − 4x − 5) = 2x² − 8x − 10"] }
    ] }
  ],
  ext: { qs: [
    { q: "A garden is 10 m by 6 m. A path of width x m goes all the way round it. The garden and path together have an area of 96 m². Show that ~x² + 8x − 9 = 0~ and find the width of the path.", svg: garden, a: "1 m", w: ["(10 + 2x)(6 + 2x) = 96", "60 + 32x + 4x² = 96", "4x² + 32x − 36 = 0, then divide by 4", "(x + 9)(x − 1) = 0, so x = 1"] },
    { q: "A tunnel arch is modelled by ~y = 4x − {1/2}x²~, where x and y are in metres. A lorry 3 m wide and 6 m tall drives through the middle of the tunnel. Will it fit? Show your working.", svg: arch, a: "Yes: the arch is 6.875 m high at the lorry's sides", w: ["The arch meets the ground at x = 0 and x = 8, so the middle is x = 4", "The lorry's sides are at x = 2.5 and x = 5.5", "x = 2.5: y = 10 − 3.125 = 6.875 m, which is more than 6 m"] },
    { q: "Find the values of k for which ~x² − 6x + k = 0~ has two different solutions.", a: "k < 9", w: ["x² − 6x + k = (x − 3)² − 9 + k", "Two solutions when (x − 3)² = 9 − k has two values, so 9 − k > 0", "Or: b² − 4ac = 36 − 4k > 0"] },
    { q: "Find the greatest value of ~{12/x² + 6x + 13}~ and the value of x where it happens.", a: "3, when x = −3", w: ["x² + 6x + 13 = (x + 3)² + 4", "The smallest value of the bottom is 4, when x = −3", "12 ÷ 4 = 3"] }
  ] }
};

// ---------- Proportion ----------
const cheese = big(plot({ xmin: 0, xmax: 5, ymin: 0, ymax: 35, ux: 56, uy: 6.4, xstep: 1, ystep: 5, gx: 0.5, gy: 5, zero: true, xlab: "Mass (kg)", ylab: "Cost (£)" },
  P => P.seg(0, 0, 5, 35, { w: 2.5 }), "A straight line through the origin and the point (4, 28): the cost of cheese against its mass."));
// Four small first-quadrant graphs A to D for matching.
const propPanels = (() => {
  const { path } = window.D, pw = 150, ph = 120, fs = [x => 0.8 * x, x => 0.09 * x * x, x => 6 / x, x => 1.5 + 0.5 * x];
  let s = "";
  fs.forEach((f, i) => {
    const gx = (i % 2) * (pw + 40) + 30, gy = Math.floor(i / 2) * (ph + 40) + 28, ox = gx, oy = gy + ph;
    s += ln(ox, oy, gx + pw, oy, { w: 1.4, arrow: true }) + ln(ox, oy, ox, gy, { w: 1.4, arrow: true }) + t(gx + pw + 8, oy + 4, "x", { size: 13 }) + t(ox, gy - 6, "y", { size: 13 }) + t(gx - 14, gy + 8, "ABCD"[i], { size: 16, b: true });
    let d = "", first = true;
    for (let k = 1; k <= 100; k++) { const x = 10 * k / 100, y = f(x), X = ox + x * 13, Y = oy - y * 13; if (Y < gy + 2) { first = true; continue; } d += (first ? "M" : "L") + X.toFixed(1) + "," + Y.toFixed(1); first = false; }
    s += path((i === 2 ? "" : `M${ox},${(oy - f(0) * 13).toFixed(1)}`) + (i === 2 ? d : d.replace(/^M/, "L")), { w: 2.4 });
  });
  return big(svg(2 * (pw + 40) + 10, 2 * (ph + 40) + 10, s, "Four graphs. A: a straight line through the origin. B: a curve through the origin that gets steeper. C: a curve that falls steeply then levels off, never touching either axis. D: a straight line that crosses the y-axis above the origin.", 400));
})();
const invG = big(plot({ xmin: 0, xmax: 12, ymin: 0, ymax: 10, ux: 30, uy: 24, xstep: 1, ystep: 1, gx: 1, gy: 1, zero: true, xlab: "x", ylab: "y" },
  P => P.fn(x => 18 / x, 1.8, 12) + P.pt(2, 9) + P.text(2.3, 9.2, "(2, 9)", { size: 14, a: "start" }) + P.pt(12, 1.5),
  "The curve of y against x falls from the point (2, 9) and levels off towards the x-axis."));
const invAns = QG.sk(x => 4 / x, { xa: 0.25, xb: 8, sx: 30, W: 280, H: 220, ox: 20 }, [], "Sketch of inverse proportion: a curve in the first quadrant that falls steeply and then levels off, getting closer to both axes without touching them.");

const propTbl = tbl([["y is …", "x = 2", "x = 4", "x = 5", "x = 10"], ["directly proportional to x", "y = 8", "", "", ""], ["inversely proportional to x", "y = 10", "", "", ""], ["directly proportional to x²", "y = 12", "", "", ""], ["inversely proportional to x", "", "", "y = 6", ""], ["inversely proportional to x²", "y = 25", "", "", ""]],
  "A table with five rows to complete. Row 1: y directly proportional to x, y = 8 when x = 2. Row 2: y inversely proportional to x, y = 10 when x = 2. Row 3: y directly proportional to x squared, y = 12 when x = 2. Row 4: y inversely proportional to x, y = 6 when x = 5. Row 5: y inversely proportional to x squared, y = 25 when x = 2.", [245, 62, 62, 62, 62]);
ST["proportion"] = {
  title: title("Proportion"), intro,
  toolkit: ["Direct proportion: double one amount, double the other. Inverse proportion: double one amount, halve the other.",
    "As equations: y = kx (direct), y = {k/x} (inverse), and others like y = kx², y = k√x, y = {k/x²}. Always find k first.",
    "If x is multiplied by m: for y = kx, y is multiplied by m;  for y = kx², by m²;  for y = {k/x}, y is divided by m"],
  sections: [
    { name: "Section A – Direct and inverse proportion: worded problems", qs: [
      { q: "5 pens cost £3.40. Find the cost of 8 pens.", a: "£5.44", w: ["1 pen: 3.40 ÷ 5 = £0.68", "0.68 × 8"] },
      { q: "A recipe for 4 people uses 300 g of flour. How much flour is needed for 10 people?", a: "750 g", w: ["1 person: 75 g", "75 × 10"] },
      { q: "6 workers build a wall in 10 days. How long would 4 workers take?", a: "15 days", w: ["6 × 10 = 60 worker-days", "60 ÷ 4"] },
      { q: "Shampoo comes in two sizes: 250 ml for £1.80, or 400 ml for £2.75. Which size is better value? Show your working.", a: "The 400 ml bottle", w: ["250 ml: 180 ÷ 250 = 0.72p per ml", "400 ml: 275 ÷ 400 = 0.6875p per ml", "The 400 ml bottle costs less per ml"] },
      { q: "£1 = 4.6 dirhams (AED). A pair of trainers costs 1150 AED in Dubai and £245 in London. Where are they cheaper, and by how much in pounds?", a: "London, by £5", w: ["1150 ÷ 4.6 = £250", "250 − 245 = 5"] },
      { q: "A journey takes 3 hours at an average speed of 60 mph. How long would it take at 50 mph? Give your answer in hours and minutes.", a: "3 hours 36 minutes", w: ["Distance = 60 × 3 = 180 miles", "180 ÷ 50 = 3.6 hours", "0.6 × 60 = 36 minutes"] },
      { q: "A farmer has enough hay to feed 12 horses for 15 days. The farmer sells 3 horses. How many extra days will the hay now last?", a: "5 extra days", w: ["12 × 15 = 180 horse-days", "180 ÷ 9 = 20 days", "20 − 15"] },
      { q: "Spot the mistake: explain it, then correct it. 4 people paint a fence in 6 hours. How long would 8 people take?", lines: ["Double the people, double the time", "6 × 2 = 12 hours"], a: "3 hours", w: ["More people means less time: this is inverse proportion", "4 × 6 = 24 person-hours, 24 ÷ 8"] }
    ] },
    { name: "Section B – Proportion in equations", qs: [
      { q: "y is directly proportional to x. y = 21 when x = 3. Find a formula for y in terms of x, then find y when x = 8.", a: "y = 7x, y = 56", w: ["y = kx: 21 = 3k, so k = 7", "y = 7 × 8"] },
      { q: "y is inversely proportional to x. y = 12 when x = 5. Find a formula for y in terms of x, then find y when x = 4.", a: "y = {60/x}, y = 15", w: ["y = {k/x}: k = 12 × 5 = 60", "y = 60 ÷ 4"] },
      { q: "y is directly proportional to x². y = 48 when x = 4. Find y when x = 5.", a: "75", w: ["48 = k × 16, so k = 3", "y = 3 × 25"] },
      { q: "y is directly proportional to √x. y = 10 when x = 4. Find y when x = 49.", a: "35", w: ["10 = k × 2, so k = 5", "y = 5 × 7"] },
      { q: "y is inversely proportional to x². y = 2 when x = 3. Find y when x = 6.", a: "0.5", w: ["2 = {k/9}, so k = 18", "y = 18 ÷ 36"] },
      { q: "Complete the table. Find k first for each row.", svg: propTbl, a: "Row 1: 16, 20, 40. Row 2: 5, 4, 2. Row 3: 48, 75, 300. Row 4: 15, 7.5, 3. Row 5: 6.25, 4, 1.", w: ["Row 1: y = 4x", "Row 2: y = {20/x}", "Row 3: y = 3x²", "Row 4: y = {30/x}", "Row 5: y = {100/x²}"] },
      { q: "The distance, d metres, a stone falls is directly proportional to the square of the time, t seconds. It falls 20 m in 2 seconds.", parts: ["Find a formula for d in terms of t.", "How far does it fall in 5 seconds?", "How long does it take to fall 180 m?"], a: "(a) d = 5t² (b) 125 m (c) 6 seconds", w: ["(a) 20 = k × 4, so k = 5", "(b) 5 × 25 = 125", "(c) 180 = 5t², so t² = 36"] },
      { q: "p is inversely proportional to q. p = 9 when q = 4. Find q when p = 3.", a: "q = 12", w: ["k = 9 × 4 = 36", "3 = {36/q}, so q = 36 ÷ 3"] },
      { q: "Spot the mistake: explain it, then correct it. y is inversely proportional to x, and y = 8 when x = 3. Find y when x = 6.", lines: ["k = 8 ÷ 3 = {8/3}", "y = {8/3} × 6 = 16"], a: "y = 4", w: ["They used direct proportion (y = kx)", "Inverse: k = xy = 3 × 8 = 24", "y = 24 ÷ 6"] }
    ] },
    { name: "Section C – Increase and decrease", qs: [
      { q: "y is directly proportional to x. x is increased by 30%. Find the percentage change in y.", a: "30% increase", w: ["y × 1.3"] },
      { q: "y is directly proportional to x². x is tripled. What happens to y?", a: "y is multiplied by 9", w: ["3² = 9"] },
      { q: "y is inversely proportional to x. x is increased by 25%. Find the percentage change in y.", a: "20% decrease", w: ["y ÷ 1.25 = y × 0.8"] },
      { q: "y is inversely proportional to x². x is halved. What happens to y?", a: "y is multiplied by 4", w: ["y ÷ ({1/2})² = y ÷ {1/4} = y × 4"] },
      { q: "y is directly proportional to x³. x is decreased by 10%. Find the percentage change in y.", a: "27.1% decrease", w: ["0.9³ = 0.729", "1 − 0.729 = 0.271"] },
      { q: "The area of a photo is directly proportional to the square of its width. The width is increased by 20%. Find the percentage increase in the area.", a: "44%", w: ["1.2² = 1.44"] },
      { q: "y is directly proportional to xⁿ. When x is doubled, y is multiplied by 8. Find n.", a: "n = 3", w: ["2ⁿ = 8"] },
      { q: "Spot the mistake: explain it, then correct it. y is directly proportional to x². x is increased by 10%. Find the percentage increase in y.", lines: ["x goes up by 10%, so y goes up by 10% × 2 = 20%"], a: "21%", w: ["The multipliers are squared, not the percentages doubled", "1.1² = 1.21"] }
    ] },
    { name: "Section D – Graphs of direct and inverse proportion", qs: [
      { q: "Match each graph A to D to one of these: (i) y is directly proportional to x, (ii) y is directly proportional to x², (iii) y is inversely proportional to x, (iv) y is not proportional to x.", svg: propPanels, a: "A (i), B (ii), C (iii), D (iv)", w: ["A is a straight line through (0, 0)", "B curves upwards from (0, 0)", "C falls and never touches the axes", "D is straight but does not go through (0, 0)"] },
      { q: "The graph shows the cost of buying cheese.", svg: cheese, parts: ["How does the graph show that cost is directly proportional to mass?", "Find the cost of 3.5 kg of cheese."], a: "(a) It is a straight line through (0, 0) (b) £24.50", w: ["(b) 4 kg costs £28, so 1 kg costs £7", "7 × 3.5"] },
      { q: "The graph shows y against x, where y is inversely proportional to x.", svg: invG, parts: ["Find a formula for y in terms of x.", "Find y when x = 6.", "The curve passes through (12, a). Find a."], a: "(a) y = {18/x} (b) 3 (c) 1.5", w: ["(a) k = xy = 2 × 9 = 18", "(b) 18 ÷ 6 = 3", "(c) 18 ÷ 12 = 1.5"] },
      { q: "Sketch the graph of y against x, for x > 0, when y is inversely proportional to x. Explain why it never touches either axis.", svg: QG.blank, a: "xy = k, so neither x nor y can be 0", asvg: invAns, w: ["y = {k/x}: as x gets bigger, y gets smaller but is never 0", "x = 0 is not allowed (you can't divide by 0)"] }
    ] }
  ],
  ext: { qs: [
    { q: "y is directly proportional to x². Show that when x is increased by 50%, y increases by 125%.", a: "y is multiplied by 2.25, an increase of 125%", w: ["x becomes 1.5x", "y = k(1.5x)² = 2.25kx²", "× 2.25 is an increase of 125%"] },
    { q: "The force F between two magnets is inversely proportional to the square of the distance d between them. F = 20 when d = 3.", parts: ["Find F when d = 5.", "Find d when F = 5.", "The distance is increased by 25%. Find the percentage decrease in F."], a: "(a) 7.2 (b) 6 (c) 36%", w: ["F = {k/d²}: k = 20 × 9 = 180", "(a) 180 ÷ 25 = 7.2", "(b) 5 = {180/d²}, so d² = 36", "(c) F ÷ 1.25² = F ÷ 1.5625 = F × 0.64"] },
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
// Cone with a small cone cut off the top (heights 5 cm and 15 cm), to scale.
const frust = (() => {
  const k = 14, cx = 120, top = 20, H = 15 * k, R = 6 * k, cut = top + 5 * k, r = R / 3;
  let s = ln(cx, top, cx - R, top + H) + ln(cx, top, cx + R, top + H);
  s += `<ellipse cx="${cx}" cy="${top + H}" rx="${R}" ry="14" fill="none" stroke="#17223b" stroke-width="2"/>`;
  s += `<ellipse cx="${cx}" cy="${cut}" rx="${r}" ry="5" fill="none" stroke="#17223b" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  s += ln(cx, top, cx, top + H, { dash: "4 4", w: 1.4 });
  s += ln(cx + R + 18, top, cx + R + 18, cut, { w: 1.4 }) + ln(cx + R + 12, top, cx + R + 24, top, { w: 1.4 }) + ln(cx + R + 12, cut, cx + R + 24, cut, { w: 1.4 }) + t(cx + R + 30, (top + cut) / 2 + 5, "5 cm", { size: 14, a: "start" });
  s += ln(cx + R + 56, top, cx + R + 56, top + H, { w: 1.4 }) + ln(cx + R + 50, top, cx + R + 62, top, { w: 1.4 }) + ln(cx + R + 50, top + H, cx + R + 62, top + H, { w: 1.4 }) + t(cx + R + 68, top + H / 2 + 5, "15 cm", { size: 14, a: "start" });
  return svg(cx + R + 120, top + H + 24, s, "A cone 15 cm tall. A small cone 5 cm tall is cut off the top, leaving a frustum.", 300);
})();
// AD = 5, DB = 3, BC = 12 (1 unit = 1.6 cm).
const nestX = nest(5, 7.5, 5.625, 5 / 8, { AD: "5 cm", DB: "3 cm", BC: "12 cm" }, "Triangle ABC with D on AB and E on AC, DE parallel to BC. AD = 5 cm, DB = 3 cm, BC = 12 cm.");
const isoM = fig([[[[0, 0], [8, 0], [4, 6]], { verts: ["B", "C", "A"], ticks: { 1: 1, 2: 1 } }], [[[4, 6], [4, 0]], {}]], { scale: 28, extra: (X, Y) =>
  t(X(4), Y(0) + 17, "M", { size: 15, b: true }) + window.D.ticks(X(0), Y(0), X(4), Y(0), 2) + window.D.ticks(X(4), Y(0), X(8), Y(0), 2) }, "Isosceles triangle ABC with AB = AC. M is the midpoint of BC and AM is drawn.");

// Five shapes on a grid for spotting congruence: B is A reflected, C is A rotated, D is A enlarged, E is a different shape.
const congShapes = (() => {
  const L = [[0, 0], [3, 0], [3, 1], [1, 1], [1, 3], [0, 3]], mv = (P, dx, dy) => P.map(([x, y]) => [x + dx, y + dy]);
  const A = mv(L, 0, 0), B = mv(L.map(([x, y]) => [3 - x, y]), 5, 0), C = mv(L.map(([x, y]) => [y, 3 - x]), 10, 0);
  const D = mv(L.map(([x, y]) => [x * 1.5, y * 1.5]), 0, -6), E = mv([[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [0, 2]], 6.5, -5);
  const lab = [[A, "A"], [B, "B"], [C, "C"], [D, "D"], [E, "E"]];
  return fig([], { scale: 24, also: [[-1, -7], [14, 4]], extra: (X, Y) => {
    let g = ""; for (let x = -1; x <= 14; x++) g += `<line x1="${X(x)}" y1="${Y(-7)}" x2="${X(x)}" y2="${Y(4)}" stroke="#c8d3e6" stroke-width="1"/>`;
    for (let y = -7; y <= 4; y++) g += `<line x1="${X(-1)}" y1="${Y(y)}" x2="${X(14)}" y2="${Y(y)}" stroke="#c8d3e6" stroke-width="1"/>`;
    const shapes = lab.map(([P]) => poly(P.map(([x, y]) => [X(x), Y(y)]), { w: 2.4, fill: "rgba(29,78,216,0.08)" })).join("");
    const names = lab.map(([P, l]) => { const xs = P.map(p => p[0]), ys = P.map(p => p[1]); return t(X((Math.min(...xs) + Math.max(...xs)) / 2), Y(Math.min(...ys)) + 20, l, { size: 16, b: true }); }).join("");
    return g + shapes + names;
  } }, "Five shapes on a square grid. A is an L shape 3 squares wide and 3 squares tall. B is A reflected. C is A rotated. D is A enlarged by scale factor 1.5. E is a shorter L shape, 3 wide and 2 tall.");
})();
const sfTbl = tbl([["Length factor", "Area factor", "Volume factor"], ["2", "", ""], ["", "9", ""], ["", "", "64"], ["{1/2}", "", ""], ["1.5", "", ""]], "A table to complete with columns length factor, area factor and volume factor. Row 1: length 2. Row 2: area 9. Row 3: volume 64. Row 4: length one half. Row 5: length 1.5.", [150, 150, 150]);

ST["similarity-congruence"] = {
  title: title("Similarity and Congruence"), intro,
  toolkit: ["Congruent: exactly the same shape and size (it may be rotated or reflected). Triangles are congruent by SSS, SAS, ASA or RHS.",
    "Similar: same shape, every length × k (the length scale factor). Areas × k². Volumes × k³. Working back: square root the area factor, cube root the volume factor."],
  sections: [
    { name: "Section A – Congruent shapes: what they are and how to spot them", qs: [
      { q: "Which shapes are congruent to shape A? Explain why each of the others is not.", svg: congShapes, a: "B and C are congruent to A. D is not (it is an enlargement). E is not (different shape).", w: ["B is A reflected and C is A rotated: same shape and size", "D has every length × 1.5, so it is similar but bigger", "E is only 2 squares tall, so it is a different shape"] },
      { q: "Triangle A has sides 5 cm, 7 cm and 9 cm. Triangle B has sides 9 cm, 5 cm and 7 cm. Triangle C has sides 10 cm, 14 cm and 18 cm. Which triangle is congruent to A? Explain why the other one is not.", a: "B is congruent (SSS). C is similar but not congruent.", w: ["B has the same three sides in a different order: SSS", "C has every side doubled: same shape, different size"] },
      { q: "Explain why these two triangles are congruent. Give the condition.", svg: sasPair, a: "SAS", w: ["Two sides and the angle between them are the same in both"] },
      { q: "ABCD is a parallelogram. Prove that triangles ABD and CDB are congruent.", svg: para, a: "Congruent by SSS", w: ["AB = CD (opposite sides of a parallelogram are equal)", "AD = CB (opposite sides of a parallelogram are equal)", "BD is shared by both triangles"] },
      { q: "Spot the mistake: explain it, then correct it. Two triangles both have angles of 50°, 60° and 70°.", lines: ["All three angles match (AAA),", "so the triangles are congruent."], a: "They are similar, but not necessarily congruent", w: ["Matching angles only prove the shape is the same", "One triangle could be an enlargement of the other"] }
    ] },
    { name: "Section B – Length scale factors", qs: [
      { q: "Triangles ABC and PQR are similar. Find QR and PR.", svg: simPair, a: "QR = 12 cm, PR = 15 cm", w: ["Scale factor = 9 ÷ 6 = 1.5", "QR = 8 × 1.5 = 12", "AC = √(6² + 8²) = 10, so PR = 10 × 1.5"] },
      { q: "A 4 cm by 6 cm rectangle is enlarged to make a similar rectangle 10 cm wide. The 10 cm side matches the 4 cm side. How long is the other side?", a: "15 cm", w: ["Scale factor = 10 ÷ 4 = 2.5", "6 × 2.5"] },
      { q: "A photo 10 cm wide and 15 cm tall is reduced to fit a frame 6 cm wide. How tall is the reduced photo?", a: "9 cm", w: ["Scale factor = 6 ÷ 10 = 0.6", "15 × 0.6"] },
      { q: "A person 1.8 m tall casts a shadow 2.4 m long. At the same time, a tree casts a shadow 14 m long. How tall is the tree?", a: "10.5 m", w: ["Scale factor = 14 ÷ 2.4", "1.8 × 14 ÷ 2.4 = 10.5"] }
    ] },
    { name: "Section C – Area and volume scale factors", qs: [
      { q: "Shapes A and B are similar. Complete the table.", svg: sfTbl, a: "Row 1: 4, 8. Row 2: 3, 27. Row 3: 4, 16. Row 4: {1/4}, {1/8}. Row 5: 2.25, 3.375.", w: ["Area factor = (length factor)², volume factor = (length factor)³"] },
      { q: "Two similar cylinders have heights of 5 cm and 15 cm. Write down the scale factor for their lengths, their surface areas and their volumes.", a: "Length 3, area 9, volume 27", w: ["15 ÷ 5 = 3", "3² = 9, 3³ = 27"] },
      { q: "Two photo frames are similar. The small one is 12 cm wide with an area of 96 cm². The large one is 30 cm wide. Find the area of the large frame.", a: "600 cm²", w: ["Length factor = 30 ÷ 12 = 2.5", "Area factor = 2.5² = 6.25", "96 × 6.25"] },
      { q: "Two similar jugs are 10 cm and 15 cm tall. The small jug holds 400 ml. How much does the large jug hold?", a: "1350 ml", w: ["Length factor = 15 ÷ 10 = 1.5", "Volume factor = 1.5³ = 3.375", "400 × 3.375"] },
      { q: "Two similar shapes have areas of 20 cm² and 45 cm². The larger one has a perimeter of 24 cm. Find the perimeter of the smaller one.", a: "16 cm", w: ["Area factor = 45 ÷ 20 = 2.25", "Length factor = √2.25 = 1.5", "24 ÷ 1.5"] },
      { q: "Two similar cones have volumes of 54 cm³ and 250 cm³. The small cone is 6 cm tall. How tall is the large cone?", a: "10 cm", w: ["Volume factor = {250/54} = {125/27}", "Length factor = cube root of {125/27} = {5/3}", "6 × {5/3}"] },
      { q: "Two similar tins have surface areas of 150 cm² and 384 cm². The small tin has a volume of 250 cm³. Find the volume of the large tin.", a: "1024 cm³", w: ["Area factor = 384 ÷ 150 = 2.56", "Length factor = √2.56 = 1.6", "Volume factor = 1.6³ = 4.096, and 250 × 4.096 = 1024"] },
      { q: "Spot the mistake: explain it, then correct it. A shape with an area of 10 cm² is enlarged by scale factor 3. Find its new area.", lines: ["10 × 3 = 30 cm²"], a: "90 cm²", w: ["Areas are multiplied by the scale factor squared", "10 × 3² = 10 × 9"] }
    ] },
    { name: "Section D – Length problems with parallel lines", qs: [
      { q: "DE is parallel to BC. Find the length of BC.", svg: nestC, a: "12.5 cm", w: ["Triangles ADE and ABC are similar", "AB = 4 + 6 = 10 cm, so the scale factor is 10 ÷ 4 = 2.5", "BC = 5 × 2.5"] },
      { q: "DE is parallel to BC. Find the length of DE.", svg: nestX, a: "7.5 cm", w: ["Triangles ADE and ABC are similar", "AB = 5 + 3 = 8 cm, so the scale factor from ABC to ADE is {5/8}", "DE = 12 × {5/8}"] },
      { q: "AB is parallel to DE. Find the lengths of DE and CD.", svg: hg, a: "DE = 12 cm, CD = 7.5 cm", w: ["Triangles ABC and EDC are similar", "Scale factor = CE ÷ AC = 9 ÷ 6 = 1.5", "DE = 8 × 1.5, CD = 5 × 1.5"] },
      { q: "DE is parallel to BC. Find x.", svg: nestE, a: "x = 6", w: ["{AD/AB} = {AE/AC}", "{x/x + 3} = {4/6}", "6x = 4x + 12, so x = 6"] }
    ] },
    { name: "Section E – Difference of volumes", qs: [
      { q: "A cone is 15 cm tall and has a volume of 540 cm³. A small cone 5 cm tall is cut off the top. The small cone is similar to the large cone. Find the volume of the frustum that is left.", svg: frust, a: "520 cm³", w: ["Length factor = 5 ÷ 15 = {1/3}", "Volume factor = ({1/3})³ = {1/27}", "Small cone = 540 ÷ 27 = 20 cm³", "540 − 20 = 520"] },
      { q: "A plant pot is made by cutting a cone 8 cm tall off the top of a similar cone 24 cm tall. The small cone has a volume of 50 cm³. Find the volume of the plant pot.", a: "1300 cm³", w: ["Length factor = 24 ÷ 8 = 3, so volume factor = 27", "Large cone = 50 × 27 = 1350 cm³", "1350 − 50 = 1300"] },
      { q: "Two similar bottles are 12 cm and 18 cm tall. The large bottle holds 380 ml more than the small one. How much does each bottle hold?", a: "160 ml and 540 ml", w: ["Volume factor = 1.5³ = 3.375", "Large − small = 3.375V − V = 2.375V = 380", "V = 160, large = 160 × 3.375 = 540"] }
    ] }
  ],
  ext: { qs: [
    { q: "In Section D, the second triangle has AD = 5 cm, DB = 3 cm and DE parallel to BC. For that triangle, find the ratio of the area of triangle ADE to the area of the trapezium DBCE.", a: "25 : 39", w: ["Length factor ADE to ABC = 5 : 8, so area factor = 25 : 64", "Trapezium = 64 − 25 = 39 parts"] },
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
const seqTbl = tbl([["Sequence", "Linear or quadratic", "Next term", "nth term"], ["5, 8, 11, 14", "", "", ""], ["1, 4, 9, 16", "", "", ""], ["−4, 1, 6, 11", "", "", ""], ["3, 6, 11, 18", "", "", ""], ["3, 12, 27, 48", "", "", ""], ["0, 3, 8, 15", "", "", ""]],
  "A table to complete for six sequences: 5, 8, 11, 14; 1, 4, 9, 16; −4, 1, 6, 11; 3, 6, 11, 18; 3, 12, 27, 48; 0, 3, 8, 15. Columns: linear or quadratic, next term, nth term.", [130, 175, 100, 100]);
ST["sequences"] = {
  title: title("Sequences"), intro,
  toolkit: ["Linear sequence: goes up or down by the same amount each time (the common difference d). nth term = dn + c.",
    "To use an nth term: substitute n. To test a number, set the nth term equal to it and check n is a positive whole number.",
    "Quadratic sequence: the second differences are equal. Half the second difference gives the n² term; subtract it, then find the nth term of what is left."],
  sections: [
    { name: "Section A – Linear sequences", qs: [
      { q: "Write the next two terms and the term-to-term rule of 7, 11, 15, 19, …", a: "23, 27. Add 4.", w: ["Each term is 4 more than the one before"] },
      { q: "Write the next two terms of 20, 17, 14, 11, …", a: "8, 5", w: ["Subtract 3 each time"] },
      { q: "Write the next two terms of 2.5, 4, 5.5, 7, …", a: "8.5, 10", w: ["Add 1.5 each time"] },
      { q: "Which of these sequences are linear? Explain.  A: 3, 7, 11, 15   B: 2, 4, 8, 16   C: 10, 6, 2, −2   D: 1, 4, 9, 16", a: "A and C", w: ["A adds 4 and C subtracts 4 every time", "B doubles and D's differences change (3, 5, 7)"] },
      { q: "The 1st term of a linear sequence is 6 and the 4th term is 27. Find the 2nd and 3rd terms.", a: "13 and 20", w: ["3 differences = 27 − 6 = 21, so d = 7"] },
      { q: "These patterns are made from matchsticks. Draw Pattern 4 and write the number of matchsticks in Patterns 1 to 5.", svg: sticks, a: "4, 7, 10, 13, 16", w: ["Each new square adds 3 matchsticks"] },
      { q: "Write the first four terms of the sequence ~3n − 2~", a: "1, 4, 7, 10", w: ["n = 1: 3 − 2 = 1, n = 2: 6 − 2 = 4, …"] }
    ] },
    { name: "Section B – The nth term and using it", qs: [
      { q: "Find the nth term of 7, 11, 15, 19, …", a: "4n + 3", w: ["Difference 4, so 4n. 7 − 4 = 3"] },
      { q: "Find the nth term of 20, 17, 14, 11, …", a: "23 − 3n", w: ["Difference −3, so −3n. 20 + 3 = 23"] },
      { q: "Find the nth term of 2.5, 4, 5.5, 7, …", a: "1.5n + 1", w: ["Difference 1.5. 2.5 − 1.5 = 1"] },
      { q: "Find the 100th term of the sequence ~5n − 12~", a: "488", w: ["5 × 100 − 12"] },
      { q: "Is 150 a term of the sequence ~4n + 3~? Explain.", a: "No", w: ["4n + 3 = 150 gives n = 36.75, which is not a whole number"] },
      { q: "Which term of ~6n − 11~ is 223?", a: "The 39th term", w: ["6n − 11 = 223, so 6n = 234"] },
      { q: "Find the first term of the sequence ~8n − 5~ that is greater than 500.", a: "507 (the 64th term)", w: ["8n − 5 > 500, so n > 63.1…", "n = 64: 8 × 64 − 5 = 507"] },
      { q: "These patterns are made from matchsticks.", svg: sticks, parts: ["Find an expression for the number of matchsticks in Pattern n.", "Which pattern uses 301 matchsticks?", "Can a pattern use exactly 200 matchsticks? Explain."], a: "(a) 3n + 1 (b) Pattern 100 (c) No", w: ["(a) 4, 7, 10: difference 3", "(b) 3n + 1 = 301, so n = 100", "(c) 3n + 1 = 200 gives n = 66.3…, not a whole number"] },
      { q: "A gym costs £35 to join, then £18 a month.", parts: ["Write an expression for the total cost after n months.", "After how many months does the total cost first go over £400?"], a: "(a) 18n + 35 (b) 21 months", w: ["(b) 18n + 35 > 400, so 18n > 365", "n > 20.27…, so n = 21"] },
      { q: "The sequences ~5n + 1~ and ~3n + 21~ have a term number where both have the same value. Find the term number and the value.", a: "The 10th term, 51", w: ["5n + 1 = 3n + 21", "2n = 20, so n = 10", "5 × 10 + 1 = 51"] },
      { q: "The 3rd term of a linear sequence is 17 and the 7th term is 37. Find the nth term.", a: "5n + 2", w: ["4 differences = 37 − 17 = 20, so d = 5", "1st term = 17 − 2 × 5 = 7", "5n + 2"] },
      { q: "Spot the mistake: explain it, then correct it. Find the nth term of 6, 10, 14, 18, …", lines: ["The sequence goes up in 4s", "nth term = n + 4"], a: "4n + 2", w: ["Going up in 4s means 4n, not + 4", "4n gives 4, 8, 12, … so add 2"] },
      { q: "Spot the mistake: explain it, then correct it. Find the nth term of 9, 7, 5, 3, …", lines: ["The difference is 2, so 2n", "9 − 2 = 7", "nth term = 2n + 7"], a: "11 − 2n", w: ["The sequence goes down, so the difference is −2", "−2n gives −2, −4, … so add 11"] }
    ] },
    { name: "Section C – Quadratic sequences", qs: [
      { q: "Write the first four terms of ~n² + 3n~", a: "4, 10, 18, 28", w: ["1 + 3, 4 + 6, 9 + 9, 16 + 12"] },
      { q: "Find the 10th term of ~2n² − 5n~", a: "150", w: ["2 × 100 − 50"] },
      { q: "Write the next two terms of 2, 5, 10, 17, 26, …", a: "37, 50", w: ["Differences 3, 5, 7, 9, so next 11 and 13"] },
      { q: "Complete the table.", svg: seqTbl, a: "Linear, 17, 3n + 2. Quadratic, 25, n². Linear, 16, 5n − 9. Quadratic, 27, n² + 2. Quadratic, 75, 3n². Quadratic, 24, n² − 1.", w: ["Check the first differences: equal means linear", "If not, check the second differences: equal means quadratic"] },
      { q: "Find the nth term of 4, 7, 12, 19, 28, …", a: "n² + 3", w: ["Second difference 2, so n²", "4 − 1, 7 − 4, 12 − 9 = 3 each time"] },
      { q: "Find the nth term of 3, 10, 21, 36, 55, …", a: "2n² + n", w: ["Differences 7, 11, 15, 19. Second difference 4, so 2n²", "Subtract 2n²: 3 − 2, 10 − 8, 21 − 18 = 1, 2, 3, which is n"] },
      { q: "Find the nth term of 4, 3, 0, −5, −12, …", a: "−n² + 2n + 3", w: ["Differences −1, −3, −5, −7. Second difference −2, so −n²", "Add n²: 5, 7, 9, 11, 13, which is 2n + 3"] },
      { q: "Each pattern is a square of white tiles with a border of grey tiles.", svg: tiles, parts: ["Find an expression for the total number of tiles in Pattern n.", "Show that Pattern n has ~4n + 4~ grey tiles.", "Which pattern has 400 tiles altogether?"], a: "(a) (n + 2)² (b) see working (c) Pattern 18", w: ["(a) Pattern n is (n + 2) by (n + 2)", "(b) (n + 2)² − n² = n² + 4n + 4 − n² = 4n + 4", "(c) (n + 2)² = 400, so n + 2 = 20"] },
      { q: "The nth term of a sequence is ~n² + 4n~. Is 140 a term of the sequence? Explain.", a: "Yes, the 10th term", w: ["n² + 4n = 140, so n² + 4n − 140 = 0", "(n + 14)(n − 10) = 0, so n = 10"] },
      { q: "A quadratic sequence has nth term ~n² + bn + c~. The 1st term is 5 and the 2nd term is 11. Find b and c, then the 3rd term.", a: "b = 3, c = 1, 3rd term 19", w: ["1 + b + c = 5 and 4 + 2b + c = 11", "Subtract: 3 + b = 6, so b = 3 and c = 1", "9 + 9 + 1 = 19"] },
      { q: "Spot the mistake: explain it, then correct it. Find the nth term of 5, 14, 27, 44, …", lines: ["Differences 9, 13, 17. Second difference 4, so 4n²", "Subtract 4n²: 1, −2, −9, −20, …"], a: "2n² + 3n", w: ["The n² term is half the second difference: 2n², not 4n²", "Subtract 2n²: 3, 6, 9, 12, which is 3n"] }
    ] }
  ],
  ext: { qs: [
    { q: "In a linear sequence, the first two terms add up to 11 and the 5th term is 23. Find the nth term.", a: "5n − 2", w: ["a + (a + d) = 11 and a + 4d = 23", "a = 23 − 4d, so 46 − 8d + d = 11, giving d = 5", "a = 3"] },
    { q: "The nth term of a sequence is ~n² − 6n + 10~. Show that every term is positive.", a: "(n − 3)² + 1 is always at least 1", w: ["n² − 6n + 10 = (n − 3)² − 9 + 10 = (n − 3)² + 1", "A square is never negative, so the term is at least 1"] },
    { q: "Is 2025 a term of the sequence 3, 8, 15, 24, 35, …? Explain.", a: "No", w: ["nth term = n² + 2n = (n + 1)² − 1", "(n + 1)² = 2026, but 2026 is not a square number (45² = 2025, 46² = 2116)"] },
    { q: "Here are the first four patterns of dots in a triangle: 1, 3, 6, 10 dots. Find an expression for the number of dots in Pattern n, and find which pattern has 210 dots.", a: "{n(n + 1)/2}, Pattern 20", w: ["Differences 2, 3, 4. Second difference 1, so {1/2}n²", "Subtract: {1/2}, 1, {3/2}, 2, which is {1/2}n", "{1/2}n² + {1/2}n = 210, so n² + n − 420 = 0", "(n + 21)(n − 20) = 0"] },
    { q: "The nth term of sequence P is ~n² + 2~ and the nth term of sequence Q is ~6n − 3~. Find the term numbers where P and Q have the same value.", a: "n = 1 and n = 5", w: ["n² + 2 = 6n − 3", "n² − 6n + 5 = 0", "(n − 1)(n − 5) = 0"] }
  ] }
};

// ---------- Equation of a line ----------
const lineG = big(plot({ xmin: -2, xmax: 6, ymin: -3, ymax: 9, ux: 38, uy: 24 },
  P => P.seg(-1, -3, 5, 9, { w: 2.5 }) + P.text(4.6, 8.6, "L", { size: 15, b: true, a: "end" })
    + P.seg(-2, 5, 6, 1, { w: 2.5 }) + P.text(-1.6, 5.7, "M", { size: 15, b: true })
    + P.seg(-4 / 3, -3, 6, 2.5, { w: 2.5 }) + P.text(5.7, 3.2, "N", { size: 15, b: true }),
  "Three straight lines on a grid. L passes through (0, −1) and (3, 5). M passes through (0, 4) and (4, 2). N passes through (0, −2) and (4, 1)."));
const meetG = big(plot({ xmin: -1, xmax: 8, ymin: -1, ymax: 7, ux: 34, uy: 30 },
  P => P.seg(-1, -1, 3, 7, { w: 2.5 }) + P.seg(0, 7, 8, -1, { w: 2.5 }) + P.pt(2, 5) + P.text(2.3, 5.5, "P", { size: 15, b: true, a: "start" })
    + P.text(-0.6, 0.6, "y = 2x + 1", { size: 13, a: "end" }) + P.text(6.6, 1.2, "y = 7 − x", { size: 13, a: "start" }),
  "The lines y = 2x + 1 and y = 7 − x crossing at P above the x-axis."));
const lineTbl = tbl([["Line", "Gradient", "y-intercept", "Crosses the x-axis at"], ["y = 2x − 6", "", "", ""], ["y = 12 − 3x", "", "", ""], ["3y = 6x + 9", "", "", ""], ["4x + 2y = 8", "", "", ""], ["x + 5y = 10", "", "", ""]],
  "A table to complete for five lines: y = 2x − 6, y = 12 − 3x, 3y = 6x + 9, 4x + 2y = 8, x + 5y = 10. Columns: gradient, y-intercept, where it crosses the x-axis.", [130, 95, 110, 185]);
ST["equation-of-a-line"] = {
  title: title("Equation of a Line"), intro,
  toolkit: ["y = mx + c: m is the gradient, c is the y-intercept. Gradient = {change in y/change in x}",
    "Through (a, b) with gradient m: put x = a, y = b into y = mx + c to find c.",
    "Parallel lines: same gradient. Perpendicular lines: gradients multiply to −1 (m and −{1/m}). Perpendicular bisector of AB: through the midpoint of AB, perpendicular to AB."],
  sections: [
    { name: "Section A – Linear graphs", qs: [
      { q: "Write down the gradient and y-intercept of ~y = 3x − 5~", a: "m = 3, c = −5" },
      { q: "Find the gradient and y-intercept of ~2y = 8x + 6~", a: "m = 4, c = 3", w: ["Divide by 2: y = 4x + 3"] },
      { q: "Complete the table.", svg: lineTbl, a: "2, −6, (3, 0). −3, 12, (4, 0). 2, 3, (−1.5, 0). −2, 4, (2, 0). −{1/5}, 2, (10, 0).", w: ["Make y the subject first, then read m and c", "To cross the x-axis, put y = 0"] },
      { q: "Does the point (3, 10) lie on the line ~y = 4x − 2~?", a: "Yes", w: ["4 × 3 − 2 = 10"] },
      { q: "Write down the equation of the line through (3, −2) and (3, 5), and the equation of the line through (−1, 4) and (6, 4).", a: "x = 3 and y = 4", w: ["Every point on the first line has x = 3 (a vertical line)", "Every point on the second line has y = 4 (a horizontal line)"] },
      { q: "Spot the mistake: explain it, then correct it. Find the gradient and y-intercept of ~2y = 6x − 4~", lines: ["Gradient = 6", "y-intercept = −4"], a: "Gradient 3, y-intercept −2", w: ["Make y the subject first: divide everything by 2", "y = 3x − 2"] }
    ] },
    { name: "Section B – Finding the gradient", qs: [
      { q: "Find the gradient of the line through (1, 4) and (5, 16).", a: "3", w: ["{16 − 4/5 − 1} = {12/4}"] },
      { q: "Find the gradient of the line through (−2, 7) and (4, −5).", a: "−2", w: ["{−5 − 7/4 − (−2)} = {−12/6}"] },
      { q: "A ramp rises 1.2 m over a horizontal distance of 8 m. Find its gradient.", a: "0.15", w: ["1.2 ÷ 8"] },
      { q: "Show that A(1, 3), B(3, 7) and C(6, 13) lie on a straight line.", a: "AB and BC both have gradient 2 and share point B", w: ["Gradient AB = {7 − 3/3 − 1} = 2", "Gradient BC = {13 − 7/6 − 3} = 2"] },
      { q: "Spot the mistake: explain it, then correct it. Find the gradient of the line through (2, 5) and (6, 7).", lines: ["Gradient = {6 − 2/7 − 5} = {4/2} = 2"], a: "{1/2}", w: ["The fraction is upside down: it should be change in y over change in x", "{7 − 5/6 − 2} = {2/4}"] }
    ] },
    { name: "Section C – Finding the equation of a line from a graph", qs: [
      { q: "Find the gradient and the equation of each line L, M and N.", svg: lineG, a: "L: y = 2x − 1. M: y = −{1/2}x + 4. N: y = {3/4}x − 2.", w: ["L: crosses the y-axis at −1. From (0, −1) to (3, 5): up 6, across 3, so m = 2", "M: crosses at 4. From (0, 4) to (4, 2): down 2, across 4, so m = −{1/2}", "N: crosses at −2. From (0, −2) to (4, 1): up 3, across 4, so m = {3/4}"] }
    ] },
    { name: "Section D – Finding the equation from a point and the gradient", qs: [
      { q: "Find the equation of the line with gradient 4 that passes through (3, 5).", a: "y = 4x − 7", w: ["5 = 4 × 3 + c, so c = −7"] },
      { q: "Find the equation of the line with gradient −{2/3} that passes through (6, 1).", a: "y = −{2/3}x + 5", w: ["1 = −{2/3} × 6 + c = −4 + c, so c = 5"] },
      { q: "The line ~y = mx + 4~ passes through (6, −8). Find m.", a: "m = −2", w: ["−8 = 6m + 4", "6m = −12"] }
    ] },
    { name: "Section E – Finding the equation from two points", qs: [
      { q: "Find the equation of the line through (2, 7) and (6, 19).", a: "y = 3x + 1", w: ["m = {19 − 7/6 − 2} = 3", "7 = 3 × 2 + c, so c = 1"] },
      { q: "Find the equation of the line through (−1, 8) and (3, −4).", a: "y = −3x + 5", w: ["m = {−4 − 8/3 − (−1)} = {−12/4} = −3", "8 = −3 × (−1) + c, so c = 5"] },
      { q: "A taxi charges a fixed fee plus a cost per km. A 4 km trip costs £9.40 and a 10 km trip costs £18.40.", parts: ["Find the cost per km and the fixed fee.", "Write a formula for the cost, C, of a d km trip.", "What does the gradient of the graph of C against d mean?"], a: "(a) £1.50 per km, fee £3.40 (b) C = 1.5d + 3.4 (c) the cost per km", w: ["(a) 6 more km cost £9, so £1.50 per km", "9.40 − 4 × 1.50 = 3.40"] }
    ] },
    { name: "Section F – Parallel lines", qs: [
      { q: "Which two of these lines are parallel to ~y = 3x + 2~?  ~2y = 6x − 1~,  ~y = 2 − 3x~,  ~3x − y = 7~,  ~y = {1/3}x + 2~", a: "2y = 6x − 1 and 3x − y = 7", w: ["2y = 6x − 1 gives y = 3x − {1/2}", "3x − y = 7 gives y = 3x − 7", "Both have gradient 3"] },
      { q: "Find the equation of the line parallel to ~y = 5x − 2~ that passes through (3, 4).", a: "y = 5x − 11", w: ["Parallel, so m = 5", "4 = 5 × 3 + c, so c = −11"] },
      { q: "The line through (2, a) and (5, 11) is parallel to ~y = 2x + 7~. Find a.", a: "a = 5", w: ["{11 − a/5 − 2} = 2", "11 − a = 6"] }
    ] },
    { name: "Section G – Perpendicular lines", qs: [
      { q: "Write down the gradient of a line perpendicular to ~y = 5x + 1~", a: "−{1/5}", w: ["5 × −{1/5} = −1"] },
      { q: "Find the equation of the line perpendicular to ~y = 2x + 3~ that passes through (4, 1).", a: "y = −{1/2}x + 3", w: ["Perpendicular gradient = −{1/2} (2 × −{1/2} = −1)", "1 = −{1/2} × 4 + c, so c = 3"] },
      { q: "Find the equation of the line perpendicular to ~3y = x − 6~ that passes through (2, −1).", a: "y = −3x + 5", w: ["y = {1/3}x − 2, so the perpendicular gradient is −3", "−1 = −3 × 2 + c, so c = 5"] },
      { q: "Show that the lines ~y = 4x − 1~ and ~x + 4y = 12~ are perpendicular.", a: "4 × −{1/4} = −1", w: ["x + 4y = 12 gives y = −{1/4}x + 3", "Gradients 4 and −{1/4} multiply to −1"] },
      { q: "Which of the lines L, M and N in Section C is perpendicular to the line ~y = 2 − {4/3}x~? Explain.", a: "N", w: ["{3/4} × −{4/3} = −1"] },
      { q: "Spot the mistake: explain it, then correct it. Find the gradient of a line perpendicular to ~y = 4x + 1~", lines: ["Perpendicular means the negative, so the gradient is −4"], a: "−{1/4}", w: ["Perpendicular gradients multiply to −1", "4 × −4 = −16, not −1. 4 × −{1/4} = −1"] }
    ] },
    { name: "Section H – Perpendicular bisectors", qs: [
      { q: "Find the midpoint of (−3, 8) and (5, 2).", a: "(1, 5)", w: ["({−3 + 5/2}, {8 + 2/2})"] },
      { q: "M(3, 5) is the midpoint of AB. A is the point (−1, 2). Find B.", a: "B(7, 8)", w: ["From A to M: +4 across, +3 up", "Do the same again from M"] },
      { q: "Find the equation of the perpendicular bisector of A(2, 1) and B(6, 9).", a: "y = −{1/2}x + 7", w: ["Midpoint (4, 5)", "Gradient AB = {8/4} = 2, so the perpendicular gradient is −{1/2}", "5 = −{1/2} × 4 + c, so c = 7"] },
      { q: "Find the equation of the perpendicular bisector of P(−2, 5) and Q(4, 3).", a: "y = 3x + 1", w: ["Midpoint (1, 4)", "Gradient PQ = {3 − 5/4 − (−2)} = −{1/3}, so the perpendicular gradient is 3", "4 = 3 × 1 + c, so c = 1"] },
      { q: "A is (1, 2) and B is (7, 10). The perpendicular bisector of AB meets the y-axis at P. Find the coordinates of P.", a: "P(0, 9)", w: ["Midpoint (4, 6)", "Gradient AB = {8/6} = {4/3}, so the perpendicular gradient is −{3/4}", "6 = −{3/4} × 4 + c = −3 + c, so c = 9"] }
    ] }
  ],
  ext: { qs: [
    { q: "The lines ~y = 2x + 1~ and ~y = 7 − x~ meet at P. Find P. Then find the area of the triangle made by the two lines and the x-axis.", svg: meetG, a: "P(2, 5), area 18.75 units²", w: ["2x + 1 = 7 − x, so x = 2 and y = 5", "The lines cross the x-axis at −0.5 and 7: base 7.5", "Area = {1/2} × 7.5 × 5"] },
    { q: "A line through (k, 3) and (5, k) has a gradient of 2. Find k.", a: "k = {13/3}", w: ["{k − 3/5 − k} = 2", "k − 3 = 10 − 2k", "3k = 13"] },
    { q: "A(0, 0), B(4, 2) and C(2, 6) are the corners of a triangle. Show that angle ABC is 90°, then find the area of the triangle.", a: "Area 10 units²", w: ["Gradient AB = {2/4} = {1/2}. Gradient BC = {6 − 2/2 − 4} = −2", "{1/2} × −2 = −1, so AB is perpendicular to BC", "AB = √(4² + 2²) = √20, BC = √(2² + 4²) = √20", "Area = {1/2} × √20 × √20 = 10"] },
    { q: "The perpendicular bisectors of AB and BC, where A(0, 0), B(8, 0) and C(8, 6), meet at a point P. Find P.", a: "P(4, 3)", w: ["Perpendicular bisector of AB (horizontal, midpoint (4, 0)) is x = 4", "Perpendicular bisector of BC (vertical, midpoint (8, 3)) is y = 3", "They meet at (4, 3)"] }
  ] }
};

// ---------- Averages and range ----------
const missing = tbl([["Score", "1", "2", "3"], ["Frequency", "5", "x", "3"]], "Table: score 1 frequency 5, score 2 frequency x, score 3 frequency 3.", [104, 70, 70, 70]);
const shoes = tbl([["Shoe size", "4", "5", "6", "7", "8"], ["Frequency", "3", "7", "9", "5", "1"]], "Table of shoe sizes: size 4 frequency 3, size 5 frequency 7, size 6 frequency 9, size 7 frequency 5, size 8 frequency 1.", [110, 60, 60, 60, 60, 60]);
const cars = tbl([["People in the car", "1", "2", "3", "4"], ["Frequency", "16", "12", "8", "4"]], "Table of 40 cars: 1 person 16 cars, 2 people 12 cars, 3 people 8 cars, 4 people 4 cars.", [150, 60, 60, 60, 60]);
const algT = tbl([["Score", "1", "2", "3", "4"], ["Frequency", "x", "2x", "5", "5"]], "Table: score 1 frequency x, score 2 frequency 2x, score 3 frequency 5, score 4 frequency 5.", [104, 60, 60, 60, 60]);
const goals = tbl([["Goals", "Frequency", "Goals × frequency"], ["0", "4", ""], ["1", "6", ""], ["2", "5", ""], ["3", "3", ""], ["4", "2", ""]], "Goals scored in 20 football matches: 0 goals 4 times, 1 goal 6 times, 2 goals 5 times, 3 goals 3 times, 4 goals twice. The last column, goals times frequency, is empty.", [110, 110, 170]);
ST["averages"] = {
  title: title("Averages and Range"), intro,
  toolkit: ["Mean = total ÷ how many. Median = middle value when in order. Mode = most common. Range = largest − smallest.",
    "Frequency table: total = sum of (value × frequency), how many = sum of the frequencies. The median is the {n + 1/2}th value.",
    "Changing means: always work with the totals (total = mean × how many)."],
  sections: [
    { name: "Section A – Mean, median, mode and range from a list", qs: [
      { q: "Find the mean, median, mode and range of  ~7, 3, 9, 3, 12, 8~", a: "Mean 7, median 7.5, mode 3, range 9", w: ["Total 42, and 42 ÷ 6 = 7", "In order: 3, 3, 7, 8, 9, 12. Median = (7 + 8) ÷ 2"] },
      { q: "Find the mean, median, mode and range of  ~−4, 2, 0, −1, 5, 2, 3~", a: "Mean 1, median 2, mode 2, range 9", w: ["Total 7, and 7 ÷ 7 = 1", "In order: −4, −1, 0, 2, 2, 3, 5", "Range = 5 − (−4)"] },
      { q: "Find the mean, median, mode and range of  ~2.4, 3.1, 2.4, 4.0, 3.6~", a: "Mean 3.1, median 3.1, mode 2.4, range 1.6", w: ["Total 15.5, and 15.5 ÷ 5 = 3.1", "In order: 2.4, 2.4, 3.1, 3.6, 4.0"] },
      { q: "Every number in a list is increased by 3. What happens to the mean, median, mode and range?", a: "Mean, median and mode all go up by 3. The range stays the same.", w: ["Every value moves up 3, so the gap between largest and smallest does not change"] },
      { q: "Every number in a list is multiplied by 2. What happens to the mean, median, mode and range?", a: "All four are multiplied by 2", w: ["The gaps between the values are doubled too"] },
      { q: "Class A got a mean test mark of 64 with a range of 30. Class B got a mean of 58 with a range of 12. Compare the two classes.", a: "A did better on average; B's marks were more consistent", w: ["Compare the means: 64 > 58", "Compare the ranges: 12 < 30, so B's marks were closer together"] },
      { q: "Spot the mistake: explain it, then correct it. Find the median of 8, 2, 9, 5, 4.", lines: ["8, 2, 9, 5, 4", "The middle number is 9"], a: "5", w: ["The numbers must be put in order first", "2, 4, 5, 8, 9"] }
    ] },
    { name: "Section B – Averages from discrete frequency tables", qs: [
      { q: "The table shows the goals scored in 20 football matches.", svg: goals, parts: ["Complete the last column.", "Find the mean, median, mode and range of the number of goals."], a: "(a) 0, 6, 10, 9, 8 (b) Mean 1.65, median 1.5, mode 1, range 4", w: ["(b) Total goals = 33, and 33 ÷ 20 = 1.65", "The median is between the 10th and 11th values: 4 + 6 = 10, so they are 1 and 2", "Range = 4 − 0"] },
      { q: "The table shows the shoe sizes of 25 students.", svg: shoes, parts: ["Find the mode and the range.", "Find the median.", "Find the mean."], a: "(a) Mode 6, range 4 (b) 6 (c) 5.76", w: ["(b) The median is the 13th value: 3 + 7 = 10, 10 + 9 = 19, so it is a 6", "(c) 12 + 35 + 54 + 35 + 8 = 144", "144 ÷ 25 = 5.76"] },
      { q: "The mean score in this table is 1.9. Find x.", svg: missing, a: "x = 12", w: ["{5 + 2x + 9/8 + x} = 1.9", "14 + 2x = 15.2 + 1.9x", "0.1x = 1.2"] },
      { q: "Spot the mistake: explain it, then correct it. Find the median number of people in a car.", svg: cars, lines: ["The values are 1, 2, 3, 4", "The median is (2 + 3) ÷ 2 = 2.5"], a: "2", w: ["They found the middle of the values, not of the 40 cars", "The median is between the 20th and 21st cars: 16 + 12 = 28, so both have 2 people"] }
    ] },
    { name: "Section C – Changing means", qs: [
      { q: "The mean of 5 numbers is 12. What is their total?", a: "60", w: ["5 × 12"] },
      { q: "The mean of 4 numbers is 9. A fifth number is added and the mean becomes 10. Find the fifth number.", a: "14", w: ["Before: 4 × 9 = 36. After: 5 × 10 = 50", "50 − 36"] },
      { q: "The mean of 6 numbers is 15. The number 25 is removed. Find the new mean.", a: "13", w: ["Total 6 × 15 = 90", "90 − 25 = 65, and 65 ÷ 5 = 13"] },
      { q: "The mean age of 5 people in a room is 24. One person leaves and the mean age of the other 4 is 22. How old is the person who left?", a: "32", w: ["5 × 24 = 120 and 4 × 22 = 88", "120 − 88"] },
      { q: "A student's mean mark in 6 tests is 72. What mark do they need in the 7th test to raise their mean to 75?", a: "93", w: ["7 × 75 = 525 and 6 × 72 = 432", "525 − 432"] },
      { q: "A cricketer's mean score in 9 innings is 34. After the 10th innings, the mean is 36. How many did they score in the 10th innings?", a: "54", w: ["9 × 34 = 306 and 10 × 36 = 360", "360 − 306"] },
      { q: "The mean height of 12 boys is 158 cm. The mean height of 18 girls is 153 cm. Find the mean height of all 30 students.", a: "155 cm", w: ["12 × 158 = 1896 and 18 × 153 = 2754", "(1896 + 2754) ÷ 30 = 4650 ÷ 30"] },
      { q: "Class A has 20 students with a mean mark of 64. Class B has a mean mark of 70. The mean of both classes together is 66. How many students are in class B?", a: "10", w: ["Let class B have b students: 20 × 64 + 70b = 66(20 + b)", "1280 + 70b = 1320 + 66b", "4b = 40"] },
      { q: "Spot the mistake: explain it, then correct it. Group A has 10 people with a mean age of 20. Group B has 30 people with a mean age of 40. Find the mean age of all 40 people.", lines: ["(20 + 40) ÷ 2 = 30"], a: "35", w: ["The groups are different sizes, so you can't average the two means", "10 × 20 + 30 × 40 = 200 + 1200 = 1400", "1400 ÷ 40 = 35"] }
    ] },
    { name: "Section D – Finding the values from the mean, median, mode and range", qs: [
      { q: "Three numbers have a mode of 5 and a mean of 6. Find the three numbers.", a: "5, 5, 8", w: ["Mode 5, so two of them are 5", "Total 3 × 6 = 18, and 18 − 10 = 8"] },
      { q: "Write down five whole numbers with a mean of 6, a median of 5 and a mode of 4.", a: "For example 4, 4, 5, 8, 9", w: ["The total must be 5 × 6 = 30", "4 + 4 + 5 = 13, so the last two add to 17 (and are different and bigger than 5)"] },
      { q: "Five cards show 2, 5, 8, x and y. The mean is 6 and the mode is 8. Find x and y.", a: "7 and 8", w: ["Total 5 × 6 = 30, so x + y = 30 − 15 = 15", "Mode 8, so one of them is 8, and the other is 7"] },
      { q: "Four whole numbers have a mean of 7, a median of 6, a mode of 3 and a range of 10. Find the four numbers.", a: "3, 3, 9, 13", w: ["The total is 28. Mode 3 means two 3s, the smallest", "Range 10, so the largest is 13", "28 − 3 − 3 − 13 = 9. Check the median: (3 + 9) ÷ 2 = 6"] },
      { q: "Five positive whole numbers have a mean of 6, a median of 7, a mode of 8 and a range of 7. Find them.", a: "1, 6, 7, 8, 8", w: ["Mode 8 and median 7: the two largest are 8 and 8", "Range 7, so the smallest is 1", "Total 30: 30 − 1 − 7 − 8 − 8 = 6"] }
    ] }
  ],
  ext: { qs: [
    { q: "The mean of n numbers is 8. When the number 20 is added, the mean becomes 9. Find n.", a: "n = 11", w: ["8n + 20 = 9(n + 1)", "8n + 20 = 9n + 9"] },
    { q: "The mean of a, b and c is 10. The mean of a, b, c, d and e is 12. Find the mean of d and e.", a: "15", w: ["a + b + c = 30 and a + b + c + d + e = 60", "d + e = 30, and 30 ÷ 2 = 15"] },
    { q: "The mean score in this table is 2.5.", svg: algT, parts: ["Find x.", "Find the median score."], a: "(a) x = 4 (b) 2", w: ["(a) Total = x + 4x + 15 + 20 = 5x + 35. How many = 3x + 10", "5x + 35 = 2.5(3x + 10) = 7.5x + 25, so 2.5x = 10", "(b) Frequencies 4, 8, 5, 5 (22 scores). The 11th and 12th are both 2"] },
    { q: "Five different positive whole numbers have a mean of 10 and a median of 12. Find the largest possible range.", a: "21", w: ["Total = 50. In order: a, b, 12, d, e", "Make a, b and d as small as possible: 1, 2 and 13", "e = 50 − 1 − 2 − 12 − 13 = 22, so the range = 22 − 1"] },
    { q: "Show that the mean of five consecutive whole numbers is always the middle number.", a: "The mean is n, the middle number", w: ["Call them n − 2, n − 1, n, n + 1, n + 2", "Total = 5n, so the mean = 5n ÷ 5 = n"] }
  ] }
};
})();
