// Year 8 Spring: end of topic tests. Each test covers every Sparx learning point for every code in the lesson,
// with our own numbers, then a Stretch and challenge box built from the Sparx "deepen" ideas.
// Shapes are drawn to match their labels. Style guide: docs/worksheet-style.md
window.TESTS = window.TESTS || {};
(() => {
const TESTS = window.TESTS;
const { side } = window.Y7D;
const { circ, semi, quarter } = window.Y8C;
const { grid } = window.Y8G;
const { paraFlat, paraUp, trap, trapDown, trapRight, trapUp } = window.Y8A;
const { venn2, venn3 } = window.Y8V;
const { cuboid, triPrism, cuboidNet, cubeNets, solids } = window.Y8S;
const { rtPrismNet, hexPrism } = window.Y8SA;
const { standPrism, trapPrism, paraPrism, lPrism, cuboidDiag } = window.Y8VOL;
const { squared } = window.Y8M;
const intro = "Answer every question. Show your working. The marks for each question are in brackets.";
const ansNote = "Marks are in brackets. Check each question you got wrong against the worksheet for that topic.";
const S = (title, sections, ext) => ({ title: title + " – End of Topic Test", intro, ansNote, sections, ext: { name: "Stretch and challenge", prefix: "S", qs: ext } });
const dk = s => s.replace(/rgba\(29,78,216,0\.(28|10)\)/g, m => m.endsWith("0.10)") ? "#eeeeee" : "#bdbdbd");

// ---------- Significant figures: M994, M131, M878 ----------
TESTS["y8-significant-figures"] = S("Significant Figures", [
  { name: "Section A – Rounding whole numbers", qs: [
    { q: "Round each number to 1 significant figure.", cols: 3, parts: ["4738", "62", "851"], m: 3, a: "(a) 5000 (b) 60 (c) 900" },
    { q: "Round each number to 2 significant figures.", cols: 4, parts: ["4738", "15 291", "3064", "9962"], m: 4, a: "(a) 4700 (b) 15 000 (c) 3100 (d) 10 000", w: ["(c) The 0 is the 2nd significant figure", "(d) 99 rounds up to 100"] },
    { q: "The population of a town is 48 362. Round this to 3 significant figures.", m: 1, a: "48 400" },
    { q: "Round 72 659 to", cols: 3, parts: ["1 significant figure", "2 significant figures", "3 significant figures"], m: 3, a: "(a) 70 000 (b) 73 000 (c) 72 700" },
    { q: "Spot the mistake. Ali rounds 6482 to 2 significant figures:", lines: ["6482 = 65"], after: "Explain Ali's mistake, then write the correct answer.", m: 2, a: "6500", w: ["The answer must keep its size: zeros fill the other places"] }
  ] },
  { name: "Section B – Rounding decimals", qs: [
    { q: "Round", cols: 2, parts: ["0.0473 to 1 significant figure", "0.0473 to 2 significant figures", "3.846 to 2 significant figures", "0.000 628 to 1 significant figure", "0.3049 to 2 significant figures", "0.0997 to 2 significant figures"], m: 6, a: "(a) 0.05 (b) 0.047 (c) 3.8 (d) 0.0006 (e) 0.30 (f) 0.10", w: ["Zeros at the front are not significant", "(e) The 0 after the 3 is significant, so keep it", "(f) 99 rounds up to 100"] },
    { q: "Spot the mistake. Amy rounds 0.0368 to 1 significant figure:", lines: ["0.0368 = 0.0"], after: "Explain Amy's mistake, then write the correct answer.", m: 2, a: "0.04", w: ["The first significant figure is the 3, not the first 0"] }
  ] },
  { name: "Section C – Estimating", note: "Round each number to 1 significant figure.", qs: [
    { q: "Estimate", cols: 3, parts: ["~412 + 289~", "~38 × 62~", "~7.8 × 312~", "~5934 ÷ 29~", "~9.13 − 4.78~", "~0.48 × 61~", "~8.7 ÷ 0.32~"], m: 7, a: "(a) 700 (b) 2400 (c) 2400 (d) 200 (e) 4 (f) 30 (g) 30", w: ["(a) ~400 + 300~", "(b) ~40 × 60~", "(c) ~8 × 300~", "(d) ~6000 ÷ 30~", "(e) ~9 − 5~", "(f) ~0.5 × 60~", "(g) ~9 ÷ 0.3~"] },
    { q: "Pens cost £1.89 each. Estimate the cost of 31 pens.", m: 2, a: "£60", w: ["~£2 × 30~"] },
    { q: "Estimate the value of ~{48.7 × 9.8/0.51}~", m: 2, a: "1000", w: ["~{50 × 10/0.5} = {500/0.5}~"] }
  ] }
], [
  { q: "Round", cols: 3, parts: ["5971 to 2 s.f.", "0.0964 to 1 s.f.", "86 092 to 2 s.f."], m: 3, a: "(a) 6000 (b) 0.1 (c) 86 000" },
  { q: "A shop sold 2463, 2549, 2550, 2448 and 2551 books on five days. On which two days were 2500 books sold, correct to 2 significant figures?", m: 2, a: "The days with 2463 and 2549", w: ["2500 to 2 s.f. covers 2450 up to but not including 2550"] },
  { q: "Adam thinks that 4054 rounded to 2 significant figures is 4050. (a) Explain his mistake. (b) Write the correct answer.", m: 2, a: "(a) 4050 has 3 significant figures (b) 4100" },
  { q: "(a) What is the smallest whole number that rounds to 390 to 2 significant figures? (b) What is the largest?", m: 2, a: "(a) 385 (b) 394" },
  { q: "Tom's number has two decimal places. It is 0.6 to 1 significant figure. What are the smallest and largest numbers it could be?", m: 2, a: "0.55 and 0.64" },
  { q: "Estimate ~19.6 × 4.8~. Is your estimate bigger or smaller than the exact answer? Explain.", m: 2, a: "100. It is an overestimate", w: ["~20 × 5~", "Both numbers were rounded up"] }
]);

// ---------- Coordinates and midpoints: M622, M311 ----------
TESTS["y8-midpoints"] = S("Coordinates and Midpoints", [
  { name: "Section A – Midpoints", qs: [
    { q: "Find the midpoint of", svg: grid({ x0: 0, x1: 9, y0: 0, y1: 8 }, [[0, 6, "A", 8, -12], [6, 6, "B", -8, -12], [8, 0, "C", 10, -8], [8, 8, "D", 10, 4]], [[0, 6, 6, 6], [8, 0, 8, 8]], [], "Line AB from (0, 6) to (6, 6). Line CD from (8, 0) to (8, 8)."), cols: 2, parts: ["AB", "CD"], m: 2, a: "(a) (3, 6) (b) (8, 4)" },
    { q: "Find the midpoint of each line segment.", svg: grid({ x0: 0, x1: 9, y0: 0, y1: 8 }, [[1, 2, "P", -10, -8], [7, 6, "Q", 10, -8], [2, 7, "R", -10, -6], [8, 1, "S", 10, -6]], [[1, 2, 7, 6], [2, 7, 8, 1]], [], "Line PQ from (1, 2) to (7, 6). Line RS from (2, 7) to (8, 1)."), cols: 2, parts: ["PQ", "RS"], m: 2, a: "(a) (4, 4) (b) (5, 4)", w: ["Add the x values and halve. Add the y values and halve"] },
    { q: "Find the midpoint of the line from (−4, 3) to (6, −5).", svg: grid({ x0: -5, x1: 7, y0: -6, y1: 4 }, [[-4, 3, "E", -10, -8], [6, -5, "F", 10, 6]], [[-4, 3, 6, -5]], [], "Line EF from (−4, 3) to (6, −5)."), m: 2, a: "(1, −1)", w: ["~(−4 + 6) ÷ 2 = 1~", "~(3 + −5) ÷ 2 = −1~"] },
    { q: "Find the midpoint of", parts: ["(2, 3) and (8, 3)", "(3, 8) and (11, −2)", "(−6, −1) and (2, 4)"], cols: 3, m: 3, a: "(a) (5, 3) (b) (7, 3) (c) (−2, 1.5)" },
    { q: "Spot the mistake. Jo finds the midpoint of (2, 5) and (8, 1):", lines: ["(8 − 2) ÷ 2 = 3 and (5 − 1) ÷ 2 = 2", "Midpoint = (3, 2)"], after: "Explain Jo's mistake, then write the correct answer.", m: 2, a: "(5, 3)", w: ["She subtracted instead of adding", "~(2 + 8) ÷ 2~, ~(5 + 1) ÷ 2~"] }
  ] },
  { name: "Section B – Shapes on a grid", qs: [
    { q: "Work out the area of", svg: dk(grid({ x0: 0, x1: 12, y0: 0, y1: 7 }, [], [], [[[1, 1], [5, 1], [5, 6], [1, 6]], [[7, 1], [11, 1], [9, 6]]], "A rectangle with corners (1, 1), (5, 1), (5, 6), (1, 6) and a triangle with corners (7, 1), (11, 1), (9, 6).")), cols: 2, parts: ["the rectangle", "the triangle"], m: 2, a: "(a) 20 squares (b) 10 squares", w: ["(a) ~4 × 5~", "(b) ~{1/2} × 4 × 5~"] },
    { q: "ABCD is a rectangle and PQRS is a parallelogram. Write down the coordinates of", svg: grid({ x0: 0, x1: 10, y0: 0, y1: 10 }, [[1, 5, "A", -10, -8], [6, 5, "B", 10, -8], [6, 9, "C", 10, -4], [1, 1, "P", -10, 8], [5, 1, "Q", 10, 8], [7, 4, "R", 10, -4]], [[1, 5, 6, 5], [6, 5, 6, 9], [1, 1, 5, 1], [5, 1, 7, 4]], [], "Points A (1, 5), B (6, 5), C (6, 9) of a rectangle, and P (1, 1), Q (5, 1), R (7, 4) of a parallelogram."), cols: 2, parts: ["D", "S"], m: 2, a: "(a) (1, 9) (b) (3, 4)", w: ["(b) R is 2 right and 3 up from Q, so S is 2 right and 3 up from P"] },
    { q: "A rectangle has opposite corners at (2, 1) and (10, 7). Find the coordinates of its centre.", m: 1, a: "(6, 4)", w: ["The centre is the midpoint of a diagonal"] },
    { q: "The centre of a rectangle is (5, 3). One corner is (1, 1). Find the opposite corner.", m: 2, a: "(9, 5)", w: ["From (1, 1) to the centre is 4 right and 2 up. Do it again"] }
  ] }
], [
  { q: "M (4, 1) is the midpoint of EF. F is (7, 5). Find the coordinates of E.", m: 2, a: "(1, −3)", w: ["F is 3 right and 4 up from M, so E is 3 left and 4 down"] },
  { q: "M (8, 7) is the midpoint of PQ, where Q is (13, 9). N is the midpoint of PR, where R is (21, 15). Find the coordinates of N.", m: 3, a: "(12, 10)", w: ["P is (3, 5)", "~((3 + 21) ÷ 2, (5 + 15) ÷ 2)~"] },
  { q: "A, B and C lie on a straight line, with B between A and C. The ratio AB : BC is 1 : 3. A is (1, 2) and B is (3, 5). Find C.", m: 2, a: "(9, 14)", w: ["A to B is 2 right and 3 up", "B to C is three times this: 6 right and 9 up"] },
  { q: "The midpoint of (2a, 5) and (6, b) is (7, 1). Find a and b.", m: 2, a: "a = 4, b = −3", w: ["~2a + 6 = 14~", "~5 + b = 2~"] },
  { q: "Two corners of a square are (1, 1) and (5, 1), next to each other. Find two possible pairs of coordinates for the other two corners.", m: 2, a: "(1, 5) and (5, 5), or (1, −3) and (5, −3)" }
]);

// ---------- Area and units: M291, M705, M728 ----------
TESTS["y8-area-units"] = S("Area and Units", [
  { name: "Section A – Parallelograms", note: "Diagrams are drawn to scale but not full size.", cols: 2, qs: [
    { q: "Work out the area.", svg: paraFlat("8 cm", "4 cm", null, "A parallelogram with base 8 cm and perpendicular height 4 cm."), m: 1, a: "32 cm²" },
    { q: "Work out the area.", svg: paraFlat("12 cm", "6 cm", "6.8 cm", "A parallelogram with base 12 cm, perpendicular height 6 cm and sloping side 6.8 cm."), m: 2, a: "72 cm²", w: ["The sloping side is not needed", "~12 × 6~"] },
    { q: "Work out the area.", svg: paraUp("7 cm", "8 cm", "A parallelogram standing up. A vertical side of 7 cm and a horizontal perpendicular height of 8 cm."), m: 1, a: "56 cm²" },
    { q: "A parallelogram has an area of 45 cm² and a base of 9 cm. Work out its perpendicular height.", m: 2, a: "5 cm", w: ["~45 ÷ 9~"] }
  ] },
  { name: "Section B – Trapeziums", cols: 2, qs: [
    { q: "Work out the area.", svg: trap("6 cm", "12 cm", "5 cm", "A trapezium with parallel sides 6 cm and 12 cm and perpendicular height 5 cm."), m: 2, a: "45 cm²", w: ["~{1/2} × (6 + 12) × 5~"] },
    { q: "Work out the area.", svg: trapDown("6 cm", "13 cm", "5.5 cm", "A trapezium with the shorter parallel side 6 cm at the bottom, the longer side 13 cm at the top, and height 5.5 cm."), m: 2, a: "52.25 cm²", w: ["~{1/2} × (6 + 13) × 5.5~"] },
    { q: "Work out the area.", svg: trapRight("6 cm", "10 cm", "4.4 cm", "5.9 cm", "A right-angled trapezium with parallel sides 6 cm and 10 cm, height 4.4 cm and sloping side 5.9 cm."), m: 2, a: "35.2 cm²", w: ["The sloping side is not needed", "~{1/2} × (6 + 10) × 4.4~"] },
    { q: "Work out the area.", svg: trapUp("9 cm", "5 cm", "8.5 cm", "A trapezium with vertical parallel sides 9 cm and 5 cm, 8.5 cm apart."), m: 2, a: "59.5 cm²", w: ["~{1/2} × (9 + 5) × 8.5~"] },
    { q: "A trapezium has an area of 63 cm². Its parallel sides are 8 cm and 10 cm. Work out its perpendicular height.", m: 2, a: "7 cm", w: ["~{1/2} × 18 × h = 63~", "~9h = 63~"] }
  ] },
  { name: "Section C – Units of area", qs: [
    { q: "Which unit would you use for the area of", cols: 3, parts: ["a football pitch?", "a postage stamp?", "a country?"], m: 3, a: "(a) m² (b) mm² or cm² (c) km²" },
    { q: "Convert", cols: 3, parts: ["5 cm² to mm²", "2.4 cm² to mm²", "3500 mm² to cm²", "3 m² to cm²", "45 000 cm² to m²", "2 km² to m²"], m: 6, a: "(a) 500 mm² (b) 240 mm² (c) 35 cm² (d) 30 000 cm² (e) 4.5 m² (f) 2 000 000 m²", w: ["1 cm² = 100 mm²", "1 m² = 10 000 cm²", "1 km² = 1 000 000 m²"] },
    { q: "A trapezium has parallel sides of 80 cm and 120 cm. Its height is 50 cm. Work out its area in m².", m: 3, a: "0.5 m²", w: ["~{1/2} × 200 × 50 = 5000 cm²~", "~5000 ÷ 10 000~"] },
    { q: "Spot the mistake. Kai writes:", lines: ["4 m² = 400 cm²"], after: "Explain Kai's mistake, then write the correct answer.", m: 2, a: "40 000 cm²", w: ["1 m² is 100 cm by 100 cm, so it is 10 000 cm²"] }
  ] }
], [
  { q: "A parallelogram has a base of ~(2x + 3)~ cm and a perpendicular height of 4 cm. Write a simplified expression for its area.", m: 2, a: "(8x + 12) cm²" },
  { q: "A trapezium has parallel sides a and b and height h. A diagonal splits it into two triangles. Use the triangles to show that its area is ~{1/2}(a + b)h~.", m: 2, a: "Triangle areas: {1/2}ah and {1/2}bh. Total {1/2}ah + {1/2}bh = {1/2}(a + b)h" },
  { q: "A lawn is a trapezium with parallel sides of 18 m and 12 m, 9 m apart. One packet of seed covers 10 m². How many packets are needed?", m: 3, a: "14 packets", w: ["Area: ~{1/2} × 30 × 9 = 135 m²~", "~135 ÷ 10 = 13.5~, so buy 14"] },
  { q: "1 yard = 3 feet. How many square feet are in 12 square yards?", m: 2, a: "108 square feet", w: ["1 square yard = ~3 × 3 = 9~ square feet"] },
  { q: "A trapezium with parallel sides 4 cm and 6 cm and height 3 cm is cut out of a rectangle 12 cm by 8 cm. Work out the area that is left.", m: 2, a: "81 cm²", w: ["~96 − 15~"] }
]);

// ---------- Circles: M595, M169, M231 ----------
TESTS["y8-circles-y8"] = S("Area and Circumference of Circles", [
  { name: "Section A – Parts of a circle", qs: [
    { q: "Name the parts labelled A, B and C.", svg: circ([{ rad: 30, lab: "A" }, { chord: [130, 220], lab: "B" }, { tan: 300, lab: "C" }], "A circle with a radius A, a chord B and a tangent C.", { r: 80 }), m: 3, a: "A radius, B chord, C tangent" },
    { q: "Is each shaded region a sector or a segment? Is it major or minor?", svg: dk(side([circ([{ sector: [20, 110] }], "A circle with a quarter-sized slice shaded from the centre.", { r: 60, W: 200 }), circ([{ segment: [200, 340] }], "A circle with the region between a chord and the edge shaded.", { r: 60, W: 200, noCentre: true })], ["a", "b"], "Two circles with shaded regions.")), m: 2, a: "(a) minor sector (b) minor segment" },
    { q: "Work out", cols: 2, parts: ["the diameter of a circle with radius 7.5 cm", "the radius of a circle with diameter 9 m"], m: 2, a: "(a) 15 cm (b) 4.5 m" }
  ] },
  { name: "Section B – Circumference", note: "Give answers to 1 decimal place unless you are asked for them in terms of π.", qs: [
    { q: "Work out the circumference of each circle.", svg: side([circ([{ dia: 0, lab: "8 cm" }], "A circle with diameter 8 cm.", { r: 60, W: 200 }), circ([{ rad: 30, lab: "5 cm" }], "A circle with radius 5 cm.", { r: 60, W: 200 })], ["a", "b"], "Two circles: a has diameter 8 cm, b has radius 5 cm."), m: 4, a: "(a) 25.1 cm (b) 31.4 cm", w: ["~C = πd~", "(a) ~π × 8~", "(b) ~π × 10~"] },
    { q: "A circle has a radius of 3.5 m. Work out its circumference.", m: 2, a: "22.0 m", w: ["~2 × π × 3.5~"] },
    { q: "Work out the circumference in terms of π of a circle with", cols: 2, parts: ["diameter 12 cm", "radius 9 cm"], m: 2, a: "(a) 12π cm (b) 18π cm" },
    { q: "A circle has a circumference of 50 cm. Work out its diameter and its radius.", m: 2, a: "Diameter 15.9 cm, radius 8.0 cm", w: ["~50 ÷ π = 15.915...~"] },
    { q: "A bike wheel has a circumference of 210 cm. Work out its radius.", m: 2, a: "33.4 cm", w: ["~210 ÷ π = 66.84...~", "Halve it"] }
  ] },
  { name: "Section C – Area", note: "Give answers to 1 decimal place unless you are asked for them in terms of π.", qs: [
    { q: "Work out the area of a circle with", cols: 2, parts: ["radius 6 cm", "diameter 10 cm"], m: 4, a: "(a) 113.1 cm² (b) 78.5 cm²", w: ["~A = πr²~", "(a) ~π × 36~", "(b) ~π × 25~"] },
    { q: "Work out the area of this semicircle.", svg: semi("14 cm", "A semicircle with diameter 14 cm."), m: 2, a: "77.0 cm²", w: ["Radius 7 cm", "~π × 49 ÷ 2~"] },
    { q: "Work out the area in terms of π of a circle with", cols: 2, parts: ["radius 4 cm", "diameter 10 cm"], m: 2, a: "(a) 16π cm² (b) 25π cm²" },
    { q: "Work out", parts: ["the radius of a circle with area 154 cm²", "the diameter of a circle with area 90 m²"], cols: 2, m: 4, a: "(a) 7.0 cm (b) 10.7 m", w: ["(a) ~r² = 154 ÷ π = 49.0...~", "(b) ~r² = 90 ÷ π = 28.6...~, ~r = 5.35...~"] },
    { q: "Spot the mistake. Ella works out the area of a circle with radius 5 cm:", lines: ["π × 10 = 31.4 cm²"], after: "Explain Ella's mistake, then write the correct answer.", m: 2, a: "78.5 cm²", w: ["She found the circumference", "~π × 5² = 25π~"] }
  ] }
], [
  { q: "This shape is a quarter circle with radius 4 cm. Work out (a) its perimeter (b) its area. Give answers to 1 d.p.", svg: quarter("4 cm", "A quarter circle with radius 4 cm."), m: 3, a: "(a) 14.3 cm (b) 12.6 cm²", w: ["(a) ~2 × π × 4 ÷ 4 + 4 + 4~", "(b) ~π × 16 ÷ 4~"] },
  { q: "A square with sides of 10 cm and a circle have the same area. Work out the radius of the circle to 2 d.p.", m: 2, a: "5.64 cm", w: ["~πr² = 100~", "~r = √(100 ÷ π)~"] },
  { q: "A target is a circle of radius 3 cm inside a ring that reaches 6 cm from the centre. Work out the area of the ring to 1 d.p.", m: 2, a: "84.8 cm²", w: ["~π × 6² − π × 3² = 27π~"] },
  { q: "Michael draws a circle with a radius of 120 mm. He draws a chord through the centre. How long is the chord, in cm?", m: 1, a: "24 cm", w: ["A chord through the centre is a diameter"] },
  { q: "A running track is a rectangle 100 m long with a semicircle on each end. The semicircles have a diameter of 60 m. Work out the distance around the track to 1 d.p.", m: 3, a: "388.5 m", w: ["Two semicircles make a circle: ~60π = 188.5~", "~188.5 + 100 + 100~"] }
]);

// ---------- Standard form: M719, M678 ----------
TESTS["y8-standard-form-y8"] = S("Standard Form", [
  { name: "Section A – Standard form and ordinary numbers", qs: [
    { q: "Write as an ordinary number.", cols: 4, parts: ["3 × 10⁴", "5.2 × 10³", "7.04 × 10⁵", "1.006 × 10⁶"], m: 4, a: "(a) 30 000 (b) 5200 (c) 704 000 (d) 1 006 000" },
    { q: "Write in standard form.", cols: 4, parts: ["6000", "45 000", "302 000", "7 050 000"], m: 4, a: "(a) 6 × 10³ (b) 4.5 × 10⁴ (c) 3.02 × 10⁵ (d) 7.05 × 10⁶", w: ["(c) and (d) keep the zeros inside the number"] },
    { q: "The Sun is about 1.496 × 10⁸ km from the Earth. Write this as an ordinary number.", m: 1, a: "149 600 000 km" },
    { q: "The population of a city is 8 090 000. Write this in standard form.", m: 1, a: "8.09 × 10⁶" }
  ] },
  { name: "Section B – Correct standard form and ordering", qs: [
    { q: "These numbers are not in standard form. Explain why, then write each one correctly.", cols: 2, parts: ["34 × 10³", "0.8 × 10⁵"], m: 3, a: "(a) 3.4 × 10⁴ (b) 8 × 10⁴", w: ["The first number must be at least 1 and less than 10"] },
    { q: "Write these numbers in order, smallest first.", line: "4.2 × 10⁴      39 000      0.5 × 10⁵      4.02 × 10⁴      4 × 10³", m: 2, a: "4 × 10³, 39 000, 4.02 × 10⁴, 4.2 × 10⁴, 0.5 × 10⁵", w: ["As ordinary numbers: 42 000, 39 000, 50 000, 40 200, 4000"] },
    { q: "Spot the mistake. Joanne writes 2.8 × 10⁴ as an ordinary number:", lines: ["2.8 × 10⁴ = 2.80000"], after: "Explain Joanne's mistake, then write the correct answer.", m: 2, a: "28 000", w: ["She added zeros instead of multiplying by 10 000", "The digits move 4 places to the left"] }
  ] }
], [
  { q: "Find values of c and d that make this correct: ~7 × 10ᶜ + 7 × 10ᵈ = 70 700~", m: 2, a: "c = 4 and d = 2 (or the other way round)" },
  { q: "Write ~380 × 10²~ in standard form.", m: 1, a: "3.8 × 10⁴" },
  { q: "Write 0.000 050 787 in standard form to 3 significant figures.", m: 2, a: "5.08 × 10⁻⁵" },
  { q: "Write ~7 × 10⁻¹~ as (a) a decimal (b) a fraction.", m: 2, a: "(a) 0.7 (b) {7/10}" },
  { q: "Write 0.71 in standard form.", m: 1, a: "7.1 × 10⁻¹" },
  { q: "A grain of salt has a mass of ~3 × 10⁻⁸~ kg. What is this in grams? Give your answer in standard form.", m: 2, a: "3 × 10⁻⁵ g", w: ["Multiply by 1000 = 10³"] },
  { q: "Work out ~(3 × 10⁴) × (2 × 10³)~. Give your answer in standard form.", m: 2, a: "6 × 10⁷" }
]);

// ---------- Venn diagrams: M829, M419 ----------
const FAC = v => venn2(v ? { a: ["2, 4", "6, 8, 12"], ab: ["1, 3"], b: ["5, 7", "9, 11"], out: "10" } : {}, ["A", "B"], v ? "Completed Venn diagram." : "An empty Venn diagram with sets A and B.");
const PETS = v => venn2(v ? { a: "11", ab: "7", b: "7", out: "5" } : {}, ["Cat", "Dog"], v ? "Completed Venn diagram: cat only 11, both 7, dog only 7, neither 5." : "An empty Venn diagram for cat and dog.");
const TRAVEL = venn2({ a: "15", ab: "6", b: "9", out: "10" }, ["Car", "Bike"], "Venn diagram. Car only 15, both 6, bike only 9, neither 10.");
const LANG = venn3({ a: "5", b: "3", c: "6", ab: "2", ac: "4", bc: "1", abc: "3", out: "2" }, ["French", "Spanish", "German"], "Three-set Venn diagram. French only 5, Spanish only 3, German only 6, French and Spanish only 2, French and German only 4, Spanish and German only 1, all three 3, none 2.");
TESTS["y8-venn-diagrams"] = S("Venn Diagrams", [
  { name: "Section A – Using Venn diagrams", qs: [
    { q: "ξ = {whole numbers from 1 to 12}. A = {factors of 24}. B = {odd numbers}. Complete the Venn diagram.", svg: FAC(false), m: 3, a: "See the completed diagram", asvg: FAC(true) },
    { q: "The Venn diagram shows which sports some friends play.", svg: venn2({ a: ["Ali", "Ben"], ab: ["Cat"], b: ["Dan", "Eve", "Fay"], out: "Gus" }, ["Football", "Tennis"], "Venn diagram. Football only: Ali, Ben. Both: Cat. Tennis only: Dan, Eve, Fay. Neither: Gus."), parts: ["Who plays tennis but not football?", "Who plays both sports?", "How many play football?"], m: 3, a: "(a) Dan, Eve and Fay (b) Cat (c) 3" },
    { q: "The Venn diagram shows how some people travel to work.", svg: TRAVEL, parts: ["How many people use a car?", "How many people use neither?", "How many people are there altogether?", "How many people do not use a bike?"], cols: 2, m: 4, a: "(a) 21 (b) 10 (c) 40 (d) 25", w: ["(a) ~15 + 6~", "(d) ~15 + 10~"] },
    { q: "The Venn diagram shows the languages some pupils study.", svg: LANG, parts: ["How many study all three?", "How many study French and Spanish but not German?", "How many study German?", "How many pupils are there?"], cols: 2, m: 4, a: "(a) 3 (b) 2 (c) 14 (d) 26", w: ["(c) ~6 + 4 + 1 + 3~"] },
    { q: "30 pupils were asked about pets. 18 have a cat, 14 have a dog and 7 have both. Complete the Venn diagram. How many have neither?", svg: PETS(false), m: 4, a: "5", asvg: PETS(true), w: ["Cat only: ~18 − 7 = 11~", "Dog only: ~14 − 7 = 7~", "Neither: ~30 − 11 − 7 − 7~"] },
    { q: "Spot the mistake. Sam uses the travel Venn diagram above to find how many people use a car:", lines: ["15 people use a car"], after: "Explain Sam's mistake, then write the correct answer.", m: 2, a: "21", w: ["15 is car only. The 6 who use both also use a car"] }
  ] },
  { name: "Section B – Probability from Venn diagrams", qs: [
    { q: "A number from 1 to 9 is picked at random.", svg: venn2({ a: ["2, 4, 8"], ab: ["6"], b: ["3, 9"], out: "1, 5, 7" }, ["Even", "Multiple of 3"], "Venn diagram. Even only: 2, 4, 8. Both: 6. Multiple of 3 only: 3, 9. Neither: 1, 5, 7."), parts: ["Find P(even).", "Find P(not a multiple of 3)."], cols: 2, m: 2, a: "(a) {4/9} (b) {6/9} = {2/3}" },
    { q: "Use the travel Venn diagram in Section A. One person is picked at random. Find", parts: ["P(uses a car and a bike)", "P(does not use a car)", "P(uses exactly one of a car or a bike)"], cols: 3, m: 3, a: "(a) {6/40} = {3/20} (b) {19/40} (c) {24/40} = {3/5}" },
    { q: "The Venn diagram shows who likes swimming and running. One person is picked at random. Find P(likes swimming).", svg: venn2({ a: "12", ab: "5", b: "8", out: "15" }, ["Swim", "Run"], "Venn diagram. Swim only 12, both 5, run only 8, neither 15."), m: 2, a: "{17/40}", w: ["Total: ~12 + 5 + 8 + 15 = 40~"] },
    { q: "Use the languages Venn diagram. A pupil is picked at random. Find P(studies French only).", m: 1, a: "{5/26}" }
  ] }
], [
  { q: "A = {quadrilaterals}, B = {shapes with a right angle}. Name a shape that goes in each region: A only, A and B, B only, neither.", m: 2, a: "For example: rhombus, rectangle, right-angled triangle, equilateral triangle" },
  { q: "A drink is spilt on a Venn diagram. You can still see: both sports 4, netball only 9, neither 7. The probability that a person plays netball is ~{13/30}~. How many people play baseball?", m: 3, a: "14", w: ["Netball: ~9 + 4 = 13~, so there are 30 people", "Baseball only: ~30 − 4 − 9 − 7 = 10~", "~10 + 4~"] },
  { q: "In a Venn diagram, A only is x, A and B is 2x, B only is 3x and 4 are outside. There are 40 altogether. Find P(A and B).", m: 3, a: "{3/10}", w: ["~6x + 4 = 40~, ~x = 6~", "~{12/40}~"] },
  { q: "In a group of 50 people, 32 like tea, 25 like coffee and 4 like neither. (a) How many like both? (b) Find the probability that a person picked at random likes exactly one drink.", m: 3, a: "(a) 11 (b) {35/50} = {7/10}", w: ["(a) ~32 + 25 + 4 − 50~", "(b) Tea only 21, coffee only 14"] }
]);

// ---------- Factors, multiples and primes: M365 ----------
const PV = v => venn2(v ? { a: ["3"], ab: ["2, 2", "3"], b: ["5"] } : {}, ["36", "60"], v ? "Prime factor Venn diagram. 36 only: 3. Both: 2, 2, 3. 60 only: 5." : "An empty Venn diagram for the prime factors of 36 and 60.");
TESTS["y8-hcf-lcm-primes"] = S("Factors, Multiples and Primes", [
  { name: "Section A – Prime factors", qs: [
    { q: "Write each number as a product of its prime factors.", cols: 2, parts: ["36", "60"], m: 4, a: "(a) 2² × 3² (b) 2² × 3 × 5" },
    { q: "Put the prime factors of 36 and 60 in the Venn diagram. Use it to find the HCF and the LCM of 36 and 60.", svg: PV(false), m: 4, a: "HCF 12, LCM 180", asvg: PV(true), w: ["HCF: multiply the middle: ~2 × 2 × 3~", "LCM: multiply everything: ~3 × 2 × 2 × 3 × 5~"] },
    { q: "Find the HCF and the LCM of 14 and 35.", m: 2, a: "HCF 7, LCM 70", w: ["~14 = 2 × 7~, ~35 = 5 × 7~"] }
  ] },
  { name: "Section B – HCF and LCM from prime factors", qs: [
    { q: "~A = 2 × 3 × 5 × 7~ and ~B = 2 × 5 × 11~. Find the HCF and the LCM of A and B.", m: 2, a: "HCF 10, LCM 2310", w: ["HCF: ~2 × 5~", "LCM: ~2 × 3 × 5 × 7 × 11~"] },
    { q: "~24 = 2³ × 3~ and ~90 = 2 × 3² × 5~. Find the HCF and the LCM of 24 and 90.", m: 3, a: "HCF 6, LCM 360", w: ["HCF: lowest powers: ~2 × 3~", "LCM: highest powers: ~2³ × 3² × 5~"] },
    { q: "~P = 2³ × 3² × 5~ and ~Q = 2² × 3⁴~. Find the HCF and LCM. Leave your answers in index form.", m: 2, a: "HCF 2² × 3², LCM 2³ × 3⁴ × 5" },
    { q: "Spot the mistake. Mia writes:", lines: ["The LCM of 6 and 8 is 6 × 8 = 48"], after: "Explain Mia's mistake, then write the correct answer.", m: 2, a: "24", w: ["48 is a common multiple, but not the lowest", "~6 = 2 × 3~, ~8 = 2³~, LCM ~2³ × 3~"] }
  ] },
  { name: "Section C – Problems", qs: [
    { q: "One bus leaves every 12 minutes and another every 18 minutes. Both leave at 9:00 am. When do they next leave together?", m: 2, a: "9:36 am", w: ["LCM of 12 and 18 is 36"] },
    { q: "Two ribbons are 48 cm and 72 cm long. They are both cut into pieces that are all the same length, with nothing left over. What is the longest each piece can be?", m: 2, a: "24 cm", w: ["HCF of 48 and 72"] }
  ] }
], [
  { q: "~570 = 2 × 3 × 5 × 19~, ~741 = 3 × 13 × 19~ and ~1254 = 2 × 3 × 11 × 19~. Find the HCF and the LCM of all three numbers.", m: 3, a: "HCF 57, LCM 81 510", w: ["HCF: ~3 × 19~", "LCM: ~2 × 3 × 5 × 11 × 13 × 19~"] },
  { q: "~P = 3v⁶z~ and ~Q = 7v⁴z²~, where v and z are different primes (not 3 or 7). Find the HCF and LCM of P and Q.", m: 2, a: "HCF v⁴z, LCM 21v⁶z²" },
  { q: "Drone 1 sends data every 126 seconds. Drone 2 sends data every 140 seconds. They start together. After how many minutes do they next send data together?", m: 3, a: "21 minutes", w: ["~126 = 2 × 3² × 7~, ~140 = 2² × 5 × 7~", "LCM ~2² × 3² × 5 × 7 = 1260~ s"] },
  { q: "For 30 and 42, the HCF × LCM = 30 × 42. Check this. Then test it with 12 and 18.", m: 2, a: "6 × 210 = 1260 = 30 × 42. For 12 and 18: 6 × 36 = 216 = 12 × 18" },
  { q: "Two numbers are both bigger than 6. Their HCF is 6 and their LCM is 72. Find the two numbers.", m: 2, a: "18 and 24" }
]);

// ---------- Nets and 3D shapes: M767, M518 ----------
const NET = (cells) => ({ cells, lab: "" });
TESTS["y8-nets"] = S("Nets and 3D Shapes", [
  { name: "Section A – 3D shapes", qs: [
    { q: "Name each 3D shape.", svg: solids(["cylinder", "triPrism", "cone", "pyramid"], ["A", "B", "C", "D"], "Four solids: A a cylinder, B a triangular prism, C a cone, D a square-based pyramid."), cols: 4, parts: ["A", "B", "C", "D"], m: 4, a: "(a) cylinder (b) triangular prism (c) cone (d) square-based pyramid" },
    { q: "Which of the shapes A to D are prisms?", m: 1, a: "B only", w: ["A cylinder has a constant cross-section but it is not a polygon, so it is not a prism"] },
    { q: "Write down the number of faces, edges and vertices of", cols: 2, parts: ["a triangular prism", "a square-based pyramid"], m: 4, a: "(a) 5 faces, 9 edges, 6 vertices (b) 5 faces, 8 edges, 5 vertices" },
    { q: "A prism has a hexagon as its cross-section. Name the prism and write down how many edges and vertices it has.", m: 3, a: "Hexagonal prism. 18 edges, 12 vertices" },
    { q: "A pyramid has a pentagon base. How many faces, edges and vertices does it have?", m: 3, a: "6 faces, 10 edges, 6 vertices" },
    { q: "Spot the mistake. Leo writes:", lines: ["A cube has 6 faces, 8 edges and 12 vertices"], after: "Explain Leo's mistake, then write the correct answer.", m: 2, a: "6 faces, 12 edges, 8 vertices", w: ["He swapped edges and vertices"] }
  ] },
  { name: "Section B – Nets", qs: [
    { q: "Which of these are nets of a cube?", svg: cubeNets([{ cells: [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]], lab: "A" }, { cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], lab: "B" }, { cells: [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]], lab: "C" }, { cells: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [1, 1]], lab: "D" }], "Four shapes made of six squares: A a row of four with one square above and one below, B two rows of three, C a staircase, D a row of five with one below."), m: 2, a: "A and C", w: ["B: two rows of three overlap when folded", "D: five in a row is too many"] },
    { q: "Which 3D shape does each net make?", parts: ["2 circles and a rectangle", "a circle and a sector of a bigger circle", "2 triangles and 3 rectangles", "a square and 4 triangles"], cols: 2, m: 4, a: "(a) cylinder (b) cone (c) triangular prism (d) square-based pyramid" },
    { q: "Sketch a net of a pentagonal prism.", m: 2, a: "2 pentagons and 5 rectangles joined so they fold up, e.g. 5 rectangles in a row with a pentagon on each side of one rectangle" },
    { q: "On the squared paper, draw an accurate net of a cuboid 4 cm long, 3 cm wide and 2 cm high. Each square is 1 cm.", svg: squared(14, 8), m: 3, a: "Six rectangles: two 4 by 3, two 4 by 2, two 3 by 2, arranged to fold", asvg: cuboidNet(80, 60, 40, [[100, 80, "4 cm"], [36, 92, "3 cm", "end"], [200, 145, "2 cm"]], "A net of a cuboid 4 cm by 3 cm by 2 cm.") }
  ] }
], [
  { q: "What type of prism has 10 vertices?", m: 1, a: "Pentagonal prism" },
  { q: "Complete the table. Then find the value of c in ~F − E + V = c~ for these shapes.", svg: dk(window.Y7C.tab([["Shape", "F", "E", "V"], ["Cube", "", "", ""], ["Triangular prism", "", "", ""], ["Square-based pyramid", "", "", ""]], "A table with columns faces, edges and vertices for a cube, a triangular prism and a square-based pyramid.", [200, 56, 56, 56])), m: 3, a: "Cube 6, 12, 8. Prism 5, 9, 6. Pyramid 5, 8, 5. c = 2" },
  { q: "A prism has a cross-section with 30 sides. How many faces does it have? Write an expression for the number of faces of a prism with an n-sided cross-section.", m: 2, a: "32 faces. n + 2" },
  { q: "A pyramid has a base with n sides. Write expressions for its number of faces, edges and vertices.", m: 2, a: "Faces n + 1, edges 2n, vertices n + 1" },
  { q: "Max says a net of a cube can have four squares in a row with the other two squares both attached above the same end square. Is he right? Explain.", m: 2, a: "No. The two squares would fold onto the same face, leaving one face open" }
]);

