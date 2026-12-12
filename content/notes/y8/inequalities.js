// Year 8 Summer: Linear inequalities. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { numberLine } = window.D;
// nl(min, max, from, fromOpen, to, toOpen): number line with a shaded range. Use null for "goes on forever".
const nl = (min, max, a, aOpen, b, bOpen, label) => numberLine({ min, max, step: 1, u: 40,
  pts: [a != null ? { v: a, open: aOpen } : null, b != null ? { v: b, open: bOpen } : null].filter(Boolean), range: [a, b] }, label || "Number line");
const blank = (min, max) => numberLine({ min, max, step: 1, u: 40 }, `Blank number line from ${min} to ${max}`);

// ---------- M384 Inequalities on number lines ----------
NOTES.M384 = {
  notes: [
    { h: "The inequality signs" },
    { table: { head: ["Sign", "Meaning", "Example"], rows: [["<", "is less than", "3 < 7"], [">", "is greater than", "−2 > −5"], ["≤", "is less than or equal to", "x ≤ 4"], ["≥", "is greater than or equal to", "x ≥ −1"]] } },
    { p: "The sign always opens towards the **bigger** number. With negative numbers, the number nearer zero is bigger: −2 > −5." },
    { ex: { q: "Write < or > between each pair: 8 □ 5, −3 □ 1, −4 □ −9, 0.6 □ 0.65", w: ["8 > 5", "−3 < 1", "−4 > −9", "0.6 < 0.65, because 0.60 < 0.65"] } },
    { h: "Reading a number line" },
    { list: ["An **open circle** means the number is **not** included: < or >.", "A **filled circle** means the number **is** included: ≤ or ≥.", "The arrow shows which way the values go: right for bigger, left for smaller."] },
    { svg: nl(-1, 7, 2, true, null, false, "Number line: open circle at 2, arrow to the right."), cap: "Open circle at 2, arrow to the right: **x > 2**" },
    { svg: nl(2, 10, null, false, 8, false, "Number line: filled circle at 8, arrow to the left."), cap: "Filled circle at 8, arrow to the left: **y ≤ 8**" },
    { h: "Drawing an inequality" },
    { ex: { q: "Draw n < 3 on a number line.", svg: nl(-2, 6, null, false, 3, true, "Number line showing n < 3: open circle at 3, arrow to the left."), w: ["3 is not included: open circle at 3", "Less than: arrow to the left"] } },
    { ex: { q: "Draw m ≥ −2 on a number line.", svg: nl(-5, 3, -2, false, null, false, "Number line showing m ≥ −2: filled circle at −2, arrow to the right."), w: ["−2 is included: filled circle at −2", "Greater than: arrow to the right"] } },
    { h: "Which values satisfy an inequality?" },
    { ex: { q: "The number line shows c. Which of these can c be? 4, 0, 3, 6, −5, 2, 13, −12", svg: nl(0, 8, 5, false, null, false, "Number line: filled circle at 5, arrow to the right."), w: ["The line shows c ≥ 5", "**c could be 6 or 13**"] } },
    { ex: { q: "List the integers that satisfy −2 < x ≤ 3.", w: ["−2 is not included, 3 is included", "**−1, 0, 1, 2, 3**"] } },
    { tip: "Read the circle first (open or filled), then the direction of the arrow." }
  ],
  sheet: {
    title: "Inequalities on Number Lines",
    intro: "Open circle: not included. Filled circle: included.",
    toolkit: ["< less than     > greater than     ≤ less than or equal to     ≥ greater than or equal to", "Open circle for < and >      Filled circle for ≤ and ≥"],
    sections: [
      { name: "Section A – Fluency", note: "Write < or > in each box.", cols: true, qs: [
        { q: "9 □ 4", a: "9 > 4" },
        { q: "2 □ 11", a: "2 < 11" },
        { q: "−3 □ 2", a: "−3 < 2" },
        { q: "−1 □ −6", a: "−1 > −6" },
        { q: "−8 □ −7", a: "−8 < −7" },
        { q: "0.4 □ 0.35", a: "0.4 > 0.35" },
        { q: "{1/2} □ {1/3}", a: "{1/2} > {1/3}" },
        { q: "−2.5 □ −2", a: "−2.5 < −2" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Inequality", "Open or filled circle?", "Arrow left or right?"], rows: [
        { cells: ["x > 4", null, null], ans: [null, "Open", "Right"] },
        { cells: ["x ≤ −1", null, null], ans: [null, "Filled", "Left"] },
        { cells: ["x ≥ 7", null, null], ans: [null, "Filled", "Right"] },
        { cells: ["x < 0", null, null], ans: [null, "Open", "Left"] },
        { cells: ["5 > x", null, null], ans: [null, "Open", "Left"] }
      ] } },
      { name: "Section C – Number lines", qs: [
        { q: "Write down the inequality shown.", svg: nl(-1, 7, 3, true, null, false, "Number line: open circle at 3, arrow to the right."), a: "x > 3" },
        { q: "Write down the inequality shown.", svg: nl(-4, 4, null, false, 1, false, "Number line: filled circle at 1, arrow to the left."), a: "x ≤ 1" },
        { q: "Write down the inequality shown.", svg: nl(-6, 2, -3, false, null, false, "Number line: filled circle at −3, arrow to the right."), a: "x ≥ −3" },
        { q: "Draw y < 2 on the number line.", svg: blank(-3, 5), a: "Open circle at 2, arrow to the left", asvg: nl(-3, 5, null, false, 2, true, "Answer: open circle at 2, arrow to the left.") },
        { q: "Draw p ≥ −4 on the number line.", svg: blank(-6, 2), a: "Filled circle at −4, arrow to the right", asvg: nl(-6, 2, -4, false, null, false, "Answer: filled circle at −4, arrow to the right.") }
      ] },
      { name: "Section D – Which values?", qs: [
        { q: "The number line shows f. Which of these can f be? 2, 5, 0, 6, −6, 9, −1", svg: nl(-2, 6, 2, true, null, false, "Number line: open circle at 2, arrow to the right."), a: "5, 6 and 9", w: ["f > 2, so 2 itself is not allowed"] },
        { q: "The number line shows g. Which of these can g be? 3, −3, 0, −5, 4, −10", svg: nl(-6, 2, null, false, -3, false, "Number line: filled circle at −3, arrow to the left."), a: "−3, −5 and −10", w: ["g ≤ −3, so −3 is allowed"] },
        { q: "List the integers that satisfy −3 ≤ x < 2.", a: "−3, −2, −1, 0, 1" },
        { q: "What is the smallest integer that satisfies x > −4.5?", a: "−4" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write down the inequality shown.", svg: nl(-2, 6, 4, true, null, false, "Number line: open circle at 4, arrow to the right."), lines: ["x ≥ 4"], a: "x > 4", w: ["The circle is open, so 4 is not included"] },
        { q: "Write < or > in the box: −7 □ −2", lines: ["−7 > −2, because 7 is bigger than 2"], a: "−7 < −2", w: ["−7 is further below zero, so it is smaller"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write down the inequality shown on this number line.", svg: nl(-3, 5, -1, true, 3, false, "Number line: open circle at −1, filled circle at 3, joined by a line."), a: "−1 < x ≤ 3" },
      { q: "Draw −2 ≤ x < 4 on the number line.", svg: blank(-4, 6), a: "Filled circle at −2, open circle at 4, joined by a line", asvg: nl(-4, 6, -2, false, 4, true, "Answer: filled circle at −2, open circle at 4, joined by a line.") },
      { q: "x is an integer. x > 3 and x ≤ 7. Find the largest and smallest values of x.", a: "Largest 7, smallest 4" },
      { q: "n is an integer with −5 < n < 5. How many possible values of n are there?", a: "9", w: ["−4, −3, −2, −1, 0, 1, 2, 3, 4"] }
    ] }
  }
};

// ---------- M118 Solving single inequalities ----------
NOTES.M118 = {
  notes: [
    { h: "Solving an inequality" },
    { p: "Solve an inequality just like an equation: do the same to both sides. Keep the inequality sign in place of the equals sign." },
    { h: "One step: adding or subtracting" },
    { ex: { q: "Solve x − 4 > 6 and show it on a number line.", svg: nl(6, 14, 10, true, null, false, "Number line showing x > 10: open circle at 10, arrow to the right."), w: ["Add 4 to both sides", "**x > 10**"] } },
    { ex: { q: "Solve y + 3 ≤ 5 and show it on a number line.", svg: nl(-2, 6, null, false, 2, false, "Number line showing y ≤ 2: filled circle at 2, arrow to the left."), w: ["Subtract 3 from both sides", "**y ≤ 2**"] } },
    { h: "One step: multiplying or dividing" },
    { ex: { q: "Solve 5m < 15.", w: ["Divide both sides by 5", "**m < 3**"] } },
    { ex: { q: "Solve ~{n/2} ≥ 3~.", w: ["Multiply both sides by 2", "**n ≥ 6**"] } },
    { h: "Negative numbers" },
    { ex: { q: "Solve ~{x/5} ≤ −20~.", w: ["Multiply both sides by 5", "**x ≤ −100**"] } },
    { ex: { q: "Solve y − 4 < −7.", w: ["Add 4 to both sides: −7 + 4 = −3", "**y < −3**"] } },
    { h: "The letter on the right-hand side" },
    { ex: { q: "Solve 12 > y + 3.", w: ["Subtract 3: 9 > y", "9 is bigger than y, so **y < 9**"] } },
    { ex: { q: "Solve 66 ≤ 11a.", w: ["Divide by 11: 6 ≤ a", "**a ≥ 6**"] } },
    { h: "Two steps" },
    { ex: { q: "Solve 2a − 5 ≥ 13.", w: ["Add 5: 2a ≥ 18", "Divide by 2: **a ≥ 9**"] } },
    { ex: { q: "Solve ~{f/4} + 11 < 27~.", w: ["Subtract 11: ~{f/4} < 16~", "Multiply by 4: **f < 64**"] } },
    { h: "Decimals" },
    { ex: { q: "Solve ~{x/5} − 1.3 > 1.9~ and show it on a number line.", svg: nl(12, 20, 16, true, null, false, "Number line showing x > 16: open circle at 16, arrow to the right."), w: ["Add 1.3: ~{x/5} > 3.2~", "Multiply by 5: **x > 16**"] } },
    { tip: "When the letter ends up on the right, read it from the letter's side: 9 > y is the same as y < 9. The sign still points at the smaller side." }
  ],
  sheet: {
    title: "Solving Single Inequalities",
    intro: "Do the same to both sides, just like an equation.",
    toolkit: ["Undo + with −, undo − with +, undo × with ÷, undo ÷ with ×", "9 > y means the same as y < 9"],
    sections: [
      { name: "Section A – Fluency", note: "Solve:", cols: true, qs: [
        { q: "x + 5 > 12", a: "x > 7" },
        { q: "x − 3 ≤ 8", a: "x ≤ 11" },
        { q: "4x < 28", a: "x < 7" },
        { q: "~{x/3} ≥ 5~", a: "x ≥ 15" },
        { q: "x − 6 < −2", a: "x < 4" },
        { q: "x + 9 ≥ 4", a: "x ≥ −5" },
        { q: "~{x/4} ≤ −3~", a: "x ≤ −12" },
        { q: "7x > −35", a: "x > −5" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Inequality", "First step", "Solution"], rows: [
        { cells: ["3x + 4 > 19", null, null], ans: [null, "3x > 15", "x > 5"] },
        { cells: ["5x − 2 ≤ 23", null, null], ans: [null, "5x ≤ 25", "x ≤ 5"] },
        { cells: ["~{x/2} + 7 ≥ 10~", null, null], ans: [null, "~{x/2} ≥ 3~", "x ≥ 6"] },
        { cells: ["~{x/6} − 4 < 1~", null, null], ans: [null, "~{x/6} < 5~", "x < 30"] },
        { cells: ["2x + 9 ≥ 3", null, null], ans: [null, "2x ≥ −6", "x ≥ −3"] }
      ] } },
      { name: "Section C – Solve and draw", note: "Solve each inequality. Show the answer on the number line.", qs: [
        { q: "y + 2 ≥ 9", svg: blank(3, 11), a: "y ≥ 7", asvg: nl(3, 11, 7, false, null, false, "Answer: filled circle at 7, arrow to the right.") },
        { q: "x − 1 < 1", svg: blank(-2, 6), a: "x < 2", asvg: nl(-2, 6, null, false, 2, true, "Answer: open circle at 2, arrow to the left.") },
        { q: "4p − 3 > 5", svg: blank(-2, 6), a: "p > 2", w: ["4p > 8"], asvg: nl(-2, 6, 2, true, null, false, "Answer: open circle at 2, arrow to the right.") },
        { q: "~{y/10} − 0.5 ≤ 0.7~", svg: blank(8, 16), a: "y ≤ 12", w: ["~{y/10} ≤ 1.2~"], asvg: nl(8, 16, null, false, 12, false, "Answer: filled circle at 12, arrow to the left.") }
      ] },
      { name: "Section D – Letter on the right", note: "Solve. Write each answer with the letter first.", cols: true, qs: [
        { q: "7 ≤ b + 4", a: "b ≥ 3", w: ["3 ≤ b"] },
        { q: "24 > 12u", a: "u < 2", w: ["2 > u"] },
        { q: "15 < 3c − 6", a: "c > 7", w: ["21 < 3c", "7 < c"] },
        { q: "−1 ≥ ~{d/2} + 3~", a: "d ≤ −8", w: ["−4 ≥ ~{d/2}~", "−8 ≥ d"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve 3x + 5 < 17.", lines: ["3x < 22", "x < 7.33"], a: "x < 4", w: ["5 should be subtracted, not added", "3x < 12, so x < 4"] },
        { q: "Solve 20 > y + 6.", lines: ["14 > y", "y > 14"], a: "y < 14", w: ["14 > y means y is less than 14"] }
      ] }
    ],
    ext: { qs: [
      { q: "Solve ~{x/3} + 2.4 ≥ 4.1~ and show it on the number line.", svg: blank(1, 9), a: "x ≥ 5.1", w: ["~{x/3} ≥ 1.7~", "x ≥ 5.1"], asvg: numberLine({ min: 1, max: 9, step: 1, u: 40, pts: [{ v: 5.1, open: false }], range: [5.1, null] }, "Answer: filled circle just after 5, arrow to the right.") },
      { q: "A taxi costs £3 plus £2 per mile. Sam has £21. Write and solve an inequality for the number of miles, m, Sam can travel.", a: "m ≤ 9", w: ["3 + 2m ≤ 21", "2m ≤ 18"] },
      { q: "n is an integer. Find the largest value of n for which 6n − 7 < 29.", a: "n = 5", w: ["6n < 36, so n < 6"] },
      { q: "The perimeter of a square with side (x + 3) cm is more than 40 cm. Find the possible values of x.", a: "x > 7", w: ["4(x + 3) > 40", "x + 3 > 10"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8IN = { nl, blank };
const IQ = a => ({ kind: "ineq", ans: a, label: "Your answer (like x > 4)", keys: ["≤", "≥"] });
const LG = { pick: ["<", ">"] };
const CIRC = (open, at, right) => [["Circle at " + at, { pick: ["Open circle", "Filled circle"], i: open ? 0 : 1 }], ["Arrow", { pick: ["To the left", "To the right"], i: right ? 1 : 0 }]];
NOTES.M384.t = [
  ["Choose < or > for each pair: 7 □ 12, −6 □ 2, −1 □ −8, 0.4 □ 0.38", [["7 □ 12", { ...LG, i: 0 }], ["−6 □ 2", { ...LG, i: 0 }], ["−1 □ −8", { ...LG, i: 1 }], ["0.4 □ 0.38", { ...LG, i: 1 }]], "−1 is to the right of −8 on a number line. 0.4 = 0.40.", ["7 < 12", "−6 < 2", "−1 > −8", "0.4 > 0.38, because 0.40 > 0.38"]],
  ["How would you draw p < 5 on a number line?", CIRC(true, 5, false), "Is 5 included? Is p less than or greater than 5?", ["5 is not included: open circle at 5", "Less than: arrow to the left"]],
  ["How would you draw k ≥ −1 on a number line?", CIRC(false, "−1", true), "≥ means −1 is included.", ["−1 is included: filled circle at −1", "Greater than: arrow to the right"]],
  ["The number line shows d. Which of these can d be? 1, 7, −2, 3, 5, 0, 10", { set: "1, −2, 3, 0" }, "Open circle at 4, arrow to the left: d < 4.", ["The line shows d < 4", "d could be 1, −2, 3 or 0"], { svg: nl(-3, 6, null, false, 4, true, "Number line: open circle at 4, arrow to the left."), label: "Numbers (like 2, 5)" }],
  ["List the integers that satisfy −3 ≤ x < 2.", { set: "−3, −2, −1, 0, 1" }, "−3 is included, 2 is not.", ["−3 is included, 2 is not included", "−3, −2, −1, 0, 1"], { label: "Integers (like 1, 2, 3)" }]
];
NOTES.M384.g = [["An [?open] circle means the number is not included.", "A [?filled] circle means the number is included.", "≥ means greater than or [?equal] to."], ["open", "filled", "equal"]];
NOTES.M118.t = [
  ["Solve x − 7 > 2.", IQ("x > 9"), "Add 7 to both sides.", ["Add 7 to both sides", "x > 9"]],
  ["Solve y + 6 ≤ 4.", IQ("y ≤ -2"), "Subtract 6 from both sides.", ["Subtract 6 from both sides", "y ≤ −2"]],
  ["Solve 4m < 28.", IQ("m < 7"), "Divide both sides by 4.", ["Divide both sides by 4", "m < 7"]],
  ["Solve ~{n/3} ≥ 5~.", IQ("n ≥ 15"), "Multiply both sides by 3.", ["Multiply both sides by 3", "n ≥ 15"]],
  ["Solve ~{x/4} ≤ −6~.", IQ("x ≤ -24"), "Multiply both sides by 4.", ["Multiply both sides by 4", "x ≤ −24"]],
  ["Solve y − 5 < −9.", IQ("y < -4"), "Add 5 to both sides.", ["−9 + 5 = −4", "y < −4"]],
  ["Solve 15 > y + 7.", IQ("y < 8"), "Subtract 7, then read it from the y side.", ["Subtract 7: 8 > y", "8 is bigger than y, so y < 8"]],
  ["Solve 56 ≤ 8a.", IQ("a ≥ 7"), "Divide by 8.", ["Divide by 8: 7 ≤ a", "a ≥ 7"]],
  ["Solve 3a − 4 ≥ 17.", IQ("a ≥ 7"), "Add 4 first.", ["Add 4: 3a ≥ 21", "Divide by 3: a ≥ 7"]],
  ["Solve ~{f/3} + 8 < 20~.", IQ("f < 36"), "Subtract 8 first.", ["Subtract 8: ~{f/3} < 12~", "Multiply by 3: f < 36"]],
  ["Solve ~{x/4} − 2.5 > 1.5~.", IQ("x > 16"), "Add 2.5 first.", ["Add 2.5: ~{x/4} > 4~", "Multiply by 4: x > 16"]]
];
NOTES.M118.g = [["Solve an inequality like an equation: do the [?same] thing to both sides.", "9 > y is the same as y [?<] 9."], ["same", "<", ">"]];
})();
