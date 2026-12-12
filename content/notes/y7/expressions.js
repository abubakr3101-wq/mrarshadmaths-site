// Year 7 Autumn: Expressions. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { rectDim } = window.D;

// ---------- M813 Algebraic notation ----------
NOTES.M813 = {
  notes: [
    { h: "Writing multiplication and division" },
    { list: ["We leave out the × sign: 7 × m is written **7m**.", "Division is written as a fraction: y ÷ 6 is written ~{y/6}~.", "The number goes in front of the letter: m × 7 = 7m."] },
    { ex: { q: "Which expression means the same as 8m? 8 + m,  8 − m,  8 × m,  8 ÷ m", w: ["8m means 8 multiplied by m", "**8 × m**"] } },
    { h: "Addition and subtraction" },
    { ex: { q: "Write \"5 less than t\" and \"t more than 5\".", w: ["5 less than t: start with t and take 5 away: **t − 5**", "t more than 5: **5 + t** (or t + 5)"] } },
    { h: "Simplifying products" },
    { ex: { q: "Simplify q × 15,  2q × 8  and  q × q.", w: ["q × 15 = **15q**", "2q × 8 = 2 × 8 × q = **16q**", "q × q = **q²**"] } },
    { ex: { q: "Fully simplify 4 × 5 × g,  j × 5 × k  and  11 × n × 4p.", w: ["Multiply the numbers, then write the letters in alphabetical order", "4 × 5 × g = **20g**", "j × 5 × k = **5jk**", "11 × n × 4p = **44np**"] } },
    { h: "Real-life expressions" },
    { ex: { q: "Antonio has y sweets. Katie has four times as many. Mason has 3 fewer than Antonio. Write expressions for Katie and Mason.", w: ["Katie: **4y**", "Mason: **y − 3**"] } },
    { tip: "\"5 less than t\" is t − 5, not 5 − t. Start with the thing you are taking away from." }
  ],
  sheet: {
    title: "Algebraic Notation",
    intro: "Write expressions the short algebra way.",
    toolkit: ["3 × a = 3a      a × a = a²      a ÷ 4 = {a/4}", "Numbers first, then letters in alphabetical order: 6xy"],
    sections: [
      { name: "Section A – Fluency", note: "Simplify:", cols: true, qs: [
        { q: "a × 6", a: "6a" },
        { q: "4 × b", a: "4b" },
        { q: "3c × 5", a: "15c" },
        { q: "m × m", a: "m²" },
        { q: "2 × 7 × x", a: "14x" },
        { q: "p × 3 × q", a: "3pq" },
        { q: "6 × h × 2k", a: "12hk" },
        { q: "r ÷ 4", a: "{r/4}" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["In words", "Expression"], rows: [
        { cells: ["6 more than n", null], ans: [null, "n + 6"] },
        { cells: ["4 less than n", null], ans: [null, "n − 4"] },
        { cells: ["n less than 10", null], ans: [null, "10 − n"] },
        { cells: ["n multiplied by 9", null], ans: [null, "9n"] },
        { cells: ["n divided by 5", null], ans: [null, "{n/5}"] },
        { cells: ["double n, then add 1", null], ans: [null, "2n + 1"] }
      ] } },
      { name: "Section C – Applied", note: "Sam has s pencils. Write an expression for the number of pencils each person has.", cols: 2, qs: [
        { q: "Ava has three times as many as Sam.", a: "3s" },
        { q: "Ben has 2 fewer than Sam.", a: "s − 2" },
        { q: "Cara has half as many as Sam.", a: "{s/2}" },
        { q: "Dev has 5 more than Sam.", a: "s + 5" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Which expression means the same as 5k?  5 + k,  5 × k,  k ÷ 5,  5 − k", a: "5 × k" },
        { q: "Which expressions mean \"x more than 8\"?  8x,  x + 8,  8 + x,  x − 8", a: "x + 8 and 8 + x" },
        { q: "A pen costs p pence. Write an expression for the cost of 7 pens.", a: "7p pence" },
        { q: "Write an expression for the perimeter of a square with sides of length s.", a: "4s" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Simplify 3t × 7.", lines: ["3t × 7 = 37t"], a: "21t", w: ["The numbers should be multiplied: 3 × 7 = 21"] },
        { q: "Write \"4 less than m\".", lines: ["4 − m"], a: "m − 4", w: ["Start with m and take 4 away"] }
      ] }
    ],
    ext: { qs: [
      { q: "Simplify 2a × 3b × 4c.", a: "24abc" },
      { q: "Adult tickets cost £t and child tickets cost £c. Write an expression for the cost of 2 adult and 3 child tickets.", a: "2t + 3c" },
      { q: "Simplify 5x × 2x.", a: "10x²" },
      { q: "Explain why 3y and y³ are different.", a: "3y = 3 × y, but y³ = y × y × y" }
    ] }
  }
};

// ---------- M830 Algebraic terminology ----------
NOTES.M830 = {
  notes: [
    { h: "Key words" },
    { table: { head: ["Word", "Meaning", "Example"], rows: [["Variable", "A letter that stands for a number", "b in 17 + 4b"], ["Term", "One part of an expression, separated by + or −", "6y, 2y² and 9 in 6y + 2y² + 9"], ["Coefficient", "The number in front of a letter", "4 is the coefficient of b in 4b"], ["Expression", "Terms with no = sign", "3x + 2"], ["Equation", "Has an = sign", "3n = 15"], ["Inequality", "Has <, >, ≤ or ≥", "2x < 9"]] } },
    { ex: { q: "Identify the variable in 17 + 4b and in 5 + p + 3p².", w: ["**b** and **p**"] } },
    { ex: { q: "Write down the terms of 6y + 2y² + 9.", w: ["**6y,  2y²  and  9**"] } },
    { ex: { q: "In 5f + 4 + 7f², find the coefficient of f² and of f.", w: ["f²: **7**", "f: **5**"] } },
    { ex: { q: "Is each one an expression, an equation or an inequality? 4n = 20,  −8z,  24 > 5p", w: ["4n = 20 has =: **equation**", "−8z: **expression**", "24 > 5p has >: **inequality**"] } },
    { tip: "A letter on its own has coefficient 1: in 7 + m, the coefficient of m is 1." }
  ],
  sheet: {
    title: "Algebraic Terminology",
    intro: "Learn the words: variable, term, coefficient, expression, equation, inequality.",
    toolkit: ["Coefficient: the number in front of the letter", "Equation has =      Inequality has <, >, ≤ or ≥"],
    sections: [
      { name: "Section A – Fluency", note: "Write down the variable.", cols: true, qs: [
        { q: "5x + 1", a: "x" },
        { q: "8 − 3m", a: "m" },
        { q: "2k² + k", a: "k" },
        { q: "4 + 9w", a: "w" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Expression", "Terms", "Coefficient of x"], rows: [
        { cells: ["3x + 7", null, null], ans: [null, "3x,  7", "3"] },
        { cells: ["4x² + 2x + 5", null, null], ans: [null, "4x²,  2x,  5", "2"] },
        { cells: ["x + 8y", null, null], ans: [null, "x,  8y", "1"] },
        { cells: ["6 + 11x + y²", null, null], ans: [null, "6,  11x,  y²", "11"] }
      ] } },
      { name: "Section C – Expression, equation or inequality?", cols: 2, qs: [
        { q: "4n = 20", a: "Equation" },
        { q: "7z", a: "Expression" },
        { q: "3a + 2", a: "Expression" },
        { q: "15 > 2p", a: "Inequality" },
        { q: "y = 3x − 1", a: "Equation" },
        { q: "2x ≤ 9", a: "Inequality" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "In 8a² + 3a + 6, what is the coefficient of a²?", a: "8" },
        { q: "In 8a² + 3a + 6, which term has no variable?", a: "6" },
        { q: "Write an expression with 3 terms where the coefficient of y is 5.", a: "For example 5y + 2x + 1" },
        { q: "Write an equation that includes the term 4t.", a: "For example 4t = 12" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "What is the coefficient of m in 7 + m?", lines: ["0, because there is no number in front of m"], a: "1", w: ["m means 1 × m"] },
        { q: "Is 3x + 2 = 11 an expression?", lines: ["Yes, because it has a letter in it"], a: "No, it is an equation", w: ["It has an = sign"] }
      ] }
    ],
    ext: { qs: [
      { q: "How many terms are there in 4p + 2q + 7 + p²?", a: "4" },
      { q: "Write an inequality that uses the variable n.", a: "For example n > 5" },
      { q: "What is the coefficient of x in ~{1/2}x + 3~?", a: "{1/2}" },
      { q: "Explain the difference between an expression and an equation.", a: "An equation has an = sign and can be solved. An expression has no = sign" }
    ] }
  }
};

// ---------- M795 Simplifying expressions containing a single variable ----------
NOTES.M795 = {
  notes: [
    { h: "Collecting like terms" },
    { p: "**Like terms** have exactly the same letter. Add or subtract their coefficients. Number terms are collected separately." },
    { ex: { q: "Simplify 5f + 2f and j + 7j + 9.", w: ["5f + 2f = **7f**", "j + 7j = 8j, and 9 stays: **8j + 9**"] } },
    { h: "Subtracting terms" },
    { ex: { q: "Fully simplify 9m − 3m and 5t − 3t − 7.", w: ["9m − 3m = **6m**", "5t − 3t = 2t: **2t − 7**"] } },
    { ex: { q: "Fully simplify 8p + 5 − 3p + 6p.", w: ["Each term keeps the sign in front of it: +8p, −3p, +6p", "8 − 3 + 6 = 11: **11p + 5**"] } },
    { h: "Letters and numbers" },
    { ex: { q: "Fully simplify 6w + 1 − 4w + 3.", w: ["Letters: 6w − 4w = 2w", "Numbers: 1 + 3 = 4", "**2w + 4**"] } },
    { h: "A negative coefficient" },
    { ex: { q: "Fully simplify 5 + 2y + 3 − 6y.", w: ["Numbers: 5 + 3 = 8", "Letters: 2y − 6y = −4y", "**8 − 4y**"] } },
    { tip: "The sign belongs to the term after it. In 6w + 1 − 4w, the 4w is subtracted." }
  ],
  sheet: {
    title: "Simplifying with One Letter",
    intro: "Collect the letter terms and the number terms separately.",
    toolkit: ["Like terms have the same letter", "Keep each sign with the term after it"],
    sections: [
      { name: "Section A – Fluency", note: "Simplify:", cols: true, qs: [
        { q: "4a + 3a", a: "7a" },
        { q: "6b + b", a: "7b" },
        { q: "10c − 4c", a: "6c" },
        { q: "8d − d", a: "7d" },
        { q: "2e + 5e + 3e", a: "10e" },
        { q: "9f − 2f + f", a: "8f" },
        { q: "g + g + g + 5", a: "3g + 5" },
        { q: "12h − 7h − 2", a: "5h − 2" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Expression", "Simplified"], rows: [
        { cells: ["3x + 4 + 5x", null], ans: [null, "8x + 4"] },
        { cells: ["7y + 2 − 3y + 6", null], ans: [null, "4y + 8"] },
        { cells: ["10 + 2m − 4 + m", null], ans: [null, "3m + 6"] },
        { cells: ["9n − 1 − 4n − 3", null], ans: [null, "5n − 4"] },
        { cells: ["4 + k − 6k + 2", null], ans: [null, "6 − 5k"] }
      ] } },
      { name: "Section C – Perimeters", note: "Write an expression for the perimeter. Simplify it.", qs: [
        { q: "A rectangle.", svg: rectDim({ w: 200, h: 100, top: "3x", side: "2x" }, "A rectangle with length 3x and width 2x."), a: "10x", w: ["3x + 2x + 3x + 2x"] },
        { q: "A triangle has sides 2y, 3y and y + 4.", a: "6y + 4" },
        { q: "A square has sides of length a + 3.", a: "4a + 12" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Find the missing term: ~□ + 3x = 7x~", a: "4x" },
        { q: "Find the missing term: ~9n − □ = 2n~", a: "7n" },
        { q: "Fully simplify 5 + 3p − 8 + 2p.", a: "5p − 3" },
        { q: "Fully simplify 2t − 9t + 4.", a: "4 − 7t" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Fully simplify 5r + 7 − 2r + 2.", lines: ["5r + 7 − 2r + 2 = 12r"], a: "3r + 9", w: ["Numbers and letter terms cannot be added together", "5r − 2r = 3r, 7 + 2 = 9"] },
        { q: "Simplify 3h − h.", lines: ["3h − h = 3"], a: "2h", w: ["h means 1h. 3h − 1h = 2h"] }
      ] }
    ],
    ext: { qs: [
      { q: "Fully simplify 4 + 3x − 10 − 8x.", a: "−5x − 6" },
      { q: "Find the missing term: ~6y + □ − 2y = y~", a: "−3y" },
      { q: "The perimeter of a triangle is 9x + 5. Two sides are 2x and 3x + 1. Find the third side.", a: "4x + 4", w: ["9x + 5 − 2x − 3x − 1"] },
      { q: "Write three different expressions that simplify to 5a + 2.", a: "For example 3a + 2a + 2,  6a + 4 − a − 2,  a + 2 + 4a" }
    ] }
  }
};

// ---------- M531 Simplifying expressions containing multiple variables ----------
NOTES.M531 = {
  notes: [
    { h: "Different letters" },
    { p: "Only collect terms with the **same** letter. 3a and 2b are not like terms, so 3a + 2b cannot be simplified." },
    { ex: { q: "Fully simplify 6t + 3w + 5t.", w: ["t terms: 6t + 5t = 11t", "**11t + 3w**"] } },
    { ex: { q: "Fully simplify 6q + 5r + 2q + 9r.", w: ["q terms: 8q.  r terms: 14r", "**8q + 14r**"] } },
    { h: "With number terms" },
    { ex: { q: "Fully simplify 5a + 4 + b + 4a + 3.", w: ["a: 9a.  b: b.  Numbers: 7", "**9a + b + 7**"] } },
    { h: "Adding and subtracting" },
    { ex: { q: "Fully simplify 6u + 5p − 4u + 2p.", w: ["u: 6u − 4u = 2u.  p: 5p + 2p = 7p", "**2u + 7p**"] } },
    { ex: { q: "Fully simplify 9a + 3b + 2 + 4b − 8a.", w: ["a: 9a − 8a = 1a = a.  b: 7b", "**a + 7b + 2**"] } },
    { h: "When a letter cancels out" },
    { ex: { q: "Fully simplify 6m + 9n + 4k − 9n + 2m − 7k.", w: ["m: 8m.  n: 9n − 9n = 0.  k: 4k − 7k = −3k", "**8m − 3k**"] } },
    { tip: "4a + 3b is already as simple as it can be. It is not 7ab." }
  ],
  sheet: {
    title: "Simplifying with Several Letters",
    intro: "Collect each letter separately.",
    toolkit: ["Only like terms can be collected: 3a + 5a = 8a", "3a + 2b cannot be simplified"],
    sections: [
      { name: "Section A – Fluency", note: "Fully simplify:", cols: 2, qs: [
        { q: "3a + 2b + 4a", a: "7a + 2b" },
        { q: "5x + 3y + 2x + y", a: "7x + 4y" },
        { q: "6p + q + 2q", a: "6p + 3q" },
        { q: "4m + 5n + 3m + 2n", a: "7m + 7n" },
        { q: "2c + 7d − c", a: "c + 7d" },
        { q: "8f + 3g − 5f − g", a: "3f + 2g" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Expression", "Simplified"], rows: [
        { cells: ["2x + 3 + 4y + x", null], ans: [null, "3x + 4y + 3"] },
        { cells: ["5a + 2b + 6 − 3a + b", null], ans: [null, "2a + 3b + 6"] },
        { cells: ["7h + 4k − 2 − 6h − k", null], ans: [null, "h + 3k − 2"] },
        { cells: ["9 + 3s + 2t − 4 + s", null], ans: [null, "4s + 2t + 5"] },
        { cells: ["4p + 6q + 3r − 6q + p", null], ans: [null, "5p + 3r"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Write an expression for the perimeter of this rectangle.", svg: rectDim({ w: 210, h: 100, top: "4a", side: "3b" }, "A rectangle with length 4a and width 3b."), a: "8a + 6b" },
        { q: "A triangle has sides 2x, 3y and x + y. Write an expression for its perimeter.", a: "3x + 4y" },
        { q: "Pens cost p pence and rulers cost r pence. Kim buys 3 pens and 2 rulers. Lee buys 4 pens and 1 ruler. Write an expression for the total cost.", a: "7p + 3r" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Fully simplify 12p + 14q + 13r − 14q + 5p − 17r.", a: "17p − 4r" },
        { q: "Find the missing term: ~□ + 2a + 5b = 6a + 5b~", a: "4a" },
        { q: "Fully simplify 3x + 2y − 3x + 4.", a: "2y + 4" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Simplify 4a + 3b.", lines: ["4a + 3b = 7ab"], a: "4a + 3b (it cannot be simplified)", w: ["a and b are different letters, so they are not like terms"] },
        { q: "Fully simplify 6m + 4n − 2m − 4n.", lines: ["6m + 4n − 2m − 4n = 4m + 8n"], a: "4m", w: ["4n − 4n = 0, not 8n"] }
      ] }
    ],
    ext: { qs: [
      { q: "Simplify a + b + c + a − b − c.", a: "2a" },
      { q: "Two expressions add up to 7x + 3y. One of them is 2x − y. Find the other.", a: "5x + 4y" },
      { q: "Write an expression for the perimeter of this shape.", svg: rectDim({ w: 220, h: 90, top: "2a + b", side: "a" }, "A rectangle with length 2a + b and width a."), a: "6a + 2b", w: ["2a + b + a + 2a + b + a"] },
      { q: "Write an expression with four terms that simplifies to 2p − q.", a: "For example 5p + 2q − 3p − 3q" }
    ] }
  }
};

// ---------- M949 Simplifying expressions containing non-linear terms ----------
NOTES.M949 = {
  notes: [
    { h: "Squared terms" },
    { p: "x² and x are **not** like terms. Collect x² terms with x² terms, and x terms with x terms." },
    { ex: { q: "Simplify 4c² + 5c².", w: ["**9c²**"] } },
    { ex: { q: "Fully simplify 3m² + 4m + 5m² and 8p² + 3p − 6p².", w: ["3m² + 5m² = 8m²: **8m² + 4m**", "8p² − 6p² = 2p²: **2p² + 3p**"] } },
    { h: "Three kinds of term" },
    { ex: { q: "Fully simplify 7d² + 4d + 3 − d² + d.", w: ["d²: 7d² − d² = 6d²", "d: 4d + d = 5d", "Number: 3", "**6d² + 5d + 3**"] } },
    { h: "Different letters" },
    { ex: { q: "Fully simplify 6c² + d² + 15 − 4c² + 9d².", w: ["c²: 2c².  d²: 10d².  Number: 15", "**2c² + 10d² + 15**"] } },
    { h: "xy is the same as yx" },
    { ex: { q: "Fully simplify 3ab + 6a + 2 + 5ba + a + b.", w: ["ba = ab, so 3ab + 5ab = 8ab", "a: 6a + a = 7a", "**8ab + 7a + b + 2**"] } },
    { tip: "x² + x² = 2x², not x⁴. You are adding, not multiplying." }
  ],
  sheet: {
    title: "Simplifying with Powers",
    intro: "x², x and numbers are all different kinds of term.",
    toolkit: ["x² and x are not like terms", "ab = ba"],
    sections: [
      { name: "Section A – Fluency", note: "Fully simplify:", cols: true, qs: [
        { q: "2x² + 5x²", a: "7x²" },
        { q: "9y² − 4y²", a: "5y²" },
        { q: "a² + a²", a: "2a²" },
        { q: "6m² + 2m + m²", a: "7m² + 2m" },
        { q: "5k² + 3k − 2k²", a: "3k² + 3k" },
        { q: "4n² − n² + 7", a: "3n² + 7" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Expression", "Simplified"], rows: [
        { cells: ["x² + 3x + 2x² + x", null], ans: [null, "3x² + 4x"] },
        { cells: ["5y² + 2 − y² + 6", null], ans: [null, "4y² + 8"] },
        { cells: ["8t² + 3t + 1 − 2t² − t", null], ans: [null, "6t² + 2t + 1"] },
        { cells: ["3ab + 2ba", null], ans: [null, "5ab"] },
        { cells: ["7xy − 3yx + x", null], ans: [null, "4xy + x"] }
      ] } },
      { name: "Section C – Several letters", note: "Fully simplify:", cols: 2, qs: [
        { q: "9a² + b² + 20 − 7a² + 12b²", a: "2a² + 13b² + 20" },
        { q: "p² + q² + p² − q²", a: "2p²" },
        { q: "4mn + 2m + 3nm − m", a: "7mn + m" },
        { q: "5x² + 2x + 3 − x² − 2x − 3", a: "4x²" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Find the missing term: ~□ + 3y² = 8y²~", a: "5y²" },
        { q: "Which of these are like terms?  3x²,  2x,  5x²,  x³", a: "3x² and 5x²" },
        { q: "Simplify x × x + 3x × x.", a: "4x²", w: ["x² + 3x²"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Simplify 3x² + 2x.", lines: ["3x² + 2x = 5x³"], a: "3x² + 2x (it cannot be simplified)", w: ["x² and x are not like terms"] },
        { q: "Simplify 2ab + 3ba.", lines: ["ab and ba are different, so it cannot be simplified"], a: "5ab", w: ["ba is the same as ab"] }
      ] }
    ],
    ext: { qs: [
      { q: "Fully simplify 6xy + 8x + 5 + 7yx + x + y.", a: "13xy + 9x + y + 5" },
      { q: "Find the missing expression: ~4a² + 3a + □ = 6a² + a~", a: "2a² − 2a" },
      { q: "Simplify m² + m + m² + m + m².", a: "3m² + 2m" },
      { q: "Explain why x² + x² = 2x² and not x⁴.", a: "x² + x² is two lots of x², which is 2x². x⁴ would come from x² × x²" }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M813.t = [
  ["Which expression means the same as 6k?", { pick: ["6 + k", "6 − k", "6 × k", "6 ÷ k"], i: 2 }, "A number written next to a letter means multiply.", ["6k means 6 multiplied by k", "6 × k"]],
  ["Write expressions for:", [["a) 8 less than w", { alg: "w − 8" }], ["b) w more than 8", { alg: "8 + w" }]], "\"8 less than w\": start with w and take 8 away.", ["8 less than w: **w − 8**", "w more than 8: **8 + w** (or w + 8)"]],
  ["Simplify:", [["a) r × 9", { alg: "9r" }], ["b) 3r × 6", { alg: "18r" }], ["c) r × r", { alg: "r²" }]], "Multiply the numbers. r × r is r squared.", ["r × 9 = **9r**", "3r × 6 = 3 × 6 × r = **18r**", "r × r = **r²**"]],
  ["Fully simplify:", [["a) 3 × 7 × h", { alg: "21h" }], ["b) m × 4 × n", { alg: "4mn" }], ["c) 6 × a × 3b", { alg: "18ab" }]], "Multiply the numbers, then write the letters in alphabetical order.", ["3 × 7 × h = **21h**", "m × 4 × n = **4mn**", "6 × a × 3b = **18ab**"]],
  ["Zara has n stickers. Ben has three times as many. Cara has 5 fewer than Zara. Write expressions for Ben and Cara.", [["Ben", { alg: "3n" }], ["Cara", { alg: "n − 5" }]], "Three times as many: multiply by 3. 5 fewer: subtract 5.", ["Ben: **3n**", "Cara: **n − 5**"]]
];
NOTES.M813.g = [["7p means 7 [?×|times|multiplied by] p.", "\"4 less than y\" is written y [?−|-] 4.", "a × a is written [?a²|a^2]."], ["×", "+", "−", "a²"]];
NOTES.M830.t = [
  ["What is the variable in 9 + 2k?", "k", "The variable is the letter.", ["k"]],
  ["Which list shows all the terms of 3m + 5m² + 4?", { pick: ["3m and 5m²", "3m, 5m² and 4", "3, 5 and 4"], i: 1 }, "Terms are separated by + and − signs.", ["3m, 5m² and 4"]],
  ["In 8h + 2 + 3h², find the coefficients.", [["Coefficient of h²", 3], ["Coefficient of h", 8]], "The coefficient is the number in front of the letter.", ["h²: **3**", "h: **8**"]],
  ["Is each one an expression, an equation or an inequality?", [["a) 7q", { pick: ["expression", "equation", "inequality"], i: 0 }], ["b) 3t < 18", { pick: ["expression", "equation", "inequality"], i: 2 }], ["c) 5m = 35", { pick: ["expression", "equation", "inequality"], i: 1 }]], "An equation has =. An inequality has < or >. An expression has neither.", ["7q: **expression**", "3t < 18: **inequality**", "5m = 35: **equation**"]]
];
NOTES.M830.g = [["In 4x + 9, the coefficient of x is [?4].", "In 6 + y, the coefficient of y is [?1].", "2n + 1 = 9 is an [?equation] because it has an = sign."], ["equation", "expression", "inequality", "1", "4"]];
NOTES.M795.t = [
  ["Simplify:", [["a) 4k + 3k", { alg: "7k" }], ["b) n + 5n + 2", { alg: "6n + 2" }]], "Add the k terms. n means 1n.", ["4k + 3k = **7k**", "n + 5n = 6n, and 2 stays: **6n + 2**"]],
  ["Fully simplify:", [["a) 8d − 5d", { alg: "3d" }], ["b) 7b − 2b − 4", { alg: "5b − 4" }]], "Subtract the letter terms. The number stays as it is.", ["8d − 5d = **3d**", "7b − 2b = 5b: **5b − 4**"]],
  ["Fully simplify 6x + 2 − 4x + 5x.", { alg: "7x + 2" }, "Each term keeps the sign in front of it: +6x, −4x, +5x.", ["6 − 4 + 5 = 7", "7x + 2"]],
  ["Fully simplify 7h + 3 − 2h + 5.", { alg: "5h + 8" }, "Collect the h terms, then the numbers.", ["Letters: 7h − 2h = 5h", "Numbers: 3 + 5 = 8", "5h + 8"]],
  ["Fully simplify 4 + 3c + 6 − 8c.", { alg: "10 − 5c" }, "Numbers: 4 + 6. Letters: 3c − 8c.", ["Numbers: 4 + 6 = 10", "Letters: 3c − 8c = −5c", "10 − 5c"]]
];
NOTES.M795.g = [["Like terms have the same [?letter|letters].", "In 9a + 2 − 3a, the 3a is [?subtracted|taken away].", "9a + 2 − 3a = [?6a + 2|6a+2|2 + 6a]"], ["letter", "number", "subtracted", "added"]];
NOTES.M531.t = [
  ["Fully simplify 4a + 7b + 3a.", { alg: "7a + 7b" }, "Collect the a terms. The b term stays.", ["a terms: 4a + 3a = 7a", "7a + 7b"]],
  ["Fully simplify 3x + 4y + 5x + 2y.", { alg: "8x + 6y" }, "x terms together, y terms together.", ["x: 8x.  y: 6y", "8x + 6y"]],
  ["Fully simplify 2m + 5 + n + 6m + 1.", { alg: "8m + n + 6" }, "m terms, n terms, then numbers.", ["m: 8m.  n: n.  Numbers: 6", "8m + n + 6"]],
  ["Fully simplify 8r + 3s − 5r + 4s.", { alg: "3r + 7s" }, "r: 8r − 5r.  s: 3s + 4s.", ["r: 3r.  s: 7s", "3r + 7s"]],
  ["Fully simplify 7p + 2q + 5 + 6q − 6p.", { alg: "p + 8q + 5" }, "p: 7p − 6p = 1p, which is just p.", ["p: 7p − 6p = p.  q: 8q", "p + 8q + 5"]],
  ["Fully simplify 5a + 4b + 3c − 4b + a − 5c.", { alg: "6a − 2c" }, "The b terms cancel out: 4b − 4b = 0.", ["a: 6a.  b: 0.  c: 3c − 5c = −2c", "6a − 2c"]]
];
NOTES.M531.g = [["2x + 5y cannot be simplified because they are not [?like] terms.", "3a + 4b + 2a = [?5a + 4b|5a+4b|4b + 5a]"], ["like", "unlike"]];
NOTES.M949.t = [
  ["Simplify 6k² + 3k².", { alg: "9k²" }, "k² terms are like terms. Add the numbers in front.", ["9k²"]],
  ["Fully simplify:", [["a) 2y² + 5y + 4y²", { alg: "6y² + 5y" }], ["b) 9w² + 2w − 4w²", { alg: "5w² + 2w" }]], "y² and y are not like terms.", ["2y² + 4y² = 6y²: **6y² + 5y**", "9w² − 4w² = 5w²: **5w² + 2w**"]],
  ["Fully simplify 5e² + 3e + 2 − e² + 4e.", { alg: "4e² + 7e + 2" }, "e²: 5e² − e². e: 3e + 4e.", ["e²: 4e².  e: 7e.  Number: 2", "4e² + 7e + 2"]],
  ["Fully simplify 8x² + y² + 9 − 3x² + 4y².", { alg: "5x² + 5y² + 9" }, "x² terms, y² terms, then the number.", ["x²: 5x².  y²: 5y².  Number: 9", "5x² + 5y² + 9"]],
  ["Fully simplify 2pq + 4p + 3 + 6qp + p + q.", { alg: "8pq + 5p + q + 3" }, "qp is the same as pq.", ["pq: 2pq + 6pq = 8pq", "p: 4p + p = 5p", "8pq + 5p + q + 3"]]
];
NOTES.M949.g = [["x² + x² = [?2x²|2x^2]", "x² and x are [?not] like terms.", "ab and [?ba] are like terms."], ["2x²", "x⁴", "not", "ba"]];
})();
