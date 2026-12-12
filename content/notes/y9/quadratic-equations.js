// Year 9 Autumn: Factorising and solving quadratic equations. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, poly, ln, rectDim } = window.D;
const big = x => x.replace('class="dg"', 'class="dg big"');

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

// Square of side `outer` with a smaller square in the corner (cut out) or centre (frame).
function sqCut(outer, inner, o = {}, label) {
  const x0 = 50, y0 = 30, S = 180, s2 = o.size || 70, cx = o.centre ? x0 + (S - s2) / 2 : x0 + S - s2, cy = o.centre ? y0 + (S - s2) / 2 : y0 + S - s2;
  let s = `<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="rgba(29,78,216,0.22)" stroke="#17223b" stroke-width="2"/>` + `<rect x="${cx}" y="${cy}" width="${s2}" height="${s2}" fill="#fff" stroke="#17223b" stroke-width="2"/>`;
  s += t(x0 + S / 2, y0 - 13, outer, { size: 16 }) + t(x0 - 8, y0 + S / 2, outer, { size: 16, a: "end" });
  s += o.centre ? t(cx + s2 / 2, cy + s2 / 2, inner, { size: 15 }) : t(cx + s2 / 2, y0 + S + 16, inner, { size: 15 }) + t(x0 + S + 8, cy + s2 / 2, inner, { size: 15, a: "start" });
  const W = x0 + S + 70;
  return big(svg(W, y0 + S + 30, s, label, W));
}

