// Year 9 Summer: Bearings. Style guide: docs/worksheet-style.md
// Diagrams are drawn at the true bearing unless a caption says otherwise.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, dot, path } = window.D;
const PEN = "#1d4ed8", RAD = Math.PI / 180;
const f = v => v.toFixed(1);
// Point at distance d from P on bearing b (screen coordinates, y down).
const go = (P, b, d) => [P[0] + d * Math.sin(b * RAD), P[1] - d * Math.cos(b * RAD)];
const three = b => String(((b % 360) + 360) % 360).padStart(3, "0") + "°";

// North line with an arrowhead and the letter N.
const north = (P, len = 62) => ln(P[0], P[1], P[0], P[1] - len, { w: 1.6 }) +
  path(`M${f(P[0] - 5)},${f(P[1] - len + 9)} L${f(P[0])},${f(P[1] - len)} L${f(P[0] + 5)},${f(P[1] - len + 9)}`, { w: 1.6 }) +
  t(P[0], P[1] - len - 11, "N", { size: 14, b: true });
// Clockwise arc at P from bearing b1 to bearing b2, with a label outside it.
function arcB(P, b1, b2, lab, o = {}) {
  const d = ((b2 - b1) % 360 + 360) % 360, r = o.r || (d < 45 ? 32 : d > 180 ? 30 : 24), s = go(P, b1, r), e = go(P, b2, r);
  let out = `<path d="M${f(s[0])},${f(s[1])} A${r},${r} 0 ${d > 180 ? 1 : 0} 1 ${f(e[0])},${f(e[1])}" fill="none" stroke="${PEN}" stroke-width="1.6"/>`;
  if (lab) { const m = go(P, b1 + d / 2, r + (o.lr || (lab.length > 3 ? 20 : 15)));
    const w = lab.length * 7.5 / 2 + 3; if (b1 % 360 === 0 && m[0] - P[0] < w) m[0] = P[0] + w; if (b2 % 360 === 0 && P[0] - m[0] < w) m[0] = P[0] - w; out += t(m[0], m[1], lab, { size: 14, b: lab === "x" || lab === "?" }); }
  return out;
}
// Fit content to its points.
const fit = (s, pts, label, max, pad = 30) => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad;
  return svg(Math.max(...xs) - x0 + pad, Math.max(...ys) - y0 + pad, `<g transform="translate(${f(-x0)},${f(-y0)})">${s}</g>`, label, max || 240); };

