// Year 9 Autumn: Linear inequalities. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { numberLine, svg, t, ln, poly } = window.D;
// nl(min, max, from, fromOpen, to, toOpen): number line with a shaded range. Use null for "goes on forever".
const nl = (min, max, a, aOpen, b, bOpen, label) => numberLine({ min, max, step: 1, u: 40,
  pts: [a != null ? { v: a, open: aOpen } : null, b != null ? { v: b, open: bOpen } : null].filter(Boolean), range: [a, b] }, label || "Number line");
const blank = (min, max) => numberLine({ min, max, step: 1, u: 40 }, `Blank number line from ${min} to ${max}`);

NOTES.U738 = {
  notes: [
    { h: "What an inequality means" },
    { p: "An inequality says one side is bigger or smaller than the other. Its solution is usually a whole **range** of numbers." },
    { table: { head: ["Symbol", "Meaning", "On a number line"], rows: [["<", "less than", "open circle ○"], ["≤", "less than or equal to", "filled circle ●"], [">", "greater than", "open circle ○"], ["≥", "greater than or equal to", "filled circle ●"]] } },
    { svg: nl(-1, 7, 3, true, null, false, "Number line showing x > 3: open circle at 3, arrow to the right."), cap: "x > 3: an open circle at 3 because 3 itself is not included." },
    { h: "Solving with the unknown on both sides" },
    { p: "Solve it just like an equation: do the same thing to both sides. Get the x terms on the side with **more** x's to keep them positive." },
    { ex: { q: "Solve 5x + 3 > 2x + 12.", w: ["Subtract 2x: 3x + 3 > 12", "Subtract 3: 3x > 9", "Divide by 3: **x > 3**"] } },
    { ex: { q: "Solve 7x − 4 ≤ 3x + 8 and show the solution on a number line.", svg: nl(-1, 6, null, false, 3, false, "Number line showing x ≤ 3: filled circle at 3, arrow to the left."),
      w: ["Subtract 3x: 4x − 4 ≤ 8", "Add 4: 4x ≤ 12", "Divide by 4: **x ≤ 3**"] } },
    { ex: { q: "Solve 2x + 9 < 5x − 6.", w: ["More x's on the right, so subtract 2x: 9 < 3x − 6", "Add 6: 15 < 3x", "Divide by 3: 5 < x, which is **x > 5**"] } },
    { h: "Multiplying or dividing by a negative" },
    { p: "If you multiply or divide both sides by a negative number, you must **reverse the inequality sign**. Check: 2 < 5, but −2 > −5." },
    { ex: { q: "Solve 3 − 2x > 11.", w: ["Subtract 3: −2x > 8", "Divide by −2 and reverse the sign: **x < −4**"] } },
    { tip: "Use an open circle for < and >, and a filled circle for ≤ and ≥. If you end with 5 < x, read it from the x side: x > 5." }
  ],
  sheet: {
    title: "Inequalities with Unknowns on Both Sides",
    intro: "Show every step.",
    toolkit: ["Do the same to both sides, like an equation", "× or ÷ by a negative → reverse the sign", "○ for < and >      ● for ≤ and ≥"],
    sections: [
      { name: "Section A – Fluency", note: "Solve:", cols: true, qs: [
        { q: "5x + 3 > 2x + 12", a: "x > 3" }, { q: "7x − 4 ≤ 3x + 8", a: "x ≤ 3" }, { q: "6x − 1 ≥ 2x + 11", a: "x ≥ 3" },
        { q: "2x + 9 < 5x − 6", a: "x > 5" }, { q: "4x + 7 < x + 1", a: "x < −2", w: ["3x < −6"] }, { q: "8x − 5 ≥ 3x + 20", a: "x ≥ 5" }
      ] },
      { name: "Section B – Solve and draw", note: "Solve each inequality and show it on the number line.", qs: [
        { q: "3x + 2 ≥ x + 8", svg: blank(-1, 7), a: "x ≥ 3", w: ["2x ≥ 6"], asvg: nl(-1, 7, 3, false, null, false) },
        { q: "9x − 4 < 4x + 6", svg: blank(-3, 5), a: "x < 2", w: ["5x < 10"], asvg: nl(-3, 5, null, false, 2, true) },
        { q: "x + 10 > 4x + 1", svg: blank(-1, 7), a: "x < 3", w: ["9 > 3x"], asvg: nl(-1, 7, null, false, 3, true) },
        { q: "3(x + 2) ≤ x + 4", svg: blank(-5, 3), a: "x ≤ −1", w: ["3x + 6 ≤ x + 4", "2x ≤ −2"], asvg: nl(-5, 3, null, false, -1, false) }
      ] },
      { name: "Section C – Brackets and fractions", cols: true, qs: [
        { q: "4(x − 1) > 2x + 6", a: "x > 5", w: ["4x − 4 > 2x + 6", "2x > 10"] },
        { q: "5(2x + 1) ≤ 3(x + 4)", a: "x ≤ 1", w: ["10x + 5 ≤ 3x + 12", "7x ≤ 7"] },
        { q: "{x/2} + 3 > x − 1", a: "x < 8", w: ["× 2: x + 6 > 2x − 2", "8 > x"] },
        { q: "{2x + 1/3} ≥ x − 2", a: "x ≤ 7", w: ["2x + 1 ≥ 3x − 6", "7 ≥ x"] }
      ] },
      { name: "Section D – Negatives and integers", qs: [
        { q: "Solve 3 − 2x > 11.", a: "x < −4", w: ["−2x > 8", "÷ −2 and reverse the sign"] },
        { q: "Solve 10 − 3x ≤ 2x − 5.", a: "x ≥ 3", w: ["15 ≤ 5x"] },
        { q: "Find the smallest integer that satisfies 7x − 3 > 4x + 8.", a: "4", w: ["3x > 11, x > 3.67"] },
        { q: "Find the smallest integer that satisfies 2(x + 5) < 6x − 3.", a: "4", w: ["2x + 10 < 6x − 3", "13 < 4x, so x > 3.25"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve 3 − 2x > 11.", lines: ["−2x > 8", "x > −4"], a: "x < −4", w: ["Dividing by −2 means the sign must be reversed"] },
        { q: "Show x ≥ 3 on a number line.", lines: ["Drew an open circle at 3 with an arrow to the right"], a: "Filled circle at 3", w: ["≥ includes 3, so the circle must be filled in"], asvg: nl(-1, 7, 3, false, null, false) }
      ] }
    ],
    ext: { qs: [
      { q: "Show that 5(x − 2) > 2(x + 4) gives x > 6.", a: "~3x > 18, so x > 6~", w: ["5x − 10 > 2x + 8"] },
      { q: "Find all the integers that satisfy both 3x + 1 > 7 and 2x − 1 ≤ x + 4.", a: "3, 4, 5", w: ["x > 2 and x ≤ 5"] },
      { q: "The perimeter of a rectangle with sides (x + 3) cm and (2x − 1) cm is more than 34 cm. Find the range of values of x.", a: "x > 5", w: ["2(x + 3) + 2(2x − 1) > 34", "6x + 4 > 34"] }
    ] }
  }
};

NOTES.U145 = {
  notes: [
    { h: "Two inequalities at once" },
    { p: "A double inequality gives a lower limit and an upper limit. −2 < x ≤ 3 means x is bigger than −2 **and** less than or equal to 3." },
    { svg: nl(-4, 5, -2, true, 3, false, "Number line showing −2 < x ≤ 3: open circle at −2, filled circle at 3, joined by a line."), cap: "−2 < x ≤ 3: open circle at −2, filled circle at 3, joined." },
    { h: "Listing integers" },
    { p: "Integers are whole numbers (including 0 and negatives). Look carefully at which ends are included." },
    { ex: { q: "List the integers that satisfy −2 < x ≤ 3.", w: ["−2 is not included, 3 is", "**−1, 0, 1, 2, 3**"] } },
    { h: "Solving a double inequality" },
    { p: "Do the same thing to **all three parts**." },
    { ex: { q: "Solve 5 < 2x + 1 ≤ 13.", w: ["Subtract 1 from all three parts: 4 < 2x ≤ 12", "Divide all three parts by 2: **2 < x ≤ 6**"] } },
    { ex: { q: "Solve −7 ≤ 3x − 1 < 8 and list the integer solutions.", w: ["Add 1: −6 ≤ 3x < 9", "Divide by 3: −2 ≤ x < 3", "Integers: **−2, −1, 0, 1, 2**"] } },
    { ex: { q: "Write down the inequality shown.", svg: nl(-3, 5, -1, false, 4, true, "Number line: filled circle at −1, open circle at 4, joined."), w: ["Filled at −1 (included), open at 4 (not included)", "**−1 ≤ x < 4**"] } },
    { tip: "Keep the smaller number on the left. 'x is between 2 and 6' should be written 2 < x < 6, not 6 < x < 2." }
  ],
  sheet: {
    title: "Double Inequalities",
    intro: "Show every step.",
    toolkit: ["a < x ≤ b: x is bigger than a AND at most b", "Solve: do the same to all three parts", "Integers: whole numbers, including 0 and negatives"],
    sections: [
      { name: "Section A – Fluency", note: "List the integers that satisfy each inequality.", cols: true, qs: [
        { q: "1 < x < 5", a: "2, 3, 4" }, { q: "−2 ≤ x < 2", a: "−2, −1, 0, 1" }, { q: "0 < x ≤ 4", a: "1, 2, 3, 4" },
        { q: "−3 < x ≤ 0", a: "−2, −1, 0" }, { q: "−5 ≤ x ≤ −2", a: "−5, −4, −3, −2" }, { q: "2.5 < x < 6.1", a: "3, 4, 5, 6" }
      ] },
      { name: "Section B – Read the number line", note: "Write down the inequality shown.", qs: [
        { svg: nl(-3, 5, -1, false, 4, true), a: "−1 ≤ x < 4" },
        { svg: nl(-4, 4, -3, true, 2, true), a: "−3 < x < 2" },
        { svg: nl(-1, 7, 0, true, 5, false), a: "0 < x ≤ 5" }
      ] },
      { name: "Section C – Solve", note: "Solve each double inequality.", cols: true, qs: [
        { q: "5 < 2x + 1 ≤ 13", a: "2 < x ≤ 6", w: ["4 < 2x ≤ 12"] },
        { q: "−7 ≤ 3x − 1 < 8", a: "−2 ≤ x < 3", w: ["−6 ≤ 3x < 9"] },
        { q: "3 < x + 5 < 10", a: "−2 < x < 5" },
        { q: "−4 ≤ {x/2} < 1", a: "−8 ≤ x < 2", w: ["× 2"] },
        { q: "1 < 4x − 7 ≤ 21", a: "2 < x ≤ 7", w: ["8 < 4x ≤ 28"] },
        { q: "−9 < 5x + 1 ≤ 11", a: "−2 < x ≤ 2", w: ["−10 < 5x ≤ 10"] }
      ] },
      { name: "Section D – Solve, draw and list", qs: [
        { q: "Solve 2 ≤ 3x − 4 < 14. Show the solution on the number line and list the integers.", svg: blank(-1, 7), a: "2 ≤ x < 6; integers 2, 3, 4, 5", w: ["6 ≤ 3x < 18"], asvg: nl(-1, 7, 2, false, 6, true) },
        { q: "n is an integer and −6 < 2n ≤ 4. Find all the values of n.", a: "−2, −1, 0, 1, 2", w: ["−3 < n ≤ 2"] },
        { q: "A number is more than 3 times 2 and at most 4 times 5. Write this as a double inequality.", a: "6 < x ≤ 20" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "List the integers for −2 < x ≤ 3.", lines: ["−2, −1, 0, 1, 2"], a: "−1, 0, 1, 2, 3", w: ["−2 is not included (<), but 3 is (≤)"] },
        { q: "Solve 5 < 2x + 1 ≤ 13.", lines: ["5 < 2x ≤ 12", "5 < x ≤ 6"], a: "2 < x ≤ 6", w: ["They only changed the middle and right. Do the same to all three parts"] }
      ] }
    ],
    ext: { qs: [
      { q: "Solve −1 < 5 − 2x ≤ 9.", a: "−2 ≤ x < 3", w: ["−6 < −2x ≤ 4", "÷ −2 and reverse both signs: 3 > x ≥ −2"] },
      { q: "Show that there are exactly 4 integers that satisfy 3 ≤ 2x − 1 < 11.", a: "~2 ≤ x < 6 → 2, 3, 4, 5~" },
      { q: "x is an integer with −3 ≤ x < 4 and y is an integer with −1 < y ≤ 2. Find the largest possible value of x − y.", a: "3", w: ["Largest x = 3, smallest y = 0", "3 − 0"] }
    ] }
  }
};

NOTES.U337 = {
  notes: [
    { h: "From words to an inequality" },
    { p: "Words like 'more than', 'at least', 'at most' and 'fewer than' tell you which sign to use." },
    { table: { head: ["Words", "Sign"], rows: [["more than, over, exceeds", ">"], ["at least, no less than, minimum", "≥"], ["less than, under, fewer than", "<"], ["at most, no more than, maximum", "≤"]] } },
    { steps: ["Choose a letter for the unknown.", "Write an expression for the quantity in the question.", "Use the correct sign to make an inequality.", "Solve it, then answer in context (whole numbers? money?)."] },
    { ex: { q: "Sam has £20. He buys a book for £8 and some pens at £1.50 each. How many pens can he buy at most?", w: ["Let n = number of pens: 8 + 1.5n ≤ 20", "1.5n ≤ 12, so n ≤ 8", "He can buy **at most 8 pens**"] } },
    { ex: { q: "The perimeter of this triangle is more than 40 cm. Find the range of values of x.",
      svg: (() => { let s = poly([[40, 150], [260, 150], [120, 30]]) + t(150, 168, "2x + 3", { size: 14 }) + t(62, 84, "x + 5", { size: 14, a: "end" }) + t(208, 84, "x + 4", { size: 14, a: "start" }); return svg(300, 180, s, "Triangle with sides 2x + 3, x + 5 and x + 4 centimetres.", 300); })(),
      w: ["(x + 5) + (x + 4) + (2x + 3) > 40", "4x + 12 > 40", "4x > 28, so **x > 7**"] } },
    { tip: "Check the answer makes sense. You can't buy 8.5 pens, so round to a whole number in the direction that still fits the rule." }
  ],
  sheet: {
    title: "Forming and Solving Inequalities",
    intro: "Write an inequality, solve it, then answer the question.",
    toolkit: ["more than >   at least ≥   less than <   at most ≤", "Form → solve → answer in context"],
    sections: [
      { name: "Section A – Fluency", note: "Write each sentence as an inequality.", cols: true, qs: [
        { q: "x is more than 7", a: "x > 7" }, { q: "y is at least 12", a: "y ≥ 12" }, { q: "n is no more than 30", a: "n ≤ 30" },
        { q: "3 times p is less than 18", a: "3p < 18" }, { q: "k add 4 is at most 10", a: "k + 4 ≤ 10" }, { q: "half of m exceeds 9", a: "{m/2} > 9" }
      ] },
      { name: "Section B – Shapes", note: "Write an inequality and solve it.", qs: [
        { q: "The perimeter of this triangle is more than 40 cm.", svg: (() => { let s = poly([[40, 150], [260, 150], [120, 30]]) + t(150, 168, "2x + 3", { size: 14 }) + t(62, 84, "x + 5", { size: 14, a: "end" }) + t(208, 84, "x + 4", { size: 14, a: "start" }); return svg(300, 180, s, "Triangle with sides 2x + 3, x + 5 and x + 4", 300); })(),
          a: "x > 7", w: ["4x + 12 > 40", "4x > 28"] },
        { q: "The area of this rectangle is at most 60 cm².", svg: (() => { let s = poly([[30, 20], [250, 20], [250, 110], [30, 110]]) + t(140, 128, "x + 2", { size: 14 }) + t(260, 65, "5", { size: 14, a: "start" }); return svg(290, 140, s, "Rectangle with length x + 2 and width 5", 290); })(),
          a: "x ≤ 10", w: ["5(x + 2) ≤ 60", "x + 2 ≤ 12"] },
        { q: "The perimeter of a square of side (3x − 2) cm is less than 52 cm.", a: "x < 5", w: ["4(3x − 2) < 52", "12x − 8 < 52", "12x < 60"] }
      ] },
      { name: "Section C – Problems", qs: [
        { q: "Sam has £20. He buys a book for £8 and some pens at £1.50 each. What is the greatest number of pens he can buy?", a: "8 pens", w: ["8 + 1.5n ≤ 20", "1.5n ≤ 12"] },
        { q: "A taxi charges £3 plus £2.20 per mile. Ali has £25. How many whole miles can he travel at most?", a: "10 miles", w: ["3 + 2.2m ≤ 25", "2.2m ≤ 22"] },
        { q: "A lift can carry at most 800 kg. A man of 85 kg gets in with boxes of 35 kg each. How many boxes can he take?", a: "20 boxes", w: ["85 + 35b ≤ 800", "35b ≤ 715, b ≤ 20.4"] },
        { q: "Mia thinks of a number, doubles it and subtracts 7. The answer is greater than the number plus 5. What can her number be?", a: "Any number greater than 12", w: ["2x − 7 > x + 5"] }
      ] },
      { name: "Section D – Two conditions", qs: [
        { q: "A school trip needs at least 30 but no more than 45 students. Coaches cost £15 per student. Write a double inequality for the total cost, C.", a: "450 ≤ C ≤ 675", w: ["30 × 15 = 450", "45 × 15 = 675"] },
        { q: "The angles of a triangle are x, x + 20° and y. The angle y is obtuse (more than 90°). Find the range of possible values of x.", a: "0 < x < 35", w: ["y = 180 − x − (x + 20) = 160 − 2x", "160 − 2x > 90", "70 > 2x, and x must be positive"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "'Ella needs at least 50 points.' Write this as an inequality.", lines: ["p > 50"], a: "p ≥ 50", w: ["'At least' includes 50, so use ≥"] },
        { q: "Pens cost £1.50. Tom has £10. How many can he buy?", lines: ["1.5n ≤ 10", "n ≤ 6.67", "He can buy 7 pens"], a: "6 pens", w: ["7 pens cost £10.50, which is too much. Round down"] }
      ] }
    ],
    ext: { qs: [
      { q: "The width of a rectangle is x cm and the length is 3 cm more than the width. The perimeter is at least 30 cm and less than 50 cm. Find the range of x.", a: "6 ≤ x < 11", w: ["P = 4x + 6", "30 ≤ 4x + 6 < 50", "24 ≤ 4x < 44"] },
      { q: "Show that if 3(n + 4) < 5n, then n > 6.", a: "~3n + 12 < 5n → 12 < 2n → n > 6~" },
      { q: "Tickets cost £12 for adults and £7 for children. A group of 3 adults and some children has at most £100 to spend. What is the largest number of children who can go?", a: "9 children", w: ["36 + 7c ≤ 100", "7c ≤ 64, c ≤ 9.14"] }
    ] }
  }
};
})();
