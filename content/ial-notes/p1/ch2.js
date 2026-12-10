// IAL Pure 1, Chapter 2: Quadratics. Mr Arshad's own notes and examples, in the order of the Pure 1 book.
(() => {
const { chapter, sketch, INK } = window.IALD;

// y = x² − 4x − 5: roots −1 and 5, y-intercept −5, vertex (2, −9).
const quadA = sketch({ x: [-3, 7], y: [-11, 9], W: 330, H: 250,
  curves: [{ f: x => x * x - 4 * x - 5, a: -2.3, b: 6.3 }],
  pts: [[-1, 0, "(−1, 0)", -8, -12], [5, 0, "(5, 0)", 8, -12], [0, -5, "(0, −5)", -8, 2], [2, -9, "(2, −9)", 10, 6]] },
  "Sketch of y = x² − 4x − 5: a U-shaped curve crossing the x-axis at −1 and 5, the y-axis at −5, with turning point (2, −9).");
// y = −x² + 2x + 8: roots −2 and 4, y-intercept 8, vertex (1, 9).
const quadB = sketch({ x: [-4, 6], y: [-6, 11], W: 330, H: 250,
  curves: [{ f: x => -x * x + 2 * x + 8, a: -3, b: 5 }],
  pts: [[-2, 0, "(−2, 0)", -8, 14], [4, 0, "(4, 0)", 8, 14], [0, 8, "(0, 8)", -8, 0], [1, 9, "(1, 9)", 10, -6]] },
  "Sketch of y = −x² + 2x + 8: an upside-down U crossing the x-axis at −2 and 4, the y-axis at 8, with turning point (1, 9).");
// Three cases of the discriminant.
const disc = (f, lab) => sketch({ x: [-3, 3], y: [-3, 5], W: 190, H: 160, origin: false, curves: [{ f, a: -3, b: 3 }], text: [[0.25, -2.4, lab, { size: 13, b: true, a: "start" }]] }, "Quadratic graph: " + lab);
const discFigs = `<div class="row-figs">${disc(x => x * x - 2, "b² − 4ac > 0")}${disc(x => x * x, "b² − 4ac = 0")}${disc(x => x * x + 1.5, "b² − 4ac < 0")}</div>`;

chapter("p1", { n: 2, title: "Quadratics", secs: [
{ id: "2.1", title: "Solving quadratic equations", keys: "solve quadratic factorising formula roots", tries: [
  { q: "Solve ~3x² + 5x = 2~", kind: "sols", ans: ["1/3", -2], hint: "Rearrange to ~3x² + 5x − 2 = 0~, then factorise.", w: ["~3x² + 5x − 2 = 0~", "~(3x − 1)(x + 2) = 0~", "**x = {1/3}** or **x = −2**"] },
  { q: "Solve ~(x + 2)² = 5~, giving exact answers.", kind: "sols", exact: true, ans: ["-2 + √5", "-2 - √5"], show: "x = −2 ± √5", hint: "Square root both sides. Don't forget ~±~.", w: ["~x + 2 = ±√5~", "**x = −2 ± √5**"] },
  { q: "Solve ~2x² − 6x + 1 = 0~, giving your answers in simplest surd form.", kind: "sols", exact: true, ans: ["(3 + √7)/2", "(3 - √7)/2"], show: "x = {3 ± √7/2}", hint: "~a = 2~, ~b = −6~, ~c = 1~. ~b² − 4ac = 36 − 8 = 28~, and ~√28 = 2√7~.", w: ["~x = {6 ± √28/4} = {6 ± 2√7/4}~", "**x = {3 ± √7/2}**"] },
  { q: "Solve ~x⁴ − 5x² + 4 = 0~. There are four solutions.", kind: "sols", ans: [1, -1, 2, -2], hint: "Let ~u = x²~: ~u² − 5u + 4 = 0~.", w: ["~(u − 1)(u − 4) = 0~", "~x² = 1~ or ~x² = 4~", "**x = ±1, x = ±2**"] }
], notes: [
  { p: "A quadratic equation has the form ~ax² + bx + c = 0~, where ~a ≠ 0~. It can have two, one or no real solutions (also called **roots**)." },
  { h: "By factorising" },
  { steps: ["Rearrange so one side is 0.", "Factorise the quadratic.", "Set each bracket equal to 0 and solve."] },
  { ex: { q: "Solve ~2x² − 5x = 3~", w: ["~2x² − 5x − 3 = 0~", "~(2x + 1)(x − 3) = 0~", "**x = −{1/2}** or **x = 3**"] } },
  { ex: { q: "Solve ~(x − 4)² = 7~", w: ["Square root both sides: ~x − 4 = ±√7~", "**x = 4 + √7** or **x = 4 − √7**"] } },
  { h: "Using the quadratic formula" },
  { key: "The solutions of ~ax² + bx + c = 0~ are ~x = {−b ± √(b² − 4ac)/2a}~" },
  { ex: { q: "Solve ~3x² + 4x − 2 = 0~, giving your answers in surd form.", w: ["~a = 3~, ~b = 4~, ~c = −2~", "~x = {−4 ± √(16 + 24)/6} = {−4 ± √40/6}~", "~√40 = 2√10~, so ~x = {−4 ± 2√10/6}~", "**x = {−2 ± √10/3}**"] } },
  { h: "Hidden quadratics" },
  { p: "Some equations are quadratics in disguise. Spot a substitution like ~u = x²~ or ~u = √x~." },
  { ex: { q: "Solve ~x⁴ − 10x² + 9 = 0~", w: ["Let ~u = x²~: ~u² − 10u + 9 = 0~", "~(u − 1)(u − 9) = 0~, so ~u = 1~ or ~u = 9~", "~x² = 1~ or ~x² = 9~", "**x = ±1, x = ±3**"] } },
  { tip: "Never divide both sides by ~x~ to \"cancel\" it. In ~x² = 5x~ you would lose the solution ~x = 0~. Rearrange to ~x(x − 5) = 0~ instead." }
] },

{ id: "2.2", title: "Completing the square", keys: "completing the square turning point vertex", tries: [
  { q: "Write ~x² − 10x + 7~ in the form ~(x + p)² + q~", kind: "fx", ans: "(x - 5)^2 - 18", test: YT.T.square, hint: "Half of ~−10~ is ~−5~. Then subtract ~(−5)² = 25~.", w: ["~(x − 5)² − 25 + 7~", "= **(x − 5)² − 18**"] },
  { q: "Write ~3x² + 12x − 2~ in the form ~a(x + p)² + q~", kind: "fx", ans: "3(x + 2)^2 - 14", test: YT.T.square, hint: "~3(x² + 4x) − 2~. Complete the square inside the bracket.", w: ["~3[(x + 2)² − 4] − 2~", "~3(x + 2)² − 12 − 2~", "= **3(x + 2)² − 14**"] },
  { q: "Write ~5 + 6x − x²~ in the form ~p − (x + q)²~", kind: "fx", ans: "14 - (x - 3)^2", test: YT.T.square, hint: "~−(x² − 6x) + 5~, and ~x² − 6x = (x − 3)² − 9~.", w: ["~−[(x − 3)² − 9] + 5~", "= **14 − (x − 3)²**"] },
  { q: "Solve ~x² + 4x − 3 = 0~ by completing the square. Give exact answers.", kind: "sols", exact: true, ans: ["-2 + √7", "-2 - √7"], show: "x = −2 ± √7", hint: "~x² + 4x − 3 = (x + 2)² − 7~", w: ["~(x + 2)² − 7 = 0~", "~(x + 2)² = 7~", "**x = −2 ± √7**"] }
], notes: [
  { key: ["~x² + bx = (x + {b/2})² − ({b/2})²~"] },
  { p: "Halve the coefficient of ~x~ to get the number in the bracket, then subtract that number squared." },
  { ex: { q: "Write ~x² + 8x − 3~ in the form ~(x + p)² + q~", w: ["Half of 8 is 4: ~(x + 4)² − 16 − 3~", "= **(x + 4)² − 19**"] } },
  { h: "When ~a ≠ 1~" },
  { steps: ["Take ~a~ out as a factor of the ~x²~ and ~x~ terms.", "Complete the square inside the bracket.", "Multiply out the outer bracket and simplify."] },
  { ex: { q: "Write ~2x² − 12x + 5~ in the form ~a(x + p)² + q~", w: ["~2(x² − 6x) + 5~", "~2[(x − 3)² − 9] + 5~", "~2(x − 3)² − 18 + 5~", "= **2(x − 3)² − 13**"] } },
  { ex: { q: "Write ~7 + 4x − x²~ in the form ~p − (x + q)²~", w: ["~−(x² − 4x) + 7~", "~−[(x − 2)² − 4] + 7~", "= **11 − (x − 2)²**"] } },
  { h: "Solving by completing the square" },
  { ex: { q: "Solve ~x² − 6x + 2 = 0~ by completing the square. Give exact answers.", w: ["~(x − 3)² − 9 + 2 = 0~", "~(x − 3)² = 7~", "~x − 3 = ±√7~", "**x = 3 ± √7**"] } },
  { p: "Completing the square on ~ax² + bx + c = 0~ in general gives the quadratic formula." },
  { tip: "When ~a~ is taken out as a factor, it must also multiply the number you subtract: ~2[(x − 3)² − 9]~ gives ~−18~, not ~−9~." }
] },

{ id: "2.3", title: "Functions", keys: "function notation domain range roots f(x)", tries: [
  { q: "~f(x) = 2x² + x~", parts: [
    { label: "Find ~f(−3)~", kind: "num", neg: true, ans: 15 },
    { label: "Solve ~f(x) = 6~", kind: "sols", ans: ["3/2", -2] }],
    hint: "For the second part: ~2x² + x − 6 = 0~ factorises to ~(2x − 3)(x + 2)~.", w: ["~f(−3) = 2(9) + (−3) =~ **15**", "~2x² + x − 6 = 0~", "~(2x − 3)(x + 2) = 0~", "**x = {3/2}** or **x = −2**"] },
  { q: "~g(x) = x² − 8x + 20~, ~x ∈ ℝ~. Find the range of ~g~.", kind: "ineq", ans: "g >= 4", show: "g(x) ≥ 4", keys: ["≥", "≤"], hint: "Complete the square: ~x² − 8x + 20 = (x − 4)² + 4~.", w: ["~g(x) = (x − 4)² + 4~", "~(x − 4)² ≥ 0~, so **g(x) ≥ 4**"] },
  { q: "Find the roots of ~f(x) = x − 5√x + 6~", kind: "sols", ans: [4, 9], hint: "Let ~u = √x~, so ~x = u²~: ~u² − 5u + 6 = 0~.", w: ["~(u − 2)(u − 3) = 0~", "~√x = 2~ or ~√x = 3~", "**x = 4** or **x = 9**"] }
], notes: [
  { p: "A **function** is a rule that turns each input into exactly one output. We write ~f(x) = x² − 3~ or ~f: x ↦ x² − 3~." },
  { list: ["The set of possible inputs is the **domain**.", "The set of possible outputs is the **range**.", "The **roots** of a function are the values of ~x~ for which ~f(x) = 0~."] },
  { ex: { q: "~f(x) = 3x² − 2x~. Find ~f(−2)~ and solve ~f(x) = 8~.", w: ["~f(−2) = 3(4) − 2(−2) = 12 + 4 =~ **16**", "~3x² − 2x − 8 = 0~", "~(3x + 4)(x − 2) = 0~", "**x = −{4/3}** or **x = 2**"] } },
  { h: "Range of a quadratic" },
  { p: "Complete the square to find the minimum (or maximum) value. A squared term is never negative." },
  { ex: { q: "~g(x) = x² + 6x + 14~, ~x ∈ ℝ~. Find the range of ~g~.", w: ["~g(x) = (x + 3)² + 5~", "~(x + 3)² ≥ 0~, so ~g(x) ≥ 5~", "Range: **g(x) ≥ 5**"] } },
  { h: "Functions in disguise" },
  { ex: { q: "Find the roots of ~f(x) = x^{2/3} − 5x^{1/3} + 4~", w: ["Let ~u = x^{1/3}~: ~u² − 5u + 4 = 0~", "~(u − 1)(u − 4) = 0~", "~x^{1/3} = 1~ or ~x^{1/3} = 4~", "**x = 1** or **x = 64**"] } },
  { tip: "~x ∈ ℝ~ means ~x~ can be any real number." }
] },

{ id: "2.4", title: "Quadratic graphs", keys: "sketch quadratic graph parabola turning point intercepts", tries: [
  { q: "For the curve ~y = x² − 6x + 5~:", parts: [
    { label: "Where does it cross the ~x~-axis? ~x =~", kind: "sols", ans: [1, 5] },
    { label: "Turning point ~(x, y)~", kind: "pts", ans: [[3, -4]] }],
    hint: "Factorise to find the roots. Complete the square to find the turning point: ~(x − 3)² − 4~.", w: ["~(x − 1)(x − 5) = 0~: **x = 1** and **x = 5**", "~y = (x − 3)² − 9 + 5 = (x − 3)² − 4~", "Minimum at **(3, −4)**"] },
  { q: "For the curve ~y = −x² − 2x + 3~:", parts: [
    { label: "Where does it cross the ~x~-axis? ~x =~", kind: "sols", ans: [-3, 1] },
    { label: "Maximum point ~(x, y)~", kind: "pts", ans: [[-1, 4]] }],
    hint: "~−x² − 2x + 3 = −(x² + 2x − 3) = −(x + 3)(x − 1)~", w: ["Roots: **x = −3** and **x = 1**", "~−(x² + 2x) + 3 = −[(x + 1)² − 1] + 3 = 4 − (x + 1)²~", "Maximum at **(−1, 4)**"] }
], notes: [
  { p: "The graph of ~y = ax² + bx + c~ is a **parabola**." },
  { list: ["If ~a > 0~ it is U-shaped and has a minimum point.", "If ~a < 0~ it is upside down (∩-shaped) and has a maximum point."] },
  { h: "Sketching a quadratic" },
  { steps: ["Decide the shape from the sign of ~a~.", "Find where it crosses the ~y~-axis: put ~x = 0~.", "Find where it crosses the ~x~-axis: solve ~y = 0~.", "Find the turning point by completing the square.", "Label every point with its coordinates."] },
  { ex: { q: "Sketch ~y = x² − 4x − 5~", svg: quadA, w: ["~a = 1 > 0~, so a U shape.", "~x = 0~: ~y = −5~", "~(x + 1)(x − 5) = 0~: crosses at ~(−1, 0)~ and ~(5, 0)~", "~y = (x − 2)² − 9~: minimum at **(2, −9)**"] } },
  { key: "~y = a(x + p)² + q~ has its turning point at ~(−p, q)~." },
  { ex: { q: "Sketch ~y = −x² + 2x + 8~", svg: quadB, w: ["~a = −1 < 0~, so a ∩ shape.", "~x = 0~: ~y = 8~", "~−(x² − 2x − 8) = −(x − 4)(x + 2) = 0~: ~x = 4~ or ~x = −2~", "~y = 9 − (x − 1)²~: maximum at **(1, 9)**"] } },
  { tip: "The turning point is always halfway between the two ~x~-intercepts. Use this to check your answer." }
] },

{ id: "2.5", title: "The discriminant", keys: "discriminant b² − 4ac real roots equal roots", tries: [
  { q: "How many real roots does ~3x² − 2x − 5 = 0~ have?", kind: "pick", opts: ["Two", "One", "None"], ans: 0, hint: "Work out ~b² − 4ac~ with ~a = 3~, ~b = −2~, ~c = −5~.", w: ["~b² − 4ac = 4 − 4(3)(−5) = 4 + 60 = 64~", "~64 > 0~, so **two** distinct real roots"] },
  { q: "~x² − 6x + k = 0~ has equal roots. Find ~k~.", kind: "num", ans: 9, hint: "Equal roots: ~b² − 4ac = 0~.", w: ["~36 − 4k = 0~", "**k = 9**"] },
  { q: "~x² + 4x + k = 0~ has two distinct real roots. Find the range of values of ~k~.", kind: "ineq", ans: "k < 4", hint: "Two distinct real roots: ~b² − 4ac > 0~.", w: ["~16 − 4k > 0~", "~−4k > −16~", "Divide by −4 and reverse the sign: **k < 4**"] }
], notes: [
  { p: "In the quadratic formula, ~b² − 4ac~ sits under the square root. It is called the **discriminant**, and its sign tells you how many real roots there are." },
  { svg: discFigs, cap: "Two real roots, one repeated root, no real roots." },
  { key: ["~b² − 4ac > 0~: two distinct real roots", "~b² − 4ac = 0~: one repeated root (the graph touches the ~x~-axis)", "~b² − 4ac < 0~: no real roots"] },
  { ex: { q: "How many real roots does ~2x² − 3x + 4 = 0~ have?", w: ["~b² − 4ac = 9 − 4(2)(4) = 9 − 32 = −23~", "~−23 < 0~, so **no real roots**"] } },
  { ex: { q: "~x² + kx + 9 = 0~ has equal roots. Find the possible values of ~k~.", w: ["Equal roots: ~b² − 4ac = 0~", "~k² − 4(1)(9) = 0~", "~k² = 36~", "**k = 6** or **k = −6**"] } },
  { ex: { q: "~kx² + 4x + (k − 3) = 0~ has two distinct real roots. Show that ~k² − 3k − 4 < 0~.", w: ["~b² − 4ac > 0~", "~16 − 4k(k − 3) > 0~", "~16 − 4k² + 12k > 0~", "Divide by −4 and reverse the inequality: **k² − 3k − 4 < 0**"] } },
  { p: "You will solve inequalities like this one in Chapter 3." },
  { tip: "Write the equation as ~ax² + bx + c = 0~ before you read off ~a~, ~b~ and ~c~. Watch the signs." }
] }
] });
})();
