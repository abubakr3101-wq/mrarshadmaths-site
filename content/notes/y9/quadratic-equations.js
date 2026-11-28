// Year 9 Autumn: Factorising and solving quadratic equations. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, poly, ln } = window.D;

// Area model: a rectangle split into four parts, e.g. (x + 3)(x + 4) = x² + 4x + 3x + 12.
function areaModel(top, side, cells, label) {
  const x0 = 50, y0 = 30, W1 = 150, W2 = 70, H1 = 120, H2 = 60;
  const fills = ["rgba(29,78,216,0.18)", "rgba(29,78,216,0.08)", "rgba(29,78,216,0.08)", "#fff"];
  const rects = [[x0, y0, W1, H1], [x0 + W1, y0, W2, H1], [x0, y0 + H1, W1, H2], [x0 + W1, y0 + H1, W2, H2]];
  let s = "";
  rects.forEach((r, i) => { s += `<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" fill="${fills[i]}" stroke="#17223b" stroke-width="2"/>` + t(r[0] + r[2] / 2, r[1] + r[3] / 2, cells[i], { size: 17, b: true }); });
  s += t(x0 + W1 / 2, y0 - 14, top[0], { size: 16 }) + t(x0 + W1 + W2 / 2, y0 - 14, top[1], { size: 16 });
  s += t(x0 - 12, y0 + H1 / 2, side[0], { size: 16, a: "end" }) + t(x0 - 12, y0 + H1 + H2 / 2, side[1], { size: 16, a: "end" });
  return svg(x0 + W1 + W2 + 20, y0 + H1 + H2 + 14, s, label, 300);
}