// One bearing from A to B. marks: [[b1, b2, label]] clockwise arcs at A. refs: extra dashed reference bearings (90, 180, 270).
function bfig(b, marks, o = {}) {
  const A = [0, 0], L = o.len || 85, B = go(A, b, L), pts = [A, B, [-100, -88], [100, 100]];
  let s = north(A);
  (o.refs || []).forEach(r => { const E = go(A, r, 60); s += ln(...A, ...E, { w: 1.4, dash: "5 4" }); pts.push(E); });
  s += ln(...A, ...B) + dot(...A) + dot(...B);
  marks.forEach(([b1, b2, lab]) => s += arcB(A, b1, b2, lab));
  const reflex = marks.some(([b1, b2]) => ((b2 - b1) % 360 + 360) % 360 > 180), la = go(A, reflex ? (b + 360) / 2 : b + 180, 16), lb = go(B, b, 14);
  s += t(la[0], la[1], o.A || "A", { size: 15, b: true }) + t(lb[0], lb[1], o.B === undefined ? "B" : o.B, { size: 15, b: true });
  pts.push(la, lb);
  return fit(s, pts, o.label || `Point B on a bearing of ${three(b)} from A.`, o.max || 200, 8);
}
// The compass: N, E, S, W as bearings, with the in-between directions dashed.
function compass() {
  const C = [0, 0], R = 70; let s = "";
  [0, 90, 180, 270].forEach(b => { const E = go(C, b, R); s += ln(...C, ...E); });
  [45, 135, 225, 315].forEach(b => { const E = go(C, b, R * 0.75); s += ln(...C, ...E, { w: 1.4, dash: "5 4" }); const L = go(C, b, R * 0.75 + 20); s += t(L[0], L[1], three(b), { size: 13 }); });
  const lab = [["N", "000°"], ["E", "090°"], ["S", "180°"], ["W", "270°"]];
  lab.forEach(([n, v], i) => { const P = go(C, i * 90, R + 16), Q = i % 2 ? [P[0], P[1] + 17] : go(C, i * 90, R + 34); s += t(P[0], P[1], n, { size: 15, b: true }) + t(Q[0], Q[1], v, { size: 13 }); });
  return fit(s, [[-120, -120], [120, 120]], "A compass: north 000, east 090, south 180, west 270, with 045, 135, 225 and 315 between them.", 260, 4);
}
// Two points, both with north lines, for back bearings.
function back(b, labA, labB, o = {}) {
  const A = [0, 0], B = go(A, b, o.len || 120), pts = [A, B, [0, -75], [B[0], B[1] - 75]];
  let s = north(A) + north(B) + ln(...A, ...B) + dot(...A) + dot(...B);
  if (labA) s += arcB(A, 0, b, labA, { r: 22 });
  if (labB) s += arcB(B, 0, b + 180, labB, { r: 24 });
  const la = go(A, b + 180, 15), lb = go(B, (b + 540) / 2, 16);
  s += t(la[0], la[1], "A", { size: 15, b: true }) + t(lb[0], lb[1], "B", { size: 15, b: true });
  pts.push(la, lb);
  return fit(s, pts, o.label || `B is on a bearing of ${three(b)} from A. Both points have a north line.`, o.max || 240);
}
// A journey P → Q → R with north lines at P and Q.
function journey(b1, d1, b2, d2, o = {}) {
  const P = [0, 0], Q = go(P, b1, d1), R = go(Q, b2, d2), names = o.names || ["P", "Q", "R"];
  let s = north(P) + north(Q) + ln(...P, ...Q) + ln(...Q, ...R) + dot(...P) + dot(...Q) + dot(...R);
  if (o.closed) s += ln(...R, ...P, { w: 1.4, dash: "5 4" });
  s += arcB(P, 0, b1, o.l1 === undefined ? three(b1) : o.l1, { r: 22 });
  if (o.l2 !== "") s += arcB(Q, 0, b2, o.l2 || three(b2), { r: 30 });
  (o.at || []).forEach(([b1q, b2q, lab]) => s += arcB(Q, b1q, b2q, lab, { r: 18, lr: 16 }));
  const lp = go(P, b1 + 180, 15), lq = go(Q, (b1 + 540) / 2, 16), lr = go(R, b2, 15);
  s += t(lp[0], lp[1], names[0], { size: 15, b: true }) + t(lq[0], lq[1], names[1], { size: 15, b: true }) + t(lr[0], lr[1], names[2], { size: 15, b: true });
  return fit(s, [P, Q, R, [0, -75], [Q[0], Q[1] - 75], lp, lq, lr], o.label || "A journey with north lines at each turning point.", o.max || 260);
}
// Space to draw a bearing: a point with a north line inside a box.
function drawSpace(name) {
  const W = 300, H = 220, A = [150, 120];
  const s = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="#000" stroke-width="1.2"/>` + north(A) + dot(...A) + t(A[0] - 14, A[1] + 12, name, { size: 15, b: true });
  return svg(W, H, s, `A box to draw in, with point ${name} and a north line.`, 300);
}
// Answer for a drawing question.
const drawAns = (b, name, end = "") => bfig(b, [[0, b, three(b)]], { A: name, B: end, len: 90, label: `A line from ${name} on a bearing of ${three(b)}.` });

NOTES.U525 = {
  notes: [
    { h: "What is a bearing?" },
    { p: "A **bearing** is a direction given as an angle. Ships, planes and walkers use bearings to say exactly which way to go." },
    { key: ["1. Measure from north.", "2. Measure clockwise.", "3. Write three figures: 045°, not 45°."] },
    { svg: compass(), cap: "North is 000°. Turning clockwise: east 090°, south 180°, west 270°." },
    { h: "The bearing of B from A" },
    { p: "The word **from** tells you where to stand. For the bearing of B **from A**, stand at A, face north, then turn clockwise until you face B." },
    { svg: bfig(60, [[0, 60, "060°"]]), cap: "The bearing of B from A is 060°." },
    { ex: { q: "Find the bearing of B from A.", svg: bfig(320, [[320, 360, "40°"]], { label: "B is 40 degrees anticlockwise from north at A." }), w: ["The 40° is measured anticlockwise, so take it away from 360°", "360 − 40 **= 320°**"] } },
    { ex: { q: "Find the bearing of B from A.", svg: bfig(215, [[180, 215, "35°"]], { refs: [180], label: "B is 35 degrees past south, clockwise, from A." }), w: ["South is 180°. B is a further 35° clockwise", "180 + 35 **= 215°**"] } },
    { h: "Drawing a bearing" },
    { steps: ["Mark the point and draw a north line through it.", "Put the centre of the protractor on the point, with 0° on the north line.", "Count clockwise round to the bearing and make a mark. For a bearing over 180°, measure 360° − bearing anticlockwise instead.", "Join the point to your mark. Use the scale to make it the right length."] },
    { ex: { q: "Draw a bearing of 250° from P.", svg: drawAns(250, "P"), w: ["250° is more than 180°, so measure 360 − 250 = 110° anticlockwise from north", "**The line points west-south-west**"] } },
    { tip: "Two common mistakes: measuring anticlockwise, and forgetting the zero. A bearing of 50° is written 050°." }
  ],
  sheet: {
    title: "Measuring and Drawing Bearings",
    intro: "Diagrams in Section B are not drawn accurately. Use a protractor in Section C.",
    toolkit: ["From north      Clockwise      Three figures", "N 000°      E 090°      S 180°      W 270°"],
    sections: [
      { name: "Section A – Fluency", note: "Write each direction as a three-figure bearing.", cols: true, qs: [
        { q: "East", a: "090°" },
        { q: "South", a: "180°" },
        { q: "West", a: "270°" },
        { q: "North-east", a: "045°" },
        { q: "South-east", a: "135°" },
        { q: "North-west", a: "315°" }
      ] },
      { name: "Section B – Read the bearing", note: "Find the bearing of B from A.", cols: true, qs: [
        { q: "", svg: bfig(72, [[0, 72, "72°"]]), a: "072°" },
        { q: "", svg: bfig(325, [[325, 360, "35°"]]), a: "325°", w: ["360 − 35"] },
        { q: "", svg: bfig(220, [[180, 220, "40°"]], { refs: [180] }), a: "220°", w: ["180 + 40"] },
        { q: "", svg: bfig(145, [[145, 180, "35°"]], { refs: [180] }), a: "145°", w: ["180 − 35"] },
        { q: "", svg: bfig(125, [[90, 125, "35°"]], { refs: [90] }), a: "125°", w: ["90 + 35"] },
        { q: "", svg: bfig(300, [[270, 300, "30°"]], { refs: [270] }), a: "300°", w: ["270 + 30"] }
      ] },
      { name: "Section C – Drawing bearings", note: "Use a protractor and a ruler.", qs: [
        { q: "Draw a line 6 cm long from A on a bearing of 065°. Label the end B.", svg: drawSpace("A"), a: "See the diagram", w: ["Measure 65° clockwise from north"], asvg: drawAns(65, "A", "B") },
        { q: "Draw a line 5 cm long from P on a bearing of 300°. Label the end Q.", svg: drawSpace("P"), a: "See the diagram", w: ["Measure 360 − 300 = 60° anticlockwise from north"], asvg: drawAns(300, "P", "Q") }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "A walker faces south-west. She turns 90° clockwise. What bearing is she facing now?", a: "315°", w: ["South-west is 225°", "225 + 90"] },
        { q: "Find the bearing of B from A and the bearing of C from A.", svg: (() => {
            const A = [0, 0], B = go(A, 50, 95), C = go(A, 125, 95);
            let s = north(A) + ln(...A, ...B) + ln(...A, ...C) + dot(...A) + dot(...B) + dot(...C) + arcB(A, 0, 50, "50°", { r: 22 }) + arcB(A, 50, 125, "75°", { r: 34 });
            const lb = go(B, 50, 14), lc = go(C, 125, 14);
            s += t(-12, 10, "A", { size: 15, b: true }) + t(lb[0], lb[1], "B", { size: 15, b: true }) + t(lc[0], lc[1], "C", { size: 15, b: true });
            return fit(s, [A, B, C, [0, -75], lb, lc, [-14, 12]], "From A, B is 50 degrees clockwise from north, and C is a further 75 degrees clockwise from B.", 220);
          })(), a: "B: 050°, C: 125°", w: ["C from A: 50 + 75 = 125"] },
        { q: "Which compass direction (N, NE, E, SE, S, SW, W or NW) is closest to a bearing of 300°?", a: "North-west", w: ["NW is 315° and W is 270°. 300° is closer to 315°"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the bearing of B from A.", svg: bfig(320, [[320, 360, "40°"]]), lines: ["The bearing is 040°."], a: "320°", w: ["The 40° is measured anticlockwise. Bearings go clockwise: 360 − 40"] },
        { q: "Write due east as a bearing.", lines: ["90°"], a: "090°", w: ["Bearings always have three figures"] }
      ] }
    ],
    ext: { qs: [
      { q: "A is 4 km due north of B. C is 4 km due east of B. Find the bearing of C from A.", a: "135°", w: ["Triangle ABC has a right angle at B and AB = BC, so angle BAC = 45°", "From north at A, turn clockwise 180° − 45°"] },
      { q: "Find the smaller angle between a bearing of 035° and a bearing of 310°.", a: "85°", w: ["310 − 35 = 275°, the larger angle", "360 − 275"] },
      { q: "The hour hand of a clock points at the 4. With 12 as north, what bearing is the hand on?", a: "120°", w: ["Each hour is 360 ÷ 12 = 30°", "4 × 30"] }
    ] }
  }
};

NOTES.U107 = {
  notes: [
    { h: "Back bearings" },
    { p: "If you know the bearing of B from A, then the bearing of A from B points the opposite way. Opposite directions are 180° apart." },
    { svg: back(70, "070°", "250°"), cap: "B from A is 070°. A from B is 070 + 180 = 250°." },
    { key: ["Bearing of A from B = bearing of B from A ± 180°", "Add 180° if the bearing is less than 180°.", "Subtract 180° if it is 180° or more."] },
    { ex: { q: "The bearing of B from A is 125°. Find the bearing of A from B.", w: ["125 is less than 180, so add", "125 + 180 **= 305°**"] } },
    { ex: { q: "The bearing of B from A is 290°. Find the bearing of A from B.", w: ["290 is more than 180, so subtract", "290 − 180 **= 110°**"] } },
    { h: "Using angle facts" },
    { p: "All north lines are **parallel**, so alternate, corresponding and co-interior angles all work with bearings." },
    { ex: { q: "A ship sails from P to Q on a bearing of 050°, then from Q to R on a bearing of 140°. Find angle PQR.", svg: journey(50, 110, 140, 90, { at: [[140, 230, "?"]] }), w: ["Bearing of P from Q = 050 + 180 = 230°", "Angle PQR = 230 − 140 **= 90°**"] } },
    { h: "Turning" },
    { ex: { q: "A plane flies on a bearing of 300°. It turns 90° clockwise. Find its new bearing.", w: ["300 + 90 = 390", "Go past 360, so take 360 off: **030°**"] } },
    { tip: "A bearing is always from 000° up to 360°. If you get more than 360°, subtract 360°. If you get a negative, add 360°." }
  ],
  sheet: {
    title: "Calculating Bearings",
    intro: "Diagrams are not drawn accurately. Give every bearing with three figures.",
    toolkit: ["Back bearing = bearing ± 180°", "North lines are parallel: use alternate and co-interior angles"],
    sections: [
      { name: "Section A – Fluency", note: "The bearing of B from A is given. Find the bearing of A from B.", cols: true, qs: [
        { q: "040°", a: "220°" },
        { q: "125°", a: "305°" },
        { q: "200°", a: "020°" },
        { q: "290°", a: "110°" },
        { q: "180°", a: "000°" },
        { q: "315°", a: "135°" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Bearing of B from A", "Bearing of A from B"], rows: [
        { cells: ["065°", null], ans: [null, "245°"] },
        { cells: [null, "330°"], ans: ["150°", null] },
        { cells: ["172°", null], ans: [null, "352°"] },
        { cells: [null, "008°"], ans: ["188°", null] },
        { cells: ["243°", null], ans: [null, "063°"] },
        { cells: [null, "270°"], ans: ["090°", null] }
      ] } },
      { name: "Section C – Problems", qs: [
        { q: "Find the bearing of A from B.", svg: back(58, "58°", "?"), a: "238°", w: ["58 + 180"] },
        { q: "A ship sails from P to Q on a bearing of 060°, then from Q to R on a bearing of 170°. Find angle PQR.", svg: journey(60, 110, 170, 90, { at: [[170, 240, "?"]] }), a: "70°", w: ["Bearing of P from Q = 060 + 180 = 240°", "240 − 170"] },
        { q: "A ship sails on a bearing of 075°. It turns 120° clockwise. Find its new bearing.", a: "195°", w: ["075 + 120"] },
        { q: "A plane flies on a bearing of 330°. It turns 50° clockwise. Find its new bearing.", a: "020°", w: ["330 + 50 = 380", "380 − 360"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "The bearing of B from A is 040°. Angle ABC = 100°. Find the bearing of C from B.", svg: journey(40, 110, 120, 90, { names: ["A", "B", "C"], l2: "", at: [[120, 220, "100°"]], label: "A to B on a bearing of 040 degrees, then B to C, with angle ABC 100 degrees." }), a: "120°", w: ["Bearing of A from B = 040 + 180 = 220°", "220 − 100"] },
        { q: "The bearing of a lighthouse from a boat is 215°. Find the bearing of the boat from the lighthouse.", a: "035°", w: ["215 − 180"] },
        { q: "B is due east of A. C is due south of B, and BC = AB. Find the bearing of C from A.", a: "135°", w: ["Sketch it: triangle ABC has a right angle at B and two equal sides", "Angle BAC = 45°", "090 + 45"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "The bearing of B from A is 230°. Find the bearing of A from B.", lines: ["230 + 180 = 410°"], a: "050°", w: ["230 is more than 180, so subtract: 230 − 180"] },
        { q: "A ship on a bearing of 040° turns 90° anticlockwise. Find its new bearing.", lines: ["040 − 90 = −50°"], a: "310°", w: ["A bearing can't be negative: −50 + 360"] }
      ] }
    ],
    ext: { qs: [
      { q: "The bearing of Y from X is three times the bearing of X from Y. Find both bearings.", a: "X from Y: 090°, Y from X: 270°", w: ["Let X from Y = b. Then Y from X = b + 180", "3b = b + 180, so b = 90"] },
      { q: "A ship sails 5 km due east, then 5 km due north. On what bearing must it sail to go straight back to the start?", a: "225°", w: ["The ship is now north-east of the start (045°)", "045 + 180"] },
      { q: "Show that if the bearing of B from A is less than 180°, the bearing of A from B is 180° more.", a: "Shown", w: ["Call the bearing of B from A b. North lines at A and B are parallel", "The angle between the south line at B and BA is also b (alternate angles)", "So from north at B, clockwise: 180 + b"] }
    ] }
  }
};
})();
