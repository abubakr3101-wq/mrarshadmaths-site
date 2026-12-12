// Year 7 Spring: Single brackets. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { shp } = window.Y7D;
const { t } = window.D;
// Rectangle split into two parts (area model). a = height label, parts = [[width, label], [width, label]].
const area = (h, parts, label) => { const W = parts[0][0] + parts[1][0]; return shp({ pts: [[0, 0], [W, 0], [W, h], [0, h]], u: 300 / W > 30 ? 30 : 300 / W, labs: [null, null, null, String(h)], segs: [{ a: [parts[0][0], 0], b: [parts[0][0], h], dash: true, w: 1.6 }], extra: (S) => t(S([parts[0][0] / 2, 0])[0], S([0, 0])[1] - 14, parts[0][1], { size: 17 }) + t(S([parts[0][0] + parts[1][0] / 2, 0])[0], S([0, 0])[1] - 14, parts[1][1], { size: 17 }) + t(S([parts[0][0] / 2, h / 2])[0], S([0, h / 2])[1], parts[0][2], { size: 17, b: true }) + t(S([parts[0][0] + parts[1][0] / 2, h / 2])[0], S([0, h / 2])[1], parts[1][2], { size: 17, b: true }) }, label); };

// ---------- M637 Using the distributive law ----------
NOTES.M637 = {
  notes: [
    { h: "The distributive law" },
    { key: ["a × (b + c) = a × b + a × c", "a × (b − c) = a × b − a × c"] },
    { ex: { q: "Work out 7 × 23 by partitioning.", svg: area(7, [[20, "20", "140"], [3, "3", "21"]], "A rectangle 7 tall split into widths 20 and 3, with areas 140 and 21."), w: ["7 × 23 = 7 × (20 + 3)", "= 7 × 20 + 7 × 3", "= 140 + 21 = **161**"] } },
    { h: "Taking out a common number" },
    { ex: { q: "Work out 8 × 17 + 8 × 3.", w: ["Both parts have × 8: 8 × (17 + 3)", "= 8 × 20 = **160**"] } },
    { ex: { q: "Work out 12 × 45 − 12 × 35.", w: ["12 × (45 − 35)", "= 12 × 10 = **120**"] } },
    { h: "Partitioning with subtraction" },
    { ex: { q: "Work out 6 × 98.", w: ["98 = 100 − 2", "6 × (100 − 2) = 600 − 12", "= **588**"] } },
    { tip: "Multiply the number outside by every part inside the bracket, not just the first part." }
  ],
  sheet: {
    title: "The Distributive Law",
    intro: "Split a number into easier parts, or take out a common number.",
    toolkit: ["a × (b + c) = a × b + a × c", "7 × 23 = 7 × 20 + 7 × 3      6 × 98 = 6 × 100 − 6 × 2"],
    sections: [
      { name: "Section A – Fluency", note: "Work out by partitioning.", cols: 2, qs: [
        { q: "4 × 26", a: "104", w: ["80 + 24"] }, { q: "6 × 43", a: "258", w: ["240 + 18"] }, { q: "9 × 31", a: "279", w: ["270 + 9"] },
        { q: "5 × 67", a: "335", w: ["300 + 35"] }, { q: "3 × 58", a: "174", w: ["150 + 24"] }, { q: "8 × 72", a: "576", w: ["560 + 16"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Partitioned", "Answer"], rows: [
        { cells: ["7 × 24", null, null], ans: [null, "7 × 20 + 7 × 4", "168"] },
        { cells: ["6 × 39", null, null], ans: [null, "6 × 40 − 6 × 1", "234"] },
        { cells: ["12 × 15", null, null], ans: [null, "12 × 10 + 12 × 5", "180"] },
        { cells: ["4 × 198", null, null], ans: [null, "4 × 200 − 4 × 2", "792"] }
      ] } },
      { name: "Section C – Applied", note: "Take out the common number, then work out.", cols: 2, qs: [
        { q: "9 × 13 + 9 × 7", a: "180", w: ["9 × 20"] }, { q: "15 × 6 + 15 × 4", a: "150", w: ["15 × 10"] }, { q: "23 × 7 + 23 × 3", a: "230", w: ["23 × 10"] },
        { q: "8 × 63 − 8 × 53", a: "80", w: ["8 × 10"] }, { q: "11 × 27 − 11 × 17", a: "110", w: ["11 × 10"] }, { q: "25 × 9 − 25 × 5", a: "100", w: ["25 × 4"] }
      ] },
      { name: "Section D – Harder", note: "Use subtraction to partition.", cols: 2, qs: [
        { q: "7 × 99", a: "693", w: ["700 − 7"] }, { q: "5 × 298", a: "1490", w: ["1500 − 10"] },
        { q: "9 × 49", a: "441", w: ["450 − 9"] }, { q: "12 × 19", a: "228", w: ["240 − 12"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 6 × 34.", lines: ["6 × 34 = 6 × 30 + 4 = 184"], a: "204", w: ["The 4 must be multiplied by 6 too: 180 + 24"] },
        { q: "Work out 5 × 47 + 5 × 3.", lines: ["5 × 47 + 5 × 3 = 5 × 47 + 3 = 238"], a: "250", w: ["Take out the 5 from both parts: 5 × (47 + 3) = 5 × 50"] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out 17 × 36 + 17 × 64.", a: "1700", w: ["17 × 100"] },
      { q: "Work out 99 × 45.", a: "4455", w: ["100 × 45 − 1 × 45 = 4500 − 45"] },
      { q: "Work out 46 × 13 − 36 × 13.", a: "130", w: ["(46 − 36) × 13 = 10 × 13"] },
      { q: "Work out 25 × 44 by writing 44 as 40 + 4.", a: "1100", w: ["25 × 40 + 25 × 4 = 1000 + 100"] }
    ] }
  }
};

// ---------- M237 Expanding single brackets ----------
NOTES.M237 = {
  notes: [
    { h: "Expanding" },
    { p: "To **expand** a bracket, multiply **every** term inside by the term outside." },
    { table: { head: ["×", "x", "+ 4"], rows: [["3", "3x", "+ 12"]] } },
    { ex: { q: "Expand 3(x + 4) and 5(x − 2).", w: ["3 × x + 3 × 4 = **3x + 12**", "5 × x − 5 × 2 = **5x − 10**"] } },
    { ex: { q: "Expand 4(2x + 3) and 2(3x − 5).", w: ["4 × 2x = 8x and 4 × 3 = 12: **8x + 12**", "2 × 3x = 6x and 2 × 5 = 10: **6x − 10**"] } },
    { ex: { q: "Expand 6(2 − 3x).", w: ["6 × 2 = 12 and 6 × 3x = 18x", "**12 − 18x**"] } },
    { h: "A letter outside" },
    { ex: { q: "Expand x(x + 5) and 2x(x + 3).", w: ["x × x = x²: **x² + 5x**", "2x × x = 2x²: **2x² + 6x**"] } },
    { h: "Two letters" },
    { ex: { q: "Expand 3(2a + b).", w: ["**6a + 3b**"] } },
    { tip: "Keep the sign in front of each term: 5(x − 2) is 5x − 10, not 5x + 10." }
  ],
  sheet: {
    title: "Expanding Single Brackets",
    intro: "Multiply every term inside the bracket by the term outside.",
    toolkit: ["3(x + 4) = 3x + 12      5(x − 2) = 5x − 10", "x(x + 5) = x² + 5x"],
    sections: [
      { name: "Section A – Fluency", note: "Expand.", cols: true, qs: [
        { q: "2(x + 5)", a: "2x + 10" }, { q: "4(x + 3)", a: "4x + 12" }, { q: "3(x − 6)", a: "3x − 18" }, { q: "7(x − 1)", a: "7x − 7" },
        { q: "5(2x + 1)", a: "10x + 5" }, { q: "3(4x − 2)", a: "12x − 6" }, { q: "2(5 − x)", a: "10 − 2x" }, { q: "6(1 − 2x)", a: "6 − 12x" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Expression", "Expanded"], rows: [
        { cells: ["8(y + 2)", null], ans: [null, "8y + 16"] },
        { cells: ["4(3a − 5)", null], ans: [null, "12a − 20"] },
        { cells: ["x(x + 7)", null], ans: [null, "x² + 7x"] },
        { cells: ["3x(x − 4)", null], ans: [null, "3x² − 12x"] },
        { cells: ["2(a + 3b)", null], ans: [null, "2a + 6b"] }
      ] } },
      { name: "Section C – Applied", note: "Expand.", cols: 2, qs: [
        { q: "x(x − 2)", a: "x² − 2x" }, { q: "y(y + 9)", a: "y² + 9y" }, { q: "2x(x + 5)", a: "2x² + 10x" },
        { q: "4y(2y − 1)", a: "8y² − 4y" }, { q: "5(2p + 3q)", a: "10p + 15q" }, { q: "3(4m − n)", a: "12m − 3n" }
      ] },
      { name: "Section D – Working backwards", note: "Fill in the box.", cols: 2, qs: [
        { q: "~□(x + 3) = 4x + 12~", a: "4" },
        { q: "~3(□ − 2) = 6x − 6~", a: "2x" },
        { q: "~x(x + □) = x² + 8x~", a: "8" },
        { q: "A rectangle is 5 cm wide and (x + 3) cm long. Write an expanded expression for its area.", a: "5x + 15", w: ["5(x + 3)"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Expand 3(x + 4).", lines: ["3(x + 4) = 3x + 4"], a: "3x + 12", w: ["The 4 must be multiplied by 3 too"] },
        { q: "Expand x(x − 5).", lines: ["x(x − 5) = x² − 5"], a: "x² − 5x", w: ["x × 5 = 5x"] }
      ] }
    ],
    ext: { qs: [
      { q: "Expand 2(3x + 4y − 1).", a: "6x + 8y − 2" },
      { q: "Expand −3(x − 4).", a: "−3x + 12", w: ["−3 × −4 = +12"] },
      { q: "Show that 4(2x + 3) = 8x + 12 is true when x = 2.", a: "4(2 × 2 + 3) = 4 × 7 = 28 and 8 × 2 + 12 = 28" },
      { q: "A rectangle has sides of (x + 2) cm and 3 cm. Write an expression for its perimeter, without brackets.", a: "2x + 10", w: ["2(x + 2 + 3) = 2(x + 5)"] }
    ] }
  }
};

// ---------- M792 Expanding and simplifying ----------
NOTES.M792 = {
  notes: [
    { h: "Expand, then collect like terms" },
    { ex: { q: "Simplify 3(x + 2) + 5.", w: ["3x + 6 + 5", "**3x + 11**"] } },
    { ex: { q: "Simplify 4(x + 1) + 2x.", w: ["4x + 4 + 2x", "**6x + 4**"] } },
    { h: "Two brackets" },
    { ex: { q: "Simplify 2(x + 3) + 3(x + 4).", w: ["2x + 6 + 3x + 12", "**5x + 18**"] } },
    { ex: { q: "Simplify 5(x + 2) + 2(x − 3).", w: ["5x + 10 + 2x − 6", "**7x + 4**"] } },
    { ex: { q: "Simplify 4(x + 3) − 2(x + 1).", w: ["4x + 12 − 2x − 2", "The − in front multiplies both terms: −2 × x and −2 × 1", "**2x + 10**"] } },
    { ex: { q: "Simplify x(x + 2) + 3(x + 1).", w: ["x² + 2x + 3x + 3", "**x² + 5x + 3**"] } },
    { tip: "When subtracting a bracket, the minus sign changes the sign of every term inside it." }
  ],
  sheet: {
    title: "Expanding and Simplifying",
    intro: "Expand each bracket, then collect the like terms.",
    toolkit: ["2(x + 3) + 3(x + 4) = 2x + 6 + 3x + 12 = 5x + 18", "−2(x + 1) = −2x − 2"],
    sections: [
      { name: "Section A – Fluency", note: "Expand and simplify.", cols: 2, qs: [
        { q: "2(x + 3) + 4", a: "2x + 10" }, { q: "3(x + 5) − 7", a: "3x + 8" }, { q: "4(x − 2) + 9", a: "4x + 1" },
        { q: "5(x + 1) + 2x", a: "7x + 5" }, { q: "3(2x + 1) − x", a: "5x + 3" }, { q: "6(x − 1) + 4x", a: "10x − 6" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Expression", "Expanded", "Simplified"], rows: [
        { cells: ["2(x + 4) + 3(x + 1)", null, null], ans: [null, "2x + 8 + 3x + 3", "5x + 11"] },
        { cells: ["4(x + 2) + 2(x − 3)", null, null], ans: [null, "4x + 8 + 2x − 6", "6x + 2"] },
        { cells: ["3(2x − 1) + 2(x − 5)", null, null], ans: [null, "6x − 3 + 2x − 10", "8x − 13"] },
        { cells: ["5(x + 3) − 2(x + 4)", null, null], ans: [null, "5x + 15 − 2x − 8", "3x + 7"] }
      ] } },
      { name: "Section C – Applied", note: "Expand and simplify.", cols: 2, qs: [
        { q: "3(a + 2) + 4(a + 1)", a: "7a + 10" }, { q: "2(3y + 1) + 5(y + 2)", a: "11y + 12" },
        { q: "6(x − 2) − 3(x − 1)", a: "3x − 9", w: ["6x − 12 − 3x + 3"] }, { q: "4(2x + 3) − 3(x + 2)", a: "5x + 6", w: ["8x + 12 − 3x − 6"] }
      ] },
      { name: "Section D – Harder", note: "Expand and simplify.", cols: 2, qs: [
        { q: "x(x + 3) + 2(x + 5)", a: "x² + 5x + 10" }, { q: "x(x − 4) + x(x + 1)", a: "2x² − 3x" },
        { q: "2x(x + 1) + 3(x² − 2)", a: "5x² + 2x − 6" }, { q: "a(a + 5) − 2(a + 3)", a: "a² + 3a − 6" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Simplify 5(x + 2) − 3(x + 1).", lines: ["5x + 10 − 3x + 3 = 2x + 13"], a: "2x + 7", w: ["−3 × +1 = −3, not +3", "5x + 10 − 3x − 3"] },
        { q: "Simplify 2(x + 3) + 4.", lines: ["2x + 3 + 4 = 2x + 7"], a: "2x + 10", w: ["The 3 must be multiplied by 2: 2x + 6 + 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that 3(x + 4) + 2(x − 1) = 5(x + 2).", a: "Both sides simplify to 5x + 10", w: ["3x + 12 + 2x − 2 = 5x + 10", "5x + 10"] },
      { q: "A triangle has sides 2(x + 1), 3(x − 1) and x + 5. Write a simplified expression for its perimeter.", a: "6x + 4", w: ["2x + 2 + 3x − 3 + x + 5"] },
      { q: "4(x + a) + b(x + 1) = 7x + 15. Find a and b.", a: "a = 3, b = 3", w: ["x terms: 4 + b = 7, so b = 3", "Numbers: 4a + 3 = 15, so a = 3"] },
      { q: "Simplify 3(2x + y) − 2(x − y).", a: "4x + 5y", w: ["6x + 3y − 2x + 2y"] }
    ] }
  }
};

// ---------- M100 Factorising into one bracket ----------
NOTES.M100 = {
  notes: [
    { h: "Factorising" },
    { p: "**Factorising** is the opposite of expanding. Find the highest common factor of the terms and write it outside the bracket." },
    { ex: { q: "Factorise 3x + 12.", w: ["3 is a factor of 3x and of 12", "3x = 3 × x and 12 = 3 × 4", "**3(x + 4)**"] } },
    { ex: { q: "Factorise 5x + 5.", w: ["5x = 5 × x and 5 = 5 × 1", "**5(x + 1)**"] } },
    { ex: { q: "Factorise 6x + 9.", w: ["The HCF of 6 and 9 is 3", "**3(2x + 3)**"] } },
    { ex: { q: "Factorise fully 12x + 18.", w: ["2(6x + 9) is not fully factorised: 6 and 9 still share 3", "The HCF of 12 and 18 is 6", "**6(2x + 3)**"] } },
    { h: "A letter as a common factor" },
    { ex: { q: "Factorise x² + 7x and 6x² + 9x.", w: ["x² = x × x and 7x = 7 × x: **x(x + 7)**", "HCF of 6x² and 9x is 3x: **3x(2x + 3)**"] } },
    { tip: "Check by expanding your answer. You should get back to where you started." }
  ],
  sheet: {
    title: "Factorising into One Bracket",
    intro: "Take out the highest common factor. Check by expanding.",
    toolkit: ["12x + 18 = 6(2x + 3)", "x² + 7x = x(x + 7)      Check: expand to get back"],
    sections: [
      { name: "Section A – Fluency", note: "Factorise fully.", cols: true, qs: [
        { q: "2x + 8", a: "2(x + 4)" }, { q: "5x + 20", a: "5(x + 4)" }, { q: "7x − 21", a: "7(x − 3)" }, { q: "4x + 4", a: "4(x + 1)" },
        { q: "9x − 9", a: "9(x − 1)" }, { q: "6x + 10", a: "2(3x + 5)" }, { q: "10x − 15", a: "5(2x − 3)" }, { q: "8x + 12", a: "4(2x + 3)" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Expression", "HCF of the terms", "Factorised fully"], rows: [
        { cells: ["12x + 18", null, null], ans: [null, "6", "6(2x + 3)"] },
        { cells: ["20y − 30", null, null], ans: [null, "10", "10(2y − 3)"] },
        { cells: ["16a + 24", null, null], ans: [null, "8", "8(2a + 3)"] },
        { cells: ["x² + 5x", null, null], ans: [null, "x", "x(x + 5)"] },
        { cells: ["4x² + 6x", null, null], ans: [null, "2x", "2x(2x + 3)"] }
      ] } },
      { name: "Section C – Applied", note: "Factorise fully.", cols: 2, qs: [
        { q: "y² − 3y", a: "y(y − 3)" }, { q: "x² + x", a: "x(x + 1)" }, { q: "3x² + 12x", a: "3x(x + 4)" }, { q: "10p² − 15p", a: "5p(2p − 3)" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Fill in the boxes: ~6x + 15 = 3(□ + □)~", a: "2x and 5" },
        { q: "Is 4(3x + 2) the correct factorisation of 12x + 8? Show how you know.", a: "Yes: 4 × 3x = 12x and 4 × 2 = 8" },
        { q: "Factorise 14 + 21x.", a: "7(2 + 3x)" },
        { q: "Factorise 18x − 27.", a: "9(2x − 3)" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Factorise 12x + 16 fully.", lines: ["2(6x + 8)"], a: "4(3x + 4)", w: ["6 and 8 still have a common factor of 2, so it is not fully factorised", "The HCF of 12 and 16 is 4"] },
        { q: "Factorise x² + 4x.", lines: ["x(x + 4x)"], a: "x(x + 4)", w: ["Expanding x(x + 4x) gives x² + 4x², which is wrong"] }
      ] }
    ],
    ext: { qs: [
      { q: "Factorise 6ab + 9a.", a: "3a(2b + 3)" },
      { q: "A rectangle has an area of (8x + 20) cm². Its width is 4 cm. Write an expression for its length.", a: "(2x + 5) cm", w: ["8x + 20 = 4(2x + 5)"] },
      { q: "Factorise 15x² − 20x fully.", a: "5x(3x − 4)" },
      { q: "Explain why 2x + 7 cannot be factorised.", a: "2 and 7 have no common factor other than 1" }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M637.t = [
  ["Work out 6 × 34 by partitioning.", 204, "6 × 34 = 6 × 30 + 6 × 4.", ["6 × (30 + 4) = 6 × 30 + 6 × 4", "= 180 + 24 = 204"], { svg: area(6, [[30, "30", "?"], [4, "4", "?"]], "A rectangle 6 tall split into widths 30 and 4.") }],
  ["Work out 9 × 16 + 9 × 4.", 180, "Both parts have × 9: 9 × (16 + 4).", ["9 × (16 + 4)", "= 9 × 20 = 180"]],
  ["Work out 15 × 37 − 15 × 27.", 150, "Both parts have × 15: 15 × (37 − 27).", ["15 × (37 − 27)", "= 15 × 10 = 150"]],
  ["Work out 7 × 99.", 693, "99 = 100 − 1.", ["7 × (100 − 1) = 700 − 7", "= 693"]]
];
NOTES.M637.g = [["4 × 23 = 4 × 20 + 4 × [?3] = [?92]", "5 × 98 = 5 × 100 − 5 × [?2]"], null, "Split the number into tens and ones, or into a round number take away a small number."];
NOTES.M237.t = [
  ["Expand:", [["a) 4(x + 5)", { alg: "4x + 20" }], ["b) 6(x − 3)", { alg: "6x − 18" }]], "Multiply the number outside by each term inside.", ["4 × x + 4 × 5 = **4x + 20**", "6 × x − 6 × 3 = **6x − 18**"]],
  ["Expand:", [["a) 3(2x + 5)", { alg: "6x + 15" }], ["b) 5(4x − 1)", { alg: "20x − 5" }]], "3 × 2x = 6x.", ["3 × 2x = 6x and 3 × 5 = 15: **6x + 15**", "5 × 4x = 20x and 5 × 1 = 5: **20x − 5**"]],
  ["Expand 4(3 − 2x).", { alg: "12 − 8x" }, "4 × 3 = 12 and 4 × 2x = 8x. Keep the minus sign.", ["12 − 8x"]],
  ["Expand:", [["a) x(x + 4)", { alg: "x² + 4x" }], ["b) 3x(x + 2)", { alg: "3x² + 6x" }]], "x × x = x².", ["x × x = x²: **x² + 4x**", "3x × x = 3x²: **3x² + 6x**"]],
  ["Expand 5(a + 2b).", { alg: "5a + 10b" }, "Multiply both terms by 5.", ["5a + 10b"]]
];
NOTES.M237.g = [["To expand a bracket, multiply [?every|each] term inside by the term outside.", "2(x + 7) = 2x + [?14]", "3(x − 4) = 3x [?−|-] 12"], ["every", "+", "−", "14"]];
NOTES.M792.t = [
  ["Simplify 4(x + 3) + 2.", { alg: "4x + 14" }, "Expand, then add the numbers.", ["4x + 12 + 2", "4x + 14"]],
  ["Simplify 3(x + 2) + 5x.", { alg: "8x + 6" }, "Expand, then collect the x terms.", ["3x + 6 + 5x", "8x + 6"]],
  ["Simplify 3(x + 1) + 2(x + 5).", { alg: "5x + 13" }, "Expand both brackets, then collect like terms.", ["3x + 3 + 2x + 10", "5x + 13"]],
  ["Simplify 4(x + 3) + 3(x − 2).", { alg: "7x + 6" }, "3(x − 2) = 3x − 6.", ["4x + 12 + 3x − 6", "7x + 6"]],
  ["Simplify 5(x + 2) − 3(x + 1).", { alg: "2x + 7" }, "The − in front multiplies both terms: −3 × x and −3 × 1.", ["5x + 10 − 3x − 3", "2x + 7"]],
  ["Simplify x(x + 4) + 2(x + 3).", { alg: "x² + 6x + 6" }, "x × x = x².", ["x² + 4x + 2x + 6", "x² + 6x + 6"]]
];
NOTES.M792.g = [["First [?expand] the brackets, then collect like terms.", "−2(x + 1) = −2x [?−|-] 2"], ["expand", "factorise", "+", "−"]];
NOTES.M100.t = [
  ["Factorise 4x + 20.", { fac: "4(x + 5)" }, "4 is a factor of 4x and of 20.", ["4x = 4 × x and 20 = 4 × 5", "4(x + 5)"]],
  ["Factorise 7x + 7.", { fac: "7(x + 1)" }, "7 = 7 × 1.", ["7(x + 1)"]],
  ["Factorise 10x + 15.", { fac: "5(2x + 3)" }, "The HCF of 10 and 15 is 5.", ["5(2x + 3)"]],
  ["Factorise fully 16x + 24.", { fac: "8(2x + 3)" }, "The HCF of 16 and 24 is 8.", ["The HCF of 16 and 24 is 8", "8(2x + 3)"]],
  ["Factorise:", [["a) x² + 9x", { fac: "x(x + 9)" }], ["b) 4x² + 10x", { fac: "2x(2x + 5)" }]], "x is a factor of x² and of 9x. For b), the HCF of 4x² and 10x is 2x.", ["**x(x + 9)**", "**2x(2x + 5)**"]]
];
NOTES.M100.g = [["Factorising is the opposite of [?expanding|expand].", "6x + 8 = [?2](3x + 4)", "To factorise fully, take out the [?highest] common factor."], ["expanding", "highest", "lowest", "2"]];
})();
