// IAL Pure 2, Chapter 2: Coordinate geometry in the (x, y) plane. Mr Arshad's own notes and examples, in book order.
(() => {
const { chapter, sketch, INK } = window.IALD;
// Same scale on both axes, so circles look like circles: 26 px per unit.
const U = 26, sq = (o, alt) => sketch({ ...o, W: Math.round((o.x[1] - o.x[0]) * U + 44), H: Math.round((o.y[1] - o.y[0]) * U + 44) }, alt);
const circle = (a, b, r, st = {}) => ({ x: t => a + r * Math.cos(t), y: t => b + r * Math.sin(t), t0: 0, t1: 2 * Math.PI, ...st });

// Perpendicular bisector of A(2, 1), B(6, 9): y = −½x + 7 through M(4, 5).
const bisector = sq({ x: [-1, 9], y: [-1, 10], origin: true,
  lines: [[2, 1, 6, 9, { w: 2 }], [-0.5, 7.25, 9, 2.5, { c: "#1d4ed8", w: 2.4 }]],
  pts: [[2, 1, "A(2, 1)", 8, 4], [6, 9, "B(6, 9)", 8, 4], [4, 5, "M(4, 5)", -8, -8]], text: [[8.6, 3.4, "y = −½x + 7", { a: "end", c: "#1d4ed8" }]] },
  "The line segment from A(2, 1) to B(6, 9), and its perpendicular bisector y = −½x + 7, which crosses it at right angles at its midpoint M(4, 5).");
// Circle centre (a, b) radius r.
const general = sq({ x: [-1, 8], y: [-1, 7], xt: [[3, "a"]], yt: [[3, "b"]], axes: true,
  para: [circle(3, 3, 2.6)], lines: [[3, 3, 3 + 2.6 * Math.cos(0.7), 3 + 2.6 * Math.sin(0.7), { w: 1.6 }], [3, 0, 3, 3, { dash: "4 4", w: 1.2 }], [0, 3, 3, 3, { dash: "4 4", w: 1.2 }]],
  pts: [[3, 3, "(a, b)", -8, 16], [3 + 2.6 * Math.cos(0.7), 3 + 2.6 * Math.sin(0.7), "(x, y)", 8, -6]], text: [[4.3, 3.55, "r"]] },
  "A circle with centre (a, b) and radius r. Any point (x, y) on it is a distance r from the centre.");
// x² + y² = 25 and y = x + 1 meet at (3, 4) and (−4, −3).
const meet = sq({ x: [-6, 6], y: [-6, 6], xt: [[5, "5"], [-5, "−5"]], yt: [[5, "5"]],
  para: [circle(0, 0, 5)], curves: [{ f: x => x + 1, a: -6, b: 5, c: INK, lab: [3.6, 5.4, "y = x + 1", { c: INK }] }],
  pts: [[3, 4, "(3, 4)", 10, 6], [-4, -3, "(−4, −3)", -10, 14]] },
  "The circle x² + y² = 25 and the line y = x + 1 cross at two points, (3, 4) and (−4, −3).");
// Three cases: two points, tangent, no points.
const cases = sq({ x: [-4, 8.5], y: [-3, 4], axes: false,
  para: [circle(0, 0, 2.5)], lines: [[-3.6, -0.8, 3.6, -0.8, { w: 1.8 }], [-3.6, 2.5, 3.6, 2.5, { w: 1.8 }], [-3.6, 3.5, 3.6, 3.5, { w: 1.8, c: "#b45309" }]],
  pts: [[-Math.sqrt(6.25 - 0.64), -0.8, "", 0, 0], [Math.sqrt(6.25 - 0.64), -0.8, "", 0, 0], [0, 2.5, "", 0, 0]],
  text: [[3.9, -0.8, "2 points", { a: "start" }], [3.9, 2.5, "1 point (tangent)", { a: "start" }], [3.9, 3.5, "no points", { a: "start", c: "#b45309" }]] },
  "A line can cross a circle at two points, touch it at one point (a tangent), or miss it completely.");
// Tangent and radius; chord bisected by perpendicular from centre.
const props = sq({ x: [-3.2, 9], y: [-3.2, 4], axes: false,
  para: [circle(0, 0, 3)], lines: [[0, 0, 1.8, 2.4, { w: 1.6 }], [-0.2, 3.9, 5, 0, { w: 2 }], [-2.6, -1.5, 2.6, -1.5, { w: 2 }], [0, 0, 0, -1.5, { w: 1.6, dash: "4 4" }]],
  pts: [[0, 0, "C", -8, -4], [1.8, 2.4, "", 0, 0], [0, -1.5, "M", 6, 14]], text: [[4.2, 1.2, "tangent ⟂ radius", { a: "start" }], [3.3, -1.6, "CM ⟂ chord, AM = MB", { a: "start" }], [-2.9, -1.2, "A"], [2.95, -1.2, "B"]] },
  "Left: the tangent at a point is perpendicular to the radius there. Bottom: the perpendicular from the centre C to a chord AB meets it at its midpoint M.");
// Right angle in a semicircle: A(−4, 2), B(6, 2), C(5, 5) on a circle centre (1, 2).
const semi = sq({ x: [-5, 8], y: [-4, 8], para: [circle(1, 2, 5)],
  lines: [[-4, 2, 6, 2, { w: 2 }], [-4, 2, 5, 5, { w: 2 }], [6, 2, 5, 5, { w: 2 }]],
  pts: [[-4, 2, "A", -10, -6], [6, 2, "B", 8, -6], [5, 5, "C", 6, -10], [1, 2, "", 0, 0]] },
  "Triangle ABC with AB a diameter of the circle. The angle at C is a right angle.");

chapter("p2", { n: 2, title: "Coordinate geometry in the (x, y) plane", secs: [
{ id: "2.1", title: "Midpoints and perpendicular bisectors", keys: "midpoint perpendicular bisector line segment", tries: [
  { q: "Find the midpoint of ~(−4, 9)~ and ~(2, −3)~.", kind: "pts", ans: [[-1, 3]], hint: "Average the ~x~'s, then average the ~y~'s.", w: ["~({−4 + 2/2}, {9 + (−3)/2})~", "= **(−1, 3)**"] },
  { q: "~M(1, 4)~ is the midpoint of ~PQ~. ~P~ is ~(−3, 7)~. Find ~Q~.", kind: "pts", ans: [[5, 1]], hint: "From ~P~ to ~M~, ~x~ goes up 4 and ~y~ goes down 3. Do the same again.", w: ["~x~: ~−3 → 1 → 5~", "~y~: ~7 → 4 → 1~", "**Q(5, 1)**"] },
  { q: "Find the perpendicular bisector of ~(−1, 4)~ and ~(5, 2)~, in the form ~y = mx + c~.", kind: "eqn", form: "ymx", ans: "y = 3x - 3", hint: "Midpoint ~(2, 3)~. The gradient of the segment is ~{−2/6} = −{1/3}~.", w: ["Midpoint ~(2, 3)~", "Gradient of segment ~−{1/3}~, so perpendicular gradient ~3~", "~y − 3 = 3(x − 2)~", "**y = 3x − 3**"] }
], notes: [
  { key: "The **midpoint** of ~(x₁, y₁)~ and ~(x₂, y₂)~ is ~({x₁ + x₂/2}, {y₁ + y₂/2})~" },
  { ex: { q: "Find the midpoint of ~(−3, 5)~ and ~(7, −1)~.", w: ["~({−3 + 7/2}, {5 + (−1)/2})~", "= **(2, 2)**"] } },
  { ex: { q: "~M(3, −1)~ is the midpoint of ~PQ~, where ~P~ is ~(7, 2)~. Find ~Q~.", w: ["~{7 + x/2} = 3~, so ~x = −1~", "~{2 + y/2} = −1~, so ~y = −4~", "**Q(−1, −4)**"] } },
  { h: "Perpendicular bisectors" },
  { key: "The **perpendicular bisector** of ~AB~ is the line at right angles to ~AB~ through its midpoint. Every point on it is the same distance from ~A~ and ~B~." },
  { svg: bisector },
  { steps: ["Find the midpoint of ~AB~.", "Find the gradient of ~AB~, then the perpendicular gradient ~−{1/m}~.", "Use ~y − y₁ = m(x − x₁)~ with the midpoint."] },
  { ex: { q: "Find the perpendicular bisector of ~A(2, 1)~ and ~B(6, 9)~.", w: ["Midpoint ~(4, 5)~", "Gradient ~AB = {8/4} = 2~, so perpendicular gradient ~−{1/2}~", "~y − 5 = −{1/2}(x − 4)~", "**y = −{1/2}x + 7**"] } },
  { tip: "The perpendicular gradient is the negative reciprocal: flip the fraction and change the sign. ~{2/3}~ becomes ~−{3/2}~." }
] },

{ id: "2.2", title: "Equation of a circle", keys: "equation of a circle centre radius complete the square diameter", tries: [
  { q: "Write the equation of the circle with centre ~(−2, 5)~ and radius 3.", kind: "eqn", ans: "(x+2)^2 + (y-5)^2 = 9", show: "(x + 2)² + (y − 5)² = 9", hint: "~(x − a)² + (y − b)² = r²~ with ~a = −2~, ~b = 5~.", w: ["~(x − (−2))² + (y − 5)² = 3²~", "**(x + 2)² + (y − 5)² = 9**"] },
  { q: "The circle ~x² + y² − 10x + 6y + 9 = 0~.", parts: [{ label: "Centre", kind: "pts", ans: [[5, -3]] }, { label: "Radius", kind: "exact", ans: "5" }],
    hint: "~x² − 10x = (x − 5)² − 25~ and ~y² + 6y = (y + 3)² − 9~.", w: ["~(x − 5)² − 25 + (y + 3)² − 9 + 9~ ~= 0~", "~(x − 5)² + (y + 3)² = 25~", "Centre **(5, −3)**, radius **5**"] },
  { q: "~AB~ is a diameter of a circle, with ~A(−2, 1)~ and ~B(6, 7)~. Find the equation of the circle.", kind: "eqn", ans: "(x-2)^2 + (y-4)^2 = 25", show: "(x − 2)² + (y − 4)² = 25", hint: "The centre is the midpoint of ~AB~. The radius is half of ~AB~.", w: ["Centre ~(2, 4)~", "~AB = √(8² + 6²) = 10~, so ~r = 5~", "**(x − 2)² + (y − 4)² = 25**"] }
], notes: [
  { svg: general },
  { key: "A circle with centre ~(a, b)~ and radius ~r~ has equation ~(x − a)² + (y − b)² = r²~" },
  { p: "This comes from Pythagoras: the distance from ~(a, b)~ to any point ~(x, y)~ on the circle is ~r~." },
  { ex: { q: "Write the equation of the circle with centre ~(3, −2)~ and radius 5.", w: ["~(x − 3)² + (y − (−2))² = 5²~", "**(x − 3)² + (y + 2)² = 25**"] } },
  { h: "Finding the centre and radius" },
  { p: "If the equation is multiplied out, complete the square for ~x~ and for ~y~." },
  { ex: { q: "Find the centre and radius of ~x² + y² + 8x − 2y − 8 = 0~.", w: ["~(x + 4)² − 16 + (y − 1)² − 1 − 8~ ~= 0~", "~(x + 4)² + (y − 1)² = 25~", "Centre **(−4, 1)**, radius **5**"] } },
  { p: "In general, ~x² + y² + 2fx + 2gy + c = 0~ has centre ~(−f, −g)~ and radius ~√(f² + g² − c)~." },
  { ex: { q: "~A(−1, 2)~ and ~B(7, 8)~ are the ends of a diameter. Find the equation of the circle.", w: ["Centre = midpoint ~= (3, 5)~", "~AB = √(8² + 6²) = 10~, so ~r = 5~", "**(x − 3)² + (y − 5)² = 25**"] } },
  { tip: "The equation has ~r²~, not ~r~. A radius of 3 gives ~= 9~. And ~(x + 2)²~ means the centre's ~x~-coordinate is ~−2~." }
] },

{ id: "2.3", title: "Intersections of straight lines and circles", keys: "line meets circle intersection tangent discriminant substitute", tries: [
  { q: "Find where the line ~y = x + 1~ meets the circle ~(x − 2)² + (y − 1)² = 10~.", kind: "pts", ans: [[3, 4], [-1, 0]], hint: "Put ~y = x + 1~ in: ~(x − 2)² + x² = 10~.", w: ["~x² − 4x + 4 + x² = 10~", "~2x² − 4x − 6 = 0~, so ~x² − 2x − 3 = 0~", "~(x − 3)(x + 1) = 0~", "**(3, 4)** and **(−1, 0)**"] },
  { q: "The line ~y = x + k~ is a tangent to the circle ~x² + y² = 18~. Find the possible values of ~k~.", kind: "sols", v: "k", ans: [6, -6], hint: "Substitute to get ~2x² + 2kx + k² − 18 = 0~. A tangent means ~b² − 4ac = 0~.", w: ["~b² − 4ac = 4k² − 8(k² − 18) = 0~", "~−4k² + 144 = 0~", "~k² = 36~", "**k = 6** or **k = −6**"] }
], notes: [
  { p: "To find where a line meets a circle, **substitute** the line into the circle and solve the quadratic." },
  { ex: { q: "Find where ~y = x + 1~ meets ~x² + y² = 25~.", svg: meet, w: ["~x² + (x + 1)² = 25~", "~2x² + 2x − 24 = 0~, so ~x² + x − 12 = 0~", "~(x + 4)(x − 3) = 0~, so ~x = 3~ or ~x = −4~", "**(3, 4)** and **(−4, −3)**"] } },
  { h: "How many points?" },
  { svg: cases },
  { key: ["~b² − 4ac > 0~: the line crosses the circle at **two** points", "~b² − 4ac = 0~: the line is a **tangent** (one point)", "~b² − 4ac < 0~: the line **does not meet** the circle"] },
  { ex: { q: "The line ~y = x + k~ is a tangent to ~x² + y² = 8~. Find the possible values of ~k~.", w: ["~x² + (x + k)² = 8~", "~2x² + 2kx + k² − 8 = 0~", "Tangent: ~b² − 4ac = 0~", "~4k² − 8(k² − 8) = 0~, so ~64 − 4k² = 0~", "**k = 4** or **k = −4**"] } },
  { tip: "Always substitute the line into the circle, not the other way round. Rearrange the line to ~y = …~ first." }
] },

{ id: "2.4", title: "Use tangent and chord properties", keys: "tangent perpendicular radius chord perpendicular bisector circle", tries: [
  { q: "~(−1, 3)~ is on the circle ~(x − 2)² + (y + 1)² = 25~. Find the tangent there, in the form ~ax + by + c = 0~.", kind: "eqn", form: "abc", ans: "3x - 4y + 15 = 0", hint: "Centre ~(2, −1)~. Gradient of the radius ~= {3 − (−1)/−1 − 2} = −{4/3}~.", w: ["Radius gradient ~−{4/3}~, so tangent gradient ~{3/4}~", "~y − 3 = {3/4}(x + 1)~", "~4y − 12 = 3x + 3~", "**3x − 4y + 15 = 0**"] },
  { q: "The line ~y = 5~ cuts the circle ~(x + 1)² + (y − 2)² = 13~ at ~A~ and ~B~. Find the length ~AB~.", kind: "num", ans: 4, hint: "Put ~y = 5~ in: ~(x + 1)² + 9 = 13~.", w: ["~(x + 1)² = 4~, so ~x = 1~ or ~x = −3~", "~AB = 1 − (−3) =~ **4**"] },
  { q: "~P(7, 7)~ is outside the circle with centre ~(1, −1)~ and radius 6. A tangent from ~P~ touches the circle at ~T~. Find ~PT~.", kind: "num", ans: 8, hint: "Triangle ~CTP~ has a right angle at ~T~. Find ~CP~ first.", w: ["~CP = √(6² + 8²) = 10~", "~PT² = 10² − 6² = 64~", "**PT = 8**"] }
], notes: [
  { svg: props },
  { key: ["A **tangent** to a circle is perpendicular to the radius at the point where it touches.", "The perpendicular from the centre to a **chord** bisects the chord.", "So the perpendicular bisector of any chord passes through the centre."] },
  { ex: { q: "Find the tangent to ~(x − 2)² + (y + 1)² = 25~ at the point ~(5, 3)~.", w: ["Centre ~(2, −1)~. Radius gradient ~{3 − (−1)/5 − 2} = {4/3}~", "Tangent gradient ~−{3/4}~", "~y − 3 = −{3/4}(x − 5)~", "**3x + 4y − 27 = 0**"] } },
  { ex: { q: "The line ~y = 4~ cuts the circle ~(x − 3)² + (y − 1)² = 25~ at ~A~ and ~B~. Find ~AB~.", w: ["The centre ~(3, 1)~ is 3 below the chord.", "Half the chord: ~√(5² − 3²) = 4~", "**AB = 8**"] } },
  { ex: { q: "~P(10, 5)~ is outside the circle with centre ~C(2, −1)~ and radius 6. Find the length of the tangent from ~P~ to the circle.", w: ["~CP = √(8² + 6²) = 10~", "The radius meets the tangent at 90°, so ~PT² = CP² − r²~", "~PT² = 100 − 36 = 64~", "**PT = 8**"] } },
  { tip: "Draw a sketch. Right angles between radius and tangent, or between centre-line and chord, usually lead to Pythagoras or gradients that multiply to ~−1~." }
] },

{ id: "2.5", title: "Circles and triangles", keys: "circumcircle circumcentre right angle semicircle triangle", tries: [
  { q: "~A(−1, 3)~, ~B(5, −5)~ and ~C~ make a triangle with a right angle at ~C~. Find the equation of the circle through ~A~, ~B~ and ~C~.", kind: "eqn", ans: "(x-2)^2 + (y+1)^2 = 25", show: "(x − 2)² + (y + 1)² = 25", hint: "A right angle at ~C~ means ~AB~ is a diameter.", w: ["Centre = midpoint of ~AB = (2, −1)~", "~AB = √(6² + 8²) = 10~, so ~r = 5~", "**(x − 2)² + (y + 1)² = 25**"] },
  { q: "Find the centre of the circle through ~P(0, 3)~, ~Q(6, 3)~ and ~R(7, −4)~.", kind: "pts", ans: [[3, -1]], hint: "The perpendicular bisector of ~PQ~ is ~x = 3~. So the centre is ~(3, k)~ with ~CP = CR~.", w: ["~(3 − 0)² + (k − 3)²~ ~= (3 − 7)² + (k + 4)²~", "~9 + k² − 6k + 9~ ~= 16 + k² + 8k + 16~", "~−14k = 14~, so ~k = −1~", "Centre **(3, −1)**"] }
], notes: [
  { key: ["The **circumcircle** of a triangle goes through all three corners. Its centre is the **circumcentre**.", "The circumcentre is where the perpendicular bisectors of the sides meet.", "If a triangle has a right angle, the hypotenuse is a **diameter** of its circumcircle (the angle in a semicircle is 90°)."] },
  { svg: semi },
  { ex: { q: "~A(−4, 2)~, ~B(6, 2)~, ~C(5, 5)~. Show that angle ~ACB~ is 90°, and find the circle through ~A~, ~B~ and ~C~.", w: ["Gradient ~AC = {3/9} = {1/3}~, gradient ~BC = {3/−1} = −3~", "~{1/3} × (−3) = −1~, so ~AC ⟂ BC~", "So ~AB~ is a diameter: centre ~(1, 2)~, radius 5", "**(x − 1)² + (y − 2)² = 25**"] } },
  { ex: { q: "Find the circumcentre of ~P(1, 7)~, ~Q(6, 2)~ and ~R(−2, −2)~.", w: ["~PQ~: midpoint ~(3.5, 4.5)~, gradient ~−1~, bisector ~y = x + 1~", "~QR~: midpoint ~(2, 0)~, gradient ~{1/2}~, bisector ~y = −2x + 4~", "~x + 1 = −2x + 4~, so ~x = 1~, ~y = 2~", "Circumcentre **(1, 2)**, radius ~√(0² + 5²) = 5~"] } },
  { tip: "You only need the perpendicular bisectors of **two** sides. The third one goes through the same point." }
] }
] });
})();