NOTES.U178 = {
  notes: [
    { h: "Expanding and factorising are opposites" },
    { p: "Expanding (x + 3)(x + 4) gives x² + 7x + 12. **Factorising** goes backwards: it turns x² + 7x + 12 back into two brackets." },
    { svg: areaModel(["x", "+ 4"], ["x", "+ 3"], ["x²", "4x", "3x", "12"], "Area model: a rectangle with sides x + 4 and x + 3, split into x squared, 4x, 3x and 12."), cap: "(x + 3)(x + 4) = x² + 4x + 3x + 12 = x² + 7x + 12" },
    { h: "Factorising x² + bx + c" },
    { key: ["Find two numbers that MULTIPLY to give c and ADD to give b", "x² + bx + c = (x + p)(x + q) where p × q = c and p + q = b"] },
    { ex: { q: "Factorise x² + 7x + 12.", w: ["Pairs that multiply to 12: 1 × 12, 2 × 6, **3 × 4**", "3 + 4 = 7 ✓", "**(x + 3)(x + 4)**"] } },
    { ex: { q: "Factorise x² + 14x + 40.", w: ["40 has many factor pairs: 1 × 40, 2 × 20, **4 × 10**, 5 × 8", "Only 4 + 10 = 14", "**(x + 4)(x + 10)**"] } },
    { ex: { q: "Factorise x² + 2x − 15.", w: ["Multiply to −15, add to +2: one positive, one negative", "5 × (−3) = −15 and 5 + (−3) = 2", "**(x + 5)(x − 3)**"] } },
    { ex: { q: "Factorise x² − 4x − 21.", w: ["Multiply to −21, add to −4", "(−7) × 3 = −21 and −7 + 3 = −4", "**(x − 7)(x + 3)**"] } },
    { ex: { q: "Factorise x² − 9x + 20.", w: ["Multiply to +20, add to −9: both negative", "(−4) × (−5) = 20 and −4 + (−5) = −9", "**(x − 4)(x − 5)**"] } },
    { table: { head: ["c", "b", "Signs in the brackets"], rows: [["+", "+", "both +"], ["+", "−", "both −"], ["−", "+ or −", "one +, one −"]] } },
    { h: "Two identical brackets" },
    { ex: { q: "Factorise x² − 10x + 25.", w: ["(−5) × (−5) = 25 and −5 + (−5) = −10", "(x − 5)(x − 5) = **(x − 5)²**"] } },
    { tip: "Always check by expanding your answer. (x + 5)(x − 3) = x² − 3x + 5x − 15 = x² + 2x − 15 ✓" }
  ],
  sheet: {
    title: "Factorising Quadratics",
    intro: "Factorise. Check by expanding.",
    toolkit: ["x² + bx + c = (x + p)(x + q)", "p × q = c      p + q = b"],
    sections: [
      { name: "Section A – Fluency", note: "Factorise:", cols: true, qs: [
        { q: "x² + 8x + 15", a: "(x + 3)(x + 5)" },
        { q: "x² + 9x + 20", a: "(x + 4)(x + 5)" },
        { q: "x² + 11x + 18", a: "(x + 2)(x + 9)" },
        { q: "x² + 13x + 12", a: "(x + 1)(x + 12)" }
      ] },
      { name: "Section B – Many factor pairs", note: "Find two numbers that multiply to give c and add to give b.", table: {
        head: ["Quadratic", "Multiply to", "Add to", "Two numbers", "Factorised"],
        rows: [
          { cells: ["x² + 14x + 48", null, null, null, null], ans: [null, "48", "14", "6 and 8", "(x + 6)(x + 8)"] },
          { cells: ["x² + 26x + 48", null, null, null, null], ans: [null, "48", "26", "2 and 24", "(x + 2)(x + 24)"] },
          { cells: ["x² + 19x + 60", null, null, null, null], ans: [null, "60", "19", "4 and 15", "(x + 4)(x + 15)"] },
          { cells: ["x² + 17x + 72", null, null, null, null], ans: [null, "72", "17", "8 and 9", "(x + 8)(x + 9)"] },
          { cells: ["x² + 22x + 72", null, null, null, null], ans: [null, "72", "22", "4 and 18", "(x + 4)(x + 18)"] }
        ] } },
      { name: "Section C – Negative terms", note: "Factorise:", cols: true, qs: [
        { q: "x² + 4x − 21", a: "(x + 7)(x − 3)" },
        { q: "x² + x − 56", a: "(x + 8)(x − 7)" },
        { q: "x² − 3x − 28", a: "(x − 7)(x + 4)" },
        { q: "x² − 5x − 36", a: "(x − 9)(x + 4)" },
        { q: "x² − 10x + 21", a: "(x − 3)(x − 7)" },
        { q: "x² − 13x + 40", a: "(x − 5)(x − 8)" }
      ] },
      { name: "Section D – Identical brackets", note: "Factorise:", cols: true, qs: [
        { q: "x² + 12x + 36", a: "(x + 6)²" },
        { q: "x² − 8x + 16", a: "(x − 4)²" },
        { q: "x² − 14x + 49", a: "(x − 7)²" },
        { q: "x² + 20x + 100", a: "(x + 10)²" }
      ] },
      { name: "Section E – Area models", note: "Fill in the missing parts, then write the factorised form.", qs: [
        { q: "x² + 7x + 10", svg: areaModel(["x", "?"], ["x", "?"], ["x²", "?", "?", "10"], "Area model for x squared plus 7x plus 10 with blanks."), a: "(x + 2)(x + 5)", w: ["Sides + 5 and + 2; parts 5x and 2x"] },
        { q: "x² + 3x − 10", svg: areaModel(["x", "?"], ["x", "?"], ["x²", "?", "?", "−10"], "Area model for x squared plus 3x minus 10 with blanks."), a: "(x + 5)(x − 2)", w: ["Sides + 5 and − 2; parts 5x and −2x"] }
      ] },
      { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Factorise x² + 2x − 15.", lines: ["(x − 5)(x + 3)"], a: "(x + 5)(x − 3)", w: ["Expanding gives x² − 2x − 15. The signs are the wrong way round"] },
        { q: "Factorise x² − 9x + 20.", lines: ["(x + 4)(x + 5)"], a: "(x − 4)(x − 5)", w: ["+4 + 5 = +9, but we need −9. Both numbers must be negative"] }
      ] }
    ],
    ext: { qs: [
      { q: "This area model shows x² + bx − 24. One part is −3x. Fill in the missing parts, find b and factorise the expression.", svg: areaModel(["x", "?"], ["x", "?"], ["x²", "?", "−3x", "−24"], "Area model with x squared, an unknown part, −3x and −24."), a: "b = 5, so (x + 8)(x − 3)", w: ["−3x means one side is − 3", "−24 ÷ (−3) = 8, so the other side is + 8 and that part is 8x", "8x − 3x = 5x"] },
      { q: "The rectangle has area (x² + 11x + 24) cm². Its width is (x + 3) cm. Find an expression for its perimeter.", svg: rectDim({ w: 260, h: 110, top: "length?", side: "(x + 3) cm", inner: [{ x: 0, y: 0, w: 260, h: 110, lab: "Area = x² + 11x + 24", fill: "rgba(29,78,216,0.10)" }] }, "A rectangle with area x squared plus 11x plus 24 and width x + 3."), a: "(4x + 22) cm", w: ["x² + 11x + 24 = (x + 3)(x + 8), so the length is (x + 8) cm", "2(x + 8) + 2(x + 3) = 4x + 22"] },
      { q: "A square has area (x² − 16x + 64) cm². Find an expression for its perimeter, and the perimeter when x = 13.", svg: rectDim({ w: 150, h: 150, top: "", side: "", inner: [{ x: 0, y: 0, w: 150, h: 150, lab: "x² − 16x + 64", fill: "rgba(29,78,216,0.10)" }] }, "A square with area x squared minus 16x plus 64."), a: "(4x − 32) cm, which is 20 cm when x = 13", w: ["x² − 16x + 64 = (x − 8)², so each side is (x − 8) cm", "4(x − 8) = 4x − 32", "4 × 13 − 32 = 20"] },
      { q: "x² + kx + 18 factorises using whole numbers. Find all the possible values of k.", a: "19, 11, 9, −9, −11, −19", w: ["18 = 1 × 18, 2 × 9, 3 × 6, with sums 19, 11, 9", "Both numbers can be negative too: −19, −11, −9"] }
    ] }
  }
};

