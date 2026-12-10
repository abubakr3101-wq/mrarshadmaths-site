// IAL Pure 2, Chapter 7: Differentiation. Mr Arshad's own notes and examples, in the order of the Pure 2 book.
(() => {
const { chapter, sketch, svg, poly, ln, t, INK, PEN, FILL } = window.IALD;
const f = x => x ** 3 - 3 * x * x - 9 * x + 5, fd = x => 3 * x * x - 6 * x - 9;

// Increasing and decreasing parts of a cubic.
const incdec = sketch({ x: [-3, 5.4], y: [-28, 18], W: 320, H: 250, xt: [[-1, "−1"], [3, "3"]],
  curves: [{ f, a: -2.6, b: -1, c: PEN, w: 3 }, { f, a: -1, b: 3, c: "#b45309", w: 3 }, { f, a: 3, b: 5.05, c: PEN, w: 3 }],
  text: [[-2.3, 13, "increasing", { c: PEN, a: "start" }], [1.0, -2, "decreasing", { c: "#b45309", a: "start" }], [4.9, -14, "increasing", { c: PEN, a: "end" }]] },
  "The curve y = x³ − 3x² − 9x + 5. It increases for x < −1, decreases for −1 < x < 3, and increases again for x > 3.");
// Stationary points of the same cubic.
const stat = sketch({ x: [-3, 5.4], y: [-28, 18], W: 320, H: 250,
  curves: [{ f, a: -2.6, b: 5.05, lab: [-2.9, -25, "y = x³ − 3x² − 9x + 5", { a: "start" }] }],
  lines: [[-2, 10, 0, 10, { w: 1.4, dash: "4 3" }], [2, -22, 4, -22, { w: 1.4, dash: "4 3" }]],
  pts: [[-1, 10, "max (−1, 10)", 8, -10], [3, -22, "min (3, −22)", 8, 16]] },
  "The curve y = x³ − 3x² − 9x + 5 has a local maximum at (−1, 10) and a local minimum at (3, −22). The tangent is horizontal at both.");
// A curve and its gradient function, lined up.
const pair = sketch({ x: [-3, 5.4], y: [-28, 18], W: 320, H: 220, xt: [[-1, "−1"], [3, "3"]],
  curves: [{ f, a: -2.6, b: 5.05, lab: [4.0, 14, "y = f(x)", { a: "end" }] }], pts: [[-1, 10, "", 0, 0], [3, -22, "", 0, 0]],
  lines: [[-1, -28, -1, 18, { dash: "4 4", w: 1, c: "#94a3b8" }], [3, -28, 3, 18, { dash: "4 4", w: 1, c: "#94a3b8" }]] },
  "The curve y = f(x), with stationary points at x = −1 and x = 3.");
const pairD = sketch({ x: [-3, 5.4], y: [-16, 28], W: 320, H: 220, xt: [[-1, "−1"], [3, "3"]],
  curves: [{ f: fd, a: -2.4, b: 4.9, c: INK, lab: [4.3, 22, "y = f′(x)", { c: INK, a: "end" }] }], pts: [[-1, 0, "", 0, 0], [3, 0, "", 0, 0]],
  lines: [[-1, -16, -1, 28, { dash: "4 4", w: 1, c: "#94a3b8" }], [3, -16, 3, 28, { dash: "4 4", w: 1, c: "#94a3b8" }]],
  text: [[-2.6, 6, "+", { size: 18, c: PEN }], [1, -6, "−", { size: 20, c: "#b45309" }], [4.6, 6, "+", { size: 18, c: PEN }]] },
  "The gradient function y = f′(x). It crosses the x-axis at x = −1 and x = 3, is positive where f is increasing and negative where f is decreasing.");
// Open box net: 30 cm square with x by x squares cut from each corner.
let net = poly([[30, 20], [270, 20], [270, 260], [30, 260]], { fill: "none", w: 2.2 });
[[30, 20], [230, 20], [30, 220], [230, 220]].forEach(([a, b]) => { net += poly([[a, b], [a + 40, b], [a + 40, b + 40], [a, b + 40]], { fill: FILL, w: 1.6 }); });
net += poly([[70, 60], [230, 60], [230, 220], [70, 220]], { fill: "none", w: 1.4, dash: "6 5" });
net += t(50, 46, "x", { size: 14 }) + t(150, 14, "30 cm", { size: 13 }) + t(150, 146, "30 − 2x", { size: 14 });
const box = svg(300, 276, net, "A square sheet 30 cm by 30 cm. A square of side x is cut from each corner, and the sides are folded up along the dashed lines to make an open box with base 30 − 2x.", 300);

chapter("p2", { n: 7, title: "Differentiation", secs: [
{ id: "7.1", title: "Increasing and decreasing functions", keys: "increasing decreasing function gradient positive negative interval", tries: [
  { q: "Find the values of ~x~ for which ~f(x) = x³ − 3x² − 24x + 5~ is increasing. (Use < and > signs.)", kind: "ineq", ans: "x < -2 or x > 4", show: "x < −2 or x > 4", hint: "~f′(x) = 3x² − 6x − 24 > 0~, so ~x² − 2x − 8 > 0~.", w: ["~(x − 4)(x + 2) > 0~", "**x < −2** or **x > 4**"] },
  { q: "Find the values of ~x~ for which ~f(x) = 2x³ + 3x² − 12x~ is decreasing. (Use < signs.)", kind: "ineq", ans: "-2 < x < 1", show: "−2 < x < 1", hint: "~f′(x) = 6x² + 6x − 12 < 0~, so ~x² + x − 2 < 0~.", w: ["~(x + 2)(x − 1) < 0~", "**−2 < x < 1**"] }
], notes: [
  { key: ["A function is **increasing** on an interval if ~f′(x) ≥ 0~ for every ~x~ in it.", "A function is **decreasing** on an interval if ~f′(x) ≤ 0~ for every ~x~ in it."] },
  { svg: incdec },
  { ex: { q: "Show that ~f(x) = x³ + 6x − 2~ is increasing for all real ~x~.", w: ["~f′(x) = 3x² + 6~", "~x² ≥ 0~, so ~3x² + 6 ≥ 6 > 0~", "~f′(x) > 0~ for all ~x~, so ~f~ **is increasing**."] } },
  { ex: { q: "Find the interval on which ~f(x) = x³ − 6x² + 9x + 1~ is decreasing.", w: ["~f′(x) = 3x² − 12x + 9 ≤ 0~", "~3(x − 1)(x − 3) ≤ 0~", "**1 ≤ x ≤ 3**"] } },
  { tip: "Solve the quadratic inequality by sketching the parabola, as in Pure 1. “Between the roots” is one interval; “outside” is two." }
] },

{ id: "7.2", title: "Stationary points", keys: "stationary point turning point maximum minimum point of inflection second derivative", tries: [
  { q: "~y = 2x³ − 9x² + 12x~.", parts: [{ label: "Local maximum", kind: "pts", ans: [[1, 5]] }, { label: "Local minimum", kind: "pts", ans: [[2, 4]] }],
    hint: "~{dy/dx}~ ~= 6x² − 18x + 12~ ~= 6(x − 1)(x − 2)~. Then ~{d²y/dx²} = 12x − 18~.", w: ["~x = 1~: ~y = 5~, ~{d²y/dx²} = −6 < 0~: **max (1, 5)**", "~x = 2~: ~y = 4~, ~{d²y/dx²} = 6 > 0~: **min (2, 4)**"] },
  { q: "~y = x⁴ − 32x~.", parts: [{ label: "The stationary point", kind: "pts", ans: [[2, -48]] }, { label: "It is a", kind: "pick", opts: ["Maximum", "Minimum", "Point of inflection"], ans: 1 }],
    hint: "~4x³ − 32 = 0~, so ~x³ = 8~.", w: ["~x = 2~, ~y = 16 − 64 = −48~", "~{d²y/dx²} = 12x² = 48 > 0~: **minimum (2, −48)**"] },
  { q: "Find the minimum value of ~y = x + {9/x}~ for ~x > 0~.", kind: "num", ans: 6, hint: "~{dy/dx} = 1 − 9x⁻² = 0~", w: ["~x² = 9~, so ~x = 3~ (as ~x > 0~)", "~y = 3 + 3 = 6~", "~{d²y/dx²} = 18x⁻³ > 0~, so minimum value **6**"] }
], notes: [
  { key: "A **stationary point** is where the gradient is zero: ~f′(x) = 0~." },
  { svg: stat },
  { p: "A stationary point can be a local maximum, a local minimum or a point of inflection." },
  { key: ["If ~f″(a) < 0~, it is a **local maximum**.", "If ~f″(a) > 0~, it is a **local minimum**.", "If ~f″(a) = 0~, check the gradient either side."] },
  { ex: { q: "Find the stationary points of ~y = x³ − 3x² − 9x + 5~ and decide their nature.", w: ["~{dy/dx}~ ~= 3x² − 6x − 9~ ~= 3(x − 3)(x + 1)~ ~= 0~", "~x = −1~: ~y = 10~. ~{d²y/dx²} = 6x − 6 = −12 < 0~: **maximum (−1, 10)**", "~x = 3~: ~y = −22~. ~{d²y/dx²} = 12 > 0~: **minimum (3, −22)**"] } },
  { ex: { q: "Find the stationary points of ~y = x⁴ − 4x³~ and decide their nature.", w: ["~{dy/dx} = 4x³ − 12x² = 4x²(x − 3) = 0~, so ~x = 0~ or ~x = 3~", "~x = 3~: ~y = −27~. ~{d²y/dx²} = 12x² − 24x = 36 > 0~: **minimum (3, −27)**", "~x = 0~: ~{d²y/dx²} = 0~. Gradient at ~x = −1~ is ~−16~, at ~x = 1~ is ~−8~", "Negative on both sides: **point of inflection (0, 0)**"] } },
  { ex: { q: "Find the stationary point of ~y = 4x + {1/x}~, ~x > 0~, and show it is a minimum.", w: ["~{dy/dx} = 4 − x⁻² = 0~, so ~x² = {1/4}~ and ~x = {1/2}~", "~y = 2 + 2 = 4~", "~{d²y/dx²} = 2x⁻³ = 16 > 0~: **minimum ({1/2}, 4)**"] } },
  { tip: "When ~f″(a) = 0~ the test fails. Look at the sign of ~f′(x)~ just before and just after: + then − is a maximum, − then + is a minimum, same sign is a point of inflection." }
] },

{ id: "7.3", title: "Sketching gradient functions", keys: "sketch gradient function f'(x) from graph of f(x)", tries: [
  { q: "~y = f(x)~ is a quadratic with a maximum at ~x = 2~. Which describes the graph of ~y = f′(x)~?", kind: "pick", opts: ["A line with positive gradient through ~(2, 0)~", "A line with negative gradient through ~(2, 0)~", "A parabola with its vertex at ~(2, 0)~", "A horizontal line"], ans: 1, hint: "Left of 2 the curve goes up (~f′ > 0~). Right of 2 it goes down (~f′ < 0~).", w: ["~f′~ changes from positive to negative at ~x = 2~", "The derivative of a quadratic is linear", "**A line with negative gradient through (2, 0)**"] },
  { q: "A cubic ~y = f(x)~ has a local maximum at ~x = −2~ and a local minimum at ~x = 1~. For which values of ~x~ is ~f′(x) < 0~?", kind: "ineq", ans: "-2 < x < 1", show: "−2 < x < 1", hint: "Between a maximum and the next minimum, the curve goes down.", w: ["~f~ decreases from the maximum to the minimum", "**−2 < x < 1**"] }
], notes: [
  { p: "You can sketch ~y = f′(x)~ from the graph of ~y = f(x)~ without knowing the equation." },
  { key: ["Stationary points of ~y = f(x)~ are where ~f′(x)~ crosses or touches the ~x~-axis.", "Where ~f(x)~ is increasing, ~f′(x)~ is above the ~x~-axis. Where ~f(x)~ is decreasing, ~f′(x)~ is below it.", "A horizontal asymptote of ~f(x)~ becomes the asymptote ~y = 0~ of ~f′(x)~."] },
  { ex: { q: "Sketch the gradient function of the top curve. (The answer is the bottom graph.)", svg: pair + pairD, w: ["Stationary points at ~x = −1~ and ~x = 3~, so ~f′~ crosses the ~x~-axis there.", "~f~ increases, then decreases, then increases: ~f′~ is +, then −, then +.", "So ~f′~ is a ∪-shaped parabola through ~(−1, 0)~ and ~(3, 0)~, as in the bottom graph."] } },
  { ex: { q: "Describe the gradient function of ~y = {1/x}~.", w: ["~y = {1/x}~ is decreasing on both branches, so ~f′(x) < 0~ everywhere (~x ≠ 0~).", "As ~x → ±∞~ the curve flattens out, so ~f′(x) → 0~.", "Check: ~f′(x) = −{1/x²}~, which is always negative."] } },
  { tip: "The height of ~y = f′(x)~ is the **steepness** of ~y = f(x)~, not its height. A high point on ~f~ gives ~f′ = 0~." }
] },

{ id: "7.4", title: "Modelling with differentiation", keys: "optimisation maximum minimum real life rate of change box cylinder", tries: [
  { q: "A farmer uses 60 m of fencing for three sides of a rectangular pen. A wall forms the fourth side. Find the largest possible area.", kind: "num", ans: 450, hint: "Two sides of length ~x~ and one of ~60 − 2x~. ~A = x(60 − 2x)~.", w: ["~A = 60x − 2x²~, ~{dA/dx} = 60 − 4x = 0~", "~x = 15~, ~A = 15 × 30~", "= **450 m²** (~{d²A/dx²} = −4 < 0~, so maximum)"] },
  { q: "An open box has a square base of side ~x~ cm and volume 32 cm³. Its surface area is ~S = x² + {128/x}~. Find the minimum surface area.", kind: "num", ans: 48, hint: "~{dS/dx} = 2x − 128x⁻² = 0~", w: ["~x³ = 64~, so ~x = 4~", "~S = 16 + 32~", "= **48 cm²**"] },
  { q: "A closed cylinder has volume ~128π~ cm³. Its surface area is ~A = 2πr² + {256π/r}~.", parts: [{ label: "Value of ~r~ for minimum area", kind: "num", ans: 4 }, { label: "Minimum area (exact)", kind: "exact", ans: "96π" }],
    hint: "~{dA/dr} = 4πr − 256πr⁻² = 0~", w: ["~4πr³ = 256π~, so ~r³ = 64~, **r = 4**", "~A = 32π + 64π =~ **96π cm²**"] }
], notes: [
  { p: "~{dy/dx}~ is the rate of change of ~y~ with ~x~. To find the largest or smallest value of a quantity, find where its derivative is zero." },
  { steps: ["Write the quantity in terms of **one** variable (use the given facts to get rid of the other).", "Differentiate and set it equal to 0.", "Solve, then use the second derivative to check it is a maximum or minimum.", "Answer the question, with units."] },
  { ex: { q: "A rectangle has perimeter 40 cm. Find its largest possible area.", w: ["Sides ~x~ and ~20 − x~: ~A = x(20 − x) = 20x − x²~", "~{dA/dx} = 20 − 2x = 0~, so ~x = 10~", "~{d²A/dx²} = −2 < 0~: maximum", "**100 cm²** (a square)"] } },
  { ex: { q: "A square of side ~x~ cm is cut from each corner of a 30 cm square sheet, and the sides are folded up into an open box. Find the largest volume.", svg: box, w: ["~V = x(30 − 2x)²~", "~{dV/dx}~ ~= (30 − 2x)² − 4x(30 − 2x)~ ~= (30 − 2x)(30 − 6x)~", "~= 0~ when ~x = 5~ (~x = 15~ gives no box)", "~V = 5 × 20² =~ **2000 cm³**"] } },
  { ex: { q: "A closed cylinder has volume 500 cm³. Find the radius that makes its surface area as small as possible, and that area.", w: ["~πr²h = 500~, so ~h = {500/πr²}~", "~A = 2πr² + 2πrh = 2πr² + {1000/r}~", "~{dA/dr} = 4πr − 1000r⁻² = 0~, so ~r³ = {250/π}~", "**r = 4.30 cm**, ~A =~ **349 cm²** (3 s.f.)", "~{d²A/dr²} = 4π + 2000r⁻³ > 0~: minimum"] } },
  { tip: "Check your answer makes sense in the context: lengths must be positive, and a box needs ~30 − 2x > 0~." }
] }
] });
})();