// ---------- Surface area: M884, M534, M661 ----------
TESTS["y8-surface-area-y8"] = S("Surface Area", [
  { name: "Section A – Cubes and cuboids", qs: [
    { q: "Work out the surface area of this cube.", svg: cuboid(90, 90, 70, { lw: "3 cm", lh: "3 cm", ld: "3 cm" }, "A cube with edges of 3 cm."), m: 2, a: "54 cm²", w: ["~6 × 3 × 3~"] },
    { q: "Work out the surface area of this cuboid.", svg: cuboid(180, 120, 90, { lw: "6 cm", lh: "4 cm", ld: "3 cm" }, "A cuboid 6 cm long, 4 cm high and 3 cm deep."), m: 3, a: "108 cm²", w: ["~2 × (6 × 4 + 6 × 3 + 4 × 3) = 2 × 54~"] },
    { q: "Here is the net of a cuboid. Work out its surface area.", svg: cuboidNet(120, 60, 40, [[100, 80, "6 cm"], [36, 92, "3 cm", "end"], [210, 160, "2 cm"]], "A net of a cuboid 6 cm by 3 cm by 2 cm."), m: 3, a: "72 cm²", w: ["~2 × (18 + 12 + 6)~"] },
    { q: "A cuboid is 7 cm by 4 cm by 3 cm. Work out", parts: ["the total area of its top and bottom faces (7 cm by 4 cm)", "its surface area"], m: 3, a: "(a) 56 cm² (b) 122 cm²", w: ["(a) ~2 × 28~", "(b) ~2 × (28 + 21 + 12)~"] }
  ] },
  { name: "Section B – Prisms", qs: [
    { q: "Work out the surface area of this triangular prism.", svg: triPrism(120, 90, 150, { ap: 1, lb: "8 cm", lh: "6 cm", ls: "10 cm", lL: "12 cm" }, "A triangular prism. The ends are right-angled triangles with sides 6 cm, 8 cm and 10 cm. The prism is 12 cm long."), m: 3, a: "336 cm²", w: ["Triangles: ~2 × {1/2} × 8 × 6 = 48~", "Rectangles: ~12 × (6 + 8 + 10) = 288~"] },
    { q: "Here is the net of a triangular prism. Work out its surface area.", svg: rtPrismNet(90, 120, 150, 75, [[65, 160, "3 cm"], [154, 160, "4 cm"], [289, 160, "5 cm"], [415, 177, "2.5 cm", "start"]], "The net of a triangular prism: rectangles 3 cm, 4 cm and 5 cm wide and 2.5 cm long in a row, with right-angled triangles with legs 3 cm and 4 cm on the ends."), m: 3, a: "42 cm²", w: ["Triangles: ~2 × 6 = 12~", "Rectangles: ~2.5 × 12 = 30~"] },
    { q: "Work out the surface area of this prism. The ends are isosceles triangles.", svg: triPrism(140, 120, 120, { ap: 0.5, lhf: 0.3, lb: "10 cm", lh: "12 cm", ls: "13 cm", lL: "20 cm" }, "A triangular prism. The ends are isosceles triangles with base 10 cm, height 12 cm and sloping sides 13 cm. The prism is 20 cm long."), m: 3, a: "840 cm²", w: ["Triangles: ~2 × 60 = 120~", "Rectangles: ~20 × (10 + 13 + 13) = 720~"] },
    { q: "The ends of this prism are regular hexagons. Work out its surface area.", svg: hexPrism(["41.6 cm²", "4 cm", "10 cm"], "A hexagonal prism. Each hexagon end has area 41.6 cm² and sides of 4 cm. The prism is 10 cm long."), m: 3, a: "323.2 cm²", w: ["Ends: ~2 × 41.6 = 83.2~", "Sides: ~6 × 4 × 10 = 240~"] },
    { q: "Spot the mistake. Raj finds the surface area of a cube with edges of 5 cm:", lines: ["5 × 5 × 5 = 125 cm²"], after: "Explain Raj's mistake, then write the correct answer.", m: 2, a: "150 cm²", w: ["He found the volume", "~6 × 25~"] }
  ] }
], [
  { q: "A cuboid has a surface area of 340 cm². Find three whole-number dimensions it could have.", m: 2, a: "For example 10 cm, 8 cm and 5 cm", w: ["~2 × (80 + 50 + 40) = 340~"] },
  { q: "0.08 g of glitter covers 1 cm². How much glitter is needed to cover the triangular prism in Section B, question 5?", m: 2, a: "26.88 g", w: ["~336 × 0.08~"] },
  { q: "12 cubes of side 1 cm make a cuboid 6 cm by 2 cm by 1 cm. Find a different cuboid made from the 12 cubes with a smaller surface area.", m: 2, a: "3 cm by 2 cm by 2 cm (32 cm², less than 40 cm²)" },
  { q: "A cube has a surface area of 96 cm². Work out its volume.", m: 2, a: "64 cm³", w: ["One face: ~96 ÷ 6 = 16~", "Edge 4 cm"] },
  { q: "Can a net for a cube with 5 cm edges be cut from a 20 cm by 15 cm sheet of card? Give a reason.", m: 2, a: "Yes. A cross-shaped net is 4 squares by 3 squares, which is 20 cm by 15 cm" }
]);