NOTES.U963 = {
  notes: [
    { h: "Difference of two squares" },
    { p: "When one square is **subtracted** from another, there is a short cut. Notice that the x terms cancel when you expand:" },
    { ex: { q: "Expand (x + 4)(x − 4).", w: ["x² − 4x + 4x − 16", "= **x² − 16**"] } },
    { key: ["a² − b² = (a + b)(a − b)"] },
    { svg: sqCut("a", "b", {}, "A big square of side a with a small square of side b cut from the corner. The shaded area is a squared minus b squared."), cap: "The shaded area is a² − b². It can be cut and rearranged into a rectangle (a + b) by (a − b)." },
    { ex: { q: "Factorise x² − 81.", w: ["81 = 9²", "**(x + 9)(x − 9)**"] } },
    { ex: { q: "Factorise 4x² − 25.", w: ["4x² = (2x)² and 25 = 5²", "**(2x + 5)(2x − 5)**"] } },
    { ex: { q: "Factorise 9x² − y² and x² − 49y².", w: ["9x² = (3x)²: **(3x + y)(3x − y)**", "49y² = (7y)²: **(x + 7y)(x − 7y)**"] } },
    { ex: { q: "Factorise 16x² − 81y².", w: ["16x² = (4x)² and 81y² = (9y)²", "**(4x + 9y)(4x − 9y)**"] } },
    { tip: "It must be a subtraction. x² + 16 does NOT factorise. Learn your squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144." }
  ],
  sheet: {
    title: "Difference of Two Squares",
    intro: "Factorise.",
    toolkit: ["a² − b² = (a + b)(a − b)", "Squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144"],
    sections: [
      { name: "Section A – Fluency", note: "Factorise:", cols: true, qs: [
        { q: "x² − 16", a: "(x + 4)(x − 4)" },
        { q: "x² − 81", a: "(x + 9)(x − 9)" },
        { q: "x² − 1", a: "(x + 1)(x − 1)" },
        { q: "x² − 144", a: "(x + 12)(x − 12)" },
        { q: "y² − 49", a: "(y + 7)(y − 7)" },
        { q: "x² − 121", a: "(x + 11)(x − 11)" }
      ] },
      { name: "Section B – Complete the table", note: "Write each expression as a² − b², then factorise.", table: {
        head: ["Expression", "a", "b", "Factorised"],
        rows: [
          { cells: ["4x² − 25", null, null, null], ans: [null, "2x", "5", "(2x + 5)(2x − 5)"] },
          { cells: ["9x² − 49", null, null, null], ans: [null, "3x", "7", "(3x + 7)(3x − 7)"] },
          { cells: ["16x² − 1", null, null, null], ans: [null, "4x", "1", "(4x + 1)(4x − 1)"] },
          { cells: ["36x² − 25", null, null, null], ans: [null, "6x", "5", "(6x + 5)(6x − 5)"] },
          { cells: ["49x² − 100", null, null, null], ans: [null, "7x", "10", "(7x + 10)(7x − 10)"] }
        ] } },
      { name: "Section C – Two letters", note: "Factorise:", cols: true, qs: [
        { q: "16x² − y²", a: "(4x + y)(4x − y)" },
        { q: "x² − 9y²", a: "(x + 3y)(x − 3y)" },
        { q: "25a² − b²", a: "(5a + b)(5a − b)" },
        { q: "a² − 36b²", a: "(a + 6b)(a − 6b)" },
        { q: "4x² − 81y²", a: "(2x + 9y)(2x − 9y)" },
        { q: "64p² − 49q²", a: "(8p + 7q)(8p − 7q)" }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "(3x + ☐)(3x − ☐) = 9x² − 100. What goes in the boxes?", a: "10" },
        { q: "(☐ + 5y)(☐ − 5y) = 49x² − 25y². What goes in the boxes?", a: "7x" },
        { q: "A square of side 2x cm has a square of side 3 cm cut from the corner. Write the shaded area as a difference of two squares, then factorise it.", svg: sqCut("2x cm", "3 cm", {}, "A square of side 2x cm with a square of side 3 cm cut from the corner."), a: "4x² − 9 = (2x + 3)(2x − 3) cm²" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Factorise x² + 25.", lines: ["(x + 5)(x − 5)"], a: "It does not factorise", w: ["(x + 5)(x − 5) = x² − 25. A sum of two squares cannot be factorised this way"] },
        { q: "Factorise 4x² − 9y².", lines: ["(4x + 9y)(4x − 9y)"], a: "(2x + 3y)(2x − 3y)", w: ["4x² = (2x)² and 9y² = (3y)², so a = 2x and b = 3y"] }
      ] }
    ],
    ext: { qs: [
      { q: "A square of side (x + 5) cm has a square of side 5 cm cut from the corner. Show that the area left is x(x + 10) cm².", svg: sqCut("(x + 5) cm", "5 cm", {}, "A square of side (x + 5) cm with a square of side 5 cm cut from the corner."), a: "(x + 5)² − 5² = (x + 5 + 5)(x + 5 − 5) = x(x + 10)" },
      { q: "A square photo of side 4b cm sits in the middle of a square frame of side 9a cm. Find the area of the frame in factorised form.", svg: sqCut("9a cm", "4b cm", { centre: true, size: 90 }, "A square frame of side 9a cm with a square photo of side 4b cm in the middle."), a: "(9a + 4b)(9a − 4b) cm²", w: ["Frame = 81a² − 16b²", "= (9a)² − (4b)²"] },
      { q: "Use the difference of two squares to work out 7.5² − 2.5² and 101² − 99² without a calculator.", a: "50 and 400", w: ["(7.5 + 2.5)(7.5 − 2.5) = 10 × 5", "(101 + 99)(101 − 99) = 200 × 2"] }
    ] }
  }
};

