// IAL Pure 1, Chapter 3: Equations and inequalities. Mr Arshad's own notes and examples, in the order of the Pure 1 book.
(() => {
const { chapter, sketch, grid } = window.IALD;

// 3.3: y = x² − 2x − 3 and y = x + 1 meet at (−1, 0) and (4, 5).
const meet = sketch({ x: [-3, 6], y: [-5, 8], W: 320, H: 250,
  curves: [{ f: x => x * x - 2 * x - 3, a: -2.3, b: 4.6, lab: [4.6, 7.2, "y = x² − 2x − 3", { a: "end" }] }, { f: x => x + 1, a: -3, b: 6, c: "#17223b", lab: [5.2, 5.2, "y = x + 1", { a: "start", c: "#17223b" }] }],
  pts: [[-1, 0, "(−1, 0)", -8, -12], [4, 5, "(4, 5)", -10, -10]] },
  "The curve y = x² − 2x − 3 and the line y = x + 1 cross at (−1, 0) and (4, 5).");
// 3.5: x² − x − 6 > 0, roots −2 and 3; shade the parts above the x-axis.
const qineq = sketch({ x: [-4, 5], y: [-7, 8], W: 320, H: 240,
  shade: [{ top: x => x * x - x - 6, bot: () => 0, a: -3.5, b: -2 }, { top: x => x * x - x - 6, bot: () => 0, a: 3, b: 4.5 }],
  curves: [{ f: x => x * x - x - 6, a: -3.5, b: 4.5 }],
  pts: [[-2, 0, "−2", -6, 14], [3, 0, "3", 6, 14]] },
  "y = x² − x − 6 crosses the x-axis at −2 and 3. The curve is above the x-axis when x < −2 or x > 3.");
// 3.6: curve y = x² − 4 and line y = 3x: x² − 4 < 3x for −1 < x < 4.
const below = sketch({ x: [-3, 6], y: [-6, 16], W: 320, H: 250,
  shade: [{ top: x => 3 * x, bot: x => x * x - 4, a: -1, b: 4 }],
  curves: [{ f: x => x * x - 4, a: -3, b: 4.6, lab: [-2.6, 6.5, "y = x² − 4", { a: "start" }] }, { f: x => 3 * x, a: -2, b: 5.3, c: "#17223b", lab: [5.3, 13, "y = 3x", { a: "start", c: "#17223b" }] }],
  pts: [[-1, -3, "(−1, −3)", -8, 4], [4, 12, "(4, 12)", 8, 6]] },
  "The curve y = x² − 4 is below the line y = 3x between their crossing points at x = −1 and x = 4.");
// 3.7: region y > x², y < x + 2 (dashed boundaries).
const region = grid({ x0: -3, x1: 3, y0: -1, y1: 6, u: 30 }, P => {
  let pts = []; for (let i = 0; i <= 60; i++) { const x = -1 + 3 * i / 60; pts.push([x, x + 2]); } for (let i = 60; i >= 0; i--) { const x = -1 + 3 * i / 60; pts.push([x, x * x]); }
  return P.poly(pts, { c: "none", fill: "rgba(29,78,216,0.22)", w: 0 }) + P.fn(x => x * x, -2.4, 2.4, { dash: "7 5" }) + P.seg(-3, -1, 3, 5, { dash: "7 5" }) + P.text(2.2, 5.6, "y = x²", { size: 13, c: "#1d4ed8", b: true }) + P.text(-2.2, 0.4, "y = x + 2", { size: 13, c: "#1d4ed8", b: true });
}, "The region between the curve y = x² and the line y = x + 2 is shaded. Both boundaries are dashed because the inequalities are strict.");

chapter("p1", { n: 3, title: "Equations and inequalities", secs: [
{ id: "3.1", title: "Linear simultaneous equations", keys: "simultaneous equations elimination substitution", tries: [
  { q: "Solve ~4x + 3y = 10~ and ~2x − 5y = 18~", parts: [{ label: "~x =~", kind: "num", neg: true, ans: 4 }, { label: "~y =~", kind: "num", neg: true, ans: -2 }],
    hint: "Double the second equation so both have ~4x~, then subtract.", w: ["~4x − 10y = 36~", "Subtract: ~13y = −26~, so ~y = −2~", "~4x − 6 = 10~, so ~x = 4~", "**x = 4, y = −2**"] },
  { q: "Solve ~y = 3x + 1~ and ~2x + 3y = 25~", parts: [{ label: "~x =~", kind: "num", neg: true, ans: 2 }, { label: "~y =~", kind: "num", neg: true, ans: 7 }],
    hint: "Substitute ~y = 3x + 1~ into the second equation.", w: ["~2x + 3(3x + 1) = 25~", "~11x + 3 = 25~, so ~x = 2~", "~y = 7~", "**x = 2, y = 7**"] }
], notes: [
  { p: "Simultaneous equations are true at the same time. Two linear equations in ~x~ and ~y~ usually have one pair of solutions." },
  { h: "Elimination" },
  { p: "Make the coefficients of one unknown the same size, then add or subtract to remove it." },
  { ex: { q: "Solve ~3x + 2y = 8~ and ~5x − 4y = 6~", w: ["Double the first: ~6x + 4y = 16~", "Add: ~11x = 22~, so ~x = 2~", "~3(2) + 2y = 8~, so ~y = 1~", "**x = 2, y = 1**"] } },
  { h: "Substitution" },
  { p: "Rearrange one equation to make ~x~ or ~y~ the subject, then substitute into the other." },
  { ex: { q: "Solve ~y = 2x − 7~ and ~4x + 3y = 9~", w: ["~4x + 3(2x − 7) = 9~", "~10x − 21 = 9~, so ~x = 3~", "~y = 2(3) − 7 = −1~", "**x = 3, y = −1**"] } },
  { tip: "Substitute your answers back into the **other** equation to check them." }
] },

{ id: "3.2", title: "Quadratic simultaneous equations", keys: "simultaneous linear quadratic substitution", tries: [
  { q: "Solve ~x − y = 1~ and ~x² + y² = 25~. Type both solutions as points ~(x, y)~.", kind: "pts", ans: [[4, 3], [-3, -4]], hint: "~y = x − 1~. Substitute: ~x² + (x − 1)² = 25~.", w: ["~2x² − 2x + 1 = 25~", "~x² − x − 12 = 0~, so ~(x − 4)(x + 3) = 0~", "~x = 4~: ~y = 3~;  ~x = −3~: ~y = −4~", "**(4, 3)** and **(−3, −4)**"] },
  { q: "Solve ~y = x + 1~ and ~xy = 6~. Type both solutions as points ~(x, y)~.", kind: "pts", ans: [[2, 3], [-3, -2]], hint: "Substitute: ~x(x + 1) = 6~.", w: ["~x² + x − 6 = 0~", "~(x + 3)(x − 2) = 0~", "~x = 2~: ~y = 3~;  ~x = −3~: ~y = −2~", "**(2, 3)** and **(−3, −2)**"] }
], notes: [
  { p: "When one equation is linear and the other is quadratic, there can be up to two pairs of solutions." },
  { steps: ["Make ~x~ or ~y~ the subject of the **linear** equation.", "Substitute into the quadratic equation.", "Solve the quadratic.", "Put each answer back into the **linear** equation to find the matching value."] },
  { ex: { q: "Solve ~x + y = 5~ and ~x² + y² = 13~", w: ["~y = 5 − x~", "~x² + (5 − x)² = 13~", "~2x² − 10x + 12 = 0~", "~x² − 5x + 6 = 0~, so ~(x − 2)(x − 3) = 0~", "~x = 2~: ~y = 3~;  ~x = 3~: ~y = 2~", "**x = 2, y = 3** or **x = 3, y = 2**"] } },
  { ex: { q: "Solve ~2x − y = 1~ and ~x² + xy = 2~", w: ["~y = 2x − 1~", "~x² + x(2x − 1) = 2~", "~3x² − x − 2 = 0~", "~(3x + 2)(x − 1) = 0~", "~x = 1~: ~y = 1~;  ~x = −{2/3}~: ~y = −{7/3}~", "**x = 1, y = 1** or **x = −{2/3}, y = −{7/3}**"] } },
  { tip: "Match each ~x~ with its own ~y~. Write your answers in pairs." }
] },

{ id: "3.3", title: "Simultaneous equations on graphs", keys: "intersection graph line curve discriminant", tries: [
  { q: "Find the points where ~y = x² − 4x + 1~ meets ~y = x − 3~", kind: "pts", ans: [[1, -2], [4, 1]], hint: "Set them equal: ~x² − 4x + 1 = x − 3~.", w: ["~x² − 5x + 4 = 0~", "~(x − 1)(x − 4) = 0~", "**(1, −2)** and **(4, 1)**"] },
  { q: "The line ~y = 3x + k~ is a tangent to ~y = x² + 1~. Find ~k~.", kind: "exact", ans: "-5/4", hint: "~x² − 3x + (1 − k) = 0~ must have ~b² − 4ac = 0~.", w: ["~9 − 4(1 − k) = 0~", "~5 + 4k = 0~", "**k = −{5/4}**"] }
], notes: [
  { key: "The solutions of a pair of simultaneous equations are the points where their graphs **intersect**." },
  { ex: { q: "Find where ~y = x² − 2x − 3~ meets ~y = x + 1~", svg: meet, w: ["~x² − 2x − 3 = x + 1~", "~x² − 3x − 4 = 0~", "~(x + 1)(x − 4) = 0~", "~x = −1~: ~y = 0~;  ~x = 4~: ~y = 5~", "They meet at **(−1, 0)** and **(4, 5)**"] } },
  { h: "Using the discriminant" },
  { p: "After substituting, you get a quadratic. Its discriminant tells you how the line and curve meet." },
  { table: { head: ["~b² − 4ac~", "Line and curve"], rows: [["~> 0~", "cross at two points"], ["~= 0~", "the line is a **tangent**: it touches at one point"], ["~< 0~", "do not meet"]] } },
  { ex: { q: "The line ~y = 2x + k~ is a tangent to ~y = x² + 4~. Find ~k~.", w: ["~x² + 4 = 2x + k~", "~x² − 2x + (4 − k) = 0~", "Tangent: ~b² − 4ac = 0~", "~4 − 4(4 − k) = 0~", "~4k − 12 = 0~, so **k = 3**"] } }
] },

{ id: "3.4", title: "Linear inequalities", keys: "inequality solve set notation", tries: [
  { q: "Solve ~7 − 2x ≥ 15~", kind: "ineq", ans: "x <= -4", hint: "Subtract 7, then divide by −2. Remember to reverse the sign.", w: ["~−2x ≥ 8~", "**x ≤ −4**"] },
  { q: "Find the values of ~x~ that satisfy both ~3x + 2 > 11~ and ~5x − 1 < 2x + 23~", kind: "ineq", ans: "3 < x < 8", hint: "Solve each one, then find where they overlap.", w: ["~3x > 9~, so ~x > 3~", "~3x < 24~, so ~x < 8~", "**3 < x < 8**"] }
], notes: [
  { p: "Solve a linear inequality like an equation, with one extra rule." },
  { key: "If you multiply or divide both sides by a **negative** number, reverse the inequality sign." },
  { ex: { q: "Solve ~5 − 3x < 17~", w: ["~−3x < 12~", "Divide by −3 and reverse the sign: **x > −4**"] } },
  { h: "Writing the answer" },
  { list: ["Set notation: ~{x : x > −4}~ means \"all the values of ~x~ such that ~x > −4~\".", "Both at once: ~{x : 2 < x < 5}~, or ~{x : x > 2} ∩ {x : x < 5}~.", "Either one: ~{x : x < 1} ∪ {x : x > 6}~."] },
  { h: "Two inequalities together" },
  { p: "Solve each one, then draw them on a number line to see where they overlap." },
  { ex: { q: "Find the values of ~x~ that satisfy both ~2x − 1 > 5~ and ~4x + 3 < x + 21~", w: ["~2x > 6~, so ~x > 3~", "~3x < 18~, so ~x < 6~", "Both: **3 < x < 6**"] } },
  { tip: "\"Reverse\" the sign: ~<~ becomes ~>~. You do this only when multiplying or dividing by a negative, never when adding or subtracting." }
] },

{ id: "3.5", title: "Quadratic inequalities", keys: "quadratic inequality critical values sketch", tries: [
  { q: "Solve ~x² − 2x − 15 < 0~", kind: "ineq", ans: "-3 < x < 5", hint: "Critical values from ~(x − 5)(x + 3) = 0~. Where is the U shape below the axis?", w: ["Critical values ~−3~ and ~5~", "Below the axis between them: **−3 < x < 5**"] },
  { q: "Solve ~12 + x − x² ≤ 0~", kind: "ineq", ans: "x <= -3 or x >= 4", hint: "~12 + x − x² = −(x − 4)(x + 3)~. It's an upside-down U.", w: ["Critical values ~−3~ and ~4~", "∩ shape: below or on the axis on the outside", "**x ≤ −3 or x ≥ 4**"] },
  { q: "~x² + kx + 9 = 0~ has no real roots. Find the range of values of ~k~.", kind: "ineq", ans: "-6 < k < 6", hint: "No real roots: ~k² − 36 < 0~.", w: ["~(k + 6)(k − 6) < 0~", "**−6 < k < 6**"] }
], notes: [
  { steps: ["Rearrange so that one side is 0.", "Solve the quadratic equation to find the **critical values**.", "Sketch the graph.", "Read off the ~x~ values you need from the sketch."] },
  { ex: { q: "Solve ~x² − x − 6 > 0~", svg: qineq, w: ["~(x + 2)(x − 3) = 0~: critical values ~−2~ and ~3~", "~> 0~ means the parts of the curve **above** the ~x~-axis", "**x < −2 or x > 3**"] } },
  { ex: { q: "Solve ~6 + x − x² ≥ 0~", w: ["~−(x² − x − 6) = −(x + 2)(x − 3)~: critical values ~−2~ and ~3~", "An upside-down U, above or on the axis in the middle", "**−2 ≤ x ≤ 3**"] } },
  { h: "Linked to the discriminant" },
  { ex: { q: "~x² + kx + 4 = 0~ has no real roots. Find the range of values of ~k~.", w: ["~b² − 4ac < 0~: ~k² − 16 < 0~", "~(k + 4)(k − 4) < 0~", "**−4 < k < 4**"] } },
  { tip: "Don't divide both sides by ~x~: you don't know if ~x~ is positive or negative. Multiply by ~x²~ instead, which is always positive." }
] },

{ id: "3.6", title: "Inequalities on graphs", keys: "curve below line above graph inequality", tries: [
  { q: "Find the values of ~x~ for which ~x² − 3 > 2x~", kind: "ineq", ans: "x < -1 or x > 3", hint: "The curve and line meet where ~x² − 2x − 3 = 0~. Where is the curve above the line?", w: ["~(x − 3)(x + 1) = 0~: ~x = −1~ or ~x = 3~", "The curve is above the line outside these: **x < −1 or x > 3**"] }
], notes: [
  { key: ["~f(x) < g(x)~ for the ~x~ values where the curve ~y = f(x)~ is **below** ~y = g(x)~.", "~f(x) > g(x)~ for the ~x~ values where ~y = f(x)~ is **above** ~y = g(x)~."] },
  { ex: { q: "Find the values of ~x~ for which ~x² − 4 < 3x~", svg: below, w: ["Where they meet: ~x² − 3x − 4 = 0~", "~(x + 1)(x − 4) = 0~: ~x = −1~ or ~x = 4~", "The curve is below the line between these: **−1 < x < 4**"] } },
  { tip: "Always find the points of intersection first. They are your critical values." }
] },

{ id: "3.7", title: "Regions", keys: "shade region inequalities graph", tries: [
  { q: "Which point is in the region ~y > x²~ and ~y < x + 2~?", kind: "pick", opts: ["(0, 1)", "(2, 1)", "(−2, 3)", "(1, 4)"], ans: 0, hint: "Test each point in both inequalities.", w: ["~(0, 1)~: ~1 > 0~ ✓ and ~1 < 2~ ✓", "~(2, 1)~: ~1 > 4~ ✗", "~(−2, 3)~: ~3 > 4~ ✗", "~(1, 4)~: ~4 < 3~ ✗", "So **(0, 1)**"] }
], notes: [
  { key: ["~y < f(x)~: the region **below** the curve ~y = f(x)~", "~y > f(x)~: the region **above** the curve"] },
  { list: ["For ~<~ or ~>~, the boundary is **not** included: draw it dashed.", "For ~≤~ or ~≥~, the boundary **is** included: draw it solid."] },
  { ex: { q: "Shade the region that satisfies ~y > x²~ and ~y < x + 2~", svg: region, w: ["Boundaries meet where ~x² = x + 2~: ~x = −1~ or ~x = 2~", "Above the curve and below the line: the shaded region between them", "Both inequalities are strict, so both boundaries are dashed."] } },
  { tip: "Test a point, such as ~(0, 1)~, in each inequality to check you shaded the correct side." }
] }
] });
})();
