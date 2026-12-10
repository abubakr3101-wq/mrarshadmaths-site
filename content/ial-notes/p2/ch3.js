// IAL Pure 2, Chapter 3: Exponentials and logarithms. Mr Arshad's own notes and examples, in the order of the Pure 2 book.
(() => {
const { chapter, sketch, INK } = window.IALD;

// y = 2ˣ, y = 3ˣ and y = (½)ˣ, all through (0, 1).
const expo = sketch({ x: [-3.2, 3.2], y: [-0.8, 9], W: 330, H: 270, yt: [[1, "1"]],
  curves: [{ f: x => 2 ** x, lab: [2.75, 4.2, "y = 2ˣ", { a: "start" }] }, { f: x => 3 ** x, b: 2.05, c: INK, lab: [1.45, 7.6, "y = 3ˣ", { c: INK, a: "end" }] }, { f: x => 0.5 ** x, c: "#b45309", lab: [-2.0, 7.4, "y = (½)ˣ", { c: "#b45309", a: "end" }] }],
  pts: [[0, 1, "", 0, 0]] },
  "The graphs of y = 2ˣ and y = 3ˣ, which increase, and y = (½)ˣ, which decreases. All three cross the y-axis at (0, 1) and get closer and closer to the x-axis without touching it.");
// y = 2ˣ and y = log₂ x are reflections in y = x.
const inverse = sketch({ x: [-3, 6], y: [-3, 6], W: 280, H: 280, xt: [[1, "1"]], yt: [[1, "1"]],
  curves: [{ f: x => 2 ** x, b: 2.55, lab: [-2.8, 0.7, "y = 2ˣ", { a: "start" }] }, { f: x => Math.log2(x), a: 0.07, b: 6, c: INK, lab: [3.6, 2.5, "y = log₂ x", { c: INK, a: "start" }] }, { f: x => x, a: -3, b: 6, c: "#94a3b8", dash: "5 5" }],
  pts: [[0, 1, "", 0, 0], [1, 0, "", 0, 0]], text: [[5.4, 6.0, "y = x", { c: "#64748b", a: "end" }]] },
  "The graphs of y = 2ˣ and y = log₂ x are reflections of each other in the line y = x.");

chapter("p2", { n: 3, title: "Exponentials and logarithms", secs: [
{ id: "3.1", title: "Exponential functions", keys: "exponential function graph a to the x growth decay asymptote", tries: [
  { q: "~f(x) = 4ˣ~. Find ~f(−{3/2})~ as an exact fraction.", kind: "exact", ans: "1/8", hint: "~4^{−3/2} = {1/4^{3/2}}~, and ~4^{3/2} = (√4)³~.", w: ["~4^{3/2} = 2³ = 8~", "~4^{−3/2} =~ **{1/8}**"] },
  { q: "Which one of these graphs is **decreasing** for every value of ~x~?", kind: "pick", opts: ["~y = 5ˣ~", "~y = (1.5)ˣ~", "~y = 2⁻ˣ~", "~y = 3^{x/2}~"], ans: 2, hint: "~aˣ~ decreases when ~0 < a < 1~. Write each one in the form ~aˣ~.", w: ["~2⁻ˣ = (½)ˣ~ and ~0 < ½ < 1~", "~3^{x/2} = (√3)ˣ~ and ~√3 > 1~, so that one increases", "So **y = 2⁻ˣ** is decreasing"] }
], notes: [
  { p: "A function like ~f(x) = aˣ~, where ~a~ is a positive number, is called an **exponential function**. The variable ~x~ is in the power." },
  { svg: expo },
  { key: ["Every graph of ~y = aˣ~ goes through ~(0, 1)~, because ~a⁰ = 1~.", "If ~a > 1~ the graph increases (growth). If ~0 < a < 1~ it decreases (decay).", "The ~x~-axis is an **asymptote**: ~aˣ~ is always positive and never reaches 0."] },
  { ex: { q: "~f(x) = 3ˣ~. Find ~f(2)~, ~f(0)~ and ~f(−2)~.", w: ["~f(2) = 9~", "~f(0) = 1~", "~f(−2) = 3⁻² = {1/9}~"] } },
  { ex: { q: "Explain why the graph of ~y = (½)ˣ~ is the reflection of ~y = 2ˣ~ in the ~y~-axis.", w: ["~(½)ˣ = (2⁻¹)ˣ = 2⁻ˣ~", "Replacing ~x~ with ~−x~ reflects a graph in the ~y~-axis.", "So ~y = (½)ˣ~ is ~y = 2ˣ~ **reflected in the y-axis**."] } },
  { tip: "~aˣ~ is never 0 or negative. The curve gets closer and closer to the ~x~-axis, but never touches it." }
] },

{ id: "3.2", title: "Logarithms", keys: "logarithm log base definition index form", tries: [
  { q: "Write ~6³ = 216~ as a logarithm.", kind: "pick", opts: ["~log_{6} 216 = 3~", "~log_{3} 216 = 6~", "~log_{216} 6 = 3~", "~log_{6} 3 = 216~"], ans: 0, hint: "~aˣ = n~ is the same as ~log_{a} n = x~. Here ~a = 6~.", w: ["Base 6, power 3, answer 216", "**log₆ 216 = 3**"] },
  { q: "Find the value of each logarithm.", parts: [{ label: "~log_{5} 125~", kind: "num", ans: 3 }, { label: "~log_{2} ({1/8})~", kind: "num", neg: true, ans: -3 }, { label: "~log_{8} 2~", kind: "exact", ans: "1/3" }],
    hint: "Ask: what power of the base gives this number? ~8^{1/3} = 2~.", w: ["~5³ = 125~: **3**", "~2⁻³ = {1/8}~: **−3**", "~8^{1/3} = 2~: **{1/3}**"] },
  { q: "Solve ~log_{x} 49 = 2~.", kind: "num", ans: 7, hint: "Rewrite as a power: ~x² = 49~. The base must be positive.", w: ["~x² = 49~", "**x = 7**"] }
], notes: [
  { key: "~log_{a} n = x~ means exactly the same as ~aˣ = n~. Here ~a~ is the **base** (~a > 0~, ~a ≠ 1~)." },
  { p: "A logarithm answers the question: what power of ~a~ gives ~n~?" },
  { ex: { q: "Write ~2⁵ = 32~ as a logarithm.", w: ["The base is 2 and the power is 5.", "**log₂ 32 = 5**"] } },
  { ex: { q: "Find ~log_{3} 81~, ~log_{4} ({1/16})~ and ~log_{9} 3~.", w: ["~3⁴ = 81~, so ~log_{3} 81 =~ **4**", "~4⁻² = {1/16}~, so ~log_{4} ({1/16}) =~ **−2**", "~9^{1/2} = 3~, so ~log_{9} 3 =~ **{1/2}**"] } },
  { key: ["~log_{a} a = 1~ because ~a¹ = a~", "~log_{a} 1 = 0~ because ~a⁰ = 1~"] },
  { ex: { q: "Solve ~log_{x} 64 = 3~.", w: ["~x³ = 64~", "**x = 4**"] } },
  { svg: inverse },
  { p: "~log~ on its own on your calculator means ~log_{10}~." },
  { tip: "You can't take the log of 0 or of a negative number: no power of a positive base gives 0 or less." }
] },

{ id: "3.3", title: "Laws of logarithms", keys: "laws of logarithms multiplication division power law single logarithm", tries: [
  { q: "Find the exact value of each, without a calculator.", parts: [{ label: "~log_{6} 4 + log_{6} 9~", kind: "num", ans: 2 }, { label: "~log_{3} 54 − log_{3} 2~", kind: "num", ans: 3 }],
    hint: "Adding logs: multiply the numbers. Subtracting: divide them.", w: ["~log_{6} 36 =~ **2**", "~log_{3} 27 =~ **3**"] },
  { q: "~log x = a~ and ~log y = b~. Write ~log ({x³/√y})~ in terms of ~a~ and ~b~.", kind: "fx", v: "ab", ans: "3a - b/2", show: "3a − {1/2}b", hint: "~√y = y^{1/2}~. Use the division law, then the power law.", w: ["~log x³ − log y^{1/2}~", "= **3a − {1/2}b**"] },
  { q: "Solve ~log_{2} x + log_{2} (x − 2) = 3~.", kind: "sols", ans: [4], hint: "Combine: ~log_{2} x(x − 2) = 3~, so ~x(x − 2) = 2³~. Check your answers are allowed.", w: ["~x² − 2x = 8~", "~(x − 4)(x + 2) = 0~", "~x = −2~ is not allowed (~log_{2} (−2)~ is undefined)", "**x = 4**"] }
], notes: [
  { key: ["~log_{a} x + log_{a} y = log_{a} (xy)~  (multiplication law)", "~log_{a} x − log_{a} y = log_{a} ({x/y})~  (division law)", "~k log_{a} x = log_{a} (xᵏ)~  (power law)"] },
  { p: "A special case of the power law: ~log_{a} ({1/x}) = −log_{a} x~." },
  { ex: { q: "Write ~2 log_{3} 4 + log_{3} 5~ as a single logarithm.", w: ["~2 log_{3} 4 = log_{3} 16~", "~log_{3} 16 + log_{3} 5 =~ **log₃ 80**"] } },
  { ex: { q: "Write ~log_{a} ({x²y/z³})~ in terms of ~log_{a} x~, ~log_{a} y~ and ~log_{a} z~.", w: ["~log_{a} x² + log_{a} y − log_{a} z³~", "**= 2 log_{a} x + log_{a} y − 3 log_{a} z**"] } },
  { ex: { q: "Solve ~log_{3} (x + 8) − log_{3} x = 2~.", w: ["~log_{3} ({x + 8/x}) = 2~", "~{x + 8/x} = 3² = 9~", "~x + 8 = 9x~", "**x = 1**"] } },
  { tip: "~log_{a} (x + y)~ is **not** ~log_{a} x + log_{a} y~. The laws only work for products, quotients and powers. Check every answer: you can't take the log of a negative number." }
] },

{ id: "3.4", title: "Solving equations using logarithms", keys: "solve exponential equation take logs both sides", tries: [
  { q: "Solve ~7ˣ = 50~, giving your answer to 3 significant figures.", kind: "num", ans: 2.01, tol: 0.005, hint: "~x = log_{7} 50 = {log 50/log 7}~", w: ["~x = {log 50/log 7}~", "= **2.01** (3 s.f.)"] },
  { q: "Solve ~4^{x − 1} = 3ˣ~, giving your answer to 3 significant figures.", kind: "num", ans: 4.82, tol: 0.005, hint: "Take logs: ~(x − 1) log 4 = x log 3~. Collect the ~x~ terms.", w: ["~x log 4 − log 4 = x log 3~", "~x(log 4 − log 3) = log 4~", "~x = {log 4/log 4 − log 3}~", "= **4.82** (3 s.f.)"] },
  { q: "Solve ~3^{2x} − 10(3ˣ) + 9 = 0~.", kind: "sols", ans: [0, 2], hint: "Let ~y = 3ˣ~, so ~3^{2x} = y²~: ~y² − 10y + 9 = 0~.", w: ["~(y − 1)(y − 9) = 0~", "~3ˣ = 1~ gives ~x = 0~", "~3ˣ = 9~ gives ~x = 2~", "**x = 0** or **x = 2**"] }
], notes: [
  { key: "To solve ~aˣ = b~, take logs of both sides: ~x = log_{a} b~, or ~x = {log b/log a}~" },
  { ex: { q: "Solve ~3ˣ = 20~, giving your answer to 3 significant figures.", w: ["~log 3ˣ = log 20~", "~x log 3 = log 20~", "~x = {log 20/log 3}~", "= **2.73** (3 s.f.)"] } },
  { ex: { q: "Solve ~5ˣ = 3^{x + 1}~, giving your answer to 3 significant figures.", w: ["~x log 5 = (x + 1) log 3~", "~x log 5 − x log 3 = log 3~", "~x = {log 3/log 5 − log 3}~", "= **2.15** (3 s.f.)"] } },
  { h: "Equations that are quadratics" },
  { p: "~2^{2x} = (2ˣ)²~. So an equation with ~2^{2x}~ and ~2ˣ~ is a quadratic in ~2ˣ~." },
  { ex: { q: "Solve ~2^{2x} − 6(2ˣ) + 8 = 0~.", w: ["Let ~y = 2ˣ~: ~y² − 6y + 8 = 0~", "~(y − 2)(y − 4) = 0~", "~2ˣ = 2~ gives ~x = 1~; ~2ˣ = 4~ gives ~x = 2~", "**x = 1** or **x = 2**"] } },
  { tip: "~2ˣ~ can never be negative. If the quadratic gives ~2ˣ = −3~, that has no solution: say so and reject it." }
] },

{ id: "3.5", title: "Changing the base of a logarithm", keys: "change of base formula log_a x = log_b x / log_b a", tries: [
  { q: "Find ~log_{7} 40~ to 3 significant figures.", kind: "num", ans: 1.90, tol: 0.005, hint: "~log_{7} 40 = {log 40/log 7}~", w: ["~{log 40/log 7} = 1.8957…~", "= **1.90** (3 s.f.)"] },
  { q: "~log_{3} y = q~. Write ~log_{y} 27~ in terms of ~q~.", kind: "fx", v: "q", ans: "3/q", show: "{3/q}", hint: "Change to base 3: ~log_{y} 27 = {log_{3} 27/log_{3} y}~.", w: ["~{log_{3} 27/log_{3} y} = {3/q}~", "**{3/q}**"] },
  { q: "Solve ~log_{2} x + 2 log_{x} 2 = 3~.", kind: "sols", ans: [2, 4], hint: "~log_{x} 2 = {1/log_{2} x}~. Let ~y = log_{2} x~: ~y + {2/y} = 3~.", w: ["~y² − 3y + 2 = 0~, so ~y = 1~ or ~y = 2~", "~log_{2} x = 1~ gives ~x = 2~; ~log_{2} x = 2~ gives ~x = 4~", "**x = 2** or **x = 4**"] }
], notes: [
  { key: "**Change of base:** ~log_{a} x = {log_{b} x/log_{b} a}~ for any base ~b~" },
  { p: "Usually you change to base 10, so you can use the ~log~ button on a calculator." },
  { ex: { q: "Find ~log_{3} 20~ to 3 significant figures.", w: ["~log_{3} 20 = {log 20/log 3}~", "= **2.73** (3 s.f.)"] } },
  { p: "Putting ~x = b~ in the formula gives a useful special case: ~log_{a} b = {1/log_{b} a}~." },
  { ex: { q: "~log_{2} x = p~. Write ~log_{x} 4~ in terms of ~p~.", w: ["~log_{x} 4 = {log_{2} 4/log_{2} x}~", "**= {2/p}**"] } },
  { ex: { q: "Solve ~log_{5} x + 6 log_{x} 5 = 5~.", w: ["~log_{x} 5 = {1/log_{5} x}~. Let ~y = log_{5} x~.", "~y + {6/y} = 5~, so ~y² − 5y + 6 = 0~", "~y = 2~ or ~y = 3~", "**x = 25** or **x = 125**"] } },
  { tip: "Give the final answer for ~x~, not for ~y = log_{5} x~. Turn each value of ~y~ back into ~x~." }
] }
] });
})();
