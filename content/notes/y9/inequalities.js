// Year 9 Autumn: Linear inequalities. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { numberLine, svg, t, poly, rectDim, cards } = window.D;
// nl(min, max, from, fromOpen, to, toOpen): number line with a shaded range. Use null for "goes on forever".
const nl = (min, max, a, aOpen, b, bOpen, label) => numberLine({ min, max, step: 1, u: 40,
  pts: [a != null ? { v: a, open: aOpen } : null, b != null ? { v: b, open: bOpen } : null].filter(Boolean), range: [a, b] }, label || "Number line");
const blank = (min, max) => numberLine({ min, max, step: 1, u: 40 }, `Blank number line from ${min} to ${max}`);
const big = x => x.replace('class="dg"', 'class="dg big"');

// Triangle with a label on each side: [base, left, right].
function tri(labs, label) {
  const A = [70, 190], B = [330, 190], C = [200, 30];
  let s = poly([A, B, C], { fill: "rgba(29,78,216,0.10)" });
  s += t(200, 212, labs[0], { size: 16 }) + t(120, 102, labs[1], { size: 16, a: "end" }) + t(280, 102, labs[2], { size: 16, a: "start" });
  return big(svg(400, 224, s, label, 400));
}

NOTES.U738 = {
  notes: [
    { h: "What an inequality means" },
    { p: "An inequality says one side is bigger or smaller than the other. Its solution is usually a whole **range** of numbers." },
    { table: { head: ["Symbol", "Meaning", "On a number line"], rows: [["<", "less than", "open circle ○"], ["≤", "less than or equal to", "filled circle ●"], [">", "greater than", "open circle ○"], ["≥", "greater than or equal to", "filled circle ●"]] } },
    { svg: nl(-1, 7, 3, true, null, false, "Number line showing x > 3: open circle at 3, arrow to the right."), cap: "x > 3: an open circle at 3 because 3 itself is not included." },
    { h: "Unknown on both sides" },
    { p: "Solve it like an equation: do the same to both sides. Collect the letter on the side with **more** of it, so the letter term stays positive." },
    { ex: { q: "Solve 6x > 5x + 9.", w: ["Subtract 5x from both sides", "**x > 9**"] } },
    { ex: { q: "Solve 7a ≥ 24 − 5a.", w: ["Add 5a: 12a ≥ 24", "Divide by 12: **a ≥ 2**"] } },
    { ex: { q: "Solve 5x < 2x − 12.", w: ["Subtract 2x: 3x < −12", "Divide by 3: **x < −4**"] } },
    { h: "When the bigger letter term is on the right" },
    { ex: { q: "Solve 4y + 18 > 7y.", w: ["Subtract 4y: 18 > 3y", "Divide by 3: 6 > y", "Read it from the y side: **y < 6**"] } },
    { ex: { q: "Solve 6k − 10 ≤ 8k.", w: ["Subtract 6k: −10 ≤ 2k", "Divide by 2: −5 ≤ k, so **k ≥ −5**"] } },
    { h: "Numbers on both sides" },
    { ex: { q: "Solve 9p + 4 < 3p + 40.", w: ["Subtract 3p: 6p + 4 < 40", "Subtract 4: 6p < 36", "**p < 6**"] } },
    { ex: { q: "Solve 7n + 3 ≤ 21 − 3n.", w: ["Add 3n: 10n + 3 ≤ 21", "Subtract 3: 10n ≤ 18", "**n ≤ 1.8**"] } },
    { ex: { q: "Solve 5w + 14 < 9w − 6 and show it on a number line.", svg: nl(1, 9, 5, true, null, false, "Number line showing w > 5: open circle at 5, arrow to the right."), w: ["Subtract 5w: 14 < 4w − 6", "Add 6: 20 < 4w", "Divide by 4: 5 < w, so **w > 5**"] } },
    { tip: "If you ever multiply or divide both sides by a negative number, you must reverse the inequality sign. Keeping the letter term positive avoids this." }
  ],
  sheet: {
    title: "Inequalities with Unknowns on Both Sides",
    intro: "Show every step.",
    toolkit: ["Do the same to both sides, like an equation", "Collect the letter on the side with more of it", "○ for < and >      ● for ≤ and ≥"],
    sections: [
      { name: "Section A – Fluency", note: "Solve:", cols: true, qs: [
        { q: "8x > 7x + 6", a: "x > 6" },
        { q: "10y ≤ 9y − 4", a: "y ≤ −4" },
        { q: "7a ≥ 30 − 3a", a: "a ≥ 3", w: ["10a ≥ 30"] },
        { q: "9b < 4b − 35", a: "b < −7", w: ["5b < −35"] },
        { q: "6c + 24 > 10c", a: "c < 6", w: ["24 > 4c"] },
        { q: "3d − 18 ≤ 5d", a: "d ≥ −9", w: ["−18 ≤ 2d"] },
        { q: "7m + 3 < 3m + 31", a: "m < 7", w: ["4m < 28"] },
        { q: "5n − 2 ≥ 26 − 2n", a: "n ≥ 4", w: ["7n ≥ 28"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Inequality", "After collecting the letter", "Solution"], rows: [
        { cells: ["6p + 5 ≤ 23 − 4p", null, null], ans: [null, "10p + 5 ≤ 23", "p ≤ 1.8"] },
        { cells: ["9q − 7 > 3q + 8", null, null], ans: [null, "6q − 7 > 8", "q > 2.5"] },
        { cells: ["2r + 13 ≥ 6r − 3", null, null], ans: [null, "13 ≥ 4r − 3", "r ≤ 4"] },
        { cells: ["3s − 20 < 8s + 15", null, null], ans: [null, "−20 < 5s + 15", "s > −7"] },
        { cells: ["8t + 1 > 12t − 11", null, null], ans: [null, "1 > 4t − 11", "t < 3"] }
      ] } },
      { name: "Section C – Solve and draw", note: "Solve each inequality and show it on the number line.", qs: [
        { q: "5x + 4 > 2x + 13", svg: blank(-1, 7), a: "x > 3", w: ["3x > 9"], asvg: nl(-1, 7, 3, true, null, false) },
        { q: "4x − 3 ≤ 9 + x", svg: blank(-1, 7), a: "x ≤ 4", w: ["3x ≤ 12"], asvg: nl(-1, 7, null, false, 4, false) },
        { q: "2x + 1 < 5x + 7", svg: blank(-5, 3), a: "x > −2", w: ["1 < 3x + 7", "−6 < 3x"], asvg: nl(-5, 3, -2, true, null, false) }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "The solution of 5x + k > 2x + 20 is x > 4. Find the value of k.", a: "k = 8", w: ["3x > 20 − k", "So 3 × 4 = 20 − k, which gives k = 8"] },
        { q: "Write an inequality with x on both sides whose solution is x ≤ −2.", a: "For example 3x ≤ x − 4", w: ["Check: 2x ≤ −4, so x ≤ −2"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve 4y + 18 > 7y.", lines: ["−3y > −18", "y > 6"], a: "y < 6", w: ["Dividing by −3 means the sign must be reversed", "Better: subtract 4y to get 18 > 3y"] },
        { q: "Solve 6w + 7 ≤ 32 − 4w.", lines: ["2w + 7 ≤ 32", "2w ≤ 25", "w ≤ 12.5"], a: "w ≤ 2.5", w: ["To remove −4w you add 4w: 10w + 7 ≤ 32", "10w ≤ 25"] }
      ] }
    ],
    ext: { qs: [
      { q: "The length of this rectangle is greater than its width. The perimeter is less than 100 cm. x is a whole number. Find x.", svg: rectDim({ w: 240, h: 120, top: "(5x − 4) cm", side: "(2x + 11) cm" }, "A rectangle with length (5x − 4) cm and width (2x + 11) cm."), a: "x = 6", w: ["5x − 4 > 2x + 11, so 3x > 15 and x > 5", "2(5x − 4) + 2(2x + 11) < 100, so 14x + 14 < 100 and x < 6.14…", "The only whole number is 6"] },
      { q: "Ali has more marbles than Ben. Ben has at least one marble. Find all the whole numbers that x could be.", svg: cards([{ title: "Ali", lines: ["4x + 7 marbles"] }, { title: "Ben", lines: ["6x − 9 marbles"] }], { bw: 180 }, "Ali has 4x + 7 marbles. Ben has 6x − 9 marbles."), a: "2, 3, 4, 5, 6, 7", w: ["4x + 7 > 6x − 9, so 16 > 2x and x < 8", "6x − 9 ≥ 1, so 6x ≥ 10 and x ≥ 1.67"] },
      { q: "The number line shows the solution of 7x − 3 ≥ 4x + k. Find the value of k.", svg: nl(-4, 3, -1, false, null, false, "Number line showing x ≥ −1: filled circle at −1, arrow to the right."), a: "k = −6", w: ["3x ≥ k + 3", "x ≥ −1, so 3 × (−1) = k + 3", "−3 = k + 3"] }
    ] }
  }
};

NOTES.U145 = {
  notes: [
    { h: "Two inequalities at once" },
    { p: "A **double inequality** gives a lower limit and an upper limit. −2 < x ≤ 3 means x is bigger than −2 **and** at most 3." },
    { ex: { q: "Write down the inequality shown.", svg: nl(-4, 5, -2, true, 3, false, "Number line from −2 (open circle) to 3 (filled circle)."), w: ["Open circle at −2: x > −2", "Filled circle at 3: x ≤ 3", "**−2 < x ≤ 3**"] } },
    { ex: { q: "Write down the inequality shown.", svg: nl(-3, 4, -1.5, false, 2.5, true, "Number line from −1.5 (filled circle) to 2.5 (open circle)."), w: ["The circles are halfway between whole numbers", "**−1.5 ≤ x < 2.5**"] } },
    { ex: { q: "Draw 1 < x ≤ 4 on a number line.", svg: nl(-1, 6, 1, true, 4, false, "Number line from 1 (open circle) to 4 (filled circle)."), w: ["Open circle at 1, filled circle at 4, line joining them"] } },
    { h: "Solving double inequalities" },
    { p: "Do the same thing to **all three parts**." },
    { ex: { q: "Solve 6 ≤ 3x < 15.", w: ["Divide all three parts by 3", "**2 ≤ x < 5**"] } },
    { ex: { q: "Solve 4 < x − 6 ≤ 11.", w: ["Add 6 to all three parts", "**10 < x ≤ 17**"] } },
    { ex: { q: "Solve 9 ≤ 4x + 1 < 29.", w: ["Subtract 1: 8 ≤ 4x < 28", "Divide by 4: **2 ≤ x < 7**"] } },
    { ex: { q: "List the integers that satisfy −7 < 3x + 5 ≤ 14.", w: ["Subtract 5: −12 < 3x ≤ 9", "Divide by 3: −4 < x ≤ 3", "**−3, −2, −1, 0, 1, 2, 3**"] } },
    { ex: { q: "Solve 2 < {x + 4/3} < 5.", w: ["Multiply all parts by 3: 6 < x + 4 < 15", "Subtract 4: **2 < x < 11**"] } },
    { tip: "When listing integers, check each end: < leaves the end number out, ≤ keeps it in." }
  ],
  sheet: {
    title: "Double Inequalities",
    intro: "Do the same to all three parts.",
    toolkit: ["○ not included (< or >)   ● included (≤ or ≥)", "Do the same to all three parts", "Integers: whole numbers, including 0 and negatives"],
    sections: [
      { name: "Section A – Read the number line", note: "Write down the inequality shown.", qs: [
        { q: "", svg: nl(-4, 4, -2, true, 3, false, "Number line from −2 (open) to 3 (filled)."), a: "−2 < x ≤ 3" },
        { q: "", svg: nl(0, 8, 1, false, 6, false, "Number line from 1 (filled) to 6 (filled)."), a: "1 ≤ x ≤ 6" },
        { q: "", svg: nl(-4, 4, -2.5, false, 1.5, true, "Number line from −2.5 (filled) to 1.5 (open)."), a: "−2.5 ≤ x < 1.5" },
        { q: "", svg: nl(-6, 2, -4.5, true, -0.5, true, "Number line from −4.5 (open) to −0.5 (open)."), a: "−4.5 < x < −0.5" }
      ] },
      { name: "Section B – Draw", note: "Show each inequality on the number line.", qs: [
        { q: "3 < x ≤ 7", svg: blank(0, 8), a: "See the number line", asvg: nl(0, 8, 3, true, 7, false) },
        { q: "−3.5 ≤ x < 1.5", svg: blank(-5, 3), a: "See the number line", asvg: nl(-5, 3, -3.5, false, 1.5, true) }
      ] },
      { name: "Section C – Solve", note: "Solve:", cols: true, qs: [
        { q: "12 ≤ 4x < 28", a: "3 ≤ x < 7" },
        { q: "−10 < 5x ≤ 15", a: "−2 < x ≤ 3" },
        { q: "6 < x − 9 < 20", a: "15 < x < 29" },
        { q: "14 ≤ x + 5 ≤ 31", a: "9 ≤ x ≤ 26" },
        { q: "11 < 3x + 2 ≤ 29", a: "3 < x ≤ 9", w: ["9 < 3x ≤ 27"] },
        { q: "−1 ≤ 4x − 9 < 15", a: "2 ≤ x < 6", w: ["8 ≤ 4x < 24"] },
        { q: "3 < {x − 5/2} < 8", a: "11 < x < 21", w: ["6 < x − 5 < 16"] },
        { q: "2 ≤ {x + 7/4} ≤ 6", a: "1 ≤ x ≤ 17", w: ["8 ≤ x + 7 ≤ 24"] }
      ] },
      { name: "Section D – Integer solutions", note: "List the integers that satisfy each inequality.", qs: [
        { q: "9 < 2x + 3 ≤ 17", a: "4, 5, 6, 7", w: ["6 < 2x ≤ 14", "3 < x ≤ 7"] },
        { q: "−11 ≤ 5x + 4 < 19", a: "−3, −2, −1, 0, 1, 2", w: ["−15 ≤ 5x < 15", "−3 ≤ x < 3"] },
        { q: "−8 < 6x − 2 ≤ 22", a: "0, 1, 2, 3, 4", w: ["−6 < 6x ≤ 24", "−1 < x ≤ 4"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve 8 < 2x + 4 ≤ 16.", lines: ["4 < 2x ≤ 16", "2 < x ≤ 8"], a: "2 < x ≤ 6", w: ["4 must be subtracted from all three parts: 4 < 2x ≤ 12"] },
        { q: "List the integers that satisfy −2 < x ≤ 3.", lines: ["−2, −1, 0, 1, 2"], a: "−1, 0, 1, 2, 3", w: ["< means −2 is not included", "≤ means 3 is included"] }
      ] }
    ],
    ext: { qs: [
      { q: "The area of this rectangle is more than 25 cm² and less than 65 cm². Find the range of values of x, and list the whole numbers x could be.", svg: rectDim({ w: 250, h: 90, top: "(2x − 3) cm", side: "5 cm" }, "A rectangle (2x − 3) cm by 5 cm."), a: "4 < x < 8, so 5, 6 or 7", w: ["25 < 5(2x − 3) < 65", "5 < 2x − 3 < 13", "8 < 2x < 16"] },
      { q: "The number line shows the solution of a ≤ 3x + 2 < b. Find the values of a and b.", svg: nl(-3, 6, -1, false, 4, true, "Number line from −1 (filled circle) to 4 (open circle)."), a: "a = −1, b = 14", w: ["The solution is −1 ≤ x < 4", "3 × (−1) + 2 = −1", "3 × 4 + 2 = 14"] },
      { q: "The perimeter of this triangle is at least 22 cm and less than 50 cm. Find the range of values of x, and the number of whole number values x could be.", svg: tri(["(2x − 1) cm", "x cm", "(x + 3) cm"], "A triangle with sides x cm, (x + 3) cm and (2x − 1) cm."), a: "5 ≤ x < 12, so 7 whole numbers", w: ["Perimeter = 4x + 2", "22 ≤ 4x + 2 < 50", "20 ≤ 4x < 48", "x = 5, 6, 7, 8, 9, 10, 11"] }
    ] }
  }
};

NOTES.U337 = {
  notes: [
    { h: "Writing an inequality from words" },
    { table: { head: ["Words", "Symbol"], rows: [["more than, greater than", ">"], ["less than, fewer than", "<"], ["at least, no less than", "≥"], ["at most, no more than", "≤"]] } },
    { ex: { q: "When 17 is subtracted from a number y, the result is less than 30. Write and solve an inequality.", w: ["y − 17 < 30", "Add 17: **y < 47**"] } },
    { ex: { q: "A rectangle has length 6 cm and width w cm. Its area is at least 48 cm². Find the possible values of w.", svg: rectDim({ w: 200, h: 120, top: "6 cm", side: "w cm" }, "A rectangle 6 cm by w cm."), w: ["Area = 6w, so 6w ≥ 48", "Divide by 6: **w ≥ 8**"] } },
    { ex: { q: "c sweets are shared equally among 6 children. Each child gets more than 9 sweets. Write and solve an inequality for c.", w: ["c ÷ 6 > 9", "Multiply by 6: **c > 54**"] } },
    { h: "Two-step inequalities" },
    { ex: { q: "A temperature of t °C is tripled. It then falls by 5 °C. It is now more than 19 °C. Find the possible values of t.", w: ["3t − 5 > 19", "3t > 24", "**t > 8**"] } },
    { ex: { q: "Amir thinks of a number n. He adds 4 to a third of his number. The result is at most 13. Find the possible values of n.", w: ["n ÷ 3 + 4 ≤ 13", "n ÷ 3 ≤ 9", "**n ≤ 27**"] } },
    { h: "Finding the smallest value" },
    { ex: { q: "A rectangle has length 10 cm and width x cm. Its perimeter is at most 4x cm. Find the smallest possible width.", svg: rectDim({ w: 220, h: 110, top: "10 cm", side: "x cm" }, "A rectangle 10 cm by x cm."), w: ["2(10 + x) ≤ 4x", "20 + 2x ≤ 4x", "20 ≤ 2x, so x ≥ 10", "Smallest width: **10 cm**"] } },
    { ex: { q: "Leo has saved £250 and adds £45 each month. Mia has saved £400 and adds £30 each month. After how many months will Leo first have more than Mia?", w: ["250 + 45m > 400 + 30m", "15m > 150, so m > 10", "m must be a whole number of months: **11 months**"] } },
    { tip: "Read the question again at the end. If it asks for a number of months or people, give a whole number that fits the inequality." }
  ],
  sheet: {
    title: "Forming and Solving Inequalities",
    intro: "Write an inequality, then solve it.",
    toolkit: ["more than >   less than <", "at least ≥   at most ≤", "Answer the question: whole numbers where needed"],
    sections: [
      { name: "Section A – One step", note: "Write an inequality and solve it.", qs: [
        { q: "When 18 is added to a number x, the total is greater than 51.", a: "x + 18 > 51, so x > 33" },
        { q: "When 24 is subtracted from a number y, the result is less than 40.", a: "y − 24 < 40, so y < 64" },
        { q: "A rectangle has length 8 cm and width w cm. Its area is at least 56 cm². Find the possible values of w.", svg: rectDim({ w: 200, h: 110, top: "8 cm", side: "w cm" }, "A rectangle 8 cm by w cm."), a: "8w ≥ 56, so w ≥ 7" },
        { q: "p pencils are shared equally among 5 people. Each person gets more than 12 pencils.", a: "p ÷ 5 > 12, so p > 60" }
      ] },
      { name: "Section B – Two steps", note: "Write an inequality and solve it.", qs: [
        { q: "Sam thinks of a number n. He doubles it and adds 7. The result is more than 31.", a: "2n + 7 > 31, so n > 12" },
        { q: "A temperature of t °C is doubled and then falls by 4 °C. It is now less than 18 °C.", a: "2t − 4 < 18, so t < 11" },
        { q: "Zara takes a fifth of her number m and subtracts 3. The result is at least 6.", a: "m ÷ 5 − 3 ≥ 6, so m ≥ 45" },
        { q: "Kai adds 9 to a quarter of his number k. The result is at most 15.", a: "k ÷ 4 + 9 ≤ 15, so k ≤ 24" }
      ] },
      { name: "Section C – Complete the table", table: { head: ["Words", "Inequality", "Solution"], rows: [
        { cells: ["x plus 12 is less than 30", null, null], ans: [null, "x + 12 < 30", "x < 18"] },
        { cells: ["5 lots of y is at least 45", null, null], ans: [null, "5y ≥ 45", "y ≥ 9"] },
        { cells: ["n divided by 3 is more than 7", null, null], ans: [null, "n ÷ 3 > 7", "n > 21"] },
        { cells: ["4 times t, minus 6, is at most 22", null, null], ans: [null, "4t − 6 ≤ 22", "t ≤ 7"] }
      ] } },
      { name: "Section D – Smallest values", qs: [
        { q: "A rectangle has length 12 cm and width x cm. Its perimeter is at most 5x cm. Find the smallest possible width.", svg: rectDim({ w: 230, h: 100, top: "12 cm", side: "x cm" }, "A rectangle 12 cm by x cm."), a: "8 cm", w: ["2(12 + x) ≤ 5x", "24 + 2x ≤ 5x, so 24 ≤ 3x"] },
        { q: "A triangle has one side of 15 cm. The other two sides are each x cm. Its perimeter is at most 4x cm. Find the smallest possible value of x.", svg: tri(["15 cm", "x cm", "x cm"], "A triangle with sides 15 cm, x cm and x cm."), a: "7.5 cm", w: ["15 + 2x ≤ 4x", "15 ≤ 2x"] },
        { q: "Ella has saved £320 and adds £50 each month. Finn has saved £500 and adds £35 each month. What is the smallest number of months before Ella has more than Finn?", a: "13 months", w: ["320 + 50m > 500 + 35m", "15m > 180, so m > 12"] },
        { q: "Phone plan A costs £15 plus £2 per GB of data. Plan B costs £27 plus £0.50 per GB. What is the smallest whole number of GB for which plan B is cheaper?", a: "9 GB", w: ["27 + 0.5g < 15 + 2g", "12 < 1.5g, so g > 8"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "c stamps are shared equally among 8 people. Each person gets more than 10 stamps. Find the possible values of c.", lines: ["c ÷ 8 > 10", "c > 1.25"], a: "c > 80", w: ["To undo ÷ 8 you multiply by 8, not divide"] },
        { q: "Ella's savings: 15m > 180, so m > 12. How many months does she need?", lines: ["12 months"], a: "13 months", w: ["m must be more than 12, so 12 months is not enough"] }
      ] }
    ],
    ext: { qs: [
      { q: "The perimeter of the rectangle is greater than the perimeter of the equilateral triangle. Find the smallest whole number value of x.", svg: rectDim({ w: 220, h: 70, top: "(2x + 1) cm", side: "3 cm" }, "A rectangle (2x + 1) cm by 3 cm.") + tri(["(x + 4) cm", "", ""], "An equilateral triangle with sides (x + 4) cm."), a: "x = 5", w: ["Rectangle: 2(2x + 1) + 6 = 4x + 8", "Triangle: 3(x + 4) = 3x + 12", "4x + 8 > 3x + 12, so x > 4"] },
      { q: "Gia starts with £120 and saves £25 each week. Hal starts with £300 and spends £20 each week. After how many weeks will Gia first have more money than Hal?", svg: cards([{ title: "Gia", lines: ["starts with £120", "saves £25 a week"] }, { title: "Hal", lines: ["starts with £300", "spends £20 a week"] }], { bw: 190 }, "Gia starts with £120 and saves £25 a week. Hal starts with £300 and spends £20 a week."), a: "5 weeks", w: ["120 + 25w > 300 − 20w", "45w > 180, so w > 4"] },
      { q: "For which journey lengths is taxi A cheaper than taxi B?", svg: cards([{ title: "Taxi A", lines: ["£3.00 to start", "£1.60 per km"] }, { title: "Taxi B", lines: ["£5.40 to start", "£1.20 per km"] }], { bw: 180 }, "Taxi A: £3.00 to start and £1.60 per km. Taxi B: £5.40 to start and £1.20 per km."), a: "Journeys shorter than 6 km", w: ["3 + 1.6d < 5.4 + 1.2d", "0.4d < 2.4, so d < 6"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9IN = { nl, blank, tri };
const IQ = a => ({ kind: "ineq", ans: a, label: "Your answer (like x > 4)", keys: ["≤", "≥"] });
NOTES.U738.t = [
  ["Solve 8x > 7x + 5.", IQ("x > 5"), "Subtract 7x from both sides.", ["Subtract 7x", "x > 5"]],
  ["Solve 5a ≥ 36 − 4a.", IQ("a ≥ 4"), "Add 4a to both sides.", ["Add 4a: 9a ≥ 36", "Divide by 9: a ≥ 4"]],
  ["Solve 6x < 2x − 20.", IQ("x < -5"), "Subtract 2x from both sides.", ["Subtract 2x: 4x < −20", "Divide by 4: x < −5"]],
  ["Solve 3y + 28 > 7y.", IQ("y < 7"), "Subtract 3y, then read it from the y side.", ["Subtract 3y: 28 > 4y", "Divide by 4: 7 > y", "y < 7"]],
  ["Solve 5k − 12 ≤ 8k.", IQ("k ≥ -4"), "Subtract 5k from both sides.", ["Subtract 5k: −12 ≤ 3k", "Divide by 3: −4 ≤ k, so k ≥ −4"]],
  ["Solve 8p + 5 < 2p + 41.", IQ("p < 6"), "Subtract 2p, then subtract 5.", ["Subtract 2p: 6p + 5 < 41", "Subtract 5: 6p < 36", "p < 6"]],
  ["Solve 6n + 4 ≤ 25 − 4n.", IQ("n ≤ 2.1"), "Add 4n first.", ["Add 4n: 10n + 4 ≤ 25", "Subtract 4: 10n ≤ 21", "n ≤ 2.1"]],
  ["Solve 3w + 17 < 7w − 7.", IQ("w > 6"), "Subtract 3w, then add 7.", ["Subtract 3w: 17 < 4w − 7", "Add 7: 24 < 4w", "Divide by 4: 6 < w, so w > 6"]]
];
NOTES.U738.g = [["If you multiply or divide both sides by a [?negative] number, you must reverse the inequality sign.", "8 > y is the same as y [?<] 8."], ["negative", "positive", "<", ">"]];
const OF = (at, open) => [`Circle at ${at}`, { pick: ["Open circle", "Filled circle"], i: open ? 0 : 1 }];
NOTES.U145.t = [
  ["Write down the inequality shown.", IQ("-3 ≤ x < 2"), "Filled circle: included. Open circle: not included.", ["Filled circle at −3: x ≥ −3", "Open circle at 2: x < 2", "−3 ≤ x < 2"], { svg: nl(-5, 4, -3, false, 2, true, "Number line from −3 (filled circle) to 2 (open circle).") }],
  ["Write down the inequality shown.", IQ("-2.5 < x ≤ 1.5"), "The circles are halfway between whole numbers.", ["Open circle at −2.5, filled circle at 1.5", "−2.5 < x ≤ 1.5"], { svg: nl(-4, 3, -2.5, true, 1.5, false, "Number line from −2.5 (open circle) to 1.5 (filled circle).") }],
  ["You draw −2 ≤ x < 3 on a number line. What goes at −2 and at 3?", [OF("−2", false), OF("3", true)], "≤ includes the number, < does not.", ["Filled circle at −2", "Open circle at 3", "A line joining them"]],
  ["Solve 8 ≤ 4x < 20.", IQ("2 ≤ x < 5"), "Divide all three parts by 4.", ["Divide all three parts by 4", "2 ≤ x < 5"]],
  ["Solve 3 < x − 5 ≤ 9.", IQ("8 < x ≤ 14"), "Add 5 to all three parts.", ["Add 5 to all three parts", "8 < x ≤ 14"]],
  ["Solve 11 ≤ 3x + 2 < 26.", IQ("3 ≤ x < 8"), "Subtract 2, then divide by 3.", ["Subtract 2: 9 ≤ 3x < 24", "Divide by 3: 3 ≤ x < 8"]],
  ["List the integers that satisfy −9 < 2x − 3 ≤ 5.", { set: "−2, −1, 0, 1, 2, 3, 4" }, "Add 3, then divide by 2.", ["Add 3: −6 < 2x ≤ 8", "Divide by 2: −3 < x ≤ 4", "−2, −1, 0, 1, 2, 3, 4"], { label: "Integers (like 1, 2, 3)" }],
  ["Solve 1 < {x − 2/4} < 3.", IQ("6 < x < 14"), "Multiply all parts by 4 first.", ["Multiply by 4: 4 < x − 2 < 12", "Add 2: 6 < x < 14"]]
];
NOTES.U145.g = [["In a double inequality, do the same thing to all [?three] parts.", "−4 < x ≤ 3 includes [?3] but not −4."], ["three", "two", "3", "−4"]];
NOTES.U337.t = [
  ["When 12 is subtracted from a number y, the result is more than 25. Write and solve an inequality.", IQ("y > 37"), "y − 12 > 25.", ["y − 12 > 25", "Add 12: y > 37"]],
  ["A rectangle has length 7 cm and width w cm. Its area is at least 56 cm². Find the possible values of w.", IQ("w ≥ 8"), "Area = 7w.", ["7w ≥ 56", "Divide by 7: w ≥ 8"], { svg: rectDim({ w: 210, h: 110, top: "7 cm", side: "w cm" }, "A rectangle 7 cm by w cm.") }],
  ["p pencils are shared equally among 5 pupils. Each pupil gets fewer than 8 pencils. Write and solve an inequality for p.", IQ("p < 40"), "p ÷ 5 < 8.", ["p ÷ 5 < 8", "Multiply by 5: p < 40"]],
  ["A number t is doubled, then 7 is subtracted. The result is more than 15. Find the possible values of t.", IQ("t > 11"), "2t − 7 > 15.", ["2t − 7 > 15", "2t > 22", "t > 11"]],
  ["Zara thinks of a number n. She adds 6 to a quarter of her number. The result is at most 10. Find the possible values of n.", IQ("n ≤ 16"), "n ÷ 4 + 6 ≤ 10.", ["n ÷ 4 + 6 ≤ 10", "n ÷ 4 ≤ 4", "n ≤ 16"]],
  ["A rectangle has length 12 cm and width x cm. Its perimeter is at most 5x cm. Find the smallest possible width.", 8, "2(12 + x) ≤ 5x.", ["2(12 + x) ≤ 5x", "24 + 2x ≤ 5x", "24 ≤ 3x, so x ≥ 8", "Smallest width: 8 cm"], { svg: rectDim({ w: 240, h: 160, top: "12 cm", side: "x cm" }, "A rectangle 12 cm by x cm."), u: "cm" }],
  ["Sam has saved £180 and adds £25 each week. Tom has saved £300 and adds £15 each week. After how many weeks will Sam first have more than Tom?", 13, "180 + 25w > 300 + 15w.", ["180 + 25w > 300 + 15w", "10w > 120, so w > 12", "A whole number of weeks: 13 weeks"], { u: "weeks" }]
];
NOTES.U337.g = [["\"At least\" means [?≥|>=] and \"at most\" means [?≤|<=]."], ["≥", "≤", ">", "<"]];
})();
