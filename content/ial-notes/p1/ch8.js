// IAL Pure 1, Chapter 8: Differentiation. Mr Arshad's own notes and examples, in the order of the Pure 1 book.
(() => {
const { chapter, sketch, INK, PEN } = window.IALD;

// Tangent to y = x² at (1, 1): y = 2x − 1.
const tangent = sketch({ x: [-1.5, 3.6], y: [-1.5, 6], W: 320, H: 250,
  curves: [{ f: x => x * x, a: -1.5, b: 2.4, lab: [2.45, 5.6, "y = x²", { a: "start" }] }, { f: x => 2 * x - 1, a: -0.2, b: 3, c: INK, lab: [2.5, 3.0, "tangent", { c: INK, a: "start" }] }],
  pts: [[1, 1, "(1, 1)", 10, 8]] },
  "The curve y = x² with the tangent at (1, 1). The tangent touches the curve and has gradient 2.");
// Chords from (1, 1) to (2, 4) and (1.5, 2.25), getting closer to the tangent.
const chords = sketch({ x: [-0.5, 2.6], y: [-1, 7], W: 300, H: 250,
  curves: [{ f: x => x * x, a: -0.5, b: 2.6 }, { f: x => 2 * x - 1, a: 0, b: 2.6, c: INK, dash: "6 5" }],
  lines: [[0.4, -0.8, 2.3, 4.9, { c: INK, w: 1.6 }], [0.4, -0.5, 2.3, 4.25, { c: INK, w: 1.6 }]],
  pts: [[1, 1, "P(1, 1)", 10, 10], [2, 4, "(2, 4)", -10, -10], [1.5, 2.25, "(1.5, 2.25)", -10, -12]] },
  "Chords from P(1, 1) to (2, 4) and to (1.5, 2.25). As the second point moves towards P, the chord gets closer to the dashed tangent.");
// First principles: P(x, f(x)), Q(x + h, f(x + h)).
const fp = sketch({ x: [-0.5, 4.4], y: [-0.5, 8], W: 330, H: 250, origin: false,
  curves: [{ f: x => x * x, a: 0, b: 2.8 }],
  lines: [[0.6, -0.4, 2.8, 7.3, { c: INK, w: 1.6 }], [1, 1, 2.5, 1, { dash: "5 4", w: 1.4 }], [2.5, 1, 2.5, 6.25, { dash: "5 4", w: 1.4 }]],
  pts: [[1, 1, "P(x, f(x))", -6, 14, { a: "end" }], [2.5, 6.25, "Q(x + h, f(x + h))", -10, -12]],
  text: [[1.75, 0.55, "h"], [2.6, 3.6, "f(x + h) − f(x)", { a: "start" }]] },
  "Two points on a curve, P(x, f(x)) and Q(x + h, f(x + h)). The chord PQ goes across h and up f(x + h) − f(x).");
// Tangent and normal.
const normal = sketch({ x: [-1, 5], y: [-1, 5], W: 270, H: 270,
  curves: [{ f: x => x * x / 2, a: -1, b: 3.1 }, { f: x => 2 * x - 2, a: 0.6, b: 3.4, c: INK, lab: [3.5, 4.6, "tangent", { c: INK, a: "start" }] }, { f: x => -0.5 * x + 3, a: -0.8, b: 5, c: INK, dash: "7 5", lab: [3.9, 1.0, "normal", { c: INK }] }],
  pts: [[2, 2, "", 0, 0]] },
  "A curve with the tangent and the normal at the same point. The normal is perpendicular to the tangent.");

chapter("p1", { n: 8, title: "Differentiation", secs: [
{ id: "8.1", title: "Gradients of curves", keys: "gradient of a curve tangent chord", tries: [
  { q: "~P(2, 4)~ is on the curve ~y = x²~.", parts: [{ label: "Gradient of the chord from ~P~ to ~(2.1, 4.41)~", kind: "num", ans: 4.1 }, { label: "The gradient of the curve at ~P~ (what the chords get close to)", kind: "num", ans: 4 }],
    hint: "Gradient ~= {change in y/change in x}~. Then imagine the second point getting even closer to ~P~.", w: ["~{4.41 − 4/2.1 − 2} = {0.41/0.1} =~ **4.1**", "Closer points give 4.01, 4.001, …, so the gradient at ~P~ is **4**"] }
], notes: [
  { p: "The gradient of a straight line is the same everywhere. The gradient of a curve keeps changing." },
  { key: "The gradient of a curve at a point is the gradient of the **tangent** to the curve at that point." },
  { svg: tangent, cap: "A tangent touches the curve at one point and has the same gradient as the curve there." },
  { h: "Getting closer with chords" },
  { p: "A **chord** joins two points on the curve. As the second point moves closer to ~P~, the gradient of the chord gets closer to the gradient of the tangent." },
  { svg: chords },
  { table: { head: ["Chord from ~P(1, 1)~ to", "Gradient"], rows: [["~(2, 4)~", "~{4 − 1/2 − 1} = 3~"], ["~(1.5, 2.25)~", "~{1.25/0.5} = 2.5~"], ["~(1.1, 1.21)~", "~{0.21/0.1} = 2.1~"], ["~(1.01, 1.0201)~", "~{0.0201/0.01} = 2.01~"]] } },
  { p: "The gradients get closer and closer to 2, so the gradient of ~y = x²~ at ~(1, 1)~ is **2**." },
  { tip: "A chord cuts the curve at two points. A tangent only touches it at one point." }
] },

{ id: "8.2", title: "Finding the derivative", keys: "first principles limit derivative gradient function", tries: [
  { q: "~f(x) = 3x²~.", parts: [{ label: "Simplify ~{f(x + h) − f(x)/h}~", kind: "fx", v: "xh", ans: "6x + 3h" }, { label: "So ~f′(x) =~", kind: "fx", ans: "6x" }],
    hint: "~3(x + h)² = 3x² + 6xh + 3h²~", w: ["~{3x² + 6xh + 3h² − 3x²/h} = {6xh + 3h²/h}~", "= **6x + 3h**", "As ~h → 0~: **f′(x) = 6x**"] },
  { q: "Differentiate ~f(x) = x² + 5x~ from first principles. Type ~f′(x)~.", kind: "fx", ans: "2x + 5", hint: "~f(x + h) − f(x) = 2xh + h² + 5h~. Divide by ~h~, then let ~h → 0~.", w: ["~{(x + h)² + 5(x + h) − x² − 5x/h} = {2xh + h² + 5h/h}~", "~= 2x + h + 5~", "As ~h → 0~: **f′(x) = 2x + 5**"] }
], notes: [
  { p: "Use a chord from ~P(x, f(x))~ to a nearby point ~Q(x + h, f(x + h))~, then let ~h~ get smaller and smaller." },
  { svg: fp },
  { key: "The gradient function, or **derivative**, of ~y = f(x)~ is ~f′(x) = lim_{h→0} {f(x + h) − f(x)/h}~" },
  { p: "Finding a derivative this way is called **differentiating from first principles**." },
  { ex: { q: "Prove from first principles that the derivative of ~x²~ is ~2x~.", w: ["~f′(x) = lim_{h→0} {(x + h)² − x²/h}~", "~= lim_{h→0} {x² + 2xh + h² − x²/h}~", "~= lim_{h→0} {2xh + h²/h}~", "~= lim_{h→0} (2x + h)~", "As ~h → 0~, ~2x + h → 2x~, so **f′(x) = 2x**"] } },
  { ex: { q: "Prove from first principles that the derivative of ~x³~ is ~3x²~.", w: ["~(x + h)³ = x³ + 3x²h + 3xh² + h³~", "~f′(x) = lim_{h→0} {3x²h + 3xh² + h³/h}~", "~= lim_{h→0} (3x² + 3xh + h²)~", "**= 3x²**"] } },
  { tip: "Show every step: expand, cancel the ~x~ terms, divide by ~h~, then let ~h → 0~. You must state what happens as ~h → 0~." }
] },

{ id: "8.3", title: "Differentiating xⁿ", keys: "power rule differentiate x to the n", tries: [
  { q: "Differentiate ~y = {1/x⁵}~", kind: "fx", ans: "-5x^(-6)", hint: "Write it as ~x⁻⁵~ first.", w: ["~y = x⁻⁵~", "**{dy/dx} = −5x⁻⁶**, which is ~−{5/x⁶}~"] },
  { q: "Differentiate ~y = 8x^{1/3}~", kind: "fx", ans: "(8/3)x^(-2/3)", hint: "Multiply by ~{1/3}~, then take 1 off the power: ~{1/3} − 1 = −{2/3}~.", w: ["~8 × {1/3}x^{−2/3}~", "**{dy/dx} = {8/3}x^{−2/3}**"] }
], notes: [
  { key: ["If ~f(x) = xⁿ~, then ~f′(x) = nx^{n − 1}~", "If ~f(x) = axⁿ~, then ~f′(x) = anx^{n − 1}~"] },
  { p: "Multiply by the power, then take one off the power. This works for any real number ~n~." },
  { table: { head: ["~f(x)~", "~f′(x)~"], rows: [["~x⁵~", "~5x⁴~"], ["~4x³~", "~12x²~"], ["~x⁻²~", "~−2x⁻³~"], ["~x^{1/2}~", "~{1/2}x^{−1/2}~"], ["~6x~", "~6~"], ["~7~", "~0~"]] } },
  { p: "You can write the derivative as ~f′(x)~ or ~{dy/dx}~." },
  { ex: { q: "Differentiate ~y = {1/x³}~", w: ["~y = x⁻³~", "~{dy/dx} = −3x⁻⁴~", "**= −{3/x⁴}**"] } },
  { ex: { q: "Differentiate ~y = 6√x~", w: ["~y = 6x^{1/2}~", "~{dy/dx} = 6 × {1/2}x^{−1/2} = 3x^{−1/2}~", "**= {3/√x}**"] } },
  { tip: "Write every term as a power of ~x~ before you differentiate. A number on its own differentiates to 0, and ~kx~ differentiates to ~k~." }
] },

{ id: "8.4", title: "Differentiating quadratics", keys: "differentiate quadratic gradient turning point", tries: [
  { q: "Find the gradient of ~y = 4x² + 3x − 1~ at the point where ~x = −1~.", kind: "num", neg: true, ans: -5, hint: "~{dy/dx} = 8x + 3~", w: ["~8(−1) + 3~", "= **−5**"] },
  { q: "Find the point on ~y = x² + 10x + 7~ where the gradient is 0.", kind: "pts", ans: [[-5, -18]], hint: "~2x + 10 = 0~", w: ["~x = −5~", "~y = 25 − 50 + 7 = −18~", "**(−5, −18)**"] },
  { q: "Find the point on ~y = 3x² − 2x~ where the gradient is 10.", kind: "pts", ans: [[2, 8]], hint: "~6x − 2 = 10~", w: ["~x = 2~", "~y = 12 − 4 = 8~", "**(2, 8)**"] }
], notes: [
  { key: "If ~y = ax² + bx + c~, then ~{dy/dx} = 2ax + b~" },
  { ex: { q: "Find the gradient of ~y = 3x² − 5x + 2~ at the point where ~x = 2~.", w: ["~{dy/dx} = 6x − 5~", "~x = 2~: ~6(2) − 5 =~ **7**"] } },
  { ex: { q: "Find the point on ~y = x² − 6x + 4~ where the gradient is 0.", w: ["~{dy/dx} = 2x − 6 = 0~", "~x = 3~, ~y = 9 − 18 + 4 = −5~", "**(3, −5)**: this is the turning point"] } },
  { ex: { q: "Find the coordinates of the point on ~y = 2x² + 3x~ where the gradient is ~−5~.", w: ["~4x + 3 = −5~", "~x = −2~, ~y = 8 − 6 = 2~", "**(−2, 2)**"] } },
  { tip: "The gradient is 0 at the turning point of a quadratic. This matches the turning point you get by completing the square." }
] },

{ id: "8.5", title: "Differentiating functions with two or more terms", keys: "differentiate polynomial brackets fractions terms", tries: [
  { q: "Differentiate ~y = x³(2x + 5)~", kind: "fx", ans: "8x^3 + 15x^2", hint: "Multiply out first: ~2x⁴ + 5x³~.", w: ["~y = 2x⁴ + 5x³~", "**{dy/dx} = 8x³ + 15x²**"] },
  { q: "Differentiate ~y = {x⁵ + 3x²/x³}~", kind: "fx", ans: "2x - 3x^(-2)", hint: "Split it: ~{x⁵/x³} + {3x²/x³} = x² + 3x⁻¹~.", w: ["~y = x² + 3x⁻¹~", "**{dy/dx} = 2x − 3x⁻²**, which is ~2x − {3/x²}~"] },
  { q: "~f(x) = 6√x − {4/x}~. Find ~f′(9)~ as an exact fraction.", kind: "exact", ans: "85/81", hint: "~f(x) = 6x^{1/2} − 4x⁻¹~, so ~f′(x) = 3x^{−1/2} + 4x⁻²~.", w: ["~f′(9) = {3/√9} + {4/81}~", "~= 1 + {4/81}~", "= **{85/81}**"] }
], notes: [
  { key: "If ~y = f(x) ± g(x)~, then ~{dy/dx} = f′(x) ± g′(x)~" },
  { p: "Differentiate one term at a time. First make sure every term is in the form ~axⁿ~." },
  { steps: ["Multiply out any brackets.", "Split any fraction into separate terms.", "Rewrite roots and ~{1/xⁿ}~ as powers of ~x~.", "Differentiate each term."] },
  { ex: { q: "Differentiate ~y = x²(3x − 4)~", w: ["~y = 3x³ − 4x²~", "**{dy/dx} = 9x² − 8x**"] } },
  { ex: { q: "Differentiate ~y = {x⁴ − 2x/x²}~", w: ["~y = {x⁴/x²} − {2x/x²} = x² − 2x⁻¹~", "~{dy/dx} = 2x + 2x⁻²~", "**= 2x + {2/x²}**"] } },
  { ex: { q: "~f(x) = 4√x + {8/x}~. Find ~f′(4)~.", w: ["~f(x) = 4x^{1/2} + 8x⁻¹~", "~f′(x) = 2x^{−1/2} − 8x⁻²~", "~f′(4) = {2/2} − {8/16} =~ **{1/2}**"] } },
  { tip: "You cannot differentiate a product or a fraction term by term. ~x²(3x − 4)~ must be multiplied out first." }
] },

{ id: "8.6", title: "Gradients, tangents and normals", keys: "equation of tangent normal perpendicular gradient", tries: [
  { q: "Find the equation of the tangent to ~y = x³ − 2x²~ at the point ~(3, 9)~.", kind: "eqn", ans: "y = 15x - 36", hint: "~{dy/dx} = 3x² − 4x~. Put in ~x = 3~.", w: ["~m = 27 − 12 = 15~", "~y − 9 = 15(x − 3)~", "**y = 15x − 36**"] },
  { q: "Find the equation of the normal to ~y = {8/x}~ at ~(2, 4)~, in the form ~ax + by + c = 0~.", kind: "eqn", form: "abc", ans: "x - 2y + 6 = 0", hint: "~y = 8x⁻¹~, so ~{dy/dx} = −8x⁻²~. At ~x = 2~ the tangent's gradient is ~−2~.", w: ["Tangent gradient ~−2~, so normal gradient ~{1/2}~", "~y − 4 = {1/2}(x − 2)~", "~2y − 8 = x − 2~", "**x − 2y + 6 = 0**"] }
], notes: [
  { svg: normal, cap: "The **normal** is the line perpendicular to the tangent, at the same point." },
  { key: ["The tangent to ~y = f(x)~ at ~(a, f(a))~ has equation ~y − f(a) = f′(a)(x − a)~", "The normal at ~(a, f(a))~ has equation ~y − f(a) = −{1/f′(a)}(x − a)~"] },
  { steps: ["Differentiate.", "Substitute the ~x~-coordinate to find the gradient of the tangent, ~m~.", "For the normal, use ~−{1/m}~.", "Use ~y − y₁ = m(x − x₁)~."] },
  { ex: { q: "Find the equation of the tangent to ~y = x³ − 3x + 1~ at the point ~(2, 3)~.", w: ["~{dy/dx} = 3x² − 3~", "~x = 2~: ~m = 12 − 3 = 9~", "~y − 3 = 9(x − 2)~", "**y = 9x − 15**"] } },
  { ex: { q: "Find the equation of the normal to ~y = 4√x~ at the point ~(4, 8)~, in the form ~ax + by + c = 0~.", w: ["~y = 4x^{1/2}~, so ~{dy/dx} = 2x^{−1/2} = {2/√x}~", "~x = 4~: tangent gradient ~= {2/2} = 1~", "Normal gradient ~= −1~", "~y − 8 = −1(x − 4)~", "**x + y − 12 = 0**"] } },
  { tip: "The gradient of the normal is ~−{1/m}~, using the **tangent's** gradient at that point." }
] },

{ id: "8.7", title: "Second order derivatives", keys: "second derivative d2y/dx2 f''(x)", tries: [
  { q: "~y = 3x⁵ − 4x³ + x~", parts: [{ label: "~{dy/dx} =~", kind: "fx", ans: "15x^4 - 12x^2 + 1" }, { label: "~{d²y/dx²} =~", kind: "fx", ans: "60x^3 - 24x" }],
    hint: "Differentiate once, then differentiate your answer again.", w: ["**{dy/dx} = 15x⁴ − 12x² + 1**", "**{d²y/dx²} = 60x³ − 24x**"] },
  { q: "~f(x) = 2x³ − {6/x}~. Find ~f″(2)~.", kind: "num", ans: 22.5, hint: "~f(x) = 2x³ − 6x⁻¹~, ~f′(x) = 6x² + 6x⁻²~, ~f″(x) = 12x − 12x⁻³~.", w: ["~f″(x) = 12x − {12/x³}~", "~f″(2) = 24 − {12/8} = 24 − 1.5~", "= **22.5**"] }
], notes: [
  { p: "If you differentiate a function twice, you get the **second order derivative**." },
  { key: ["Differentiate ~y~ once: ~{dy/dx}~ or ~f′(x)~", "Differentiate again: ~{d²y/dx²}~ or ~f″(x)~"] },
  { p: "~{dy/dx}~ is the rate of change of ~y~. ~{d²y/dx²}~ is the rate of change of the gradient." },
  { ex: { q: "~y = 2x⁴ − 5x² + 3x~. Find ~{dy/dx}~ and ~{d²y/dx²}~.", w: ["**{dy/dx} = 8x³ − 10x + 3**", "**{d²y/dx²} = 24x² − 10**"] } },
  { ex: { q: "~f(x) = 3x² + {4/x}~. Find ~f″(2)~.", w: ["~f(x) = 3x² + 4x⁻¹~", "~f′(x) = 6x − 4x⁻²~", "~f″(x) = 6 + 8x⁻³ = 6 + {8/x³}~", "~f″(2) = 6 + 1 =~ **7**"] } },
  { tip: "~{d²y/dx²}~ is **not** ~({dy/dx})²~. You differentiate again; you do not square." }
] }
] });
})();