// ---------- Volume: M765, M722, M465 ----------
TESTS["y8-volume-y8"] = S("Volume", [
  { name: "Section A – Cubes and cuboids", qs: [
    { q: "Work out the volume of this cuboid.", svg: cuboid(200, 75, 75, { lw: "8 cm", lh: "3 cm", ld: "5 cm" }, "A cuboid 8 cm long, 3 cm high and 5 cm deep."), m: 2, a: "120 cm³" },
    { q: "Work out the volume of a cube with edges of 6 cm.", m: 1, a: "216 cm³" },
    { q: "Work out the volume of this cuboid.", svg: cuboidDiag(200, 80, 60, { lw: "10 cm", lh: "4 cm", ld: "3 cm" }, "10.8 cm", "A cuboid 10 cm by 4 cm by 3 cm, with the diagonal of the front face, 10.8 cm, marked."), m: 2, a: "120 cm³", w: ["The diagonal is not needed", "~10 × 4 × 3~"] },
    { q: "A cuboid has a volume of 180 cm³. It is 9 cm long and 5 cm wide. How tall is it?", m: 2, a: "4 cm", w: ["~180 ÷ 45~"] }
  ] },
  { name: "Section B – Prisms", qs: [
    { q: "A prism has a cross-sectional area of 24 cm² and a length of 15 cm. Work out its volume.", m: 1, a: "360 cm³" },
    { q: "Work out the volume of this prism.", svg: standPrism([[80, 86, "6 cm"], [128, 48, "5 cm", "start"], [176, 140, "12 cm", "start"]], "A triangular prism standing on its end. The triangle has base 6 cm and height 5 cm. The prism is 12 cm tall."), m: 2, a: "180 cm³", w: ["~{1/2} × 6 × 5 = 15~", "~15 × 12~"] },
    { q: "Work out the volume of this prism.", svg: triPrism(120, 90, 150, { ap: 1, lb: "8 cm", lh: "6 cm", lL: "15 cm" }, "A triangular prism. The ends are right-angled triangles 8 cm by 6 cm. The prism is 15 cm long."), m: 2, a: "360 cm³", w: ["~{1/2} × 8 × 6 = 24~", "~24 × 15~"] },
    { q: "Work out the volume of this prism.", svg: lPrism([[110, 216, "10 cm"], [32, 130, "10 cm", "end"], [145, 154, "5 cm"], [104, 100, "6 cm", "end"], [250, 170, "8 cm", "start"]], "A prism with an L-shaped cross-section. The L is 10 cm wide and 10 cm tall, with a 5 cm by 6 cm rectangle missing from the top right. The prism is 8 cm long."), m: 3, a: "560 cm³", w: ["Cross-section: ~10 × 10 − 5 × 6 = 70~", "~70 × 8~"] },
    { q: "Work out the volume of this prism.", svg: paraPrism("8 cm", "5 cm", "10 cm", "A prism with a parallelogram cross-section of base 8 cm and height 5 cm. Length 10 cm."), m: 2, a: "400 cm³", w: ["~8 × 5 × 10~"] },
    { q: "Work out the volume of this prism.", svg: trapPrism("5 cm", "9 cm", "4 cm", "10 cm", "A prism with a trapezium cross-section. Parallel sides 5 cm and 9 cm, height 4 cm. Length 10 cm."), m: 2, a: "280 cm³", w: ["~{1/2} × (5 + 9) × 4 × 10~"] }
  ] },
  { name: "Section C – Units of volume", qs: [
    { q: "Which unit would you use for the volume of", cols: 2, parts: ["a swimming pool?", "a sugar cube?"], m: 2, a: "(a) m³ (b) cm³ or mm³" },
    { q: "Convert", cols: 2, parts: ["3 cm³ to mm³", "4500 mm³ to cm³", "2 m³ to cm³", "750 000 cm³ to m³"], m: 4, a: "(a) 3000 mm³ (b) 4.5 cm³ (c) 2 000 000 cm³ (d) 0.75 m³", w: ["1 cm³ = ~10 × 10 × 10 = 1000~ mm³", "1 m³ = ~100 × 100 × 100 = 1 000 000~ cm³"] },
    { q: "Spot the mistake. Zoe writes:", lines: ["1 m³ = 100 cm³"], after: "Explain Zoe's mistake, then write the correct answer.", m: 2, a: "1 000 000 cm³", w: ["A 1 m cube is 100 cm long, wide and high"] }
  ] }
], [
  { q: "A cuboid has a height of 3 m and a volume of 108 m³. Its top and bottom faces are squares of side x m. Find x.", m: 2, a: "x = 6", w: ["~3x² = 108~, ~x² = 36~"] },
  { q: "A box is 80 cm long, 15 cm wide and 1 cm high. What is the largest number of 2 cm cubes that fit inside?", m: 1, a: "0", w: ["The box is only 1 cm high"] },
  { q: "The faces of a cuboid have areas of 12 cm², 15 cm² and 20 cm². All its edges are whole numbers of cm. Work out its volume.", m: 2, a: "60 cm³", w: ["Edges 3, 4 and 5 cm"] },
  { q: "A shape is made from two cuboids: 5 cm by 4 cm by 3 cm and 2 cm by 4 cm by 3 cm. Work out its total volume.", m: 2, a: "84 cm³" },
  { q: "A water tank is 1.2 m long, 0.8 m wide and 0.5 m high. How many litres does it hold? (1 m³ = 1000 litres)", m: 2, a: "480 litres", w: ["~1.2 × 0.8 × 0.5 = 0.48 m³~"] }
]);
})();
