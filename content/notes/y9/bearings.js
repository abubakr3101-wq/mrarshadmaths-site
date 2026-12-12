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
  if (lab) { const ref = x => ((x % 360) + 360) % 90 === 0; let m;
    if (d < 30 && !o.lr && (ref(b1) || ref(b2))) m = go(P, ref(b1) ? b2 + 16 : b1 - 16, r + 12);
    else { m = go(P, b1 + d / 2, r + (o.lr || (lab.length > 3 ? 20 : 15)));
      const w = lab.length * 7.5 / 2 + 3; if (b1 % 360 === 0 && m[0] - P[0] < w) m[0] = P[0] + w; if (b2 % 360 === 0 && P[0] - m[0] < w) m[0] = P[0] - w; if (b1 === 180 && P[0] - m[0] < w) m[0] = P[0] - w; if (b2 === 180 && m[0] - P[0] < w) m[0] = P[0] + w; }
    out += t(m[0], m[1], lab, { size: 14, b: lab === "x" || lab === "?" }).replace("<text ", '<text stroke="#fff" stroke-width="4" paint-order="stroke" '); }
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
  const reflex = marks.some(([b1, b2]) => ((b2 - b1) % 360 + 360) % 360 > 180), la = go(A, reflex ? (b + 360) / 2 : b + 180, o.laD || 16), lb = go(B, b, 14);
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
const drawAns = (b, name, end = "") => bfig(b, [[0, b, three(b)]], { A: name, B: end, len: 90, laD: b > 300 ? 42 : 16, label: `A line from ${name} on a bearing of ${three(b)}.` });

// A map: a centre place with a north line, and places at exact bearings from it.
function placeMap(centre, places, label) {
  const C = [0, 0]; let s = north(C, 52) + dot(...C, { r: 5 }) + t(C[0] + 4, C[1] + 18, centre, { size: 14, b: true, a: "start" });
  const pts = [C, [0, -70]];
  places.forEach(([b, d, name]) => { const P = go(C, b, d), L = [P[0], P[1] + (b > 90 && b < 270 ? 17 : -14)]; s += dot(...P) + t(L[0], L[1], name, { size: 14 }); pts.push(P, [L[0] - name.length * 4.2, L[1]], [L[0] + name.length * 4.2, L[1]]); });
  return fit(s, pts, label || `A map. ${places.map(([b, , n]) => `${n} is on a bearing of ${three(b)} from the ${centre.toLowerCase()}`).join(". ")}.`, 330, 22);
}
// A square-grid map with a north arrow. pts: [[name, col, row]].
function gridMap(c, r, pts, label, o = {}) {
  const S = 34; let s = "";
  for (let i = 0; i <= c; i++) s += ln(i * S, 0, i * S, r * S, { w: 0.8, c: "#9a9a9a" });
  for (let j = 0; j <= r; j++) s += ln(0, j * S, c * S, j * S, { w: 0.8, c: "#9a9a9a" });
  const N = [c * S + 26, 60]; s += north(N, 44);
  pts.forEach(([n, x, y, dx = 11, dy = -11]) => { s += dot(x * S, y * S, { r: 4.5 }) + t(x * S + dx, y * S + dy, n, { size: 15, b: true }); });
  (o.lines || []).forEach(([p, q]) => { const P = pts.find(z => z[0] === p), Q = pts.find(z => z[0] === q); s += ln(P[1] * S, P[2] * S, Q[1] * S, Q[2] * S, { w: 1.6, dash: "6 4" }); });
  return svg(c * S + 46, r * S + 30, `<g transform="translate(1,26)">${s}</g>`, label, o.max || 330);
}
// A bearing and its back bearing. At A: clockwise angle from north. At B: the angle from BA anticlockwise to north.
function backAnti(b, labA, labB, names = ["A", "B"], o = {}) {
  const A = [0, 0], B = go(A, b, o.len || 130), pts = [A, B, [0, -75], [B[0], B[1] - 75]];
  let s = north(A) + north(B) + ln(...A, ...B) + dot(...A) + dot(...B);
  if (labA) s += arcB(A, 0, b, labA, { r: 22 });
  if (labB) s += arcB(B, b + 180, 360, labB, { r: 26 });
  const la = go(A, b + 180, 16), lb = go(B, b, 16);
  s += t(la[0], la[1], names[0], { size: 15, b: true }) + t(lb[0], lb[1], names[1], { size: 15, b: true });
  pts.push(la, lb);
  return fit(s, pts, o.label || `${names[1]} is on a bearing of ${three(b)} from ${names[0]}. Both points have a north line.`, o.max || 250);
}
// A route through several points, with a north line at each. bs: bearing of each leg, ds: lengths.
// arcs: [[point index, from bearing, to bearing (clockwise), label]].
function route(bs, ds, arcs, o = {}) {
  const P = [[0, 0]]; bs.forEach((b, i) => P.push(go(P[i], b, ds[i])));
  const names = o.names || ["A", "B", "C", "D", "E"].slice(0, P.length);
  let s = ""; const pts = [];
  P.forEach((Q, i) => { if ((i < P.length - 1 || o.lastNorth) && !(o.noNorth || []).includes(i)) { s += north(Q, 56); pts.push([Q[0], Q[1] - 70]); } });
  bs.forEach((b, i) => s += ln(...P[i], ...P[i + 1]));
  P.forEach(Q => { s += dot(...Q); pts.push(Q); });
  (o.back || []).forEach(([i, j]) => s += ln(...P[i], ...P[j], { w: 1.4, dash: "6 4" }));
  arcs.forEach(([i, b1, b2, lab, r]) => s += arcB(P[i], b1, b2, lab, { r: r || 24 }));
  (o.side || []).forEach(([i, lab, dx, dy]) => { const m = [(P[i][0] + P[i + 1][0]) / 2 + dx, (P[i][1] + P[i + 1][1]) / 2 + dy]; s += t(m[0], m[1], lab, { size: 14 }); pts.push(m); });
  P.forEach((Q, i) => { const off = (o.nameAt || [])[i] || [-14, 14]; s += t(Q[0] + off[0], Q[1] + off[1], names[i], { size: 15, b: true }); pts.push([Q[0] + off[0], Q[1] + off[1]]); });
  return fit(s, pts, o.label || "A route with a north line at each point.", o.max || 320, 24).replace('class="dg"', 'class="dg big"');
}
// A bearing for measuring: accurate, no angle marked.
const meas = (b, A = "A", B = "B") => bfig(b, [], { A, B, len: 105, max: 230, label: `Point ${B} from point ${A}, drawn accurately, with a north line at ${A}. Measure the bearing.` }).replace('class="dg"', 'class="dg big"');