NOTES.U178 = {
  notes: [
    { h: "Expanding and factorising are opposites" },
    { p: "Expanding (x + 3)(x + 4) gives x² + 7x + 12. **Factorising** goes backwards: it turns x² + 7x + 12 back into two brackets." },
    { svg: areaModel(["x", "+ 4"], ["x", "+ 3"], ["x²", "4x", "3x", "12"], "Area model: a rectangle with sides x + 4 and x + 3, split into x squared, 4x, 3x and 12."), cap: "(x + 3)(x + 4) = x² + 4x + 3x + 12 = x² + 7x + 12" },
    { h: "Factorising x² + bx + c" },
    { key: ["Find two numbers that MULTIPLY to give c and ADD to give b", "x² + bx + c = (x + p)(x + q) where p × q = c and p + q = b"] },
    { ex: { q: "Factorise x² + 7x + 12.", w: ["Pairs that multiply to 12: 1 × 12, 2 × 6, **3 × 4**", "3 + 4 = 7 ✓", "**(x + 3)(x + 4)**"] } },
    { ex: { q: "Factorise x² − 9x + 20.", w: ["Multiply to +20, add to −9: both negative", "−4 × −5 = 20 and −4 + −5 = −9", "**(x − 4)(x − 5)**"] } },
    { ex: { q: "Factorise x² + 2x − 15.", w: ["Multiply to −15, add to +2: one positive, one negative", "+5 × −3 = −15 and 5 + (−3) = 2", "**(x + 5)(x − 3)**"] } },
    { table: { head: ["c", "b", "Signs in the brackets"], rows: [["+", "+", "both +"], ["+", "−", "both −"], ["−", "+ or −", "one +, one −"]] } },
    { ex: { q: "Factorise x² + 6x.", w: ["There is no number term, so take out the common factor x", "**x(x + 6)**"] } },
    { tip: "Always check by expanding your answer. (x + 5)(x − 3) = x² − 3x + 5x − 15 = x² + 2x − 15 ✓" }
  ],
  sheet: {
    title: "Factorising Quadratics",
    intro: "Factorise fully. Check by expanding.",
    toolkit: ["x² + bx + c = (x + p)(x + q)", "p × q = c      p + q = b"],
    sections: [
      { name: "Section A – Fluency", note: "Factorise:", cols: true, qs: [
        { q: "x² + 8x + 15", a: "(x + 3)(x + 5)" }, { q: "x² + 9x + 20", a: "(x + 4)(x + 5)" }, { q: "x² − 10x + 21", a: "(x − 3)(x − 7)" },
        { q: "x² + 4x − 45", a: "(x + 9)(x − 5)" }, { q: "x² − 3x − 28", a: "(x − 7)(x + 4)" }, { q: "x² − 7x + 12", a: "(x − 3)(x − 4)" }
      ] },
      { name: "Section B – Find the pair", note: "Find two numbers that multiply to give the product and add to give the sum.", table: {
        head: ["Quadratic", "Multiply to", "Add to", "Two numbers", "Factorised"],
        rows: [
          { cells: ["x² + 5x − 36", null, null, null, null], ans: [null, "−36", "5", "9 and −4", "(x + 9)(x − 4)"] },
          { cells: ["x² − 13x + 40", null, null, null, null], ans: [null, "40", "−13", "−5 and −8", "(x − 5)(x − 8)"] },
          { cells: ["x² + x − 56", null, null, null, null], ans: [null, "−56", "1", "8 and −7", "(x + 8)(x − 7)"] },
          { cells: ["x² − 2x − 35", null, null, null, null], ans: [null, "−35", "−2", "−7 and 5", "(x − 7)(x + 5)"] }
        ] } },
      { name: "Section C – Area models", note: "Fill in the missing parts, then write the factorised form.", qs: [
        { q: "x² + 7x + 10", svg: areaModel(["x", "?"], ["x", "?"], ["x²", "?", "?", "10"], "Area model for x squared plus 7x plus 10 with blanks."), a: "(x + 2)(x + 5)", w: ["Sides + 5 and + 2; parts 5x and 2x"] },
        { q: "x² + 3x − 10", svg: areaModel(["x", "?"], ["x", "?"], ["x²", "?", "?", "−10"], "Area model for x squared plus 3x minus 10 with blanks."), a: "(x + 5)(x − 2)", w: ["Sides + 5 and − 2; parts 5x and −2x"] }
      ] },
      { name: "Section D – Harder", cols: true, qs: [
        { q: "x² + 12x + 36", a: "(x + 6)² ", w: ["6 × 6 = 36, 6 + 6 = 12"] },
        { q: "x² − 8x + 16", a: "(x − 4)²" },
        { q: "x² − 5x", a: "x(x − 5)" },
        { q: "x² − x − 42", a: "(x − 7)(x + 6)" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Factorise x² + 2x − 15.", lines: ["(x − 5)(x + 3)"], a: "(x + 5)(x − 3)", w: ["Expanding gives x² − 2x − 15. The signs are the wrong way round"] },
        { q: "Factorise x² − 9x + 20.", lines: ["(x + 4)(x + 5)"], a: "(x − 4)(x − 5)", w: ["+4 + 5 = +9, but we need −9. Both numbers must be negative"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that x² + 10x + 25 is a perfect square.", a: "~x² + 10x + 25 = (x + 5)²~" },
      { q: "x² + kx + 18 factorises with whole numbers. Find all the possible positive values of k.", a: "19, 11, 9", w: ["18 = 1 × 18, 2 × 9, 3 × 6", "Sums: 19, 11, 9"] },
      { q: "A rectangle has area (x² + 11x + 24) cm². Its width is (x + 3) cm. Find an expression for its length.", a: "(x + 8) cm", w: ["x² + 11x + 24 = (x + 3)(x + 8)"] },
      { q: "Factorise fully 2x² + 14x + 24.", a: "2(x + 3)(x + 4)", w: ["Take out 2 first: 2(x² + 7x + 12)"] }
    ] }
  }
};

NOTES.U963 = {
  notes: [
    { h: "Difference of two squares" },
    { p: "When a square number is **subtracted** from x², there is a short cut. Notice that the x terms cancel when you expand:" },
    { ex: { q: "Expand (x + 4)(x − 4).", w: ["x² − 4x + 4x − 16", "= **x² − 16**"] } },
    { key: ["a² − b² = (a + b)(a − b)"] },
    { svg: (() => {
      let s = poly([[20, 20], [180, 20], [180, 180], [20, 180]], { fill: "rgba(29,78,216,0.18)" }) + poly([[120, 120], [180, 120], [180, 180], [120, 180]], { fill: "#fff" });
      s += t(100, 12, "a", { size: 15 }) + t(12, 100, "a", { size: 15, a: "end" }) + t(150, 196, "b", { size: 15 }) + t(194, 150, "b", { size: 15, a: "start" });
      s += t(80, 90, "a² − b²", { size: 16, b: true });
      return svg(220, 210, s, "A big square of side a with a small square of side b cut from the corner. The shaded area is a squared minus b squared.", 220);
    })(), cap: "The shaded area is a² − b². It can be cut and rearranged into a rectangle (a + b) by (a − b)." },
    { ex: { q: "Factorise x² − 81.", w: ["81 = 9²", "**(x + 9)(x − 9)**"] } },
    { ex: { q: "Factorise 4x² − 25.", w: ["4x² = (2x)² and 25 = 5²", "**(2x + 5)(2x − 5)**"] } },
    { ex: { q: "Factorise fully 2x² − 18.", w: ["Common factor first: 2(x² − 9)", "= **2(x + 3)(x − 3)**"] } },
    { tip: "It must be a subtraction. x² + 16 does NOT factorise. Learn your squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144." }
  ],
  sheet: {
    title: "Difference of Two Squares",
    intro: "Factorise fully.",
    toolkit: ["a² − b² = (a + b)(a − b)", "Squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144"],
    sections: [
      { name: "Section A – Fluency", note: "Factorise:", cols: true, qs: [
        { q: "x² − 16", a: "(x + 4)(x − 4)" }, { q: "x² − 81", a: "(x + 9)(x − 9)" }, { q: "x² − 1", a: "(x + 1)(x − 1)" },
        { q: "x² − 144", a: "(x + 12)(x − 12)" }, { q: "y² − 49", a: "(y + 7)(y − 7)" }, { q: "100 − x²", a: "(10 + x)(10 − x)" }
      ] },
      { name: "Section B – Squares of terms", note: "Fill in the table.", table: {
        head: ["Expression", "= a² − b² with a =", "b =", "Factorised"],
        rows: [
          { cells: ["4x² − 25", null, null, null], ans: [null, "2x", "5", "(2x + 5)(2x − 5)"] },
          { cells: ["9x² − 49", null, null, null], ans: [null, "3x", "7", "(3x + 7)(3x − 7)"] },
          { cells: ["x² − y²", null, null, null], ans: [null, "x", "y", "(x + y)(x − y)"] },
          { cells: ["16a² − 1", null, null, null], ans: [null, "4a", "1", "(4a + 1)(4a − 1)"] }
        ] } },
      { name: "Section C – Use it to calculate", note: "No calculator. Use a² − b² = (a + b)(a − b).", cols: true, qs: [
        { q: "51² − 49²", a: "200", w: ["(51 + 49)(51 − 49) = 100 × 2"] },
        { q: "103² − 97²", a: "1200", w: ["200 × 6"] },
        { q: "15² − 5²", a: "200", w: ["20 × 10"] },
        { q: "999² − 1", a: "998 000", w: ["(999 + 1)(999 − 1) = 1000 × 998"] }
      ] },
      { name: "Section D – Harder", cols: true, qs: [
        { q: "2x² − 18", a: "2(x + 3)(x − 3)" },
        { q: "5x² − 20", a: "5(x + 2)(x − 2)" },
        { q: "x⁴ − 16", a: "(x² + 4)(x + 2)(x − 2)", w: ["(x²)² − 4² = (x² + 4)(x² − 4)"] },
        { q: "x² − {1/4}", a: "(x + {1/2})(x − {1/2})" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Factorise x² + 25.", lines: ["(x + 5)(x − 5)"], a: "It does not factorise", w: ["(x + 5)(x − 5) = x² − 25. A sum of two squares can't be factorised this way"] },
        { q: "Factorise 4x² − 9.", lines: ["(4x + 3)(4x − 3)"], a: "(2x + 3)(2x − 3)", w: ["4x² = (2x)², so a = 2x, not 4x"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that 21² − 19² = 80.", a: "~(21 + 19)(21 − 19) = 40 × 2 = 80~" },
      { q: "A square of side (x + 5) cm has a square of side 5 cm cut out. Show the area left is x(x + 10) cm².", a: "~(x + 5)² − 5² = (x + 5 + 5)(x + 5 − 5) = x(x + 10)~" },
      { q: "Without a calculator, work out 7.5² − 2.5².", a: "50", w: ["10 × 5"] }
    ] }
  }
};

NOTES.U228 = {
  notes: [
    { h: "If two things multiply to make zero…" },
    { p: "…then one of them must be zero. This is the key idea for solving quadratic equations by factorising." },
    { key: ["If A × B = 0 then A = 0 or B = 0"] },
    { steps: ["Rearrange so one side is 0: x² + bx + c = 0.", "Factorise.", "Set each bracket equal to 0 and solve."] },
    { ex: { q: "Solve x² + 7x + 12 = 0.", w: ["(x + 3)(x + 4) = 0", "x + 3 = 0 or x + 4 = 0", "**x = −3 or x = −4**"] } },
    { ex: { q: "Solve x² − 2x − 35 = 0.", w: ["(x − 7)(x + 5) = 0", "**x = 7 or x = −5**"] } },
    { ex: { q: "Solve x² + 4x = 45.", w: ["Make it equal 0: x² + 4x − 45 = 0", "(x + 9)(x − 5) = 0", "**x = −9 or x = 5**"] } },
    { ex: { q: "Solve x² − 5x = 0.", w: ["x(x − 5) = 0", "**x = 0 or x = 5**"] } },
    { ex: { q: "Solve x² − 16 = 0.", w: ["(x + 4)(x − 4) = 0", "**x = −4 or x = 4**"] } },
    { tip: "The signs swap: (x + 3) = 0 gives x = −3. Don't divide both sides by x in x² = 5x: you would lose the answer x = 0." }
  ],
  sheet: {
    title: "Solving Quadratics by Factorising",
    intro: "Give both solutions.",
    toolkit: ["Make one side 0 → factorise → set each bracket = 0", "(x + 3)(x − 7) = 0 → x = −3 or x = 7"],
    sections: [
      { name: "Section A – Fluency", note: "Solve:", cols: true, qs: [
        { q: "(x + 2)(x − 6) = 0", a: "x = −2 or 6" }, { q: "(x − 1)(x − 9) = 0", a: "x = 1 or 9" }, { q: "x(x + 8) = 0", a: "x = 0 or −8" },
        { q: "x² + 9x + 20 = 0", a: "x = −4 or −5" }, { q: "x² − 11x + 24 = 0", a: "x = 3 or 8" }, { q: "x² + x − 30 = 0", a: "x = −6 or 5" }
      ] },
      { name: "Section B – Complete the table", table: {
        head: ["Equation", "Factorised", "Solutions"],
        rows: [
          { cells: ["x² + 3x − 10 = 0", null, null], ans: [null, "(x + 5)(x − 2) = 0", "x = −5 or 2"] },
          { cells: ["x² − 13x + 40 = 0", null, null], ans: [null, "(x − 5)(x − 8) = 0", "x = 5 or 8"] },
          { cells: ["x² − 81 = 0", null, null], ans: [null, "(x + 9)(x − 9) = 0", "x = −9 or 9"] },
          { cells: ["x² + 6x = 0", null, null], ans: [null, "x(x + 6) = 0", "x = 0 or −6"] }
        ] } },
      { name: "Section C – Rearrange first", cols: true, qs: [
        { q: "x² + 4x = 45", a: "x = −9 or 5" },
        { q: "x² = 3x + 28", a: "x = 7 or −4", w: ["x² − 3x − 28 = 0"] },
        { q: "x² = 5x", a: "x = 0 or 5", w: ["x² − 5x = 0"] },
        { q: "x² + 10 = 7x", a: "x = 2 or 5", w: ["x² − 7x + 10 = 0"] }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "A rectangle has length (x + 5) cm and width x cm. Its area is 36 cm². Find x.", svg: (() => { let s = poly([[30, 20], [250, 20], [250, 110], [30, 110]]) + t(140, 128, "x + 5", { size: 14 }) + t(260, 65, "x", { size: 14, a: "start" }); return svg(290, 140, s, "Rectangle with length x + 5 and width x", 290); })(),
          a: "x = 4", w: ["x(x + 5) = 36", "x² + 5x − 36 = 0", "(x + 9)(x − 4) = 0", "x = 4 (a length can't be −9)"] },
        { q: "I think of a number, square it and subtract 6 times the number. The answer is 16. What could the number be?", a: "8 or −2", w: ["n² − 6n = 16", "n² − 6n − 16 = 0", "(n − 8)(n + 2) = 0"] },
        { q: "The product of two consecutive whole numbers is 132. Find the numbers.", a: "11 and 12 (or −12 and −11)", w: ["n(n + 1) = 132", "n² + n − 132 = 0", "(n + 12)(n − 11) = 0"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve (x + 3)(x − 7) = 0.", lines: ["x = 3 or x = −7"], a: "x = −3 or x = 7", w: ["x + 3 = 0 gives x = −3"] },
        { q: "Solve x² = 5x.", lines: ["Divide by x: x = 5"], a: "x = 0 or x = 5", w: ["Dividing by x loses x = 0. Rearrange: x(x − 5) = 0"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that x = 3 is a solution of x² + 2x − 15 = 0 and find the other solution.", a: "~9 + 6 − 15 = 0~; other solution x = −5", w: ["(x − 3)(x + 5) = 0"] },
      { q: "Solve (x + 2)² = 49.", a: "x = 5 or x = −9", w: ["x + 2 = 7 or x + 2 = −7"] },
      { q: "A square has side x cm. A rectangle is 3 cm longer and 2 cm narrower than the square. The rectangle has area 50 cm². Find x.", a: "x = 7", w: ["(x + 3)(x − 2) = 50", "x² + x − 56 = 0", "(x + 8)(x − 7) = 0"] }
    ] }
  }
};
})();
