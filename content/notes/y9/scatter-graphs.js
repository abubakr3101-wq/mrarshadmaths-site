// Year 9 Summer: Scatter graphs (Sparx U199, U277, U128). Style guide: docs/worksheet-style.md
// Each topic follows the Sparx learning points in order. All data sets are made up for practice.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, ln, t } = window.D;
const INK = "#17223b";
const big = s => s.replace('class="dg"', 'class="dg big"');
const f = v => (v < 0 ? "−" : "") + String(Math.round(Math.abs(v) * 100) / 100);

// ---------- scatter graph ----------
// o = {x: [min, max, step], y: [min, max, step], ux, uy (px per unit), xt, yt (axis titles), mx, my (minor lines per step), nums (false = blank scale), mini}
// pts = [[x, y, label, dx, dy]]
// opt = {line: [x1, y1, x2, y2], lines: [[x1, y1, x2, y2, label, lx, ly]], reads: [[x, y]], hl: [[y, "dash"]], vl: [[x]], ring: [[x, y]], join: true}
function sgBody(o, pts = [], opt = {}) {
  const [xa, xb, xs] = o.x, [ya, yb, ys] = o.y, ux = o.ux, uy = o.uy;
  const nums = o.nums !== false;
  const L = o.mini ? 6 : nums ? 66 : 34, B = o.mini ? 6 : nums ? 48 : 30, T = o.mini ? 6 : 12, R = o.mini ? 6 : 18;
  const W = L + (xb - xa) * ux + R, H = T + (yb - ya) * uy + B;
  const X = v => L + (v - xa) * ux, Y = v => T + (yb - v) * uy;
  const mx = o.mx ?? 2, my = o.my ?? 2;
  let s = "";
  const nX = Math.round((xb - xa) / xs * mx), nY = Math.round((yb - ya) / ys * my);
  for (let i = 0; i <= nX; i++) { const v = xa + i * xs / mx; s += ln(X(v), Y(ya), X(v), Y(yb), { c: i % mx ? "#e2e9f7" : "#bccbea", w: 1 }); }
  for (let j = 0; j <= nY; j++) { const v = ya + j * ys / my; s += ln(X(xa), Y(v), X(xb), Y(v), { c: j % my ? "#e2e9f7" : "#bccbea", w: 1 }); }
  s += ln(X(xa), Y(ya), X(xb), Y(ya), { w: 1.8 }) + ln(X(xa), Y(ya), X(xa), Y(yb), { w: 1.8 });
  if (nums) {
    for (let i = 0; i <= Math.round((xb - xa) / xs); i++) s += t(X(xa + i * xs), Y(ya) + 15, f(xa + i * xs), { size: 12 });
    for (let j = 0; j <= Math.round((yb - ya) / ys); j++) s += t(X(xa) - 7, Y(ya + j * ys), f(ya + j * ys), { size: 12, a: "end" });
  }
  if (o.xt) s += t((X(xa) + X(xb)) / 2, H - 11, o.xt, { size: 13, b: true });
  if (o.yt) s += `<text transform="translate(13,${((Y(ya) + Y(yb)) / 2).toFixed(1)}) rotate(-90)" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="middle" fill="${INK}">${o.yt}</text>`;
  (opt.hl || []).forEach(([v]) => s += ln(X(xa), Y(v), X(xb), Y(v), { dash: "6 4", w: 1.6 }));
  (opt.vl || []).forEach(([v]) => s += ln(X(v), Y(ya), X(v), Y(yb), { dash: "6 4", w: 1.6 }));
  if (opt.line) { const [a, b, c, d] = opt.line; s += ln(X(a), Y(b), X(c), Y(d), { w: 2.2 }); }
  (opt.lines || []).forEach(([a, b, c, d, lab, lx, ly]) => { s += ln(X(a), Y(b), X(c), Y(d), { w: 2 }); if (lab) s += t(X(lx), Y(ly), lab, { size: 14, b: true }); });
  if (opt.dash) { const [a, b, c, d] = opt.dash; s += ln(X(a), Y(b), X(c), Y(d), { w: 1.6, dash: "6 4" }); }
  (opt.reads || []).forEach(([x, y]) => { s += ln(X(x), Y(ya), X(x), Y(y), { dash: "5 4", w: 1.4 }) + ln(X(x), Y(y), X(xa), Y(y), { dash: "5 4", w: 1.4 }); });
  if (opt.join) { const q = pts.slice().sort((p, r) => p[0] - r[0]); s += `<polyline points="${q.map(p => X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1)).join(" ")}" fill="none" stroke="${INK}" stroke-width="1.6"/>`; }
  const r = o.mini ? 3.5 : 4.5;
  pts.forEach(([x, y, lab, dx = 9, dy = -10]) => { const a = X(x), b = Y(y); s += ln(a - r, b - r, a + r, b + r, { w: 1.8 }) + ln(a - r, b + r, a + r, b - r, { w: 1.8 }); if (lab) s += t(a + dx, b + dy, lab, { size: 13, b: true, a: dx < 0 ? "end" : "start" }); });
  (opt.ring || []).forEach(([x, y]) => s += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="11" fill="none" stroke="${INK}" stroke-width="1.6"/>`);
  return { s, W, H };
}
const sg = (o, pts, opt = {}, label = "A scatter graph.") => { const b = sgBody(o, pts, opt); return big(svg(b.W, b.H, b.s, label, opt.max || b.W)); };
// Several small scatter graphs in a row, each with a letter above it.
function panel(list, label, cap) {
  let s = "", x = 0, H = 0;
  list.forEach(([lab, pts]) => { const b = sgBody({ x: [0, 10, 2], y: [0, 10, 2], ux: 11, uy: 9, nums: false, mini: true, mx: 1, my: 1 }, pts); s += t(x + b.W / 2, 12, lab, { size: 15, b: true }) + `<g transform="translate(${x},22)">${b.s}</g>` + (cap ? t(x + b.W / 2, b.H + 36, cap[lab] || "", { size: 12 }) : ""); x += b.W + 16; H = Math.max(H, b.H); });
  return big(svg(x - 16, H + (cap ? 48 : 26), s, label, x - 16));
}
// Data table: rows = [[heading, values...], ...]
function dt(rows, label, cw = 52, hw = 150) {
  const rh = 32; let s = "", y = 1;
  rows.forEach(r => { let x = 1; r.forEach((c, j) => { const w = j === 0 ? hw : cw; s += `<rect x="${x}" y="${y}" width="${w}" height="${rh}" fill="${j === 0 ? "#f1f3f6" : "#fff"}" stroke="${INK}" stroke-width="1.2"/>` + t(x + w / 2, y + rh / 2, c, { size: 14, b: j === 0 }); x += w; }); y += rh; });
  const W = hw + cw * (rows[0].length - 1) + 2;
  return big(svg(W, y + 1, s, label, W));
}

// ---------- small correlation pictures (0 to 10 on both axes) ----------
const POS = [[1, 2], [2, 2.5], [3, 3.5], [4, 4], [5, 5.5], [6, 6], [7, 7.5], [8, 8], [9, 9], [3.5, 4.5], [6.5, 6.8]];
const NEG = POS.map(([x, y]) => [x, 10.5 - y]);
const NONE = [[1, 7], [2, 3], [3, 8], [4, 5], [5, 2], [6, 7.5], [7, 4], [8, 8.5], [9, 3], [2.5, 5.5], [7.5, 6]];
const WPOS = [[1, 3], [2, 1.5], [3, 5], [4, 3], [5, 6.5], [6, 4], [7, 8], [8, 5.5], [9, 8.5], [3, 2], [6.5, 7.5]];
const WNEG = WPOS.map(([x, y]) => [x, 10 - y]);

// ======================= U199 Plotting scatter graphs =======================
NOTES.U199 = (() => {
  const gaAx = { x: [0, 20, 2], y: [0, 12, 2], ux: 16, uy: 20, xt: "Goals", yt: "Assists" };
  const GA = [[2, 1], [3, 3], [5, 2], [8, 5], [10, 4], [11, 7], [13, 8], [14, 6], [16, 9], [18, 8]];
  const sunAx = { x: [0, 10, 1], y: [0, 25, 5], ux: 32, uy: 10, my: 5, xt: "Sunshine (hours)", yt: "Temperature (°C)" };
  const SUN = [[2, 12], [5, 17], [8, 22], [3.5, 13], [6, 19], [9.5, 24]];
  const dogAx = { x: [0, 80, 10], y: [0, 40, 5], ux: 4, uy: 6, my: 5, xt: "Height (cm)", yt: "Weight (kg)" };
  const DOG = [[30, 8], [45, 15], [50, 21], [62, 27], [70, 31], [76, 36]];
  const scAx = { x: [-6, 10, 2], y: [40, 70, 5], ux: 20, uy: 8, my: 5, xt: "Temperature (°C)", yt: "Scarves sold" };
  const SCF = [[-4, 66], [-1, 61], [0, 59], [3, 55], [5, 52], [8, 47]];

  const tvAx = { x: [0, 20, 2], y: [0, 10, 1], ux: 16, uy: 24, xt: "TV (hours)", yt: "Homework (hours)" };
  const TV = [[2, 9], [4, 8], [6, 7.5], [8, 7], [9, 5], [11, 6], [14, 4], [15, 3], [17, 2.5], [18, 1]];
  const trAx = { x: [0, 10, 1], y: [0, 12, 2], ux: 32, uy: 20, my: 4, xt: "Age (years)", yt: "Height (m)" };
  const TREE = [[1, 1.5], [2, 3], [3, 3.5], [4, 5], [5, 6.5], [6, 7], [8, 9.5], [9, 10]];
  const taxAx = { x: [0, 12, 2], y: [0, 20, 2], ux: 26, uy: 12, xt: "Distance (km)", yt: "Fare (£)" };
  const TAXI = [[2, 6], [5, 10], [8, 15], [3, 7], [10, 18], [7, 12]];
  const revAx = { x: [0, 10, 1], y: [0, 100, 10], ux: 32, uy: 2.4, xt: "Revision (hours)", yt: "Score (%)" };
  const REV = [[1, 32], [2.5, 41], [4, 55], [5.5, 60], [7, 74], [8, 80]];
  const engAx = { x: [0, 3.5, 0.5], y: [0, 60, 10], ux: 88, uy: 4, xt: "Engine size (litres)", yt: "Fuel economy (mpg)" };
  const ENG = [[1, 56], [1.4, 48], [1.6, 45], [2, 40], [2.5, 33], [3, 29]];
  const ftAx = { x: [150, 190, 5], y: [20, 30, 1], ux: 8, uy: 24, mx: 5, xt: "Height (cm)", yt: "Foot length (cm)" };
  const FOOT = [[152, 22.5], [158, 23], [163, 24.5], [170, 25], [176, 26.5], [184, 28]];
  const inAx = { x: [-10, 10, 2], y: [14, 24, 1], ux: 16, uy: 24, xt: "Outdoor (°C)", yt: "Indoor (°C)" };
  const IND = [[-8, 15], [-5, 16], [-2, 18], [0, 18.5], [3, 20], [7, 22]];
  const armAx = { x: [145, 185, 5], y: [145, 185, 5], ux: 8, uy: 6.5, mx: 5, my: 5, xt: "Height (cm)", yt: "Arm span (cm)" };
  const ARMS = [[150, 148, "A"], [156, 158, "B"], [162, 160, "C"], [168, 171, "D"], [174, 170, "E"], [180, 183, "F"]];
  const slAx = { x: [4, 10, 1], y: [30, 80, 10], ux: 52, uy: 4.8, xt: "Sleep (hours)", yt: "Score" };
  const SLEEP = [[5, 42], [6, 50], [6.5, 55], [7, 61], [8, 66], [9, 72]];
  const meAx = { x: [0, 10, 1], y: [0, 10, 1], ux: 30, uy: 24, xt: "Maths", yt: "English" };
  const ME = [[2, 3], [4, 5], [7, 5], [7, 6], [8, 10], [9, 8]];
  const blank = (o, label) => sg({ ...o, nums: false, xt: "", yt: "" }, [], {}, label);

  return {
    notes: [
      { h: "1. Plotting a point" },
      { p: "A scatter graph shows **pairs** of data. Each pair is plotted as one small cross (×). Go **along** the horizontal axis first, then **up**." },
      { ex: { q: "The scatter graph shows the goals and assists of some football players. Another player scored 7 goals and made 6 assists. Plot this on the scatter graph.", svg: sg(gaAx, GA.concat([[7, 6, "new"]]), { reads: [[7, 6]] }, "Goals against assists for ten players, with a new cross at 7 goals and 6 assists."), w: ["Go along the Goals axis to 7 (halfway between 6 and 8)", "Go up to 6 on the Assists axis", "Mark a small cross ×"] } },
      { h: "2. Drawing a scatter graph on given axes" },
      { p: "Plot every pair from the table. **Do not join the crosses.**" },
      { ex: { q: "The table shows the hours of sunshine and the temperature on six days. Plot the data on a scatter graph.", svg: dt([["Sunshine (hours)", "2", "5", "8", "3.5", "6", "9.5"], ["Temperature (°C)", "12", "17", "22", "13", "19", "24"]], "Table of sunshine and temperature.") + sg(sunAx, SUN, {}, "The six days plotted."), w: ["Each column of the table is one cross: (2, 12), (5, 17), (8, 22), (3.5, 13), (6, 19), (9.5, 24)", "3.5 and 9.5 are halfway between the numbers on the axis"] } },
      { h: "3. Labelling the axes and choosing a scale" },
      { steps: ["Put one variable on each axis. Label both, with units.", "Find the largest value of each variable.", "Choose equal steps (such as 1, 2, 5 or 10) so that the largest value fits.", "Plot the crosses."] },
      { ex: { q: "Draw a scatter graph of the heights and weights of six dogs.", svg: dt([["Height (cm)", "30", "45", "50", "62", "70", "76"], ["Weight (kg)", "8", "15", "21", "27", "31", "36"]], "Table of dog heights and weights.") + sg(dogAx, DOG, {}, "The six dogs plotted, with height from 0 to 80 and weight from 0 to 40."), w: ["Largest height is 76: go from 0 to 80 in steps of 10", "Largest weight is 36: go from 0 to 40 in steps of 5", "Label the axes Height (cm) and Weight (kg)"] } },
      { tip: "The steps must be equal: 0, 10, 20, 30, not 0, 10, 20, 40." },
      { h: "4. A false origin" },
      { p: "An axis does not have to start at 0. If all the values are far from 0, start the axis **just below** the smallest value. This is called a **false origin**. Some axes also need negative numbers." },
      { ex: { q: "The table shows the temperature and the number of scarves a shop sold on six days. Plot the data.", svg: dt([["Temperature (°C)", "−4", "−1", "0", "3", "5", "8"], ["Scarves sold", "66", "61", "59", "55", "52", "47"]], "Table of temperature and scarves sold.") + sg(scAx, SCF, {}, "Temperature from −6 to 10 against scarves sold from 40 to 70."), w: ["Temperatures go from −4 to 8: use −6 to 10 in steps of 2", "Scarves go from 47 to 66: start at 40 (a false origin) and go up in 5s", "−4 is 2 squares to the right of −6"] } }
    ],
    sheet: {
      title: "Plotting Scatter Graphs",
      intro: "Plot each point with a small cross. Do not join the crosses.",
      toolkit: ["One cross for each pair      Along first, then up", "Equal steps on each axis      False origin: the axis starts above 0"],
      sections: [
        { name: "Section A – Plot a point", qs: [
          { q: "The scatter graph shows the hours of TV and homework of some students in a week. Another student watched 13 hours of TV and did 5 hours of homework. Plot this on the scatter graph.", svg: sg(tvAx, TV, {}, "TV against homework for ten students."), a: "See the graph", w: ["Along to 13, up to 5"], asvg: sg(tvAx, TV.concat([[13, 5]]), { ring: [[13, 5]] }, "The new cross at (13, 5), circled.") },
          { q: "The scatter graph shows the age and height of some trees. Another tree is 7 years old and 8.5 m tall. Plot this on the scatter graph.", svg: sg(trAx, TREE, {}, "Age against height for eight trees."), a: "See the graph", w: ["Along to 7, up to 8.5 (halfway between 8 and 9)"], asvg: sg(trAx, TREE.concat([[7, 8.5]]), { ring: [[7, 8.5]] }, "The new cross at (7, 8.5), circled.") }
        ] },
        { name: "Section B – Plot on the axes", qs: [
          { q: "The table shows the distance and the fare for six taxi journeys. Plot the data on the scatter graph.", svg: dt([["Distance (km)", "2", "5", "8", "3", "10", "7"], ["Fare (£)", "6", "10", "15", "7", "18", "12"]], "Table of taxi distances and fares.") + sg(taxAx, [], {}, "Blank axes: distance 0 to 12 km, fare 0 to 20 pounds."), a: "See the graph", asvg: sg(taxAx, TAXI, {}, "The six journeys plotted.") },
          { q: "The table shows the hours of revision and the test scores of six students. Plot the data on the scatter graph.", svg: dt([["Revision (hours)", "1", "2.5", "4", "5.5", "7", "8"], ["Score (%)", "32", "41", "55", "60", "74", "80"]], "Table of revision hours and scores.") + sg(revAx, [], {}, "Blank axes: revision 0 to 10 hours, score 0 to 100."), a: "See the graph", w: ["2.5 and 5.5 are halfway between the numbers"], asvg: sg(revAx, REV, {}, "The six students plotted.") }
        ] },
        { name: "Section C – Label the axes and choose a scale", qs: [
          { q: "Draw a scatter graph of this data. Label both axes and choose a suitable scale for each.", svg: dt([["Engine size (litres)", "1.0", "1.4", "1.6", "2.0", "2.5", "3.0"], ["Fuel economy (mpg)", "56", "48", "45", "40", "33", "29"]], "Table of engine sizes and fuel economy.", 52, 170) + blank(engAx, "A blank grid, 14 squares across and 12 squares up."), a: "See the graph", w: ["Largest engine size 3.0: go from 0 to 3.5 in steps of 0.5", "Largest mpg 56: go from 0 to 60 in steps of 10", "Other equal scales that fit are fine"], asvg: sg(engAx, ENG, {}, "Engine size against fuel economy, plotted.") },
          { q: "Heights in a class go from 142 cm to 188 cm. The axis is 10 large squares long. Choose a scale for the axis.", a: "For example, start at 140 and go up 5 cm per large square", w: ["140 + 10 × 5 = 190, so every height fits"] }
        ] },
        { name: "Section D – False origins", qs: [
          { q: "The axes start at 150 and 20, not 0. Plot the data.", svg: dt([["Height (cm)", "152", "158", "163", "170", "176", "184"], ["Foot length (cm)", "22.5", "23", "24.5", "25", "26.5", "28"]], "Table of heights and foot lengths.") + sg(ftAx, [], {}, "Blank axes: height 150 to 190, foot length 20 to 30."), a: "See the graph", asvg: sg(ftAx, FOOT, {}, "The six people plotted.") },
          { q: "The table shows the outdoor and indoor temperatures on six days. Plot the data.", svg: dt([["Outdoor (°C)", "−8", "−5", "−2", "0", "3", "7"], ["Indoor (°C)", "15", "16", "18", "18.5", "20", "22"]], "Table of outdoor and indoor temperatures.") + sg(inAx, [], {}, "Blank axes: outdoor −10 to 10, indoor 14 to 24."), a: "See the graph", w: ["Negative outdoor temperatures go to the left of 0"], asvg: sg(inAx, IND, {}, "The six days plotted.") }
        ] },
        { name: "Section E – Read the points", note: "The graph shows the height and arm span of six students. Write the values for each point.", svg: sg(armAx, ARMS, {}, "Height against arm span with six points labelled A to F."), table: { head: ["Point", "Height (cm)", "Arm span (cm)"], rows: [
          { cells: ["A", null, null], ans: [null, "150", "148"] },
          { cells: ["B", null, null], ans: [null, "156", "158"] },
          { cells: ["D", null, null], ans: [null, "168", "171"] },
          { cells: ["F", null, null], ans: [null, "180", "183"] }
        ] } },
        { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Ben was asked to plot a student who watched 6 hours of TV and did 3 hours of homework.", svg: sg(tvAx, [[3, 6, "B"]], {}, "A single cross labelled B at 3 hours of TV and 6 hours of homework."), lines: ["I plotted the cross at B."], a: "The cross should be at (6, 3)", w: ["B is at (3, 6): Ben went up first", "Go along to 6 on the TV axis, then up to 3"], asvg: sg(tvAx, [[6, 3]], { ring: [[6, 3]] }, "The correct cross at (6, 3).") },
          { q: "Ali numbered the axis of a scatter graph.", lines: ["0, 10, 20, 40, 50, 60"], a: "0, 10, 20, 30, 40, 50", w: ["30 is missing, so the steps are not equal"] },
          { q: "Mia drew this scatter graph of the taxi data.", svg: sg(taxAx, TAXI, { join: true }, "The six taxi crosses joined by straight lines."), lines: ["I joined the crosses so it is easier to read."], a: "Do not join the crosses", w: ["Each cross is a separate journey, so the crosses are not joined"] }
        ] }
      ],
      ext: { qs: [
        { q: "The table shows the hours of sleep and the test scores of six students, but one score is missing. All six crosses are plotted correctly. Find the missing score.", svg: dt([["Sleep (hours)", "5", "6", "6.5", "7", "8", "9"], ["Score", "42", "50", "?", "61", "66", "72"]], "Table with one missing score.") + sg(slAx, SLEEP, {}, "Six crosses: sleep from 5 to 9 hours against score from 30 to 80."), a: "55", w: ["The missing score belongs to 6.5 hours", "Go up from 6.5 to the cross, then across: 55"], asvg: sg(slAx, SLEEP, { reads: [[6.5, 55]] }, "Reading from 6.5 hours to 55.") },
        { q: "The x-values of some data go from 3.2 to 7.8. The y-values go from 410 to 690. Choose a scale for each axis of this grid (10 large squares across, 8 large squares up). Start each axis just below the smallest value and use as much of the grid as you can.", svg: blank({ x: [0, 10, 1], y: [0, 8, 1], ux: 32, uy: 30 }, "A blank grid, 10 large squares across and 8 up."), a: "x: 3 to 8 in steps of 0.5. y: 400 to 720 in steps of 40", w: ["x: 8 − 3 = 5, and 5 ÷ 10 = 0.5 per large square", "y: 720 − 400 = 320, and 320 ÷ 8 = 40 per large square", "Both scales start just below the smallest value and fit the largest"] },
        { q: "Ella plotted the data in the table, but she plotted one pair the wrong way round. Which cross is wrong? Where should it be?", svg: dt([["Maths", "2", "4", "5", "7", "8", "9"], ["English", "3", "5", "7", "6", "10", "8"]], "Table of maths and English scores.") + sg(meAx, ME, {}, "Six crosses at (2, 3), (4, 5), (7, 5), (7, 6), (8, 10) and (9, 8)."), a: "(7, 5) should be at (5, 7)", w: ["The pair (5, 7) has no cross", "There is a cross at (7, 5), which is not in the table", "Ella plotted the English score along and the maths score up"], asvg: sg(meAx, [[2, 3], [4, 5], [5, 7], [7, 6], [8, 10], [9, 8]], { ring: [[5, 7]] }, "The corrected cross at (5, 7), circled.") }
      ] }
    }
  };
})();

