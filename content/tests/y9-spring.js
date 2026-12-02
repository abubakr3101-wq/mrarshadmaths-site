// Year 9 Spring: end of topic tests. Each test covers every Sparx learning point for every code in the lesson,
// with our own numbers, then a Stretch and challenge box built from the Sparx "deepen" ideas.
// Shapes are drawn to match their labels. Style guide: docs/worksheet-style.md
window.TESTS = window.TESTS || {};
(() => {
const TESTS = window.TESTS;
const { svg, t, ln, poly, dot, rightAngle, cards, tbl, pieLab } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');
const { iv } = window.Y9EI;
const { iso, viewSvg, blankGrid, prism, dimView, viewsRow, shp, viewRow, inner } = window.Y9PE;
const { rt, fig, rtAt, coord, proveTri } = window.Y9PY;
const { G } = window.Y9LG;
const { scaled } = window.Y9LG;
const { route } = window.Y9SR;
const { DT, clock } = window.Y9DT;
const intro = "Answer every question. Show your working. The marks for each question are in brackets.";
const ansNote = "Marks are in brackets. Check each question you got wrong against the worksheet for that topic.";
const S = (title, sections, ext) => ({ title: title + " – End of Topic Test", intro, ansNote, sections, ext: { name: "Stretch and challenge", prefix: "S", qs: ext } });

// ---------- Error intervals: U657, U108, U301 ----------
TESTS["y9-error-intervals"] = S("Error Intervals", [
  { name: "Section A – Error intervals for rounding", qs: [
    { q: "A number x is rounded to the nearest 10. The answer is 70.", parts: ["Complete the error interval: ~… ≤ x < …~", "Show the error interval on the number line."], svg: big(iv(60, 80, 5, null, null, "Blank number line from 60 to 80 in steps of 5.")), m: 3, a: "(a) 65 ≤ x < 75 (b) See the number line", asvg: big(iv(60, 80, 5, 65, 75)) },
    { q: "Write down the error interval for each number.", parts: ["y rounded to the nearest 100 is 800", "p rounded to the nearest integer is 13", "w rounded to 1 decimal place is 4.7", "k rounded to 2 decimal places is 0.36", "d rounded to 1 significant figure is 0.08", "m rounded to 2 significant figures is 5300"], m: 6, a: "(a) ~750 ≤ y < 850~ (b) ~12.5 ≤ p < 13.5~ (c) ~4.65 ≤ w < 4.75~ (d) ~0.355 ≤ k < 0.365~ (e) ~0.075 ≤ d < 0.085~ (f) ~5250 ≤ m < 5350~", w: ["Go half a unit down and half a unit up", "(d) Half of 0.01 is 0.005", "(f) 2 significant figures here means the nearest 100"] },
    { q: "The length of a pencil is 14 cm, to the nearest centimetre. Write down the error interval for the length, L cm.", m: 2, a: "13.5 ≤ L < 14.5" }
  ] },
  { name: "Section B – Truncating", qs: [
    { q: "Truncate each number to 1 decimal place.", parts: ["5.47", "12.93", "0.168", "7.0592"], cols: 4, m: 4, a: "(a) 5.4 (b) 12.9 (c) 0.1 (d) 7.0" },
    { q: "Truncate each number to 2 decimal places.", parts: ["3.4572", "18.0096", "0.9999"], cols: 3, m: 3, a: "(a) 3.45 (b) 18.00 (c) 0.99" },
    { q: "A calculator shows 23.7891. Amir truncates it to 1 decimal place. Bea rounds it to 1 decimal place. What is the difference between their answers?", m: 2, a: "0.1", w: ["Amir: 23.7", "Bea: 23.8"] },
    { q: "Ages are truncated to a whole number of years. Kai has been alive for 14.92 years. How old does Kai say he is?", m: 1, a: "14" }
  ] },
  { name: "Section C – Error intervals for truncating", qs: [
    { q: "A number x is truncated to 1 decimal place. The answer is 6.3. Complete the error interval.", line: "6.3 ≤ x < …", m: 1, a: "6.3 ≤ x < 6.4" },
    { q: "Write down the error interval for each number.", parts: ["a truncated to 1 decimal place is 2.8", "b truncated to 2 decimal places is 5.14", "c truncated to 2 decimal places is 0.79"], m: 3, a: "(a) ~2.8 ≤ a < 2.9~ (b) ~5.14 ≤ b < 5.15~ (c) ~0.79 ≤ c < 0.8~", w: ["(c) The next value up after 0.79 is 0.80"] },
    { q: "Spot the mistake. A number n is truncated to 1 decimal place. The answer is 4.6. Jo writes:", lines: ["4.55 ≤ n < 4.65"], after: "Explain Jo's mistake, then write the correct error interval.", m: 2, a: "4.6 ≤ n < 4.7", w: ["Jo has written the error interval for rounding", "Truncating only chops digits off, so n is at least 4.6 and less than 4.7"] }
  ] }
], [
  { q: "Jordan thinks of an odd whole number. Rounded to the nearest 10 it is 450. Rounded to the nearest 100 it is 500. What could Jordan's number be? Give every answer.", m: 2, a: "451 or 453", w: ["Nearest 10 is 450: 445 to 454", "Nearest 100 is 500: at least 450", "Odd numbers from 450 to 454"] },
  { q: "The length, l, of a plank of wood is 8.3 m, rounded to the nearest 10 cm. Write down the error interval for l in centimetres.", m: 2, a: "825 ≤ l < 835", w: ["8.3 m = 830 cm", "Half of 10 cm is 5 cm"] },
  { q: "A number t is rounded to the nearest 5. The answer is 40. Write down the error interval for t.", m: 2, a: "37.5 ≤ t < 42.5", w: ["Half of 5 is 2.5"] },
  { q: "A number a, rounded to the nearest integer, is 20.", parts: ["Write down the error interval for a.", "Can a be 19? Can a be 20.5? Explain your answers."], m: 3, a: "(a) 19.5 ≤ a < 20.5 (b) No to both", w: ["(b) 19 is below 19.5", "20.5 would round to 21"] },
  { q: "A number v satisfies ~19.4 ≤ v < 19.5~", parts: ["What is v truncated to 1 decimal place?", "Can you say what v is when rounded to 1 decimal place? Explain."], m: 2, a: "(a) 19.4 (b) No: it could be 19.4 or 19.5", w: ["(b) 19.42 rounds to 19.4 but 19.48 rounds to 19.5"] },
  { q: "A lift has a safety limit of 600 kg. Eight people each have a mass of 75 kg, to the nearest kg. Can you be sure that it is safe for all eight to use the lift together? Show your working.", m: 3, a: "No", w: ["Each mass could be up to 75.5 kg", "~8 × 75.5 = 604~ kg", "604 kg is more than 600 kg"] }
]);

// ---------- Plans and elevations: U743 ----------
const triPlan = svg(100, 70, poly([[5, 5], [95, 5], [95, 65], [5, 65]]) + ln(50, 5, 50, 65, { w: 2 }), "A rectangle with a line down the middle.", 100);
const SOLIDS = viewRow([[inner(shp.circle()), 90, 90, "A: plan"], [inner(shp.rect(70, 80)), 80, 90, "A: front"], [inner(shp.sqDiag()), 80, 80, "B: plan"], [inner(shp.tri()), 90, 80, "B: front"]], "Solid A: the plan is a circle and the front elevation is a rectangle. Solid B: the plan is a square with both diagonals and the front elevation is a triangle.") +
  viewRow([[inner(shp.circle(true)), 90, 90, "C: plan"], [inner(shp.tri()), 90, 80, "C: front"], [inner(triPlan), 100, 70, "D: plan"], [inner(shp.tri()), 90, 80, "D: front"]], "Solid C: the plan is a circle with a dot at its centre and the front elevation is a triangle. Solid D: the plan is a rectangle with a line down the middle and the front elevation is a triangle.");
const H4 = [[2, 1, 1], [1, 1, 0]], H5 = [[2, 2, 2, 2], [2, 2, 2, 2]], H6 = [[2, 2, 1, 1], [2, 2, 1, 1]], HS = [[3, 2, 1], [1, 1, 1]];
const LFRONT = [[0, 0], [8, 0], [8, 2], [3, 2], [3, 5], [0, 5]];
TESTS["y9-plans-elevations"] = S("Plans and Elevations", [
  { name: "Section A – Drawing plans and elevations", qs: [
    { q: "Draw the plan, front elevation and side elevation of this cuboid. Label the lengths.", svg: prism([[0, 0], [7, 0], [7, 3], [0, 3]], 4, { u: 22, labs: [{ i: 0, lab: "7 cm" }, { i: 3, lab: "3 cm" }], dLab: "4 cm", label: "A cuboid 7 cm long, 3 cm high and 4 cm deep." }), m: 3, a: "See the views", asvg: viewsRow([dimView([[0, 0], [7, 0], [7, 4], [0, 4]], ["7 cm", "4 cm", "", ""], "Plan", { u: 16 }), dimView([[0, 0], [7, 0], [7, 3], [0, 3]], ["7 cm", "3 cm", "", ""], "Front elevation", { u: 16 }), dimView([[0, 0], [4, 0], [4, 3], [0, 3]], ["4 cm", "3 cm", "", ""], "Side elevation", { u: 16 })], "Plan 7 by 4. Front elevation 7 by 3. Side elevation 4 by 3.") },
    { q: "The front of this prism is an isosceles triangle with base 6 cm and height 4 cm. The prism is 7 cm long. Draw the plan and the front elevation.", svg: prism([[0, 0], [6, 0], [3, 4]], 7, { u: 20, labs: [{ i: 0, lab: "6 cm" }], dLab: "7 cm", label: "A triangular prism. The front is an isosceles triangle with base 6 cm and height 4 cm. The prism is 7 cm long." }), m: 2, a: "See the views", asvg: viewsRow([dimView([[0, 0], [6, 0], [6, 7], [0, 7]], ["6 cm", "7 cm", "", ""], "Plan", { u: 13, lines: [[3, 0, 3, 7]] }), dimView([[0, 0], [6, 0], [3, 4]], ["6 cm", "", ""], "Front elevation", { u: 13, lines: [] })], "Plan: a rectangle 6 by 7 with a line down the middle. Front elevation: a triangle with base 6 and height 4.") },
    { q: "The front of this prism is a trapezium. Draw the plan, front elevation and side elevation. Label the lengths.", svg: prism([[0, 0], [9, 0], [7, 3], [2, 3]], 4, { u: 20, labs: [{ i: 0, lab: "9 cm" }, { i: 2, lab: "5 cm", dyl: 34 }], dLab: "4 cm", label: "A trapezoidal prism. The front is a trapezium 9 cm along the bottom, 5 cm along the top and 3 cm high. The prism is 4 cm long." }), line: "The trapezium is 3 cm high. Its sloping sides are equal.", m: 3, a: "See the views", asvg: viewsRow([dimView([[0, 0], [9, 0], [9, 4], [0, 4]], ["9 cm", "4 cm", "", ""], "Plan", { u: 12, lines: [[2, 0, 2, 4], [7, 0, 7, 4]] }), dimView([[0, 0], [9, 0], [7, 3], [2, 3]], ["9 cm", "", "5 cm", ""], "Front elevation", { u: 12 }), dimView([[0, 0], [4, 0], [4, 3], [0, 3]], ["4 cm", "3 cm", "", ""], "Side elevation", { u: 12 })], "Plan 9 by 4 with lines 2 cm in from each end. Front elevation: the trapezium. Side elevation 4 by 3.") },
    { q: "This solid is made from 6 cubes. Draw its plan, front elevation and side elevation on the grid.", svg: iso(H4, { label: "Isometric drawing of a solid made from 6 cubes." }) + blankGrid(), m: 3, a: "See the views", asvg: viewSvg(H4) }
  ] },
  { name: "Section B – From views to solids", qs: [
    { q: "These are the plan, front elevation and side elevation of a cuboid made from cubes.", svg: viewSvg(H5, "Plan: 4 by 2. Front elevation: 4 by 2. Side elevation: 2 by 2."), parts: ["Sketch the cuboid on isometric paper.", "How many cubes is it made from?"], m: 3, a: "(a) See the sketch (b) 16", asvg: iso(H5) },
    { q: "These are the views of an L-shaped prism. Sketch the prism on isometric paper.", svg: viewSvg(H6, "Plan: 4 by 2. Front elevation: an L shape, 2 high on the left half and 1 high on the right half. Side elevation: 2 by 2."), m: 2, a: "See the sketch", asvg: iso(H6) },
    { q: "Here are the plan and front elevation of four solids. Name each solid.", svg: SOLIDS, m: 4, a: "A: cylinder, B: square-based pyramid, C: cone, D: triangular prism" }
  ] },
  { name: "Section C – Problems", qs: [
    { q: "Spot the mistake. The sloping face of this prism is at the front. Mo writes:", svg: prism([[0, 0], [4, 0], [0, 3]], 6, { u: 24, frontRight: true, labs: [{ i: 0, lab: "4 cm" }, { i: 2, lab: "3 cm" }], dLab: "6 cm", dEdge: 1, label: "A right-angled triangular prism. The triangle is 4 cm wide and 3 cm high, and the prism is 6 cm long. The sloping face is at the front." }), lines: ["The front elevation is a right-angled triangle, 4 cm wide and 3 cm high"], after: "Explain Mo's mistake, then describe the correct front elevation.", m: 2, a: "A rectangle 6 cm wide and 3 cm high", w: ["The triangle is what you see from the side", "From the front you see the sloping face: it is 6 cm wide and 3 cm high"] },
    { q: "The plan, front elevation and side elevation of a prism are shown. Work out the volume of the prism.", svg: viewsRow([dimView([[0, 0], [8, 0], [8, 4], [0, 4]], ["8 cm", "4 cm", "", ""], "Plan", { u: 14, lines: [[3, 0, 3, 4]] }), dimView(LFRONT, ["8 cm", "2 cm", "", "", "3 cm", "5 cm"], "Front elevation", { u: 14 }), dimView([[0, 0], [4, 0], [4, 5], [0, 5]], ["4 cm", "5 cm", "", ""], "Side elevation", { u: 14 })], "Plan: 8 by 4 with a line 3 cm from the left. Front elevation: an L shape 8 cm along the bottom, 5 cm high on the left, 3 cm across the top and 2 cm high on the right. Side elevation: 4 by 5."), m: 3, a: "100 cm³", w: ["Area of the L: ~8 × 2 + 3 × 3 = 25~ cm²", "~25 × 4~"] }
  ] }
], [
  { q: "A solid is made from identical cubes. Its plan, front elevation and side elevation are shown. How many cubes is it made from?", svg: viewSvg(HS, "Plan: 3 by 2. Front elevation: columns 3, 2 and 1 high. Side elevation: columns 3 and 1 high."), m: 2, a: "9", w: ["The back row is 1 cube high: 3 cubes", "The front row is 3, 2 and 1 high: 6 cubes"] },
  { q: "A shed is a cuboid 3 m long, 2 m wide and 2.5 m high. Using a scale of 2 cm to 1 m, draw the plan, front elevation and side elevation.", m: 3, a: "Plan 6 cm by 4 cm, front 6 cm by 5 cm, side 4 cm by 5 cm", asvg: viewsRow([dimView([[0, 0], [6, 0], [6, 4], [0, 4]], ["6 cm", "4 cm", "", ""], "Plan", { u: 14 }), dimView([[0, 0], [6, 0], [6, 5], [0, 5]], ["6 cm", "5 cm", "", ""], "Front elevation", { u: 14 }), dimView([[0, 0], [4, 0], [4, 5], [0, 5]], ["4 cm", "5 cm", "", ""], "Side elevation", { u: 14 })], "Plan 6 by 4. Front 6 by 5. Side 4 by 5.") },
  { q: "This shape is a cuboid with a triangular prism removed from one corner.", svg: prism([[0, 0], [10, 0], [10, 3], [6, 6], [0, 6]], 5, { u: 18, labs: [{ i: 0, lab: "10 cm" }, { i: 1, lab: "3 cm", dxl: -58 }, { i: 3, lab: "6 cm", dyl: 34 }, { i: 4, lab: "6 cm" }], dLab: "5 cm", label: "A cuboid 10 cm long, 6 cm high and 5 cm deep with a corner cut off. The front face is 10 cm along the bottom, 6 cm high on the left, 6 cm along the top and 3 cm high on the right." }), parts: ["Draw the front elevation. Label the lengths.", "Work out the volume of the shape."], m: 4, a: "(a) See the view (b) 270 cm³", w: ["Cut-off triangle: ~10 − 6 = 4~ cm by ~6 − 3 = 3~ cm", "Front area: ~60 − {1/2} × 4 × 3 = 54~ cm²", "~54 × 5~"], asvg: viewsRow([dimView([[0, 0], [10, 0], [10, 3], [6, 6], [0, 6]], ["10 cm", "3 cm", "", "6 cm", "6 cm"], "Front elevation", { u: 14 })], "Front elevation: a pentagon 10 cm along the bottom, 3 cm up the right side, a sloping edge, 6 cm along the top and 6 cm up the left side.") },
  { q: "The plan of a solid is a circle. Its front and side elevations are both rectangles 4 cm wide and 7 cm tall.", parts: ["Name the solid.", "Work out its volume. Give your answer in terms of π."], m: 3, a: "(a) Cylinder (b) 28π cm³", w: ["Radius 2 cm, height 7 cm", "~π × 2² × 7~"] }
]);

// ---------- Pythagoras' theorem: U385, U828 ----------
const ABCD = (() => { const A = [118, 24], B = [40, 128], D = [118, 128], C = [313, 128];
  let s = poly([A, B, C]) + ln(...A, ...D, { dash: "5 4", w: 1.6 }) + rightAngle(...D, [1, 0], [0, -1], 10);
  s += t(A[0], A[1] - 10, "A", { size: 15, b: true }) + t(B[0] - 12, B[1] + 4, "B", { size: 15, b: true }) + t(C[0] + 12, C[1] + 4, "C", { size: 15, b: true }) + t(D[0] + 12, D[1] + 18, "D", { size: 15, b: true });
  s += t(70, 70, "10 cm", { size: 15, a: "end" }) + t(79, 148, "6 cm", { size: 15 }) + t(215, 148, "15 cm", { size: 15 });
  return big(svg(350, 162, s, "Triangle ABC with a dashed line from A meeting BC at D at a right angle. AB = 10 cm, BD = 6 cm, DC = 15 cm.", 350)); })();
const SQSQ = (() => { const k = 24, x = 40, y = 16, o = 7 * k;
  let s = poly([[x, y], [x + o, y], [x + o, y + o], [x, y + o]], { fill: "rgba(29,78,216,0.16)" }) + poly([[x + 3 * k, y + o], [x + o, y + o - 3 * k], [x + 4 * k, y], [x, y + 3 * k]], { fill: "#fff" });
  s += ln(x + 3 * k, y + o, x + 3 * k, y + o + 8, { w: 1.6 }) + t(x + 1.5 * k, y + o + 18, "3 cm", { size: 14 }) + t(x + 5 * k, y + o + 18, "4 cm", { size: 14 });
  return big(svg(o + 80, o + 44, s, "A white square sits inside a shaded square of side 7 cm, with each corner of the white square touching a side of the shaded square. Along the bottom, the corner splits the side into 3 cm and 4 cm.", o + 80)); })();
TESTS["y9-pythagoras"] = S("Pythagoras' Theorem", [
  { name: "Section A – Finding a side", qs: [
    { q: "Which side of this right-angled triangle is the hypotenuse?", svg: big(rtAt([150, 30], 135, 110, 150, ["p", "q", "r"], { label: "A right-angled triangle tilted on its side, with sides labelled p, q and r. The right angle is at the top." })), m: 1, a: "q", w: ["The hypotenuse is opposite the right angle"] },
    { q: "Work out the length of the hypotenuse, x.", svg: big(rt(8, 6, ["8 cm", "x", "6 cm"])), m: 2, a: "10 cm", w: ["~x² = 8² + 6² = 100~"] },
    { q: "Work out the length of y. Give your answer to 1 decimal place.", svg: big(rt(9, 5, ["9 cm", "y", "5 cm"], { corner: "br" })), m: 2, a: "10.3 cm", w: ["~y² = 9² + 5² = 106~", "~√106 = 10.295…~"] },
    { q: "Work out the length of a.", svg: big(rt(12, 5, ["a", "13 cm", "5 cm"])), m: 2, a: "12 cm", w: ["~a² = 13² − 5² = 144~"] },
    { q: "Work out the length of b. Give your answer to 1 decimal place.", svg: big(rt(15, 8.5, ["b", "17.2 cm", "8.5 cm"], { corner: "tl" })), m: 2, a: "15.0 cm", w: ["~b² = 17.2² − 8.5² = 223.59~", "~√223.59 = 14.95…~"] },
    { q: "Spot the mistake. Ben is finding x. He writes:", svg: big(rt(8, 6, ["x", "10 cm", "6 cm"])), lines: ["x² = 10² + 6² = 136, so x = 11.7 cm"], after: "Explain Ben's mistake, then write the correct answer.", m: 2, a: "8 cm", w: ["10 cm is the hypotenuse, so he must subtract", "~x² = 10² − 6² = 64~"] }
  ] },
  { name: "Section B – Problems", qs: [
    { q: "A rectangle is 24 cm long and 7 cm wide. Work out the length of its diagonal.", m: 2, a: "25 cm", w: ["~24² + 7² = 625~"] },
    { q: "Work out the perimeter of this trapezium.", svg: big(fig([[30, 170], [255, 170], [165, 50], [30, 50]], ["15 cm", "", "9 cm", "8 cm"], { ra: [0, 3], label: "A right-angled trapezium. Bottom 15 cm, top 9 cm, height 8 cm. The sloping side is not labelled." })), m: 3, a: "42 cm", w: ["Sloping side: ~√(6² + 8²) = 10~", "~15 + 9 + 8 + 10~"] },
    { q: "An equilateral triangle has sides of 10 cm. Work out its height. Give your answer to 1 decimal place.", m: 2, a: "8.7 cm", w: ["Half the base is 5 cm", "~h² = 10² − 5² = 75~"] },
    { q: "An isosceles triangle has sides 13 cm, 13 cm and 10 cm. Work out its area.", m: 3, a: "60 cm²", w: ["Height: ~√(13² − 5²) = 12~", "~{1/2} × 10 × 12~"] },
    { q: "Work out the distance between A and B.", svg: big(coord([3, 2], [9, 10])), m: 2, a: "10 units", w: ["Across 6, up 8", "~√(6² + 8²)~"] },
    { q: "Work out the distance between the points ~P(−3, 1)~ and ~Q(2, 13)~.", m: 2, a: "13 units", w: ["Across 5, up 12", "~√(5² + 12²) = √169~"] },
    { q: "Is this triangle right-angled? Show how you decide.", svg: big(svg(330, 196, poly([[30, 160], [291, 160], [154, 30]]) + t(78, 88, "20 cm", { size: 16, a: "end" }) + t(232, 88, "21 cm", { size: 16, a: "start" }) + t(160, 184, "29 cm", { size: 16 }), "A triangle with sides 29 cm, 21 cm and 20 cm.", 330)), m: 2, a: "Yes", w: ["~20² + 21² = 400 + 441 = 841~", "~29² = 841~"] }
  ] }
], [
  { q: "Work out the length of AC.", svg: ABCD, m: 3, a: "17 cm", w: ["~AD² = 10² − 6² = 64~, so AD = 8 cm", "~AC² = 8² + 15² = 289~"] },
  { q: "A white square sits inside a shaded square. Work out the perimeter of the white square.", svg: SQSQ, m: 3, a: "20 cm", w: ["Each side of the white square is the hypotenuse of a triangle with legs 3 cm and 4 cm", "~√(3² + 4²) = 5~", "~4 × 5~"] },
  { q: "A room is 190 cm wide and 300 cm long. A desk is 144 cm by 130 cm. Can the desk be turned through 90° on the spot without tilting it? Explain.", m: 3, a: "No", w: ["Diagonal of the desk: ~√(144² + 130²) = 194~ cm", "194 cm is more than the 190 cm width of the room"] },
  { q: "(3, 4, 5) is a Pythagorean triple because ~3² + 4² = 5²~. Find the missing number in each triple.", parts: ["(20, 21, ?)", "(9, ?, 41)"], cols: 2, m: 2, a: "(a) 29 (b) 40", w: ["(a) ~√841~", "(b) ~√(1681 − 81) = √1600~"] },
  { q: "A square is drawn inside a circle of radius 5 cm so that its four corners touch the circle. Work out the area of the square.", m: 3, a: "50 cm²", w: ["The diagonal of the square is 10 cm", "Side: ~s² + s² = 100~, so ~s² = 50~"] },
  { q: "A ladder 5 m long leans against a wall. Its foot is 1.4 m from the wall. The foot slides 1 m further from the wall. How far does the top of the ladder slide down the wall? Give your answer to 2 decimal places.", m: 4, a: "0.41 m", w: ["Before: ~√(5² − 1.4²) = 4.8~ m", "After: ~√(5² − 2.4²) = 4.386…~ m", "~4.8 − 4.386~"] }
]);

// ---------- Ratio: U687, U577 ----------
TESTS["y9-ratio"] = S("Ratio", [
  { name: "Section A – Writing and simplifying ratios", qs: [
    { q: "Write each ratio in its simplest form.", parts: ["~18 : 24~", "~45 : 30 : 15~", "~1.2 : 0.8~", "~350 g : 2 kg~"], cols: 4, m: 4, a: "(a) 3 : 4 (b) 3 : 2 : 1 (c) 3 : 2 (d) 7 : 40", w: ["(c) ~12 : 8~", "(d) ~350 : 2000~"] },
    { q: "There are 30 students in a class. 12 walk to school, 8 cycle and the rest come by bus. Write the ratio walk : cycle : bus in its simplest form.", m: 2, a: "6 : 4 : 5", w: ["Bus: ~30 − 12 − 8 = 10~", "~12 : 8 : 10~"] },
    { q: "Write each ratio in the form 1 : n.", parts: ["~4 : 10~", "~5 : 13~", "~8 : 2~"], cols: 3, m: 3, a: "(a) 1 : 2.5 (b) 1 : 2.6 (c) 1 : 0.25", w: ["Divide both sides by the first number"] },
    { q: "A club has 14 boys and 25 girls. Write the ratio of boys to girls in the form 1 : n. Give n to 2 decimal places.", m: 2, a: "1 : 1.79", w: ["~25 ÷ 14 = 1.785…~"] },
    { q: "Write ~23 : 7~ in the form n : 1. Give n to 1 decimal place.", m: 1, a: "3.3 : 1", w: ["~23 ÷ 7 = 3.28…~"] }
  ] },
  { name: "Section B – Sharing in a ratio", qs: [
    { q: "Share £72 in the ratio ~5 : 3~.", m: 2, a: "£45 and £27", w: ["One part: ~72 ÷ 8 = 9~"] },
    { q: "Ali and Bea share some sweets in the ratio ~4 : 7~. Bea gets 21 more sweets than Ali. How many sweets are there altogether?", m: 2, a: "77", w: ["3 parts = 21, so 1 part = 7", "~11 × 7~"] },
    { q: "Biscuit dough is made from flour and butter in the ratio ~5 : 2~ by mass. A batch of dough has a mass of 280 g. How much flour is in it?", m: 2, a: "200 g", w: ["One part: ~280 ÷ 7 = 40~"] },
    { q: "Concrete is made from cement, sand and gravel in the ratio ~1 : 3 : 4~. How much sand is in 60 kg of concrete?", m: 2, a: "22.5 kg", w: ["One part: ~60 ÷ 8 = 7.5~", "~3 × 7.5~"] },
    { q: "Amy, Ben and Cal share some money in the ratio ~2 : 3 : 7~. Cal gets £60 more than Amy. How much does Ben get?", m: 3, a: "£36", w: ["5 parts = £60, so 1 part = £12", "~3 × 12~"] },
    { q: "Spot the mistake. Dan shares £40 in the ratio ~3 : 5~. He writes:", lines: ["40 ÷ 3 = 13.33 and 40 ÷ 5 = 8"], after: "Explain Dan's mistake, then write the correct answer.", m: 2, a: "£15 and £25", w: ["He should divide by the total number of parts, 8", "One part: ~40 ÷ 8 = 5~"] }
  ] }
], [
  { q: "The pie chart shows the vehicles that passed a house in one hour. Write the ratio motorbikes : vans : cars in its simplest form.", svg: pieLab([{ deg: 40, lab: "Motorbikes 40°" }, { deg: 80, lab: "Vans\n80°" }, { deg: 240, lab: "Cars" }], { r: 80, pad: 130 }, "Pie chart: motorbikes 40 degrees, vans 80 degrees, cars the rest."), m: 2, a: "1 : 2 : 6", w: ["Cars: ~360 − 40 − 80 = 240°~", "~40 : 80 : 240~"] },
  { q: "The angles in a triangle are in the ratio ~2 : 3 : 4~. Work out the size of the largest angle.", m: 2, a: "80°", w: ["One part: ~180 ÷ 9 = 20°~"] },
  { q: "Write each ratio in its simplest form.", parts: ["~2{1/2} : 3{3/4}~", "~45 minutes : 2 hours~", "~0.6 m : 75 cm~"], m: 3, a: "(a) 2 : 3 (b) 3 : 8 (c) 4 : 5", w: ["(a) ~{10/4} : {15/4} = 10 : 15~", "(b) ~45 : 120~", "(c) ~60 : 75~"] },
  { q: "The mean of three numbers is 24. The numbers are in the ratio ~1 : 3 : 4~. Work out the largest number.", m: 2, a: "36", w: ["Total: ~3 × 24 = 72~", "One part: ~72 ÷ 8 = 9~"] },
  { q: "A bag has red and blue counters in the ratio ~3 : 5~. Six more red counters are added. The ratio is now ~3 : 4~. How many blue counters are in the bag?", m: 3, a: "40", w: ["Red ~3x~, blue ~5x~", "~(3x + 6) : 5x = 3 : 4~, so ~12x + 24 = 15x~", "~x = 8~"] }
]);

// ---------- Proportion: U721, U357, U610 ----------
TESTS["y9-proportion"] = S("Proportion Word Problems", [
  { name: "Section A – Direct proportion", qs: [
    { q: "5 pens cost £3.40. Work out the cost of 15 pens.", m: 1, a: "£10.20" },
    { q: "12 tickets cost £90. Work out the cost of 4 tickets.", m: 1, a: "£30" },
    { q: "7 kg of potatoes cost £4.83. Work out the cost of 3 kg.", m: 2, a: "£2.07", w: ["1 kg: ~4.83 ÷ 7 = 0.69~"] },
    { q: "Here is a recipe.", svg: cards([{ title: "Pancakes (makes 8)", lines: ["200 g flour", "4 eggs", "500 ml milk"] }], { bw: 230 }, "Pancake recipe for 8 pancakes: 200 g flour, 4 eggs, 500 ml milk."), parts: ["How much of each ingredient is needed for 12 pancakes?", "Sam has 1 kg of flour, 5 eggs and plenty of milk. What is the greatest number of pancakes Sam can make?"], m: 4, a: "(a) 300 g flour, 6 eggs, 750 ml milk (b) 10", w: ["(a) Multiply by 1.5", "(b) 1 egg makes 2 pancakes, so 5 eggs make 10", "The flour would make 40, so the eggs run out first"] },
    { q: "Which pack is better value? Show your working.", svg: cards([{ title: "Pack A", lines: ["6 cans", "£3.30"] }, { title: "Pack B", lines: ["8 cans", "£4.32"] }], { bw: 150 }, "Pack A: 6 cans for £3.30. Pack B: 8 cans for £4.32."), m: 2, a: "Pack B", w: ["A: ~3.30 ÷ 6 = 55p~ a can", "B: ~4.32 ÷ 8 = 54p~ a can"] },
    { q: "A 500 g bag of pasta costs £1.80. A 1.5 kg bag costs £5.10. Which is better value? Show your working.", m: 2, a: "The 1.5 kg bag", w: ["Three 500 g bags: ~3 × 1.80 = £5.40~", "£5.10 is less than £5.40"] },
    { q: "Shop A sells a 2 kg bag of rice for £3.60. Shop B sells a 5 kg bag for £10, with 15% off. Which shop is better value? Show your working.", m: 3, a: "Shop B", w: ["A: ~3.60 ÷ 2 = £1.80~ a kg", "B: ~0.85 × 10 = £8.50~, and ~8.50 ÷ 5 = £1.70~ a kg"] }
  ] },
  { name: "Section B – Inverse proportion", qs: [
    { q: "It takes 6 workers 10 days to build a wall.", parts: ["How long would it take 1 worker?", "How long would it take 4 workers?"], m: 2, a: "(a) 60 days (b) 15 days", w: ["(b) ~60 ÷ 4~"] },
    { q: "A journey takes 4 hours at 60 mph. How long does it take at 80 mph?", m: 2, a: "3 hours", w: ["Distance: 240 miles", "~240 ÷ 80~"] },
    { q: "8 friends share the cost of a party and pay £15 each. 2 friends drop out. How much does each person pay now?", m: 2, a: "£20", w: ["Total: £120", "~120 ÷ 6~"] },
    { q: "A shelter has enough food for 20 dogs for 9 days. 5 more dogs arrive. How many days will the food last now?", m: 2, a: "7.2 days", w: ["~20 × 9 = 180~ dog-days", "~180 ÷ 25~"] },
    { q: "Spot the mistake. 8 workers take 6 days to paint a school. Kim writes:", lines: ["4 workers would take 3 days"], after: "Explain Kim's mistake, then write the correct answer.", m: 2, a: "12 days", w: ["Fewer workers take longer, not shorter", "~8 × 6 = 48~ worker-days, ~48 ÷ 4 = 12~"] }
  ] },
  { name: "Section C – Currency", qs: [
    { q: "The exchange rate is £1 = €1.16", parts: ["Change £250 into euros.", "Change €87 into pounds."], cols: 2, m: 2, a: "(a) €290 (b) £75", w: ["(b) ~87 ÷ 1.16~"] },
    { q: "£40 = $50.80. Complete the exchange rate: £1 = $…", m: 1, a: "£1 = $1.27" },
    { q: "Headphones cost £85 in the UK and $112 in the USA. The exchange rate is £1 = $1.28. Where are the headphones cheaper, and by how much?", m: 2, a: "UK, by £2.50", w: ["~112 ÷ 1.28 = £87.50~"] },
    { q: "Two banks offer these rates.", line: "Bank A: £1 = €1.15     Bank B: £1 = €1.20", parts: ["Leo changes £500 into euros. How many more euros does he get at Bank B than at Bank A?", "Ola changes €300 into pounds. Which bank gives her more pounds, and how many more?"], m: 4, a: "(a) €25 more (b) Bank A, £10.87 more", w: ["(a) ~500 × 1.20 = 600~ and ~500 × 1.15 = 575~", "(b) ~300 ÷ 1.15 = 260.87~ and ~300 ÷ 1.20 = 250~"] }
  ] }
], [
  { q: "Two shops sell apples. What is the cost of 24 apples at the cheaper shop?", svg: cards([{ title: "Corner shop", lines: ["40p each", "Buy 2, get 1 free"] }, { title: "Supermarket", lines: ["4 for £1.30"] }], { bw: 210 }, "Corner shop: apples 40p each, buy 2 get 1 free. Supermarket: 4 apples for £1.30."), m: 3, a: "£6.40", w: ["Corner shop: pay for 16 of every 24, ~16 × 40p = £6.40~", "Supermarket: ~6 × £1.30 = £7.80~"] },
  { q: "Kaden wants to buy 2 meals. What is the difference between the prices he would pay at the two restaurants?", svg: cards([{ title: "Restaurant A", lines: ["£15.50 each", "20% off the bill"] }, { title: "Restaurant B", lines: ["£18 each", "Second meal half price"] }], { bw: 230 }, "Restaurant A: £15.50 each, 20% off the bill. Restaurant B: £18 each, second meal half price."), m: 3, a: "£2.20", w: ["A: ~0.8 × 31 = £24.80~", "B: ~18 + 9 = £27~"] },
  { q: "A shopkeeper buys 40 pens for £18. She sells them for 60p each. Work out her percentage profit. Give your answer to 1 decimal place.", m: 3, a: "33.3%", w: ["Takings: ~40 × 0.60 = £24~", "Profit: £6", "~{6/18} × 100~"] },
  { q: "A runner runs 100 m in 12 seconds. Ali says she would run 10 km in 1200 seconds. Explain why Ali is probably wrong.", m: 1, a: "She could not keep up her sprint speed for 10 km, so the proportion does not carry on" },
  { q: "A field is a rectangle 40 m by 30 m. A fence is put along one diagonal. Fencing costs £8.50 per metre. Work out the cost of the fence.", m: 3, a: "£425", w: ["Diagonal: ~√(40² + 30²) = 50~ m", "~50 × 8.50~"] },
  { q: "5 machines take 12 hours to fill an order. After 4 hours, 3 more machines are switched on. How much longer does the order take to finish?", m: 3, a: "5 hours", w: ["The order needs ~5 × 12 = 60~ machine-hours", "After 4 hours, ~60 − 20 = 40~ machine-hours are left", "~40 ÷ 8~"] }
]);

// ---------- Plotting graphs and finding equations: U741, U315, U669 ----------
const T1 = (y) => tbl([["x", "−1", "0", "1", "2", "3"], ["y", ...y]], y[0] ? "Table of values for y = 3x − 2: x −1, 0, 1, 2, 3 gives y −5, −2, 1, 4, 7." : "Table of values for y = 3x − 2 with x from −1 to 3 and the y row empty.", 66);
const W8 = { x0: -3, x1: 7, y0: -6, y1: 8 };
TESTS["y9-linear-graphs"] = S("Plotting Graphs and Finding Equations", [
  { name: "Section A – Plotting straight-line graphs", qs: [
    { q: "Complete the table of values for ~y = 3x − 2~, then draw the graph.", svg: T1(["", "", "", "", ""]) + big(G([], {})), m: 3, a: "y: −5, −2, 1, 4, 7", asvg: T1(["−5", "−2", "1", "4", "7"]) + big(G([[3, -2, "y = 3x − 2", 2.5]], { label: "The line y = 3x − 2 drawn on the grid." })) },
    { q: "Draw these lines on the grid.", parts: ["~y = −2x − 1~", "~y = {1/2}x + 1~", "~x + y = 4~"], cols: 3, svg: big(G([], {})), m: 6, a: "See the graph: (a), (b) and (c) are labelled", asvg: big(G([[-2, -1, "(a)", 2], [0.5, 1, "(b)", 3.5], [-1, 4, "(c)", -2.6]], { label: "The lines y = −2x − 1, y = ½x + 1 and x + y = 4." })) },
    { q: "Draw these lines on the grid.", parts: ["~2x − y = 3~", "~2x + 3y = 12~, by finding where it crosses the axes"], svg: big(G([], W8)), m: 4, a: "(b) Crosses at (0, 4) and (6, 0)", w: ["(a) ~y = 2x − 3~", "(b) ~x = 0~ gives ~y = 4~, and ~y = 0~ gives ~x = 6~"], asvg: big(G([[2, -3, "2x − y = 3", 4.6], [-2 / 3, 4, "2x + 3y = 12", 4.5]], { ...W8, label: "The lines 2x − y = 3 and 2x + 3y = 12." })) }
  ] },
  { name: "Section B – Finding the equation of a line", qs: [
    { q: "Write down the equation of each line A, B and C.", svg: big(G([[1, 3], [2, 0], [-3, 2, "C", -1.6]], { extra: P => P.text(-2.4, 2, "A", { size: 13, b: true }) + P.text(-0.9, -3.6, "B", { size: 13, b: true }), label: "Three straight lines. A crosses the y-axis at 3 with gradient 1. B passes through the origin with gradient 2. C crosses the y-axis at 2 with gradient −3." })), m: 3, a: "A: y = x + 3, B: y = 2x, C: y = −3x + 2" },
    { q: "Work out the equations of lines D and L.", svg: big(G([[0.5, -2], [4, -5]], { extra: P => P.pt(0, -2) + P.pt(4, 0) + P.pt(-2, -3) + P.pt(2, 3) + P.text(4.5, 0.9, "L", { size: 13, b: true }) + P.text(1.6, 4.4, "D", { size: 13, b: true }), label: "Line L passes through (−2, −3), (0, −2) and (4, 0). Line D passes through (0, −5) and (2, 3)." })), m: 4, a: "D: y = 4x − 5, L: y = {1/2}x − 2", w: ["D: up 8 for 2 across, gradient 4, crosses the y-axis at −5", "L: across 2, up 1, gradient ~{1/2}~, crosses the y-axis at −2"] },
    { q: "Work out the equation of this line. The axes have different scales.", svg: big(scaled(-4, 30, { xmax: 8, ymax: 35, ux: 40, uy: 6, ystep: 5, label: "A straight line from (0, 30) down to (7.5, 0). The x-axis goes up in 1s and the y-axis in 5s." })), m: 2, a: "y = −4x + 30", w: ["It goes down 30 for every 7.5 across", "~−30 ÷ 7.5 = −4~"] }
  ] },
  { name: "Section C – Gradient and y-intercept", qs: [
    { q: "Write down the gradient and the coordinates of the y-intercept of each line.", parts: ["~y = 4x + 7~", "~y = 5x − 3~", "~y = 6 − 2x~", "~y − 4 = 3x~", "~y + 2 = 5x + 1~", "~y = {3/4}x − 5~", "~3y = 2x − 5~"], cols: 2, m: 7, a: "(a) ~4, (0, 7)~ (b) ~5, (0, −3)~ (c) ~−2, (0, 6)~ (d) ~3, (0, 4)~ (e) ~5, (0, −1)~ (f) ~{3/4}, (0, −5)~ (g) ~{2/3}, (0, −{5/3})~", w: ["(d) ~y = 3x + 4~", "(e) ~y = 5x − 1~", "(g) ~y = {2/3}x − {5/3}~"] },
    { q: "Spot the mistake. Lily writes:", lines: ["The line y = 5 − 3x has gradient 5 and y-intercept (0, −3)"], after: "Explain Lily's mistake, then write the correct answer.", m: 2, a: "Gradient −3, y-intercept (0, 5)", w: ["The gradient is the number in front of x", "~y = −3x + 5~"] }
  ] }
], [
  { q: "Work out the area of the region enclosed by the lines ~y = 2x − 3~, ~y = −x + 3~ and the y-axis. You may use the grid.", svg: big(G([], {})), m: 3, a: "6 square units", w: ["The lines meet at (2, 1)", "Base on the y-axis: from −3 to 3, which is 6", "~{1/2} × 6 × 2~"], asvg: big(G([[2, -3, "y = 2x − 3", 4.2], [-1, 3]], { extra: P => P.poly([[0, -3], [2, 1], [0, 3]]) + P.text(-1.9, 3.6, "y = −x + 3", { size: 13, b: true }), label: "The lines y = 2x − 3 and y = −x + 3 with the triangle between them and the y-axis shaded: corners (0, −3), (2, 1) and (0, 3)." })) },
  { q: "Which of these points lie on the line ~y = 3x − 5~?", line: "(2, 1)     (−1, −8)     (4, 6)     (0.5, −3.5)", m: 2, a: "(2, 1), (−1, −8) and (0.5, −3.5)", w: ["When ~x = 4~, ~y = 7~, not 6"] },
  { q: "By drawing the lines ~y = x + 1~ and ~x + y = 5~, find the point where they cross.", m: 3, a: "(2, 3)", asvg: big(G([[1, 1, "y = x + 1", 4], [-1, 5]], { extra: P => P.pt(2, 3, "(2, 3)", { dx: 10, dy: 2 }) + P.text(-2.2, 5.9, "x + y = 5", { size: 13, b: true }), label: "The lines y = x + 1 and x + y = 5 crossing at (2, 3)." })) },
  { q: "A square has corners at (1, 1), (5, 1), (5, 5) and (1, 5). Write down the equations of its two diagonals.", m: 2, a: "y = x and y = −x + 6" },
  { q: "Jay plots ~y = 2x + 1~ using the points (0, 1), (1, 3), (2, 4) and (3, 7). Without drawing, say which point is wrong and correct it.", m: 1, a: "(2, 4) should be (2, 5)" },
  { q: "A straight line passes through (2, 7) and (6, 15). Work out its equation.", m: 2, a: "y = 2x + 3", w: ["Gradient: ~{15 − 7/6 − 2} = 2~", "~7 = 2 × 2 + c~, so ~c = 3~"] }
]);

// ---------- Speed and rates: U151, U256 ----------
TESTS["y9-speed-rates"] = S("Speed and Rates", [
  { name: "Section A – Speed, distance and time", qs: [
    { q: "A train travels 270 km in 3 hours. Work out its average speed.", m: 1, a: "90 km/h" },
    { q: "A cyclist rides at 14 mph for 2.5 hours. How far does she ride?", m: 1, a: "35 miles" },
    { q: "A runner runs 400 m at 8 m/s. How long does it take?", m: 1, a: "50 seconds" },
    { q: "A car travels 150 km in 2 hours 30 minutes. Work out its average speed.", m: 2, a: "60 km/h", w: ["2 hours 30 minutes = 2.5 hours", "~150 ÷ 2.5~"] },
    { q: "A coach leaves at 09:45. It travels 168 km at an average speed of 48 km/h. At what time does it arrive?", m: 2, a: "13:15", w: ["~168 ÷ 48 = 3.5~ hours", "3 hours 30 minutes after 09:45"] },
    { q: "Kat drives from A to C through B. Work out the total distance she drives.", svg: route(["A", "B", "C"], [["40 mph", "for 1.5 hours"], ["60 mph", "for 45 minutes"]], "A route from A to B to C. A to B at 40 mph for 1.5 hours. B to C at 60 mph for 45 minutes."), m: 2, a: "105 miles", w: ["~40 × 1.5 = 60~", "~60 × 0.75 = 45~"] },
    { q: "A runner runs 3 km in 12 minutes 30 seconds. Work out her average speed in metres per second.", m: 2, a: "4 m/s", w: ["3000 m in 750 seconds"] },
    { q: "Change 72 km/h into metres per second.", m: 2, a: "20 m/s", w: ["72 000 m in 3600 seconds"] },
    { q: "Zara drives 60 km at 30 km/h, then drives back the same way at 60 km/h. Work out her average speed for the whole journey.", m: 2, a: "40 km/h", w: ["Times: 2 hours and 1 hour", "~120 ÷ 3~"] }
  ] },
  { name: "Section B – Rates", qs: [
    { q: "A builder lays 420 bricks in 6 hours. How many bricks does he lay per hour?", m: 1, a: "70" },
    { q: "Fencing costs £12.40 per metre. Work out the cost of 35 m.", m: 1, a: "£434" },
    { q: "A tank holds 950 litres. Water flows in at 2.5 litres per second. How long does it take to fill the empty tank? Give your answer in minutes and seconds.", m: 2, a: "6 minutes 20 seconds", w: ["~950 ÷ 2.5 = 380~ seconds"] },
    { q: "Sophie is paid £47.25 for working 4 hours 30 minutes. Work out her rate of pay per hour.", m: 2, a: "£10.50", w: ["~47.25 ÷ 4.5~"] },
    { q: "A 1440 MB file downloads at 12 MB per second. The download starts at 16:58. At what time does it finish?", m: 2, a: "17:00", w: ["~1440 ÷ 12 = 120~ seconds = 2 minutes"] },
    { q: "Water flows from a tap at 250 ml per second. Change this rate into litres per hour.", m: 2, a: "900 litres per hour", w: ["~250 × 3600 = 900 000~ ml", "~÷ 1000~"] },
    { q: "Spot the mistake. A car travels 90 km in 1 hour 15 minutes. Raj writes:", lines: ["Speed = 90 ÷ 1.15 = 78.3 km/h"], after: "Explain Raj's mistake, then write the correct answer.", m: 2, a: "72 km/h", w: ["15 minutes is 0.25 hours, not 0.15", "~90 ÷ 1.25~"] }
  ] }
], [
  { q: "A firework explodes 0.6 km above a crowd. The light is seen 0.000002 seconds after it explodes. The bang is heard 1.75 seconds after it explodes.", parts: ["Work out the speed of light in m/s. Give your answer in standard form.", "Work out the speed of sound in m/s, to the nearest whole number."], m: 3, a: "(a) 3 × 10⁸ m/s (b) 343 m/s", w: ["(a) ~600 ÷ 0.000002~", "(b) ~600 ÷ 1.75 = 342.8…~"] },
  { q: "Part of a bus timetable is shown. The average speed of the bus from the Station to the Library is 32 km/h. How far is it from the Station to the Library?", svg: tbl([["Stop", "Time"], ["Park Road", "10:12"], ["Station", "10:18"], ["Market", "10:27"], ["Library", "10:36"]], "Bus timetable: Park Road 10:12, Station 10:18, Market 10:27, Library 10:36.", [140, 100]), m: 2, a: "9.6 km", w: ["18 minutes = 0.3 hours", "~32 × 0.3~"] },
  { q: "5 miles is about 8 km.", parts: ["Change 70 mph into km/h.", "Which is faster, 70 mph or 30 m/s? Show your working."], m: 3, a: "(a) 112 km/h (b) 70 mph", w: ["(a) ~70 ÷ 5 × 8~", "(b) 30 m/s = ~30 × 3600 ÷ 1000 = 108~ km/h"] },
  { q: "A bicycle wheel has a diameter of 70 cm. It turns 200 times every minute. Work out the speed of the bicycle in km/h, to 1 decimal place.", m: 3, a: "26.4 km/h", w: ["Circumference: ~π × 0.7 = 2.199…~ m", "Per hour: ~2.199… × 200 × 60 = 26 389~ m"] },
  { q: "Two towns are 270 km apart. A car leaves one town at 50 km/h and, at the same time, a van leaves the other town at 40 km/h. They drive towards each other. How long is it until they meet, and how far has the car gone?", m: 3, a: "3 hours, 150 km", w: ["They close the gap at ~50 + 40 = 90~ km/h", "~270 ÷ 90 = 3~", "~50 × 3~"] }
]);

// ---------- Distance-time graphs: U403, U914, U462, U966 ----------
const LO = { x1: 120, y1: 6, xs: 15, ys: 1, gx: 5, gy: 0.5, ux: 3.6, uy: 32, xl: "Time (minutes)", yl: "Distance from home (km)" };
const LENA = DT(LO, [[[[0, 0], [30, 3], [45, 3], [75, 5], [90, 5], [120, 0]]]], "Lena's walk: (0, 0) to (30, 3), stops until 45 minutes, walks to 5 km at 75 minutes, stops until 90 minutes, then walks home by 120 minutes.");
const ABO = { x1: 120, y1: 40, xs: 15, ys: 5, gx: 5, gy: 5, ux: 3.6, uy: 6, xl: "Time", yl: "Distance from home (km)", xf: clock(9) };
const RAJ = { x1: 90, y1: 35, xs: 20, ys: 5, gx: 5, gy: 5, ux: 4.4, uy: 6.5, xl: "Time", yl: "Distance from home (miles)", xf: clock(13) };
const KO = { x1: 40, y1: 8, xs: 5, ys: 1, gx: 5, gy: 0.5, ux: 9, uy: 26, xl: "Time (minutes)", yl: "Distance (km)" };
const TO = { x1: 100, y1: 14, xs: 20, ys: 2, gx: 5, gy: 1, ux: 4, uy: 15, xl: "Time", yl: "Distance from home (km)", xf: clock(10) };
const EO = { x1: 100, y1: 35, xs: 20, ys: 5, gx: 5, gy: 5, ux: 4, uy: 6, xl: "Time", yl: "Distance from home (km)", xf: clock(8) };
const MO = { x1: 10, y1: 250, xs: 1, ys: 50, gx: 1, gy: 25, ux: 36, uy: 0.8, xl: "Time (minutes)", yl: "Distance from house (m)" };
const PO = { x1: 150, y1: 80, xs: 30, ys: 10, gx: 15, gy: 5, ux: 2.6, uy: 3, xl: "Time", yl: "Distance (miles)", xf: clock(17) };
const TRO = { x1: 135, y1: 120, xs: 15, ys: 20, gx: 5, gy: 10, ux: 3.2, uy: 2, xl: "Time", yl: "Distance from X (km)", xf: clock(9) };
TESTS["y9-distance-time"] = S("Distance-Time Graphs", [
  { name: "Section A – Reading graphs", qs: [
    { q: "The graph shows Lena's walk.", svg: LENA, parts: ["How far from home was Lena after 20 minutes?", "How long did she stop for the first time?", "For how many minutes in total was she stopped?", "How far did she walk between 30 and 75 minutes?", "What was the total distance she walked?"], m: 5, a: "(a) 2 km (b) 15 minutes (c) 30 minutes (d) 2 km (e) 10 km", w: ["(c) 30 to 45 and 75 to 90 minutes", "(e) 5 km there and 5 km back"] },
    { q: "Ann and Bob cycle from the same house along the same road.", svg: DT(ABO, [[[[0, 0], [120, 40]], "Ann", [100, 28]], [[[30, 0], [90, 40]], "Bob", [62, 26]]], "Ann leaves at 09:00 and reaches 40 km at 11:00. Bob leaves at 09:30 and reaches 40 km at 10:30."), parts: ["How far apart were they at 10:15?", "At what time did Bob pass Ann?", "Who reached 40 km first, and how many minutes earlier?"], m: 4, a: "(a) 5 km (b) 10:00 (c) Bob, 30 minutes earlier", w: ["(a) Ann 25 km, Bob 30 km"] }
  ] },
  { name: "Section B – Speed from a graph", qs: [
    { q: "The graph shows Raj's car journey. He had not reached home by 14:30.", svg: DT({ ...RAJ, dots: true }, [[[[0, 0], [40, 30], [60, 30], [90, 10]]]], "Raj's journey: 13:00 at home, 13:40 at 30 miles, stops until 14:00, then drives back to 10 miles from home by 14:30."), parts: ["How long did Raj stop for?", "Work out his speed, in mph, for the first part of the journey.", "Work out his speed, in mph, between 14:00 and 14:30.", "How far had he travelled in total by 14:30?"], m: 6, a: "(a) 20 minutes (b) 45 mph (c) 40 mph (d) 50 miles", w: ["(b) 30 miles in ~{2/3}~ of an hour: ~30 ÷ {2/3}~", "(c) 20 miles in half an hour", "(d) ~30 + 20~"] },
    { q: "Use Lena's graph in question 1.", parts: ["Work out her average speed for the first 75 minutes, in km/h.", "On which part of the walk was she fastest? Work out that speed in km/h."], m: 4, a: "(a) 4 km/h (b) The walk home, 10 km/h", w: ["(a) 5 km in 1.25 hours", "(b) 5 km in 30 minutes"] }
  ] },
  { name: "Section C – Drawing graphs", qs: [
    { q: "Kemi runs at 12 km/h for 30 minutes. Draw a distance-time graph of her run.", svg: DT(KO, [], "Blank axes: time 0 to 40 minutes, distance 0 to 8 km."), m: 2, a: "A straight line from (0, 0) to (30, 6)", w: ["Half an hour at 12 km/h is 6 km"], asvg: DT({ ...KO, dots: true }, [[[[0, 0], [30, 6]]]], "A straight line from (0, 0) to (30 minutes, 6 km).") },
    { q: "Tom leaves home at 10:00. He cycles 12 km in 40 minutes, stops for 20 minutes, then cycles home in 30 minutes. Draw a distance-time graph of his journey.", svg: DT(TO, [], "Blank axes: time 10:00 to 11:40, distance 0 to 14 km."), m: 3, a: "See the graph", asvg: DT({ ...TO, dots: true }, [[[[0, 0], [40, 12], [60, 12], [90, 0]]]], "Tom's journey: 10:00 at home, 10:40 at 12 km, stops until 11:00, home at 11:30.") },
    { q: "Ella leaves home at 08:00. The graph shows the first part of her journey. She then drives straight home at 40 km/h. Complete the graph.", svg: DT({ ...EO, dots: true }, [[[[0, 0], [30, 30], [45, 30]]]], "Ella's journey so far: 08:00 at home, 08:30 at 30 km, stops until 08:45."), m: 3, a: "Home at 09:30", w: ["~30 ÷ 40 = 0.75~ hours = 45 minutes", "08:45 + 45 minutes"], asvg: DT({ ...EO, dots: true }, [[[[0, 0], [30, 30], [45, 30], [90, 0]]]], "Ella's journey: 08:00 at home, 08:30 at 30 km, stops until 08:45, home at 09:30.") },
    { q: "Spot the mistake. Ben's distance-time graph has a horizontal line at 4 km from 20 to 35 minutes. Ben writes:", lines: ["I travelled 4 km between 20 and 35 minutes"], after: "Explain Ben's mistake.", m: 1, a: "A horizontal line means he was stopped, so he travelled 0 km" }
  ] }
], [
  { q: "The graph shows Mia's walk from her house to a postbox and back. Her phone says she took 500 steps on the whole walk. She then takes 350 steps to walk to the shop. The distance is proportional to the number of steps. How far is the shop from her house?", svg: DT(MO, [[[[0, 0], [4, 200], [5, 200], [9, 0]]]], "Mia's walk: from her house to 200 m in 4 minutes, stops for 1 minute, then back home at 9 minutes."), m: 3, a: "280 m", w: ["She walked ~2 × 200 = 400~ m in 500 steps", "1 step = 0.8 m", "~350 × 0.8~"] },
  { q: "Phillip drives to a beach 70 miles away. He sets off at 17:00 and the journey takes 150 minutes in total. He drives the first 30 miles in one hour, then stops at a service station. He is stopped for 30% of the total journey time. He then drives the rest of the way at a constant speed.", svg: DT(PO, [], "Blank axes: time 17:00 to 19:30, distance 0 to 80 miles."), parts: ["Draw the distance-time graph of Phillip's journey.", "Work out his speed, in mph, for the last part of the journey."], m: 4, a: "(b) 53.3 mph", w: ["Stop: ~0.3 × 150 = 45~ minutes, until 18:45", "Last part: 40 miles in 45 minutes", "~40 ÷ 0.75~"], asvg: DT({ ...PO, dots: true }, [[[[0, 0], [60, 30], [105, 30], [150, 70]]]], "Phillip's journey: 17:00 at 0, 18:00 at 30 miles, stops until 18:45, then 70 miles at 19:30.") },
  { q: "Train A leaves station X at 09:00 and travels to station Y, 120 km away, at 80 km/h. Train B leaves Y at 09:15 and travels to X at 60 km/h. Draw both journeys on the axes. Use your graph to estimate when the trains pass each other.", svg: DT(TRO, [], "Blank axes: time 09:00 to 11:15, distance from X 0 to 120 km."), m: 4, a: "About 09:58", w: ["A takes 1.5 hours: (09:00, 0) to (10:30, 120)", "B takes 2 hours: (09:15, 120) to (11:15, 0)", "The lines cross at about 09:58"], asvg: DT(TRO, [[[[0, 0], [90, 120]], "A", [70, 104]], [[[15, 120], [135, 0]], "B", [118, 28]]], "Train A from (09:00, 0) to (10:30, 120). Train B from (09:15, 120) to (11:15, 0). They cross at about 09:58.") }
]);
})();
