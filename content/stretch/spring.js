// Year 8 Accelerated, Spring: Stretch and challenge sheets (STRETCH["<topic id>"]).
// Worksheet style: docs/worksheet-style.md. Pitched above KS3 (IGCSE grades 6 to 8). Every answer checked by calculation.
window.STRETCH = window.STRETCH || {};
(() => {
const ST = window.STRETCH;
const { svg, t, ln, dot, arc, tbl } = window.D;
const { fig, shape, triSSS, triSAS } = window.SD;
const big = s => s.replace('class="dg"', 'class="dg big"');
const intro = "Show your working. The questions get harder as you go.";
const title = s => s + " – Stretch and Challenge";
const rad = d => d * Math.PI / 180;

// ---------- Solving equations ----------
// Triangle with angles 50° at A, 60° at B, 70° at C (to scale).
const angTri = (() => {
  const B = [0, 0], C = [7, 0], A = [7 * Math.sin(rad(70)) / Math.sin(rad(50)) * Math.cos(rad(60)), 7 * Math.sin(rad(70)) / Math.sin(rad(50)) * Math.sin(rad(60))];
  return shape([A, B, C], { angles: { 0: "(x + 25)°", 1: "(2x + 10)°", 2: "(3x − 5)°" }, scale: 34, arcR: 22 }, "A triangle with angles (2x + 10)°, (3x − 5)° and (x + 25)°.");
})();
const rectE = shape([[0, 0], [8, 0], [8, 4], [0, 4]], { sides: ["", "x + 5", "3x + 1", ""], scale: 30 }, "A rectangle with length 3x + 1 and width x + 5.");
ST["solving-equations"] = {
  title: title("Solving Equations"), intro,
  toolkit: ["Do the same to both sides. Expand brackets first, then get the letter on one side", "Simultaneous equations: make the numbers in front of one letter match, then add or subtract"],
  sections: [
    { name: "Section A – Fluency", cols: 2, qs: [
      { q: "Solve ~5(2x − 3) = 35~", a: "x = 5", w: ["10x − 15 = 35", "10x = 50"] },
      { q: "Solve ~7x − 4 = 3x + 18~", a: "x = 5.5", w: ["4x = 22"] },
      { q: "Solve ~{x + 4/3} = 7~", a: "x = 17", w: ["x + 4 = 21"] },
      { q: "Solve ~3(x − 2) = 5(x − 6)~", a: "x = 12", w: ["3x − 6 = 5x − 30", "24 = 2x"] },
      { q: "Solve ~{20/x − 1} = 4~", a: "x = 6", w: ["20 = 4(x − 1)", "x − 1 = 5"] },
      { q: "Solve ~{2x − 1/5} = {x + 4/3}~", a: "x = 23", w: ["3(2x − 1) = 5(x + 4)", "6x − 3 = 5x + 20"] },
      { q: "Make r the subject of ~A = πr²~", a: "r = √{A/π}", w: ["r² = {A/π}"] },
      { q: "Make t the subject of ~v = u + at~", a: "t = {v − u/a}", w: ["v − u = at"] }
    ] },
    { name: "Section B – Simultaneous equations", note: "Solve each pair.", table: { head: ["Equation 1", "Equation 2", "x", "y"], rows: [
      { cells: ["~x + y = 10~", "~x − y = 4~", null, null], ans: [null, null, "7", "3"] },
      { cells: ["~2x + y = 11~", "~x + y = 7~", null, null], ans: [null, null, "4", "3"] },
      { cells: ["~3x + 2y = 16~", "~x − 2y = 0~", null, null], ans: [null, null, "4", "2"] },
      { cells: ["~2x + 3y = 13~", "~2x − y = 1~", null, null], ans: [null, null, "2", "3"] },
      { cells: ["~3x + 2y = 19~", "~2x − 3y = −9~", null, null], ans: [null, null, "3", "5"] },
      { cells: ["~5x − 2y = 4~", "~3x + 4y = 18~", null, null], ans: [null, null, "2", "3"] }
    ] } },
    { name: "Section C – Problems", qs: [
      { q: "Find the size of each angle in the triangle.", svg: angTri, a: "60°, 70° and 50°", w: ["(2x + 10) + (3x − 5) + (x + 25) = 180", "6x + 30 = 180, so x = 25"] },
      { q: "The length of this rectangle is twice its width. Find its perimeter.", svg: rectE, a: "84", w: ["3x + 1 = 2(x + 5)", "3x + 1 = 2x + 10, so x = 9", "Length 28, width 14: 2 × (28 + 14)"] },
      { q: "2 adult tickets and 3 child tickets cost £36. 1 adult ticket and 4 child tickets cost £33. Find the cost of each ticket.", a: "Adult £9, child £6", w: ["2a + 3c = 36 and a + 4c = 33", "Double the second: 2a + 8c = 66", "Subtract: 5c = 30, so c = 6. Then a = 33 − 24 = 9"] },
      { q: "I think of a number, multiply it by 4 and subtract 7. I get the same answer if I add 11 to the number and double it. Find my number.", a: "14.5", w: ["4n − 7 = 2(n + 11)", "4n − 7 = 2n + 22", "2n = 29"] },
      { q: "Sam is 3 times as old as Mia. In 10 years, Sam will be twice as old as Mia. How old are they now?", a: "Mia 10, Sam 30", w: ["Mia m, Sam 3m", "3m + 10 = 2(m + 10)", "3m + 10 = 2m + 20, so m = 10"] }
    ] },
    { name: "Section D – Working backwards", qs: [
      { q: "Make x the subject of ~ax + b = cx + d~", a: "x = {d − b/a − c}", w: ["ax − cx = d − b", "x(a − c) = d − b"] },
      { q: "Make h the subject of ~V = {1/3}πr²h~", a: "h = {3V/πr²}", w: ["3V = πr²h"] },
      { q: "The solution of ~3(x + k) = 2x + 11~ is x = 5. Find k.", a: "k = 2", w: ["3(5 + k) = 10 + 11", "15 + 3k = 21"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "Solve ~4(x − 3) = 20~", lines: ["4x − 3 = 20", "4x = 23", "x = 5.75"], a: "x = 8", w: ["The 4 must multiply both terms in the bracket", "4x − 12 = 20, so 4x = 32"] },
      { q: "Solve ~5 − 2x = 11~", lines: ["−2x = 6", "x = 3"], a: "x = −3", w: ["6 ÷ −2 = −3: the sign was lost"] },
      { q: "Solve ~2x + y = 10~ and ~x + y = 7~", lines: ["Add them: 3x = 17", "x = {17/3}"], a: "x = 3, y = 4", w: ["The y terms are the same sign, so subtract, not add", "(2x + y) − (x + y) = 10 − 7, so x = 3"] }
    ] }
  ],
  ext: { qs: [
    { q: "Make x the subject of ~y = {x + 2/x − 3}~", a: "x = {3y + 2/y − 1}", w: ["y(x − 3) = x + 2", "xy − 3y = x + 2", "xy − x = 3y + 2", "x(y − 1) = 3y + 2"] },
    { q: "Solve ~2(x + 3)² − 2(x − 1)² = 48~", a: "x = 2", w: ["2(x² + 6x + 9) − 2(x² − 2x + 1) = 48", "The x² terms cancel: 16x + 16 = 48"] },
    { q: "Solve the simultaneous equations ~y = x + 1~ and ~x² + y² = 25~", a: "x = 3, y = 4 or x = −4, y = −3", w: ["x² + (x + 1)² = 25", "2x² + 2x − 24 = 0, so x² + x − 12 = 0", "(x + 4)(x − 3) = 0"] },
    { q: "A pen costs p pence and a pencil costs q pence. 3 pens and 5 pencils cost £2.36. 5 pens and 3 pencils cost £2.60. Show that ~p + q = 62~ without finding p or q. Then find p and q.", a: "p = 37, q = 25", w: ["Add: 8p + 8q = 496, so p + q = 62", "Subtract: 2p − 2q = 24, so p − q = 12", "Add these: 2p = 74"] }
  ] }
};

// ---------- Algebraic fractions ----------
ST["algebraic-fractions"] = {
  title: title("Algebraic Fractions"), intro,
  toolkit: ["Simplify: factorise the top and bottom, then cancel whole brackets (never single terms)", "Add or subtract: use a common denominator   Divide: flip the second fraction, then multiply"],
  sections: [
    { name: "Section A – Fluency", cols: 2, qs: [
      { q: "Simplify ~{6x²/9x}~", a: "{2x/3}" },
      { q: "Simplify ~{4x + 8/4}~", a: "x + 2", w: ["{4(x + 2)/4}"] },
      { q: "Simplify ~{x² + 3x/x}~", a: "x + 3", w: ["{x(x + 3)/x}"] },
      { q: "Simplify ~{x² − 9/x + 3}~", a: "x − 3", w: ["{(x + 3)(x − 3)/x + 3}"] },
      { q: "Simplify ~{x² + 5x + 6/x² − 4}~", a: "{x + 3/x − 2}", w: ["{(x + 2)(x + 3)/(x + 2)(x − 2)}"] },
      { q: "Write as a single fraction: ~{x/3} + {x/4}~", a: "{7x/12}", w: ["{4x/12} + {3x/12}"] },
      { q: "Simplify ~{2/x} × {x²/6}~", a: "{x/3}", w: ["{2x²/6x}"] },
      { q: "Simplify ~{3/x} ÷ {6/x²}~", a: "{x/2}", w: ["{3/x} × {x²/6} = {3x²/6x}"] }
    ] },
    { name: "Section B – Factorise, then simplify", table: { head: ["Expression", "Factorised", "Simplified"], rows: [
      { cells: ["{3x + 12/x + 4}", null, null], ans: [null, "{3(x + 4)/x + 4}", "3"] },
      { cells: ["{x² − 2x/x² − 4}", null, null], ans: [null, "{x(x − 2)/(x + 2)(x − 2)}", "{x/x + 2}"] },
      { cells: ["{x² + 7x + 12/x² + 4x}", null, null], ans: [null, "{(x + 3)(x + 4)/x(x + 4)}", "{x + 3/x}"] },
      { cells: ["{2x² − 8/x + 2}", null, null], ans: [null, "{2(x + 2)(x − 2)/x + 2}", "2(x − 2)"] },
      { cells: ["{x² − x − 6/x² − 9}", null, null], ans: [null, "{(x − 3)(x + 2)/(x + 3)(x − 3)}", "{x + 2/x + 3}"] },
      { cells: ["{5x − 10/2 − x}", null, null], ans: [null, "{5(x − 2)/−(x − 2)}", "−5"] }
    ] } },
    { name: "Section C – Adding, subtracting, multiplying and dividing", note: "Write each as a single fraction in its simplest form.", cols: 2, qs: [
      { q: "~{x + 1/2} + {x − 3/5}~", a: "{7x − 1/10}", w: ["{5(x + 1) + 2(x − 3)/10}", "{5x + 5 + 2x − 6/10}"] },
      { q: "~{2/x} + {3/x + 1}~", a: "{5x + 2/x(x + 1)}", w: ["{2(x + 1) + 3x/x(x + 1)}"] },
      { q: "~{4/x − 2} − {3/x + 1}~", a: "{x + 10/(x − 2)(x + 1)}", w: ["{4(x + 1) − 3(x − 2)/(x − 2)(x + 1)}", "4x + 4 − 3x + 6 = x + 10"] },
      { q: "~{x² − 1/x + 2} × {3x + 6/x − 1}~", a: "3(x + 1)", w: ["{(x + 1)(x − 1)/x + 2} × {3(x + 2)/x − 1}", "Cancel (x − 1) and (x + 2)"] },
      { q: "~{x² + x/4} ÷ {x + 1/8}~", a: "2x", w: ["{x(x + 1)/4} × {8/x + 1}", "Cancel (x + 1): {8x/4}"] },
      { q: "A rectangle has sides ~{x/2}~ cm and ~{x + 1/3}~ cm. Write its perimeter as a single fraction.", a: "{5x + 2/3} cm", w: ["2 × {x/2} + 2 × {x + 1/3} = x + {2x + 2/3}", "{3x + 2x + 2/3}"] }
    ] },
    { name: "Section D – Solving equations with fractions", qs: [
      { q: "Solve ~{x/3} + {x/5} = 8~", a: "x = 15", w: ["{5x + 3x/15} = 8", "8x = 120"] },
      { q: "Solve ~{x + 2/4} − {x − 1/3} = 1~", a: "x = −2", w: ["Multiply by 12: 3(x + 2) − 4(x − 1) = 12", "3x + 6 − 4x + 4 = 12", "−x = 2"] },
      { q: "Solve ~{5/x} + {3/2x} = 1~", a: "x = 6.5", w: ["{10/2x} + {3/2x} = {13/2x} = 1", "2x = 13"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "Simplify ~{x + 6/x + 3}~", lines: ["Cancel the x's: {6/3} = 2"], a: "It cannot be simplified", w: ["You can only cancel factors (things multiplied), not terms that are added", "x + 6 and x + 3 have no common factor"] },
      { q: "Write ~{1/x} + {1/y}~ as a single fraction.", lines: ["{1/x} + {1/y} = {2/x + y}"], a: "{x + y/xy}", w: ["You can't add the bottoms. Use the common denominator xy", "{y/xy} + {x/xy}"] }
    ] }
  ],
  ext: { qs: [
    { q: "Solve ~{3/x + 1} + {2/x − 1} = 1~", a: "x = 0 or x = 5", w: ["3(x − 1) + 2(x + 1) = (x + 1)(x − 1)", "5x − 1 = x² − 1", "x² − 5x = 0, so x(x − 5) = 0"] },
    { q: "Simplify ~{2x² + 5x − 3/4x² − 1}~", a: "{x + 3/2x + 1}", w: ["{(2x − 1)(x + 3)/(2x + 1)(2x − 1)}"] },
    { q: "Show that ~{x/x − 1} − {1/x + 1} = {x² + 1/x² − 1}~", a: "Shown", w: ["{x(x + 1) − (x − 1)/(x − 1)(x + 1)}", "Top: x² + x − x + 1 = x² + 1", "Bottom: (x − 1)(x + 1) = x² − 1"] },
    { q: "Show that ~{1/n} − {1/n + 1} = {1/n(n + 1)}~. Hence work out ~{1/1 × 2} + {1/2 × 3} + {1/3 × 4} + … + {1/9 × 10}~", a: "{9/10}", w: ["{n + 1 − n/n(n + 1)} = {1/n(n + 1)}", "So the sum is (1 − {1/2}) + ({1/2} − {1/3}) + … + ({1/9} − {1/10})", "Everything cancels except 1 − {1/10}"] }
  ] }
};

// ---------- Probability ----------
const venn = window.Y8V.venn2({ a: "14", ab: "9", b: "17", out: "10" }, ["Apples", "Bananas"], "Venn diagram: 14 like apples only, 9 like both, 17 like bananas only, 10 like neither.");
// Two-stage tree. first: [[prob, outcome], [prob, outcome]]; the second branches are left blank for students.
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
ST["probability"] = {
  title: title("Probability"), intro,
  toolkit: ["P(not A) = 1 − P(A)   Independent events: P(A and B) = P(A) × P(B)", "Without replacement, the second probabilities change   P(A given B): only look at the outcomes where B happens"],
  sections: [
    { name: "Section A – Fluency", cols: 2, qs: [
      { q: "The probability it rains tomorrow is 0.35. Find the probability it does not rain.", a: "0.65" },
      { q: "A fair dice is rolled twice. Find the probability of getting two sixes.", a: "{1/36}", w: ["{1/6} × {1/6}"] },
      { q: "A bag has 3 red and 5 blue counters. Two are taken without replacement. Find P(both red).", a: "{3/28}", w: ["{3/8} × {2/7} = {6/56}"] },
      { q: "A spinner lands on red, blue, green or yellow. Find x.", line: "Red 0.2   Blue 0.35   Green x   Yellow 2x", a: "x = 0.15", w: ["0.2 + 0.35 + 3x = 1", "3x = 0.45"] },
      { q: "A biased dice lands on 4 with probability 0.15. It is rolled 200 times. How many 4s do you expect?", a: "30", w: ["0.15 × 200"] },
      { q: "A and B are mutually exclusive. P(A) = 0.3 and P(B) = 0.45. Find P(A or B).", a: "0.75", w: ["They can't both happen, so add"] }
    ] },
    { name: "Section B – Two-way table", note: "120 students chose one sport. Complete the table.", table: { head: ["", "Football", "Tennis", "Swimming", "Total"], rows: [
      { cells: ["Boys", "34", null, "12", "60"], ans: [null, null, "14", null, null] },
      { cells: ["Girls", null, "21", null, null], ans: [null, "18", null, "21", "60"] },
      { cells: ["Total", "52", null, "33", "120"], ans: [null, null, "35", null, null] }
    ] } },
    { name: "Section C – Problems", qs: [
      { q: "Use your table from Section B. A student is chosen at random. Find", parts: ["P(the student chose swimming)", "P(the student is a girl, given that they chose tennis)", "P(the student chose football, given that they are a boy)"], a: "(a) {11/40} (b) {3/5} (c) {17/30}", w: ["(a) {33/120}", "(b) Only look at the 35 tennis players: {21/35}", "(c) Only look at the 60 boys: {34/60}"] },
      { q: "50 people were asked if they like apples and bananas.", svg: venn, parts: ["Find P(a person likes bananas).", "Find P(a person likes apples, given that they like bananas).", "Find P(a person likes bananas, given that they don't like apples)."], a: "(a) {13/25} (b) {9/26} (c) {17/27}", w: ["(a) 9 + 17 = 26 out of 50", "(b) 9 of the 26 who like bananas", "(c) 17 + 10 = 27 don't like apples; 17 of them like bananas"] },
      { q: "A bag has 4 green and 6 yellow counters. Ali takes a counter, does not put it back, then takes another.", svg: treeQ, parts: ["Complete the tree diagram.", "Find the probability that both counters are the same colour.", "Find the probability that at least one counter is green."], a: "(b) {7/15} (c) {2/3}", asvg: treeA, w: ["(b) GG: {4/10} × {3/9} = {12/90}. YY: {6/10} × {5/9} = {30/90}", "{12/90} + {30/90} = {42/90}", "(c) 1 − P(YY) = 1 − {30/90} = {60/90}"] },
      { q: "The probability that Zain is late on any day is 0.1. Find the probability that over two days he is", parts: ["late on neither day", "late on exactly one day"], a: "(a) 0.81 (b) 0.18", w: ["(a) 0.9 × 0.9", "(b) late then on time, or on time then late: 0.1 × 0.9 + 0.9 × 0.1"] }
    ] },
    { name: "Section D – Working backwards", qs: [
      { q: "A and B are independent. P(A) = 0.4 and P(B) = 0.5. Find P(A and B) and P(A or B or both).", a: "0.2 and 0.7", w: ["P(A and B) = 0.4 × 0.5 = 0.2", "P(A or B) = 0.4 + 0.5 − 0.2 (don't count 'both' twice)"] },
      { q: "A biased coin is thrown twice. The probability of two heads is 0.49. Find the probability of a head, then the probability of two tails.", a: "P(head) = 0.7, P(two tails) = 0.09", w: ["p × p = 0.49, so p = 0.7", "P(tail) = 0.3, and 0.3 × 0.3 = 0.09"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "A bag has 5 red and 3 blue counters. Two are taken without replacement. Find P(both blue).", lines: ["{3/8} × {3/8} = {9/64}"], a: "{3/28}", w: ["Without replacement there are 2 blue out of 7 left for the second counter", "{3/8} × {2/7} = {6/56}"] },
      { q: "Two fair dice are rolled. Find P(at least one six).", lines: ["{1/6} + {1/6} = {2/6} = {1/3}"], a: "{11/36}", w: ["Adding counts double sixes twice", "1 − P(no sixes) = 1 − {5/6} × {5/6} = 1 − {25/36}"] }
    ] }
  ],
  ext: { qs: [
    { q: "A bag has n counters. 3 of them are red. Two counters are taken without replacement. The probability that both are red is ~{1/15}~. Show that ~n² − n − 90 = 0~ and find n.", a: "n = 10", w: ["{3/n} × {2/n − 1} = {1/15}", "90 = n(n − 1), so n² − n − 90 = 0", "(n − 10)(n + 9) = 0"] },
    { q: "The probability of rain is 0.3. If it rains, the probability that Lina is late is 0.4. If it doesn't rain, the probability is 0.1. Find P(Lina is late). Given that she is late, find the probability that it rained.", a: "0.19 and {12/19}", w: ["Rain and late: 0.3 × 0.4 = 0.12", "No rain and late: 0.7 × 0.1 = 0.07", "P(late) = 0.19. P(rain given late) = {0.12/0.19}"] },
    { q: "A box has 3 blue, 4 red and 5 green pens. Two pens are taken without replacement. Find the probability that they are different colours.", a: "{47/66}", w: ["Same colour: {3 × 2 + 4 × 3 + 5 × 4/12 × 11} = {38/132}", "Different: 1 − {38/132} = {94/132}"] },
    { q: "Two fair dice are rolled. Given that they show different numbers, find the probability that the total is 7.", a: "{1/5}", w: ["30 of the 36 outcomes have different numbers", "All 6 ways of making 7 have different numbers: {6/30}"] }
  ] }
};

// ---------- Pythagoras and right-angled trigonometry ----------
// Right-angled triangle: angle `a` (degrees) at the left corner, hypotenuse L. lab = [adjacent, opposite, hypotenuse, angle].
const rt = (a, L, lab, label, scale = 22) => {
  const w = L * Math.cos(rad(a)), h = L * Math.sin(rad(a));
  return shape([[0, 0], [w, 0], [w, h]], { sides: [lab[0], lab[1], lab[2]], right: [1], angles: lab[3] ? { 0: lab[3] } : {}, scale, maxw: 300 }, label);
};
const A1 = rt(Math.atan(12 / 9) * 180 / Math.PI, 15, ["9 cm", "12 cm", "x", ""], "Right-angled triangle with shorter sides 9 cm and 12 cm and hypotenuse x.", 11);
const A2 = rt(Math.asin(8 / 17) * 180 / Math.PI, 17, ["x", "8 cm", "17 cm", ""], "Right-angled triangle with hypotenuse 17 cm, one side 8 cm and the other side x.", 10);
const A3 = rt(35, 12, ["", "x", "12 cm", "35°"], "Right-angled triangle with hypotenuse 12 cm, an angle of 35°, and x opposite the angle.", 14);
const A4 = rt(52, 7 / Math.cos(rad(52)), ["7 cm", "x", "", "52°"], "Right-angled triangle with an angle of 52°, the adjacent side 7 cm and x opposite.", 14);
const A5 = rt(Math.asin(5 / 11) * 180 / Math.PI, 11, ["", "5 cm", "11 cm", "x"], "Right-angled triangle with hypotenuse 11 cm, the side opposite angle x is 5 cm.", 16);
const A6 = rt(Math.atan(6 / 8) * 180 / Math.PI, 10, ["8 cm", "6 cm", "", "x"], "Right-angled triangle with sides 8 cm (adjacent to x) and 6 cm (opposite x).", 18);
const ladder = rt(72, 6, ["", "h", "6 m", "72°"], "A 6 m ladder leaning against a wall at 72° to the ground. h is the height it reaches.", 15);
const isoT = fig([[[[0, 0], [12, 0], [6, 8]], { sides: ["12 cm", "10 cm", "10 cm"], angles: { 0: "x" } }], [[[6, 8], [6, 0]], { dash: "6 4" }]], { scale: 18, extra: (X, Y) => window.D.rightAngle(X(6), Y(0), [1, 0], [0, -1], 11) + t(X(6) + 12, Y(4), "h", { size: 15, a: "start" }) }, "Isosceles triangle with sides 10 cm, 10 cm and base 12 cm. The height h is drawn.");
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
ST["pythagoras-trig"] = {
  title: title("Pythagoras and Trigonometry"), intro: "Show your working. Give answers to 1 decimal place unless told otherwise.",
  toolkit: ["a² + b² = c², where c is the hypotenuse", "sin x = {opposite/hypotenuse}   cos x = {adjacent/hypotenuse}   tan x = {opposite/adjacent}"],
  sections: [
    { name: "Section A – Fluency", note: "Find x.", cols: 2, qs: [
      { q: "", svg: A1, a: "15 cm", w: ["9² + 12² = 81 + 144 = 225", "√225"] },
      { q: "", svg: A2, a: "15 cm", w: ["17² − 8² = 289 − 64 = 225"] },
      { q: "", svg: A3, a: "6.9 cm", w: ["sin 35° = {x/12}", "x = 12 × sin 35° = 6.88…"] },
      { q: "", svg: A4, a: "9.0 cm", w: ["tan 52° = {x/7}", "x = 7 × tan 52° = 8.95…"] },
      { q: "", svg: A5, a: "27.0°", w: ["sin x = {5/11}", "x = sin⁻¹({5/11}) = 27.03…"] },
      { q: "", svg: A6, a: "36.9°", w: ["tan x = {6/8}", "x = tan⁻¹(0.75) = 36.86…"] }
    ] },
    { name: "Section B – Complete the triangle", note: "Each row is a right-angled triangle. x is the angle. Give answers to 1 d.p.", table: { head: ["Opposite x", "Adjacent to x", "Hypotenuse", "Angle x"], rows: [
      { cells: ["3", "4", null, null], ans: [null, null, "5", "36.9°"] },
      { cells: [null, "10", null, "30°"], ans: ["5.8", null, "11.5", null] },
      { cells: ["7", null, "25", null], ans: [null, "24", null, "16.3°"] },
      { cells: [null, null, "20", "45°"], ans: ["14.1", "14.1", null, null] },
      { cells: ["9", null, null, "60°"], ans: [null, "5.2", "10.4", null] },
      { cells: [null, "6", "10", null], ans: ["8", null, null, "53.1°"] }
    ] } },
    { name: "Section C – Problems", qs: [
      { q: "A 6 m ladder leans against a wall. It makes an angle of 72° with the ground. How high up the wall does it reach?", svg: ladder, a: "5.7 m", w: ["sin 72° = {h/6}", "h = 6 × sin 72° = 5.70…"] },
      { q: "From a point 40 m from the base of a tower, the angle of elevation of the top is 28°. Find the height of the tower.", a: "21.3 m", w: ["tan 28° = {h/40}", "h = 40 × tan 28° = 21.26…"] },
      { q: "Find the height h and the angle x.", svg: isoT, a: "h = 8 cm, x = 53.1°", w: ["The height cuts the base in half: 6 cm", "h² = 10² − 6² = 64", "cos x = {6/10}, x = 53.13…"] },
      { q: "Find the distance between the points (−2, 3) and (6, −3).", a: "10 units", w: ["Across 8, down 6", "8² + 6² = 100"] },
      { q: "A ship sails 12 km north, then 9 km east. How far is it from its start, and on what bearing?", a: "15 km on a bearing of 037°", w: ["12² + 9² = 225, √225 = 15", "tan θ = {9/12}, θ = 36.86… (measured clockwise from north)"] }
    ] },
    { name: "Section D – Two steps", qs: [
      { q: "Find the length of DC.", svg: twoStep, a: "6.3 cm", w: ["BD = 7 ÷ tan 50° = 5.873…", "BC = 7 ÷ tan 30° = 12.124…", "DC = 12.124… − 5.873… = 6.25…"] },
      { q: "Without a calculator, use ~sin 30° = {1/2}~ to find the side opposite the 30° angle in a right-angled triangle with hypotenuse 18 cm.", a: "9 cm", w: ["x = 18 × sin 30° = 18 × {1/2}"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "A right-angled triangle has a hypotenuse of 10 cm and one side of 6 cm. Find the other side.", lines: ["x² = 10² + 6² = 136", "x = 11.7 cm"], a: "8 cm", w: ["The hypotenuse is the longest side, so subtract", "10² − 6² = 64"] },
      { q: "The side opposite angle x is 4 cm and the side adjacent to it is 9 cm. Find x.", lines: ["tan x = {9/4}", "x = 66.0°"], a: "24.0°", w: ["tan = opposite ÷ adjacent, so the fraction is upside down", "tan x = {4/9}, x = 23.96…"] }
    ] }
  ],
  ext: { qs: [
    { q: "A cuboid is 6 cm long, 4 cm wide and 3 cm high. Find the length of the diagonal from a bottom corner to the opposite top corner, and the angle it makes with the base.", a: "7.8 cm and 22.6°", w: ["Base diagonal: √(6² + 4²) = √52", "Space diagonal: √(52 + 3²) = √61 = 7.81…", "tan θ = {3/√52}, θ = 22.58…"] },
    { q: "Show that a triangle with sides 20 cm, 21 cm and 29 cm is right-angled. Then find its smallest angle.", a: "43.6°", w: ["20² + 21² = 400 + 441 = 841 = 29²", "The smallest angle is opposite 20 cm: tan θ = {20/21}, θ = 43.60…"] },
    { q: "A regular hexagon has sides of 8 cm. Find its area.", a: "166.3 cm²", w: ["It is made of 6 equilateral triangles with sides 8 cm", "Height of each = 8 × sin 60° = 6.928…", "Area = 6 × {1/2} × 8 × 6.928… = 166.27…"] },
    { q: "From the top of a 50 m cliff, the angles of depression of two boats, A and B, are 35° and 20°. Find the distance between the boats.", svg: cliff, a: "66.0 m", w: ["The angle of depression equals the angle of elevation from the boat", "To A: 50 ÷ tan 35° = 71.40…", "To B: 50 ÷ tan 20° = 137.37…", "137.37… − 71.40… = 65.96…"] }
  ] }
};

// ---------- Sine rule and cosine rule ----------
// Triangle [A, B, C] with labels on edges AB, BC, CA and angles at A, B, C.
const tri = (pts, sides, angles, label, scale = 18) => shape(pts, { sides, angles, scale, maxw: 300 }, label);
const S1 = tri(triSSS(8, 8 * Math.sin(rad(65)) / Math.sin(rad(40)), 8 * Math.sin(rad(75)) / Math.sin(rad(40))), ["", "8 cm", "x"], { 0: "40°", 1: "65°" }, "Triangle with angles 40° and 65°. The side opposite 40° is 8 cm; x is opposite 65°.");
const S2 = tri(triSAS(7, 50, 9), ["7 cm", "9 cm", "x"], { 1: "50°" }, "Triangle with sides 7 cm and 9 cm and an angle of 50° between them; x is the third side.", 20);
const S3 = tri(triSSS(7, 5, 8), ["8 cm", "7 cm", "5 cm"], { 0: "x" }, "Triangle with sides 5 cm, 7 cm and 8 cm. x is the angle opposite the 7 cm side.", 22);
const S4 = tri(triSAS(6, 35, 10), ["6 cm", "10 cm", ""], { 1: "35°" }, "Triangle with sides 6 cm and 10 cm and an angle of 35° between them.", 18);
const S5 = tri(triSSS(12, 9, 12 * Math.sin(rad(180 - 70 - 44.81)) / Math.sin(rad(70))), ["", "12 cm", "9 cm"], { 0: "70°", 1: "x" }, "Triangle: 12 cm is opposite the 70° angle, 9 cm is opposite angle x.", 15);
const S6 = tri(triSAS(5, 110, 8), ["5 cm", "8 cm", "x"], { 1: "110°" }, "Triangle with sides 5 cm and 8 cm and an angle of 110° between them; x is the third side.", 16);
const balloon = (() => {
  const k = 1.15, h = 169.77, Px = 100 + h / Math.tan(rad(50)), X = x => 20 + x * k, Y = y => 16 + (h - y) * k;
  let s = ln(X(-10), Y(0), X(Px + 30), Y(0)) + ln(X(0), Y(0), X(Px), Y(h)) + ln(X(100), Y(0), X(Px), Y(h)) + ln(X(Px), Y(h), X(Px), Y(0), { dash: "6 4", w: 1.5 });
  s += window.D.rightAngle(X(Px), Y(0), [-1, 0], [0, -1], 11) + dot(X(Px), Y(h), { r: 5 });
  s += arc(X(0), Y(0), 40, 0, 35, { w: 1.5 }) + arc(X(100), Y(0), 30, 0, 50, { w: 1.5 });
  s += t(X(0) + 52, Y(0) - 13, "35°", { size: 14 }) + t(X(100) + 40, Y(0) - 18, "50°", { size: 14 });
  s += t(X(0), Y(0) + 16, "A", { size: 15, b: true }) + t(X(100), Y(0) + 16, "B", { size: 15, b: true }) + t(X(50), Y(0) + 16, "100 m", { size: 14 }) + t(X(Px) + 10, Y(h), "P", { size: 15, b: true, a: "start" });
  return big(svg(X(Px + 34), Y(0) + 28, s, "A and B are 100 m apart on level ground. From A the angle of elevation of balloon P is 35°; from B it is 50°.", 360));
})();
ST["sine-cosine"] = {
  title: title("Sine Rule and Cosine Rule"), intro: "Show your working. Give answers to 1 decimal place unless told otherwise.",
  toolkit: ["Sine rule: {a/sin A} = {b/sin B}   Cosine rule: a² = b² + c² − 2bc cos A", "Area = {1/2}ab sin C   Side a is opposite angle A"],
  sections: [
    { name: "Section A – Fluency", note: "Find x, or the area.", cols: 2, qs: [
      { q: "", svg: S1, a: "11.3 cm", w: ["{x/sin 65°} = {8/sin 40°}", "x = 8 × sin 65° ÷ sin 40° = 11.27…"] },
      { q: "", svg: S2, a: "7.0 cm", w: ["x² = 7² + 9² − 2 × 7 × 9 × cos 50°", "= 130 − 80.98… = 49.00…"] },
      { q: "", svg: S3, a: "60°", w: ["cos x = {5² + 8² − 7²/2 × 5 × 8}", "= {40/80} = 0.5"] },
      { q: "Find the area.", svg: S4, a: "17.2 cm²", w: ["{1/2} × 6 × 10 × sin 35° = 17.20…"] },
      { q: "", svg: S5, a: "44.8°", w: ["{sin x/9} = {sin 70°/12}", "sin x = 0.7047…, x = 44.81…"] },
      { q: "", svg: S6, a: "10.8 cm", w: ["x² = 25 + 64 − 80 × cos 110°", "= 89 + 27.36… = 116.36…"] }
    ] },
    { name: "Section B – Which rule?", note: "Write sine rule, cosine rule, area rule or SOH CAH TOA.", table: { head: ["You know", "You want", "Rule"], rows: [
      { cells: ["two angles and a side", "another side", null], ans: [null, null, "sine rule"] },
      { cells: ["all three sides", "an angle", null], ans: [null, null, "cosine rule"] },
      { cells: ["two sides and the angle between them", "the third side", null], ans: [null, null, "cosine rule"] },
      { cells: ["two sides and the angle between them", "the area", null], ans: [null, null, "area rule, {1/2}ab sin C"] },
      { cells: ["two sides and an angle opposite one of them", "another angle", null], ans: [null, null, "sine rule"] },
      { cells: ["a right angle, a side and an angle", "another side", null], ans: [null, null, "SOH CAH TOA"] }
    ] } },
    { name: "Section C – Problems", qs: [
      { q: "A ship sails 12 km on a bearing of 060°, then 9 km on a bearing of 120°. How far is it from its start?", a: "18.2 km", w: ["The angle at the turn is 180° − 60° = 120°", "d² = 12² + 9² − 2 × 12 × 9 × cos 120° = 225 + 108 = 333", "d = 18.24…"] },
      { q: "A triangular field has sides of 40 m, 55 m and 70 m. Find its largest angle and its area.", a: "93.6° and 1098 m²", w: ["The largest angle is opposite 70 m", "cos θ = {40² + 55² − 70²/2 × 40 × 55} = −0.0625, θ = 93.58…", "Area = {1/2} × 40 × 55 × sin 93.58…° = 1097.8…"] },
      { q: "A and B are 100 m apart. Find the height of the balloon P.", svg: balloon, a: "169.8 m", w: ["Angle ABP = 180° − 50° = 130°, so angle APB = 15°", "BP = 100 × sin 35° ÷ sin 15° = 221.6…", "Height = BP × sin 50° = 169.76…"] },
      { q: "A parallelogram has sides of 8 cm and 5 cm, and an angle of 70°. Find its area and the length of its longer diagonal.", a: "37.6 cm² and 10.8 cm", w: ["Area = 8 × 5 × sin 70° = 37.58…", "The longer diagonal is opposite the 110° angle", "d² = 64 + 25 − 80 × cos 110° = 116.36…"] }
    ] },
    { name: "Section D – Working backwards", qs: [
      { q: "A triangle has sides of 8 cm and 10 cm with an acute angle θ between them. Its area is 30 cm². Find θ.", a: "48.6°", w: ["{1/2} × 8 × 10 × sin θ = 30", "sin θ = 0.75"] },
      { q: "In triangle ABC, a = 7 cm, b = 5 cm and c = √39 cm. Find angle C exactly.", a: "60°", w: ["39 = 49 + 25 − 70 cos C", "70 cos C = 35, so cos C = 0.5"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "Find x when ~x² = 6² + 9² − 2 × 6 × 9 × cos 40°~", lines: ["x² = 117 − 108 × cos 40°", "= 9 × cos 40° = 6.89", "x = 2.6"], a: "5.9", w: ["They did 117 − 108 first. Multiply by cos 40° before subtracting", "108 × cos 40° = 82.73…", "117 − 82.73… = 34.26…, √34.26… = 5.85…"] },
      { q: "Side a = 10 cm is opposite a 30° angle. Find side b, opposite an 80° angle.", lines: ["{b/sin 30°} = {10/sin 80°}", "b = 5.08 cm"], a: "19.7 cm", w: ["Each side must go with its opposite angle", "{b/sin 80°} = {10/sin 30°}, b = 19.69…"] }
    ] }
  ],
  ext: { qs: [
    { q: "In triangle ABC, AB = 10 cm, BC = 7 cm and angle A = 40°. Find the two possible sizes of angle C.", a: "66.7° or 113.3°", w: ["{sin C/10} = {sin 40°/7}, so sin C = 0.9182…", "C = 66.67… or 180° − 66.67…"] },
    { q: "Show that a triangle with sides 3 cm, 5 cm and 7 cm has an angle of 120°.", a: "Shown", w: ["The largest angle is opposite 7 cm", "cos θ = {9 + 25 − 49/30} = {−15/30} = −0.5", "θ = 120°"] },
    { q: "Show that the area of an equilateral triangle with sides of 6 cm is ~9√3~ cm². (~sin 60° = {√3/2}~)", a: "Shown", w: ["{1/2} × 6 × 6 × sin 60°", "= 18 × {√3/2} = 9√3"] },
    { q: "In quadrilateral PQRS, PQ = 9 cm, QR = 6 cm and angle PQR = 100°. RS = 8 cm and angle PRS = 40°. Find the length of PR, then the area of PQRS.", a: "PR = 11.7 cm, area 56.5 cm²", w: ["PR² = 81 + 36 − 108 × cos 100° = 135.75…, PR = 11.65…", "Triangle PQR: {1/2} × 9 × 6 × sin 100° = 26.58…", "Triangle PRS: {1/2} × 11.65… × 8 × sin 40° = 29.95…", "Total = 56.54…"] }
  ] }
};
})();
