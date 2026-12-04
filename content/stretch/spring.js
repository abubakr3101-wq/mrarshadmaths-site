// Year 8 Accelerated, Spring: Stretch and challenge sheets (STRETCH["<topic id>"]).
// One section per subtopic, in Mr Arshad's order. Worksheet style: docs/worksheet-style.md.
// Pitched at IGCSE grades 6 to 9 (solving equations and algebraic fractions at grades 7 to 9). Every answer checked by calculation.
window.STRETCH = window.STRETCH || {};
(() => {
const ST = window.STRETCH;
const { svg, t, ln, dot, arc, INK } = window.D;
const { fig, shape, triSSS, triSAS } = window.SD;
const big = s => s.replace('class="dg"', 'class="dg big"');
const intro = "Show your working. The questions get harder as you go.";
const introDp = "Show your working. Give answers to 1 decimal place unless told otherwise. The questions get harder as you go.";
const title = s => s + " – Stretch and Challenge";
const rad = d => d * Math.PI / 180;
const deg = (o, a) => Math.atan2(o, a) * 180 / Math.PI;
const SM = "Spot the mistake: explain it, then correct it. ";

// ---------- Solving equations ----------
const seTrap = fig([[[[0, 0], [8.5, 0], [7, 4.4], [1, 4.4]], { sides: ["(2x − 0.5) cm", "", "(x + 1.5) cm", ""] }], [[[1, 4.4], [1, 0]], { dash: "6 4" }]], { scale: 24, extra: (X, Y) => window.D.rightAngle(X(1), Y(0), [1, 0], [0, -1], 10) + t(X(1) + 8, Y(2.2), "4.4 cm", { size: 14, a: "start" }) }, "Trapezium. The parallel sides are (x + 1.5) cm on top and (2x − 0.5) cm on the bottom. The perpendicular height is 4.4 cm.");
const seQuad = shape([[0, 0], [9, 0], [7.6, 5.4], [1.2, 4.2]], { angles: { 0: "1.5x°", 1: "(2x − 15)°", 2: "(x + 22.5)°", 3: "(0.5x + 12.5)°" }, scale: 26, maxw: 320 }, "Quadrilateral with angles 1.5x°, (2x − 15)°, (x + 22.5)° and (0.5x + 12.5)°. Not drawn to scale.");
const sePy = shape([[0, 0], [3.2, 0], [3.2, 2.4]], { sides: ["x cm", "2.4 cm", "(x + 0.8) cm"], right: [1], scale: 62, maxw: 300 }, "Right-angled triangle. The shorter sides are x cm and 2.4 cm. The hypotenuse is (x + 0.8) cm.");
const seIso = shape([[0, 0], [10, 0], [5, 4.1]], { angles: { 0: "(3x − 14.5)°", 1: "(0.5x + 30.5)°" }, scale: 26, maxw: 320 }, "Isosceles triangle. The two base angles are (3x − 14.5)° and (0.5x + 30.5)°. Not drawn to scale.");
const seSim = (() => { const [A, B, C] = triSSS(28, 35, 21), k = 1 / 2.8, o = 40; const P = [A[0] * k + o, A[1] * k], Q = [o, 0], R = [28 * k + o, 0];
  return fig([[[A, B, C], { sides: ["x + 4", "", "2x + 1"], verts: ["A", "B", "C"] }], [[P, Q, R], { sides: ["7.5", "10", "12.5"], verts: ["P", "Q", "R"] }]], { scale: 7.5 }, "Two similar triangles. Triangle ABC has AB = x + 4 and AC = 2x + 1. Triangle PQR has PQ = 7.5, QR = 10 and PR = 12.5. A matches P, B matches Q and C matches R. Lengths in cm."); })();
ST["solving-equations"] = {
  title: title("Solving Equations"), intro,
  toolkit: ["Decimals: work with them directly, or multiply every term by 10 or 100 first. Fractions: multiply every term on both sides by the lowest common multiple of the bottoms, keeping each top in a bracket.", "Geometry and other topics: write the fact you know (angle sum, area, Pythagoras, scale factor, total probability = 1) as an equation, solve it, then answer the question that was asked."],
  sections: [
    { name: "Section A – Multi-step linear equations", qs: [
      { q: "Solve ~0.4(3x − 5) − 0.25(2x + 8) = 1.6~", a: "x = 8", w: ["1.2x − 2 − 0.5x − 2 = 1.6", "0.7x − 4 = 1.6, so 0.7x = 5.6"] },
      { q: "Solve ~{2/3}(x − 4) + {3/4}(x + 1) = 8~", a: "x = 7", w: ["Multiply every term by 12: 8(x − 4) + 9(x + 1) = 96", "17x − 23 = 96, so 17x = 119"] },
      { q: "Solve ~1.5(x + 0.4)² = 2.16~", a: "x = 0.8 or x = −1.6", w: ["(x + 0.4)² = 1.44", "x + 0.4 = 1.2 or x + 0.4 = −1.2"] },
      { q: "Solve ~{3/4}(2x − 1)² − 5 = 22~", a: "x = 3.5 or x = −2.5", w: ["{3/4}(2x − 1)² = 27, so (2x − 1)² = 36", "2x − 1 = 6 or 2x − 1 = −6"] },
      { q: "Solve ~(x + 2.5)(x − 1.2) − (x − 0.5)² = 3.65~", a: "x = 3", w: ["x² + 1.3x − 3 − (x² − x + 0.25) = 3.65", "2.3x − 3.25 = 3.65, so 2.3x = 6.9"] },
      { q: "The area of the trapezium is 31.9 cm². Find the length of the longer parallel side.", svg: seTrap, a: "8.5 cm", w: ["{1/2}(x + 1.5 + 2x − 0.5) × 4.4 = 31.9", "2.2(3x + 1) = 31.9, so 3x + 1 = 14.5", "x = 4.5, so 2x − 0.5 = 8.5"] },
      { q: "Find the size of the largest angle in the quadrilateral.", svg: seQuad, a: "121°", w: ["Angles in a quadrilateral add to 360°", "1.5x + 2x − 15 + x + 22.5 + 0.5x + 12.5 = 360", "5x + 20 = 360, so x = 68", "Angles: 102°, 121°, 90.5°, 46.5°"] },
      { q: "Find the perimeter of the triangle.", svg: sePy, a: "9.6 cm", w: ["Pythagoras: x² + 2.4² = (x + 0.8)²", "x² + 5.76 = x² + 1.6x + 0.64", "1.6x = 5.12, so x = 3.2", "3.2 + 2.4 + 4"] },
      { q: "The mean of the four numbers ~2x − 1.5~, ~x + 4~, ~3.5x~ and ~0.5x + 1~ is 9.625. Find the median of the four numbers.", a: "8.75", w: ["Total = 4 × 9.625 = 38.5", "7x + 3.5 = 38.5, so x = 5", "Numbers: 8.5, 9, 17.5, 3.5. In order: 3.5, 8.5, 9, 17.5", "Median = (8.5 + 9) ÷ 2"] },
      { q: "A spinner can land on A, B or C. P(A) = 0.2x, P(B) = 0.5x − 0.4 and P(C) = 0.35. The spinner is spun 80 times. How many times would you expect it to land on B?", a: "28", w: ["The probabilities add to 1: 0.2x + 0.5x − 0.4 + 0.35 = 1", "0.7x = 1.05, so x = 1.5", "P(B) = 0.35, and 0.35 × 80 = 28"] },
      { q: SM + "Solve ~0.3(2x − 5) = 0.6 + 0.2x~", lines: ["0.6x − 5 = 0.6 + 0.2x", "0.4x = 5.6", "x = 14"], a: "x = 5.25", w: ["0.3 multiplies the 5 too: 0.3 × 5 = 1.5", "0.6x − 1.5 = 0.6 + 0.2x", "0.4x = 2.1"] }
    ] },
    { name: "Section B – Equations with unknowns on both sides", qs: [
      { q: "Solve ~0.6(5x − 2) − 1.2 = 0.4(3x + 4.5) + 0.75x~", a: "x = 4", w: ["Left: 3x − 1.2 − 1.2 = 3x − 2.4", "Right: 1.2x + 1.8 + 0.75x = 1.95x + 1.8", "1.05x = 4.2"] },
      { q: "Solve ~{3/4}(2x − 6) − {1/3}(x + 9) = {5/6}(x − 3) + {1/2}~", a: "x = 16.5", w: ["Multiply every term by 12: 9(2x − 6) − 4(x + 9) = 10(x − 3) + 6", "18x − 54 − 4x − 36 = 10x − 30 + 6", "14x − 90 = 10x − 24, so 4x = 66"] },
      { q: "Solve ~(x + 1.5)² − (x − 2.5)² = 2(3x + 0.5)~", a: "x = 2.5", w: ["(x² + 3x + 2.25) − (x² − 5x + 6.25) = 6x + 1", "8x − 4 = 6x + 1", "2x = 5"] },
      { q: "The triangle is isosceles and the two marked angles are equal. Find the size of the largest angle.", svg: seIso, a: "101°", w: ["3x − 14.5 = 0.5x + 30.5", "2.5x = 45, so x = 18", "Each base angle is 39.5°", "180 − 2 × 39.5 = 101°, which is larger than 39.5°"] },
      { q: "A rectangle measures ~(2.5x − 1)~ cm by ~(x + 3.2)~ cm. A square has sides ~(1.5x + 2.4)~ cm. They have the same perimeter. Which has the larger area, and by how much?", a: "The square, by 3.24 cm²", w: ["2(2.5x − 1 + x + 3.2) = 4(1.5x + 2.4)", "7x + 4.4 = 6x + 9.6, so x = 5.2", "Rectangle: 12 × 8.4 = 100.8 cm². Square: 10.2² = 104.04 cm²"] },
      { q: "One sequence has nth term ~0.75n + 2.5~. Another has nth term ~4n − 13.75~. They have the same value at the same position. Find the position and the value.", a: "5th term, 6.25", w: ["0.75n + 2.5 = 4n − 13.75", "16.25 = 3.25n, so n = 5", "0.75 × 5 + 2.5 = 6.25"] },
      { q: "Line L passes through (2, 5) and has gradient 1.5. Find where L meets the line ~y = 13 − 0.5x~.", a: "(5.5, 10.25)", w: ["L: y − 5 = 1.5(x − 2), so y = 1.5x + 2", "1.5x + 2 = 13 − 0.5x", "2x = 11, so x = 5.5 and y = 10.25"] },
      { q: "Bella has £24 more than Amir. Amir gives ~{1/4}~ of his money to Bella. Bella now has 3 times as much as Amir. How much did each have at the start?", a: "Amir £24, Bella £48", w: ["Amir x, Bella x + 24", "x + 24 + {1/4}x = 3 × {3/4}x", "1.25x + 24 = 2.25x, so x = 24"] },
      { q: "The equation ~0.5(4x − k) = 2(x − 1.5) + 0.25k~ is true for every value of x. Find k.", a: "k = 4", w: ["2x − 0.5k = 2x − 3 + 0.25k", "The x terms already match, so the numbers must match", "−0.5k = −3 + 0.25k, so 0.75k = 3"] },
      { q: SM + "Solve ~2.5x − 3 = 4 − 1.5(x − 2)~", lines: ["2.5x − 3 = 4 − 1.5x − 3", "2.5x − 3 = 1 − 1.5x", "4x = 4", "x = 1"], a: "x = 2.5", w: ["−1.5 × −2 = + 3, not − 3", "2.5x − 3 = 7 − 1.5x", "4x = 10"] }
    ] },
    { name: "Section C – Equations involving fractions", qs: [
      { q: "Solve ~{2x − 1/0.4} − {x + 3/0.6} = 10~", a: "x = 5.25", w: ["Multiply every term by 1.2: 3(2x − 1) − 2(x + 3) = 12", "4x − 9 = 12", "4x = 21"] },
      { q: "Solve ~{3x + 1/4} − {2x − 5/6} = {x + 7/3} − {1/2}~", a: "x = 9", w: ["Multiply every term by 12: 3(3x + 1) − 2(2x − 5) = 4(x + 7) − 6", "9x + 3 − 4x + 10 = 4x + 22", "5x + 13 = 4x + 22"] },
      { q: "Each exterior angle of a regular polygon with n sides is ~{360/n}~ degrees. Each interior angle is 4 times each exterior angle. Find n.", a: "n = 10", w: ["180 − {360/n} = 4 × {360/n}", "Multiply by n: 180n − 360 = 1440", "180n = 1800"] },
      { q: "The triangles are similar. Find x, then the length of BC.", svg: seSim, a: "x = 17, BC = 28 cm", w: ["{x + 4/7.5} = {2x + 1/12.5}", "12.5(x + 4) = 7.5(2x + 1)", "12.5x + 50 = 15x + 7.5, so 2.5x = 42.5", "AB = 21, so the scale factor is 21 ÷ 7.5 = 2.8. BC = 10 × 2.8"] },
      { q: "Solve ~{6/x + 1} − {5/x − 1} = {1/x² − 1}~", a: "x = 12", w: ["x² − 1 = (x + 1)(x − 1), so multiply every term by it", "6(x − 1) − 5(x + 1) = 1", "x − 11 = 1"] },
      { q: "A bag has x red counters and ~(x + 3)~ blue counters. The probability of taking a red counter is 0.4. Two counters are taken without replacement. Find the probability that both are red.", a: "{1/7}", w: ["{x/2x + 3} = 0.4, so x = 0.8x + 1.2", "0.2x = 1.2, so x = 6: 6 red and 9 blue", "{6/15} × {5/14} = {30/210}"] },
      { q: "Zain spends ~{1/4}~ of his money on Monday and ~{2/5}~ of what is left on Tuesday. On Wednesday he spends £14. He now has ~{1/3}~ of his original money. How much did he start with?", a: "£120", w: ["After Monday: {3/4}x. Tuesday: {2/5} × {3/4}x = {3/10}x spent, leaving {9/20}x", "{9/20}x − 14 = {1/3}x", "Multiply by 60: 27x − 840 = 20x, so 7x = 840"] },
      { q: "Kai cycles 30 km at x km/h, then 24 km at ~(x − 3)~ km/h. The whole ride takes 4 hours.", parts: ["Show that ~2x² − 33x + 45 = 0~", "Find x, giving a reason for rejecting one answer.", "Find his average speed for the whole ride."], a: "x = 15; 13.5 km/h", w: ["Time = distance ÷ speed: {30/x} + {24/x − 3} = 4", "30(x − 3) + 24x = 4x(x − 3)", "54x − 90 = 4x² − 12x, so 4x² − 66x + 90 = 0, then divide by 2", "(2x − 3)(x − 15) = 0, so x = 1.5 or 15. Reject 1.5: x − 3 would be negative", "Average speed = 54 ÷ 4"] },
      { q: SM + "Solve ~{x + 3/4} − {x − 1/6} = 1~", lines: ["3(x + 3) − 2(x − 1) = 12", "3x + 9 − 2x − 2 = 12", "x + 7 = 12", "x = 5"], a: "x = 1", w: ["−2 × −1 = + 2, not − 2", "x + 11 = 12"] }
    ] }
  ],
  ext: { qs: [
    { q: "P is (1, 2) and Q is (6, 9.5). The point R(x, 0) is the same distance from P as from Q. Find x.", a: "x = 12.125", w: ["Pythagoras: (x − 1)² + 2² = (x − 6)² + 9.5²", "x² − 2x + 5 = x² − 12x + 126.25", "10x = 121.25"] },
    { q: "A rectangle has width ~(x − 0.5)~ cm and length x cm. Its diagonal is ~(x + 0.5)~ cm. Find the area of the rectangle.", a: "3 cm²", w: ["(x − 0.5)² + x² = (x + 0.5)²", "2x² − x + 0.25 = x² + x + 0.25", "x² − 2x = 0, so x = 2 (x = 0 is impossible)", "1.5 × 2"] },
    { q: "A linear sequence has first term 2.5. Its 3rd term is ~{3/4}~ of its 7th term. Find the nth term.", a: "0.25n + 2.25", w: ["Common difference d: 2.5 + 2d = {3/4}(2.5 + 6d)", "2.5 + 2d = 1.875 + 4.5d", "0.625 = 2.5d, so d = 0.25", "nth term = 0.25n + 2.25"] },
    { q: "The equation ~{ax − 1.5/4} − {x + b/6} = 0.5x + 1~ is true for every value of x. Find a and b.", a: "a = {8/3}, b = −8.25", w: ["Multiply by 12: 3ax − 4.5 − 2x − 2b = 6x + 12", "x terms: 3a − 2 = 6, so a = {8/3}", "Numbers: −4.5 − 2b = 12, so b = −8.25"] },
    { q: "Solve ~(x + 1)³ − (x − 1)³ = 6x² + 8x~", a: "x = {1/4}", w: ["(x + 1)³ = x³ + 3x² + 3x + 1 and (x − 1)³ = x³ − 3x² + 3x − 1", "Subtract: 6x² + 2", "6x² + 2 = 6x² + 8x, so 2 = 8x"] }
  ] }
};

// ---------- Algebraic fractions ----------
ST["algebraic-fractions"] = {
  title: title("Algebraic Fractions"), intro,
  toolkit: ["Simplify: factorise the top and bottom fully, then cancel whole brackets (never single terms).", "Add or subtract: common denominator.   Multiply: factorise, cancel, multiply.   Divide: flip the second fraction, then multiply.   Solve: multiply every term by the common denominator."],
  sections: [
    { name: "Section A – Simplifying algebraic fractions", qs: [
      { q: "Simplify ~{14a⁴b²/21a²b⁵}~", a: "{2a²/3b³}" },
      { q: "Simplify ~{(3x²y)³/9x⁴y²}~", a: "3x²y", w: ["(3x²y)³ = 27x⁶y³", "{27x⁶y³/9x⁴y²}"] },
      { q: "Simplify ~{20x⁵y³z/8x²y³z⁴}~", a: "{5x³/2z³}" },
      { q: "Simplify ~{(x + 4)(x − 1)²/(x − 1)(x + 4)²}~", a: "{x − 1/x + 4}", w: ["Cancel one (x − 1) and one (x + 4)"] },
      { q: "Simplify ~{6x²(2x − 3)³/15x(2x − 3)}~", a: "{2x(2x − 3)²/5}", w: ["{6/15} = {2/5}, {x²/x} = x, {(2x − 3)³/2x − 3} = (2x − 3)²"] },
      { q: "Simplify ~{4x²(x + 2)/(2x(x + 2))²}~", a: "{1/x + 2}", w: ["The bottom is 4x²(x + 2)²", "Cancel 4x² and one (x + 2)"] },
      { q: "Find the missing expression: ~{?/6x²y} = {3x/2y}~", a: "9x³", w: ["{3x/2y} = {3x × 3x²/2y × 3x²} = {9x³/6x²y}"] },
      { q: SM + "Simplify ~{6x²/(3x)²}~", lines: ["{6x²/3x²} = 2"], a: "{2/3}", w: ["(3x)² = 9x², not 3x²: the 3 is squared too", "{6x²/9x²} = {2/3}"] }
    ] },
    { name: "Section B – Simplifying by factorising", qs: [
      { q: "Simplify ~{x² + x − 20/x² − 16}~", a: "{x + 5/x + 4}", w: ["{(x + 5)(x − 4)/(x + 4)(x − 4)}"] },
      { q: "Simplify ~{x² − 7x + 12/x² − 9}~", a: "{x − 4/x + 3}", w: ["{(x − 3)(x − 4)/(x + 3)(x − 3)}"] },
      { q: "Simplify ~{2x² + 5x − 3/x² + 7x + 12}~", a: "{2x − 1/x + 4}", w: ["{(2x − 1)(x + 3)/(x + 3)(x + 4)}"] },
      { q: "Simplify ~{3x² − 10x − 8/9x² − 4}~", a: "{x − 4/3x − 2}", w: ["{(3x + 2)(x − 4)/(3x + 2)(3x − 2)}"] },
      { q: "Simplify ~{6x² + x − 2/4x² − 1}~", a: "{3x + 2/2x + 1}", w: ["{(2x − 1)(3x + 2)/(2x + 1)(2x − 1)}"] },
      { q: "Simplify ~{x³ − 4x/x² + x − 6}~", a: "{x(x + 2)/x + 3}", w: ["{x(x + 2)(x − 2)/(x + 3)(x − 2)}"] },
      { q: "Simplify ~{20 − 5x²/x² − 4x + 4}~", a: "{−5(x + 2)/x − 2}", w: ["20 − 5x² = 5(4 − x²) = −5(x − 2)(x + 2)", "{−5(x − 2)(x + 2)/(x − 2)²}"] },
      { q: "Show that ~{4x² − 9/2x² − x − 3}~ can be written as ~{2x + a/x + b}~, and find a and b.", a: "a = 3, b = 1", w: ["{(2x + 3)(2x − 3)/(2x − 3)(x + 1)} = {2x + 3/x + 1}"] },
      { q: SM + "Simplify ~{x² − 5x + 6/x² − 9}~", lines: ["{(x − 2)(x − 3)/(x − 3)(x − 3)}", "= {x − 2/x − 3}"], a: "{x − 2/x + 3}", w: ["x² − 9 is a difference of two squares: (x + 3)(x − 3), not (x − 3)²", "{(x − 2)(x − 3)/(x + 3)(x − 3)}"] }
    ] },
    { name: "Section C – Adding and subtracting algebraic fractions", note: "Write each as a single fraction in its simplest form.", qs: [
      { q: "~{5/x − 3} − {2/x + 4}~", a: "{3x + 26/(x − 3)(x + 4)}", w: ["{5(x + 4) − 2(x − 3)/(x − 3)(x + 4)}", "5x + 20 − 2x + 6"] },
      { q: "~{2/x + 1} + {3/x − 2}~", a: "{5x − 1/(x + 1)(x − 2)}", w: ["{2(x − 2) + 3(x + 1)/(x + 1)(x − 2)}"] },
      { q: "~{3/2x − 1} − {1/x + 2}~", a: "{x + 7/(2x − 1)(x + 2)}", w: ["{3(x + 2) − (2x − 1)/(2x − 1)(x + 2)}", "3x + 6 − 2x + 1"] },
      { q: "~{4/x² − 1} − {2/x + 1}~", a: "{2(3 − x)/(x + 1)(x − 1)}", w: ["Common denominator (x + 1)(x − 1)", "{4 − 2(x − 1)/(x + 1)(x − 1)} = {6 − 2x/(x + 1)(x − 1)}"] },
      { q: "~{3/x² + 5x + 6} + {2/x² + 4x + 3}~", a: "{5x + 7/(x + 1)(x + 2)(x + 3)}", w: ["(x + 2)(x + 3) and (x + 1)(x + 3)", "3(x + 1) + 2(x + 2) = 5x + 7"] },
      { q: "Write ~{x/x + 3} − {18/x² − 9}~ in its simplest form.", a: "{x − 6/x − 3}", w: ["{x(x − 3) − 18/(x + 3)(x − 3)} = {x² − 3x − 18/(x + 3)(x − 3)}", "{(x − 6)(x + 3)/(x + 3)(x − 3)}"] },
      { q: "Show that ~{2x/x² − 4} − {1/x − 2} = {1/x + 2}~", a: "Shown", w: ["{2x − (x + 2)/(x + 2)(x − 2)} = {x − 2/(x + 2)(x − 2)}", "Cancel (x − 2)"] },
      { q: SM + "Write ~{2/x} + {3/x + 1}~ as a single fraction.", lines: ["{2/x} + {3/x + 1} = {5/2x + 1}"], a: "{5x + 2/x(x + 1)}", w: ["You can't add the bottoms. The common denominator is x(x + 1)", "{2(x + 1) + 3x/x(x + 1)}"] }
    ] },
    { name: "Section D – Multiplying algebraic fractions", note: "Simplify fully.", qs: [
      { q: "~{4x²y/9xy³} × {15y²/8x³}~", a: "{5/6x²}", w: ["{60x²y³/72x⁴y³}"] },
      { q: "~{x² + 2x − 8/x² − 4} × {x + 2/x² + 4x}~", a: "{1/x}", w: ["{(x + 4)(x − 2)/(x + 2)(x − 2)} × {x + 2/x(x + 4)}"] },
      { q: "~{5x − 15/x² + x − 12} × {x² − 16/10x}~", a: "{x − 4/2x}", w: ["{5(x − 3)/(x + 4)(x − 3)} × {(x + 4)(x − 4)/10x}"] },
      { q: "~{x² − 9/2x² + 5x − 3} × {4x² − 1/x² − 3x}~", a: "{2x + 1/x}", w: ["{(x + 3)(x − 3)/(2x − 1)(x + 3)} × {(2x + 1)(2x − 1)/x(x − 3)}"] },
      { q: "~{2x² − 7x + 3/x² − 9} × {x² + 6x + 9/4x² − 1}~", a: "{x + 3/2x + 1}", w: ["{(2x − 1)(x − 3)/(x + 3)(x − 3)} × {(x + 3)²/(2x + 1)(2x − 1)}"] },
      { q: "Show that ~{x² − 1/x² + 3x} × {x² − 9/x² − 4x + 3} = {x + 1/x}~", a: "Shown", w: ["{(x + 1)(x − 1)/x(x + 3)} × {(x + 3)(x − 3)/(x − 1)(x − 3)}", "Cancel (x − 1), (x + 3) and (x − 3)"] },
      { q: "A rectangle has sides ~{x + 1/x − 2}~ cm and ~{x² − 4/2x + 2}~ cm. Find its area in its simplest form.", a: "{x + 2/2} cm²", w: ["{x + 1/x − 2} × {(x + 2)(x − 2)/2(x + 1)}", "Cancel (x + 1) and (x − 2)"] },
      { q: SM + "Simplify ~{x + 2/3} × {6/x}~", lines: ["Cancel the x's: {2/3} × 6 = 4"], a: "{2(x + 2)/x}", w: ["The x in x + 2 is added, so it can't be cancelled with the x on the bottom", "{6(x + 2)/3x} = {2(x + 2)/x}"] }
    ] },
    { name: "Section E – Dividing algebraic fractions", note: "Simplify fully.", qs: [
      { q: "~{8x³/3y} ÷ {4x/9y²}~", a: "6x²y", w: ["{8x³/3y} × {9y²/4x} = {72x³y²/12xy}"] },
      { q: "~{x² + 5x + 4/x² − 16} ÷ {x + 1/x² − 4x}~", a: "x", w: ["{(x + 1)(x + 4)/(x + 4)(x − 4)} × {x(x − 4)/x + 1}"] },
      { q: "~{x² + 3x − 10/x² − 25} ÷ {x² − 4/x − 5}~", a: "{1/x + 2}", w: ["{(x + 5)(x − 2)/(x + 5)(x − 5)} × {x − 5/(x + 2)(x − 2)}"] },
      { q: "~{x² − 6x + 9/x² − 9} ÷ {2x − 6/x² + 3x}~", a: "{x/2}", w: ["{(x − 3)²/(x + 3)(x − 3)} × {x(x + 3)/2(x − 3)}"] },
      { q: "~{x² − 4/x² + 5x + 6} ÷ {x² − 5x + 6/x² − 9}~", a: "1", w: ["{(x + 2)(x − 2)/(x + 2)(x + 3)} × {(x + 3)(x − 3)/(x − 2)(x − 3)}", "Everything cancels"] },
      { q: "~{2x² + x − 6/x² − 1} ÷ {4x² − 9/x² + x}~", a: "{x(x + 2)/(x − 1)(2x + 3)}", w: ["{(2x − 3)(x + 2)/(x + 1)(x − 1)} × {x(x + 1)/(2x + 3)(2x − 3)}", "Cancel (2x − 3) and (x + 1)"] },
      { q: "A rectangle has area ~{x² − 1/x}~ cm² and width ~{x − 1/2x}~ cm. Find its length.", a: "2(x + 1) cm", w: ["Length = area ÷ width", "{(x + 1)(x − 1)/x} × {2x/x − 1}"] },
      { q: SM + "Simplify ~{x² − 1/x} ÷ {x + 1/x²}~", lines: ["{x² − 1/x} × {x + 1/x²}", "= {(x + 1)²(x − 1)/x³}"], a: "x(x − 1)", w: ["They changed ÷ to × but did not flip the second fraction", "{(x + 1)(x − 1)/x} × {x²/x + 1} = x(x − 1)"] }
    ] },
    { name: "Section F – Combined operations with brackets", note: "Write each as a single fraction in its simplest form.", qs: [
      { q: "~{2x − 3/4} − {x − 5/6} + {x + 1/3}~", a: "{8x + 5/12}", w: ["{3(2x − 3) − 2(x − 5) + 4(x + 1)/12}", "6x − 9 − 2x + 10 + 4x + 4"] },
      { q: "~{x + 4/3} − {x − 2/5}~", a: "{2x + 26/15}", w: ["{5(x + 4) − 3(x − 2)/15}", "{5x + 20 − 3x + 6/15}"] },
      { q: "~{3x − 1/x + 2} − {2x − 3/x − 1}~", a: "{x² − 5x + 7/(x + 2)(x − 1)}", w: ["{(3x − 1)(x − 1) − (2x − 3)(x + 2)/(x + 2)(x − 1)}", "(3x² − 4x + 1) − (2x² + x − 6)"] },
      { q: "~{x + 1/x − 2} − {x − 2/x + 1}~", a: "{3(2x − 1)/(x − 2)(x + 1)}", w: ["{(x + 1)² − (x − 2)²/(x − 2)(x + 1)}", "(x² + 2x + 1) − (x² − 4x + 4) = 6x − 3"] },
      { q: "~(2 − {3/x + 1}) ÷ {2x − 1/x² − 1}~", a: "x − 1", w: ["Bracket first: {2(x + 1) − 3/x + 1} = {2x − 1/x + 1}", "× {(x + 1)(x − 1)/2x − 1}"] },
      { q: "~({x/x + 1} + {2/x − 1}) × {x² − 1/x² + x + 2}~", a: "1", w: ["Bracket first: {x(x − 1) + 2(x + 1)/(x + 1)(x − 1)} = {x² + x + 2/(x + 1)(x − 1)}", "Everything cancels"] },
      { q: "Show that ~{x/x − 1} − {1/x + 1} = {x² + 1/x² − 1}~", a: "Shown", w: ["{x(x + 1) − (x − 1)/(x − 1)(x + 1)}", "Top: x² + x − x + 1 = x² + 1", "Bottom: (x − 1)(x + 1) = x² − 1"] },
      { q: SM + "Write ~{x + 3/2} − {x − 1/3}~ as a single fraction.", lines: ["{3(x + 3) − 2(x − 1)/6}", "= {3x + 9 − 2x − 2/6}", "= {x + 7/6}"], a: "{x + 11/6}", w: ["− 2 × − 1 = + 2, not − 2", "{3x + 9 − 2x + 2/6}"] }
    ] },
    { name: "Section G – Solving equations involving algebraic fractions", qs: [
      { q: "Solve ~{6/x} − {6/x + 1} = 1~", a: "x = 2 or x = −3", w: ["Multiply by x(x + 1): 6(x + 1) − 6x = x(x + 1)", "6 = x² + x", "x² + x − 6 = 0, (x + 3)(x − 2) = 0"] },
      { q: "Solve ~{x/x − 3} = {4/x − 4}~", a: "x = 2 or x = 6", w: ["x(x − 4) = 4(x − 3)", "x² − 4x = 4x − 12", "x² − 8x + 12 = 0, (x − 2)(x − 6) = 0"] },
      { q: "Solve ~{x + 1/x − 1} − {x − 1/x + 1} = {8/3}~", a: "x = 2 or x = −{1/2}", w: ["{(x + 1)² − (x − 1)²/x² − 1} = {4x/x² − 1}", "12x = 8(x² − 1), so 2x² − 3x − 2 = 0", "(2x + 1)(x − 2) = 0"] },
      { q: "Solve ~{5/x + 1} + {2/x − 3} = 1~. Give your answers to 2 decimal places.", a: "x = 7.70 or x = 1.30", w: ["5(x − 3) + 2(x + 1) = (x + 1)(x − 3)", "7x − 13 = x² − 2x − 3", "x² − 9x + 10 = 0, x = {9 ± √41/2}"] },
      { q: "Solve ~{3/x − 2} − {2/x + 4} = {1/2}~. Give your answers to 2 decimal places.", a: "x = 6.32 or x = −6.32", w: ["Multiply by 2(x − 2)(x + 4): 6(x + 4) − 4(x − 2) = (x − 2)(x + 4)", "2x + 32 = x² + 2x − 8", "x² = 40, x = ±√40"] },
      { q: "Show that ~{3/2x − 1} + {1/x + 2} = 1~ can be written as ~2x² − 2x − 7 = 0~. Hence solve it, giving your answers to 2 decimal places.", a: "x = 2.44 or x = −1.44", w: ["3(x + 2) + (2x − 1) = (2x − 1)(x + 2)", "5x + 5 = 2x² + 3x − 2, so 2x² − 2x − 7 = 0", "x = {2 ± √(4 + 56)/4} = {2 ± √60/4}"] },
      { q: "A number plus its reciprocal equals ~{10/3}~. Find the two possible numbers.", a: "3 or {1/3}", w: ["x + {1/x} = {10/3}", "3x² + 3 = 10x, so 3x² − 10x + 3 = 0", "(3x − 1)(x − 3) = 0"] },
      { q: "A cyclist rides 24 km uphill at x km/h, then 24 km back downhill at (x + 4) km/h. The whole trip takes 5 hours.", parts: ["Show that ~5x² − 28x − 96 = 0~", "Find the uphill speed."], a: "(b) 8 km/h", w: ["(a) {24/x} + {24/x + 4} = 5", "24(x + 4) + 24x = 5x(x + 4)", "48x + 96 = 5x² + 20x, so 5x² − 28x − 96 = 0", "(b) (5x + 12)(x − 8) = 0", "A speed can't be negative, so x = 8"] },
      { q: SM + "Solve ~{3/x + 1} + {2/x − 1} = 1~", lines: ["3(x − 1) + 2(x + 1) = 1", "5x − 1 = 1", "x = 0.4"], a: "x = 0 or x = 5", w: ["The 1 on the right must also be multiplied by (x + 1)(x − 1)", "5x − 1 = x² − 1, so x² − 5x = 0", "x(x − 5) = 0"] }
    ] }
  ],
  ext: { qs: [
    { q: "Simplify fully ~{x² − 9/2x² + 5x − 3} ÷ {x² − 6x + 9/4x² − 1}~", a: "{2x + 1/x − 3}", w: ["{(x + 3)(x − 3)/(2x − 1)(x + 3)} × {(2x − 1)(2x + 1)/(x − 3)²}", "Cancel (x + 3), (2x − 1) and one (x − 3)"] },
    { q: "Solve ~{1/x − 1} − {1/x + 1} = {1/12}~", a: "x = 5 or x = −5", w: ["{(x + 1) − (x − 1)/x² − 1} = {2/x² − 1}", "{2/x² − 1} = {1/12}, so x² − 1 = 24", "x² = 25"] },
    { q: "~{3x + 7/(x + 1)(x + 3)} = {A/x + 1} + {B/x + 3}~. Find A and B.", a: "A = 2, B = 1", w: ["3x + 7 = A(x + 3) + B(x + 1)", "Put x = −1: 4 = 2A, so A = 2", "Put x = −3: −2 = −2B, so B = 1"] },
    { q: "Show that ~{1/n} − {1/n + 1} = {1/n(n + 1)}~. Hence work out ~{1/1 × 2} + {1/2 × 3} + {1/3 × 4} + … + {1/9 × 10}~", a: "{9/10}", w: ["{n + 1 − n/n(n + 1)} = {1/n(n + 1)}", "So the sum is (1 − {1/2}) + ({1/2} − {1/3}) + … + ({1/9} − {1/10})", "Everything cancels except 1 − {1/10}"] }
  ] }
};

// ---------- Probability ----------
const venn = window.Y8V.venn2({ a: "14", ab: "9", b: "17", out: "10" }, ["Apples", "Bananas"], "Venn diagram: 14 like apples only, 9 like both, 17 like bananas only, 10 like neither.");
// Two-stage tree. first: [[prob, outcome], [prob, outcome]]; fill: second-branch probabilities, or blank for students.
function tree(first, outs, label, fill) {
  const x0 = 14, y0 = 120, x1 = 150, x2 = 300; let s = "";
  first.forEach(([p, o], i) => {
    const y1 = i ? 180 : 60;
    s += ln(x0, y0, x1, y1) + t(x0 + 58, (y0 + y1) / 2 + (i ? 14 : -14), p, { size: 14 }) + t(x1 + 12, y1, o, { size: 15, b: true, a: "start" });
    outs.forEach((o2, j) => {
      const y2 = y1 + (j ? 30 : -30);
      s += ln(x1 + 30, y1, x2, y2) + t(x2 + 10, y2, o2, { size: 15, b: true, a: "start" });
      if (fill) s += t((x1 + 30 + x2) / 2, (y1 + y2) / 2 + (j ? 13 : -13), fill[i][j], { size: 14 });
    });
  });
  return big(svg(340, 240, s, label, 340));
}
const treeQ = tree([["4/10", "G"], ["6/10", "Y"]], ["G", "Y"], "Probability tree. First counter: green 4/10, yellow 6/10. The second set of branches is blank.");
const treeA = tree([["4/10", "G"], ["6/10", "Y"]], ["G", "Y"], "Completed tree. After green: green 3/9, yellow 6/9. After yellow: green 4/9, yellow 5/9.", [["3/9", "6/9"], ["4/9", "5/9"]]);
const busTree = tree([["p", "L"], ["", "O"]], ["L", "O"], "Tree for Ben's bus on Monday then Tuesday. L is late, O is on time. Monday: late p, on time blank. After late: late 0.4, on time 0.6. After on time: late 0.2, on time 0.8.", [["0.4", "0.6"], ["0.2", "0.8"]]);
ST["probability"] = {
  title: title("Probability"), intro,
  toolkit: ["P(not A) = 1 − P(A).   Mutually exclusive: P(A or B) = P(A) + P(B).   Independent: P(A and B) = P(A) × P(B)", "Without replacement, the second probabilities change.   Given that: only look at the outcomes where it happens."],
  sections: [
    { name: "Section A – Probability of a single event", qs: [
      { q: "The probability it rains tomorrow is 0.35. Find the probability it does not rain.", a: "0.65" },
      { q: "Red, blue and green counters are in a bag in the ratio 2 : 3 : 5. One is taken at random. Find P(blue).", a: "{3/10}", w: ["2 + 3 + 5 = 10 parts, 3 are blue"] },
      { q: "A spinner lands on red, blue, green or yellow. Find x.", line: "Red 0.2   Blue 0.35   Green x   Yellow 2x", a: "x = 0.15", w: ["0.2 + 0.35 + 3x = 1", "3x = 0.45"] },
      { q: "A bag has 5 red counters and some blue counters. P(red) = ~{1/4}~. How many blue counters are there?", a: "15", w: ["5 is {1/4} of the total, so there are 20 counters", "20 − 5"] },
      { q: "A drawing pin is dropped 60 times and lands point up 39 times. Estimate the probability it lands point up, then how many times it would land point up in 500 drops.", a: "0.65 and 325", w: ["{39/60} = 0.65", "0.65 × 500"] },
      { q: "A bag has x red counters and ~2x + 3~ green counters. P(red) = ~{3/10}~. How many counters of each colour are there?", a: "9 red, 21 green", w: ["{x/3x + 3} = {3/10}", "10x = 9x + 9, so x = 9", "2 × 9 + 3 = 21"] },
      { q: SM + "A biased coin has P(head) = 0.6. It is thrown 50 times. How many tails do you expect?", lines: ["0.6 × 50 = 30"], a: "20", w: ["0.6 is the probability of a head, not a tail", "P(tail) = 0.4, and 0.4 × 50 = 20"] }
    ] },
    { name: "Section B – Probability from Venn diagrams", qs: [
      { q: "50 people were asked if they like apples and bananas.", svg: venn, parts: ["Find P(a person likes bananas).", "Find P(a person likes apples, given that they like bananas).", "Find P(a person likes bananas, given that they don't like apples)."], a: "(a) {13/25} (b) {9/26} (c) {17/27}", w: ["(a) 9 + 17 = 26 out of 50", "(b) 9 of the 26 who like bananas", "(c) 17 + 10 = 27 don't like apples; 17 of them like bananas"] },
      { q: "In a class of 30, 18 study French, 12 study Spanish and 5 study both. Draw a Venn diagram. Find the probability that a student chosen at random studies neither.", a: "{1/6}", w: ["French only 13, both 5, Spanish only 7", "13 + 5 + 7 = 25, so 5 study neither", "{5/30}"] },
      { q: "ξ = {1, 2, 3, …, 12}. A = multiples of 3. B = even numbers. Draw a Venn diagram. A number is chosen at random from ξ. Find", parts: ["P(A and B)", "P(A or B)", "P(B, given that it is in A)"], a: "(a) {1/6} (b) {2/3} (c) {1/2}", w: ["A only: 3, 9. Both: 6, 12. B only: 2, 4, 8, 10. Neither: 1, 5, 7, 11", "(a) {2/12}", "(b) 2 + 2 + 4 = 8, so {8/12}", "(c) A has 4 numbers, 2 of them even"] },
      { q: "60 students were asked. 32 play hockey, 25 play netball, x play both and 2x play neither. Find x, then the probability that a student plays exactly one of the sports.", a: "x = 3, {17/20}", w: ["Hockey only 32 − x, netball only 25 − x", "(32 − x) + x + (25 − x) + 2x = 60, so 57 + x = 60", "Exactly one: 29 + 22 = 51, {51/60}"] },
      { q: SM + "Use the apples and bananas Venn diagram. Find P(a person likes apples).", lines: ["P(apples) = {14/50}"], a: "{23/50}", w: ["14 is apples only. The 9 in the middle also like apples", "14 + 9 = 23"] }
    ] },
    { name: "Section C – Sample space diagrams for combined events", qs: [
      { q: "Two fair dice are rolled and the scores added. Draw a sample space diagram. Find P(total of 8) and P(total of 10 or more).", a: "{5/36} and {1/6}", w: ["36 outcomes. Total 8: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2)", "10 or more: 3 + 2 + 1 = 6 outcomes, {6/36}"] },
      { q: "A coin is thrown and a fair dice is rolled. Find P(a head and an even number).", a: "{1/4}", w: ["12 outcomes: H1 … H6, T1 … T6", "H2, H4, H6: {3/12}"] },
      { q: "A spinner numbered 1 to 4 is spun and a fair dice is rolled. The scores are multiplied. Find P(the product is a multiple of 6).", a: "{1/3}", w: ["24 outcomes", "Spinner 1: 6. Spinner 2: 3, 6. Spinner 3: 2, 4, 6. Spinner 4: 3, 6", "1 + 2 + 3 + 2 = 8, {8/24}"] },
      { q: "Two fair dice are rolled and the difference between the scores is found. Find P(difference of 0) and P(difference of 2).", a: "{1/6} and {2/9}", w: ["Difference 0: 6 doubles, {6/36}", "Difference 2: (1, 3), (2, 4), (3, 5), (4, 6) and the reverse: {8/36}"] },
      { q: "Two fair dice are rolled 180 times. How many times would you expect a double?", a: "30", w: ["P(double) = {6/36} = {1/6}", "{1/6} × 180"] },
      { q: "Two fair dice are rolled. Given that the total is 8, find the probability that one of the dice shows a 6.", a: "{2/5}", w: ["Only look at the 5 outcomes with total 8", "(2, 6) and (6, 2): {2/5}"] },
      { q: SM + "Two fair dice are rolled and the scores added. Find P(total of 7).", lines: ["The totals are 2 to 12, which is 11 totals", "P(7) = {1/11}"], a: "{1/6}", w: ["The 11 totals are not equally likely", "6 of the 36 outcomes make 7: {6/36}"] }
    ] },
    { name: "Section D – Combined events: the AND and OR rules", qs: [
      { q: "A and B are mutually exclusive. P(A) = 0.3 and P(B) = 0.45. Find P(A or B).", a: "0.75", w: ["They can't both happen, so add"] },
      { q: "A fair dice is rolled twice. Find the probability of getting two sixes.", a: "{1/36}", w: ["{1/6} × {1/6}"] },
      { q: "The probability that Zain is late on any day is 0.1. Find the probability that over two days he is", parts: ["late on neither day", "late on exactly one day"], a: "(a) 0.81 (b) 0.18", w: ["(a) 0.9 × 0.9", "(b) late then on time, or on time then late: 0.1 × 0.9 + 0.9 × 0.1"] },
      { q: "Three fair coins are thrown. Find P(at least one head).", a: "{7/8}", w: ["P(no heads) = {1/2} × {1/2} × {1/2} = {1/8}", "1 − {1/8}"] },
      { q: "A spinner lands on red with probability 0.4. It is spun three times. Find P(exactly two reds).", a: "0.288", w: ["RRN, RNR, NRR each have probability 0.4 × 0.4 × 0.6 = 0.096", "3 × 0.096"] },
      { q: "A and B are independent. P(A) = 0.4 and P(B) = 0.5. Find P(A and B) and P(A or B or both).", a: "0.2 and 0.7", w: ["P(A and B) = 0.4 × 0.5 = 0.2", "P(A or B) = 0.4 + 0.5 − 0.2 (don't count 'both' twice)"] },
      { q: "A biased coin is thrown twice. The probability of two heads is 0.49. Find the probability of a head, then the probability of two tails.", a: "P(head) = 0.7, P(two tails) = 0.09", w: ["p × p = 0.49, so p = 0.7", "P(tail) = 0.3, and 0.3 × 0.3 = 0.09"] },
      { q: SM + "Two fair dice are rolled. Find P(at least one six).", lines: ["{1/6} + {1/6} = {2/6} = {1/3}"], a: "{11/36}", w: ["The events can both happen, so adding counts double sixes twice", "1 − P(no sixes) = 1 − {5/6} × {5/6} = 1 − {25/36}"] }
    ] },
    { name: "Section E – Tree diagrams with and without replacement", qs: [
      { q: "A biased coin has P(head) = 0.6. It is thrown twice. Draw a tree diagram and find P(one head and one tail).", a: "0.48", w: ["HT: 0.6 × 0.4 = 0.24", "TH: 0.4 × 0.6 = 0.24", "0.24 + 0.24"] },
      { q: "A bag has 5 red and 3 blue counters. A counter is taken, put back, then another is taken. Find P(both the same colour).", a: "{17/32}", w: ["RR: {5/8} × {5/8} = {25/64}", "BB: {3/8} × {3/8} = {9/64}", "{34/64}"] },
      { q: "A bag has 4 green and 6 yellow counters. Ali takes a counter, does not put it back, then takes another.", svg: treeQ, parts: ["Complete the tree diagram.", "Find the probability that both counters are the same colour.", "Find the probability that at least one counter is green."], a: "(b) {7/15} (c) {2/3}", asvg: treeA, w: ["(b) GG: {4/10} × {3/9} = {12/90}. YY: {6/10} × {5/9} = {30/90}", "{12/90} + {30/90} = {42/90}", "(c) 1 − P(YY) = 1 − {30/90} = {60/90}"] },
      { q: "The probability of rain is 0.3. If it rains, the probability that Lina is late is 0.4. If it doesn't rain, the probability is 0.1. Draw a tree diagram and find P(Lina is late).", a: "0.19", w: ["Rain and late: 0.3 × 0.4 = 0.12", "No rain and late: 0.7 × 0.1 = 0.07", "0.12 + 0.07"] },
      { q: "A box has 3 blue, 4 red and 5 green pens. Two pens are taken without replacement. Find the probability that they are different colours.", a: "{47/66}", w: ["Same colour: {3 × 2 + 4 × 3 + 5 × 4/12 × 11} = {38/132}", "Different: 1 − {38/132} = {94/132}"] },
      { q: SM + "A bag has 5 red and 3 blue counters. Two are taken without replacement. Find P(both blue).", lines: ["{3/8} × {3/8} = {9/64}"], a: "{3/28}", w: ["Without replacement there are 2 blue out of 7 left for the second counter", "{3/8} × {2/7} = {6/56}"] }
    ] },
    { name: "Section F – Advanced tree diagrams and conditional probability", qs: [
      { q: "A bag has n counters. 3 of them are red. Two counters are taken without replacement. The probability that both are red is ~{1/15}~. Show that ~n² − n − 90 = 0~ and find n.", a: "n = 10", w: ["{3/n} × {2/n − 1} = {1/15}", "90 = n(n − 1), so n² − n − 90 = 0", "(n − 10)(n + 9) = 0, and n can't be negative"] },
      { q: "A bag has 5 blue counters and x red counters. Two are taken without replacement. P(both blue) = ~{2/9}~. Find x, then the probability that the counters are different colours.", a: "x = 5, {5/9}", w: ["{5/x + 5} × {4/x + 4} = {2/9}", "180 = 2(x + 5)(x + 4), so x² + 9x − 70 = 0", "(x + 14)(x − 5) = 0, so x = 5", "Different: 2 × {5/10} × {5/9} = {50/90}"] },
      { q: "The probability that Ben's bus is late on Monday is p. P(late on Tuesday) = 0.26. Find p.", svg: busTree, a: "p = 0.3", w: ["Late on Tuesday: p × 0.4 + (1 − p) × 0.2 = 0.26", "0.4p + 0.2 − 0.2p = 0.26", "0.2p = 0.06"] },
      { q: "Use Lina's tree from Section E. Given that Lina is late, find the probability that it rained.", a: "{12/19}", w: ["P(late) = 0.19, P(rain and late) = 0.12", "{0.12/0.19}"] },
      { q: "Ahmed takes 3 counters without replacement from a bag of 5 red and 4 blue. Find the probability that he gets at least one of each colour.", a: "{5/6}", w: ["P(RRR) = {5/9} × {4/8} × {3/7} = {60/504}", "P(BBB) = {4/9} × {3/8} × {2/7} = {24/504}", "1 − {84/504} = {420/504}"] },
      { q: SM + "A bag has 4 green and 6 yellow counters. Two are taken without replacement. Given that both counters are the same colour, find the probability that they are both green.", lines: ["P(GG) = {4/10} × {3/9} = {12/90} = {2/15}"], a: "{2/7}", w: ["That is P(GG) out of everything. 'Given' means only look at the same-colour outcomes", "P(same) = {12/90} + {30/90} = {42/90}", "{12/90} ÷ {42/90} = {12/42}"] }
    ] }
  ],
  ext: { qs: [
    { q: "A bag has n counters. 3 are blue and the rest are red. Two counters are taken without replacement. The probability that they are the same colour is ~{1/2}~. Find the two possible values of n.", a: "n = 4 or n = 9", w: ["{3 × 2 + (n − 3)(n − 4)/n(n − 1)} = {1/2}", "2(n² − 7n + 18) = n² − n", "n² − 13n + 36 = 0, (n − 4)(n − 9) = 0"] },
    { q: "P(A) = 0.5, P(B) = 0.4 and P(A or B) = 0.7. Show that A and B are independent.", a: "Shown", w: ["P(A and B) = 0.5 + 0.4 − 0.7 = 0.2", "P(A) × P(B) = 0.5 × 0.4 = 0.2, the same, so they are independent"] },
    { q: "Two fair dice are rolled. Given that they show different numbers, find the probability that the total is 7.", a: "{1/5}", w: ["30 of the 36 outcomes have different numbers", "All 6 ways of making 7 have different numbers: {6/30}"] },
    { q: "Two players take turns to roll a fair dice. The first to roll a 6 wins. Find the probability that the player who goes first wins.", a: "{6/11}", w: ["First player wins on turn 1, 3, 5, …: {1/6} + ({5/6})² × {1/6} + ({5/6})⁴ × {1/6} + …", "Each round where nobody wins has probability {25/36}, so P = {1/6} ÷ (1 − {25/36})", "{1/6} × {36/11}"] }
  ] }
};

// ---------- Pythagoras ----------
// Right-angled triangle: angle `a` (degrees) at the left corner, hypotenuse L. lab = [bottom, right side, hypotenuse, angle].
const rt = (a, L, lab, label, scale) => {
  const w = L * Math.cos(rad(a)), h = L * Math.sin(rad(a));
  return shape([[0, 0], [w, 0], [w, h]], { sides: [lab[0], lab[1], lab[2]], right: [1], angles: lab[3] ? { 0: lab[3] } : {}, scale: scale || 240 / L, maxw: 300 }, label);
};
const P1 = rt(deg(12, 9), 15, ["9 cm", "12 cm", "x", ""], "Right-angled triangle with shorter sides 9 cm and 12 cm and hypotenuse x.", 11);
const P2 = rt(deg(8, 15), 17, ["x", "8 cm", "17 cm", ""], "Right-angled triangle with hypotenuse 17 cm, one side 8 cm and the other side x.", 10);
const isoH = fig([[[[0, 0], [12, 0], [6, 8]], { sides: ["12 cm", "10 cm", "10 cm"] }], [[[6, 8], [6, 0]], { dash: "6 4" }]], { scale: 18, extra: (X, Y) => window.D.rightAngle(X(6), Y(0), [1, 0], [0, -1], 11) + t(X(6) + 12, Y(4), "h", { size: 15, a: "start" }) }, "Isosceles triangle with sides 10 cm, 10 cm and base 12 cm. The height h is drawn from the top to the middle of the base.");
const quadP = (() => {
  const A = [0, 5], B = [0, 0], C = [12, 0], D = [12 + 40 / 13, 96 / 13];
  return fig([[[A, B, C], { right: [1], sides: ["5 cm", "12 cm", ""], verts: ["A", "B", "C"] }], [[A, C, D], { right: [1], sides: ["", "8 cm", "x"] }]], { scale: 17, extra: (X, Y) => t(X(D[0]) + 10, Y(D[1]), "D", { size: 15, b: true, a: "start" }) }, "Two right-angled triangles joined along AC. Triangle ABC has a right angle at B, AB = 5 cm and BC = 12 cm. Triangle ACD has a right angle at C and CD = 8 cm. x is AD.");
})();
// Oblique cuboid. l, w, h in units; labels; diag: draw the space diagonal AG and base diagonal AC.
function cuboid(l, w, h, labs, label, o = {}) {
  const k = o.k || 22, dx = w * k * 0.6, dy = w * k * 0.45, x0 = 50, y0 = 20 + dy + h * k;
  const A = [x0, y0], B = [x0 + l * k, y0], C = [B[0] + dx, y0 - dy], D = [x0 + dx, y0 - dy];
  const up = p => [p[0], p[1] - h * k];
  const [E, F, G, H] = [A, B, C, D].map(up);
  let s = ln(...A, ...B) + ln(...B, ...C) + ln(...D, ...A, { dash: "5 4", w: 1.4 }) + ln(...C, ...D, { dash: "5 4", w: 1.4 }) + ln(...D, ...H, { dash: "5 4", w: 1.4 });
  s += ln(...A, ...E) + ln(...B, ...F) + ln(...C, ...G) + ln(...E, ...F) + ln(...F, ...G) + ln(...G, ...H) + ln(...H, ...E);
  if (o.diag) s += ln(...A, ...G, { c: INK, w: 2.8 }) + ln(...A, ...C, { c: INK, w: 1.8, dash: "6 4" });
  s += t((A[0] + B[0]) / 2, y0 + 16, labs[0], { size: 14 }) + t((B[0] + C[0]) / 2 + 14, (B[1] + C[1]) / 2 + 6, labs[1], { size: 14, a: "start" }) + t(A[0] - 8, (A[1] + E[1]) / 2, labs[2], { size: 14, a: "end" });
  if (o.verts) [["A", A, -4, 16], ["C", C, 10, 0], ["G", G, 10, -6]].forEach(([n, p, ddx, ddy]) => { s += t(p[0] + ddx, p[1] + ddy, n, { size: 14, b: true, a: "start" }); });
  return big(svg(C[0] + 70, y0 + 30, s, label, 380));
}
const cubP = cuboid(8, 5, 4, ["8 cm", "5 cm", "4 cm"], "A cuboid 8 cm long, 5 cm wide and 4 cm high. The diagonal AG goes from a bottom corner to the opposite top corner; AC is the base diagonal.", { diag: true, verts: true, k: 20 });
ST["pythagoras"] = {
  title: title("Pythagoras' Theorem"), intro: introDp,
  toolkit: ["a² + b² = c², where c is the hypotenuse (the longest side, opposite the right angle).", "Longest side: square, add, square root.   Shorter side: square, subtract, square root."],
  sections: [
    { name: "Section A – Finding the hypotenuse", qs: [
      { q: "Find x.", svg: P1, a: "15 cm", w: ["9² + 12² = 81 + 144 = 225", "√225"] },
      { q: "The two shorter sides of a right-angled triangle are 5 cm and 7 cm. Find the hypotenuse.", a: "8.6 cm", w: ["5² + 7² = 25 + 49 = 74", "√74 = 8.60…"] },
      { q: "A rectangle is 12 cm by 7 cm. Find the length of its diagonal.", a: "13.9 cm", w: ["12² + 7² = 144 + 49 = 193", "√193 = 13.89…"] },
      { q: "Find the distance between the points (−2, 3) and (6, −3).", a: "10 units", w: ["Across 8, down 6", "8² + 6² = 100"] },
      { q: "A ship sails 12 km north, then 9 km east. How far is it from where it started?", a: "15 km", w: ["12² + 9² = 144 + 81 = 225", "√225"] },
      { q: "The shorter sides of a right-angled triangle are 4 cm and 6 cm. Find the hypotenuse, giving your answer as a surd in its simplest form.", a: "2√13 cm", w: ["4² + 6² = 16 + 36 = 52", "√52 = √4 × √13"] },
      { q: "Show that a triangle with sides 20 cm, 21 cm and 29 cm is right-angled.", a: "Shown", w: ["20² + 21² = 400 + 441 = 841", "29² = 841, so Pythagoras works and it is right-angled"] },
      { q: SM + "The shorter sides of a right-angled triangle are 6 cm and 8 cm. Find the hypotenuse.", lines: ["x² = 6² + 8² = 12 + 16 = 28", "x = 5.29 cm"], a: "10 cm", w: ["6² means 6 × 6 = 36, not 6 × 2", "36 + 64 = 100, √100 = 10"] }
    ] },
    { name: "Section B – Finding a shorter side", qs: [
      { q: "Find x.", svg: P2, a: "15 cm", w: ["17² − 8² = 289 − 64 = 225", "√225"] },
      { q: "A right-angled triangle has a hypotenuse of 13 cm and one side of 5 cm. Find the other side.", a: "12 cm", w: ["13² − 5² = 169 − 25 = 144"] },
      { q: "A right-angled triangle has a hypotenuse of 10 cm and one side of 7 cm. Find the other side.", a: "7.1 cm", w: ["10² − 7² = 100 − 49 = 51", "√51 = 7.14…"] },
      { q: "A 5 m ladder leans against a wall. Its foot is 1.4 m from the wall. How high up the wall does it reach?", a: "4.8 m", w: ["The ladder is the hypotenuse", "5² − 1.4² = 25 − 1.96 = 23.04", "√23.04"] },
      { q: "Find the height h.", svg: isoH, a: "8 cm", w: ["The height cuts the base in half: 6 cm", "10² − 6² = 100 − 36 = 64"] },
      { q: "Find the area of an equilateral triangle with sides of 6 cm.", a: "15.6 cm²", w: ["Height: 6² − 3² = 27, h = √27 = 5.196…", "Area = {1/2} × 6 × 5.196… = 15.58…"] },
      { q: "A rectangle has a diagonal of 25 cm and a width of 7 cm. Find its perimeter.", a: "62 cm", w: ["Length: 25² − 7² = 625 − 49 = 576, √576 = 24", "2 × (24 + 7)"] },
      { q: SM + "A right-angled triangle has a hypotenuse of 10 cm and one side of 6 cm. Find the other side.", lines: ["x² = 10² + 6² = 136", "x = 11.7 cm"], a: "8 cm", w: ["The hypotenuse is the longest side, so subtract", "10² − 6² = 64"] }
    ] },
    { name: "Section C – Applications and problem solving", qs: [
      { q: "A TV screen is sold as 50 inches: that is the length of its diagonal. The screen is 43.6 inches wide. Find its height.", a: "24.5 inches", w: ["50² − 43.6² = 2500 − 1900.96 = 599.04", "√599.04 = 24.47…"] },
      { q: "A rectangular field is 80 m by 60 m. How much shorter is it to walk straight across the diagonal than along two sides?", a: "40 m", w: ["Diagonal: √(80² + 60²) = √10000 = 100 m", "Two sides: 80 + 60 = 140 m", "140 − 100"] },
      { q: "A cone has base radius 5 cm and vertical height 12 cm. Find its slant height.", a: "13 cm", w: ["The radius, height and slant height make a right-angled triangle", "5² + 12² = 169"] },
      { q: "A circle has radius 10 cm. A chord of length 16 cm is drawn. How far is the chord from the centre?", a: "6 cm", w: ["The line from the centre to the middle of the chord is at right angles to it", "Half the chord is 8 cm, and the radius is the hypotenuse", "10² − 8² = 36"] },
      { q: "A 6.5 m ladder leans against a wall with its foot 2.5 m from the wall. The foot slips so it is now 3.3 m from the wall. How far does the top slide down?", a: "0.4 m", w: ["Before: √(6.5² − 2.5²) = √36 = 6 m", "After: √(6.5² − 3.3²) = √31.36 = 5.6 m", "6 − 5.6"] },
      { q: "A circle has centre (0, 0) and passes through (5, 12). Does it pass through (−9, 10)? Show how you decide.", a: "No", w: ["Radius: √(5² + 12²) = √169 = 13", "Distance to (−9, 10): √(81 + 100) = √181 = 13.45…, which is not 13"] },
      { q: "Find x.", svg: quadP, a: "15.3 cm", w: ["Triangle ABC: AC² = 5² + 12² = 169, so AC = 13 cm", "Triangle ACD: x² = 13² + 8² = 169 + 64 = 233", "√233 = 15.26…"] },
      { q: SM + "A 4 m ladder leans against a wall. Its foot is 1 m from the wall. How high does it reach?", lines: ["h² = 4² + 1² = 17", "h = 4.12 m"], a: "3.87 m", w: ["The ladder is the hypotenuse, so subtract. It can't reach higher than its own length", "h² = 16 − 1 = 15, √15 = 3.87…"] }
    ] },
    { name: "Section D – Pythagoras' theorem in three dimensions", qs: [
      { q: "Find the length of the diagonal AG.", svg: cubP, a: "10.2 cm", w: ["Base diagonal: AC² = 8² + 5² = 89", "AG² = AC² + 4² = 89 + 16 = 105", "√105 = 10.24…"] },
      { q: "Find the length of the longest pencil that fits in a box 20 cm by 12 cm by 9 cm.", a: "25 cm", w: ["d² = 20² + 12² + 9² = 400 + 144 + 81 = 625"] },
      { q: "Find the length of the diagonal of a cube with sides of 10 cm.", a: "17.3 cm", w: ["d² = 10² + 10² + 10² = 300", "√300 = 17.32…"] },
      { q: "A cylinder has radius 4 cm and height 15 cm. Find the length of the longest rod that fits inside it.", a: "17 cm", w: ["The rod goes across the diameter (8 cm) and up", "8² + 15² = 289"] },
      { q: "A square-based pyramid has base sides of 6 cm. Each sloping edge is 8 cm. Find its vertical height.", a: "6.8 cm", w: ["Half the base diagonal: {1/2}√(6² + 6²) = √18", "h² = 8² − 18 = 46", "√46 = 6.78…"] },
      { q: "A cuboid is 12 cm long and 4 cm wide. Its diagonal is 13 cm. Find its height.", a: "3 cm", w: ["13² = 12² + 4² + h²", "169 = 160 + h², so h² = 9"] },
      { q: SM + "Find the diagonal of a cuboid 3 cm by 4 cm by 12 cm.", lines: ["3² + 4² + 12² = 9 + 16 + 24 = 49", "d = 7 cm"], a: "13 cm", w: ["12² = 144, not 24", "9 + 16 + 144 = 169, √169 = 13"] }
    ] }
  ],
  ext: { qs: [
    { q: "The sides of a right-angled triangle are three consecutive whole numbers. Find them.", a: "3, 4 and 5", w: ["x² + (x + 1)² = (x + 2)²", "2x² + 2x + 1 = x² + 4x + 4", "x² − 2x − 3 = 0, (x − 3)(x + 1) = 0, so x = 3"] },
    { q: "A regular hexagon has sides of 8 cm. Find its area.", a: "166.3 cm²", w: ["It is made of 6 equilateral triangles with sides 8 cm", "Height of each: √(8² − 4²) = √48 = 6.928…", "Area = 6 × {1/2} × 8 × 6.928… = 166.27…"] },
    { q: "A room is 5 m long, 4 m wide and 3 m high. A spider crawls across the walls from a bottom corner to the opposite top corner. Find the shortest route.", a: "8.6 m", w: ["Unfold the walls into a flat net", "Routes: √((4 + 3)² + 5²) = √74, √((5 + 3)² + 4²) = √80, √((5 + 4)² + 3²) = √90", "Shortest: √74 = 8.60…"] },
    { q: "Find the exact distance between (2, −1) and (−4, 3). Give your answer in the form a√b.", a: "2√13", w: ["Across 6, up 4", "√(36 + 16) = √52 = 2√13"] }
  ] }
};

// ---------- Right-angled trigonometry ----------
const T1 = rt(42, 15, ["", "x", "15 cm", "42°"], "Right-angled triangle with hypotenuse 15 cm, an angle of 42°, and x opposite the angle.");
const T2 = rt(33, 9 / Math.cos(rad(33)), ["9 cm", "x", "", "33°"], "Right-angled triangle with an angle of 33°, the adjacent side 9 cm and x opposite.");
const T3 = rt(64, 20, ["x", "", "20 cm", "64°"], "Right-angled triangle with hypotenuse 20 cm, an angle of 64°, and x the side next to the angle.");
const T4 = rt(25, 7 / Math.sin(rad(25)), ["", "7 cm", "x", "25°"], "Right-angled triangle with an angle of 25°, the opposite side 7 cm and hypotenuse x.");
const T5 = rt(58, 11 / Math.cos(rad(58)), ["11 cm", "", "x", "58°"], "Right-angled triangle with an angle of 58°, the adjacent side 11 cm and hypotenuse x.");
const T6 = rt(49, 13 / Math.sin(rad(49)), ["x", "13 cm", "", "49°"], "Right-angled triangle with an angle of 49°, the opposite side 13 cm and x the side next to the angle.");
const B1 = rt(deg(7, Math.sqrt(95)), 12, ["", "7 cm", "12 cm", "x"], "Right-angled triangle with hypotenuse 12 cm; the side opposite angle x is 7 cm.");
const B2 = rt(deg(9, 5), Math.hypot(9, 5), ["5 cm", "9 cm", "", "x"], "Right-angled triangle; the side next to angle x is 5 cm and the side opposite is 9 cm.");
const B3 = rt(deg(Math.sqrt(69), 10), 13, ["10 cm", "", "13 cm", "x"], "Right-angled triangle with hypotenuse 13 cm; the side next to angle x is 10 cm.");
const B4 = rt(30, 9, ["", "4.5 cm", "9 cm", "x"], "Right-angled triangle with hypotenuse 9 cm; the side opposite angle x is 4.5 cm.");
const ladder = rt(72, 6, ["", "h", "6 m", "72°"], "A 6 m ladder leaning against a wall at 72° to the ground. h is the height it reaches.", 22);
const isoT = fig([[[[0, 0], [12, 0], [6, 8]], { sides: ["12 cm", "10 cm", "10 cm"], angles: { 0: "x" } }], [[[6, 8], [6, 0]], { dash: "6 4" }]], { scale: 18, extra: (X, Y) => window.D.rightAngle(X(6), Y(0), [1, 0], [0, -1], 11) }, "Isosceles triangle with sides 10 cm, 10 cm and base 12 cm. x is a base angle. The height is drawn dashed.");
const twoStep = (() => {
  const B = [0, 0], A = [0, 7], D = [7 / Math.tan(rad(50)), 0], C = [7 / Math.tan(rad(30)), 0];
  return fig([[[A, B, C], { right: [1], sides: ["7 cm", "", ""], angles: { 2: "30°" }, verts: ["A", "B", "C"] }], [[A, B, D], { angles: { 2: "50°" } }]], { scale: 22, extra: (X, Y) => t(X(D[0]), Y(0) + 17, "D", { size: 15, b: true }) }, "Triangle ABC with a right angle at B and AB = 7 cm. D is on BC. Angle ADB = 50° and angle ACB = 30°.");
})();
const cliff = (() => {
  const k = 2, H = 50, b1 = H / Math.tan(rad(35)), b2 = H / Math.tan(rad(20)), X = x => 30 + x * k, Y = y => 20 + (H - y) * k;
  let s = ln(X(0), Y(0), X(b2 + 12), Y(0)) + ln(X(0), Y(0), X(0), Y(H), { w: 3 }) + ln(X(0), Y(H), X(b2 + 6), Y(H), { dash: "6 4", w: 1.5 });
  s += ln(X(0), Y(H), X(b1), Y(0)) + ln(X(0), Y(H), X(b2), Y(0)) + dot(X(b1), Y(0)) + dot(X(b2), Y(0));
  const lab = (r, a, s2) => t(X(0) + r * Math.cos(rad(a)), Y(H) + r * Math.sin(rad(a)), s2, { size: 13 });
  s += arc(X(0), Y(H), 46, -35, 0, { w: 1.5 }) + arc(X(0), Y(H), 150, -20, 0, { w: 1.5 });
  s += lab(64, 24, "35°") + lab(170, 8, "20°") + t(X(0) - 8, Y(H / 2), "50 m", { size: 15, a: "end" });
  s += t(X(b1), Y(0) + 16, "A", { size: 15, b: true }) + t(X(b2), Y(0) + 16, "B", { size: 15, b: true });
  return big(svg(X(b2 + 16), Y(0) + 28, s, "A 50 m cliff. From the top, the angles of depression of boats A and B are 35° and 20°.", 380));
})();
const cubT = cuboid(10, 6, 5, ["10 cm", "6 cm", "5 cm"], "A cuboid 10 cm long, 6 cm wide and 5 cm high, with the diagonal AG and the base diagonal AC drawn. The angle between AG and the base is at A.", { diag: true, verts: true, k: 18 });
ST["trigonometry"] = {
  title: title("Right-angled Trigonometry"), intro: introDp,
  toolkit: ["sin x = {opposite/hypotenuse}   cos x = {adjacent/hypotenuse}   tan x = {opposite/adjacent}", "Label the sides from the angle first. To find an angle, use sin⁻¹, cos⁻¹ or tan⁻¹."],
  sections: [
    { name: "Section A – Calculating an unknown side", note: "Find x.", cols: 2, qs: [
      { q: "", svg: T1, a: "10.0 cm", w: ["sin 42° = {x/15}", "x = 15 × sin 42° = 10.03…"] },
      { q: "", svg: T2, a: "5.8 cm", w: ["tan 33° = {x/9}", "x = 9 × tan 33° = 5.84…"] },
      { q: "", svg: T3, a: "8.8 cm", w: ["cos 64° = {x/20}", "x = 20 × cos 64° = 8.76…"] },
      { q: "", svg: T4, a: "16.6 cm", w: ["sin 25° = {7/x}", "x = 7 ÷ sin 25° = 16.56…"] },
      { q: "", svg: T5, a: "20.8 cm", w: ["cos 58° = {11/x}", "x = 11 ÷ cos 58° = 20.75…"] },
      { q: "", svg: T6, a: "11.3 cm", w: ["tan 49° = {13/x}", "x = 13 ÷ tan 49° = 11.30…"] },
      { q: "A 6 m ladder leans against a wall. It makes an angle of 72° with the ground. How high up the wall does it reach?", svg: ladder, a: "5.7 m", w: ["sin 72° = {h/6}", "h = 6 × sin 72° = 5.70…"] },
      { q: SM + "The hypotenuse is 10 cm. Find the side x opposite an angle of 30°.", lines: ["sin 30° = {x/10}", "x = 10 ÷ sin 30° = 20 cm"], a: "5 cm", w: ["x is on top of the fraction, so multiply, don't divide", "x = 10 × sin 30°. The opposite can't be longer than the hypotenuse"] }
    ] },
    { name: "Section B – Calculating an unknown angle", note: "Find x.", cols: 2, qs: [
      { q: "", svg: B1, a: "35.7°", w: ["sin x = {7/12}", "x = sin⁻¹({7/12}) = 35.68…"] },
      { q: "", svg: B2, a: "61.0°", w: ["tan x = {9/5}", "x = tan⁻¹(1.8) = 60.94…"] },
      { q: "", svg: B3, a: "39.7°", w: ["cos x = {10/13}", "x = cos⁻¹({10/13}) = 39.71…"] },
      { q: "", svg: B4, a: "30°", w: ["sin x = {4.5/9} = 0.5", "x = sin⁻¹(0.5)"] },
      { q: "A ramp rises 1.2 m over a horizontal distance of 8 m. Find the angle it makes with the ground.", a: "8.5°", w: ["tan x = {1.2/8} = 0.15", "x = tan⁻¹(0.15) = 8.53…"] },
      { q: "", svg: isoT, a: "53.1°", w: ["The height cuts the base in half: 6 cm", "cos x = {6/10}, x = 53.13…"] },
      { q: "A right-angled triangle has sides 20 cm, 21 cm and 29 cm. Find its smallest angle.", a: "43.6°", w: ["The smallest angle is opposite the shortest side, 20 cm", "tan x = {20/21}, x = 43.60…"] },
      { q: SM + "The side opposite angle x is 4 cm and the side next to it is 9 cm. Find x.", lines: ["tan x = {9/4}", "x = 66.0°"], a: "24.0°", w: ["tan = opposite ÷ adjacent, so the fraction is upside down", "tan x = {4/9}, x = 23.96…"] }
    ] },
    { name: "Section C – Angles of elevation and depression and applied problems", qs: [
      { q: "From a point 55 m from the foot of a tower, the angle of elevation of the top is 31°. Find the height of the tower.", a: "33.0 m", w: ["tan 31° = {h/55}", "h = 55 × tan 31° = 33.04…"] },
      { q: "From the top of an 80 m lighthouse, the angle of depression of a boat is 12°. How far is the boat from the foot of the lighthouse?", a: "376.4 m", w: ["The angle of elevation from the boat is also 12°", "tan 12° = {80/d}", "d = 80 ÷ tan 12° = 376.37…"] },
      { q: "A kite string is 45 m long and makes an angle of 62° with the ground. How high is the kite?", a: "39.7 m", w: ["sin 62° = {h/45}", "h = 45 × sin 62° = 39.73…"] },
      { q: "A plane takes off and climbs at an angle of 14°. After flying 2.5 km along its path, what is its height in metres?", a: "605 m", w: ["sin 14° = {h/2500}", "h = 2500 × sin 14° = 604.8…"] },
      { q: "A ship sails 12 km north, then 9 km east. Find its bearing from its starting point.", a: "037°", w: ["tan θ = {9/12}, θ = 36.86…", "Bearings are measured clockwise from north and use three figures"] },
      { q: "Find the length of DC.", svg: twoStep, a: "6.3 cm", w: ["BD = 7 ÷ tan 50° = 5.873…", "BC = 7 ÷ tan 30° = 12.124…", "DC = 12.124… − 5.873… = 6.25…"] },
      { q: "From the top of a 50 m cliff, the angles of depression of two boats, A and B, are 35° and 20°. Find the distance between the boats.", svg: cliff, a: "66.0 m", w: ["To A: 50 ÷ tan 35° = 71.40…", "To B: 50 ÷ tan 20° = 137.37…", "137.37… − 71.40… = 65.96…"] },
      { q: "From a window 12 m above the ground, the angle of elevation of the top of a building across the road is 30°. The angle of depression of its foot is 22°. Find the height of the building.", a: "29.1 m", w: ["Distance across: d = 12 ÷ tan 22° = 29.70…", "Above the window: 29.70… × tan 30° = 17.14…", "Height = 12 + 17.14… = 29.14…"] },
      { q: SM + "From the top of a 50 m cliff, the angle of depression of a boat is 25°. How far is the boat from the foot of the cliff?", lines: ["tan 25° = {d/50}", "d = 50 × tan 25° = 23.3 m"], a: "107.2 m", w: ["The angle of depression is measured down from the horizontal, so the 25° is at the boat, not at the top of the cliff", "tan 25° = {50/d}, d = 50 ÷ tan 25° = 107.2…"] }
    ] },
    { name: "Section D – Trigonometry in three dimensions", qs: [
      { q: "Find the angle between the diagonal AG and the base of the cuboid.", svg: cubT, a: "23.2°", w: ["Base diagonal: AC = √(10² + 6²) = √136", "tan θ = {5/√136}", "θ = 23.20…"] },
      { q: "A square-based pyramid has base sides of 8 cm and vertical height 6 cm. Find the angle between", parts: ["a sloping edge and the base", "a sloping face and the base"], a: "(a) 46.7° (b) 56.3°", w: ["(a) Half the base diagonal: {1/2}√(8² + 8²) = √32", "tan θ = {6/√32}, θ = 46.68…", "(b) From the centre to the middle of a base edge is 4 cm", "tan θ = {6/4}, θ = 56.30…"] },
      { q: "A cone has base radius 5 cm and slant height 13 cm. Find the angle between the slant height and the base.", a: "67.4°", w: ["cos θ = {5/13}", "θ = 67.38…"] },
      { q: "A is 20 m due south of the foot of a flagpole. The angle of elevation of the top from A is 35°. B is 15 m due west of the foot. Find the angle of elevation of the top from B.", a: "43.0°", w: ["Height = 20 × tan 35° = 14.00…", "tan θ = {14.00…/15}", "θ = 43.03…"] },
      { q: SM + "A cuboid is 6 cm long, 4 cm wide and 3 cm high. Find the angle between the diagonal AG and the base.", lines: ["tan θ = {3/6}", "θ = 26.6°"], a: "22.6°", w: ["The angle is with the base diagonal AC, not with the 6 cm edge", "AC = √(6² + 4²) = √52", "tan θ = {3/√52}, θ = 22.58…"] }
    ] }
  ],
  ext: { qs: [
    { q: "A and B are 100 m apart on level ground, in a straight line with the foot of a tower. The angles of elevation of the top of the tower from A and B are 25° and 40°. Find the height of the tower.", a: "105.0 m", w: ["Let the distance from B to the tower be d: h = d tan 40° and h = (d + 100) tan 25°", "So {h/tan 25°} − {h/tan 40°} = 100", "h = 100 ÷ (2.1445… − 1.1917…) = 104.95…"] },
    { q: "A regular pentagon has sides of 10 cm. Find its area.", a: "172.0 cm²", w: ["Split it into 5 triangles from the centre. Each angle at the centre is 72°", "Split one in half: angle 36° at the centre, half the base 5 cm, so the height = 5 ÷ tan 36° = 6.88…", "Area = 5 × {1/2} × 10 × 6.88… = 172.04…"] },
    { q: "A 7 m ladder reaches 6.5 m up a wall. Find the angle it makes with the ground. The foot is moved out until the angle is 60°. How far down does the top slide?", a: "68.2° and 0.44 m", w: ["sin θ = {6.5/7}, θ = 68.21…", "New height: 7 × sin 60° = 6.062…", "6.5 − 6.062… = 0.437…"] },
    { q: "A vertical mast stands at F. P is 30 m from F and Q is 40 m from F, with angle PFQ = 90°. The angle of elevation of the top of the mast from P is 50°. Find the distance PQ and the angle of elevation of the top from Q.", a: "PQ = 50 m, 41.8°", w: ["PQ² = 30² + 40² = 2500", "Height = 30 × tan 50° = 35.75…", "tan θ = {35.75…/40}, θ = 41.79…"] }
  ] }
};

// ---------- Sine rule ----------
// Triangle [A, B, C] with labels on edges AB, BC, CA and angles at A, B, C. Side a = BC is opposite A.
const tri = (pts, sides, angles, label, scale = 18) => shape(pts, { sides, angles, scale, maxw: 300 }, label);
const sr = (A, B, a) => { const C = 180 - A - B, k = a / Math.sin(rad(A)); return triSSS(a, k * Math.sin(rad(B)), k * Math.sin(rad(C))); };
const SA1 = tri(sr(48, 70, 9), ["", "9 cm", "x"], { 0: "48°", 1: "70°" }, "Triangle with angles 48° and 70°. The side opposite 48° is 9 cm; x is opposite 70°.", 16);
const SA2 = tri(sr(35, 105, 14 * Math.sin(rad(35)) / Math.sin(rad(105))), ["", "x", "14 cm"], { 0: "35°", 1: "105°" }, "Triangle with angles 35° and 105°. The side opposite 105° is 14 cm; x is opposite 35°.", 16);
const SA3 = tri(sr(52, 63, 10 * Math.sin(rad(52)) / Math.sin(rad(63))), ["x", "", "10 cm"], { 0: "52°", 1: "63°" }, "Triangle with angles 52° and 63°. The side opposite 63° is 10 cm; x is opposite the third angle.", 18);
const SA4 = tri(sr(28, 105, 7), ["", "7 cm", "x"], { 0: "28°", 1: "105°" }, "Triangle with angles 28° and 105°. The side opposite 28° is 7 cm; x is opposite 105°.", 20);
const SB1 = tri(sr(82, 46.568, 15), ["", "15 cm", "11 cm"], { 0: "82°", 1: "x" }, "Triangle: 15 cm is opposite the 82° angle and 11 cm is opposite angle x.", 14);
const SB2 = tri(sr(40, 53.464, 8), ["", "8 cm", "10 cm"], { 0: "40°", 1: "x" }, "Triangle: 8 cm is opposite the 40° angle and 10 cm is opposite angle x.", 18);
const SB3 = tri(sr(118, 32.912, 6.5), ["", "6.5 cm", "4 cm"], { 0: "118°", 1: "x" }, "Triangle: 6.5 cm is opposite the 118° angle and 4 cm is opposite angle x.", 30);
ST["sine-rule"] = {
  title: title("The Sine Rule"), intro: introDp,
  toolkit: ["Sides: {a/sin A} = {b/sin B} = {c/sin C}.   Angles: {sin A/a} = {sin B/b} = {sin C/c}", "Side a is opposite angle A. You need a side and its opposite angle as a pair."],
  sections: [
    { name: "Section A – Using the sine rule to find a side", qs: [
      { q: "Find x.", svg: SA1, a: "11.4 cm", w: ["{x/sin 70°} = {9/sin 48°}", "x = 9 × sin 70° ÷ sin 48° = 11.38…"] },
      { q: "Find x.", svg: SA2, a: "8.3 cm", w: ["{x/sin 35°} = {14/sin 105°}", "x = 14 × sin 35° ÷ sin 105° = 8.31…"] },
      { q: "Find x.", svg: SA3, a: "10.2 cm", w: ["The angle opposite x is 180° − 52° − 63° = 65°", "{x/sin 65°} = {10/sin 63°}", "x = 10 × sin 65° ÷ sin 63° = 10.17…"] },
      { q: "Find x.", svg: SA4, a: "14.4 cm", w: ["{x/sin 105°} = {7/sin 28°}", "x = 7 × sin 105° ÷ sin 28° = 14.40…"] },
      { q: "In triangle ABC, angle A = 50°, angle B = 60° and AB = 12 cm. Find BC.", a: "9.8 cm", w: ["Angle C = 70°, and AB is opposite C", "BC is opposite A: {BC/sin 50°} = {12/sin 70°}", "BC = 9.78…"] },
      { q: "Two coastguards, A and B, are 8 km apart on a straight coast. A ship S is out at sea. Angle SAB = 52° and angle SBA = 71°. Find the distance AS.", a: "9.0 km", w: ["Angle ASB = 180° − 52° − 71° = 57°", "AS is opposite angle B: {AS/sin 71°} = {8/sin 57°}", "AS = 9.01…"] },
      { q: SM + "Side a = 10 cm is opposite a 30° angle. Find side b, opposite an 80° angle.", lines: ["{b/sin 30°} = {10/sin 80°}", "b = 5.08 cm"], a: "19.7 cm", w: ["Each side must go with its opposite angle", "{b/sin 80°} = {10/sin 30°}, b = 19.69…"] }
    ] },
    { name: "Section B – Using the sine rule to find an angle", note: "All the angles you find are acute.", qs: [
      { q: "Find x.", svg: SB1, a: "46.6°", w: ["{sin x/11} = {sin 82°/15}", "sin x = 0.7262…, x = 46.56…"] },
      { q: "Find x.", svg: SB2, a: "53.5°", w: ["{sin x/10} = {sin 40°/8}", "sin x = 0.8034…, x = 53.46…"] },
      { q: "Find x.", svg: SB3, a: "32.9°", w: ["{sin x/4} = {sin 118°/6.5}", "sin x = 0.5433…, x = 32.91…"] },
      { q: "In triangle PQR, PQ = 9 cm, QR = 7 cm and angle P = 41°. Angle R is acute. Find angle R, then angle Q.", a: "R = 57.5°, Q = 81.5°", w: ["PQ is opposite R and QR is opposite P", "{sin R/9} = {sin 41°/7}, sin R = 0.8435…, R = 57.51…", "Q = 180° − 41° − 57.51…° = 81.48…"] },
      { q: "In triangle ABC, AB = 11 cm, BC = 8 cm and angle C = 72°. Find angle A, then angle B.", a: "A = 43.8°, B = 64.2°", w: ["AB is opposite C and BC is opposite A", "{sin A/8} = {sin 72°/11}, sin A = 0.6916…, A = 43.76…", "B = 180° − 72° − 43.76…° = 64.23…"] },
      { q: SM + "In a triangle, 12 cm is opposite a 70° angle and 9 cm is opposite angle x. Find x.", lines: ["{sin x/12} = {sin 70°/9}", "sin x = 1.25", "Calculator error, so there is no triangle"], a: "44.8°", w: ["The 12 cm goes with 70°, and 9 cm goes with x", "{sin x/9} = {sin 70°/12}, sin x = 0.7047…, x = 44.81…"] }
    ] }
  ],
  ext: { qs: [
    { q: "In triangle ABC, AB = 10 cm, BC = 7 cm and angle A = 40°. Find the two possible sizes of angle C.", a: "66.7° or 113.3°", w: ["{sin C/10} = {sin 40°/7}, so sin C = 0.9182…", "C = 66.67… or 180° − 66.67…"] },
    { q: "B is 25 km due east of A. A ship S is on a bearing of 060° from A and 300° from B. Find the distance AS.", a: "14.4 km", w: ["Angle SAB = 90° − 60° = 30°", "Angle SBA = 300° − 270° = 30°, so angle ASB = 120°", "{AS/sin 30°} = {25/sin 120°}, AS = 14.43…"] },
    { q: "In triangle ABC, draw the height h from C to AB. Show that ~h = b sin A~ and ~h = a sin B~. Hence prove the sine rule ~{a/sin A} = {b/sin B}~.", a: "Shown", w: ["The height makes two right-angled triangles", "In the left one, CA = b is the hypotenuse: h = b sin A", "In the right one, CB = a is the hypotenuse: h = a sin B", "So b sin A = a sin B. Divide both sides by sin A sin B"] }
  ] }
};

// ---------- Cosine rule ----------
const CA1 = tri(triSAS(6, 35, 10), ["6 cm", "10 cm", "x"], { 1: "35°" }, "Triangle with sides 6 cm and 10 cm and an angle of 35° between them; x is the third side.", 22);
const CA2 = tri(triSAS(9, 125, 12), ["9 cm", "12 cm", "x"], { 1: "125°" }, "Triangle with sides 9 cm and 12 cm and an angle of 125° between them; x is the third side.", 14);
const CA3 = tri(triSAS(4.5, 64, 7), ["4.5 cm", "7 cm", "x"], { 1: "64°" }, "Triangle with sides 4.5 cm and 7 cm and an angle of 64° between them; x is the third side.", 28);
const CB1 = tri(triSSS(11, 9, 6), ["6 cm", "11 cm", "9 cm"], { 0: "x" }, "Triangle with sides 6 cm, 9 cm and 11 cm. x is the angle opposite the 11 cm side.", 22);
const CB2 = tri(triSSS(4, 6, 7), ["7 cm", "4 cm", "6 cm"], { 0: "x" }, "Triangle with sides 4 cm, 6 cm and 7 cm. x is the angle opposite the 4 cm side.", 40);
const balloon = (() => {
  const k = 1.15, h = 169.77, Px = 100 + h / Math.tan(rad(50)), X = x => 20 + x * k, Y = y => 16 + (h - y) * k;
  let s = ln(X(-10), Y(0), X(Px + 30), Y(0)) + ln(X(0), Y(0), X(Px), Y(h)) + ln(X(100), Y(0), X(Px), Y(h)) + ln(X(Px), Y(h), X(Px), Y(0), { dash: "6 4", w: 1.5 });
  s += window.D.rightAngle(X(Px), Y(0), [-1, 0], [0, -1], 11) + dot(X(Px), Y(h), { r: 5 });
  s += arc(X(0), Y(0), 40, 0, 35, { w: 1.5 }) + arc(X(100), Y(0), 30, 0, 50, { w: 1.5 });
  s += t(X(0) + 52, Y(0) - 13, "35°", { size: 14 }) + t(X(100) + 40, Y(0) - 18, "50°", { size: 14 });
  s += t(X(0), Y(0) + 16, "A", { size: 15, b: true }) + t(X(100), Y(0) + 16, "B", { size: 15, b: true }) + t(X(50), Y(0) + 16, "100 m", { size: 14 }) + t(X(Px) + 10, Y(h), "P", { size: 15, b: true, a: "start" });
  return big(svg(X(Px + 34), Y(0) + 28, s, "A and B are 100 m apart on level ground. From A the angle of elevation of balloon P is 35°; from B it is 50°.", 360));
})();
ST["cosine-rule"] = {
  title: title("The Cosine Rule"), intro: introDp,
  toolkit: ["Side: a² = b² + c² − 2bc cos A.   Angle: cos A = {b² + c² − a²/2bc}", "Right angle? Use Pythagoras or SOH CAH TOA. No right angle: a side with its opposite angle, use the sine rule; otherwise use the cosine rule."],
  sections: [
    { name: "Section A – Using the cosine rule to find a side", qs: [
      { q: "Find x.", svg: CA1, a: "6.1 cm", w: ["x² = 6² + 10² − 2 × 6 × 10 × cos 35°", "= 136 − 98.29… = 37.70…", "x = 6.14…"] },
      { q: "Find x.", svg: CA2, a: "18.7 cm", w: ["x² = 9² + 12² − 2 × 9 × 12 × cos 125°", "cos 125° is negative, so this adds: 225 + 123.89… = 348.89…", "x = 18.67…"] },
      { q: "Find x.", svg: CA3, a: "6.5 cm", w: ["x² = 4.5² + 7² − 2 × 4.5 × 7 × cos 64°", "= 69.25 − 27.61… = 41.63…", "x = 6.45…"] },
      { q: "A ship sails 12 km on a bearing of 060°, then 9 km on a bearing of 120°. How far is it from its start?", a: "18.2 km", w: ["The angle at the turn is 180° − 60° = 120°", "d² = 12² + 9² − 2 × 12 × 9 × cos 120° = 225 + 108 = 333", "d = 18.24…"] },
      { q: "A parallelogram has sides of 8 cm and 5 cm, and an angle of 70°. Find the length of its longer diagonal.", a: "10.8 cm", w: ["The longer diagonal is opposite the 110° angle", "d² = 64 + 25 − 80 × cos 110° = 116.36…", "d = 10.78…"] },
      { q: "Two hikers leave the same point. One walks at 6 km/h on a bearing of 030°, the other at 4 km/h on a bearing of 150°. How far apart are they after 2 hours?", a: "17.4 km", w: ["Distances: 12 km and 8 km. The angle between them is 150° − 30° = 120°", "d² = 144 + 64 − 192 × cos 120° = 208 + 96 = 304", "d = 17.43…"] },
      { q: SM + "Find x when ~x² = 6² + 9² − 2 × 6 × 9 × cos 40°~", lines: ["x² = 117 − 108 × cos 40°", "= 9 × cos 40° = 6.89", "x = 2.6"], a: "5.9", w: ["They did 117 − 108 first. Multiply by cos 40° before subtracting", "108 × cos 40° = 82.73…", "117 − 82.73… = 34.26…, √34.26… = 5.85…"] }
    ] },
    { name: "Section B – Using the cosine rule to find an angle", qs: [
      { q: "Find x.", svg: CB1, a: "92.1°", w: ["cos x = {6² + 9² − 11²/2 × 6 × 9}", "= {−4/108} = −0.0370…", "x = 92.12…"] },
      { q: "Find x.", svg: CB2, a: "34.8°", w: ["cos x = {6² + 7² − 4²/2 × 6 × 7}", "= {69/84} = 0.8214…", "x = 34.77…"] },
      { q: "A triangular field has sides of 40 m, 55 m and 70 m. Find its largest angle.", a: "93.6°", w: ["The largest angle is opposite the longest side, 70 m", "cos θ = {40² + 55² − 70²/2 × 40 × 55} = −0.0625", "θ = 93.58…"] },
      { q: "Three towns: AB = 23 km, BC = 31 km and AC = 40 km. Find angle ABC.", a: "94.4°", w: ["Angle B is opposite AC", "cos B = {23² + 31² − 40²/2 × 23 × 31} = {−110/1426}", "B = 94.42…"] },
      { q: "Show that a triangle with sides 3 cm, 5 cm and 7 cm has an angle of 120°.", a: "Shown", w: ["The largest angle is opposite 7 cm", "cos θ = {9 + 25 − 49/30} = {−15/30} = −0.5", "θ = 120°"] },
      { q: "In triangle ABC, a = 7 cm, b = 5 cm and c = √39 cm. Find angle C exactly.", a: "60°", w: ["39 = 49 + 25 − 70 cos C", "70 cos C = 35, so cos C = 0.5"] },
      { q: SM + "A triangle has sides 5 cm, 7 cm and 8 cm. Find the angle x opposite the 8 cm side.", lines: ["cos x = {5² + 8² − 7²/2 × 5 × 8} = 0.5", "x = 60°"], a: "81.8°", w: ["The side opposite x (8 cm) is the one you subtract", "cos x = {5² + 7² − 8²/2 × 5 × 7} = {10/70}", "x = 81.78…"] }
    ] },
    { name: "Section C – Mixed problems: selecting the appropriate method", note: "Decide the method first. Look for a right angle before anything else.", qs: [
      { q: "In triangle ABC, angle C = 90°, angle A = 28° and AB = 15 cm. Find BC.", a: "7.0 cm", w: ["There is a right angle, so use SOH CAH TOA", "BC is opposite 28°, AB is the hypotenuse: BC = 15 × sin 28° = 7.04…"] },
      { q: "In triangle PQR, PQ = 8 cm, QR = 11 cm and angle PQR = 47°. Find PR.", a: "8.1 cm", w: ["No right angle. Two sides and the angle between them: cosine rule", "PR² = 64 + 121 − 176 × cos 47° = 64.96…", "PR = 8.06…"] },
      { q: "A triangle has angles of 38° and 77°. The side opposite 38° is 6.4 cm. Find the side opposite 77°.", a: "10.1 cm", w: ["No right angle. A side with its opposite angle: sine rule", "{x/sin 77°} = {6.4/sin 38°}, x = 10.12…"] },
      { q: "A triangle has sides 8 cm, 10 cm and 13 cm. Find its smallest angle.", a: "38.0°", w: ["Three sides, no right angle (8² + 10² ≠ 13²): cosine rule", "The smallest angle is opposite 8 cm", "cos θ = {10² + 13² − 8²/2 × 10 × 13} = {205/260}, θ = 37.95…"] },
      { q: "A triangle has sides 7 cm, 24 cm and 25 cm. Find the angle opposite the 24 cm side.", a: "73.7°", w: ["Check: 7² + 24² = 49 + 576 = 625 = 25², so it is right-angled", "SOH CAH TOA: sin θ = {24/25}, θ = 73.73…", "(The cosine rule also works, but takes longer)"] },
      { q: "An isosceles triangle has two sides of 10 cm with an angle of 40° between them. Find the third side in two different ways.", a: "6.8 cm", w: ["Cosine rule: x² = 100 + 100 − 200 × cos 40° = 46.79…, x = 6.84…", "Or split it into two right-angled triangles with angle 20°: x = 2 × 10 × sin 20° = 6.84…"] },
      { q: "A ship sails 15 km on a bearing of 070°, then 20 km on a bearing of 160°. Find its distance and bearing from its start.", a: "25 km on a bearing of 123°", w: ["160° − 70° = 90°, so the turn is a right angle", "Pythagoras: √(15² + 20²) = 25 km", "tan θ = {20/15}, θ = 53.13…; bearing = 70° + 53.13…° = 123.13…"] },
      { q: "In triangle ABC, AB = 9 cm, BC = 14 cm and angle ABC = 62°. Find AC, then the perpendicular height from A to BC.", a: "AC = 12.6 cm, height 7.9 cm", w: ["Cosine rule: AC² = 81 + 196 − 252 × cos 62° = 158.69…, AC = 12.59…", "The height makes a right-angled triangle with hypotenuse AB = 9 cm", "h = 9 × sin 62° = 7.94…"] },
      { q: "In triangle ABC, AB = 7 cm, AC = 10 cm and angle B = 80°. Find angle C, then BC.", a: "C = 43.6°, BC = 8.5 cm", w: ["AC is opposite B and AB is opposite C: sine rule", "{sin C/7} = {sin 80°/10}, C = 43.57…", "A = 180° − 80° − 43.57…° = 56.42…", "{BC/sin 56.42…°} = {10/sin 80°}, BC = 8.45…"] },
      { q: "ABCD is a quadrilateral. Angle ABC = 90°, AB = 5 cm and BC = 12 cm. Angle ACD = 48° and CD = 9 cm. Find AD.", a: "9.7 cm", w: ["Triangle ABC is right-angled: AC = √(5² + 12²) = 13 cm", "Triangle ACD has two sides and the angle between them: cosine rule", "AD² = 169 + 81 − 234 × cos 48° = 93.42…, AD = 9.66…"] },
      { q: "A and B are 100 m apart. Find the height of the balloon P.", svg: balloon, a: "169.8 m", w: ["Triangle ABP has no right angle. Angle ABP = 180° − 50° = 130°, so angle APB = 15°", "Sine rule: BP = 100 × sin 35° ÷ sin 15° = 221.6…", "The height makes a right-angled triangle: height = BP × sin 50° = 169.76…"] },
      { q: "In quadrilateral PQRS, PQ = 9 cm, QR = 6 cm and angle PQR = 100°. RS = 8 cm and angle PRS = 40°. Find PR, then PS.", a: "PR = 11.7 cm, PS = 7.5 cm", w: ["Triangle PQR: cosine rule, PR² = 81 + 36 − 108 × cos 100° = 135.75…, PR = 11.65…", "Triangle PRS: two sides and the angle between them, cosine rule again", "PS² = 135.75… + 64 − 2 × 11.65… × 8 × cos 40° = 56.94…, PS = 7.54…"] },
      { q: SM + "A triangle has sides of 7 cm and 9 cm with an angle of 50° between them. Find the third side x.", lines: ["x = 9 × sin 50°", "x = 6.9 cm"], a: "7.0 cm", w: ["There is no right angle, so SOH CAH TOA can't be used", "Two sides and the angle between them: cosine rule", "x² = 49 + 81 − 126 × cos 50° = 49.00…, x = 7.00…"] }
    ] }
  ],
  ext: { qs: [
    { q: "A triangle has sides x, x + 1 and x + 2. The largest angle is 120°. Find x.", a: "x = 1.5", w: ["(x + 2)² = x² + (x + 1)² − 2x(x + 1) cos 120°", "cos 120° = −0.5: x² + 4x + 4 = x² + x² + 2x + 1 + x² + x", "2x² − x − 3 = 0, (2x − 3)(x + 1) = 0"] },
    { q: "A regular pentagon has sides of 6 cm. Find the length of one of its diagonals.", a: "9.7 cm", w: ["Each interior angle is 108°", "d² = 36 + 36 − 72 × cos 108° = 94.24…", "d = 9.70…"] },
    { q: "A ship sails 20 km from port P on a bearing of 050° to Q, then 15 km on a bearing of 150° to R. Find the distance PR and the bearing of R from P.", a: "22.8 km on a bearing of 090°", w: ["Angle PQR = 230° − 150° = 80°", "PR² = 400 + 225 − 600 × cos 80° = 520.81…, PR = 22.82…", "Sine rule: sin QPR = 15 × sin 80° ÷ 22.82…, QPR = 40.33…", "Bearing = 50° + 40.33…° = 090.3…"] },
    { q: "In triangle ABC, AB = 8 cm, AC = 5 cm and BC = 7 cm. Show that angle A = 60°. Then find the exact perpendicular height from C to AB. (~sin 60° = {√3/2}~)", a: "{5√3/2} cm", w: ["cos A = {64 + 25 − 49/80} = {40/80} = {1/2}, so A = 60°", "h = 5 × sin 60° = 5 × {√3/2}"] }
  ] }
};
})();
