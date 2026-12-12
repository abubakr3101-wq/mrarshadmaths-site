// Year 8 Summer: Expanding double brackets. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { rectDim } = window.D;

// ---------- M960 Expanding double brackets ----------
NOTES.M960 = {
  notes: [
    { h: "Expanding double brackets" },
    { p: "To expand two brackets, multiply **every term** in the first bracket by **every term** in the second bracket. That gives four products. Then collect like terms." },
    { h: "(x + a)(x + b)" },
    { ex: { q: "Expand and simplify ~(x + 2)(x + 10)~.", table: { head: ["×", "x", "+10"], rows: [["x", "x²", "10x"], ["+2", "2x", "20"]] }, w: ["Grid: x², 10x, 2x, 20", "Collect the x terms: 10x + 2x = 12x", "**x² + 12x + 20**"] } },
    { h: "(x + a)(x − b)" },
    { ex: { q: "Expand and simplify ~(y + 5)(y − 1)~.", table: { head: ["×", "y", "−1"], rows: [["y", "y²", "−y"], ["+5", "5y", "−5"]] }, w: ["Keep the sign with each term: +5 × −1 = −5", "−y + 5y = 4y", "**y² + 4y − 5**"] } },
    { h: "(x + a)(b − x)" },
    { ex: { q: "Expand and simplify ~(a + 7)(8 − a)~.", w: ["a × 8 = 8a,   a × −a = −a²", "7 × 8 = 56,   7 × −a = −7a", "8a − 7a = a", "**−a² + a + 56**"] } },
    { h: "(ax + b)(x + c)" },
    { ex: { q: "Expand and simplify ~(6x + 7)(x + 4)~.", w: ["6x × x = 6x²,   6x × 4 = 24x", "7 × x = 7x,   7 × 4 = 28", "**6x² + 31x + 28**"] } },
    { h: "(ax + b)(cx + d)" },
    { ex: { q: "Expand and simplify ~(2v + 5)(7v + 3)~.", table: { head: ["×", "7v", "+3"], rows: [["2v", "14v²", "6v"], ["+5", "35v", "15"]] }, w: ["6v + 35v = 41v", "**14v² + 41v + 15**"] } },
    { h: "(ax − b)(cx − d)" },
    { ex: { q: "Expand and simplify ~(6u − 11)(2u − 7)~.", w: ["6u × 2u = 12u²,   6u × −7 = −42u", "−11 × 2u = −22u,   −11 × −7 = +77", "−42u − 22u = −64u", "**12u² − 64u + 77**"] } },
    { h: "Squaring a bracket: (x + a)²" },
    { p: "~(n + 6)²~ means ~(n + 6)(n + 6)~. Write it out as two brackets first." },
    { ex: { q: "Expand and simplify ~(n + 6)²~.", w: ["~(n + 6)(n + 6)~", "n² + 6n + 6n + 36", "**n² + 12n + 36**"] } },
    { tip: "(n + 6)² is NOT n² + 36. You must always get four products." }
  ],
  sheet: {
    title: "Expanding Double Brackets",
    intro: "Multiply every term by every term, then collect like terms.",
    toolkit: ["Multiply each term in the first bracket by each term in the second: four products", "Negative × negative = positive", "(x + a)² = (x + a)(x + a)"],
    sections: [
      { name: "Section A – Fluency", note: "Expand and simplify:", cols: true, qs: [
        { q: "~(x + 3)(x + 5)~", a: "x² + 8x + 15" },
        { q: "~(x + 4)(x + 6)~", a: "x² + 10x + 24" },
        { q: "~(x + 7)(x + 1)~", a: "x² + 8x + 7" },
        { q: "~(x + 2)(x − 5)~", a: "x² − 3x − 10", w: ["x² − 5x + 2x − 10"] },
        { q: "~(x + 6)(x − 2)~", a: "x² + 4x − 12", w: ["x² − 2x + 6x − 12"] },
        { q: "~(x − 3)(x + 8)~", a: "x² + 5x − 24", w: ["x² + 8x − 3x − 24"] },
        { q: "~(x − 4)(x − 5)~", a: "x² − 9x + 20", w: ["x² − 5x − 4x + 20"] },
        { q: "~(x + 9)(x − 9)~", a: "x² − 81", w: ["x² − 9x + 9x − 81"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Expression", "The four products", "Simplified"], rows: [
        { cells: ["~(x + 5)(x + 2)~", null, null], ans: [null, "x², 2x, 5x, 10", "x² + 7x + 10"] },
        { cells: ["~(y + 3)(y − 7)~", null, null], ans: [null, "y², −7y, 3y, −21", "y² − 4y − 21"] },
        { cells: ["~(a + 2)(6 − a)~", null, null], ans: [null, "6a, −a², 12, −2a", "−a² + 4a + 12"] },
        { cells: ["~(3x + 1)(x + 4)~", null, null], ans: [null, "3x², 12x, x, 4", "3x² + 13x + 4"] },
        { cells: ["~(m + 5)²~", null, null], ans: [null, "m², 5m, 5m, 25", "m² + 10m + 25"] }
      ] } },
      { name: "Section C – Harder brackets", note: "Expand and simplify:", cols: 2, qs: [
        { q: "~(2x + 3)(x + 5)~", a: "2x² + 13x + 15", w: ["2x² + 10x + 3x + 15"] },
        { q: "~(4x + 1)(x − 3)~", a: "4x² − 11x − 3", w: ["4x² − 12x + x − 3"] },
        { q: "~(3x + 2)(2x + 5)~", a: "6x² + 19x + 10", w: ["6x² + 15x + 4x + 10"] },
        { q: "~(5x − 2)(3x − 4)~", a: "15x² − 26x + 8", w: ["15x² − 20x − 6x + 8"] },
        { q: "~(n + 4)(7 − n)~", a: "−n² + 3n + 28", w: ["7n − n² + 28 − 4n"] },
        { q: "~(x − 6)²~", a: "x² − 12x + 36", w: ["(x − 6)(x − 6)", "x² − 6x − 6x + 36"] }
      ] },
      { name: "Section D – Applied and working backwards", qs: [
        { q: "Write an expression for the area of this rectangle. Expand and simplify your answer.", svg: rectDim({ w: 220, h: 110, top: "(x + 7) cm", side: "(x + 2) cm" }, "A rectangle with length x + 7 cm and width x + 2 cm."), a: "x² + 9x + 14 cm²", w: ["Area = (x + 7)(x + 2)", "x² + 2x + 7x + 14"] },
        { q: "~(x + a)(x + 3) = x² + 8x + 15~. Find the value of a.", a: "a = 5", w: ["a × 3 = 15, so a = 5", "Check: 5x + 3x = 8x"] },
        { q: "~(x + 4)(x + b) = x² + x − 12~. Find the value of b.", a: "b = −3", w: ["4 × b = −12, so b = −3", "Check: −3x + 4x = x"] },
        { q: "Show that ~(x + 3)² − (x + 1)² = 4x + 8~.", a: "4x + 8", w: ["(x + 3)² = x² + 6x + 9", "(x + 1)² = x² + 2x + 1", "x² + 6x + 9 − x² − 2x − 1 = 4x + 8"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Expand ~(x + 5)²~.", lines: ["(x + 5)² = x² + 25"], a: "x² + 10x + 25", w: ["Only two products were found. Write (x + 5)(x + 5)", "x² + 5x + 5x + 25"] },
        { q: "Expand and simplify ~(x + 4)(x − 3)~.", lines: ["x² − 3x + 4x + 12", "= x² + x + 12"], a: "x² + x − 12", w: ["+4 × −3 = −12, not +12"] }
      ] }
    ],
    ext: { qs: [
      { q: "A square has sides of length (2x + 3) cm. Find an expression for its area.", a: "4x² + 12x + 9 cm²", w: ["(2x + 3)(2x + 3)", "4x² + 6x + 6x + 9"] },
      { q: "Expand and simplify ~(2x − 3)(4 − x)~.", a: "−2x² + 11x − 12", w: ["8x − 2x² − 12 + 3x"] },
      { q: "A square of side x cm is cut from a square of side (x + 5) cm. Find the area that is left, in its simplest form.", svg: rectDim({ w: 170, h: 170, top: "(x + 5) cm", side: "(x + 5) cm", inner: [{ x: 0, y: 0, w: 110, h: 110, fill: "#fff", lab: "x cm" }] }, "A large square with side x + 5 cm. A smaller square with side x cm is cut from one corner."), a: "10x + 25 cm²", w: ["(x + 5)² − x²", "x² + 10x + 25 − x² = 10x + 25"] },
      { q: "~(ax + 1)(x + b) = 3x² + 7x + 2~. Find a and b.", a: "a = 3, b = 2", w: ["x² term: a = 3", "Number term: 1 × b = 2, so b = 2", "Check: 3 × 2x + x = 7x"] }
    ] }
  }
};
NOTES.M960.t = [
  ["Expand and simplify ~(x + 3)(x + 8)~.", { alg: "x² + 11x + 24" }, "Use a grid: x², 8x, 3x, 24.", ["Grid: x², 8x, 3x, 24", "8x + 3x = 11x", "x² + 11x + 24"]],
  ["Expand and simplify ~(y + 6)(y − 2)~.", { alg: "y² + 4y − 12" }, "Keep the sign with each term: +6 × −2 = −12.", ["y², −2y, 6y, −12", "−2y + 6y = 4y", "y² + 4y − 12"]],
  ["Expand and simplify ~(a + 4)(9 − a)~.", { alg: "−a² + 5a + 36" }, "a × −a = −a².", ["a × 9 = 9a, a × −a = −a²", "4 × 9 = 36, 4 × −a = −4a", "9a − 4a = 5a", "−a² + 5a + 36"]],
  ["Expand and simplify ~(5x + 2)(x + 3)~.", { alg: "5x² + 17x + 6" }, "5x × x = 5x².", ["5x × x = 5x², 5x × 3 = 15x", "2 × x = 2x, 2 × 3 = 6", "5x² + 17x + 6"]],
  ["Expand and simplify ~(3v + 4)(2v + 5)~.", { alg: "6v² + 23v + 20" }, "Use a grid: 6v², 15v, 8v, 20.", ["6v², 15v, 8v, 20", "15v + 8v = 23v", "6v² + 23v + 20"]],
  ["Expand and simplify ~(4u − 5)(3u − 2)~.", { alg: "12u² − 23u + 10" }, "−5 × −2 = +10.", ["4u × 3u = 12u², 4u × −2 = −8u", "−5 × 3u = −15u, −5 × −2 = +10", "−8u − 15u = −23u", "12u² − 23u + 10"]],
  ["Expand and simplify ~(n + 7)²~.", { alg: "n² + 14n + 49" }, "Write it as (n + 7)(n + 7).", ["(n + 7)(n + 7)", "n² + 7n + 7n + 49", "n² + 14n + 49"]]
];
NOTES.M960.g = [["Expanding two brackets always gives [?four|4] products before you collect like terms.", "(x + 1)(x + 2) = x² + 2x + x + 2 = x² + [?3x] + 2"], null, "Multiply every term in the first bracket by every term in the second."];
})();