// ======================= U277 Interpreting scatter graphs =======================
NOTES.U277 = (() => {
  const teAx = { x: [0, 20, 2], y: [0, 20, 2], ux: 16, uy: 12, xt: "Maths score", yt: "English score" };
  const TE = [[3, 5], [5, 6], [6, 9], [8, 8], [9, 12], [10, 11], [12, 13], [13, 14], [14, 16], [16, 15], [17, 18], [18, 17]];
  const hotAx = { x: [0, 20, 2], y: [0, 60, 10], ux: 16, uy: 4, xt: "Temperature (°C)", yt: "Hot drinks sold" };
  const HOT = [[2, 58], [4, 55], [5, 50], [7, 47], [9, 44], [10, 38], [12, 36], [14, 30], [15, 29], [17, 24]];
  const carAx = { x: [0, 11, 1], y: [0, 20, 2], ux: 28, uy: 12, xt: "Age (years)", yt: "Value (£1000s)" };
  const CARS = [[1, 18], [2, 16], [2, 15], [3, 14], [4, 12], [5, 10], [5, 11], [6, 9], [7, 7], [8, 6], [9, 5], [10, 3]];

  const scAx = { x: [0, 20, 2], y: [0, 20, 2], ux: 16, uy: 12, xt: "Science score", yt: "Technology score" };
  const SCI = [[2, 4], [4, 3], [5, 7], [7, 6], [8, 10], [10, 9], [11, 12], [13, 11], [15, 14], [16, 17], [19, 16]];
  const muAx = { x: [0, 80, 10], y: [0, 300, 50], ux: 4, uy: 0.8, xt: "Number of exhibits", yt: "Visitors in a day" };
  const MUS = [[12, 90], [18, 120], [25, 110], [31, 160], [38, 150], [44, 210], [47, 180], [55, 230], [62, 220], [68, 270], [74, 260]];
  const shAx = { x: [140, 190, 10], y: [3, 11, 1], ux: 6.4, uy: 30, xt: "Height (cm)", yt: "Shoe size" };
  const SHOE = [[145, 4], [150, 4.5], [154, 5], [158, 6], [162, 6], [167, 7], [171, 8], [176, 8.5], [181, 9], [186, 10]];
  const tpAx = { x: [0, 50, 10], y: [0, 50, 10], ux: 6.4, uy: 4.8, xt: "Paper 1", yt: "Paper 2" };
  const TP = [[8, 10], [12, 15], [15, 14], [20, 22], [24, 25], [28, 27], [31, 33], [35, 36], [40, 12], [42, 41], [46, 44]];
  const TP2 = TP.filter(p => p[0] !== 40);

  return {
    notes: [
      { h: "1. Reading a single point" },
      { p: "Each cross is one person or thing. To read a point, find the cross, then read **down** to the horizontal axis and **across** to the vertical axis." },
      { ex: { q: "The scatter graph shows the scores of some students in a maths test and an English test. One student scored 9 in maths. What did they score in English?", svg: sg(teAx, TE, { reads: [[9, 12]] }, "Maths against English scores for twelve students, with a reading from 9 up to 12."), w: ["Go up from 9 on the Maths axis to the cross", "Read across to the English axis", "**12**"] } },
      { h: "2. Counting points in a range" },
      { ex: { q: "Use the same graph. How many students scored more than 12 in English?", svg: sg(teAx, TE, { hl: [[12]] }, "The same graph with a dashed line across at 12."), w: ["Draw a line across at 12", "Count the crosses above the line: 13, 14, 16, 15, 18, 17", "**6 students**"] } },
      { tip: "'More than 12' does not include a cross on 12. 'From 5 to 10' includes 5 and 10." },
      { h: "3. Describing the relationship" },
      { p: "Describe the relationship **in words, using both variables**: 'As … increases, … increases (or decreases).'" },
      { ex: { q: "Describe the relationship between temperature and the number of hot drinks sold.", svg: sg(hotAx, HOT, {}, "Temperature against hot drinks sold: the crosses go down from left to right."), w: ["The crosses go down from left to right", "**As the temperature increases, the number of hot drinks sold decreases**"] } },
      { h: "4. Types of correlation" },
      { p: "Correlation is the name for the pattern. **Positive**: the crosses go up from left to right. **Negative**: they go down. **No correlation**: no pattern. **Strong**: the crosses are close to a straight line. **Weak**: they are spread out." },
      { svg: panel([["A", POS], ["B", WPOS], ["C", NONE]], "Three small scatter graphs: strong positive, weak positive and no correlation.", { A: "Strong positive", B: "Weak positive", C: "No correlation" }) },
      { svg: panel([["D", NEG], ["E", WNEG]], "Two small scatter graphs: strong negative and weak negative.", { D: "Strong negative", E: "Weak negative" }) },
      { h: "5. Outliers" },
      { p: "An **outlier** is a point that does not fit the pattern of the others. It may be a mistake, or something unusual." },
      { ex: { q: "The scatter graph shows the age and value of some cars. Identify the outlier.", svg: sg(carAx, CARS.concat([[8, 15]]), { ring: [[8, 15]] }, "Car age against value: values fall with age, but one 8-year-old car is worth 15 thousand pounds, circled."), w: ["The other cars lose value as they get older", "The 8-year-old car worth £15 000 does not fit", "**The outlier is (8, 15)**"] } }
    ],
    sheet: {
      title: "Interpreting Scatter Graphs",
      intro: "Use a ruler to read across and down.",
      toolkit: ["Positive: up from left to right      Negative: down from left to right", "Strong: close to a line      Outlier: does not fit the pattern"],
      sections: [
        { name: "Section A – Read a single point", note: "The scatter graph shows the scores of some students in a science test and a technology test.", svg: sg(scAx, SCI, {}, "Science against technology scores for eleven students."), qs: [
          { q: "One student scored 8 in science. What did they score in technology?", a: "10", asvg: sg(scAx, SCI, { reads: [[8, 10]] }, "Reading from 8 up to 10.") },
          { q: "One student scored 17 in technology. What did they score in science?", a: "16", asvg: sg(scAx, SCI, { reads: [[16, 17]] }, "Reading from 17 across to 16.") },
          { q: "What was the highest science score?", a: "19" }
        ] },
        { name: "Section B – Count the points", note: "The scatter graph shows the number of exhibits at some museums and the number of visitors they had in a day.", svg: sg(muAx, MUS, {}, "Exhibits against visitors for eleven museums."), qs: [
          { q: "How many of the museums had more than 200 visitors?", a: "5", w: ["210, 230, 220, 270 and 260"] },
          { q: "How many of the museums had from 30 to 50 exhibits?", a: "4", w: ["31, 38, 44 and 47"] },
          { q: "How many of the museums had fewer than 40 exhibits and fewer than 150 visitors?", a: "3", w: ["(12, 90), (18, 120) and (25, 110)", "(38, 150) is on 150, so it does not count"] }
        ] },
        { name: "Section C – Describe the relationship", note: "Describe the relationship between the two variables.", qs: [
          { q: "Age and value of some cars", svg: sg(carAx, CARS, {}, "Car age against value: the crosses go down."), a: "As the age of a car increases, its value decreases" },
          { q: "Height and shoe size of some students", svg: sg(shAx, SHOE, {}, "Height against shoe size: the crosses go up."), a: "As height increases, shoe size increases" }
        ] },
        { name: "Section D – Type of correlation", note: "Write down the type of correlation shown in each scatter graph.", svg: panel([["P", NEG], ["Q", WPOS], ["R", NONE]], "Scatter graphs P, Q and R.") + panel([["S", POS], ["T", WNEG]], "Scatter graphs S and T."), table: { head: ["Graph", "Type of correlation"], rows: [
          { cells: ["P", null], ans: [null, "Strong negative"] },
          { cells: ["Q", null], ans: [null, "Weak positive"] },
          { cells: ["R", null], ans: [null, "No correlation"] },
          { cells: ["S", null], ans: [null, "Strong positive"] },
          { cells: ["T", null], ans: [null, "Weak negative"] }
        ] } },
        { name: "Section E – Outliers", note: "The scatter graph shows some students' marks on two test papers.", svg: sg(tpAx, TP, {}, "Paper 1 against Paper 2 marks for eleven students."), qs: [
          { q: "Identify the outlier. Write down its coordinates.", a: "(40, 12)", asvg: sg(tpAx, TP, { ring: [[40, 12]] }, "The outlier at (40, 12), circled.") },
          { q: "Suggest a reason for the outlier.", a: "For example, the student was ill on the day of Paper 2", w: ["They did well on Paper 1 but very badly on Paper 2"] }
        ] },
        { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Write down the type of correlation.", svg: panel([["", WPOS]], "A small scatter graph with weak positive correlation."), lines: ["Strong negative correlation"], a: "Weak positive correlation", w: ["The crosses go up from left to right, so it is positive", "They are spread out, so it is weak"] },
          { q: "Describe the relationship between the age and value of the cars in question 7.", lines: ["Negative."], a: "As the age of a car increases, its value decreases", w: ["'Negative' is the type of correlation. The relationship must use both variables"] },
          { q: "How many museums in Section B had fewer than 150 visitors?", lines: ["4"], a: "3", w: ["(38, 150) is on 150, so it is not fewer than 150"] }
        ] }
      ],
      ext: { qs: [
        { q: "This is the graph from Section A. The dashed line joins the points where the two scores would be equal. How many students scored more in technology than in science? Explain how the line helps.", svg: sg(scAx, SCI, { dash: [0, 0, 20, 20] }, "The science and technology graph with a dashed line from (0, 0) to (20, 20)."), a: "5", w: ["Crosses above the line have a higher technology score", "(2, 4), (5, 7), (8, 10), (11, 12) and (16, 17)"] },
        { q: "This is the graph from Section E. The outlier is removed. How does the correlation change? Explain.", svg: sg(tpAx, TP2, {}, "The test paper graph without the outlier."), a: "It becomes stronger (strong positive)", w: ["Without (40, 12), the crosses are all close to a straight line going up"] },
        { q: "This is the graph from Section B. What fraction of the museums had more than 60 exhibits and more than 200 visitors?", svg: sg(muAx, MUS, { vl: [[60]], hl: [[200]] }, "The museum graph with dashed lines at 60 exhibits and 200 visitors."), a: "{3/11}", w: ["(62, 220), (68, 270) and (74, 260)", "There are 11 museums"] }
      ] }
    }
  };
})();

