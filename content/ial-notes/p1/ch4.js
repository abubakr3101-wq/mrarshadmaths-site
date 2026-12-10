// IAL Pure 1, Chapter 4: Graphs and transformations. Mr Arshad's own notes and examples, in the order of the Pure 1 book.
(() => {
const { chapter, sketch, INK } = window.IALD;
const row = (...f) => `<div class="row-figs">${f.join("")}</div>`;
const small = (o, alt) => sketch({ W: 200, H: 170, origin: false, ...o }, alt);

// 4.1 cubic shapes.
const cubicShapes = row(
  small({ x: [-2.5, 2.5], y: [-4, 4], curves: [{ f: x => x * x * x - 3 * x }], text: [[1.2, -3.3, "a > 0", { b: true }]] }, "A cubic with a positive x³ term: it starts bottom left and ends top right."),
  small({ x: [-2.5, 2.5], y: [-4, 4], curves: [{ f: x => -(x * x * x - 3 * x) }], text: [[-1.2, -3.3, "a < 0", { b: true }]] }, "A cubic with a negative x³ term: it starts top left and ends bottom right."));
const cubA = sketch({ x: [-4, 3], y: [-8, 12], W: 320, H: 250,
  curves: [{ f: x => (x + 3) * (x + 1) * (x - 2), a: -3.6, b: 2.6 }],
  pts: [[-3, 0, "(−3, 0)", -6, -12], [-1, 0, "(−1, 0)", 6, -12], [2, 0, "(2, 0)", 6, 14], [0, -6, "(0, −6)", 8, 12]] },
  "Sketch of y = (x + 3)(x + 1)(x − 2): crosses the x-axis at −3, −1 and 2, and the y-axis at −6.");
const cubB = sketch({ x: [-2, 5], y: [-6, 10], W: 320, H: 250,
  curves: [{ f: x => -x * (x - 3) * (x - 3), a: -1.3, b: 4.4 }],
  pts: [[0, 0, "(0, 0)", -8, 14], [3, 0, "(3, 0)", 4, -14]] },
  "Sketch of y = −x(x − 3)²: an upside-down cubic shape crossing at the origin and touching the x-axis at 3.");
const recip = row(
  small({ x: [-4, 4], y: [-4, 4], curves: [{ f: x => 2 / x, a: -4, b: -0.3 }, { f: x => 2 / x, a: 0.3, b: 4 }], text: [[2.2, 2.9, "y = k/x", {}]] }, "y = k over x with k positive: two curves in the top right and bottom left quadrants."),
  small({ x: [-4, 4], y: [-4, 4], curves: [{ f: x => -2 / x, a: -4, b: -0.3 }, { f: x => -2 / x, a: 0.3, b: 4 }] }, "y = k over x with k negative: two curves in the top left and bottom right quadrants."),
  small({ x: [-4, 4], y: [-1, 5], curves: [{ f: x => 2 / x / x, a: -4, b: -0.4 }, { f: x => 2 / x / x, a: 0.4, b: 4 }] }, "y = k over x squared with k positive: both branches are above the x-axis."));
// 4.3 cubic and line.
const inter = sketch({ x: [-3, 4], y: [-8, 10], W: 320, H: 250,
  curves: [{ f: x => x * (x - 1) * (x + 2), a: -2.7, b: 2.3 }, { f: x => 2 * x, a: -3, b: 4, c: INK, lab: [3.1, 7.3, "y = 2x", { c: INK }] }],
  pts: [[-2, 0, "−2", -4, -12], [1, 0, "1", 4, 14], [-2.56, -5.12, "", 0, 0], [0, 0, "", 0, 0], [1.56, 3.12, "", 0, 0]] },
  "The cubic y = x(x − 1)(x + 2) and the line y = 2x cross at three points.");
// 4.4 translations of y = x².
const trans = sketch({ x: [-5, 5], y: [-2, 9], W: 330, H: 250,
  curves: [{ f: x => x * x, a: -3, b: 3, c: INK, dash: "6 5" }, { f: x => (x - 2) * (x - 2), a: -0.9, b: 4.9, lab: [3.6, 8.4, "y = (x − 2)²", { a: "end" }] }, { f: x => x * x + 3, a: -2.4, b: 2.4, lab: [-2.3, 8.6, "y = x² + 3", { a: "end" }] }],
  pts: [[2, 0, "(2, 0)", 6, 14], [0, 3, "(0, 3)", 8, 8]], text: [[-2.8, 6.2, "y = x²", { a: "end" }]] },
  "y = x² (dashed) translated up 3 to y = x² + 3, and translated right 2 to y = (x − 2)².");
const transR = sketch({ x: [-3, 5], y: [-3, 5], W: 320, H: 240, asy: { x: [2], y: [1] },
  curves: [{ f: x => 1 / (x - 2) + 1, a: -3, b: 1.8 }, { f: x => 1 / (x - 2) + 1, a: 2.2, b: 5 }],
  pts: [[1, 0, "(1, 0)", -6, 14], [0, 0.5, "(0, ½)", -8, 14]], text: [[2.25, -2.5, "x = 2", { a: "start" }], [4.9, 1.35, "y = 1", { a: "end" }]] },
  "y = 1/(x − 2) + 1, with asymptotes x = 2 and y = 1, crossing the axes at (1, 0) and (0, ½).");
// 4.5 stretches of y = x(x − 2)... use f(x) = x² − 4.
const stretch = sketch({ x: [-5, 5], y: [-9, 7], W: 330, H: 250,
  curves: [{ f: x => x * x - 4, a: -3.3, b: 3.3, c: INK, dash: "6 5" }, { f: x => 2 * (x * x - 4), a: -2.6, b: 2.6, lab: [2.6, 6.4, "y = 2f(x)", { a: "start" }] }, { f: x => x * x / 4 - 4, a: -5, b: 5, lab: [-4.9, 3.6, "y = f(½x)", {}] }],
  pts: [[-2, 0, "−2", -6, -12], [2, 0, "2", 8, -12], [-4, 0, "−4", -6, -12], [4, 0, "4", 6, -12], [0, -8, "(0, −8)", 8, 8], [0, -4, "(0, −4)", 10, 16]] },
  "f(x) = x² − 4 dashed. y = 2f(x) is stretched vertically: y-intercept −8, roots still ±2. y = f(½x) is stretched horizontally: roots ±4, y-intercept still −4.");
// 4.6 transforming a sketch with a turning point.
const fBase = small({ x: [-1, 5], y: [-2, 4], curves: [{ f: x => -(x - 2) * (x - 2) + 3, a: -0.2, b: 4.2 }], pts: [[2, 3, "(2, 3)", 8, -6]] }, "y = f(x), a ∩ shape with maximum point (2, 3).");
const fRef = small({ x: [-1, 5], y: [-4, 2], curves: [{ f: x => (x - 2) * (x - 2) - 3, a: -0.2, b: 4.2 }], pts: [[2, -3, "(2, −3)", 8, 8]] }, "y = −f(x), reflected in the x-axis: minimum point (2, −3).");
const fRef2 = small({ x: [-5, 1], y: [-2, 4], curves: [{ f: x => -(x + 2) * (x + 2) + 3, a: -4.2, b: 0.2 }], pts: [[-2, 3, "(−2, 3)", -8, -6]] }, "y = f(−x), reflected in the y-axis: maximum point (−2, 3).");

chapter("p1", { n: 4, title: "Graphs and transformations", secs: [
{ id: "4.1", title: "Cubic graphs", keys: "cubic sketch roots repeated root", tries: [
  { q: "For ~y = (x − 1)(x + 2)(x − 4)~:", parts: [
    { label: "Where does it cross the ~x~-axis? ~x =~", kind: "sols", ans: [1, -2, 4] },
    { label: "Where does it cross the ~y~-axis? ~y =~", kind: "num", neg: true, ans: 8 }],
    hint: "Put ~y = 0~ for the ~x~-axis, and ~x = 0~ for the ~y~-axis.", w: ["~x = 1, −2, 4~", "~x = 0~: ~y = (−1)(2)(−4) =~ **8**"] },
  { q: "The curve ~y = x²(x − 3)~ touches the ~x~-axis and turns back at one point. Where?", kind: "pick", opts: ["x = 0", "x = 3", "at both", "at neither"], ans: 0, hint: "A squared bracket gives a repeated root.", w: ["~x²~ gives a repeated root at **x = 0**: the curve touches there.", "~(x − 3)~ is a single root: it crosses at ~x = 3~."] }
], notes: [
  { p: "A cubic function has the form ~f(x) = ax³ + bx² + cx + d~, where ~a ≠ 0~." },
  { svg: cubicShapes, cap: "The sign of ~a~ decides which way round the curve goes." },
  { key: "If ~p~ is a root of ~f(x)~, then the graph of ~y = f(x)~ touches or crosses the ~x~-axis at ~(p, 0)~." },
  { h: "Sketching a cubic" },
  { steps: ["Factorise fully to find the roots: put ~y = 0~.", "Put ~x = 0~ to find where it crosses the ~y~-axis.", "Decide the shape from the sign of the ~x³~ term.", "Label all the points where it meets the axes."] },
  { ex: { q: "Sketch ~y = (x + 3)(x + 1)(x − 2)~", svg: cubA, w: ["Roots: ~x = −3, −1, 2~", "~x = 0~: ~y = (3)(1)(−2) = −6~", "The ~x³~ term is ~+x³~, so bottom left to top right."] } },
  { h: "Repeated roots" },
  { p: "A squared bracket gives a **repeated root**: the curve **touches** the ~x~-axis there and turns back." },
  { ex: { q: "Sketch ~y = −x(x − 3)²~", svg: cubB, w: ["Roots: ~x = 0~ and ~x = 3~ (repeated)", "Expanding, the ~x³~ term is ~−x³~: top left to bottom right.", "The curve touches the axis at ~(3, 0)~."] } },
  { p: "~y = x³~ has a triple root at 0: it flattens out as it passes through the origin." },
  { tip: "Take out a common factor first: ~x³ − 4x = x(x + 2)(x − 2)~." }
] },

{ id: "4.2", title: "Reciprocal graphs", keys: "reciprocal asymptote k/x", tries: [
  { q: "Which lines are the asymptotes of ~y = {3/x²}~?", kind: "pick", opts: ["x = 0 and y = 0", "x = 3 and y = 0", "x = 0 and y = 3", "y = 0 only"], ans: 0, hint: "Can ~x~ be 0? Can ~{3/x²}~ ever be 0?", w: ["You can't divide by 0, so the graph never meets ~x = 0~.", "~{3/x²}~ is never 0, so it never meets ~y = 0~.", "**x = 0 and y = 0**"] }
], notes: [
  { p: "Graphs of ~y = {k/x}~ and ~y = {k/x²}~, where ~k~ is a constant, are called **reciprocal graphs**." },
  { svg: recip, cap: "~y = {k/x}~ with ~k > 0~, with ~k < 0~, and ~y = {k/x²}~ with ~k > 0~." },
  { key: "The graphs of ~y = {k/x}~ and ~y = {k/x²}~ have **asymptotes** at ~x = 0~ and ~y = 0~." },
  { p: "An asymptote is a line the graph gets closer and closer to but never reaches. You cannot divide by 0, so the graph never meets ~x = 0~; and ~{k/x}~ is never 0, so it never meets ~y = 0~." },
  { tip: "~{k/x²}~ is always positive when ~k > 0~, because ~x²~ is positive. Both branches sit above the ~x~-axis." }
] },

{ id: "4.3", title: "Points of intersection", keys: "intersection curves sketch solutions", tries: [
  { q: "Find the points where ~y = x³~ meets ~y = 4x~", kind: "pts", ans: [[0, 0], [2, 8], [-2, -8]], hint: "~x³ = 4x~ gives ~x(x² − 4) = 0~. Don't divide by ~x~.", w: ["~x(x + 2)(x − 2) = 0~", "**(0, 0), (2, 8), (−2, −8)**"] },
  { q: "How many real solutions does ~x(x − 3) = {1/x}~ have? Sketch ~y = x(x − 3)~ and ~y = {1/x}~.", kind: "pick", opts: ["0", "1", "2", "3"], ans: 1, hint: "For ~x < 0~ the parabola is positive and ~{1/x}~ is negative. For ~0 < x < 3~ the parabola is negative.", w: ["For ~x < 0~ and ~0 < x < 3~ the graphs have different signs.", "For ~x > 3~ the parabola rises and crosses ~y = {1/x}~ once.", "**1** real solution"] }
], notes: [
  { key: "The ~x~-coordinates of the points where ~y = f(x)~ and ~y = g(x)~ meet are the solutions of ~f(x) = g(x)~." },
  { p: "A sketch tells you **how many** solutions there are, even when you cannot solve the equation." },
  { ex: { q: "Sketch ~y = x(x − 1)(x + 2)~ and ~y = 2x~ on the same axes. Find the points where they meet.", svg: inter, w: ["The sketch shows three points of intersection.", "~x(x − 1)(x + 2) = 2x~", "~x(x² + x − 2) − 2x = 0~, so ~x(x² + x − 4) = 0~", "~x = 0~ or ~x = {−1 ± √17/2}~", "Points: **(0, 0)**, **({−1 + √17/2}, −1 + √17)**, **({−1 − √17/2}, −1 − √17)**"] } },
  { ex: { q: "Explain why ~x² = {4/x}~ has only one real solution.", w: ["Sketch ~y = x²~ and ~y = {4/x}~.", "For ~x < 0~, ~{4/x}~ is negative but ~x²~ is positive, so they don't meet.", "For ~x > 0~ they cross once, so there is **one** real solution."] } },
  { tip: "Don't divide both sides by ~x~: you lose the solution ~x = 0~. Bring everything to one side and factorise." }
] },

{ id: "4.4", title: "Translating graphs", keys: "translation vector f(x + a) f(x) + a asymptote", tries: [
  { q: "For ~y = {2/x + 3} − 1~:", parts: [
    { label: "Vertical asymptote", kind: "eqn", ans: "x = -3" },
    { label: "Horizontal asymptote", kind: "eqn", ans: "y = -1" },
    { label: "Crosses the ~y~-axis at ~y =~", kind: "exact", ans: "-1/3" }],
    hint: "This is ~y = {2/x}~ translated by ~{{−3,−1}}~.", w: ["Asymptotes **x = −3** and **y = −1**", "~x = 0~: ~y = {2/3} − 1 =~ **−{1/3}**"] }
], notes: [
  { key: ["~y = f(x) + a~ is a translation of ~y = f(x)~ by the vector ~{{0,a}}~", "~y = f(x + a)~ is a translation of ~y = f(x)~ by the vector ~{{−a,0}}~"] },
  { p: "A change **outside** the function moves the graph up or down. A change **inside** moves it left or right, the opposite way to the sign." },
  { svg: trans, cap: "~y = x² + 3~ is translated 3 units up. ~y = (x − 2)²~ is translated 2 units right." },
  { ex: { q: "Sketch ~y = {1/x − 2} + 1~, showing the asymptotes and where it crosses the axes.", svg: transR, w: ["This is ~y = {1/x}~ translated by ~{{2,1}}~.", "Asymptotes: **x = 2** and **y = 1**", "~x = 0~: ~y = −{1/2} + 1 = {1/2}~", "~y = 0~: ~{1/x − 2} = −1~, so ~x = 1~"] } },
  { key: "When you translate a graph, its asymptotes are translated too." },
  { tip: "~f(x + 3)~ moves the graph 3 units to the **left**, not the right." }
] },

{ id: "4.5", title: "Stretching graphs", keys: "stretch scale factor af(x) f(ax) reflection", tries: [
  { q: "~f(x) = x² − 9~", parts: [
    { label: "Where does ~y = f({1/2}x)~ cross the ~x~-axis? ~x =~", kind: "sols", ans: [6, -6] },
    { label: "Where does ~y = 2f(x)~ cross the ~y~-axis? ~y =~", kind: "num", neg: true, ans: -18 }],
    hint: "~f({1/2}x)~ is a horizontal stretch, scale factor 2. ~2f(x)~ is a vertical stretch, scale factor 2.", w: ["~f(x)~ has roots ~±3~. Stretched by 2 horizontally: **x = ±6**", "~f(0) = −9~. Doubled: **y = −18**"] }
], notes: [
  { key: ["~y = af(x)~ is a stretch of ~y = f(x)~ by scale factor ~a~ in the vertical direction.", "~y = f(ax)~ is a stretch of ~y = f(x)~ by scale factor ~{1/a}~ in the horizontal direction."] },
  { svg: stretch, cap: "~f(x) = x² − 4~ (dashed), ~y = 2f(x)~ and ~y = f({1/2}x)~." },
  { list: ["A vertical stretch keeps the ~x~-intercepts the same. Every ~y~-value is multiplied by ~a~.", "A horizontal stretch keeps the ~y~-intercept the same. Every ~x~-value is divided by ~a~."] },
  { h: "Reflections" },
  { key: ["~y = −f(x)~ is a reflection of ~y = f(x)~ in the ~x~-axis.", "~y = f(−x)~ is a reflection of ~y = f(x)~ in the ~y~-axis."] },
  { ex: { q: "~f(x) = x² − 4~. Where does ~y = f(3x)~ cross the axes?", w: ["Stretch by scale factor ~{1/3}~ horizontally.", "~x~-intercepts ~±2~ become **±{2/3}**", "~y~-intercept stays at **(0, −4)**"] } },
  { tip: "Inside the bracket does the **opposite**: ~f(2x)~ halves the ~x~-values, it does not double them." }
] },

{ id: "4.6", title: "Transforming functions", keys: "transform sketch point maximum minimum", tries: [
  { q: "The curve ~y = f(x)~ has a minimum point at ~(−1, 4)~.", parts: [
    { label: "Minimum point of ~y = f(x + 3)~", kind: "pts", ans: [[-4, 4]] },
    { label: "Minimum point of ~y = f(−x)~", kind: "pts", ans: [[1, 4]] }],
    hint: "~f(x + 3)~ moves the graph 3 units left. ~f(−x)~ reflects it in the ~y~-axis.", w: ["~f(x + 3)~: **(−4, 4)**", "~f(−x)~: **(1, 4)**"] },
  { q: "The point ~P(2, 5)~ lies on ~y = f(x)~. Find the point it moves to on ~y = f(2x) − 3~.", kind: "pts", ans: [[1, 2]], hint: "~f(2x)~ halves the ~x~-coordinate. ~− 3~ moves it down 3.", w: ["~f(2x)~: ~(1, 5)~", "~− 3~: **(1, 2)**"] }
], notes: [
  { p: "You can apply any of the transformations to a sketch of ~y = f(x)~ even when you don't know its equation. Transform the key points one by one." },
  { table: { head: ["Graph", "Transformation", "Point ~(x, y)~ moves to"], rows: [
    ["~y = f(x) + a~", "translate by ~{{0,a}}~", "~(x, y + a)~"],
    ["~y = f(x + a)~", "translate by ~{{−a,0}}~", "~(x − a, y)~"],
    ["~y = af(x)~", "vertical stretch, s.f. ~a~", "~(x, ay)~"],
    ["~y = f(ax)~", "horizontal stretch, s.f. ~{1/a}~", "~({x/a}, y)~"],
    ["~y = −f(x)~", "reflect in the ~x~-axis", "~(x, −y)~"],
    ["~y = f(−x)~", "reflect in the ~y~-axis", "~(−x, y)~"]] } },
  { ex: { q: "The curve ~y = f(x)~ has a maximum point at ~(2, 3)~. Sketch ~y = −f(x)~ and ~y = f(−x)~.", svg: row(fBase, fRef, fRef2), w: ["~y = −f(x)~: reflected in the ~x~-axis, so a **minimum** at **(2, −3)**", "~y = f(−x)~: reflected in the ~y~-axis, so a maximum at **(−2, 3)**"] } },
  { ex: { q: "The point ~P(4, −6)~ lies on ~y = f(x)~. Find the point it moves to on ~y = 3f(x − 1)~.", w: ["~f(x − 1)~: 1 unit right gives ~(5, −6)~", "~3f~: multiply ~y~ by 3 gives **(5, −18)**"] } },
  { tip: "Check where the axis crossings and asymptotes go, and label them on your sketch." }
] }
] });
})();
