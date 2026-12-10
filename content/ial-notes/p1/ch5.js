// IAL Pure 1, Chapter 5: Straight line graphs. Mr Arshad's own notes and examples, in the order of the Pure 1 book.
(() => {
const { chapter, sketch, grid, INK, PEN } = window.IALD;

const grad = grid({ x0: 0, x1: 7, y0: 0, y1: 7, u: 32 }, P =>
  P.seg(0.3, 0.6, 6.7, 6.6, {}) + P.seg(2, 2.5, 6, 2.5, { c: INK, w: 1.8, dash: "6 4" }) + P.seg(6, 2.5, 6, 6.25, { c: INK, w: 1.8, dash: "6 4" }) +
  P.pt(2, 2.5, "(x₁, y₁)", { dx: -8, dy: -12, a: "end" }) + P.pt(6, 6.25, "(x₂, y₂)", { dx: -8, dy: -12, a: "end" }) +
  P.text(4, 2, "x₂ − x₁", { size: 13 }) + P.text(6.25, 4.4, "y₂ − y₁", { size: 13, a: "start" }),
  "A line through (x₁, y₁) and (x₂, y₂). The change in y is y₂ − y₁ and the change in x is x₂ − x₁.");
const perp = sketch({ x: [-1, 7], y: [-1, 7], W: 280, H: 260, axes: true,
  curves: [{ f: x => 2 * x - 2, a: 0.6, b: 4.3, lab: [4.3, 6.6, "gradient m", {}] }, { f: x => -0.5 * x + 5.5, a: -0.6, b: 7, c: INK, lab: [5, 3.6, "gradient −1/m", { c: INK }] }] },
  "Two perpendicular lines: one with gradient m, the other with gradient −1/m.");
const dist = grid({ x0: 0, x1: 7, y0: 0, y1: 8, u: 30 }, P =>
  P.seg(1, 2, 5, 7, {}) + P.seg(1, 2, 5, 2, { c: INK, w: 1.8, dash: "6 4" }) + P.seg(5, 2, 5, 7, { c: INK, w: 1.8, dash: "6 4" }) +
  P.pt(1, 2, "A(1, 2)", { dx: -6, dy: 14, a: "end" }) + P.pt(5, 7, "B(5, 7)", { dx: -8, dy: -10, a: "end" }) +
  P.text(3, 1.5, "4", { size: 14, b: true }) + P.text(5.3, 4.5, "5", { size: 14, b: true, a: "start" }) + P.text(2.6, 5, "d", { size: 15, b: true, c: PEN }),
  "Points A(1, 2) and B(5, 7) joined by a line. A right-angled triangle below it has sides 4 across and 5 up.");
const area = sketch({ x: [-1, 12], y: [-1, 8], W: 340, H: 240,
  shade: [{ pts: [[0, 0], [10.5, 0], [1.5, 6]] }],
  curves: [{ f: x => 4 * x, a: -0.2, b: 1.9, lab: [0.2, 7.3, "l₁", {}] }, { f: x => (21 - 2 * x) / 3, a: -0.5, b: 11.8, c: INK, lab: [7.5, 2.8, "l₂", { c: INK }] }],
  pts: [[1.5, 6, "A", 8, -8], [10.5, 0, "B", 4, 14]] },
  "Triangle AOB, where A is where lines l₁ and l₂ meet and B is where l₂ crosses the x-axis.");

chapter("p1", { n: 5, title: "Straight line graphs", secs: [
{ id: "5.1", title: "y = mx + c", keys: "gradient intercept straight line ax + by + c = 0", tries: [
  { q: "Find the gradient of the line joining ~(−3, 4)~ and ~(5, −2)~", kind: "exact", ans: "-3/4", hint: "~m = {y₂ − y₁/x₂ − x₁}~", w: ["~m = {−2 − 4/5 − (−3)} = {−6/8}~", "= **−{3/4}**"] },
  { q: "For the line ~2x − 5y + 10 = 0~:", parts: [{ label: "Gradient", kind: "exact", ans: "2/5" }, { label: "~y~-intercept ~(0, c)~", kind: "pts", ans: [[0, 2]] }],
    hint: "Rearrange to ~y = mx + c~.", w: ["~5y = 2x + 10~", "~y = {2/5}x + 2~", "Gradient **{2/5}**, ~y~-intercept **(0, 2)**"] },
  { q: "Write ~y = −{3/4}x + 5~ in the form ~ax + by + c = 0~, where ~a~, ~b~ and ~c~ are integers.", kind: "eqn", form: "abc", ans: "3x + 4y - 20 = 0", hint: "Multiply everything by 4, then bring all the terms to one side.", w: ["~4y = −3x + 20~", "= **3x + 4y − 20 = 0**"] }
], notes: [
  { key: ["The equation of a straight line can be written ~y = mx + c~, where ~m~ is the **gradient** and ~(0, c)~ is the **~y~-intercept**.", "It can also be written ~ax + by + c = 0~, where ~a~, ~b~ and ~c~ are integers."] },
  { h: "Gradient" },
  { svg: grad, cap: "Gradient = change in ~y~ ÷ change in ~x~" },
  { key: "The gradient ~m~ of the line joining ~(x₁, y₁)~ and ~(x₂, y₂)~ is ~m = {y₂ − y₁/x₂ − x₁}~" },
  { ex: { q: "Find the gradient of the line joining ~(−2, 7)~ and ~(4, −5)~", w: ["~m = {−5 − 7/4 − (−2)} = {−12/6}~", "= **−2**"] } },
  { ex: { q: "Find the gradient and ~y~-intercept of ~3x + 4y − 8 = 0~", w: ["~4y = −3x + 8~", "~y = −{3/4}x + 2~", "Gradient **−{3/4}**, ~y~-intercept **(0, 2)**"] } },
  { ex: { q: "Write ~y = {2/3}x − 4~ in the form ~ax + by + c = 0~", w: ["Multiply by 3: ~3y = 2x − 12~", "= **2x − 3y − 12 = 0**"] } },
  { tip: "To read off the gradient you must have ~y~ on its own. In ~2y = 6x + 1~ the gradient is 3, not 6." }
] },

{ id: "5.2", title: "Equations of straight lines", keys: "equation of a line point gradient two points", tries: [
  { q: "Find the equation of the line with gradient 4 through ~(−1, 3)~, in the form ~y = mx + c~", kind: "eqn", form: "ymx", ans: "y = 4x + 7", hint: "~y − 3 = 4(x + 1)~", w: ["~y − 3 = 4x + 4~", "**y = 4x + 7**"] },
  { q: "Find the equation of the line through ~(2, 1)~ and ~(6, −7)~, in the form ~ax + by + c = 0~", kind: "eqn", form: "abc", ans: "2x + y - 5 = 0", hint: "Gradient ~= {−7 − 1/6 − 2} = −2~.", w: ["~y − 1 = −2(x − 2)~", "~y = −2x + 5~", "**2x + y − 5 = 0**"] },
  { q: "~y = 3x + 6~ meets the ~x~-axis at ~Q~. Find the equation of the line through ~Q~ with gradient ~−{1/2}~.", kind: "eqn", ans: "y = -1/2x - 1", hint: "At ~Q~, ~y = 0~: ~3x + 6 = 0~.", w: ["~Q(−2, 0)~", "~y − 0 = −{1/2}(x + 2)~", "**y = −{1/2}x − 1**"] }
], notes: [
  { key: "The equation of the line with gradient ~m~ through the point ~(x₁, y₁)~ is ~y − y₁ = m(x − x₁)~" },
  { ex: { q: "Find the equation of the line with gradient ~−3~ through ~(2, 5)~", w: ["~y − 5 = −3(x − 2)~", "~y − 5 = −3x + 6~", "**y = −3x + 11**"] } },
  { h: "Through two points" },
  { steps: ["Find the gradient using the two points.", "Use ~y − y₁ = m(x − x₁)~ with either point.", "Rearrange into the form asked for."] },
  { ex: { q: "Find the equation of the line through ~(−1, 4)~ and ~(3, −4)~, in the form ~ax + by + c = 0~", w: ["~m = {−4 − 4/3 − (−1)} = {−8/4} = −2~", "~y − 4 = −2(x + 1)~", "~y − 4 = −2x − 2~", "**2x + y − 2 = 0**"] } },
  { ex: { q: "The line ~y = 2x − 6~ meets the ~x~-axis at ~P~. Find the equation of the line through ~P~ with gradient ~{1/3}~.", w: ["~y = 0~: ~2x = 6~, so ~P(3, 0)~", "~y − 0 = {1/3}(x − 3)~", "**y = {1/3}x − 1**"] } },
  { tip: "Use brackets when a coordinate is negative: through ~(−1, 4)~ gives ~x − (−1) = x + 1~." }
] },

{ id: "5.3", title: "Parallel and perpendicular lines", keys: "parallel perpendicular gradient −1/m", tries: [
  { q: "Find the equation of the line parallel to ~3x + 2y − 4 = 0~ through ~(2, 5)~", kind: "eqn", ans: "y = -3/2x + 8", hint: "Rearrange to find the gradient: ~y = −{3/2}x + 2~.", w: ["~m = −{3/2}~", "~y − 5 = −{3/2}(x − 2)~", "**y = −{3/2}x + 8**"] },
  { q: "Find the equation of the line perpendicular to ~y = 5x − 2~ through ~(10, 3)~", kind: "eqn", ans: "y = -1/5x + 5", hint: "The perpendicular gradient is ~−{1/5}~.", w: ["~y − 3 = −{1/5}(x − 10)~", "~y − 3 = −{1/5}x + 2~", "**y = −{1/5}x + 5**"] },
  { q: "~A(0, 2)~, ~B(3, 4)~ and ~C(1, 7)~ are the corners of a triangle. Which angle is a right angle?", kind: "pick", opts: ["Angle A", "Angle B", "Angle C", "None of them"], ans: 1, hint: "Find the gradients of ~AB~, ~BC~ and ~AC~. Which two multiply to ~−1~?", w: ["~AB~: ~{2/3}~,  ~BC~: ~{3/−2} = −{3/2}~,  ~AC~: ~{5/1} = 5~", "~{2/3} × (−{3/2}) = −1~, so ~AB~ ⟂ ~BC~", "**Angle B**"] }
], notes: [
  { key: ["Parallel lines have the **same gradient**.", "If a line has gradient ~m~, a line perpendicular to it has gradient ~−{1/m}~."] },
  { svg: perp, cap: "The two gradients multiply to make ~−1~." },
  { p: "So two lines are perpendicular when the product of their gradients is ~−1~." },
  { ex: { q: "Find the equation of the line parallel to ~2x − 5y + 3 = 0~ through ~(5, 1)~", w: ["~5y = 2x + 3~, so ~m = {2/5}~", "~y − 1 = {2/5}(x − 5)~", "**y = {2/5}x − 1**"] } },
  { ex: { q: "Find the equation of the line perpendicular to ~y = 4x − 1~ through ~(8, 3)~", w: ["Perpendicular gradient: ~−{1/4}~", "~y − 3 = −{1/4}(x − 8)~", "~y − 3 = −{1/4}x + 2~", "**y = −{1/4}x + 5**"] } },
  { ex: { q: "Show that ~A(1, 1)~, ~B(4, 3)~ and ~C(2, 6)~ make a right angle at ~B~.", w: ["Gradient ~AB = {3 − 1/4 − 1} = {2/3}~", "Gradient ~BC = {6 − 3/2 − 4} = −{3/2}~", "~{2/3} × (−{3/2}) = −1~, so ~AB~ is perpendicular to ~BC~: **a right angle at B**"] } },
  { tip: "To find ~−{1/m}~, flip the fraction and change the sign: ~{2/3}~ becomes ~−{3/2}~." }
] },

{ id: "5.4", title: "Length and area", keys: "distance between two points length area triangle", tries: [
  { q: "Find the distance between ~(−2, 5)~ and ~(4, −3)~", kind: "exact", ans: "10", hint: "~d = √((x₂ − x₁)² + (y₂ − y₁)²)~", w: ["~√(6² + (−8)²) = √100~", "= **10**"] },
  { q: "The distance between ~(1, k)~ and ~(4, 3)~ is 5. Find the possible values of ~k~.", kind: "sols", v: "k", ans: [-1, 7], hint: "~3² + (3 − k)² = 25~", w: ["~(3 − k)² = 16~", "~3 − k = ±4~", "**k = −1** or **k = 7**"] },
  { q: "~y = 2x~ and ~3x + 2y − 21 = 0~ meet at ~A~. The second line meets the ~x~-axis at ~B~. Find the area of triangle ~AOB~.", kind: "num", ans: 21, hint: "Find ~A~ by substituting ~y = 2x~. Find ~B~ by putting ~y = 0~.", w: ["~3x + 4x = 21~, so ~A(3, 6)~", "~3x = 21~, so ~B(7, 0)~", "Area ~= {1/2} × 7 × 6 =~ **21**"] }
], notes: [
  { p: "The distance between two points is the hypotenuse of a right-angled triangle, so use Pythagoras' theorem." },
  { key: "The distance ~d~ between ~(x₁, y₁)~ and ~(x₂, y₂)~ is ~d = √((x₂ − x₁)² + (y₂ − y₁)²)~" },
  { ex: { q: "Find the distance between ~A(1, 2)~ and ~B(5, 7)~", svg: dist, w: ["~d = √(4² + 5²) = √41~", "= **√41** (exact)"] } },
  { ex: { q: "The distance between ~(2, k)~ and ~(6, 1)~ is 5. Find the possible values of ~k~.", w: ["~(6 − 2)² + (1 − k)² = 25~", "~(1 − k)² = 9~", "~1 − k = ±3~", "**k = −2** or **k = 4**"] } },
  { h: "Areas" },
  { p: "Find the corners where lines meet or cross the axes, then use ~{1/2} × base × height~. A sketch shows you which lengths to use." },
  { ex: { q: "~l₁: y = 4x~ and ~l₂: 2x + 3y − 21 = 0~ meet at ~A~. ~l₂~ meets the ~x~-axis at ~B~. Find the area of triangle ~AOB~.", svg: area, w: ["Substitute ~y = 4x~: ~2x + 12x = 21~, so ~x = {3/2}~ and ~A({3/2}, 6)~", "~y = 0~: ~2x = 21~, so ~B({21/2}, 0)~", "Base ~OB = {21/2}~, height = 6", "Area ~= {1/2} × {21/2} × 6 =~ **{63/2}**"] } },
  { tip: "Leave lengths as exact surds unless the question asks for a decimal." }
] }
] });
})();