const townMap = placeMap("Town", [[0, 105, "Farm"], [45, 110, "Church"], [90, 115, "Lake"], [135, 100, "Mill"], [180, 95, "Harbour"], [225, 110, "Castle"], [270, 115, "Wood"], [315, 100, "School"]]);
const notesMap = placeMap("Village", [[0, 95, "Tower"], [90, 110, "Cafe"], [180, 90, "Bridge"], [270, 110, "Campsite"], [45, 100, "Pond"]]);
const gridNotes = gridMap(6, 4, [["A", 1, 3], ["B", 5, 3], ["C", 1, 1]], "A grid map. B is 4 squares due east of A. C is 2 squares due north of A.");
const gridSheet = gridMap(7, 5, [["P", 1, 4], ["Q", 5, 4], ["R", 5, 0], ["S", 1, 0], ["T", 3, 4]], "A grid map. Q is due east of P. T is between P and Q. R is due north of Q. S is due north of P and due west of R.");

NOTES.U525 = {
  notes: [
    { h: "1. Bearings on a map" },
    { p: "A **bearing** is a direction given as an angle." },
    { key: ["1. Measure from north.", "2. Measure clockwise.", "3. Write three figures: 045°, not 45°."] },
    { svg: compass(), cap: "North is 000°. Turning clockwise: east 090°, south 180°, west 270°." },
    { ex: { q: "Which place is on a bearing of 090° from the village? Which place is on a bearing of 045°?", svg: notesMap, w: ["090° is due east: **the Cafe**", "045° is halfway between north and east: **the Pond**"] } },
    { h: "2. Measuring a bearing from 000° to 090°" },
    { p: "The word **from** tells you where to stand. For the bearing of B **from A**, put the centre of the protractor on A, with 0° on the north line, and count clockwise to B." },
    { ex: { q: "Work out the bearing of B from A.", svg: bfig(80, [[0, 80, "80°"]], { label: "B is 80 degrees clockwise from north at A." }), w: ["Measure clockwise from north: the protractor reads 80°", "Write it with three figures: **080°**"] } },
    { h: "3. Measuring a bearing from 180° to 270°" },
    { p: "A protractor only goes up to 180°. Measure the angle past **south**, then add 180°." },
    { ex: { q: "Work out the bearing of Q from P.", svg: bfig(198, [[180, 198, "18°"]], { A: "P", B: "Q", refs: [180], label: "Q is 18 degrees clockwise past south from P." }), w: ["South is 180°. The angle past south measures 18°", "180 + 18 **= 198°**"] } },
    { h: "4. Drawing a bearing from 090° to 180°" },
    { steps: ["Draw a north line through the point.", "Put the centre of the protractor on the point, with 0° on the north line.", "Count clockwise round to the bearing and make a mark.", "Join the point to your mark with a ruler."] },
    { ex: { q: "Draw a bearing of 150° from A.", svg: drawAns(150, "A"), w: ["Measure 150° clockwise from north", "The line points south-east, a little closer to south"] } },
    { h: "5. Drawing a bearing greater than 270°" },
    { p: "For a bearing over 270°, take it away from 360° and measure that many degrees **anticlockwise** from north." },
    { ex: { q: "A boat sails from A on a bearing of 305°. Draw the bearing.", svg: bfig(305, [[305, 360, "55°"]], { A: "A", B: "", label: "A line from A at 55 degrees anticlockwise from north, a bearing of 305 degrees." }), w: ["360 − 305 = 55", "Measure 55° anticlockwise from north"] } },
    { h: "6. Bearings between points on a grid" },
    { p: "On a map with north going up the page: due east is 090°, due south is 180°, due west is 270° and due north is 000°." },
    { ex: { q: "Work out the bearing of (a) B from A (b) A from B (c) A from C.", svg: gridNotes, w: ["(a) Stand at A: B is due east, **090°**", "(b) Stand at B: A is due west, **270°**", "(c) Stand at C: A is due south, **180°**"] } },
    { tip: "Read the question carefully: the bearing of A from B and the bearing of B from A are different. Stand at the point after the word from." }
  ],
  sheet: {
    title: "Measuring and Drawing Bearings",
    intro: "Diagrams in Sections B and C are drawn accurately. You need a protractor and a ruler.",
    toolkit: ["From north      Clockwise      Three figures", "N 000°      E 090°      S 180°      W 270°"],
    sections: [
      { name: "Section A – Bearings on a map", note: "Use the map.", svg: townMap, cols: 2, qs: [
        { q: "Which place is on a bearing of 045° from the town?", a: "Church" },
        { q: "Which place is on a bearing of 270° from the town?", a: "Wood" },
        { q: "Which place is on a bearing of 135° from the town?", a: "Mill" },
        { q: "Which place is on a bearing of 180° from the town?", a: "Harbour" },
        { q: "Write the bearing of the Castle from the town.", a: "225°" },
        { q: "Write the bearing of the School from the town.", a: "315°" }
      ] },
      { name: "Section B – Measure bearings from 000° to 090°", note: "Measure the bearing of B from A.", cols: 2, qs: [
        { q: "", svg: meas(35), a: "035°", w: ["Measure clockwise from north"] },
        { q: "", svg: meas(72), a: "072°", w: ["Measure clockwise from north"] }
      ] },
      { name: "Section C – Measure bearings from 180° to 270°", note: "Measure the bearing of B from A.", cols: 2, qs: [
        { q: "", svg: meas(206), a: "206°", w: ["26° past south", "180 + 26"] },
        { q: "", svg: meas(247), a: "247°", w: ["67° past south", "180 + 67"] }
      ] },
      { name: "Section D – Drawing bearings", note: "Use a protractor and a ruler.", cols: 2, qs: [
        { q: "Draw a bearing of 120° from A.", svg: drawSpace("A"), a: "See the diagram", w: ["Measure 120° clockwise from north"], asvg: drawAns(120, "A") },
        { q: "Draw a bearing of 165° from B.", svg: drawSpace("B"), a: "See the diagram", w: ["Measure 165° clockwise from north"], asvg: drawAns(165, "B") },
        { q: "A boat sails from C on a bearing of 320°. Draw the bearing.", svg: drawSpace("C"), a: "See the diagram", w: ["360 − 320 = 40", "Measure 40° anticlockwise from north"], asvg: drawAns(320, "C") },
        { q: "A plane flies from D on a bearing of 285°. Draw the bearing.", svg: drawSpace("D"), a: "See the diagram", w: ["360 − 285 = 75", "Measure 75° anticlockwise from north"], asvg: drawAns(285, "D") }
      ] },
      { name: "Section E – Bearings on a grid", note: "North is straight up the page. Complete the table.", svg: gridSheet, table: { head: ["Bearing of", "Answer"], rows: [
        { cells: ["Q from P", null], ans: [null, "090°"] },
        { cells: ["P from Q", null], ans: [null, "270°"] },
        { cells: ["R from Q", null], ans: [null, "000°"] },
        { cells: ["Q from R", null], ans: [null, "180°"] },
        { cells: ["S from R", null], ans: [null, "270°"] },
        { cells: ["P from S", null], ans: [null, "180°"] }
      ] } },
      { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the bearing of B from A.", svg: meas(230), lines: ["I measured 130° from north, so the bearing is 130°."], a: "230°", w: ["The 130° was measured anticlockwise. Bearings go clockwise", "360 − 130 = 230"] },
        { q: "Write due west as a bearing.", lines: ["090°"], a: "270°", w: ["090° is due east. Due west is three right angles clockwise from north"] },
        { q: "A is due south of B. Write the bearing of A from B.", lines: ["000°, because A and B are in a straight line north to south."], a: "180°", w: ["Stand at B and face A: you face south"] }
      ] }
    ],
    ext: { qs: [
      { q: "On the grid, find the bearing of R from P, and the bearing of P from R.", svg: gridMap(7, 5, [["P", 1, 4, -13, 13], ["R", 5, 0]], "A grid map. R is 4 squares east and 4 squares north of P, joined by a dashed line.", { lines: [["P", "R"]] }), a: "R from P: 045°, P from R: 225°", w: ["R is 4 right and 4 up from P, so the line cuts each square corner to corner: halfway between north and east", "From R, P is halfway between south and west: 180 + 45"] },
      { q: "A is 4 km due north of B. C is 4 km due east of B. Find the bearing of C from A.", svg: (() => {
          const S = 36, A = [0, 0], B = [0, 4 * S], C = [4 * S, 4 * S];
          let s = north(A, 50) + ln(...A, ...B) + ln(...B, ...C) + ln(...A, ...C, { dash: "6 4", w: 1.6 }) + dot(...A) + dot(...B) + dot(...C) + window.D.rightAngle(B[0], B[1], [0, -1], [1, 0], 11);
          s += t(-14, 0, "A", { size: 15, b: true }) + t(-14, B[1] + 6, "B", { size: 15, b: true }) + t(C[0] + 14, C[1] + 6, "C", { size: 15, b: true }) + t(-30, 2 * S, "4 km", { size: 14 }) + t(2 * S, B[1] + 18, "4 km", { size: 14 });
          return fit(s, [A, B, C, [0, -64], [-44, 0], [C[0] + 24, C[1] + 22]], "A right-angled triangle. A is 4 km north of B, C is 4 km east of B. A has a north line.", 280, 14).replace('class="dg"', 'class="dg big"');
        })(), a: "135°", w: ["AB = BC and angle B = 90°, so angle BAC = (180 − 90) ÷ 2 = 45°", "From north at A, turn clockwise 180° − 45°"] },
      { q: "Two boats leave a port, one on a bearing of 035° and the other on a bearing of 310°. Find the smaller angle between their paths.", svg: (() => {
          const O = [0, 0], P = go(O, 35, 120), Q = go(O, 310, 120), lp = go(O, 35, 140), lq = go(O, 310, 140), lx = go(O, 336, 58);
          let s = north(O, 80) + ln(...O, ...P) + ln(...O, ...Q) + dot(...O) + arcB(O, 310, 35, "", { r: 40 });
          s += t(lp[0], lp[1], "035°", { size: 14 }) + t(lq[0], lq[1], "310°", { size: 14 }) + t(lx[0], lx[1], "?", { size: 15, b: true }) + t(0, 18, "Port", { size: 14, b: true });
          return fit(s, [O, P, Q, lp, lq, [0, -94], [0, 26]], "Two paths from a port on bearings of 035 and 310 degrees, with the angle between them marked with a question mark.", 280, 20).replace('class="dg"', 'class="dg big"');
        })(), a: "85°", w: ["The 310° path is 360 − 310 = 50° anticlockwise from north", "50 + 35"] }
    ] }
  }
};