NOTES.U228 = {
  notes: [
    { h: "If two things multiply to make zero…" },
    { p: "…then one of them must be zero. This is the key idea for solving quadratic equations by factorising." },
    { key: ["If A × B = 0 then A = 0 or B = 0"] },
    { ex: { q: "Solve (x + 1)(x + 6) = 0 and x(x + 10) = 0.", w: ["x + 1 = 0 or x + 6 = 0: **x = −1 or x = −6**", "x = 0 or x + 10 = 0: **x = 0 or x = −10**"] } },
    { steps: ["Rearrange so one side is 0: x² + bx + c = 0.", "Factorise.", "Set each bracket equal to 0 and solve."] },
    { ex: { q: "Solve x² − 8x = 0.", w: ["Common factor x: x(x − 8) = 0", "**x = 0 or x = 8**"] } },
    { ex: { q: "Solve x² + 10x + 21 = 0.", w: ["(x + 3)(x + 7) = 0", "**x = −3 or x = −7**"] } },
    { ex: { q: "Solve x² + 4x − 45 = 0.", w: ["(x + 9)(x − 5) = 0", "**x = −9 or x = 5**"] } },
    { ex: { q: "Solve x² − 12x + 35 = 0.", w: ["(x − 5)(x − 7) = 0", "**x = 5 or x = 7**"] } },
    { ex: { q: "Solve x² − 24 = 5x.", w: ["Make one side 0: x² − 5x − 24 = 0", "(x − 8)(x + 3) = 0", "**x = 8 or x = −3**"] } },
    { tip: "The signs swap: (x + 3) = 0 gives x = −3. Don't divide both sides by x in x² = 5x: you would lose the answer x = 0." }
  ],
  sheet: {
    title: "Solving Quadratics by Factorising",
    intro: "Give both solutions.",
    toolkit: ["Make one side 0 → factorise → set each bracket = 0", "(x + 3)(x − 7) = 0 → x = −3 or x = 7"],
    sections: [
      { name: "Section A – Already factorised", note: "Solve:", cols: true, qs: [
        { q: "(x + 2)(x − 6) = 0", a: "x = −2 or 6" },
        { q: "(x − 1)(x − 9) = 0", a: "x = 1 or 9" },
        { q: "(x + 4)(x + 10) = 0", a: "x = −4 or −10" },
        { q: "x(x + 8) = 0", a: "x = 0 or −8" },
        { q: "x(x − 11) = 0", a: "x = 0 or 11" },
        { q: "(x − 3)(x + 12) = 0", a: "x = 3 or −12" }
      ] },
      { name: "Section B – Factorise and solve", note: "Solve:", cols: true, qs: [
        { q: "x² − 9x = 0", a: "x = 0 or 9" },
        { q: "x² + 5x = 0", a: "x = 0 or −5" },
        { q: "x² + 9x + 20 = 0", a: "x = −4 or −5" },
        { q: "x² + 3x − 40 = 0", a: "x = −8 or 5" },
        { q: "x² − 11x + 24 = 0", a: "x = 3 or 8" },
        { q: "x² − 2x − 48 = 0", a: "x = 8 or −6" }
      ] },
      { name: "Section C – Complete the table", table: {
        head: ["Equation", "Factorised", "Solutions"],
        rows: [
          { cells: ["x² + 3x − 10 = 0", null, null], ans: [null, "(x + 5)(x − 2) = 0", "x = −5 or 2"] },
          { cells: ["x² − 13x + 40 = 0", null, null], ans: [null, "(x − 5)(x − 8) = 0", "x = 5 or 8"] },
          { cells: ["x² − 4x − 21 = 0", null, null], ans: [null, "(x − 7)(x + 3) = 0", "x = 7 or −3"] },
          { cells: ["x² + 6x = 0", null, null], ans: [null, "x(x + 6) = 0", "x = 0 or −6"] }
        ] } },
      { name: "Section D – Rearrange first", note: "Solve:", cols: true, qs: [
        { q: "x² + 4x = 45", a: "x = −9 or 5", w: ["x² + 4x − 45 = 0"] },
        { q: "x² = 3x + 28", a: "x = 7 or −4", w: ["x² − 3x − 28 = 0"] },
        { q: "x² − 30 = 7x", a: "x = 10 or −3", w: ["x² − 7x − 30 = 0"] },
        { q: "x² + 10 = 7x", a: "x = 2 or 5", w: ["x² − 7x + 10 = 0"] }
      ] },
      { name: "Section E – Problems", qs: [
        { q: "A rectangle has length (x + 5) cm and width x cm. Its area is 36 cm². Find x.", svg: rectDim({ w: 240, h: 100, top: "(x + 5) cm", side: "x cm" }, "A rectangle with length x + 5 and width x."), a: "x = 4", w: ["x(x + 5) = 36", "x² + 5x − 36 = 0", "(x + 9)(x − 4) = 0", "x = 4 (a length cannot be −9)"] },
        { q: "I think of a number, square it and subtract 6 times the number. The answer is 16. What could the number be?", a: "8 or −2", w: ["n² − 6n = 16", "n² − 6n − 16 = 0", "(n − 8)(n + 2) = 0"] },
        { q: "The product of two consecutive whole numbers is 132. Find the numbers.", a: "11 and 12 (or −12 and −11)", w: ["n(n + 1) = 132", "n² + n − 132 = 0", "(n + 12)(n − 11) = 0"] }
      ] },
      { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Solve (x + 3)(x − 7) = 0.", lines: ["x = 3 or x = −7"], a: "x = −3 or x = 7", w: ["x + 3 = 0 gives x = −3"] },
        { q: "Solve x² = 5x.", lines: ["Divide by x: x = 5"], a: "x = 0 or x = 5", w: ["Dividing by x loses x = 0. Rearrange: x(x − 5) = 0"] }
      ] }
    ],
    ext: { qs: [
      { q: "The rectangle has an area of 60 cm². Find its perimeter.", svg: rectDim({ w: 260, h: 110, top: "(x + 7) cm", side: "(x + 3) cm" }, "A rectangle with length (x + 7) cm and width (x + 3) cm."), a: "32 cm", w: ["(x + 7)(x + 3) = 60", "x² + 10x + 21 = 60, so x² + 10x − 39 = 0", "(x + 13)(x − 3) = 0, so x = 3", "Sides 10 cm and 6 cm"] },
      { q: "A square garden of side x m has a path 1 m wide all the way round it. The garden and path together cover 64 m². Find x.", svg: rectDim({ w: 200, h: 200, top: "", side: "", fill: "rgba(29,78,216,0.10)", inner: [{ x: 22, y: 22, w: 156, h: 156, lab: "garden: x m by x m", fill: "#fff" }] }, "A square garden with a 1 m path all the way round it.") , a: "x = 6", w: ["The outside square has side (x + 2) m", "(x + 2)² = 64, so x² + 4x + 4 = 64", "x² + 4x − 60 = 0", "(x + 10)(x − 6) = 0, and a length cannot be −10"] },
      { q: "A rectangle is 3 cm longer and 2 cm narrower than a square of side x cm. The rectangle has an area of 50 cm². Find x.", svg: rectDim({ w: 150, h: 150, top: "x cm", side: "x cm" }, "A square of side x cm.") + rectDim({ w: 200, h: 110, top: "(x + 3) cm", side: "(x − 2) cm" }, "A rectangle (x + 3) cm by (x − 2) cm."), a: "x = 7", w: ["(x + 3)(x − 2) = 50", "x² + x − 6 = 50, so x² + x − 56 = 0", "(x + 8)(x − 7) = 0"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9Q = { areaModel };
const F = a => ({ fac: a, label: "Your answer (like (x + 2)(x + 5))", keys: ["²"] });
const S2 = (a, b) => ({ kind: "sols", ans: [a, b], keys: ["or"], label: "Your answer (like x = 2 or x = −3)" });
NOTES.U178.t = [
  ["Factorise x² + 8x + 15.", F("(x + 3)(x + 5)"), "Find two numbers that multiply to 15 and add to 8.", ["3 × 5 = 15 and 3 + 5 = 8", "(x + 3)(x + 5)"]],
  ["Factorise x² + 13x + 36.", F("(x + 4)(x + 9)"), "Pairs for 36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6.", ["4 × 9 = 36 and 4 + 9 = 13", "(x + 4)(x + 9)"]],
  ["Factorise x² + 3x − 18.", F("(x + 6)(x − 3)"), "One number is positive and one is negative.", ["6 × (−3) = −18 and 6 + (−3) = 3", "(x + 6)(x − 3)"]],
  ["Factorise x² − 5x − 24.", F("(x − 8)(x + 3)"), "Multiply to −24, add to −5.", ["(−8) × 3 = −24 and −8 + 3 = −5", "(x − 8)(x + 3)"]],
  ["Factorise x² − 11x + 28.", F("(x − 4)(x − 7)"), "Both numbers are negative.", ["(−4) × (−7) = 28 and −4 + (−7) = −11", "(x − 4)(x − 7)"]],
  ["Factorise x² − 14x + 49.", F("(x − 7)²"), "(−7) × (−7) = 49.", ["(−7) × (−7) = 49 and −7 + (−7) = −14", "(x − 7)(x − 7) = (x − 7)²"]]
];
NOTES.U178.g = [["To factorise x² + bx + c, find two numbers that [?multiply] to give c and [?add] to give b."], ["multiply", "add", "subtract"]];
NOTES.U963.t = [
  ["Expand (x + 6)(x − 6).", { alg: "x² − 36" }, "The x terms cancel out.", ["x² − 6x + 6x − 36", "x² − 36"]],
  ["Factorise x² − 64.", F("(x + 8)(x − 8)"), "64 = 8².", ["64 = 8²", "(x + 8)(x − 8)"]],
  ["Factorise 9x² − 16.", F("(3x + 4)(3x − 4)"), "9x² = (3x)² and 16 = 4².", ["(3x)² − 4²", "(3x + 4)(3x − 4)"]],
  ["Factorise 25x² − y².", F("(5x + y)(5x − y)"), "25x² = (5x)².", ["(5x)² − y²", "(5x + y)(5x − y)"]],
  ["Factorise 36x² − 49y².", F("(6x + 7y)(6x − 7y)"), "36x² = (6x)² and 49y² = (7y)².", ["(6x)² − (7y)²", "(6x + 7y)(6x − 7y)"]]
];
NOTES.U963.g = [["a² − b² = (a + b)([?a − b|a-b])", "x² + 9 [?does not|doesn't] factorise, because it is not a subtraction."], null, "The difference of two squares must be a subtraction."];
NOTES.U228.t = [
  ["Solve (x + 4)(x − 2) = 0.", S2(-4, 2), "Set each bracket equal to 0.", ["x + 4 = 0 or x − 2 = 0", "x = −4 or x = 2"]],
  ["Solve x² + 6x = 0.", S2(0, -6), "Take out the common factor x.", ["x(x + 6) = 0", "x = 0 or x = −6"]],
  ["Solve x² + 9x + 20 = 0.", S2(-4, -5), "Factorise first.", ["(x + 4)(x + 5) = 0", "x = −4 or x = −5"]],
  ["Solve x² + 2x − 35 = 0.", S2(-7, 5), "Factorise: multiply to −35, add to 2.", ["(x + 7)(x − 5) = 0", "x = −7 or x = 5"]],
  ["Solve x² − 10x + 21 = 0.", S2(3, 7), "Both numbers in the brackets are negative.", ["(x − 3)(x − 7) = 0", "x = 3 or x = 7"]],
  ["Solve x² − 18 = 3x.", S2(6, -3), "Make one side 0 first.", ["x² − 3x − 18 = 0", "(x − 6)(x + 3) = 0", "x = 6 or x = −3"]]
];
NOTES.U228.g = [["If A × B = 0, then A = 0 [?or] B = 0.", "(x − 3) = 0 gives x = [?3]."], ["or", "and", "3", "−3"]];
})();
