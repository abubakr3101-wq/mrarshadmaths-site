// Year 7 Autumn: Substitution. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;

// ---------- M417 Substituting into expressions with one operation ----------
NOTES.M417 = {
  notes: [
    { h: "Substitution" },
    { p: "To **substitute**, replace the letter with its number, then work out the answer." },
    { ex: { q: "When g = 5, work out 2 + g and g + 8.", w: ["2 + g = 2 + 5 = **7**", "g + 8 = 5 + 8 = **13**"] } },
    { ex: { q: "When k = 8, work out k − 2 and 18 − k.", w: ["k − 2 = 8 − 2 = **6**", "18 − k = 18 − 8 = **10**"] } },
    { h: "Multiplying and dividing" },
    { ex: { q: "What is the value of 4h when h = 7?", w: ["4h means 4 × h", "4 × 7 = **28**"] } },
    { ex: { q: "Work out the value of ~{g/3}~ when g = 18.", w: ["~{g/3}~ means g ÷ 3", "18 ÷ 3 = **6**"] } },
    { tip: "4h means 4 × h. When h = 7, 4h is 28, not 47." }
  ],
  sheet: {
    title: "Substituting with One Operation",
    intro: "Replace the letter with its number.",
    toolkit: ["3a = 3 × a      {a/2} = a ÷ 2"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the value of each expression when a = 6.", cols: true, qs: [
        { q: "a + 4", a: "10" },
        { q: "12 − a", a: "6" },
        { q: "a − 1", a: "5" },
        { q: "3a", a: "18" },
        { q: "{a/2}", a: "3" },
        { q: "5 + a", a: "11" },
        { q: "10a", a: "60" },
        { q: "{30/a}", a: "5" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Expression", "m = 3", "m = 10"], rows: [
        { cells: ["m + 7", null, null], ans: [null, "10", "17"] },
        { cells: ["20 − m", null, null], ans: [null, "17", "10"] },
        { cells: ["4m", null, null], ans: [null, "12", "40"] },
        { cells: ["{30/m}", null, null], ans: [null, "10", "3"] },
        { cells: ["m − 3", null, null], ans: [null, "0", "7"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A pack holds n pencils. There are 5 packs, so 5n pencils. How many pencils are there when n = 12?", a: "60" },
        { q: "Tom is t years old. His sister is t − 3 years old. How old is his sister when t = 15?", a: "12" },
        { q: "A pizza has s slices shared by 4 people. Each person gets ~{s/4}~ slices. How many each when s = 12?", a: "3" },
        { q: "When p = 14, work out p + 15,  p − 8,  ~{p/2}~  and 2p.", a: "29,  6,  7,  28" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "When y = 4, which expression has the biggest value?  y + 10,  3y,  20 − y,  ~{40/y}~", a: "20 − y", w: ["14, 12, 16, 10"] },
        { q: "Find a value of n that makes 5n bigger than n + 20.", a: "Any number bigger than 5, for example n = 6 (30 > 26)" },
        { q: "When w = 0.5, work out 4w and w + 2.5.", a: "2 and 3" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find 5h when h = 3.", lines: ["5h = 53"], a: "15", w: ["5h means 5 × h = 5 × 3"] },
        { q: "Find ~{f/3}~ when f = 12.", lines: ["{f/3} = 36"], a: "4", w: ["{f/3} means f ÷ 3, not f × 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "When n = −3, work out n + 7,  2n  and  5 − n.", a: "4,  −6,  8" },
      { q: "When w = 0.5, work out ~{w/5}~.", a: "0.1" },
      { q: "When a = 7, show that 3a has the same value as a + a + a.", a: "3a = 21 and 7 + 7 + 7 = 21" },
      { q: "When k = 12, find two pairs of expressions with the same value:  k + 12,  2k,  ~{k/2}~,  k − 6", a: "k + 12 and 2k (both 24); {k/2} and k − 6 (both 6)" }
    ] }
  }
};

// ---------- M327 Substituting into expressions with multiple operations ----------
NOTES.M327 = {
  notes: [
    { h: "More than one operation" },
    { p: "Substitute, then use the order of operations: brackets, indices, × and ÷, then + and −." },
    { ex: { q: "Work out the value of 4 + 3y when y = 5.", w: ["3y = 3 × 5 = 15", "4 + 15 = **19**"] } },
    { ex: { q: "What is the value of 3y − 2 when y = 7?", w: ["3 × 7 = 21", "21 − 2 = **19**"] } },
    { ex: { q: "What is the value of ~{h/3} + 5~ when h = 12?", w: ["12 ÷ 3 = 4", "4 + 5 = **9**"] } },
    { h: "Squares and brackets" },
    { ex: { q: "What is the value of 3 + b² when b = 4?", w: ["b² = 4 × 4 = 16", "3 + 16 = **19**"] } },
    { ex: { q: "Find the value of 5(12 − 4d) when d = 2.", w: ["Brackets first: 12 − 4 × 2 = 12 − 8 = 4", "5 × 4 = **20**"] } },
    { tip: "Do the × before the +: 4 + 3y when y = 5 is 4 + 15, not 7 × 5." }
  ],
  sheet: {
    title: "Substituting with Several Operations",
    intro: "Substitute, then follow the order of operations.",
    toolkit: ["2x + 3 when x = 4: 2 × 4 + 3 = 11", "x² = x × x      3(x + 2) = 3 × (x + 2)"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the value of each expression when x = 4.", cols: true, qs: [
        { q: "2x + 3", a: "11" },
        { q: "5x − 1", a: "19" },
        { q: "10 − 2x", a: "2" },
        { q: "~{x/2} + 7~", a: "9" },
        { q: "x² + 1", a: "17" },
        { q: "3(x + 2)", a: "18" },
        { q: "4x + x", a: "20" },
        { q: "20 − x²", a: "4" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Expression", "y = 2", "y = 5"], rows: [
        { cells: ["3y + 1", null, null], ans: [null, "7", "16"] },
        { cells: ["4y − 3", null, null], ans: [null, "5", "17"] },
        { cells: ["y² + y", null, null], ans: [null, "6", "30"] },
        { cells: ["2(y + 4)", null, null], ans: [null, "12", "18"] },
        { cells: ["~{10/y} + 1~", null, null], ans: [null, "6", "3"] }
      ] } },
      { name: "Section C – Two letters", note: "Work out the value when p = 6 and q = 2.", cols: 2, qs: [
        { q: "p + 3q", a: "12" },
        { q: "pq", a: "12" },
        { q: "{p/q}", a: "3" },
        { q: "p² − q²", a: "32", w: ["36 − 4"] },
        { q: "2(p − q)", a: "8" },
        { q: "5q − p", a: "4" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Find the value of 7(9 − 2c) when c = 3.", a: "21", w: ["9 − 6 = 3", "7 × 3"] },
        { q: "Find the value of 4 + a² when a = 6.", a: "40" },
        { q: "Which whole number x makes 3x + 4 equal to 19?", a: "5" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find 3 + b² when b = 4.", lines: ["3 + 4 = 7", "7² = 49"], a: "19", w: ["Only b is squared: 4² = 16", "3 + 16"] },
        { q: "Find 2x + 5 when x = 3.", lines: ["2x = 23", "23 + 5 = 28"], a: "11", w: ["2x means 2 × 3 = 6"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find a² + b² when a = 3 and b = −2.", a: "13", w: ["9 + 4"] },
      { q: "Find n² − 2n + 1 when n = 5.", a: "16", w: ["25 − 10 + 1"] },
      { q: "Find 4(x + 1.5) when x = 0.5.", a: "8" },
      { q: "Show that 2(n + 3) and 2n + 6 have the same value when n = 7.", a: "2(7 + 3) = 20 and 2 × 7 + 6 = 20" }
    ] }
  }
};

// ---------- M208 Substituting into algebraic formulae ----------
NOTES.M208 = {
  notes: [
    { h: "Formulae" },
    { p: "A **formula** is a rule linking letters, such as d = 17 − 5c. Substitute the values you know to find the one you don't." },
    { ex: { q: "d = 17 − 5c. Find the value of d when c = 3.", w: ["d = 17 − 5 × 3 = 17 − 15", "**d = 2**"] } },
    { h: "Two values" },
    { ex: { q: "v = u + 10t. Find v when u = 8 and t = 12.", w: ["v = 8 + 10 × 12 = 8 + 120", "**v = 128**"] } },
    { ex: { q: "~m = n + {t/3}~. Find m when n = −8 and t = 9.", w: ["m = −8 + 9 ÷ 3 = −8 + 3", "**m = −5**"] } },
    { h: "Decimals and brackets" },
    { ex: { q: "a = 3(2.5 + b). Find a when b = 4.5.", w: ["a = 3 × (2.5 + 4.5) = 3 × 7", "**a = 21**"] } },
    { h: "Negative numbers and squares" },
    { ex: { q: "y = 21 + x². Find y when x = −4.", w: ["x² = (−4)² = 16", "y = 21 + 16", "**y = 37**"] } },
    { tip: "Put a negative number in brackets before you square it: (−4)² = 16." }
  ],
  sheet: {
    title: "Substituting into Formulae",
    intro: "Write the formula with the numbers in, then work it out.",
    toolkit: ["Substitute, then follow the order of operations", "(−3)² = 9"],
    sections: [
      { name: "Section A – Fluency", cols: 2, qs: [
        { q: "P = 4s. Find P when s = 7.", a: "P = 28" },
        { q: "A = lw. Find A when l = 9 and w = 5.", a: "A = 45" },
        { q: "y = 3x + 2. Find y when x = 6.", a: "y = 20" },
        { q: "k = 20 − 3m. Find k when m = 4.", a: "k = 8" },
        { q: "~T = {d/4}~. Find T when d = 36.", a: "T = 9" },
        { q: "v = u + at. Find v when u = 2, a = 3 and t = 5.", a: "v = 17" }
      ] },
      { name: "Section B – Complete the table", note: "Use the formula w = 2x − y.", table: { head: ["x", "y", "w"], rows: [
        { cells: ["5", "3", null], ans: [null, null, "7"] },
        { cells: ["10", "4", null], ans: [null, null, "16"] },
        { cells: ["−2", "1", null], ans: [null, null, "−5"] },
        { cells: ["0.5", "0.5", null], ans: [null, null, "0.5"] },
        { cells: ["3", "−4", null], ans: [null, null, "10"] }
      ] } },
      { name: "Section C – Decimals and negatives", cols: 2, qs: [
        { q: "c = 4(1.5 + d). Find c when d = 3.5.", a: "c = 20" },
        { q: "p = 5(q − 2.4). Find p when q = 3.", a: "p = 3", w: ["5 × 0.6"] },
        { q: "y = x² + 10. Find y when x = −3.", a: "y = 19" },
        { q: "~r = p + {q/2}~. Find r when p = −10 and q = 8.", a: "r = −6" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "F = 1.8C + 32. Find F when C = 25.", a: "F = 77", w: ["1.8 × 25 = 45"] },
        { q: "~A = {1/2}bh~. Find A when b = 8 and h = 5.", a: "A = 20" },
        { q: "y = 5 − x². Find y when x = −2.", a: "y = 1" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "y = 14 + x². Find y when x = −3.", lines: ["(−3)² = −9", "y = 14 − 9 = 5"], a: "y = 23", w: ["(−3)² = −3 × −3 = 9"] },
        { q: "v = u + 10t. Find v when u = 13 and t = 11.", lines: ["v = 13 + 10 + 11 = 34"], a: "v = 123", w: ["10t means 10 × t = 110"] }
      ] }
    ],
    ext: { qs: [
      { q: "s = ut + 5t². Find s when u = 3 and t = 2.", a: "s = 26", w: ["6 + 5 × 4"] },
      { q: "E = mc². Find E when m = 2 and c = 3.", a: "E = 18", w: ["Only c is squared: 2 × 9"] },
      { q: "y = 3(x − 1)². Find y when x = −1.", a: "y = 12", w: ["(−2)² = 4", "3 × 4"] },
      { q: "Show that when a = 4 and b = −1, a² − b² has the same value as (a + b)(a − b).", a: "16 − 1 = 15, and 3 × 5 = 15" }
    ] }
  }
};

// ---------- M979 Substituting into real-life formulae ----------
NOTES.M979 = {
  notes: [
    { h: "Formulae in words" },
    { ex: { q: "Minutes = 60 × number of hours. How many minutes are there in 9 hours?", w: ["60 × 9", "**540 minutes**"] } },
    { ex: { q: "Area of a rectangle = length × width. Find the area of a rectangle 11 cm long and 4 cm wide.", w: ["11 × 4", "**44 cm²**"] } },
    { h: "Two-step formulae" },
    { ex: { q: "Hiring a car costs £25 per day plus a £40 booking fee. Cost = 25 × days + 40. Find the cost for 7 days.", w: ["25 × 7 = 175", "175 + 40 = **£215**"] } },
    { ex: { q: "Prize money P = 12q − 20, where q is the number of correct answers. Find the prize for 30 correct answers.", w: ["12 × 30 = 360", "360 − 20 = **£340**"] } },
    { h: "Formulae with brackets" },
    { ex: { q: "Distance ~= ({u + v/2}) × t~. A train slows from u = 10 m/s to v = 4 m/s in t = 5 seconds. Find the distance.", w: ["(10 + 4) ÷ 2 = 7", "7 × 5 = **35 m**"] } },
    { tip: "Write the formula out with the numbers in before you start working it out." }
  ],
  sheet: {
    title: "Substituting into Real-Life Formulae",
    intro: "Read the formula carefully, then substitute.",
    toolkit: ["Write the formula, put the numbers in, then calculate", "Remember the order of operations"],
    sections: [
      { name: "Section A – Fluency", qs: [
        { q: "Days = 7 × number of weeks. How many days are there in 6 weeks?", a: "42" },
        { q: "Pence = 100 × pounds. How many pence are there in £3.50?", a: "350p" },
        { q: "Perimeter of a square = 4 × length of a side. Find the perimeter when the side is 9 cm.", a: "36 cm" },
        { q: "Seconds = 60 × minutes. How many seconds are there in 12 minutes?", a: "720" }
      ] },
      { name: "Section B – Complete the table", note: "A taxi costs £3 plus £2 per mile.  Cost = 3 + 2 × miles.", table: { head: ["Miles", "Cost (£)"], rows: [
        { cells: ["1", null], ans: [null, "5"] },
        { cells: ["4", null], ans: [null, "11"] },
        { cells: ["10", null], ans: [null, "23"] },
        { cells: ["2.5", null], ans: [null, "8"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A plumber charges £45 to come out plus £30 per hour. Find the cost of a 3-hour job.", a: "£135" },
        { q: "Cooking time = 20 minutes per kg + 30 minutes. Find the cooking time for a 4 kg turkey.", a: "110 minutes (1 hour 50 minutes)" },
        { q: "Prize money P = 12q − 20. Find the prize for 45 correct answers.", a: "£520" },
        { q: "Cost of a party = £8 per child + £50. Find the cost for 15 children.", a: "£170" }
      ] },
      { name: "Section D – Harder", note: "Distance ~= ({u + v/2}) × t~", qs: [
        { q: "Find the distance when u = 0, v = 12 and t = 8.", a: "48 m", w: ["(0 + 12) ÷ 2 = 6", "6 × 8"] },
        { q: "Find the distance when u = 15, v = 5 and t = 4.", a: "40 m" },
        { q: "A taxi costs £3 plus £2 per mile. A journey cost £19. How many miles was it?", a: "8 miles", w: ["19 − 3 = 16", "16 ÷ 2"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Cost = 20 × days + 30. Find the cost for 9 days.", lines: ["20 × 9 = 180", "180 × 30 = 5400", "£5400"], a: "£210", w: ["The formula says + 30, not × 30"] },
        { q: "Area = length × width. Find the area of a rectangle 6 cm by 4 cm.", lines: ["6 + 4 = 10 cm²"], a: "24 cm²", w: ["The numbers should be multiplied"] }
      ] }
    ],
    ext: { qs: [
      { q: "F = 1.8C + 32 changes °C to °F. Water boils at 100°C. What is this in °F?", a: "212°F" },
      { q: "A phone plan costs £8 per month plus 5p per text. Find the cost of a month with 120 texts.", a: "£14", w: ["120 × 5p = 600p = £6"] },
      { q: "The area of a trapezium is ~A = ({a + b/2}) × h~. Find A when a = 5, b = 9 and h = 4.", a: "28" },
      { q: "Firm A charges £20 per day plus £30. Firm B charges £25 per day. Which is cheaper for 5 days?", a: "Firm B", w: ["A: 20 × 5 + 30 = £130", "B: 25 × 5 = £125"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M417.t = [
  ["When g = 6, work out:", [["a) 4 + g", 10], ["b) g + 9", 15]], "Swap g for 6.", ["4 + 6 = **10**", "6 + 9 = **15**"]],
  ["When k = 9, work out:", [["a) k − 4", 5], ["b) 20 − k", 11]], "Swap k for 9.", ["9 − 4 = **5**", "20 − 9 = **11**"]],
  ["What is the value of 5h when h = 6?", 30, "5h means 5 × h.", ["5 × 6 = 30"]],
  ["Work out the value of ~{g/4}~ when g = 28.", 7, "{g/4} means g ÷ 4.", ["28 ÷ 4 = 7"]]
];
NOTES.M417.g = [["3m means 3 [?×|times|multiplied by] m.", "When m = 5, 3m = [?15].", "When m = 5, m + 3 = [?8]."], ["×", "+", "15", "35"]];
NOTES.M327.t = [
  ["Work out the value of 2 + 4y when y = 3.", 14, "Multiply first: 4y = 4 × 3.", ["4 × 3 = 12", "2 + 12 = 14"]],
  ["What is the value of 5y − 3 when y = 4?", 17, "5 × 4 first, then subtract 3.", ["5 × 4 = 20", "20 − 3 = 17"]],
  ["What is the value of ~{h/4} + 6~ when h = 20?", 11, "Divide first: 20 ÷ 4.", ["20 ÷ 4 = 5", "5 + 6 = 11"]],
  ["What is the value of 7 + b² when b = 5?", 32, "b² = 5 × 5.", ["5 × 5 = 25", "7 + 25 = 32"]],
  ["Find the value of 3(10 − 2d) when d = 4.", 6, "Brackets first: 10 − 2 × 4.", ["10 − 8 = 2", "3 × 2 = 6"]]
];
NOTES.M327.g = [["When a = 4, 2a + 1 = [?9].", "When a = 4, a² = [?16].", "Always do × before [?+|addition|adding]."], ["+", "16", "8", "9"]];
NOTES.M208.t = [
  ["d = 20 − 3c. Find the value of d when c = 4.", 8, "Swap c for 4: 20 − 3 × 4.", ["d = 20 − 12", "d = 8"], { pre: "d =" }],
  ["v = u + 5t. Find v when u = 6 and t = 9.", 51, "v = 6 + 5 × 9.", ["v = 6 + 45", "v = 51"], { pre: "v =" }],
  ["~m = n + {t/2}~. Find m when n = −10 and t = 8.", -6, "m = −10 + 8 ÷ 2.", ["m = −10 + 4", "m = −6"], { pre: "m =" }],
  ["a = 4(1.5 + b). Find a when b = 3.5.", 20, "Brackets first: 1.5 + 3.5.", ["a = 4 × 5", "a = 20"], { pre: "a =" }],
  ["y = 30 + x². Find y when x = −3.", 39, "(−3)² = 9, not −9.", ["x² = (−3)² = 9", "y = 30 + 9", "y = 39"], { pre: "y =" }]
];
NOTES.M208.g = [["When x = −5, x² = [?25].", "In p = 2q + 1, when q = 3, p = [?7]."], null, "Put the numbers in place of the letters, then use the order of operations."];
NOTES.M979.t = [
  ["Seconds = 60 × number of minutes. How many seconds are there in 7 minutes?", 420, "Work out 60 × 7.", ["60 × 7", "420 seconds"], { u: "seconds" }],
  ["Area of a rectangle = length × width. Find the area of a rectangle 9 cm long and 6 cm wide.", 54, "Area = 9 × 6.", ["9 × 6", "54 cm²"], { u: "cm²" }],
  ["Hiring a bike costs £15 per day plus a £20 deposit. Cost = 15 × days + 20. Find the cost for 6 days.", 110, "15 × 6 first, then add 20.", ["15 × 6 = 90", "90 + 20 = £110"], { pre: "£" }],
  ["Points P = 8w − 15, where w is the number of wins. Find P for 12 wins.", 81, "8 × 12 first, then subtract 15.", ["8 × 12 = 96", "96 − 15 = 81"]],
  ["Distance ~= ({u + v/2}) × t~. A car slows from u = 14 m/s to v = 6 m/s in t = 4 seconds. Find the distance.", 40, "(14 + 6) ÷ 2 first.", ["(14 + 6) ÷ 2 = 10", "10 × 4 = 40 m"], { u: "m" }]
];
NOTES.M979.g = [["A formula shows how to work out one quantity from [?others|other quantities].", "If cost = 5 × hours + 10, the cost for 3 hours is [?25]."], null, "Swap the words in the formula for the numbers you are given."];
})();
