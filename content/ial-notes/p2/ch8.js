// IAL Pure 2, Chapter 8: Integration. Mr Arshad's own notes and examples, in the order of the Pure 2 book.
(() => {
const { chapter, sketch, INK, FILL } = window.IALD;
const RED = "rgba(180,83,9,0.18)";

// Area under y = x² + 1 from x = 1 to x = 3.
const under = sketch({ x: [-1, 4], y: [-1, 11.5], W: 300, H: 250, xt: [[1, "1"], [3, "3"]],
  curves: [{ f: x => x * x + 1, a: -1, b: 3.3, lab: [1.6, 9.5, "y = x² + 1", { a: "end" }] }], shade: [{ top: x => x * x + 1, bot: () => 0, a: 1, b: 3 }],
  lines: [[1, 0, 1, 2, { w: 1.4 }], [3, 0, 3, 10, { w: 1.4 }]] },
  "The region under y = x² + 1 between x = 1 and x = 3, shaded. Its area is the integral from 1 to 3.");
// y = x² − 2x from 0 to 3: below the axis from 0 to 2, above from 2 to 3.
const below = sketch({ x: [-1, 3.6], y: [-1.8, 3.6], W: 300, H: 230, xt: [[2, "2"], [3, "3"]],
  curves: [{ f: x => x * x - 2 * x, a: -0.9, b: 3.4, lab: [3.4, 3.2, "y = x² − 2x", { a: "end" }] }],
  shade: [{ top: () => 0, bot: x => x * x - 2 * x, a: 0, b: 2, fill: RED }, { top: x => x * x - 2 * x, bot: () => 0, a: 2, b: 3 }],
  lines: [[3, 0, 3, 3, { w: 1.4 }]], text: [[1, -0.5, "−", { size: 20, c: "#b45309" }], [2.65, 0.6, "+", { size: 16 }]] },
  "The curve y = x² − 2x from x = 0 to x = 3. The region from 0 to 2 is below the x-axis, so its integral is negative. The region from 2 to 3 is above the axis.");
// Region between y = x² and y = x + 6.
const between = sketch({ x: [-3, 4], y: [-1, 10.5], W: 300, H: 260, xt: [[-2, "−2"], [3, "3"]],
  curves: [{ f: x => x * x, a: -3, b: 3.2, lab: [-2.95, 8.2, "y = x²", { a: "start" }] }, { f: x => x + 6, a: -3, b: 4, c: INK, lab: [3.9, 9.3, "y = x + 6", { c: INK, a: "end" }] }],
  shade: [{ top: x => x + 6, bot: x => x * x, a: -2, b: 3 }], pts: [[-2, 4, "(−2, 4)", -8, 4], [3, 9, "(3, 9)", 8, 14]] },
  "The curve y = x² and the line y = x + 6 cross at (−2, 4) and (3, 9). The region between them is shaded.");
// Region under y = x² from 0 to 2 then under the line y = 8 − 2x from 2 to 4.
const mixed = sketch({ x: [-0.6, 4.8], y: [-0.8, 8.8], W: 300, H: 250, xt: [[2, "2"], [4, "4"]],
  curves: [{ f: x => x * x, a: -0.6, b: 2.8, lab: [2.5, 7.8, "y = x²", { a: "end" }] }, { f: x => 8 - 2 * x, a: 0.4, b: 4.4, c: INK, lab: [3.4, 2.4, "y = 8 − 2x", { c: INK, a: "start" }] }],
  shade: [{ top: x => x * x, bot: () => 0, a: 0, b: 2 }, { pts: [[2, 0], [2, 4], [4, 0]], fill: RED }], pts: [[2, 4, "(2, 4)", -10, -8]] },
  "The region bounded by y = x², the line y = 8 − 2x and the x-axis. It splits into the area under the curve from 0 to 2 and a triangle from 2 to 4.");
// Between y = x² and y = 8 − x².
const twoCurves = sketch({ x: [-3, 3], y: [-1.5, 9], W: 290, H: 250, xt: [[-2, "−2"], [2, "2"]],
  curves: [{ f: x => x * x, lab: [2.25, 7.6, "y = x²", { a: "start" }] }, { f: x => 8 - x * x, c: INK, lab: [0.25, 8.5, "y = 8 − x²", { c: INK, a: "start" }] }],
  shade: [{ top: x => 8 - x * x, bot: x => x * x, a: -2, b: 2 }], pts: [[-2, 4, "", 0, 0], [2, 4, "", 0, 0]] },
  "The curves y = x² and y = 8 − x² cross at x = −2 and x = 2. The shaded region between them has area 64/3.");
// Trapezium rule: y = 2ˣ from 0 to 1 with 4 strips.
const trap = sketch({ x: [-0.15, 1.2], y: [-0.2, 2.3], W: 320, H: 250, xt: [[0.25, "0.25"], [0.5, "0.5"], [0.75, "0.75"], [1, "1"]], yt: [[1, "1"], [2, "2"]],
  curves: [{ f: x => 2 ** x, a: -0.15, b: 1.15, lab: [0.12, 2.1, "y = 2ˣ", { a: "start" }] }],
  shade: [{ pts: [[0, 0], [0, 1], [0.25, 2 ** 0.25], [0.5, 2 ** 0.5], [0.75, 2 ** 0.75], [1, 2], [1, 0]] }],
  lines: [0, 0.25, 0.5, 0.75, 1].map(x => [x, 0, x, 2 ** x, { w: 1.3 }]).concat([[0, 1, 0.25, 2 ** 0.25, { w: 1.3 }], [0.25, 2 ** 0.25, 0.5, 2 ** 0.5, { w: 1.3 }], [0.5, 2 ** 0.5, 0.75, 2 ** 0.75, { w: 1.3 }], [0.75, 2 ** 0.75, 1, 2, { w: 1.3 }]]) },
  "The area under y = 2ˣ from 0 to 1 split into four trapeziums of width 0.25. The tops of the trapeziums are straight, so they sit slightly above the curve.");

chapter("p2", { n: 8, title: "Integration", secs: [
{ id: "8.1", title: "Definite integrals", keys: "definite integral limits evaluate square brackets", tries: [
  { q: "Evaluate ~∫_{0}^{2} (4x³ − 3x²) dx~", kind: "num", ans: 8, hint: "~[x⁴ − x³]~ from 0 to 2.", w: ["~(16 − 8) − (0)~", "= **8**"] },
  { q: "Evaluate ~∫_{1}^{9} {1/√x} dx~", kind: "num", ans: 4, hint: "~{1/√x} = x^{−1/2}~, which integrates to ~2x^{1/2}~.", w: ["~[2√x]_{1}^{9} = 2(3) − 2(1)~", "= **4**"] },
  { q: "~∫_{2}^{k} 3x² dx = 56~. Find ~k~.", kind: "num", ans: 4, hint: "~[x³]_{2}^{k} = k³ − 8~", w: ["~k³ − 8 = 56~", "~k³ = 64~", "**k = 4**"] }
], notes: [
  { key: "~∫_{a}^{b} f′(x) dx~ ~= [f(x)]_{a}^{b}~ ~= f(b) − f(a)~" },
  { p: "This is a **definite integral**: ~a~ and ~b~ are the **limits**. The answer is a number, and there is no ~+ c~ (it would cancel)." },
  { steps: ["Integrate, and write the answer in square brackets with the limits.", "Put in the top limit, then the bottom limit.", "Subtract: top minus bottom."] },
  { ex: { q: "Evaluate ~∫_{1}^{3} (3x² − 2x) dx~", w: ["~[x³ − x²]_{1}^{3}~", "~= (27 − 9) − (1 − 1)~", "= **18**"] } },
  { ex: { q: "Evaluate ~∫_{1}^{4} (√x + {2/x²}) dx~", w: ["~∫_{1}^{4} (x^{1/2} + 2x⁻²) dx~ ~= [{2/3}x^{3/2} − 2x⁻¹]_{1}^{4}~", "~= ({16/3} − {1/2}) − ({2/3} − 2)~", "~= {29/6} + {4/3}~", "= **{37/6}**"] } },
  { ex: { q: "~∫_{1}^{k} (2x + 1) dx = 18~, where ~k > 1~. Find ~k~.", w: ["~[x² + x]_{1}^{k} = k² + k − 2~", "~k² + k − 2 = 18~, so ~k² + k − 20 = 0~", "~(k + 5)(k − 4) = 0~", "**k = 4** (as ~k > 1~)"] } },
  { tip: "Use brackets for each limit, and take care with the minus sign: ~F(b) − F(a)~ subtracts **every** term of ~F(a)~." }
] },

{ id: "8.2", title: "Areas under curves", keys: "area under curve definite integral region x-axis", tries: [
  { q: "Find the area of the region between ~y = 3x² + 2~, the ~x~-axis and the lines ~x = 0~ and ~x = 2~.", kind: "num", ans: 12, hint: "~∫_{0}^{2} (3x² + 2) dx~", w: ["~[x³ + 2x]_{0}^{2} = 8 + 4~", "= **12**"] },
  { q: "Find the area of the region enclosed by ~y = 9 − x²~ and the ~x~-axis.", kind: "num", ans: 36, hint: "The curve crosses the ~x~-axis at ~x = −3~ and ~x = 3~.", w: ["~∫_{−3}^{3} (9 − x²) dx = [9x − {x³/3}]_{−3}^{3}~", "~= (27 − 9) − (−27 + 9)~", "= **36**"] }
], notes: [
  { svg: under },
  { key: "The area between a positive curve ~y = f(x)~, the ~x~-axis and the lines ~x = a~ and ~x = b~ is ~∫_{a}^{b} y dx~" },
  { ex: { q: "Find the area of the region between ~y = x² + 1~, the ~x~-axis, ~x = 1~ and ~x = 3~.", w: ["~∫_{1}^{3} (x² + 1) dx = [{x³/3} + x]_{1}^{3}~", "~= (9 + 3) − ({1/3} + 1)~", "= **{32/3}**"] } },
  { ex: { q: "Find the area of the region enclosed by ~y = x(4 − x)~ and the ~x~-axis.", w: ["The curve meets the ~x~-axis at ~x = 0~ and ~x = 4~.", "~∫_{0}^{4} (4x − x²) dx = [2x² − {x³/3}]_{0}^{4}~", "~= 32 − {64/3}~", "= **{32/3}**"] } },
  { tip: "If the limits are not given, find where the curve crosses the ~x~-axis first. Sketch it to see the region." }
] },

{ id: "8.3", title: "Areas under the x-axis", keys: "area below x-axis negative integral split region", tries: [
  { q: "Find the area of the region enclosed by ~y = x² − 6x + 8~ and the ~x~-axis.", kind: "exact", ans: "4/3", hint: "The curve crosses at ~x = 2~ and ~x = 4~, and is below the axis between them.", w: ["~∫_{2}^{4} (x² − 6x + 8) dx~ ~= [{x³/3} − 3x² + 8x]_{2}^{4}~", "~= {16/3} − {20/3} = −{4/3}~", "Area **{4/3}**"] },
  { q: "Find the total area between ~y = x³ − 4x~, the ~x~-axis and the lines ~x = 0~ and ~x = 3~.", kind: "exact", ans: "41/4", hint: "The curve is below the axis from 0 to 2 and above it from 2 to 3. Do two integrals.", w: ["~∫_{0}^{2} = [{x⁴/4} − 2x²]_{0}^{2} = 4 − 8 = −4~", "~∫_{2}^{3} = ({81/4} − 18) − (−4) = {25/4}~", "Area ~= 4 + {25/4} =~ **{41/4}**"] }
], notes: [
  { key: "When the curve is **below** the ~x~-axis, the integral is **negative**. The area is the positive value." },
  { ex: { q: "Find the area of the region enclosed by ~y = x² − 4x~ and the ~x~-axis.", w: ["The curve crosses at ~x = 0~ and ~x = 4~, and is below the axis between them.", "~∫_{0}^{4} (x² − 4x) dx~ ~= [{x³/3} − 2x²]_{0}^{4}~ ~= {64/3} − 32~ ~= −{32/3}~", "Area **{32/3}**"] } },
  { svg: below },
  { p: "If the region is partly above and partly below the axis, the positive and negative parts cancel. **Split** the integral where the curve crosses the axis." },
  { ex: { q: "Find the total area between ~y = x² − 2x~, the ~x~-axis, ~x = 0~ and ~x = 3~.", w: ["~∫_{0}^{2} (x² − 2x) dx~ ~= [{x³/3} − x²]_{0}^{2}~ ~= −{4/3}~", "~∫_{2}^{3} (x² − 2x) dx = 0 − (−{4/3}) = {4/3}~", "Total area ~= {4/3} + {4/3} =~ **{8/3}**", "(~∫_{0}^{3}~ in one go gives 0, which is not the area.)"] } },
  { tip: "Always sketch the curve and find where it crosses the ~x~-axis before you integrate." }
] },

{ id: "8.4", title: "Areas between curves and lines", keys: "area between curve and line region intersection", tries: [
  { q: "Find the area of the region between ~y = x² + 1~ and ~y = 2x + 4~.", kind: "exact", ans: "32/3", hint: "They meet when ~x² − 2x − 3 = 0~, at ~x = −1~ and ~x = 3~. The line is on top.", w: ["~∫_{−1}^{3} (2x + 3 − x²) dx~ ~= [x² + 3x − {x³/3}]_{−1}^{3}~", "~= 9 − (−{5/3})~", "= **{32/3}**"] },
  { q: "Find the area of the region bounded by ~y = x²~, the line ~y = 2 − x~ and the ~x~-axis.", kind: "exact", ans: "5/6", hint: "They meet at ~(1, 1)~. Area under the curve from 0 to 1, plus a triangle from 1 to 2.", w: ["~∫_{0}^{1} x² dx = {1/3}~", "Triangle: ~{1/2} × 1 × 1 = {1/2}~", "Total **{5/6}**"] }
], notes: [
  { key: "Area between two graphs ~= ∫_{a}^{b} (top − bottom) dx~, where ~a~ and ~b~ are where they cross." },
  { svg: between },
  { ex: { q: "Find the area of the region between ~y = x²~ and ~y = x + 6~.", w: ["~x² = x + 6~, ~(x − 3)(x + 2) = 0~: ~x = −2~ and ~x = 3~", "~∫_{−2}^{3} (x + 6 − x²) dx~ ~= [{x²/2} + 6x − {x³/3}]_{−2}^{3}~", "~= {27/2} − (−{22/3})~", "= **{125/6}**"] } },
  { svg: mixed },
  { ex: { q: "Find the area of the region bounded by ~y = x²~, the line ~y = 8 − 2x~ and the ~x~-axis.", w: ["~x² = 8 − 2x~ gives ~x = 2~ (for ~x > 0~). The line meets the ~x~-axis at ~x = 4~.", "Under the curve: ~∫_{0}^{2} x² dx = {8/3}~", "Triangle: ~{1/2} × 2 × 4 = 4~", "Total **{20/3}**"] } },
  { tip: "Use the area of a triangle or trapezium for the straight-line part. It is quicker than integrating." }
] },

{ id: "8.5", title: "Areas between two curves", keys: "area between two curves top minus bottom", tries: [
  { q: "Find the area of the region between ~y = x²~ and ~y = 4x − x²~.", kind: "exact", ans: "8/3", hint: "They cross when ~2x² − 4x = 0~: ~x = 0~ and ~x = 2~. ~4x − x²~ is on top.", w: ["~∫_{0}^{2} (4x − 2x²) dx = [2x² − {2x³/3}]_{0}^{2}~", "~= 8 − {16/3}~", "= **{8/3}**"] },
  { q: "Find the area of the region between ~y = x² − 4~ and ~y = 4 − x²~.", kind: "exact", ans: "64/3", hint: "They cross at ~x = ±2~. Top minus bottom is ~8 − 2x²~.", w: ["~∫_{−2}^{2} (8 − 2x²) dx = [8x − {2x³/3}]_{−2}^{2}~", "~= ({32/3}) − (−{32/3})~", "= **{64/3}**"] }
], notes: [
  { p: "The same rule works for two curves: integrate ~(top − bottom)~ between the points where they cross. It doesn't matter if part of the region is below the ~x~-axis." },
  { svg: twoCurves },
  { ex: { q: "Find the area of the region between ~y = x²~ and ~y = 8 − x²~.", w: ["~x² = 8 − x²~, so ~x = ±2~", "~∫_{−2}^{2} (8 − 2x²) dx = [8x − {2x³/3}]_{−2}^{2}~", "~= ({32/3}) − (−{32/3})~", "= **{64/3}**"] } },
  { ex: { q: "Find the area of the region between ~y = x~ and ~y = x³~ for ~0 ≤ x ≤ 1~.", w: ["For ~0 < x < 1~, ~x > x³~, so ~y = x~ is on top.", "~∫_{0}^{1} (x − x³) dx = [{x²/2} − {x⁴/4}]_{0}^{1}~", "= **{1/4}**"] } },
  { tip: "If you get a negative answer, you probably did bottom − top. Check which curve is higher by trying a value of ~x~ between the limits." }
] },

{ id: "8.6", title: "The trapezium rule", keys: "trapezium rule estimate area strips ordinates overestimate underestimate", tries: [
  { q: "Use the trapezium rule with 4 strips to estimate ~∫_{0}^{2} 3ˣ dx~, to 3 decimal places.", kind: "num", ans: 7.464, tol: 0.0006, hint: "~h = 0.5~. The ~y~-values are ~1, √3, 3, 3√3, 9~.", w: ["~{0.5/2}[1 + 9 + 2(1.732… + 3 + 5.196…)]~", "~= 0.25 × 29.856…~", "= **7.464**"] },
  { q: "Use the trapezium rule with 3 strips to estimate ~∫_{1}^{4} √x dx~.", parts: [{ label: "Estimate, to 3 significant figures", kind: "num", ans: 4.65, tol: 0.005 }, { label: "Is it an overestimate or an underestimate?", kind: "pick", opts: ["Overestimate", "Underestimate"], ans: 1 }],
    hint: "~h = 1~. ~y~-values: ~1, √2, √3, 2~. ~y = √x~ bends downwards (it is concave).", w: ["~{1/2}[1 + 2 + 2(1.414… + 1.732…)]~ ~= 4.646…~", "≈ **4.65**", "The trapeziums sit below a curve that bends down: **underestimate** (the true value is ~{14/3} = 4.67~)"] }
], notes: [
  { p: "Some curves can't be integrated easily. The **trapezium rule** estimates the area by splitting it into strips and treating each strip as a trapezium." },
  { svg: trap },
  { key: "~∫_{a}^{b} y dx ≈ {1/2}h[y₀ + 2(y₁ + y₂ + … + yₙ₋₁) + yₙ]~, where ~h = {b − a/n}~ and ~n~ is the number of strips" },
  { ex: { q: "Use the trapezium rule with 4 strips to estimate ~∫_{0}^{2} √(1 + x²) dx~, to 3 decimal places.", table: { head: ["~x~", "0", "0.5", "1", "1.5", "2"], rows: [["~y~", "1", "1.1180", "1.4142", "1.8028", "2.2361"]] }, w: ["~h = 0.5~", "~{0.5/2}[1 + 2.2361 + 2(1.1180 + 1.4142 + 1.8028)]~", "~= 0.25 × 11.9061~", "**≈ 2.977**"] } },
  { ex: { q: "Use 4 strips to estimate ~∫_{0}^{1} 2ˣ dx~. Is your answer an overestimate or an underestimate?", w: ["~h = 0.25~. ~y~: ~1, 1.1892, 1.4142, 1.6818, 2~", "~0.125[1 + 2 + 2(1.1892 + 1.4142 + 1.6818)]~ ~= 1.446~", "~y = 2ˣ~ bends upwards, so each trapezium is slightly above the curve: an **overestimate**."] } },
  { key: ["If the curve bends **upwards** (convex), the trapezium rule gives an **overestimate**.", "If it bends **downwards** (concave), it gives an **underestimate**.", "More strips give a better estimate."] },
  { tip: "~n~ strips need ~n + 1~ values of ~y~. Only the first and last values are not doubled." }
] }
] });
})();