// ======================= U128 Using lines of best fit =======================
NOTES.U128 = (() => {
  const idAx = { x: [0, 10, 1], y: [0, 12, 2], ux: 32, uy: 20, xt: "x", yt: "y" };
  const IDP = [[1, 3], [2, 4.5], [3, 4], [4, 6], [5, 6.5], [6, 8], [7, 8.5], [8, 10], [9, 10.5]];
  const IDN = IDP.map(([x, y]) => [x, 13 - y]);
  const jAx = { x: [0, 50, 10], y: [0, 80, 10], ux: 6.4, uy: 3, xt: "Distance (km)", yt: "Time (minutes)" };
  const JRN = [[5, 12], [8, 15], [12, 22], [15, 24], [20, 30], [24, 37], [28, 40], [33, 47], [36, 52], [40, 55], [45, 63]];
  const sAx = { x: [0, 10, 1], y: [0, 12, 1], ux: 32, uy: 20, xt: "Screen time (hours)", yt: "Sleep (hours)" };
  const SLP = [[1, 10.5], [2, 9.5], [3, 9], [4, 8.5], [5, 8], [6, 7.5], [7, 6.5], [8, 6], [9, 5.5]];
  const pAx = { x: [0, 10, 1], y: [0, 300, 50], ux: 32, uy: 0.8, xt: "Number of guests", yt: "Cost (£)" };
  const PTY = [[1, 120], [2, 125], [3, 150], [4, 155], [5, 180], [6, 185], [7, 205], [8, 225], [9, 230]];
  const phAx = { x: [0, 10, 1], y: [0, 450, 50], ux: 32, uy: 0.55, xt: "Age (months)", yt: "Value (£)" };
  const PH = [[1, 365], [2, 315], [3, 290], [4, 235], [5, 205], [6, 155], [7, 125], [8, 75]];

  const iceAx = { x: [10, 30, 2], y: [0, 60, 10], ux: 16, uy: 4, xt: "Temperature (°C)", yt: "Ice creams sold" };
  const ICE = [[12, 18], [14, 25], [15, 22], [17, 30], [19, 33], [20, 38], [22, 40], [24, 47], [26, 50], [28, 56]];
  const carAx = { x: [0, 11, 1], y: [0, 20, 2], ux: 28, uy: 12, xt: "Age (years)", yt: "Value (£1000s)" };
  const CARS = [[1, 18], [2, 16], [2, 15], [3, 14], [4, 12], [5, 10], [5, 11], [6, 9], [7, 7], [8, 6], [9, 5], [10, 3]];
  const hAx = { x: [0, 9, 1], y: [0, 100, 10], ux: 36, uy: 2.4, xt: "Revision (hours)", yt: "Score" };
  const HRS = [[1, 30], [2, 38], [2.5, 35], [3, 46], [3.5, 44], [4, 50], [4.5, 58], [5, 57], [6, 66], [6.5, 64], [7, 72], [8, 80]];
  const trAx = { x: [0, 10, 1], y: [0, 250, 50], ux: 32, uy: 0.96, xt: "Number of people", yt: "Cost of trip (£)" };
  const TRIP = [[1, 75], [2, 85], [3, 115], [4, 125], [5, 150], [6, 175], [7, 185], [8, 215], [9, 225]];
  const lpAx = { x: [0, 8, 1], y: [0, 1000, 200], ux: 40, uy: 0.24, my: 2, xt: "Age (years)", yt: "Value (£)" };
  const LAP = [[1, 820], [2, 690], [3, 620], [4, 480], [5, 420], [6, 280], [7, 220]];
  const meanAx = { x: [0, 10, 1], y: [0, 80, 10], ux: 32, uy: 3, xt: "x", yt: "y" };

  return {
    notes: [
      { h: "1. A line of best fit" },
      { p: "A **line of best fit** is one straight line that follows the trend of the crosses. Draw it with a ruler." },
      { steps: ["Follow the slope of the crosses.", "Have about as many crosses above the line as below it.", "The line does not have to go through (0, 0), or through any particular cross.", "Never join the crosses, and never draw one when there is no correlation."] },
      { ex: { q: "Which one of the straight lines is a suitable line of best fit?", svg: sg(idAx, IDP, { lines: [[0, 1, 5.5, 12, "A", 4.8, 11.3], [0, 2, 10, 11.5, "B", 9.6, 11.9], [0, 6, 10, 9, "C", 9.6, 8.2], [0, 0, 10, 8, "D", 9.6, 7]] }, "Nine crosses rising from (1, 3) to (9, 10.5) and four lines A to D."), w: ["A is too steep: most crosses are below it", "C is too flat. D is below every cross", "**B** follows the slope with crosses on both sides"] } },
      { h: "2. Using the line to estimate" },
      { ex: { q: "The scatter graph shows the distance and time taken for 11 journeys. Estimate the time for a 30 km journey.", svg: sg(jAx, JRN, { line: [0, 5, 50, 70], reads: [[30, 44]] }, "Distance against time with a line of best fit and a reading from 30 km up to 44 minutes."), w: ["Draw the line of best fit", "Go up from 30 to the line, then across", "**About 44 minutes**"] } },
      { h: "3. Estimating when the correlation is negative" },
      { ex: { q: "The scatter graph shows the screen time and sleep of some students. Estimate the sleep of a student with 7.5 hours of screen time.", svg: sg(sAx, SLP, { line: [0, 10.9, 10, 4.9], reads: [[7.5, 6.4]] }, "Screen time against sleep with a line of best fit sloping down and a reading from 7.5 to about 6.4."), w: ["The line slopes down, but the method is the same", "Go up from 7.5 to the line, then across", "**About 6.4 hours**"] } },
      { h: "4. Estimates outside the data are unreliable" },
      { p: "Estimating **inside** the range of the data is reliable. Going **outside** it is not: the trend may not continue in the same way." },
      { ex: { q: "Use the same graph. Why is it unreliable to estimate the sleep of a student with 15 hours of screen time?", w: ["The data only goes from 1 to 9 hours of screen time", "**15 hours is outside the data, so the trend may not continue**"] } },
      { h: "5. The equation of a line of best fit" },
      { p: "A line of best fit is a straight line, so its equation is **y = mx + c**. **c** is where the line crosses the vertical axis. **m** is the gradient: rise ÷ run." },
      { ex: { q: "The scatter graph shows the cost of some parties and the number of guests. Work out the equation of the line of best fit.", svg: sg(pAx, PTY, { line: [0, 100, 10, 250] }, "Guests against cost with a line of best fit from (0, 100) to (10, 250)."), w: ["The line crosses the vertical axis at 100, so c = 100", "From (0, 100) to (10, 250): rise 150, run 10", "m = 150 ÷ 10 = 15", "**y = 15x + 100**"] } },
      { h: "6. Equations and unreliable predictions" },
      { ex: { q: "The scatter graph shows the age and value of some phones. (a) Work out the equation of the line of best fit. (b) Why is the equation unreliable for the value after 12 months?", svg: sg(phAx, PH, { line: [0, 400, 10, 0] }, "Age against value with a line of best fit from (0, 400) to (10, 0)."), w: ["(a) c = 400. From (0, 400) to (10, 0): rise −400, run 10, so m = −40", "**y = −40x + 400**", "(b) 12 months is outside the data, and the equation gives −40 × 12 + 400 = −80", "**A value cannot be negative: the trend does not continue**"] } }
    ],
    sheet: {
      title: "Lines of Best Fit",
      intro: "Use a ruler. Show your readings on the graph.",
      toolkit: ["One straight line with crosses on both sides      y = mx + c", "Estimates outside the data are unreliable"],
      sections: [
        { name: "Section A – Choose the line", note: "Which one of the straight lines is a suitable line of best fit?", qs: [
          { q: "Graph 1", svg: sg(idAx, IDP, { lines: [[0, 4, 10, 6, "A", 9.6, 5.3], [0, 4, 8.4, 12, "B", 7.6, 11.9], [0, 1.5, 10, 11.2, "C", 9.4, 11.8], [0, 0, 6, 12, "D", 5.4, 11.8]] }, "Rising crosses with four lines A to D."), a: "C", w: ["A is too flat and D is too steep", "B is above every cross"] },
          { q: "Graph 2", svg: sg(idAx, IDN, { lines: [[0, 11, 10, 1.5, "A", 9.6, 2.6], [0, 12, 4, 0, "B", 4.4, 1.6], [0, 8, 10, 7, "C", 9.6, 6.2], [0, 6, 10, 0, "D", 9.6, 0.9]] }, "Falling crosses with four lines A to D."), a: "A", w: ["B is too steep, C is too flat and D is below every cross"] }
        ] },
        { name: "Section B – Draw a line and estimate", note: "The scatter graph shows the temperature and the number of ice creams a shop sold on ten days.", svg: sg(iceAx, ICE, {}, "Temperature from 10 to 30 against ice creams sold for ten days."), qs: [
          { q: "Draw a line of best fit on the scatter graph.", a: "See the graph", asvg: sg(iceAx, ICE, { line: [10, 13, 30, 61] }, "The ice cream data with a line of best fit.") },
          { q: "Estimate the number of ice creams sold on a day when the temperature is 21 °C.", a: "About 39", w: ["Up from 21 to the line, then across", "Accept 36 to 42"], asvg: sg(iceAx, ICE, { line: [10, 13, 30, 61], reads: [[21, 39.4]] }, "Reading from 21 up to about 39.") },
          { q: "Estimate the temperature on a day when 45 ice creams were sold.", a: "About 23 °C", w: ["Across from 45 to the line, then down", "Accept 22 to 24.5"] }
        ] },
        { name: "Section C – Negative correlation", note: "The scatter graph shows the age and value of some cars, with a line of best fit.", svg: sg(carAx, CARS, { line: [0.5, 18.7, 10.5, 2.7] }, "Car age against value with a line of best fit sloping down."), qs: [
          { q: "Estimate the value of a car that is 4 years old.", a: "About £13 000", w: ["Up from 4 to the line, then across: about 13", "Accept £12 000 to £14 000"] },
          { q: "Estimate the age of a car worth £8000.", a: "About 7 years", w: ["Across from 8 to the line, then down", "Accept 6.5 to 7.5 years"] }
        ] },
        { name: "Section D – Use the line", note: "Use the line of best fit to complete the table.", svg: sg(hAx, HRS, { line: [0.5, 25.5, 8.5, 81.5] }, "Revision hours against score with a line of best fit."), table: { head: ["Revision (hours)", "Estimated score"], rows: [
          { cells: ["2", null], ans: [null, "about 36"] },
          { cells: ["5", null], ans: [null, "about 57"] },
          { cells: ["7.5", null], ans: [null, "about 74 to 75"] },
          { cells: [null, "50"], ans: ["about 4", null] },
          { cells: [null, "71"], ans: ["about 7", null] }
        ] } },
        { name: "Section E – How reliable?", qs: [
          { q: "Kai uses the line in Section D to estimate the score for 15 hours of revision. Explain why his estimate is unreliable.", a: "15 hours is outside the data, so the trend may not continue", w: ["The data goes from 1 to 8 hours", "The line would give about 127, more than the maximum of 100"] },
          { q: "Which estimate from Section B is more reliable: the number of ice creams at 20 °C or at 35 °C? Explain.", a: "20 °C", w: ["20 °C is inside the data (12 to 28 °C)", "35 °C is outside the data"] }
        ] },
        { name: "Section F – The equation of the line", qs: [
          { q: "Work out the equation of the line of best fit.", svg: sg(trAx, TRIP, { line: [0, 50, 10, 250] }, "Number of people against cost of trip with a line from (0, 50) to (10, 250)."), a: "y = 20x + 50", w: ["c = 50", "From (0, 50) to (10, 250): rise 200, run 10, so m = 20"] },
          { q: "(a) Work out the equation of the line of best fit. (b) Why is this equation unreliable for predicting the value after 12 years?", svg: sg(lpAx, LAP, { line: [0, 900, 8, 100] }, "Laptop age against value with a line from (0, 900) to (8, 100)."), a: "(a) y = −100x + 900 (b) 12 years is outside the data: the trend may not continue", w: ["(a) c = 900. Rise −800, run 8, so m = −100", "(b) The equation gives −100 × 12 + 900 = −300, and a value cannot be negative"] }
        ] },
        { name: "Section G – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Jo drew a line of best fit.", svg: sg(iceAx, ICE, { line: [12, 18, 28, 56] }, "The ice cream data with a line joining the first and last crosses."), lines: ["I joined the first and last crosses with a ruler."], a: "Draw the line through the middle of all the crosses", w: ["Most crosses are below Jo's line", "There should be about as many crosses above the line as below"], asvg: sg(iceAx, ICE, { line: [10, 13, 30, 61] }, "A better line of best fit.") },
          { q: "Max found the equation of the line in question 15.", lines: ["Gradient = 250 ÷ 10 = 25, so y = 25x + 50"], a: "y = 20x + 50", w: ["The rise is 250 − 50 = 200, not 250", "200 ÷ 10 = 20"] }
        ] }
      ],
      ext: { qs: [
        { q: "The scatter graph shows the cost of some parties and the number of guests. (a) Work out the equation of the line of best fit. (b) What do the two numbers in your equation mean?", svg: sg(pAx, PTY, { line: [0, 100, 10, 250] }, "Guests against cost with a line from (0, 100) to (10, 250)."), a: "(a) y = 15x + 100 (b) Each guest costs about £15 extra; £100 is the fixed cost with no guests", w: ["c = 100, m = 150 ÷ 10 = 15", "The gradient is the cost per guest. The y-intercept is the cost before any guests"] },
        { q: "The line of best fit for the value of some phones is y = −40x + 400, where x is the age in months. (a) Use the equation to find when the value reaches £0. (b) Is the model sensible after this? Explain.", svg: sg(phAx, PH, { line: [0, 400, 10, 0] }, "Phone age against value with the line y = −40x + 400."), a: "(a) 10 months (b) No: after 10 months the model gives a negative value", w: ["(a) −40x + 400 = 0, so 40x = 400 and x = 10", "(b) A phone cannot be worth less than £0, and 10 months is outside the data"] },
        { q: "A line of best fit passes through the mean point (5, 42) and the point (1, 18). Work out its equation, then estimate y when x = 8.", svg: sg(meanAx, [[5, 42, "(5, 42)", 9, 14], [1, 18, "(1, 18)", 9, 14]], {}, "Two crosses at (1, 18) and (5, 42)."), a: "y = 6x + 12, and y = 60 when x = 8", w: ["m = (42 − 18) ÷ (5 − 1) = 24 ÷ 4 = 6", "18 = 6 × 1 + c, so c = 12", "6 × 8 + 12 = 60"], asvg: sg(meanAx, [[5, 42, "(5, 42)", 9, 14], [1, 18, "(1, 18)", 9, 14]], { line: [0, 12, 10, 72], reads: [[8, 60]] }, "The line through both points with a reading from 8 up to 60.") }
      ] }
    }
  };
})();
// Shared with the end of topic tests.
window.Y9SG = { sg, dt, panel, POS, NEG, NONE, WPOS, WNEG };
// ---------- Your turn ----------
{
  const gAx = { x: [0, 10, 2], y: [0, 10, 2], ux: 22, uy: 18, xt: "Goals", yt: "Assists" };
  const GP = [[1, 2], [2, 1], [3, 4], [5, 3], [6, 6], [8, 5], [9, 8], [7, 4, "A", -9, 14], [4, 7, "B", 9, -10], [4, 6, "C", 9, 10]];
  const rAx = { x: [0, 8, 1], y: [0, 80, 10], ux: 34, uy: 2.4, xt: "Revision (hours)", yt: "Test score" };
  const REV = [[1, 30], [3, 45], [5.5, 52], [6, 61], [7.5, 70]];
  const MC = ["A", "B", "C"];
  NOTES.U199.t = [
    ["Which cross shows a player who scored 4 goals and made 7 assists?", { pick: MC, i: 1 }, "Go along the Goals axis to 4, then up to 7.", ["Along to 4 on the Goals axis", "Up to 7 on the Assists axis", "That cross is B. A has the numbers swapped"], { svg: sg(gAx, GP, {}, "Goals against assists. Cross A is at 7 goals and 4 assists, B at 4 goals and 7 assists, C at 4 goals and 6 assists.") }],
    ["The table shows the hours of revision and the test scores of five students. One cross has been plotted wrongly. How many hours of revision does the table give for that student?", 4.5, "Check each cross against the table. Look carefully at values halfway between the numbers.", ["The table has (1, 30), (3, 45), (4.5, 52), (6, 61), (7.5, 70)", "The cross for a score of 52 is at 5.5 hours, not 4.5", "4.5"], { u: "hours", svg: dt([["Revision (hours)", "1", "3", "4.5", "6", "7.5"], ["Test score", "30", "45", "52", "61", "70"]], "Table of revision hours and test scores.") + sg(rAx, REV, {}, "Five crosses at (1, 30), (3, 45), (5.5, 52), (6, 61) and (7.5, 70).") }],
    ["You want to draw a scatter graph of the heights and weights of some cats. The tallest is 34 cm and the heaviest is 6.8 kg. The height axis goes up in 5s and the weight axis in 1s, both from 0. What is the smallest number each axis must reach?", [["Height axis up to", 35, { unit: "cm" }], ["Weight axis up to", 7, { unit: "kg" }]], "Go to the first step above the largest value.", ["34 cm: the next 5 is 35, so 0 to 35", "6.8 kg: the next whole number is 7, so 0 to 7"]],
    ["The table shows the temperature and the number of ice lollies sold. The temperatures go from 13 °C to 27 °C and the sales go from 82 to 104. The temperature axis goes up in 2s from an even number, and the sales axis goes up in 5s from a false origin. Where should each axis start?", [["Temperature axis starts at", 12, { unit: "°C" }], ["Sales axis starts at", 80]], "Start just below the smallest value, at a number in the step pattern.", ["Smallest temperature 13: the even number below it is 12", "Smallest sales 82: the multiple of 5 below it is 80 (a false origin)"]]
  ];
  NOTES.U199.g = [["Each pair of data is plotted as one small [?cross|×].", "Go [?along] the horizontal axis first, then up.", "The steps on each axis must be [?equal]."], ["cross", "along", "equal", "up"]];
}
{
  const mAx = { x: [0, 12, 2], y: [0, 14, 2], ux: 22, uy: 14, xt: "Maths score", yt: "Science score" };
  const MS = [[1, 3], [2, 2], [3, 5], [4, 4], [5, 7], [6, 8], [7, 6], [8, 10], [9, 11], [10, 12], [3, 3], [8, 9]];
  const ppAx = { x: [0, 10, 2], y: [0, 10, 2], ux: 24, uy: 18, xt: "Revision (hours)", yt: "Test score" };
  const shAx2 = { x: [140, 190, 10], y: [3, 11, 1], ux: 6.4, uy: 26, xt: "Height (cm)", yt: "Shoe size" };
  const SH2 = [[146, 4], [151, 4.5], [155, 5.5], [159, 6], [163, 6.5], [168, 7], [172, 8], [178, 5], [182, 9], [186, 10]];
  NOTES.U277.t = [
    ["The scatter graph shows the scores of some students in a maths test and a science test. One student scored 6 in maths. What did they score in science?", 8, "Go up from 6 on the Maths axis to the cross, then across.", ["Go up from 6 to the cross", "Read across to the Science axis", "8"], { svg: sg(mAx, MS, {}, "Maths against science scores for twelve students. The only cross above 6 in maths is at 8 in science.") }],
    ["Use the same graph. How many students scored more than 8 in science?", 4, "'More than 8' does not include a cross on 8.", ["Draw a line across at 8", "Count the crosses above it: 9, 10, 11, 12", "4 students"], { u: "students", svg: sg(mAx, MS, { hl: [[8]] }, "The same graph with a dashed line across at 8.") }],
    ["Describe the relationship between revision time and test score.", { pick: ["As revision time increases, the test score increases", "As revision time increases, the test score decreases", "There is no relationship"], i: 0 }, "Do the crosses go up or down from left to right?", ["The crosses go up from left to right", "As revision time increases, the test score increases"], { svg: sg(ppAx, POS.map(([x, y]) => [x, Math.min(9.6, y)]), {}, "Revision time against test score: the crosses go up from left to right.") }],
    ["The scatter graph shows the heights and shoe sizes of some people. Write down the coordinates of the outlier.", { kind: "pts", ans: [[178, 5]], label: "Coordinates (like (150, 4))" }, "Which cross does not follow the pattern of the others?", ["Taller people tend to have bigger shoe sizes", "The person 178 cm tall with shoe size 5 does not fit", "(178, 5)"], { svg: sg(shAx2, SH2, {}, "Height against shoe size: shoe size rises with height, except one person 178 cm tall with shoe size 5.") }]
  ];
  NOTES.U277.g = [["If one variable increases as the other increases, there is [?positive] correlation.", "A point that does not fit the pattern is an [?outlier]."], ["positive", "negative", "outlier"]];
}
{
  const NG = [[1, 8.5], [2, 8], [3, 7], [4, 6.5], [5, 5], [6, 4.5], [7, 3], [8, 2.5], [9, 1.5], [3.5, 6], [6.5, 3.7]];
  const lAx = { x: [0, 10, 1], y: [0, 10, 2], ux: 32, uy: 20, xt: "x", yt: "y" };
  const dAx = { x: [0, 50, 10], y: [0, 70, 10], ux: 6.4, uy: 3.4, xt: "Distance (km)", yt: "Time (minutes)" };
  const JR = [[5, 15], [8, 16], [12, 24], [15, 25], [20, 32], [22, 33], [28, 40], [32, 48], [36, 50], [40, 55], [45, 62]];
  const sAx2 = { x: [0, 10, 1], y: [4, 11, 1], ux: 32, uy: 26, xt: "Screen time (hours)", yt: "Sleep (hours)" };
  const SL = [[1, 10.2], [2, 9.3], [3, 9.2], [4, 8.4], [5, 8.1], [6, 7.3], [7, 7.2], [8, 6.4], [9, 6.2], [2.5, 9.5], [6.5, 7.0]];
  const gAx2 = { x: [0, 10, 1], y: [0, 300, 50], ux: 32, uy: 0.8, xt: "Number of guests", yt: "Cost (£)" };
  const GU = [[1, 80], [2, 85], [3, 115], [4, 125], [5, 155], [6, 165], [7, 195], [8, 205], [9, 235]];
  const vAx = { x: [0, 10, 1], y: [0, 700, 100], ux: 32, uy: 0.3, xt: "Age (months)", yt: "Value (£)" };
  const VA = [[1, 560], [2, 490], [3, 460], [4, 390], [5, 360], [6, 290], [7, 260], [8, 190], [9, 160]];
  NOTES.U128.t = [
    ["Which one of the straight lines is a suitable line of best fit?", { pick: ["A", "B", "C", "D"], i: 0 }, "It should follow the slope, with crosses on both sides.", ["B is too steep. C is too flat", "D slopes the wrong way", "A follows the slope with crosses on both sides"], { svg: sg(lAx, NG, { lines: [[0, 9.4, 10, 0.7, "A", 9.7, 1.5], [2, 10, 7, 0, "B", 2.6, 9.6], [0, 6, 10, 4, "C", 9.6, 4.7], [0, 2, 10, 9, "D", 9.6, 8.3]] }, "Eleven crosses falling from (1, 8.5) to (9, 1.5) and four lines A to D.") }],
    ["The scatter graph shows the distance and time of 11 journeys, with a line of best fit. Estimate the time for a 25 km journey.", 38, "Go up from 25 to the line, then across.", ["Go up from 25 to the line of best fit", "Read across: about 38 minutes"], { u: "minutes", tol: 2, svg: sg(dAx, JR, { line: [0, 8, 50, 68] }, "Distance against time with a line of best fit from (0, 8) to (50, 68).") }],
    ["The scatter graph shows the screen time and sleep of some students. Estimate the sleep of a student with 6 hours of screen time.", 7.5, "Go up from 6 to the line, then across.", ["The line slopes down, but the method is the same", "Go up from 6 to the line, then across", "About 7.5 hours"], { u: "hours", tol: 0.2, svg: sg(sAx2, SL, { line: [0, 10.5, 10, 5.5] }, "Screen time against sleep with a line of best fit from (0, 10.5) to (10, 5.5).") }],
    ["Use the same graph. Why is it unreliable to estimate the sleep of a student with 14 hours of screen time?", { pick: ["14 hours is outside the range of the data", "There are not enough crosses", "The line of best fit slopes down"], i: 0 }, "Look at the screen times in the data.", ["The data only goes from 1 to 9 hours of screen time", "14 hours is outside the data, so the trend may not continue"]],
    ["The scatter graph shows the cost of some parties and the number of guests. Work out the equation of the line of best fit.", { kind: "eqn", ans: "y = 20x + 50", keys: [], label: "Equation (like y = 2x + 1)" }, "c is where the line crosses the vertical axis. m = rise ÷ run.", ["The line crosses the vertical axis at 50, so c = 50", "From (0, 50) to (10, 250): rise 200, run 10", "m = 200 ÷ 10 = 20", "y = 20x + 50"], { svg: sg(gAx2, GU, { line: [0, 50, 10, 250] }, "Guests against cost with a line of best fit from (0, 50) to (10, 250).") }],
    ["The scatter graph shows the age and value of some phones. Work out the equation of the line of best fit, then say why it is unreliable for the value after 14 months.", [["Equation", { kind: "eqn", ans: "y = -50x + 600", keys: [], label: "Equation (like y = 2x + 1)" }], ["Why unreliable?", { pick: ["It gives a negative value, which is impossible", "The phone gets more valuable", "The gradient is negative"], i: 0 }]], "Find c and m. Then put x = 14 into your equation.", ["c = 600. From (0, 600) to (10, 100): rise −500, run 10, so m = −50", "y = −50x + 600", "x = 14: −50 × 14 + 600 = −100", "A value cannot be negative: the trend does not continue"], { svg: sg(vAx, VA, { line: [0, 600, 10, 100] }, "Age against value with a line of best fit from (0, 600) to (10, 100).") }]
  ];
  NOTES.U128.g = [["A line of best fit is one [?straight] line that follows the trend of the crosses.", "Using the line to estimate outside the range of the data is [?unreliable]."], ["straight", "unreliable", "curved"]];
}
})();
