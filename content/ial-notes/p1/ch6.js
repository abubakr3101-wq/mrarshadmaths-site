// IAL Pure 1, Chapter 6: Trigonometric ratios. Mr Arshad's own notes and examples, in the order of the Pure 1 book.
(() => {
const { chapter, sketch, tri, INK, PEN } = window.IALD;
const R = Math.PI / 180;

// Triangle drawn to scale from its three sides: c = AB, a = BC, b = CA. A bottom left, B bottom right, C above.
function bySides(c, a, b, o, alt) {
  const cx = (b * b + c * c - a * a) / (2 * c), cy = Math.sqrt(Math.max(0, b * b - cx * cx));
  const xs = [0, c, cx], minx = Math.min(...xs), maxx = Math.max(...xs);
  const W = o.W || 300, H = o.H || 210, k = Math.min((W - 80) / (maxx - minx), (H - 70) / cy);
  const ox = (W - (maxx - minx) * k) / 2 - minx * k, oy = H - 34;
  const P = [[ox, oy], [ox + c * k, oy], [ox + cx * k, oy - cy * k]];
  return tri(P, { W, H, ...o }, alt);
}

// 6.1
const cosSide = bySides(7, Math.sqrt(74 - 70 * Math.cos(50 * R)), 5, { v: ["A", "B", "C"], s: ["7 cm", "x", "5 cm"], sc: [0, 1, 0], ang: ["50°"] }, "Triangle ABC with AB = 7 cm, AC = 5 cm and angle A = 50 degrees. BC is the side to find.");
const cosAng = bySides(10, 8, 7, { v: ["A", "B", "C"], s: ["10 cm", "8 cm", "7 cm"], ang: [null, null, "θ"], ac: [0, 0, 1] }, "Triangle with sides 7 cm, 8 cm and 10 cm. θ is the angle opposite the 10 cm side.");
const labels = bySides(6, 5, 4.5, { v: ["A", "B", "C"], s: ["c", "a", "b"] }, "Triangle ABC. Side a is opposite angle A, side b is opposite angle B, side c is opposite angle C.");
// 6.2: A = 40°, B = 75°, BC = a = 8.
const sA = 40, sB = 75, sa = 8, sb = sa * Math.sin(sB * R) / Math.sin(sA * R), sc = sa * Math.sin((180 - sA - sB) * R) / Math.sin(sA * R);
const sinSide = bySides(sc, sa, sb, { v: ["A", "B", "C"], s: [null, "8 cm", "x"], sc: [0, 0, 1], ang: ["40°", "75°"] }, "Triangle ABC with angle A = 40 degrees, angle B = 75 degrees and BC = 8 cm. AC is the side to find.");
// Ambiguous case: AB = 10, BC = 7, A = 38°. Two positions of C.
const amb = (() => {
  const A = [30, 170], k = 22, c = 10, a = 7, ang = 38 * R;
  // C lies on the ray from A at 38°; distance from B is 7: solve t² − 2tc cos A + c² − a² = 0.
  const d = Math.sqrt((c * Math.cos(ang)) ** 2 - (c * c - a * a)), t1 = c * Math.cos(ang) - d, t2 = c * Math.cos(ang) + d;
  const B = [A[0] + c * k, A[1]], C1 = [A[0] + t1 * k * Math.cos(ang), A[1] - t1 * k * Math.sin(ang)], C2 = [A[0] + t2 * k * Math.cos(ang), A[1] - t2 * k * Math.sin(ang)];
  const { ln, t, arc, svg, dot } = window.IALD;
  let s = ln(...A, ...B) + ln(...A, ...C2) + ln(...B, ...C1, { c: PEN, w: 2.2 }) + ln(...B, ...C2, { c: PEN, w: 2.2 });
  s += t(A[0] - 12, A[1] + 4, "A", { b: true }) + t(B[0] + 12, B[1] + 4, "B", { b: true }) + t(C1[0] - 12, C1[1] - 8, "C₁", { b: true }) + t(C2[0] - 2, C2[1] - 14, "C₂", { b: true });
  s += arc(...A, 30, 0, 38, { w: 1.5 }) + t(A[0] + 46, A[1] - 12, "38°", { size: 13 });
  s += t((A[0] + B[0]) / 2, A[1] + 16, "10 cm", { size: 14 }) + t((B[0] + C1[0]) / 2 + 2, (B[1] + C1[1]) / 2 + 14, "7 cm", { size: 13, c: PEN, b: true }) + t((B[0] + C2[0]) / 2 + 14, (B[1] + C2[1]) / 2, "7 cm", { size: 13, c: PEN, b: true });
  return svg(300, 200, s, "Angle A is 38 degrees and AB is 10 cm. A 7 cm side from B can reach the other line at two points, C₁ and C₂, giving two different triangles.", 300);
})();
// 6.3
const areaFig = bySides(9, Math.sqrt(36 + 81 - 108 * Math.cos(40 * R)), 6, { v: ["A", "B", "C"], s: ["9 cm", null, "6 cm"], ang: ["40°"] }, "Triangle with sides 9 cm and 6 cm and an angle of 40 degrees between them.");
// 6.4 bearings: A to B 12 km on 040°, B to C 9 km on 110°.
const bearing = (() => {
  const { ln, t, svg, dot, arc } = window.IALD, k = 13, A = [60, 240];
  const B = [A[0] + 12 * k * Math.sin(40 * R), A[1] - 12 * k * Math.cos(40 * R)], C = [B[0] + 9 * k * Math.sin(110 * R), B[1] - 9 * k * Math.cos(110 * R)];
  let s = ln(A[0], A[1], A[0], A[1] - 60, { arrow: true, w: 1.4 }) + t(A[0], A[1] - 70, "N", { size: 13, b: true });
  s += ln(B[0], B[1], B[0], B[1] - 50, { arrow: true, w: 1.4 }) + t(B[0], B[1] - 60, "N", { size: 13, b: true }) + ln(B[0], B[1], B[0], B[1] + 40, { w: 1.2, dash: "4 4" });
  s += ln(...A, ...B, { w: 2.2 }) + ln(...B, ...C, { w: 2.2 }) + ln(...A, ...C, { c: PEN, w: 2.4, dash: "7 5" });
  s += arc(...A, 28, 50, 90, { w: 1.4 }) + t(A[0] + 14, A[1] - 42, "40°", { size: 12 });
  s += arc(...B, 24, -20, 90, { w: 1.4 }) + t(B[0] + 30, B[1] - 22, "110°", { size: 12, a: "start" });
  s += dot(...A) + dot(...B) + dot(...C) + t(A[0] - 12, A[1] + 6, "A", { b: true }) + t(B[0] - 14, B[1] + 2, "B", { b: true }) + t(C[0] + 12, C[1] + 6, "C", { b: true });
  s += t((A[0] + B[0]) / 2 - 18, (A[1] + B[1]) / 2, "12 km", { size: 13, a: "end" }) + t((B[0] + C[0]) / 2 + 4, (B[1] + C[1]) / 2 - 14, "9 km", { size: 13 });
  return svg(330, 260, s, "A ship sails 12 km from A to B on a bearing of 040°, then 9 km from B to C on a bearing of 110°. The dashed line AC is the distance to find.", 330);
})();
// 6.5 trig graphs, 0° to 360°.
const deg = [[90, "90°"], [180, "180°"], [270, "270°"], [360, "360°"]];
const sinG = sketch({ x: [-20, 380], y: [-1.4, 1.4], W: 330, H: 170, xl: "θ", xt: deg, yt: [[1, "1"], [-1, "−1"]], curves: [{ f: x => Math.sin(x * R), a: 0, b: 360 }] }, "y = sin θ from 0 to 360 degrees: starts at 0, maximum 1 at 90°, back to 0 at 180°, minimum −1 at 270°, 0 at 360°.");
const cosG = sketch({ x: [-20, 380], y: [-1.4, 1.4], W: 330, H: 170, xl: "θ", xt: deg, yt: [[1, "1"], [-1, "−1"]], curves: [{ f: x => Math.cos(x * R), a: 0, b: 360 }] }, "y = cos θ from 0 to 360 degrees: starts at 1, 0 at 90°, minimum −1 at 180°, 0 at 270°, back to 1 at 360°.");
const tanG = sketch({ x: [-20, 380], y: [-4, 4], W: 330, H: 200, xl: "θ", xt: deg, asy: { x: [90, 270] }, curves: [{ f: x => Math.tan(x * R), a: 0, b: 360, n: 720 }] }, "y = tan θ from 0 to 360 degrees: 0 at 0°, 180° and 360°, with asymptotes at 90° and 270°.");
// 6.6
const sin2 = sketch({ x: [-20, 380], y: [-1.4, 1.4], W: 330, H: 170, xl: "θ", xt: deg, yt: [[1, "1"], [-1, "−1"]], curves: [{ f: x => Math.sin(x * R), a: 0, b: 360, c: INK, dash: "6 5" }, { f: x => Math.sin(2 * x * R), a: 0, b: 360 }] }, "y = sin 2θ (solid) completes two full cycles between 0 and 360 degrees; y = sin θ (dashed) completes one.");
const cos3 = sketch({ x: [-20, 380], y: [-2.6, 2.6], W: 330, H: 190, xl: "θ", xt: deg, yt: [[2, "2"], [-2, "−2"]], curves: [{ f: x => Math.cos(x * R), a: 0, b: 360, c: INK, dash: "6 5" }, { f: x => 2 * Math.cos(x * R), a: 0, b: 360 }] }, "y = 2cos θ (solid) goes between 2 and −2; y = cos θ (dashed) goes between 1 and −1.");
const sinShift = sketch({ x: [-110, 380], y: [-1.4, 1.4], W: 340, H: 170, xl: "θ", xt: [[-90, "−90°"], ...deg], yt: [[1, "1"], [-1, "−1"]], curves: [{ f: x => Math.sin(x * R), a: -90, b: 360, c: INK, dash: "6 5" }, { f: x => Math.sin((x + 90) * R), a: -90, b: 360 }] }, "y = sin(θ + 90°) (solid) is y = sin θ (dashed) translated 90 degrees to the left. It is the same as y = cos θ.");

chapter("p1", { n: 6, title: "Trigonometric ratios", secs: [
{ id: "6.1", title: "The cosine rule", keys: "cosine rule missing side angle triangle", tries: [
  { q: "In triangle ~ABC~, ~AB = 9~ cm, ~AC = 6~ cm and angle ~A = 65°~. Find ~BC~ to 3 s.f.", kind: "num", ans: 8.45, tol: 0.005, unit: "cm", hint: "~BC² = 9² + 6² − 2 × 9 × 6 × cos 65°~", w: ["~BC² = 117 − 108 cos 65° = 71.357…~", "~BC = 8.4473…~", "**BC = 8.45 cm**"] },
  { q: "A triangle has sides 5 cm, 6 cm and 9 cm. Find its largest angle, to 1 d.p.", kind: "num", ans: 109.5, tol: 0.05, unit: "°", hint: "The largest angle is opposite the 9 cm side. ~cos θ = {5² + 6² − 9²/2 × 5 × 6}~", w: ["~cos θ = {25 + 36 − 81/60} = −{1/3}~", "~θ = cos⁻¹(−{1/3})~", "**θ = 109.5°**"] }
], notes: [
  { svg: labels, cap: "Side ~a~ is opposite angle ~A~, side ~b~ is opposite ~B~, side ~c~ is opposite ~C~." },
  { key: ["To find a side: ~a² = b² + c² − 2bc cos A~", "To find an angle: ~cos A = {b² + c² − a²/2bc}~"] },
  { p: "Use the cosine rule when you know **two sides and the angle between them**, or **all three sides**." },
  { ex: { q: "Find ~x~. Give your answer to 3 s.f.", svg: cosSide, w: ["~x² = 7² + 5² − 2 × 7 × 5 × cos 50°~", "~x² = 74 − 70 cos 50° = 29.004…~", "~x = 5.3855…~", "**x = 5.39 cm** (3 s.f.)"] } },
  { ex: { q: "Find the size of angle ~θ~, the largest angle in the triangle.", svg: cosAng, w: ["θ is opposite the 10 cm side.", "~cos θ = {7² + 8² − 10²/2 × 7 × 8} = {13/112}~", "~θ = cos⁻¹({13/112})~", "**θ = 83.3°** (1 d.p.)"] } },
  { tip: "Keep the full value on your calculator until the end. Rounding halfway through can make your final answer wrong." }
] },

{ id: "6.2", title: "The sine rule", keys: "sine rule ambiguous case missing side angle", tries: [
  { q: "In triangle ~ABC~, ~A = 35°~, ~B = 80°~ and ~BC = 10~ cm. Find ~AC~ to 3 s.f.", kind: "num", ans: 17.2, tol: 0.05, unit: "cm", hint: "~AC~ is opposite angle ~B~, and ~BC~ is opposite angle ~A~.", w: ["~{AC/sin 80°} = {10/sin 35°}~", "~AC = {10 sin 80°/sin 35°} = 17.169…~", "**AC = 17.2 cm**"] },
  { q: "In triangle ~ABC~, ~AB = 12~ cm, ~BC = 9~ cm and ~A = 40°~. Find the two possible sizes of angle ~C~, to 1 d.p.", kind: "sols", v: "C", ans: [58.98696953481631, 121.01303046518369], tol: 0.05, show: "C = 59.0° or 121.0°", keys: ["or"], hint: "~sin C = {12 sin 40°/9}~. The second angle is ~180° −~ the first.", w: ["~sin C = 0.85705…~", "~C = 59.0°~ or ~C = 180° − 59.0° = 121.0°~", "~40° + 121.0° < 180°~, so both work"] }
], notes: [
  { key: ["To find a side: ~{a/sin A} = {b/sin B} = {c/sin C}~", "To find an angle: ~{sin A/a} = {sin B/b} = {sin C/c}~"] },
  { p: "Use the sine rule when you know **a side and the angle opposite it**, plus one more side or angle." },
  { ex: { q: "Find ~x~. Give your answer to 3 s.f.", svg: sinSide, w: ["~x~ is opposite 75°, and 8 cm is opposite 40°.", "~{x/sin 75°} = {8/sin 40°}~", "~x = {8 sin 75°/sin 40°} = 12.021…~", "**x = 12.0 cm** (3 s.f.)"] } },
  { h: "The ambiguous case" },
  { p: "When you use the sine rule to find an angle, there can be **two** answers, because ~sin θ = sin(180° − θ)~." },
  { svg: amb, cap: "The 7 cm side can swing to two positions: one triangle with an acute angle at ~C~, one with an obtuse angle." },
  { ex: { q: "In triangle ~ABC~, ~AB = 10~ cm, ~BC = 7~ cm and ~A = 38°~. Find the two possible sizes of angle ~C~.", w: ["~{sin C/10} = {sin 38°/7}~", "~sin C = {10 sin 38°/7} = 0.8795…~", "~C = 61.6°~ or ~C = 180° − 61.6° = 118.4°~", "Both work, because ~38° + 118.4° < 180°~: **C = 61.6° or 118.4°**"] } },
  { tip: "Always check the second angle, ~180° − θ~. Keep it only if the angles of the triangle still add up to less than 180°." }
] },

{ id: "6.3", title: "Areas of triangles", keys: "area of triangle half ab sin C", tries: [
  { q: "Find the area of a triangle with sides 7 cm and 10 cm and an angle of 120° between them. Give your answer to 3 s.f.", kind: "num", ans: 30.3, tol: 0.05, unit: "cm²", hint: "Area ~= {1/2}ab sin C~", w: ["~{1/2} × 7 × 10 × sin 120° = 35 sin 120°~", "~= 30.310…~", "**30.3 cm²**"] },
  { q: "Triangle ~PQR~ has ~PQ = 6~ cm, ~PR = 10~ cm and area 15 cm². Find the two possible sizes of angle ~P~.", kind: "sols", v: "P", ans: [30, 150], tol: 0.05, show: "P = 30° or 150°", keys: ["or"], hint: "~{1/2} × 6 × 10 × sin P = 15~", w: ["~30 sin P = 15~, so ~sin P = 0.5~", "**P = 30° or 150°**"] }
], notes: [
  { key: "Area ~= {1/2}ab sin C~" },
  { p: "You need **two sides and the angle between them**." },
  { ex: { q: "Find the area of the triangle.", svg: areaFig, w: ["Area ~= {1/2} × 9 × 6 × sin 40°~", "~= 27 sin 40° = 17.355…~", "**17.4 cm²** (3 s.f.)"] } },
  { ex: { q: "Triangle ~PQR~ has ~PQ = 8~ cm, ~PR = 5~ cm and area ~12~ cm². Find the two possible sizes of angle ~P~.", w: ["~{1/2} × 8 × 5 × sin P = 12~", "~20 sin P = 12~, so ~sin P = 0.6~", "~P = 36.9°~ or ~P = 180° − 36.9° = 143.1°~", "**P = 36.9° or 143.1°**"] } },
  { tip: "The angle must be **between** the two sides you use. Label the triangle first to check." }
] },

{ id: "6.4", title: "Solving triangle problems", keys: "triangle problems bearings which rule", tries: [
  { q: "A boat sails 8 km from ~A~ to ~B~ on a bearing of 070°, then 6 km from ~B~ to ~C~ on a bearing of 160°. Find the distance ~AC~.", kind: "num", ans: 10, tol: 0.05, unit: "km", hint: "The bearing of ~A~ from ~B~ is 250°, so angle ~ABC = 250° − 160° = 90°~.", w: ["Angle ~ABC = 90°~", "~AC² = 8² + 6² = 100~", "**AC = 10 km**"] }
], notes: [
  { p: "Choose the rule from what you know and what you want to find." },
  { table: { head: ["You know", "You want", "Use"], rows: [
    ["two sides and the angle between them", "the third side", "cosine rule"],
    ["all three sides", "an angle", "cosine rule"],
    ["two angles and a side", "another side", "sine rule"],
    ["two sides and a non-included angle", "an angle", "sine rule"],
    ["two sides and the angle between them", "the area", "~{1/2}ab sin C~"]] } },
  { ex: { q: "A ship sails 12 km from ~A~ to ~B~ on a bearing of 040°, then 9 km from ~B~ to ~C~ on a bearing of 110°. Find the distance ~AC~.", svg: bearing, w: ["Angle ~ABC~: the bearing of ~A~ from ~B~ is 220°, so ~ABC = 220° − 110° = 110°~", "~AC² = 12² + 9² − 2 × 12 × 9 × cos 110°~", "~AC² = 225 + 73.87… = 298.87…~", "**AC = 17.3 km** (3 s.f.)"] } },
  { h: "Exact values" },
  { p: "Some questions ask for exact answers. Use these values." },
  { table: { head: ["", "30°", "45°", "60°"], rows: [["sin", "~{1/2}~", "~{1/√2}~", "~{√3/2}~"], ["cos", "~{√3/2}~", "~{1/√2}~", "~{1/2}~"], ["tan", "~{1/√3}~", "1", "~√3~"]] } },
  { tip: "Draw a clear diagram first, with north lines for bearings, and mark every length and angle you know." }
] },

{ id: "6.5", title: "Graphs of sine, cosine and tangent", keys: "trig graphs sin cos tan period", tries: [
  { q: "Write down all the values of ~θ~ between 0° and 360° for which ~cos θ = 0~.", kind: "sols", v: "θ", ans: [90, 270], show: "θ = 90° or 270°", keys: ["or"], hint: "Look at where the graph of ~y = cos θ~ crosses the ~θ~-axis.", w: ["~y = cos θ~ crosses the axis at **90°** and **270°**"] },
  { q: "What is the period of ~y = tan θ~?", kind: "pick", opts: ["90°", "180°", "360°", "720°"], ans: 1, hint: "How far along the ~θ~-axis before the pattern repeats?", w: ["~tan θ~ repeats every **180°**"] }
], notes: [
  { p: "The graphs of ~sin θ~, ~cos θ~ and ~tan θ~ are **periodic**: they repeat the same pattern again and again." },
  { svg: sinG, cap: "~y = sin θ~" },
  { list: ["Repeats every 360° (its **period** is 360°).", "Crosses the ~θ~-axis at …, −180°, 0°, 180°, 360°, …", "Maximum 1, minimum −1."] },
  { svg: cosG, cap: "~y = cos θ~" },
  { list: ["Repeats every 360°.", "Crosses the ~θ~-axis at …, −90°, 90°, 270°, …", "Maximum 1, minimum −1."] },
  { svg: tanG, cap: "~y = tan θ~" },
  { list: ["Repeats every **180°**.", "Crosses the ~θ~-axis at …, −180°, 0°, 180°, 360°, …", "Has asymptotes at ~θ = 90°~, ~270°~, … because ~tan θ = {sin θ/cos θ}~ and ~cos θ = 0~ there.", "Has no maximum or minimum value."] },
  { tip: "Learn the shapes by heart. Use the symmetry of the graphs to find other angles with the same sin, cos or tan." }
] },

{ id: "6.6", title: "Transforming trigonometric graphs", keys: "transform trig graphs stretch translate period", tries: [
  { q: "Answer these without a calculator.", parts: [
    { label: "The period of ~y = cos 4θ~ (in degrees)", kind: "num", ans: 90, unit: "°" },
    { label: "Where ~y = sin(θ − 60°)~ crosses the ~θ~-axis, for ~0° ≤ θ ≤ 360°~: ~θ =~", kind: "sols", v: "θ", ans: [60, 240], keys: ["or"] }],
    hint: "~cos 4θ~: period ~{360°/4}~. ~sin(θ − 60°)~ is ~y = sin θ~ translated 60° to the right.", w: ["Period ~= {360°/4} =~ **90°**", "~sin θ~ crosses at ~0°, 180°, 360°~. Add 60°: **60°, 240°** (420° is too big)"] }
], notes: [
  { p: "The transformations from Chapter 4 work on trig graphs too." },
  { svg: cos3, cap: "~y = 2cos θ~: a vertical stretch, scale factor 2." },
  { svg: sin2, cap: "~y = sin 2θ~: a horizontal stretch, scale factor ~{1/2}~. Its period is 180°." },
  { svg: sinShift, cap: "~y = sin(θ + 90°)~: a translation by ~{{−90°,0}}~. It is the same graph as ~y = cos θ~." },
  { table: { head: ["Graph", "Effect on ~y = sin θ~"], rows: [["~y = a sin θ~", "max and min become ~a~ and ~−a~"], ["~y = sin aθ~", "period becomes ~{360°/a}~"], ["~y = sin θ + a~", "moves up ~a~"], ["~y = sin(θ + a)~", "moves left ~a~°"]] } },
  { ex: { q: "Sketch ~y = cos 3θ~ for ~0° ≤ θ ≤ 360°~. State its period and where it meets the axes.", w: ["Horizontal stretch, scale factor ~{1/3}~: period ~= {360°/3} =~ **120°**", "~y~-axis: ~cos 0 = 1~, so **(0, 1)**", "~θ~-axis: ~3θ = 90°, 270°, 450°, 630°, 810°, 990°~", "**θ = 30°, 90°, 150°, 210°, 270°, 330°**"] } },
  { tip: "~sin 2θ~ is **not** ~2 sin θ~. One squashes the graph sideways; the other stretches it upwards." }
] }
] });
})();
