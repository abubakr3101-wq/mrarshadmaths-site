// IAL Pure 2, Chapter 6: Trigonometric identities and equations. Mr Arshad's own notes and examples, in book order.
(() => {
const { chapter, sketch, tri, INK, PEN } = window.IALD;
const R = Math.PI / 180, sin = d => Math.sin(d * R), cos = d => Math.cos(d * R);

// Unit circle: P(cos θ, sin θ) at θ = 140°.
const unit = sketch({ x: [-1.5, 1.5], y: [-1.3, 1.3], W: 300, H: 264, xt: [[1, "1"], [-1, "−1"]], yt: [[1, "1"], [-1, "−1"]],
  para: [{ x: t => Math.cos(t), y: t => Math.sin(t), t0: 0, t1: 2 * Math.PI, c: "#94a3b8", w: 1.6 }, { x: t => 0.25 * Math.cos(t), y: t => 0.25 * Math.sin(t), t0: 0, t1: 140 * R, c: INK, w: 1.4 }],
  lines: [[0, 0, cos(140), sin(140), { w: 2.2, c: PEN }], [cos(140), 0, cos(140), sin(140), { dash: "4 4", w: 1.3 }]],
  pts: [[cos(140), sin(140), "P(cos θ, sin θ)", -6, -10]], text: [[0.27, 0.32, "θ", { a: "start" }]] },
  "A circle of radius 1 centred at the origin. The line OP makes angle θ with the positive x-axis, measured anticlockwise. P has coordinates (cos θ, sin θ).");
// CAST diagram.
const cast = sketch({ x: [-1.4, 1.4], y: [-1.15, 1.15], W: 270, H: 230, origin: false,
  text: [[0.6, 0.62, "S", { size: 22, b: true, c: PEN }], [0.6, 0.38, "sin +", { size: 12 }], [-0.7, 0.62, "A", { size: 22, b: true, c: PEN }], [-0.7, 0.38, "all +", { size: 12 }],
    [-0.7, -0.44, "T", { size: 22, b: true, c: PEN }], [-0.7, -0.68, "tan +", { size: 12 }], [0.6, -0.44, "C", { size: 22, b: true, c: PEN }], [0.6, -0.68, "cos +", { size: 12 }],
    [1.33, 0.08, "0°", { a: "end", size: 12 }], [0.08, 1.05, "90°", { a: "start", size: 12 }], [-1.33, 0.08, "180°", { a: "start", size: 12 }], [0.08, -1.08, "270°", { a: "start", size: 12 }]] },
  "The CAST diagram. In the first quadrant all three ratios are positive; in the second only sin; in the third only tan; in the fourth only cos.");
// Exact-value triangles.
const t45 = tri([[40, 190], [200, 190], [200, 30]], { W: 260, H: 230, s: ["1", "1", "√2"], ang: ["45°", "", "45°"], right: 1 }, "An isosceles right-angled triangle with shorter sides 1 and hypotenuse √2. Both other angles are 45°.");
const t3060 = tri([[40, 200], [150, 200], [150, 10]], { W: 240, H: 230, s: ["1", "√3", "2"], ang: ["60°", "", "30°"], right: 1 }, "Half of an equilateral triangle of side 2: sides 1, √3 and 2, with angles 30°, 60° and 90°.");
// sin θ = 0.5 between 0° and 360°.
const sinGraph = sketch({ x: [-20, 380], y: [-1.4, 1.4], W: 340, H: 200, xt: [[90, "90°"], [180, "180°"], [270, "270°"], [360, "360°"]], yt: [[1, "1"], [-1, "−1"]], xl: "θ",
  curves: [{ f: sin, a: 0, b: 360, lab: [100, 1.18, "y = sin θ"] }], lines: [[0, 0.5, 375, 0.5, { c: INK, dash: "6 5", w: 1.4 }], [30, 0, 30, 0.5, { dash: "3 3", w: 1 }], [150, 0, 150, 0.5, { dash: "3 3", w: 1 }]],
  pts: [[30, 0.5, "30°", -6, -10], [150, 0.5, "150°", 6, -10]], text: [[372, 0.72, "y = 0.5", { a: "end" }]] },
  "The graph of y = sin θ from 0° to 360°, with the line y = 0.5. They meet at θ = 30° and θ = 150°.");

chapter("p2", { n: 6, title: "Trigonometric identities and equations", secs: [
{ id: "6.1", title: "Angles in all four quadrants", keys: "unit circle CAST quadrants sign of trig ratios any angle", tries: [
  { q: "Is ~tan 200°~ positive or negative?", kind: "pick", opts: ["Positive", "Negative", "Zero"], ans: 0, hint: "200° is in the third quadrant. Which ratio is positive there?", w: ["~180° < 200° < 270°~: third quadrant, **T**", "So ~tan 200°~ is **positive**"] },
  { q: "Write ~cos 225°~ in terms of the cos of an acute angle.", kind: "pick", opts: ["~cos 45°~", "~−cos 45°~", "~cos 135°~", "~−sin 45°~"], ans: 1, hint: "~225° = 180° + 45°~, in the third quadrant where cos is negative.", w: ["Acute angle to the ~x~-axis: ~225° − 180° = 45°~", "cos is negative in the third quadrant", "**cos 225° = −cos 45°**"] },
  { q: "~cos(−120°) = −cos □°~, where □ is acute. Find □.", kind: "num", ans: 60, hint: "−120° is measured clockwise, so it ends in the third quadrant.", w: ["−120° is 60° from the negative ~x~-axis, in the third quadrant", "cos is negative there: ~cos(−120°) = −cos 60°~", "□ = **60**"] }
], notes: [
  { p: "Measure angles **anticlockwise** from the positive ~x~-axis. Clockwise angles are negative." },
  { svg: unit },
  { key: "For a point ~P~ on the unit circle at angle ~θ~: ~x = cos θ~, ~y = sin θ~ and ~tan θ = {y/x}~. This defines sin, cos and tan for any angle." },
  { svg: cast },
  { key: ["~sin(180° − θ) = sin θ~,  ~cos(180° − θ) = −cos θ~,  ~tan(180° − θ) = −tan θ~", "~sin(180° + θ) = −sin θ~,  ~cos(180° + θ) = −cos θ~,  ~tan(180° + θ) = tan θ~", "~sin(360° − θ) = −sin θ~,  ~cos(360° − θ) = cos θ~,  ~tan(360° − θ) = −tan θ~"] },
  { ex: { q: "Is ~sin 210°~ positive or negative?", w: ["~180° < 210° < 270°~, so it is in the third quadrant.", "Only tan is positive there, so ~sin 210°~ is **negative**."] } },
  { ex: { q: "Write ~sin 240°~, ~cos 300°~ and ~tan 135°~ in terms of trig ratios of acute angles.", w: ["~240° = 180° + 60°~: third quadrant, sin negative: **sin 240° = −sin 60°**", "~300° = 360° − 60°~: fourth quadrant, cos positive: **cos 300° = cos 60°**", "~135° = 180° − 45°~: second quadrant, tan negative: **tan 135° = −tan 45°**"] } },
  { ex: { q: "Write ~sin(−150°)~ in terms of the sin of an acute angle.", w: ["−150° is clockwise: it ends 30° below the negative ~x~-axis, in the third quadrant.", "sin is negative there.", "**sin(−150°) = −sin 30°**"] } },
  { tip: "Always find the acute angle to the **x-axis** (not the ~y~-axis), then use CAST for the sign." }
] },

{ id: "6.2", title: "Exact values of trigonometrical ratios", keys: "exact values sin cos tan 30 45 60 surds", tries: [
  { q: "Find the exact value of ~cos 150°~.", kind: "exact", ans: "-√3/2", show: "−{√3/2}", hint: "~cos 150° = −cos 30°~", w: ["~cos 150° = −cos 30°~", "= **−{√3/2}**"] },
  { q: "Find the exact value of ~tan 225°~.", kind: "exact", ans: "1", hint: "~225° = 180° + 45°~, third quadrant.", w: ["~tan 225° = tan 45°~", "= **1**"] },
  { q: "Find the exact value of ~sin 315°~.", kind: "exact", ans: "-√2/2", show: "−{√2/2}", hint: "~315° = 360° − 45°~, fourth quadrant.", w: ["~sin 315° = −sin 45°~", "= **−{√2/2}** (or ~−{1/√2}~)"] }
], notes: [
  { p: "You can find exact values for 30°, 45° and 60° from two triangles." },
  { svg: t45 },
  { svg: t3060 },
  { table: { head: ["", "~30°~", "~45°~", "~60°~"], rows: [["~sin~", "~{1/2}~", "~{√2/2}~", "~{√3/2}~"], ["~cos~", "~{√3/2}~", "~{√2/2}~", "~{1/2}~"], ["~tan~", "~{√3/3}~", "~1~", "~√3~"]] } },
  { p: "~{1/√2} = {√2/2}~ and ~{1/√3} = {√3/3}~: either form is fine." },
  { ex: { q: "Find the exact value of ~sin 120°~.", w: ["~120° = 180° − 60°~: second quadrant, sin positive", "~sin 120° = sin 60°~", "= **{√3/2}**"] } },
  { ex: { q: "Find the exact value of ~cos 225°~.", w: ["~225° = 180° + 45°~: third quadrant, cos negative", "~cos 225° = −cos 45°~", "= **−{√2/2}**"] } },
  { ex: { q: "Find the exact value of ~tan 300°~.", w: ["~300° = 360° − 60°~: fourth quadrant, tan negative", "~tan 300° = −tan 60°~", "= **−√3**"] } },
  { tip: "“Exact” means keep the surd. ~0.866~ is not exact; ~{√3/2}~ is." }
] },

{ id: "6.3", title: "Trigonometric identities", keys: "identities sin^2 + cos^2 = 1 tan = sin/cos prove", tries: [
  { q: "~cos θ = −{5/13}~ and ~180° < θ < 270°~.", parts: [{ label: "~sin θ =~", kind: "exact", ans: "-12/13" }, { label: "~tan θ =~", kind: "exact", ans: "12/5" }],
    hint: "~sin²θ = 1 − {25/169}~. In the third quadrant sin is negative and tan is positive.", w: ["~sin²θ = {144/169}~, so ~sin θ = ±{12/13}~", "Third quadrant: **sin θ = −{12/13}**", "~tan θ = {sin θ/cos θ} = {−12/13} ÷ {−5/13} =~ **{12/5}**"] },
  { q: "Simplify ~{1 − sin²θ/cos θ}~.", kind: "pick", opts: ["~sin θ~", "~cos θ~", "~tan θ~", "~1~"], ans: 1, hint: "~1 − sin²θ = cos²θ~", w: ["~{cos²θ/cos θ}~", "= **cos θ**"] },
  { q: "Simplify ~5 sin²3x + 5 cos²3x~.", kind: "num", ans: 5, hint: "Take out 5. ~sin²A + cos²A = 1~ for any angle ~A~, including ~3x~.", w: ["~5(sin²3x + cos²3x) = 5 × 1~", "= **5**"] }
], notes: [
  { p: "An **identity** is true for every value of the angle. Use the symbol ~≡~." },
  { key: ["~sin²θ + cos²θ ≡ 1~", "~tan θ ≡ {sin θ/cos θ}~  (for ~cos θ ≠ 0~)"] },
  { p: "Both come from the unit circle: ~x² + y² = 1~ with ~x = cos θ~, ~y = sin θ~; and ~tan θ = {y/x}~." },
  { p: "You can rearrange them: ~sin²θ ≡ 1 − cos²θ~ and ~cos²θ ≡ 1 − sin²θ~." },
  { ex: { q: "~sin θ = {3/5}~ and ~θ~ is obtuse. Find ~cos θ~ and ~tan θ~.", w: ["~cos²θ = 1 − {9/25} = {16/25}~, so ~cos θ = ±{4/5}~", "Obtuse means second quadrant, where cos is negative: **cos θ = −{4/5}**", "~tan θ = {3/5} ÷ (−{4/5}) =~ **−{3/4}**"] } },
  { ex: { q: "Simplify ~{tan θ cos θ/sin θ}~.", w: ["~tan θ cos θ~ ~= {sin θ/cos θ} × cos θ~ ~= sin θ~", "~{sin θ/sin θ} =~ **1**"] } },
  { ex: { q: "Prove that ~tan θ + {1/tan θ} ≡ {1/sin θ cos θ}~.", w: ["LHS ~= {sin θ/cos θ} + {cos θ/sin θ}~", "~= {sin²θ + cos²θ/sin θ cos θ}~", "~= {1/sin θ cos θ} =~ RHS"] } },
  { tip: "~sin²θ~ means ~(sin θ)²~. It is not ~sin(θ²)~." }
] },

{ id: "6.4", title: "Simple trigonometric equations", keys: "solve trig equation sin cos tan interval principal value", tries: [
  { q: "Solve ~cos θ = {√3/2}~ for ~0° ≤ θ ≤ 360°~.", kind: "sols", ans: [30, 330], hint: "~cos 30° = {√3/2}~. cos is also positive in the fourth quadrant.", w: ["First: ~θ = 30°~", "Second: ~360° − 30° = 330°~", "**θ = 30°, 330°**"] },
  { q: "Solve ~sin θ = −0.3~ for ~0° ≤ θ ≤ 360°~. Give answers to 1 decimal place.", kind: "sols", ans: [197.5, 342.5], tol: 0.06, hint: "~sin⁻¹ 0.3 = 17.46…°~. sin is negative in the third and fourth quadrants.", w: ["~180° + 17.5° = 197.5°~", "~360° − 17.5° = 342.5°~", "**θ = 197.5°, 342.5°**"] },
  { q: "Solve ~tan θ = 2~ for ~−180° ≤ θ ≤ 180°~. Give answers to 1 decimal place.", kind: "sols", ans: [63.4, -116.6], tol: 0.06, hint: "~tan⁻¹ 2 = 63.4°~. tan repeats every 180°.", w: ["~θ = 63.4°~", "~63.4° − 180° = −116.6°~", "**θ = 63.4°, −116.6°**"] },
  { q: "Solve ~5 sin θ = 2 cos θ~ for ~0° ≤ θ ≤ 360°~. Give answers to 1 decimal place.", kind: "sols", ans: [21.8, 201.8], tol: 0.06, hint: "Divide by ~5 cos θ~: ~tan θ = 0.4~.", w: ["~tan θ = 0.4~, so ~θ = 21.8°~", "~21.8° + 180° = 201.8°~", "**θ = 21.8°, 201.8°**"] }
], notes: [
  { p: "Your calculator gives one answer, the **principal value**. There are usually more in the interval." },
  { svg: sinGraph },
  { key: ["~sin θ = k~: ~θ = sin⁻¹ k~ and ~180° − sin⁻¹ k~", "~cos θ = k~: ~θ = cos⁻¹ k~ and ~360° − cos⁻¹ k~", "~tan θ = k~: ~θ = tan⁻¹ k~ and ~tan⁻¹ k + 180°~", "Then add or subtract 360° to get every answer in the interval."] },
  { ex: { q: "Solve ~sin θ = 0.5~ for ~0° ≤ θ ≤ 360°~.", w: ["~sin⁻¹ 0.5 = 30°~", "~180° − 30° = 150°~", "**θ = 30°, 150°**"] } },
  { ex: { q: "Solve ~cos θ = −0.4~ for ~0° ≤ θ ≤ 360°~, to 1 decimal place.", w: ["~cos⁻¹(−0.4) = 113.6°~", "~360° − 113.6° = 246.4°~", "**θ = 113.6°, 246.4°**"] } },
  { ex: { q: "Solve ~tan θ = −√3~ for ~−180° ≤ θ ≤ 180°~.", w: ["~tan⁻¹(−√3) = −60°~", "~−60° + 180° = 120°~", "**θ = −60°, 120°**"] } },
  { ex: { q: "Solve ~3 sin θ = 4 cos θ~ for ~0° ≤ θ ≤ 360°~, to 1 decimal place.", w: ["Divide by ~3 cos θ~: ~tan θ = {4/3}~", "~θ = 53.1°~ and ~53.1° + 180° = 233.1°~", "**θ = 53.1°, 233.1°**"] } },
  { p: "The interval may be in radians, like ~0 ≤ θ ≤ 2π~. Then use ~π − α~ instead of ~180° − α~. For example ~sin θ = {√3/2}~ gives ~θ = {π/3}, {2π/3}~." },
  { tip: "Sketch the graph or use CAST every time, so you don't miss a solution. Check the interval: is it 0° to 360°, or −180° to 180°?" }
] },

{ id: "6.5", title: "Harder trigonometric equations", keys: "sin 2θ cos(θ + 30) change the interval multiple angle", tries: [
  { q: "Solve ~cos 2θ = −0.5~ for ~0° ≤ θ ≤ 360°~.", kind: "sols", ans: [60, 120, 240, 300], hint: "Let ~x = 2θ~, with ~0° ≤ x ≤ 720°~. ~cos x = −0.5~ gives ~x = 120°, 240°, …~", w: ["~x = 120°, 240°, 480°, 600°~", "Divide by 2: **θ = 60°, 120°, 240°, 300°**"] },
  { q: "Solve ~sin(θ − 20°) = −{√2/2}~ for ~0° ≤ θ ≤ 360°~.", kind: "sols", ans: [245, 335], hint: "Let ~x = θ − 20°~, with ~−20° ≤ x ≤ 340°~. sin is negative in quadrants 3 and 4.", w: ["~sin x = −{√2/2}~: ~x = 225°, 315°~ (and ~−45°~, which is outside)", "Add 20°: **θ = 245°, 335°**"] },
  { q: "Solve ~tan 2θ = √3~ for ~0° ≤ θ ≤ 180°~.", kind: "sols", ans: [30, 120], hint: "~x = 2θ~, ~0° ≤ x ≤ 360°~. ~tan x = √3~ gives ~x = 60°, 240°~.", w: ["~2θ = 60°, 240°~", "**θ = 30°, 120°**"] }
], notes: [
  { p: "For equations like ~sin 2θ = k~ or ~cos(θ + 40°) = k~, solve for the whole bracket first, over a **changed interval**." },
  { steps: ["Let ~x~ be the whole angle, e.g. ~x = 2θ~.", "Change the interval: if ~0° ≤ θ ≤ 360°~ then ~0° ≤ x ≤ 720°~.", "Find every ~x~ in the new interval.", "Turn each ~x~ back into ~θ~."] },
  { ex: { q: "Solve ~sin 2θ = {√3/2}~ for ~0° ≤ θ ≤ 360°~.", w: ["~x = 2θ~, ~0° ≤ x ≤ 720°~", "~x = 60°, 120°, 420°, 480°~", "**θ = 30°, 60°, 210°, 240°**"] } },
  { ex: { q: "Solve ~cos(θ + 40°) = 0.5~ for ~0° ≤ θ ≤ 360°~.", w: ["~x = θ + 40°~, ~40° ≤ x ≤ 400°~", "~cos x = 0.5~: ~x = 60°, 300°~ (and ~420°~ is too big; ~−60°~ too small)", "**θ = 20°, 260°**"] } },
  { ex: { q: "Solve ~tan 3θ = 1~ for ~0° ≤ θ ≤ 180°~.", w: ["~x = 3θ~, ~0° ≤ x ≤ 540°~", "~x = 45°, 225°, 405°~", "**θ = 15°, 75°, 135°**"] } },
  { tip: "Change the interval **before** you solve. Multiplying the angle by 2 doubles the number of solutions." }
] },

{ id: "6.6", title: "Equations and identities", keys: "quadratic trig equation identity sin^2 + cos^2 factorise", tries: [
  { q: "Solve ~2cos²θ − cos θ − 1 = 0~ for ~0° ≤ θ ≤ 360°~.", kind: "sols", ans: [0, 120, 240, 360], hint: "~(2cos θ + 1)(cos θ − 1) = 0~", w: ["~cos θ = 1~: ~θ = 0°, 360°~", "~cos θ = −{1/2}~: ~θ = 120°, 240°~", "**θ = 0°, 120°, 240°, 360°**"] },
  { q: "Solve ~6 sin²θ + cos θ − 4 = 0~ for ~0° ≤ θ ≤ 360°~, to 1 decimal place.", kind: "sols", ans: [48.2, 120, 240, 311.8], tol: 0.06, hint: "Replace ~sin²θ~ with ~1 − cos²θ~: ~6cos²θ − cos θ − 2 = 0~.", w: ["~(3cos θ − 2)(2cos θ + 1) = 0~", "~cos θ = {2/3}~: ~θ = 48.2°, 311.8°~", "~cos θ = −{1/2}~: ~θ = 120°, 240°~", "**θ = 48.2°, 120°, 240°, 311.8°**"] },
  { q: "Solve ~tan θ = 3 sin θ~ for ~0° ≤ θ ≤ 360°~, to 1 decimal place.", kind: "sols", ans: [0, 70.5, 180, 289.5, 360], tol: 0.06, hint: "~{sin θ/cos θ} = 3 sin θ~, so ~sin θ = 3 sin θ cos θ~. Factorise: don't divide by ~sin θ~.", w: ["~sin θ(1 − 3cos θ) = 0~", "~sin θ = 0~: ~θ = 0°, 180°, 360°~", "~cos θ = {1/3}~: ~θ = 70.5°, 289.5°~"] }
], notes: [
  { p: "Some equations are quadratics in ~sin θ~ or ~cos θ~. Others need an identity first." },
  { ex: { q: "Solve ~2sin²θ − sin θ − 1 = 0~ for ~0° ≤ θ ≤ 360°~.", w: ["~(2sin θ + 1)(sin θ − 1) = 0~", "~sin θ = 1~: ~θ = 90°~", "~sin θ = −{1/2}~: ~θ = 210°, 330°~", "**θ = 90°, 210°, 330°**"] } },
  { key: "If an equation has both ~sin²θ~ and ~cos θ~ (or ~cos²θ~ and ~sin θ~), use ~sin²θ + cos²θ ≡ 1~ to write it in terms of one ratio." },
  { ex: { q: "Solve ~2cos²θ + 3 sin θ = 3~ for ~0° ≤ θ ≤ 360°~.", w: ["~2(1 − sin²θ) + 3 sin θ − 3 = 0~", "~2sin²θ − 3 sin θ + 1 = 0~", "~(2sin θ − 1)(sin θ − 1) = 0~", "**θ = 30°, 90°, 150°**"] } },
  { ex: { q: "Solve ~4 sin θ cos θ = cos θ~ for ~0° ≤ θ ≤ 360°~, to 1 decimal place.", w: ["~cos θ(4 sin θ − 1) = 0~", "~cos θ = 0~: ~θ = 90°, 270°~", "~sin θ = 0.25~: ~θ = 14.5°, 165.5°~", "**θ = 14.5°, 90°, 165.5°, 270°**"] } },
  { tip: "Never divide both sides by ~cos θ~ or ~sin θ~: you lose the solutions where it equals 0. Factorise instead." }
] }
] });
})();
