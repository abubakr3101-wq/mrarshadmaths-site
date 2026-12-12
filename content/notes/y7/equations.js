// Year 7 Autumn: Solving equations. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;

// ---------- M707 Solving equations with one step ----------
NOTES.M707 = {
  notes: [
    { h: "Solving an equation" },
    { p: "To solve an equation, find the value of the letter. Do the **inverse** (opposite) operation to both sides." },
    { table: { head: ["Operation", "Inverse"], rows: [["+", "−"], ["−", "+"], ["×", "÷"], ["÷", "×"]] } },
    { ex: { q: "Solve x − 4 = 7.", w: ["Add 4 to both sides", "**x = 11**"] } },
    { ex: { q: "Solve x + 3 = 10.", w: ["Subtract 3 from both sides", "**x = 7**"] } },
    { ex: { q: "Solve 4f = 20.", w: ["4f means 4 × f. Divide both sides by 4", "**f = 5**"] } },
    { ex: { q: "Solve ~{t/3} = 9~.", w: ["Multiply both sides by 3", "**t = 27**"] } },
    { h: "The letter on the right" },
    { ex: { q: "Solve 42 = k + 27.", w: ["Subtract 27 from both sides: 15 = k", "**k = 15**"] } },
    { ex: { q: "Solve 46 = 10y. Give your answer as a decimal.", w: ["Divide both sides by 10", "**y = 4.6**"] } },
    { h: "Negative numbers" },
    { ex: { q: "Solve 12 + x = −16 and ~{x/4} = −8~.", w: ["12 + x = −16: subtract 12: **x = −28**", "{x/4} = −8: multiply by 4: **x = −32**"] } },
    { tip: "Check your answer by putting it back in: 11 − 4 = 7, which is correct." }
  ],
  sheet: {
    title: "One-Step Equations",
    intro: "Do the inverse operation to both sides.",
    toolkit: ["+ and − are inverses      × and ÷ are inverses", "Check by substituting your answer back in"],
    sections: [
      { name: "Section A – Fluency", note: "Solve:", cols: true, qs: [
        { q: "x + 6 = 15", a: "x = 9" },
        { q: "x − 3 = 8", a: "x = 11" },
        { q: "5x = 35", a: "x = 7" },
        { q: "~{x/2} = 6~", a: "x = 12" },
        { q: "9 + x = 20", a: "x = 11" },
        { q: "x − 7 = 0", a: "x = 7" },
        { q: "8x = 72", a: "x = 9" },
        { q: "~{x/5} = 4~", a: "x = 20" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Equation", "Do this to both sides", "Solution"], rows: [
        { cells: ["x + 12 = 30", null, null], ans: [null, "− 12", "x = 18"] },
        { cells: ["x − 9 = 14", null, null], ans: [null, "+ 9", "x = 23"] },
        { cells: ["6x = 54", null, null], ans: [null, "÷ 6", "x = 9"] },
        { cells: ["~{x/7} = 3~", null, null], ans: [null, "× 7", "x = 21"] },
        { cells: ["25 = x + 8", null, null], ans: [null, "− 8", "x = 17"] }
      ] } },
      { name: "Section C – Letter on the right and decimals", note: "Solve:", cols: 2, qs: [
        { q: "33 = k + 19", a: "k = 14" },
        { q: "58 = 10y", a: "y = 5.8" },
        { q: "15 = 4m", a: "m = 3.75" },
        { q: "2.5 + x = 7", a: "x = 4.5" }
      ] },
      { name: "Section D – Negative numbers", note: "Solve:", cols: 2, qs: [
        { q: "10 + x = −4", a: "x = −14" },
        { q: "~{x/3} = −6~", a: "x = −18" },
        { q: "x − 8 = −2", a: "x = 6" },
        { q: "4x = −20", a: "x = −5" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve x − 5 = 8.", lines: ["x = 8 − 5", "x = 3"], a: "x = 13", w: ["The inverse of − 5 is + 5: x = 8 + 5"] },
        { q: "Solve ~{b/3} = 12~.", lines: ["b = 12 ÷ 3", "b = 4"], a: "b = 36", w: ["The inverse of ÷ 3 is × 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "I think of a number and add 17. The answer is 52. Write an equation and solve it.", a: "n + 17 = 52, n = 35" },
      { q: "Solve 3.6 = 10y.", a: "y = 0.36" },
      { q: "The perimeter of a square is 46 cm. Write an equation and find the length of a side.", a: "4s = 46, s = 11.5 cm" },
      { q: "Solve ~{x/6} = 1.5~.", a: "x = 9" }
    ] }
  }
};

// ---------- M634 Solving equations of the form ax + b = c ----------
NOTES.M634 = {
  notes: [
    { h: "Two-step equations" },
    { p: "Undo the + or − first, then undo the × or ÷. Do the same to both sides each time." },
    { ex: { q: "Solve 3x − 4 = 17.", w: ["Add 4: 3x = 21", "Divide by 3: **x = 7**"] } },
    { ex: { q: "Solve 4w + 3 = 27.", w: ["Subtract 3: 4w = 24", "Divide by 4: **w = 6**"] } },
    { h: "The letter on the right" },
    { ex: { q: "Solve 14 = 5r − 6.", w: ["Add 6: 20 = 5r", "Divide by 5: **r = 4**"] } },
    { ex: { q: "Solve 88 = 7 + 10y. Give your answer as a decimal.", w: ["Subtract 7: 81 = 10y", "Divide by 10: **y = 8.1**"] } },
    { h: "Negative answers" },
    { ex: { q: "Solve 2x − 7 = −15.", w: ["Add 7: 2x = −8", "Divide by 2: **x = −4**"] } },
    { h: "When the letter is subtracted" },
    { ex: { q: "Solve 13 − 2y = 7.", w: ["Add 2y to both sides: 13 = 7 + 2y", "Subtract 7: 6 = 2y", "**y = 3**"] } },
    { tip: "Check: 3 × 7 − 4 = 17, which is correct." }
  ],
  sheet: {
    title: "Equations like ax + b = c",
    intro: "Undo the + or − first, then the × or ÷.",
    toolkit: ["3x + 5 = 20:  3x = 15,  x = 5", "Check your answer by substituting"],
    sections: [
      { name: "Section A – Fluency", note: "Solve:", cols: true, qs: [
        { q: "2x + 1 = 11", a: "x = 5" },
        { q: "3x − 2 = 13", a: "x = 5" },
        { q: "4x + 5 = 29", a: "x = 6" },
        { q: "5x − 7 = 18", a: "x = 5" },
        { q: "6x + 4 = 40", a: "x = 6" },
        { q: "7x − 1 = 48", a: "x = 7" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Equation", "After the first step", "Solution"], rows: [
        { cells: ["3a + 8 = 23", null, null], ans: [null, "3a = 15", "a = 5"] },
        { cells: ["5b − 6 = 39", null, null], ans: [null, "5b = 45", "b = 9"] },
        { cells: ["21 = 4c + 1", null, null], ans: [null, "20 = 4c", "c = 5"] },
        { cells: ["30 = 8d − 2", null, null], ans: [null, "32 = 8d", "d = 4"] },
        { cells: ["9e + 7 = 7", null, null], ans: [null, "9e = 0", "e = 0"] }
      ] } },
      { name: "Section C – Decimals and negatives", note: "Solve:", cols: 2, qs: [
        { q: "76 = 4 + 10y", a: "y = 7.2" },
        { q: "2x + 9 = 4", a: "x = −2.5", w: ["2x = −5"] },
        { q: "3x − 5 = −20", a: "x = −5", w: ["3x = −15"] },
        { q: "20 − 3y = 8", a: "y = 4", w: ["20 = 8 + 3y", "12 = 3y"] }
      ] },
      { name: "Section D – Applied", qs: [
        { q: "I think of a number, multiply it by 4 and subtract 7. The answer is 33. Find the number.", a: "10", w: ["4n − 7 = 33", "4n = 40"] },
        { q: "A rectangle has sides x cm and (x + 3) cm. Its perimeter is 26 cm. Find x.", a: "x = 5", w: ["4x + 6 = 26", "4x = 20"] },
        { q: "A taxi costs £3 plus £2 per mile. A journey costs £15. How many miles was it?", a: "6 miles", w: ["2m + 3 = 15"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve 4w + 3 = 27.", lines: ["4w = 30", "w = 7.5"], a: "w = 6", w: ["To undo + 3, subtract 3: 4w = 24"] },
        { q: "Solve 17 − 2y = 5.", lines: ["2y = 17 + 5 = 22", "y = 11"], a: "y = 6", w: ["17 = 5 + 2y, so 2y = 12"] }
      ] }
    ],
    ext: { qs: [
      { q: "Solve 5x + 12 = 2.", a: "x = −2" },
      { q: "Solve 0.5x + 3 = 8.", a: "x = 10" },
      { q: "The angles of a triangle are x, 2x and 3x + 30. Write an equation and find x.", a: "x = 25", w: ["6x + 30 = 180", "6x = 150"] },
      { q: "Show that x = 4.5 is the solution of 10 − 2x = 1.", a: "10 − 2 × 4.5 = 10 − 9 = 1" }
    ] }
  }
};

// ---------- M647 Solving equations of the form x/a + b = c ----------
NOTES.M647 = {
  notes: [
    { h: "Equations with division" },
    { p: "Undo the + or − first. Then multiply to undo the division." },
    { ex: { q: "Solve ~{x/4} + 3 = 13~.", w: ["Subtract 3: ~{x/4} = 10~", "Multiply by 4: **x = 40**"] } },
    { ex: { q: "Solve ~{k/3} − 11 = −4~.", w: ["Add 11: ~{k/3} = 7~", "Multiply by 3: **k = 21**"] } },
    { h: "The letter on the right" },
    { ex: { q: "Solve ~9 = {n/5} − 2~.", w: ["Add 2: ~11 = {n/5}~", "Multiply by 5: **n = 55**"] } },
    { h: "When the fraction is subtracted" },
    { ex: { q: "Solve ~9 − {y/2} = 4~.", w: ["Add ~{y/2}~: ~9 = 4 + {y/2}~", "Subtract 4: ~5 = {y/2}~", "**y = 10**"] } },
    { h: "A number on top" },
    { ex: { q: "Solve ~{3f/2} + 13 = 25~.", w: ["Subtract 13: ~{3f/2} = 12~", "Multiply by 2: 3f = 24", "Divide by 3: **f = 8**"] } },
    { tip: "Multiply the whole of the other side: if {x/4} = 10, then x = 40, not 14." }
  ],
  sheet: {
    title: "Equations like x/a + b = c",
    intro: "Undo the + or − first, then multiply.",
    toolkit: ["{x/3} + 2 = 7:  {x/3} = 5,  x = 15"],
    sections: [
      { name: "Section A – Fluency", note: "Solve:", cols: true, qs: [
        { q: "~{x/2} + 1 = 6~", a: "x = 10" },
        { q: "~{x/3} + 4 = 9~", a: "x = 15" },
        { q: "~{x/5} − 2 = 3~", a: "x = 25" },
        { q: "~{x/4} − 1 = 5~", a: "x = 24" },
        { q: "~{x/6} + 3 = 5~", a: "x = 12" },
        { q: "~{x/10} − 7 = 1~", a: "x = 80" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Equation", "After the first step", "Solution"], rows: [
        { cells: ["~{a/2} + 5 = 11~", null, null], ans: [null, "~{a/2} = 6~", "a = 12"] },
        { cells: ["~{b/3} − 4 = −1~", null, null], ans: [null, "~{b/3} = 3~", "b = 9"] },
        { cells: ["~8 = {c/4} + 3~", null, null], ans: [null, "~5 = {c/4}~", "c = 20"] },
        { cells: ["~6 = {d/2} − 4~", null, null], ans: [null, "~10 = {d/2}~", "d = 20"] },
        { cells: ["~{e/5} + 9 = 9~", null, null], ans: [null, "~{e/5} = 0~", "e = 0"] }
      ] } },
      { name: "Section C – Harder forms", note: "Solve:", cols: 2, qs: [
        { q: "~{m/7} − 10 = −8~", a: "m = 14" },
        { q: "~12 − {p/3} = 7~", a: "p = 15", w: ["12 = 7 + {p/3}", "5 = {p/3}"] },
        { q: "~10 − {q/4} = 1~", a: "q = 36" },
        { q: "~4 = {r/3} − 5~", a: "r = 27" }
      ] },
      { name: "Section D – A number on top", qs: [
        { q: "Solve ~{2m/3} + 1 = 9~.", a: "m = 12", w: ["{2m/3} = 8", "2m = 24"] },
        { q: "Solve ~{3n/4} − 2 = 7~.", a: "n = 12", w: ["{3n/4} = 9", "3n = 36"] },
        { q: "I think of a number, halve it and add 8. The answer is 15. Find the number.", a: "14", w: ["{n/2} + 8 = 15"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve ~{x/2} + 5 = 11~.", lines: ["{x/2} = 16", "x = 32"], a: "x = 12", w: ["Undo + 5 by subtracting 5: {x/2} = 6"] },
        { q: "Solve ~{h/3} − 4 = 2~.", lines: ["h − 4 = 6", "h = 10"], a: "h = 18", w: ["Undo the − 4 first: {h/3} = 6, then h = 6 × 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "Solve ~{x/4} + 2.5 = 4~.", a: "x = 6" },
      { q: "Solve ~{5x/2} − 3 = 12~.", a: "x = 6", w: ["{5x/2} = 15", "5x = 30"] },
      { q: "The mean of x and 10 is 14. Write an equation and find x.", a: "x = 18", w: ["{x + 10/2} = 14", "x + 10 = 28"] },
      { q: "Show that x = −6 is the solution of ~{x/3} + 7 = 5~.", a: "−6 ÷ 3 + 7 = −2 + 7 = 5" }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M707.t = [
  ["Solve x − 6 = 9.", 15, "Add 6 to both sides.", ["x = 9 + 6", "x = 15"], { pre: "x =" }],
  ["Solve x + 8 = 13.", 5, "Subtract 8 from both sides.", ["x = 13 − 8", "x = 5"], { pre: "x =" }],
  ["Solve 6f = 42.", 7, "Divide both sides by 6.", ["f = 42 ÷ 6", "f = 7"], { pre: "f =" }],
  ["Solve ~{t/5} = 8~.", 40, "Multiply both sides by 5.", ["t = 8 × 5", "t = 40"], { pre: "t =" }],
  ["Solve 51 = k + 36.", 15, "Subtract 36 from both sides.", ["51 − 36 = k", "k = 15"], { pre: "k =" }],
  ["Solve 73 = 10y. Give your answer as a decimal.", 7.3, "Divide both sides by 10.", ["y = 73 ÷ 10", "y = 7.3"], { pre: "y =" }],
  ["Solve these equations.", [["a) 15 + x = −4", -19, { pre: "x =" }], ["b) ~{x/3} = −6~", -18, { pre: "x =" }]], "a) Subtract 15 from both sides.  b) Multiply both sides by 3.", ["a) x = −4 − 15 = **−19**", "b) x = −6 × 3 = **−18**"]]
];
NOTES.M707.g = [["To solve x + 5 = 12, [?subtract] 5 from both sides.", "To solve 3x = 12, [?divide] both sides by 3.", "Whatever you do to one side, you must do to the [?other] side."], ["add", "subtract", "multiply", "divide", "other"]];
NOTES.M634.t = [
  ["Solve 4x − 5 = 23.", 7, "Add 5 to both sides first.", ["4x = 28", "x = 7"], { pre: "x =" }],
  ["Solve 5w + 2 = 37.", 7, "Subtract 2 from both sides first.", ["5w = 35", "w = 7"], { pre: "w =" }],
  ["Solve 22 = 3r − 8.", 10, "Add 8 to both sides first.", ["30 = 3r", "r = 10"], { pre: "r =" }],
  ["Solve 69 = 4 + 10y. Give your answer as a decimal.", 6.5, "Subtract 4 from both sides, then divide by 10.", ["65 = 10y", "y = 6.5"], { pre: "y =" }],
  ["Solve 3x − 2 = −17.", -5, "Add 2 to both sides, then divide by 3.", ["3x = −15", "x = −5"], { pre: "x =" }],
  ["Solve 20 − 3y = 8.", 4, "Add 3y to both sides: 20 = 8 + 3y.", ["20 = 8 + 3y", "12 = 3y", "y = 4"], { pre: "y =" }]
];
NOTES.M634.g = [["To solve 2x + 3 = 11, first [?subtract] 3 from both sides: 2x = [?8].", "Then divide both sides by 2: x = [?4]."], ["add", "subtract", "8", "4"]];
NOTES.M647.t = [
  ["Solve ~{x/5} + 2 = 9~.", 35, "Subtract 2 first, then multiply by 5.", ["{x/5} = 7", "x = 35"], { pre: "x =" }],
  ["Solve ~{k/4} − 9 = −3~.", 24, "Add 9 first, then multiply by 4.", ["{k/4} = 6", "k = 24"], { pre: "k =" }],
  ["Solve ~7 = {n/3} − 5~.", 36, "Add 5 to both sides, then multiply by 3.", ["12 = {n/3}", "n = 36"], { pre: "n =" }],
  ["Solve ~11 − {y/3} = 5~.", 18, "Add {y/3} to both sides: 11 = 5 + {y/3}.", ["11 = 5 + {y/3}", "6 = {y/3}", "y = 18"], { pre: "y =" }],
  ["Solve ~{2f/3} + 4 = 14~.", 15, "Subtract 4, multiply by 3, then divide by 2.", ["{2f/3} = 10", "2f = 30", "f = 15"], { pre: "f =" }]
];
NOTES.M647.g = [["To solve {x/2} + 1 = 6, first subtract [?1].", "Then [?multiply] both sides by 2: x = [?10]."], ["1", "6", "multiply", "divide", "10"]];
})();