NOTES.U107 = {
  notes: [
    { h: "1. Angles that add up to 360°" },
    { p: "If the angle is marked **anticlockwise** from north, take it away from 360°. The angles round a point add up to 360°." },
    { ex: { q: "Work out the bearing of B from A.", svg: bfig(222, [[222, 360, "138°"]], { label: "B is 138 degrees anticlockwise from north at A." }), w: ["Angles around a point add up to 360°", "360 − 138 **= 222°**"] } },
    { h: "2. Adding or subtracting from 90°" },
    { p: "East is 090°. If the angle is marked from the east line, add it (past east) or subtract it (before east)." },
    { ex: { q: "Work out the bearing of B from A.", svg: bfig(124, [[90, 124, "34°"]], { refs: [90], label: "B is 34 degrees clockwise past east from A." }), w: ["East is 090°. B is 34° further clockwise", "90 + 34 **= 124°**"] } },
    { ex: { q: "Work out the bearing of B from A.", svg: bfig(61, [[61, 90, "29°"]], { refs: [90], label: "B is 29 degrees before east, measured from the east line at A." }), w: ["B is 29° before east", "90 − 29 **= 061°**"] } },
    { h: "3. Adding or subtracting from 180°" },
    { ex: { q: "Work out the bearing of B from A.", svg: bfig(158, [[158, 180, "22°"]], { refs: [180], label: "B is 22 degrees before south, measured from the south line at A." }), w: ["South is 180°. B is 22° before south", "180 − 22 **= 158°**"] } },
    { h: "4. A bearing and its back bearing" },
    { p: "All north lines are **parallel**. The angles marked at A and B in the diagram are co-interior, so they add up to 180°." },
    { ex: { q: "Write down the bearing of B from A and the bearing of A from B.", svg: backAnti(112, "112°", "68°"), w: ["B from A: measured clockwise from north at A, **112°**", "A from B: the 68° is anticlockwise from north at B, so 360 − 68 **= 292°**"] } },
    { h: "5. Calculating a back bearing" },
    { key: ["The bearing of A from B is 180° different from the bearing of B from A.", "Less than 180°: add 180°.", "180° or more: subtract 180°."] },
    { ex: { q: "The bearing of B from A is 125°. Find the bearing of A from B.", w: ["125 is less than 180, so add", "125 + 180 **= 305°**"] } },
    { ex: { q: "The bearing of B from A is 290°. Find the bearing of A from B.", w: ["290 is more than 180, so subtract", "290 − 180 **= 110°**"] } },
    { h: "6. Using co-interior angles more than once" },
    { ex: { q: "The bearing of B from A is 130°. Angle ABC = 80° and angle BCD = 110°. Work out the bearing of D from C.", svg: route([130, 30, 100], [110, 105, 105], [[0, 0, 130, "130°"], [1, 310, 30, "80°", 26], [2, 100, 210, "110°", 22]], { nameAt: [[-14, 14], [-4, 20], [-16, -6], [8, 18]], label: "A route A to B to C to D. B from A is 130 degrees. Angle ABC is 80 degrees. Angle BCD is 110 degrees. Each point has a north line." }), w: ["At B: angle between north and BA = 180 − 130 = 50° (co-interior)", "Bearing of C from B = 80 − 50 = 030°", "At C: angle between north and CB = 180 − 30 = 150° (co-interior)", "Bearing of D from C = 360 − 150 − 110 **= 100°**"] } },
    { tip: "A bearing is always from 000° up to 360°. If you get more than 360°, subtract 360°. If you get a negative, add 360°." }
  ],
  sheet: {
    title: "Calculating Bearings",
    intro: "Diagrams are not drawn accurately. Give every bearing with three figures.",
    toolkit: ["Angles around a point: 360°      East 090°      South 180°", "Back bearing = bearing ± 180°      North lines are parallel: co-interior angles add up to 180°"],
    sections: [
      { name: "Section A – Angles that add up to 360°", note: "Work out the bearing of B from A.", cols: 2, qs: [
        { q: "", svg: bfig(213, [[213, 360, "147°"]]), a: "213°", w: ["360 − 147"] },
        { q: "", svg: bfig(281, [[281, 360, "79°"]]), a: "281°", w: ["360 − 79"] },
        { q: "", svg: bfig(334, [[334, 360, "26°"]]), a: "334°", w: ["360 − 26"] },
        { q: "", svg: bfig(196, [[196, 360, "164°"]]), a: "196°", w: ["360 − 164"] }
      ] },
      { name: "Section B – Adding or subtracting from 90°", note: "Work out the bearing of B from A.", cols: 2, qs: [
        { q: "", svg: bfig(118, [[90, 118, "28°"]], { refs: [90] }), a: "118°", w: ["90 + 28"] },
        { q: "", svg: bfig(64, [[64, 90, "26°"]], { refs: [90] }), a: "064°", w: ["90 − 26"] },
        { q: "", svg: bfig(153, [[90, 153, "63°"]], { refs: [90] }), a: "153°", w: ["90 + 63"] },
        { q: "", svg: bfig(17, [[17, 90, "73°"]], { refs: [90] }), a: "017°", w: ["90 − 73"] }
      ] },
      { name: "Section C – Adding or subtracting from 180°", note: "Work out the bearing of B from A.", cols: 2, qs: [
        { q: "", svg: bfig(167, [[167, 180, "13°"]], { refs: [180] }), a: "167°", w: ["180 − 13"] },
        { q: "", svg: bfig(232, [[180, 232, "52°"]], { refs: [180] }), a: "232°", w: ["180 + 52"] },
        { q: "", svg: bfig(141, [[141, 180, "39°"]], { refs: [180] }), a: "141°", w: ["180 − 39"] },
        { q: "", svg: bfig(205, [[180, 205, "25°"]], { refs: [180] }), a: "205°", w: ["180 + 25"] }
      ] },
      { name: "Section D – A bearing and its back bearing", note: "Write down the bearing of B from A and the bearing of A from B.", cols: 2, qs: [
        { q: "", svg: backAnti(115, "115°", "65°"), a: "115° and 295°", w: ["A from B: 360 − 65"] },
        { q: "", svg: backAnti(59, "59°", "121°"), a: "059° and 239°", w: ["A from B: 360 − 121"] }
      ] },
      { name: "Section E – Calculating back bearings", table: { head: ["Bearing of B from A", "Bearing of A from B"], rows: [
        { cells: ["065°", null], ans: [null, "245°"] },
        { cells: ["122°", null], ans: [null, "302°"] },
        { cells: ["243°", null], ans: [null, "063°"] },
        { cells: ["317°", null], ans: [null, "137°"] },
        { cells: [null, "330°"], ans: ["150°", null] },
        { cells: [null, "008°"], ans: ["188°", null] }
      ] } },
      { name: "Section F – Co-interior angles more than once", note: "Work out the bearing of D from C.", qs: [
        { q: "The bearing of B from A is 120°. Angle ABC = 75° and angle BCD = 115°.", svg: route([120, 15, 80], [110, 105, 105], [[0, 0, 120, "120°"], [1, 300, 15, "75°", 26], [2, 80, 195, "115°", 22]], { nameAt: [[-14, 14], [-2, 20], [-16, -6], [8, 18]], label: "A route A to B to C to D. B from A is 120 degrees. Angle ABC is 75 degrees. Angle BCD is 115 degrees." }), a: "080°", w: ["At B: 180 − 120 = 60° (co-interior)", "C from B: 75 − 60 = 15°", "At C: 180 − 15 = 165° (co-interior)", "360 − 165 − 115"] },
        { q: "The bearing of B from A is 100°. Angle ABC = 110° and angle BCD = 95°.", svg: route([100, 30, 115], [110, 105, 105], [[0, 0, 100, "100°"], [1, 280, 30, "110°", 26], [2, 115, 210, "95°", 22]], { nameAt: [[-14, 14], [-2, 20], [-16, -6], [8, 18]], label: "A route A to B to C to D. B from A is 100 degrees. Angle ABC is 110 degrees. Angle BCD is 95 degrees." }), a: "115°", w: ["At B: 180 − 100 = 80° (co-interior)", "C from B: 110 − 80 = 30°", "At C: 180 − 30 = 150° (co-interior)", "360 − 150 − 95"] }
      ] },
      { name: "Section G – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "The bearing of B from A is 230°. Find the bearing of A from B.", lines: ["230 + 180 = 410°"], a: "050°", w: ["230 is more than 180, so subtract: 230 − 180"] },
        { q: "Find the bearing of B from A.", svg: bfig(64, [[64, 90, "26°"]], { refs: [90] }), lines: ["90 + 26 = 116°"], a: "064°", w: ["B is before east, so subtract: 90 − 26"] }
      ] }
    ],
    ext: { qs: [
      { q: "The bearing of B from A is x. The bearing of A from B is 4x. Work out x, then write down both bearings.", svg: back(60, "x", "4x", { label: "B from A is x, A from B is 4x. Both points have a north line.", len: 150, max: 300 }).replace('class="dg"', 'class="dg big"'), a: "x = 60; 060° and 240°", w: ["x is less than 180, so 4x = x + 180", "3x = 180, so x = 60"] },
      { q: "A ship sails 5 km due east from P to Q, then 5 km due north from Q to R. On what bearing must it sail to go straight back to P?", svg: route([90, 0], [120, 120], [], { names: ["P", "Q", "R"], lastNorth: true, noNorth: [1], back: [[2, 0]], side: [[0, "5 km", 0, 16], [1, "5 km", 28, 0]], nameAt: [[-14, 14], [10, 16], [-14, -6]], label: "P to Q is 5 km east. Q to R is 5 km north. A dashed line goes from R back to P." }), a: "225°", w: ["Triangle PQR has a right angle at Q and PQ = QR, so angle QRP = 45°", "From north at R, P is 180 + 45 clockwise"] },
      { q: "The bearing of B from A is 135°. Angle ABC = 2x, angle BCD = 3x, and the bearing of D from C is 095°. Find x.", svg: route([135, 35, 95], [110, 100, 100], [[0, 0, 135, "135°"], [1, 315, 35, "2x", 26], [2, 95, 215, "3x", 22], [2, 0, 95, "095°", 40]], { nameAt: [[-14, 14], [-2, 20], [-16, -6], [8, 18]], label: "A route A to B to C to D. B from A is 135 degrees. Angle ABC is 2x. Angle BCD is 3x. D from C is 95 degrees." }), a: "x = 40", w: ["At B: 180 − 135 = 45° (co-interior), so C from B = 2x − 45", "At C: angle between north and CB = 180 − (2x − 45) = 225 − 2x (co-interior)", "Bearing of D from C = 360 − (225 − 2x) − 3x = 135 − x", "135 − x = 95, so x = 40"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9B = { bfig, back, backAnti, journey, route, gridMap, drawSpace, drawAns, placeMap, meas, go, north, arcB, fit, three };
// ---------- Your turn ----------
const TF = "Nearly! Write a bearing with three figures, like 080°.";
const BR = n => { const s = String(n).padStart(3, "0"); return s + "°|" + s; };
const BO = { strict: TF, label: "Bearing (three figures)" };
const harbourMap = placeMap("Harbour", [[0, 95, "Lighthouse"], [90, 110, "Beach"], [180, 90, "Pier"], [270, 110, "Cliffs"], [135, 100, "Island"]]);
const gridTry = gridMap(6, 4, [["A", 4, 1], ["B", 1, 1], ["C", 4, 3]], "A grid map. B is 3 squares due west of A. C is 2 squares due south of A.");
NOTES.U525.t = [
  ["Which place is on a bearing of 270° from the harbour? Which place is on a bearing of 135°?", [["270°", "Cliffs|the Cliffs"], ["135°", "Island|the Island"]], "270° is due west. 135° is halfway between east and south.", ["270° is due west: the Cliffs", "135° is halfway between east and south: the Island"], { svg: harbourMap }],
  ["Work out the bearing of B from A.", BR(65), "Measure clockwise from north. Use three figures.", ["The angle clockwise from north is 65°", "Write it with three figures: 065°"], { ...BO, svg: bfig(65, [[0, 65, "65°"]], { label: "B is 65 degrees clockwise from north at A." }) }],
  ["Work out the bearing of Q from P.", BR(213), "South is 180°. Add the angle past south.", ["South is 180°. The angle past south is 33°", "180 + 33 = 213°"], { ...BO, svg: bfig(213, [[180, 213, "33°"]], { A: "P", B: "Q", refs: [180], label: "Q is 33 degrees clockwise past south from P." }) }],
  ["You want to draw a bearing of 240° from A, using the south line. How many degrees clockwise past south do you measure?", 60, "South is 180°.", ["South is 180°", "240 − 180 = 60°"], { u: "°" }],
  ["A boat sails from A on a bearing of 320°. To draw it, how many degrees anticlockwise from north do you measure?", 40, "A full turn is 360°.", ["360 − 320 = 40", "Measure 40° anticlockwise from north"], { u: "°" }],
  ["Work out each bearing.", [["B from A", BR(270), BO], ["A from B", BR(90), BO], ["A from C", "000°|000|360°|360", BO]], "Stand at the first point named after 'from'. Which way do you face?", ["Stand at A: B is due west, 270°", "Stand at B: A is due east, 090°", "Stand at C: A is due north, 000°"], { svg: gridTry }]
];
NOTES.U525.g = [["Bearings are measured from [?north], going [?clockwise].", "A bearing is always written with [?three] figures, like 045°."], ["north", "clockwise", "three", "anticlockwise"]];

NOTES.U107.t = [
  ["Work out the bearing of B from A.", BR(245), "The angle shown is anticlockwise from north.", ["Angles around a point add up to 360°", "360 − 115 = 245°"], { ...BO, svg: bfig(245, [[245, 360, "115°"]], { label: "B is 115 degrees anticlockwise from north at A." }) }],
  ["Work out the bearing of B from A.", BR(141), "East is 090°.", ["East is 090°. B is 51° further clockwise", "90 + 51 = 141°"], { ...BO, svg: bfig(141, [[90, 141, "51°"]], { refs: [90], label: "B is 51 degrees clockwise past east from A." }) }],
  ["Work out the bearing of B from A.", BR(53), "B is before east, so subtract from 90.", ["B is 37° before east", "90 − 37 = 053°"], { ...BO, svg: bfig(53, [[53, 90, "37°"]], { refs: [90], label: "B is 37 degrees before east, measured from the east line at A." }) }],
  ["Work out the bearing of B from A.", BR(166), "South is 180°. B is before south.", ["South is 180°. B is 14° before south", "180 − 14 = 166°"], { ...BO, svg: bfig(166, [[166, 180, "14°"]], { refs: [180], label: "B is 14 degrees before south, measured from the south line at A." }) }],
  ["Write down the bearing of B from A and the bearing of A from B.", [["B from A", BR(124), BO], ["A from B", BR(304), BO]], "At B, the angle is anticlockwise from north.", ["B from A: measured clockwise from north at A, 124°", "A from B: the 56° is anticlockwise from north at B, so 360 − 56 = 304°"], { svg: backAnti(124, "124°", "56°") }],
  ["The bearing of B from A is 070°. Find the bearing of A from B.", BR(250), "70 is less than 180, so add 180.", ["70 is less than 180, so add", "70 + 180 = 250°"], BO],
  ["The bearing of B from A is 315°. Find the bearing of A from B.", BR(135), "315 is more than 180, so subtract 180.", ["315 is more than 180, so subtract", "315 − 180 = 135°"], BO],
  ["The bearing of B from A is 120°. Angle ABC = 100° and angle BCD = 125°. Work out the bearing of D from C.", BR(95), "At B, find the angle between north and BA first (co-interior angles).", ["At B: angle between north and BA = 180 − 120 = 60° (co-interior)", "Bearing of C from B = 100 − 60 = 040°", "At C: angle between north and CB = 180 − 40 = 140° (co-interior)", "Bearing of D from C = 360 − 140 − 125 = 095°"], { ...BO, svg: route([120, 40, 95], [110, 105, 105], [[0, 0, 120, "120°"], [1, 300, 40, "100°", 26], [2, 95, 220, "125°", 22]], { nameAt: [[-14, 14], [-4, 20], [-16, -6], [8, 18]], label: "A route A to B to C to D. B from A is 120 degrees. Angle ABC is 100 degrees. Angle BCD is 125 degrees. Each point has a north line." }) }]
];
NOTES.U107.g = [["If the bearing of B from A is less than 180°, [?add] 180° to find the bearing of A from B.", "If it is 180° or more, [?subtract] 180°.", "Angles around a point add up to [?360]°."], ["add", "subtract", "360", "90"]];
})();
