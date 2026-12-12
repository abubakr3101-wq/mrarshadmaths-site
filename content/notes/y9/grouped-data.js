// Year 9 Summer: Grouped data (Sparx U312, U877, U840). Style guide: docs/worksheet-style.md
// Each topic follows the Sparx learning points in order. All data sets are made up for practice.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, ln, t } = window.D;
const INK = "#17223b";
const big = s => s.replace('class="dg"', 'class="dg big"');
const f = v => (v < 0 ? "−" : "") + String(Math.round(Math.abs(v) * 100) / 100);
const tw = (s, sz) => String(s).length * sz * 0.6 + 26;

// ---------- grouped frequency table drawn as a picture ----------
// rows: first row is the heading (or first column when o.side is true, for a horizontal table)
function tab(rows, label, o = {}) {
  const sz = o.size || 15, rh = 32, nc = rows[0].length, side = !!o.side;
  let cw;
  if (side) { const w0 = Math.max(...rows.map(r => tw(r[0], sz))), wv = Math.max(...rows.flatMap(r => r.slice(1).map(c => tw(c, sz)))); cw = [w0, ...Array(nc - 1).fill(wv)]; }
  else cw = [...Array(nc)].map((_, j) => Math.max(...rows.map(r => tw(r[j], sz))));
  let s = "", y = 1;
  rows.forEach((r, i) => {
    let x = 1;
    r.forEach((c, j) => {
      const hd = side ? j === 0 : i === 0;
      s += `<rect x="${x}" y="${y}" width="${cw[j]}" height="${rh}" fill="${hd ? "#f1f3f6" : "#fff"}" stroke="${INK}" stroke-width="1.2"/>` + t(x + cw[j] / 2, y + rh / 2, String(c), { size: sz, b: hd });
      x += cw[j];
    });
    y += rh;
  });
  const W = cw.reduce((a, b) => a + b, 0) + 2;
  return big(svg(W, y + 1, s, label, W));
}
// Vertical table from [class, frequency] pairs
const vt = (head, data, label, extra) => tab([head, ...data.map(r => r.map(String))], label, extra);
// Horizontal table from [class, frequency] pairs
const ht = (head, data, label) => tab([[head[0], ...data.map(r => r[0])], [head[1], ...data.map(r => String(r[1]))]], label, { side: true, size: 13 });

// ---------- frequency polygon ----------
// o = {x: [min, max, step], y: [min, max, step], ux, uy (px per unit), xt, yt, mx, my (minor lines per step), nums (false = blank)}
// S = [{pts: [[x, f]], dash, close, lab: [x, y, text]}]
// opt = {ring: [[x, y]], vl: [x], legend: [[text, dash]]}
function fp(o, S = [], label = "A frequency polygon.", opt = {}) {
  const [xa, xb, xs] = o.x, [ya, yb, ys] = o.y, ux = o.ux, uy = o.uy;
  const nums = o.nums !== false;
  const L = nums ? 66 : 20, B = nums ? 48 : 20, T = opt.legend ? 34 : 12, R = 22;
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
  (opt.vl || []).forEach(v => s += ln(X(v), Y(ya), X(v), Y(yb), { dash: "6 4", w: 1.6 }));
  const r = 4.5;
  S.forEach(q => {
    if (q.pts.length > 1) s += `<poly${q.close ? "gon" : "line"} points="${q.pts.map(p => X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1)).join(" ")}" fill="none" stroke="${INK}" stroke-width="2"${q.dash ? ` stroke-dasharray="${q.dash}"` : ""}/>`;
    q.pts.forEach(([x, y]) => { const a = X(x), b = Y(y); s += ln(a - r, b - r, a + r, b + r, { w: 1.8 }) + ln(a - r, b + r, a + r, b - r, { w: 1.8 }); });
    if (q.lab) s += t(X(q.lab[0]), Y(q.lab[1]), q.lab[2], { size: 14, b: true });
  });
  (opt.ring || []).forEach(([x, y]) => s += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="11" fill="none" stroke="${INK}" stroke-width="1.6"/>`);
  if (opt.legend) {
    let x = L;
    opt.legend.forEach(([txt, dash]) => { s += `<line x1="${x}" y1="14" x2="${x + 34}" y2="14" stroke="${INK}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ""}/>` + t(x + 42, 14, txt, { size: 13, a: "start" }); x += 42 + txt.length * 8 + 30; });
  }
  return big(svg(W, H, s, label, W));
}
const one = (o, pts, label, opt) => fp(o, [{ pts }], label, opt);

// ======================= U312 Interpreting grouped frequency tables =======================
NOTES.U312 = (() => {
  const SWIM = [["0 < n ≤ 4", 5], ["4 < n ≤ 8", 9], ["8 < n ≤ 12", 13], ["12 < n ≤ 16", 8], ["16 < n ≤ 20", 5]];
  const PUZ = [["0 ≤ t < 10", 3], ["10 ≤ t < 20", 8], ["20 ≤ t < 30", 11], ["30 ≤ t < 40", 6]];
  const TREE = [["0 < h ≤ 5", 4], ["5 < h ≤ 10", 7], ["10 < h ≤ 15", 12], ["15 < h ≤ 20", 9], ["20 < h ≤ 25", 6], ["25 < h ≤ 30", 2]];
  const EXER = [["0 < t ≤ 15", 6], ["15 < t ≤ 30", 9], ["30 < t ≤ 45", 7], ["45 < t ≤ 60", 3]];
  const RACE = [["24 < t ≤ 26", 2], ["26 < t ≤ 28", 7], ["28 < t ≤ 30", 6], ["30 < t ≤ 32", 3], ["32 < t ≤ 34", 2]];

  const LEN = [["0 < n ≤ 5", 7], ["5 < n ≤ 10", 12], ["10 < n ≤ 15", 15], ["15 < n ≤ 20", 10], ["20 < n ≤ 25", 6]];
  const JOUR = [["0 ≤ t < 10", 9], ["10 ≤ t < 20", 14], ["20 ≤ t < 30", 8], ["30 ≤ t < 40", 5]];
  const PARC = [["0 < m ≤ 2", 4], ["2 < m ≤ 4", 11], ["4 < m ≤ 6", 7], ["6 < m ≤ 8", 3]];
  const SUNF = [["100 < h ≤ 120", 3], ["120 < h ≤ 140", 8], ["140 < h ≤ 160", 14], ["160 < h ≤ 180", 11], ["180 < h ≤ 200", 4]];
  const READ = [["0 < t ≤ 20", 5], ["20 < t ≤ 40", 8], ["40 < t ≤ 60", 4], ["60 < t ≤ 80", 3]];
  const RUN = [["12 < t ≤ 13", 4], ["13 < t ≤ 14", 9], ["14 < t ≤ 15", 7], ["15 < t ≤ 16", 5]];
  const BATT = [["0 < h ≤ 4", 6], ["4 < h ≤ 8", 14], ["8 < h ≤ 12", 12], ["12 < h ≤ 16", 8]];
  const WT = [["0 < w ≤ 10", 12], ["10 < w ≤ 20", "𝑥"], ["20 < w ≤ 30", 18], ["30 < w ≤ 40", 9]];
  const two = (rows, label) => tab([["Mark (m)", "Class A", "Class B"], ...rows.map(r => r.map(String))], label);

  return {
    notes: [
      { h: "1. Reading a grouped frequency table" },
      { p: "In a grouped frequency table, the data is sorted into **classes**. 4 < n ≤ 8 means **more than 4, up to and including 8**. So 8 goes in 4 < n ≤ 8, but 4 does not." },
      { ex: { q: "The table shows the number of lengths of a pool that some people swam. (a) How many people swam more than 8 lengths but no more than 12 lengths? (b) Which class has a frequency of 9?", svg: vt(["Lengths (n)", "Frequency"], SWIM, "Table of lengths swum: 0 to 4, 5; 4 to 8, 9; 8 to 12, 13; 12 to 16, 8; 16 to 20, 5."), w: ["(a) More than 8 but no more than 12 is the class 8 < n ≤ 12: **13 people**", "(b) Find 9 in the frequency column, then read across: **4 < n ≤ 8**"] } },
      { tip: "The answer to 'which class' is a class, such as 4 < n ≤ 8, not a frequency." },
      { h: "2. Adding two groups" },
      { p: "Some tables write classes the other way: 10 ≤ t < 20 means **at least 10, but less than 20**." },
      { ex: { q: "The table shows how long some people took to finish a puzzle. How many people took less than 20 minutes?", svg: vt(["Time (t minutes)", "Frequency"], PUZ, "Table of puzzle times: 0 to 10, 3; 10 to 20, 8; 20 to 30, 11; 30 to 40, 6."), w: ["Less than 20 minutes is the first two classes", "3 + 8 = 11", "**11 people**"] } },
      { h: "3. Adding across a range" },
      { ex: { q: "The table shows the heights of the trees in a park. How many trees are more than 5 m tall but no more than 20 m tall?", svg: vt(["Height (h m)", "Frequency"], TREE, "Table of tree heights in classes of 5 m from 0 to 30: 4, 7, 12, 9, 6, 2."), w: ["The range starts at 5 < h ≤ 10 and ends at 15 < h ≤ 20", "7 + 12 + 9 = 28", "**28 trees**"] } },
      { tip: "Mark the first and last classes in the range, then add every frequency between them." },
      { h: "4. A group as a fraction of the total" },
      { steps: ["Add up all the frequencies to find the **total**.", "Find the frequency of the group you want.", "Write it as a fraction: {group/total}. Simplify if you can."] },
      { ex: { q: "A group of people were asked how long they exercised yesterday. What fraction of the people exercised for more than 45 minutes?", svg: vt(["Time (t minutes)", "Frequency"], EXER, "Table of exercise times: 0 to 15, 6; 15 to 30, 9; 30 to 45, 7; 45 to 60, 3."), w: ["Total: 6 + 9 + 7 + 3 = 25", "More than 45 minutes is the class 45 < t ≤ 60: 3", "**{3/25}**"] } },
      { h: "5. Two groups as a percentage of the total" },
      { ex: { q: "The table shows the times taken by some athletes to run 200 m. What percentage of the athletes took 28 seconds or less?", svg: vt(["Time (t seconds)", "Frequency"], RACE, "Table of race times in classes of 2 seconds from 24 to 34: 2, 7, 6, 3, 2."), w: ["Total: 2 + 7 + 6 + 3 + 2 = 20", "28 seconds or less is the first two classes: 2 + 7 = 9", "{9/20} = {45/100}", "**45%**"] } },
      { tip: "To change a fraction to a percentage, make the denominator 100, or divide and multiply by 100." }
    ],
    sheet: {
      title: "Grouped Frequency Tables",
      intro: "Read the inequality signs carefully before you add.",
      toolkit: ["4 < n ≤ 8: more than 4, up to and including 8", "10 ≤ t < 20: at least 10, but less than 20", "Fraction = {group/total}      Percentage = fraction × 100"],
      sections: [
        { name: "Section A – Reading the table", note: "The table shows the number of lengths some people swam.", svg: vt(["Lengths (n)", "Frequency"], LEN, "Table of lengths: 0 to 5, 7; 5 to 10, 12; 10 to 15, 15; 15 to 20, 10; 20 to 25, 6."), qs: [
          { q: "How many people swam more than 10 lengths but no more than 15 lengths?", a: "15" },
          { q: "Which class has a frequency of 6?", a: "20 < n ≤ 25" },
          { q: "Which class has a frequency of 12?", a: "5 < n ≤ 10" },
          { q: "Which class would a person who swam 15 lengths go in?", a: "10 < n ≤ 15", w: ["≤ 15 includes 15"] }
        ] },
        { name: "Section B – Adding two groups", qs: [
          { q: "The table shows the journey times of some students. How many students took less than 20 minutes?", svg: vt(["Time (t minutes)", "Frequency"], JOUR, "Table of journey times: 0 to 10, 9; 10 to 20, 14; 20 to 30, 8; 30 to 40, 5."), a: "23", w: ["9 + 14"] },
          { q: "Use the same table. How many students took 20 minutes or more?", a: "13", w: ["20 ≤ t < 30 and 30 ≤ t < 40: 8 + 5"] },
          { q: "The table shows the masses of some parcels. How many parcels weighed more than 4 kg?", svg: vt(["Mass (m kg)", "Frequency"], PARC, "Table of parcel masses: 0 to 2, 4; 2 to 4, 11; 4 to 6, 7; 6 to 8, 3."), a: "10", w: ["4 < m ≤ 6 and 6 < m ≤ 8: 7 + 3"] },
          { q: "Use the same table. How many parcels weighed 4 kg or less?", a: "15", w: ["4 + 11"] }
        ] },
        { name: "Section C – Adding across a range", note: "The table shows the heights of some sunflowers.", svg: vt(["Height (h cm)", "Frequency"], SUNF, "Table of sunflower heights in classes of 20 cm from 100 to 200: 3, 8, 14, 11, 4."), qs: [
          { q: "How many sunflowers were more than 120 cm but no more than 180 cm tall?", a: "33", w: ["120 < h ≤ 140, 140 < h ≤ 160 and 160 < h ≤ 180", "8 + 14 + 11"] },
          { q: "How many sunflowers were more than 140 cm tall?", a: "29", w: ["14 + 11 + 4"] },
          { q: "How many sunflowers were no more than 160 cm tall?", a: "25", w: ["3 + 8 + 14"] }
        ] },
        { name: "Section D – Fractions", note: "The table shows how long some students spent reading yesterday. Give each answer in its simplest form.", svg: vt(["Time (t minutes)", "Frequency"], READ, "Table of reading times: 0 to 20, 5; 20 to 40, 8; 40 to 60, 4; 60 to 80, 3."), qs: [
          { q: "What fraction of the students read for more than 60 minutes?", a: "{3/20}", w: ["Total: 5 + 8 + 4 + 3 = 20", "60 < t ≤ 80: 3"] },
          { q: "What fraction of the students read for more than 20 minutes but no more than 40 minutes?", a: "{2/5}", w: ["{8/20} = {2/5}"] },
          { q: "What fraction of the students read for 20 minutes or less?", a: "{1/4}", w: ["{5/20} = {1/4}"] }
        ] },
        { name: "Section E – Percentages", qs: [
          { q: "The table shows the 100 m times of some runners. What percentage of the runners took 14 seconds or less?", svg: vt(["Time (t seconds)", "Frequency"], RUN, "Table of 100 m times: 12 to 13, 4; 13 to 14, 9; 14 to 15, 7; 15 to 16, 5."), a: "52%", w: ["Total: 4 + 9 + 7 + 5 = 25", "4 + 9 = 13", "{13/25} = {52/100}"] },
          { q: "Use the same table. What percentage of the runners took more than 15 seconds?", a: "20%", w: ["{5/25} = {20/100}"] },
          { q: "The table shows how long some phone batteries lasted. What percentage lasted more than 4 hours but no more than 12 hours?", svg: vt(["Time (h hours)", "Frequency"], BATT, "Table of battery times: 0 to 4, 6; 4 to 8, 14; 8 to 12, 12; 12 to 16, 8."), a: "65%", w: ["Total: 6 + 14 + 12 + 8 = 40", "14 + 12 = 26", "26 ÷ 40 × 100 = 65"] }
        ] },
        { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "How many people in Section A swam more than 10 lengths?", lines: ["12 + 15 + 10 + 6 = 43"], a: "31", w: ["5 < n ≤ 10 is not more than 10, so 12 should not be added", "15 + 10 + 6 = 31"] },
          { q: "What fraction of the students in Section D read for more than 60 minutes?", lines: ["60 < t ≤ 80 is 1 class out of 4, so the answer is {1/4}."], a: "{3/20}", w: ["Use the frequencies, not the number of classes", "3 students out of 20"] },
          { q: "What percentage of the runners in Section E took 14 seconds or less?", lines: ["4 + 9 = 13, so the answer is 13%."], a: "52%", w: ["13 is out of 25, not out of 100", "{13/25} = {52/100}"] }
        ] }
      ],
      ext: { qs: [
        { q: "The table shows the masses of 60 parcels. (a) Find x. (b) What fraction of the parcels weighed more than 10 kg but no more than 30 kg?", svg: vt(["Mass (w kg)", "Frequency"], WT, "Table of parcel masses: 0 to 10, 12; 10 to 20, x; 20 to 30, 18; 30 to 40, 9."), a: "(a) x = 21 (b) {13/20}", w: ["(a) 12 + 18 + 9 = 39, and 60 − 39 = 21", "(b) 21 + 18 = 39", "{39/60} = {13/20}"] },
        { q: "The table shows the test marks of two classes. More students in Class B scored more than 30. Which class had the greater percentage of students scoring more than 30?", svg: two([["0 < m ≤ 10", 2, 3], ["10 < m ≤ 20", 5, 6], ["20 < m ≤ 30", 9, 11], ["30 < m ≤ 40", 9, 10]], "Table of marks for Class A and Class B. 0 to 10: 2 and 3. 10 to 20: 5 and 6. 20 to 30: 9 and 11. 30 to 40: 9 and 10."), a: "Class A (36% compared with 33.3%)", w: ["Class A: total 2 + 5 + 9 + 9 = 25, and 9 ÷ 25 × 100 = 36%", "Class B: total 3 + 6 + 11 + 10 = 30, and 10 ÷ 30 × 100 = 33.3%"] },
        { q: "Use the table in Section A. Explain why you cannot tell exactly how many people swam more than 12 lengths. Write down the smallest and largest possible number.", svg: vt(["Lengths (n)", "Frequency"], LEN, "Table of lengths: 0 to 5, 7; 5 to 10, 12; 10 to 15, 15; 15 to 20, 10; 20 to 25, 6."), a: "Smallest 16, largest 31", w: ["12 is inside the class 10 < n ≤ 15, and we do not know the exact values in it", "If none of the 15 swam more than 12: 10 + 6 = 16", "If all 15 did: 15 + 10 + 6 = 31"] }
      ] }
    }
  };
})();

// ======================= U877 Finding averages from grouped data =======================
NOTES.U877 = (() => {
  const INS = [["0 < x ≤ 10", 4], ["10 < x ≤ 20", 9], ["20 < x ≤ 30", 12], ["30 < x ≤ 40", 5]];
  const DIST = [["0 < d ≤ 10", 8], ["10 < d ≤ 20", 11], ["20 < d ≤ 30", 9], ["30 < d ≤ 40", 6], ["40 < d ≤ 50", 1]];
  const BOOK = [["0 < t ≤ 4", 6], ["4 < t ≤ 8", 9], ["8 < t ≤ 12", 3], ["12 < t ≤ 16", 2]];
  const HT = [["140 < h ≤ 150", 3], ["150 < h ≤ 160", 10], ["160 < h ≤ 170", 9], ["170 < h ≤ 180", 3]];
  const DOG = [["0 < m ≤ 5", 3], ["5 < m ≤ 10", 7], ["10 < m ≤ 15", 0], ["15 < m ≤ 20", 6], ["20 < m ≤ 25", 4]];

  const PLANT = [["0 < h ≤ 10", 2], ["10 < h ≤ 20", 7], ["20 < h ≤ 30", 8], ["30 < h ≤ 40", 3]];
  const KM = [["4 < t ≤ 6", 5], ["6 < t ≤ 8", 9], ["8 < t ≤ 10", 4], ["10 < t ≤ 12", 2]];
  const AGE = [["10 < a ≤ 20", 6], ["20 < a ≤ 30", 14], ["30 < a ≤ 40", 12], ["40 < a ≤ 50", 8]];
  const CAT = [["2 < m ≤ 3", 4], ["3 < m ≤ 4", 9], ["4 < m ≤ 5", 0], ["5 < m ≤ 6", 5], ["6 < m ≤ 7", 2]];
  const WAIT = [["0 < t ≤ 10", 0], ["10 < t ≤ 20", 8], ["20 < t ≤ 30", 7], ["30 < t ≤ 40", 5]];
  const TA = [["20 < t ≤ 25", 4], ["25 < t ≤ 30", 8], ["30 < t ≤ 35", 6], ["35 < t ≤ 40", 2]];
  const TB = [["20 < t ≤ 25", 7], ["25 < t ≤ 30", 3], ["30 < t ≤ 35", 4], ["35 < t ≤ 40", 6]];
  const Q = [["0 < t ≤ 10", 3], ["10 < t ≤ 20", 6], ["20 < t ≤ 30", 7], ["30 < t ≤ 40", 4]];

  return {
    notes: [
      { h: "1. The modal class" },
      { p: "The **modal class** is the class with the **highest frequency**." },
      { ex: { q: "The lengths of some insects found under a rock are shown in the table. What is the modal class?", svg: vt(["Length (x mm)", "Frequency"], INS, "Table of insect lengths: 0 to 10, 4; 10 to 20, 9; 20 to 30, 12; 30 to 40, 5."), w: ["The highest frequency is 12", "**20 < x ≤ 30**"] } },
      { tip: "The modal class is a class such as 20 < x ≤ 30, not the frequency 12." },
      { h: "2. The class containing the median" },
      { steps: ["Find the total frequency, n.", "The median is the {(n + 1)/2}th value.", "Add the frequencies down the table until you reach that value."] },
      { ex: { q: "The table shows how far some people travel to work. In which class does the median lie?", svg: vt(["Distance (d km)", "Frequency"], DIST, "Table of distances: 0 to 10, 8; 10 to 20, 11; 20 to 30, 9; 30 to 40, 6; 40 to 50, 1."), w: ["Total: 8 + 11 + 9 + 6 + 1 = 35", "The median is the {(35 + 1)/2} = 18th value", "The first class holds the 1st to 8th. The first two hold the 1st to 19th (8 + 11 = 19)", "**10 < d ≤ 20**"] } },
      { h: "3. Estimating the mean" },
      { p: "We do not know the exact values, so we use the **midpoint** of each class. This gives an **estimate** of the mean." },
      { steps: ["Find the midpoint of each class.", "Multiply each midpoint by its frequency.", "Add up these results.", "Divide by the total frequency."] },
      { ex: { q: "The table shows the thickness of each book on a shelf. Work out an estimate for the mean thickness.", table: { head: ["Thickness (t mm)", "Frequency", "Midpoint", "Midpoint × frequency"], rows: [["0 < t ≤ 4", "6", "2", "12"], ["4 < t ≤ 8", "9", "6", "54"], ["8 < t ≤ 12", "3", "10", "30"], ["12 < t ≤ 16", "2", "14", "28"], ["**Total**", "**20**", "", "**124**"]] }, w: ["124 ÷ 20", "**6.2 mm**"] } },
      { tip: "Divide by the total frequency (20), not by the number of classes (4). Check that your mean is inside the range of the data." },
      { h: "4. A horizontal table" },
      { p: "Some tables go across the page. The method is the same: midpoint × frequency for each column." },
      { ex: { q: "The table shows the heights of the students in a class. Calculate an estimate of the mean height.", svg: ht(["Height (h cm)", "Frequency"], HT, "Horizontal table of heights in classes of 10 cm from 140 to 180: 3, 10, 9, 3."), w: ["Midpoints: 145, 155, 165, 175", "145 × 3 + 155 × 10 + 165 × 9 + 175 × 3 = 435 + 1550 + 1485 + 525 = 3995", "Total frequency: 3 + 10 + 9 + 3 = 25", "3995 ÷ 25 = **159.8 cm**"] } },
      { h: "5. A class with zero frequency" },
      { p: "A frequency of 0 means nobody was in that class. Its midpoint × frequency is 0. It adds nothing to either total, but **keep it in your table** so you do not lose your place." },
      { ex: { q: "The table shows the masses of the dogs in a kennel. Calculate an estimate of the mean mass.", table: { head: ["Mass (m kg)", "Frequency", "Midpoint", "Midpoint × frequency"], rows: [["0 < m ≤ 5", "3", "2.5", "7.5"], ["5 < m ≤ 10", "7", "7.5", "52.5"], ["10 < m ≤ 15", "0", "12.5", "0"], ["15 < m ≤ 20", "6", "17.5", "105"], ["20 < m ≤ 25", "4", "22.5", "90"], ["**Total**", "**20**", "", "**255**"]] }, w: ["255 ÷ 20", "**12.75 kg**"] } }
    ],
    sheet: {
      title: "Averages from Grouped Data",
      intro: "Show the midpoint column in your working.",
      toolkit: ["Modal class: highest frequency      Median: the {(n + 1)/2}th value", "Estimated mean = {total of midpoint × frequency/total frequency}"],
      sections: [
        { name: "Section A – Modal class", note: "Write down the modal class of each table.", qs: [
          { q: "Times taken", svg: vt(["Time (t s)", "Frequency"], [["0 < t ≤ 5", 6], ["5 < t ≤ 10", 11], ["10 < t ≤ 15", 8]], "Table: 0 to 5, 6; 5 to 10, 11; 10 to 15, 8."), a: "5 < t ≤ 10" },
          { q: "Masses of apples", svg: vt(["Mass (m g)", "Frequency"], [["0 < m ≤ 50", 14], ["50 < m ≤ 100", 9], ["100 < m ≤ 150", 17], ["150 < m ≤ 200", 3]], "Table: 0 to 50, 14; 50 to 100, 9; 100 to 150, 17; 150 to 200, 3."), a: "100 < m ≤ 150" },
          { q: "Heights of seedlings", svg: vt(["Height (h mm)", "Frequency"], [["0 < h ≤ 10", 21], ["10 < h ≤ 20", 18], ["20 < h ≤ 30", 4]], "Table: 0 to 10, 21; 10 to 20, 18; 20 to 30, 4."), a: "0 < h ≤ 10" }
        ] },
        { name: "Section B – Class containing the median", note: "Write down the class that contains the median.", qs: [
          { q: "Distances thrown", svg: vt(["Distance (d m)", "Frequency"], [["0 < d ≤ 5", 7], ["5 < d ≤ 10", 6], ["10 < d ≤ 15", 9], ["15 < d ≤ 20", 8]], "Table: 0 to 5, 7; 5 to 10, 6; 10 to 15, 9; 15 to 20, 8."), a: "10 < d ≤ 15", w: ["Total 30: halfway between the 15th and 16th", "7 + 6 = 13, and 13 + 9 = 22"] },
          { q: "Ages of club members", svg: vt(["Age (a years)", "Frequency"], [["0 < a ≤ 20", 12], ["20 < a ≤ 40", 15], ["40 < a ≤ 60", 10], ["60 < a ≤ 80", 4]], "Table: 0 to 20, 12; 20 to 40, 15; 40 to 60, 10; 60 to 80, 4."), a: "20 < a ≤ 40", w: ["Total 41: the 21st value", "12, then 12 + 15 = 27"] },
          { q: "Masses of parcels", svg: vt(["Mass (w kg)", "Frequency"], [["0 < w ≤ 2", 3], ["2 < w ≤ 4", 5], ["4 < w ≤ 6", 4], ["6 < w ≤ 8", 4], ["8 < w ≤ 10", 9]], "Table: 0 to 2, 3; 2 to 4, 5; 4 to 6, 4; 6 to 8, 4; 8 to 10, 9."), a: "6 < w ≤ 8", w: ["Total 25: the 13th value", "3, 8, 12, then 16", "The modal class is 8 < w ≤ 10, but the median is not in it"] }
        ] },
        { name: "Section C – Complete the table", note: "The table shows the lengths of 25 phone calls.", table: { head: ["Length (t minutes)", "Frequency", "Midpoint", "Midpoint × frequency"], rows: [
          { cells: ["0 < t ≤ 4", "7", null, null], ans: [null, null, "2", "14"] },
          { cells: ["4 < t ≤ 8", "10", null, null], ans: [null, null, "6", "60"] },
          { cells: ["8 < t ≤ 12", "5", null, null], ans: [null, null, "10", "50"] },
          { cells: ["12 < t ≤ 16", "3", null, null], ans: [null, null, "14", "42"] }
        ] } },
        { name: "Section D – Estimate the mean", qs: [
          { q: "Use your table in Section C to work out an estimate for the mean length of a phone call.", a: "6.64 minutes", w: ["14 + 60 + 50 + 42 = 166", "166 ÷ 25"] },
          { q: "The table shows the heights of some plants. Work out an estimate for the mean height.", svg: vt(["Height (h cm)", "Frequency"], PLANT, "Table of plant heights: 0 to 10, 2; 10 to 20, 7; 20 to 30, 8; 30 to 40, 3."), a: "21 cm", w: ["5 × 2 + 15 × 7 + 25 × 8 + 35 × 3 = 10 + 105 + 200 + 105 = 420", "Total frequency: 20", "420 ÷ 20"] }
        ] },
        { name: "Section E – Horizontal tables", qs: [
          { q: "The table shows how long some students took to run 1 km. Calculate an estimate of the mean time.", svg: ht(["Time (t minutes)", "Frequency"], KM, "Horizontal table of times: 4 to 6, 5; 6 to 8, 9; 8 to 10, 4; 10 to 12, 2."), a: "7.3 minutes", w: ["Midpoints: 5, 7, 9, 11", "25 + 63 + 36 + 22 = 146", "146 ÷ 20"] },
          { q: "The table shows the ages of the members of a running club. Calculate an estimate of the mean age.", svg: ht(["Age (a years)", "Frequency"], AGE, "Horizontal table of ages: 10 to 20, 6; 20 to 30, 14; 30 to 40, 12; 40 to 50, 8."), a: "30.5 years", w: ["Midpoints: 15, 25, 35, 45", "90 + 350 + 420 + 360 = 1220", "Total frequency: 40", "1220 ÷ 40"] }
        ] },
        { name: "Section F – Zero frequencies", qs: [
          { q: "The table shows the masses of some cats. Calculate an estimate of the mean mass.", svg: vt(["Mass (m kg)", "Frequency"], CAT, "Table of cat masses: 2 to 3, 4; 3 to 4, 9; 4 to 5, 0; 5 to 6, 5; 6 to 7, 2."), a: "4.1 kg", w: ["Midpoints: 2.5, 3.5, 4.5, 5.5, 6.5", "10 + 31.5 + 0 + 27.5 + 13 = 82", "Total frequency: 20", "82 ÷ 20"] },
          { q: "The table shows how long some patients waited. Calculate an estimate of the mean waiting time.", svg: ht(["Time (t minutes)", "Frequency"], WAIT, "Horizontal table of waiting times: 0 to 10, 0; 10 to 20, 8; 20 to 30, 7; 30 to 40, 5."), a: "23.5 minutes", w: ["0 + 15 × 8 + 25 × 7 + 35 × 5 = 0 + 120 + 175 + 175 = 470", "Total frequency: 20", "470 ÷ 20"] }
        ] },
        { name: "Section G – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Estimate the mean length of a phone call in Section C.", lines: ["14 + 60 + 50 + 42 = 166", "166 ÷ 4 = 41.5 minutes"], a: "6.64 minutes", w: ["Divide by the total frequency, 25, not the number of classes", "166 ÷ 25"] },
          { q: "Estimate the mean length of a phone call in Section C.", lines: ["4 × 7 + 8 × 10 + 12 × 5 + 16 × 3 = 216", "216 ÷ 25 = 8.64 minutes"], a: "6.64 minutes", w: ["The end of each class was used. Use the midpoints 2, 6, 10, 14"] },
          { q: "Write down the modal class of the times in Section A.", lines: ["The modal class is 11."], a: "5 < t ≤ 10", w: ["11 is the highest frequency. The answer is the class"] }
        ] }
      ],
      ext: { qs: [
        { q: "The estimated mean age in this table is 14 years. Find x.", svg: vt(["Age (a years)", "Frequency"], [["0 < a ≤ 10", 5], ["10 < a ≤ 20", "𝑥"], ["20 < a ≤ 30", 3]], "Table of ages: 0 to 10, 5; 10 to 20, x; 20 to 30, 3."), a: "x = 12", w: ["Total of midpoint × frequency: 25 + 15x + 75 = 100 + 15x", "Total frequency: 8 + x", "100 + 15x = 14(8 + x)", "100 + 15x = 112 + 14x", "x = 12"] },
        { q: "The tables show the 5 km times of two teams. Ravi says Team B is faster because its modal class is lower. Estimate the mean time for each team. Do you agree with Ravi?", svg: ht(["Team A (t min)", "Frequency"], TA, "Team A: 20 to 25, 4; 25 to 30, 8; 30 to 35, 6; 35 to 40, 2.") + ht(["Team B (t min)", "Frequency"], TB, "Team B: 20 to 25, 7; 25 to 30, 3; 30 to 35, 4; 35 to 40, 6."), a: "Team A 29 min, Team B 29.75 min. No: Team A has the lower mean", w: ["A: 22.5 × 4 + 27.5 × 8 + 32.5 × 6 + 37.5 × 2 = 90 + 220 + 195 + 75 = 580, and 580 ÷ 20 = 29", "B: 22.5 × 7 + 27.5 × 3 + 32.5 × 4 + 37.5 × 6 = 157.5 + 82.5 + 130 + 225 = 595, and 595 ÷ 20 = 29.75", "Team B's modal class is lower, but on average Team A was faster"] },
        { q: "(a) Estimate the mean waiting time. (b) One more person then waited 52 minutes. Add the classes 40 < t ≤ 50 and 50 < t ≤ 60 to the table, and estimate the new mean to 1 decimal place.", svg: vt(["Time (t minutes)", "Frequency"], Q, "Table of waiting times: 0 to 10, 3; 10 to 20, 6; 20 to 30, 7; 30 to 40, 4."), a: "(a) 21 minutes (b) 22.6 minutes", w: ["(a) 15 + 90 + 175 + 140 = 420, and 420 ÷ 20 = 21", "(b) 40 < t ≤ 50 has frequency 0, and 50 < t ≤ 60 has frequency 1", "420 + 0 + 55 × 1 = 475, and 20 + 1 = 21", "475 ÷ 21 = 22.619…"] }
      ] }
    }
  };
})();

// ======================= U840 Drawing and interpreting frequency polygons =======================
NOTES.U840 = (() => {
  const F = "Frequency";
  const mAx = { x: [0, 8, 1], y: [0, 10, 1], ux: 40, uy: 20, mx: 2, xt: "Mass (m kg)", yt: F };
  const jAx = { x: [3, 7, 0.5], y: [0, 16, 2], ux: 70, uy: 14, mx: 1, xt: "Distance (d m)", yt: F };
  const cAx = { x: [0, 25, 5], y: [0, 18, 2], ux: 14, uy: 14, mx: 5, xt: "Temperature (t °C)", yt: F };
  const hAx = { x: [30, 60, 5], y: [0, 16, 2], ux: 10, uy: 14, mx: 5, xt: "Height (x cm)", yt: F };
  const HPTS = [[32.5, 4], [37.5, 7], [42.5, 11], [47.5, 15], [52.5, 9], [57.5, 3]];
  const wAx = { x: [0, 20, 4], y: [0, 10, 1], ux: 16, uy: 22, mx: 4, xt: "Waiting time (x minutes)", yt: F };
  const WPTS = [[2, 5], [6, 9], [10, 7], [14, 4], [18, 2]];
  const kAx = { x: [100, 140, 10], y: [0, 10, 1], ux: 8, uy: 20, mx: 5, xt: "Height (h cm)", yt: F };
  const KPTS = [[105, 3], [115, 8], [125, 6], [135, 3]];

  const apAx = { x: [60, 140, 20], y: [0, 14, 2], ux: 4, uy: 16, mx: 4, xt: "Mass (m g)", yt: F };
  const AP = [[70, 3], [90, 8], [110, 12], [130, 5]];
  const tAx = { x: [0, 50, 10], y: [0, 10, 1], ux: 7, uy: 20, mx: 5, xt: "Time (t seconds)", yt: F };
  const TT = [[5, 6], [15, 2], [25, 7], [35, 9], [45, 4]];
  const spAx = { x: [4, 12, 2], y: [0, 14, 2], ux: 40, uy: 16, mx: 2, xt: "Distance (d m)", yt: F };
  const SP = [[5, 3], [7, 10], [9, 13], [11, 6]];
  const rAx = { x: [0, 100, 20], y: [0, 14, 2], ux: 3.5, uy: 16, mx: 4, xt: "Rainfall (r mm)", yt: F };
  const RN = [[10, 12], [30, 7], [50, 9], [70, 4], [90, 2]];
  const agAx = { x: [0, 80, 10], y: [0, 35, 5], ux: 4, uy: 7, mx: 2, my: 5, xt: "Age (a years)", yt: F };
  const AG = [[7.5, 18], [22.5, 25], [37.5, 31], [52.5, 22], [67.5, 9]];
  const gAx = { x: [150, 200, 10], y: [0, 18, 2], ux: 6.4, uy: 12, mx: 2, xt: "Mass (m g)", yt: F };
  const GP = [[155, 5], [165, 9], [175, 16], [185, 11], [195, 4]];
  const lAx = { x: [60, 85, 5], y: [0, 20, 2], ux: 12, uy: 12, mx: 5, xt: "Length (x cm)", yt: F };
  const LP = [[62.5, 6], [67.5, 14], [72.5, 10], [77.5, 18], [82.5, 7]];
  const bAx = { x: [0, 25, 5], y: [0, 12, 2], ux: 14, uy: 18, mx: 5, xt: "Battery life (h hours)", yt: F };
  const BP = [[2.5, 3], [7.5, 8], [12.5, 11], [17.5, 6], [22.5, 2]];
  const sAx = { x: [140, 180, 10], y: [0, 10, 1], ux: 8, uy: 20, mx: 5, xt: "Height (h cm)", yt: F };
  const SPT = [[145, 4], [155, 9], [165, 5], [175, 2]];
  const zAx = { x: [0, 30, 5], y: [0, 10, 1], ux: 10, uy: 20, mx: 5, xt: "Time (t minutes)", yt: F };
  const abAx = { x: [10, 50, 10], y: [0, 12, 1], ux: 8, uy: 18, mx: 5, xt: "Time (t seconds)", yt: F };
  const PA = [[15, 3], [25, 9], [35, 5], [45, 3]], PB = [[15, 1], [25, 5], [35, 10], [45, 4]];
  const eAx = { x: [0, 50, 10], y: [0, 14, 2], ux: 7, uy: 16, mx: 5, xt: "Distance (x km)", yt: F };
  const EP = [[5, 6], [15, 12], [25, 10], [35, 8]];
  const qAx = { x: [0, 20, 4], y: [0, 10, 1], ux: 16, uy: 22, mx: 4, xt: "Time (x minutes)", yt: F };
  const QP = [[2, 4], [6, 7], [10, 9], [14, 6], [18, 4]];

  const row3 = (head, cls, fr, mid) => tab([[head, ...cls], ["Frequency", ...fr.map(String)], ["Midpoint", ...mid.map(String)]], "A table of classes, frequencies and midpoints.", { side: true, size: 13 });

  return {
    notes: [
      { h: "1. Completing a frequency polygon" },
      { p: "A frequency polygon shows a grouped frequency table. Plot each frequency above the **midpoint** of its class, then join the points in order with **straight lines**." },
      { ex: { q: "The first two points of a frequency polygon have been plotted. Complete the frequency polygon.", svg: row3("Mass (m kg)", ["0 < m ≤ 2", "2 < m ≤ 4", "4 < m ≤ 6", "6 < m ≤ 8"], [5, 8, 3, 6], [1, 3, 5, 7]) + one(mAx, [[1, 5], [3, 8]], "Axes with mass 0 to 8 and frequency 0 to 10. Points at (1, 5) and (3, 8) are joined."), w: ["Plot (5, 3) and (7, 6)", "Join each point to the next with a ruler"] } },
      { svg: one(mAx, [[1, 5], [3, 8], [5, 3], [7, 6]], "The completed frequency polygon through (1, 5), (3, 8), (5, 3) and (7, 6)."), cap: "The completed frequency polygon." },
      { h: "2. Drawing a frequency polygon" },
      { steps: ["Work out the midpoint of each class.", "Plot (midpoint, frequency) for each class.", "Join the points in order with straight lines.", "Do **not** join the last point back to the first."] },
      { ex: { q: "The table shows the long jump distances in a competition. Draw a frequency polygon.", svg: vt(["Distance (d m)", "Frequency"], [["3 < d ≤ 4", 2], ["4 < d ≤ 5", 9], ["5 < d ≤ 6", 14], ["6 < d ≤ 7", 5]], "Table of long jumps: 3 to 4, 2; 4 to 5, 9; 5 to 6, 14; 6 to 7, 5.") + one(jAx, [[3.5, 2], [4.5, 9], [5.5, 14], [6.5, 5]], "Frequency polygon through (3.5, 2), (4.5, 9), (5.5, 14) and (6.5, 5)."), w: ["Midpoints: 3.5, 4.5, 5.5, 6.5", "Plot (3.5, 2), (4.5, 9), (5.5, 14), (6.5, 5) and join them"] } },
      { h: "3. Labelling the axes and choosing a scale" },
      { p: "Put the classes along the horizontal axis and the frequency up the vertical axis. Choose equal steps so that the largest class and the largest frequency both fit." },
      { ex: { q: "Draw a frequency polygon for the temperatures in some cities. Label the axes and choose a scale.", svg: vt(["Temperature (t °C)", "Frequency"], [["0 < t ≤ 5", 3], ["5 < t ≤ 10", 9], ["10 < t ≤ 15", 16], ["15 < t ≤ 20", 12], ["20 < t ≤ 25", 4]], "Table of temperatures in classes of 5 degrees from 0 to 25: 3, 9, 16, 12, 4.") + one(cAx, [[2.5, 3], [7.5, 9], [12.5, 16], [17.5, 12], [22.5, 4]], "Frequency polygon through (2.5, 3), (7.5, 9), (12.5, 16), (17.5, 12) and (22.5, 4)."), w: ["Classes go up to 25: horizontal axis 0 to 25 in steps of 5", "Largest frequency is 16: vertical axis 0 to 18 in steps of 2", "Midpoints: 2.5, 7.5, 12.5, 17.5, 22.5"] } },
      { h: "4. The modal class from a frequency polygon" },
      { p: "The **highest point** shows the highest frequency. The modal class is the class whose **midpoint** is under that point." },
      { ex: { q: "The frequency polygon shows the heights of some plants, in classes 30 < x ≤ 35, 35 < x ≤ 40, and so on. What is the modal class?", svg: one(hAx, HPTS, "Frequency polygon with its highest point at (47.5, 15).", { ring: [[47.5, 15]] }), w: ["The highest point is above 47.5", "47.5 is the midpoint of 45 < x ≤ 50", "**45 < x ≤ 50**"] } },
      { h: "5. Reading a table from a frequency polygon" },
      { p: "Each point gives one row of the table: read **down** for the midpoint, and **across** for the frequency." },
      { ex: { q: "The frequency polygon shows the waiting times of some patients at a dentist. Complete the table, then find how many patients waited more than 8 minutes.", svg: one(wAx, WPTS, "Frequency polygon through (2, 5), (6, 9), (10, 7), (14, 4) and (18, 2).", { vl: [8] }) + vt(["Waiting time (x minutes)", "Frequency"], [["0 < x ≤ 4", 5], ["4 < x ≤ 8", 9], ["8 < x ≤ 12", 7], ["12 < x ≤ 16", 4], ["16 < x ≤ 20", 2]], "The completed table: 5, 9, 7, 4, 2."), w: ["More than 8 minutes: the last three classes", "7 + 4 + 2 = 13", "**13 patients**"] } },
      { h: "6. Estimating the mean from a frequency polygon" },
      { p: "The points are already at the midpoints. Multiply each midpoint by its frequency, add, and divide by the total frequency." },
      { ex: { q: "The frequency polygon shows the heights of some children. Calculate an estimate for the mean height.", svg: one(kAx, KPTS, "Frequency polygon through (105, 3), (115, 8), (125, 6) and (135, 3)."), w: ["105 × 3 + 115 × 8 + 125 × 6 + 135 × 3 = 315 + 920 + 750 + 405 = 2390", "Total frequency: 3 + 8 + 6 + 3 = 20", "2390 ÷ 20 = **119.5 cm**"] } },
      { tip: "Plot at the **midpoint** of each class, not at the end: (5, 3), not (6, 3)." }
    ],
    sheet: {
      title: "Frequency Polygons",
      intro: "Use a ruler to join the points. Do not join the last point to the first.",
      toolkit: ["Plot (midpoint, frequency)      Join in order with straight lines", "Modal class: under the highest point"],
      sections: [
        { name: "Section A – Complete the frequency polygon", qs: [
          { q: "The first two points have been plotted. Complete the frequency polygon.", svg: row3("Mass (m g)", ["60 < m ≤ 80", "80 < m ≤ 100", "100 < m ≤ 120", "120 < m ≤ 140"], [3, 8, 12, 5], [70, 90, 110, 130]) + one(apAx, AP.slice(0, 2), "Axes with mass 60 to 140 and frequency 0 to 14. Points at (70, 3) and (90, 8) are joined."), a: "See the graph", w: ["Plot (110, 12) and (130, 5), then join them"], asvg: one(apAx, AP, "Frequency polygon through (70, 3), (90, 8), (110, 12) and (130, 5).") },
          { q: "The first three points have been plotted. Complete the frequency polygon.", svg: row3("Time (t s)", ["0 < t ≤ 10", "10 < t ≤ 20", "20 < t ≤ 30", "30 < t ≤ 40", "40 < t ≤ 50"], [6, 2, 7, 9, 4], [5, 15, 25, 35, 45]) + one(tAx, TT.slice(0, 3), "Axes with time 0 to 50 and frequency 0 to 10. Points at (5, 6), (15, 2) and (25, 7) are joined."), a: "See the graph", w: ["Plot (35, 9) and (45, 4), then join them"], asvg: one(tAx, TT, "Frequency polygon through (5, 6), (15, 2), (25, 7), (35, 9) and (45, 4).") }
        ] },
        { name: "Section B – Draw on the axes", qs: [
          { q: "The table shows the shot put distances in a competition. Draw a frequency polygon on the axes.", svg: vt(["Distance (d m)", F], [["4 < d ≤ 6", 3], ["6 < d ≤ 8", 10], ["8 < d ≤ 10", 13], ["10 < d ≤ 12", 6]], "Table: 4 to 6, 3; 6 to 8, 10; 8 to 10, 13; 10 to 12, 6.") + one(spAx, [], "Blank axes: distance 4 to 12, frequency 0 to 14."), a: "See the graph", w: ["Midpoints: 5, 7, 9, 11"], asvg: one(spAx, SP, "Frequency polygon through (5, 3), (7, 10), (9, 13) and (11, 6).") },
          { q: "The table shows the rainfall on some days. Draw a frequency polygon on the axes.", svg: vt(["Rainfall (r mm)", F], [["0 < r ≤ 20", 12], ["20 < r ≤ 40", 7], ["40 < r ≤ 60", 9], ["60 < r ≤ 80", 4], ["80 < r ≤ 100", 2]], "Table: 0 to 20, 12; 20 to 40, 7; 40 to 60, 9; 60 to 80, 4; 80 to 100, 2.") + one(rAx, [], "Blank axes: rainfall 0 to 100, frequency 0 to 14."), a: "See the graph", w: ["Midpoints: 10, 30, 50, 70, 90"], asvg: one(rAx, RN, "Frequency polygon through (10, 12), (30, 7), (50, 9), (70, 4) and (90, 2).") }
        ] },
        { name: "Section C – Label the axes and choose a scale", qs: [
          { q: "The table shows the ages of the people at a concert. Label both axes, choose a suitable scale, and draw a frequency polygon.", svg: vt(["Age (a years)", F], [["0 < a ≤ 15", 18], ["15 < a ≤ 30", 25], ["30 < a ≤ 45", 31], ["45 < a ≤ 60", 22], ["60 < a ≤ 75", 9]], "Table: 0 to 15, 18; 15 to 30, 25; 30 to 45, 31; 45 to 60, 22; 60 to 75, 9.") + fp({ ...agAx, nums: false, xt: "", yt: "" }, [], "A blank grid, 8 large squares across and 7 large squares up."), a: "See the graph", w: ["Ages go up to 75: for example 0 to 80 in steps of 10", "Largest frequency is 31: for example 0 to 35 in steps of 5", "Midpoints: 7.5, 22.5, 37.5, 52.5, 67.5", "Other equal scales that fit are fine"], asvg: one(agAx, AG, "Frequency polygon through (7.5, 18), (22.5, 25), (37.5, 31), (52.5, 22) and (67.5, 9).") }
        ] },
        { name: "Section D – Modal class", qs: [
          { q: "The frequency polygon shows the masses of some apples, in classes 150 < m ≤ 160, 160 < m ≤ 170, and so on. What is the modal class?", svg: one(gAx, GP, "Frequency polygon with its highest point at (175, 16)."), a: "170 < m ≤ 180", w: ["The highest point is above 175, the midpoint of 170 < m ≤ 180"] },
          { q: "The frequency polygon shows the lengths of some fish, in classes 60 < x ≤ 65, 65 < x ≤ 70, and so on. What is the modal class?", svg: one(lAx, LP, "Frequency polygon with two peaks: (67.5, 14) and a higher one at (77.5, 18)."), a: "75 < x ≤ 80", w: ["The highest point is (77.5, 18), not the first peak", "77.5 is the midpoint of 75 < x ≤ 80"] }
        ] },
        { name: "Section E – Complete the table", note: "The frequency polygon shows how long some phone batteries lasted. Complete the table.", svg: one(bAx, BP, "Frequency polygon through (2.5, 3), (7.5, 8), (12.5, 11), (17.5, 6) and (22.5, 2)."), table: { head: ["Battery life (h hours)", "Frequency"], rows: [
          { cells: ["0 < h ≤ 5", null], ans: [null, "3"] },
          { cells: ["5 < h ≤ 10", null], ans: [null, "8"] },
          { cells: ["10 < h ≤ 15", null], ans: [null, "11"] },
          { cells: ["15 < h ≤ 20", null], ans: [null, "6"] },
          { cells: ["20 < h ≤ 25", null], ans: [null, "2"] }
        ] } },
        { name: "Section F – Using the frequency polygon", note: "Use the battery frequency polygon in Section E.", qs: [
          { q: "How many batteries were tested?", a: "30", w: ["3 + 8 + 11 + 6 + 2"] },
          { q: "How many batteries lasted more than 10 hours?", a: "19", w: ["11 + 6 + 2"] },
          { q: "What percentage of the batteries lasted 5 hours or less?", a: "10%", w: ["{3/30} = {10/100}"] }
        ] },
        { name: "Section G – Estimate the mean", qs: [
          { q: "Calculate an estimate for the mean battery life in Section E. Give your answer to 1 decimal place.", a: "11.8 hours", w: ["2.5 × 3 + 7.5 × 8 + 12.5 × 11 + 17.5 × 6 + 22.5 × 2", "= 7.5 + 60 + 137.5 + 105 + 45 = 355", "355 ÷ 30 = 11.83…"] },
          { q: "The frequency polygon shows the heights of some students. Calculate an estimate for the mean height.", svg: one(sAx, SPT, "Frequency polygon through (145, 4), (155, 9), (165, 5) and (175, 2)."), a: "157.5 cm", w: ["145 × 4 + 155 × 9 + 165 × 5 + 175 × 2 = 580 + 1395 + 825 + 350 = 3150", "Total frequency: 20", "3150 ÷ 20"] }
        ] },
        { name: "Section H – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Times: 0 < t ≤ 10 has 4, 10 < t ≤ 20 has 9 and 20 < t ≤ 30 has 7. Zak drew this frequency polygon.", svg: one(zAx, [[10, 4], [20, 9], [30, 7]], "Points plotted at (10, 4), (20, 9) and (30, 7), joined."), lines: ["I plotted each frequency at the end of its class."], a: "Plot at the midpoints: (5, 4), (15, 9), (25, 7)", asvg: one(zAx, [[5, 4], [15, 9], [25, 7]], "Frequency polygon through (5, 4), (15, 9) and (25, 7).") },
          { q: "Lily drew a frequency polygon for the same times.", svg: fp(zAx, [{ pts: [[5, 4], [15, 9], [25, 7]], close: true }], "Points at (5, 4), (15, 9) and (25, 7), joined into a closed triangle."), lines: ["I joined the last point back to the first to finish the shape."], a: "Leave it open", w: ["Do not join the last point to the first", "A frequency polygon is not a closed shape"] },
          { q: "Write down the modal class of the apple masses in Section D.", lines: ["The modal class is 16."], a: "170 < m ≤ 180", w: ["16 is the highest frequency. The answer is the class"] }
        ] }
      ],
      ext: { qs: [
        { q: "The frequency polygons show the reaction times of two groups, in classes 10 < t ≤ 20, 20 < t ≤ 30, and so on. Estimate the mean time for each group. Which group reacted faster? Give two reasons.", svg: fp(abAx, [{ pts: PA }, { pts: PB, dash: "7 5" }], "Two frequency polygons. Group A (solid) peaks at (25, 9). Group B (dashed) peaks at (35, 10).", { legend: [["Group A", ""], ["Group B", "7 5"]] }), a: "A 29 s, B 33.5 s. Group A was faster", w: ["A: 15 × 3 + 25 × 9 + 35 × 5 + 45 × 3 = 45 + 225 + 175 + 135 = 580, and 580 ÷ 20 = 29", "B: 15 × 1 + 25 × 5 + 35 × 10 + 45 × 4 = 15 + 125 + 350 + 180 = 670, and 670 ÷ 20 = 33.5", "Group A has the lower estimated mean", "Group A's modal class (20 < t ≤ 30) is lower than Group B's (30 < t ≤ 40)"] },
        { q: "40 people were asked how far they live from school, in classes 0 < x ≤ 10 up to 40 < x ≤ 50. The last point of the frequency polygon has been rubbed out. (a) Complete the frequency polygon. (b) Estimate the mean distance.", svg: one(eAx, EP, "Frequency polygon through (5, 6), (15, 12), (25, 10) and (35, 8); the last point is missing."), a: "(a) Plot (45, 4) (b) 23 km", w: ["(a) 6 + 12 + 10 + 8 = 36, and 40 − 36 = 4", "The last point is at (45, 4)", "(b) 30 + 180 + 250 + 280 + 180 = 920", "920 ÷ 40 = 23"], asvg: one(eAx, EP.concat([[45, 4]]), "The completed frequency polygon with (45, 4) added.", { ring: [[45, 4]] }) },
        { q: "The frequency polygon shows some times, in classes 0 < x ≤ 4, 4 < x ≤ 8, and so on. (a) Which class contains the median? (b) What percentage of the times were more than 12 minutes?", svg: one(qAx, QP, "Frequency polygon through (2, 4), (6, 7), (10, 9), (14, 6) and (18, 4)."), a: "(a) 8 < x ≤ 12 (b) 33.3%", w: ["(a) Total: 4 + 7 + 9 + 6 + 4 = 30, so the median is halfway between the 15th and 16th", "4 + 7 = 11, and 11 + 9 = 20: both are in 8 < x ≤ 12", "(b) 6 + 4 = 10, and 10 ÷ 30 × 100 = 33.3% (1 d.p.)"] }
      ] }
    }
  };
})();
// Keep inequalities such as 30 < x ≤ 35 on one line.
const keep = v => typeof v === "string" ? v.replace(/(\d) ([<≤]) ([a-z]) ([<≤]) (\d)/g, "$1\u00a0$2\u00a0$3\u00a0$4\u00a0$5")
  : Array.isArray(v) ? v.map(keep) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, keep(x)])) : v;
["U312", "U877", "U840"].forEach(c => NOTES[c] = keep(NOTES[c]));
// Shared with the end of topic tests.
window.Y9GD = { tab, vt, ht, fp, one };
// ---------- Your turn ----------
{
  const cls = (v, a, w, n) => [...Array(n)].map((_, i) => `${a + i * w} < ${v} ≤ ${a + (i + 1) * w}`);
  const tb = (head, v, a, w, fr, label) => vt(head, cls(v, a, w, fr.length).map((c, i) => [c, fr[i]]), label);
  const BK = cls("n", 0, 5, 5);
  NOTES.U312.t = [
    ["The table shows the number of books some students read last year. How many students read more than 10 but no more than 15 books? Which class has a frequency of 7?", [["Students", 14], ["Class with frequency 7", { pick: BK, i: 3 }]], "More than 10 but no more than 15 is the class 10 < n ≤ 15.", ["10 < n ≤ 15 has frequency 14", "Find 7 in the frequency column, then read across: 15 < n ≤ 20"], { svg: tb(["Books (n)", "Frequency"], "n", 0, 5, [6, 11, 14, 7, 2], "Table of books read: 0 to 5, 6; 5 to 10, 11; 10 to 15, 14; 15 to 20, 7; 20 to 25, 2.") }],
    ["The table shows how long some students take to walk to school. How many students take less than 10 minutes?", 13, "Less than 10 minutes is the first two classes.", ["The first two classes: 4 + 9", "13 students"], { u: "students", svg: tb(["Time (t minutes)", "Frequency"], "t", 0, 5, [4, 9, 12, 5], "Table of walking times: 0 to 5, 4; 5 to 10, 9; 10 to 15, 12; 15 to 20, 5.") }],
    ["The table shows the masses of some melons. How many melons weigh more than 1 kg but no more than 4 kg?", 24, "Mark the first and last classes in the range, then add every frequency between them.", ["The range starts at 1 < m ≤ 2 and ends at 3 < m ≤ 4", "6 + 10 + 8 = 24 melons"], { svg: tb(["Mass (m kg)", "Frequency"], "m", 0, 1, [3, 6, 10, 8, 5, 2], "Table of melon masses in classes of 1 kg from 0 to 6: 3, 6, 10, 8, 5, 2.") }],
    ["The table shows how long some people spent on their phones yesterday. What fraction of the people spent more than 30 minutes?", "3/20", "Find the total first.", ["Total: 5 + 8 + 4 + 3 = 20", "More than 30 minutes is the class 30 < t ≤ 40: 3", "{3/20}"], { svg: tb(["Time (t minutes)", "Frequency"], "t", 0, 10, [5, 8, 4, 3], "Table of phone times: 0 to 10, 5; 10 to 20, 8; 20 to 30, 4; 30 to 40, 3.") }],
    ["The table shows the times taken by some swimmers to swim 50 m. What percentage of the swimmers took 50 seconds or less?", 55, "Make a fraction out of the total, then change it to a percentage.", ["Total: 3 + 8 + 6 + 2 + 1 = 20", "50 seconds or less is the first two classes: 3 + 8 = 11", "{11/20} = {55/100} = 55%"], { u: "%", svg: tb(["Time (t seconds)", "Frequency"], "t", 40, 5, [3, 8, 6, 2, 1], "Table of swimming times in classes of 5 seconds from 40 to 65: 3, 8, 6, 2, 1.") }]
  ];
  NOTES.U312.g = [["In the class 10 < n ≤ 15, the value 10 is [?not] included and the value 15 [?is] included.", "To find a fraction, put the frequency over the [?total] frequency."], ["not", "is", "total"]];

  const IX = cls("x", 0, 5, 4), DX = cls("d", 0, 5, 5);
  NOTES.U877.t = [
    ["The lengths of some leaves are shown in the table. What is the modal class?", { pick: IX, i: 2 }, "Find the highest frequency.", ["The highest frequency is 15", "10 < x ≤ 15"], { svg: tb(["Length (x cm)", "Frequency"], "x", 0, 5, [7, 11, 15, 6], "Table of leaf lengths: 0 to 5, 7; 5 to 10, 11; 10 to 15, 15; 15 to 20, 6.") }],
    ["The table shows how far some people cycled. In which class does the median lie?", { pick: DX, i: 1 }, "Find the total, then the position of the median: (total + 1) ÷ 2.", ["Total: 6 + 10 + 8 + 4 + 3 = 31", "The median is the {(31 + 1)/2} = 16th value", "The first two classes hold the 1st to 16th (6 + 10 = 16)", "5 < d ≤ 10"], { svg: tb(["Distance (d km)", "Frequency"], "d", 0, 5, [6, 10, 8, 4, 3], "Table of distances: 0 to 5, 6; 5 to 10, 10; 10 to 15, 8; 15 to 20, 4; 20 to 25, 3.") }],
    ["The table shows the thickness of some books. Work out an estimate for the mean thickness.", 6.8, "Use the midpoints: 2, 6, 10, 14. Multiply each by its frequency.", ["Midpoints: 2, 6, 10, 14", "2 × 5 + 6 × 8 + 10 × 5 + 14 × 2 = 10 + 48 + 50 + 28 = 136", "Total frequency: 20", "136 ÷ 20 = 6.8 mm"], { u: "mm", svg: tb(["Thickness (t mm)", "Frequency"], "t", 0, 4, [5, 8, 5, 2], "Table of book thicknesses: 0 to 4, 5; 4 to 8, 8; 8 to 12, 5; 12 to 16, 2.") }],
    ["The table shows the heights of some adults. Calculate an estimate of the mean height.", 167.5, "Midpoints: 155, 165, 175, 185.", ["Midpoints: 155, 165, 175, 185", "155 × 4 + 165 × 9 + 175 × 5 + 185 × 2 = 620 + 1485 + 875 + 370 = 3350", "Total frequency: 4 + 9 + 5 + 2 = 20", "3350 ÷ 20 = 167.5 cm"], { u: "cm", svg: ht(["Height (h cm)", "Frequency"], cls("h", 150, 10, 4).map((c, i) => [c, [4, 9, 5, 2][i]]), "Horizontal table of heights in classes of 10 cm from 150 to 190: 4, 9, 5, 2.") }],
    ["The table shows the masses of some parcels. Calculate an estimate of the mean mass.", 14, "A class with frequency 0 adds nothing, but keep it in the table.", ["Midpoints: 2.5, 7.5, 12.5, 17.5, 22.5", "5 + 45 + 0 + 140 + 90 = 280", "Total frequency: 20", "280 ÷ 20 = 14 kg"], { u: "kg", svg: tb(["Mass (m kg)", "Frequency"], "m", 0, 5, [2, 6, 0, 8, 4], "Table of parcel masses in classes of 5 kg from 0 to 25: 2, 6, 0, 8, 4.") }]
  ];
  NOTES.U877.g = [["The class with the highest frequency is the [?modal] class.", "To estimate the mean, multiply each [?midpoint] by its frequency.", "Divide by the total [?frequency], not by the number of classes."], ["modal", "midpoint", "frequency"]];

  const PT = (a, label = "All the points (like (1, 4), (3, 7))") => ({ kind: "pts", ans: a, label });
  const mA = { x: [0, 8, 1], y: [0, 10, 2], ux: 40, uy: 18, xt: "Mass (m kg)", yt: "Frequency" };
  const wA = { x: [0, 15, 3], y: [0, 12, 2], ux: 20, uy: 16, xt: "Waiting time (minutes)", yt: "Frequency" };
  const hA = { x: [20, 45, 5], y: [0, 14, 2], ux: 12, uy: 14, xt: "Height (cm)", yt: "Frequency" };
  const aA = { x: [10, 50, 10], y: [0, 10, 2], ux: 7, uy: 18, xt: "Age (years)", yt: "Frequency" };
  NOTES.U840.t = [
    ["The first two points of a frequency polygon have been plotted. Where should the other two points go?", PT([[5, 6], [7, 2]]), "Plot each frequency above the midpoint of its class.", ["Midpoints of the last two classes: 5 and 7", "Plot (5, 6) and (7, 2), and join them with a ruler"], { svg: tb(["Mass (m kg)", "Frequency"], "m", 0, 2, [4, 7, 6, 2], "Table of masses: 0 to 2, 4; 2 to 4, 7; 4 to 6, 6; 6 to 8, 2.") + one(mA, [[1, 4], [3, 7]], "Axes with mass 0 to 8 and frequency 0 to 10. Points at (1, 4) and (3, 7) are joined.") }],
    ["The table shows the heights of some seedlings. Write down the points you would plot for a frequency polygon.", PT([[10.5, 3], [11.5, 8], [12.5, 12], [13.5, 5]]), "Use the midpoint of each class with its frequency.", ["Midpoints: 10.5, 11.5, 12.5, 13.5", "(10.5, 3), (11.5, 8), (12.5, 12), (13.5, 5)"], { svg: tb(["Height (h cm)", "Frequency"], "h", 10, 1, [3, 8, 12, 5], "Table of seedling heights: 10 to 11, 3; 11 to 12, 8; 12 to 13, 12; 13 to 14, 5.") }],
    ["You are drawing a frequency polygon for this table. What is the first midpoint you plot? The vertical axis goes up in 2s: what is the smallest top value it can have?", [["First midpoint", 2], ["Vertical axis up to", 14]], "The midpoint of 0 < t ≤ 4 is halfway between 0 and 4.", ["Midpoint of 0 < t ≤ 4: 2", "Largest frequency is 13: in steps of 2, go up to 14"], { svg: tb(["Temperature (t °C)", "Frequency"], "t", 0, 4, [2, 7, 13, 9, 3], "Table of temperatures in classes of 4 degrees from 0 to 20: 2, 7, 13, 9, 3.") }],
    ["The frequency polygon shows the heights of some plants, in classes 20 < x ≤ 25, 25 < x ≤ 30, and so on. What is the modal class?", { pick: cls("x", 20, 5, 5), i: 2 }, "Find the highest point, then the class whose midpoint it is above.", ["The highest point is above 32.5", "32.5 is the midpoint of 30 < x ≤ 35"], { svg: one(hA, [[22.5, 4], [27.5, 9], [32.5, 13], [37.5, 7], [42.5, 3]], "Frequency polygon through (22.5, 4), (27.5, 9), (32.5, 13), (37.5, 7) and (42.5, 3).") }],
    ["The frequency polygon shows the waiting times of some patients, in classes 0 < x ≤ 3, 3 < x ≤ 6, and so on. How many patients waited more than 6 minutes?", 18, "Read the frequency of each class from its point. Which classes are more than 6?", ["The points give 4, 8, 10, 5, 3", "More than 6 minutes: the last three classes", "10 + 5 + 3 = 18 patients"], { u: "patients", svg: one(wA, [[1.5, 4], [4.5, 8], [7.5, 10], [10.5, 5], [13.5, 3]], "Frequency polygon through (1.5, 4), (4.5, 8), (7.5, 10), (10.5, 5) and (13.5, 3).") }],
    ["The frequency polygon shows the ages of some club members. Calculate an estimate for the mean age.", 27.5, "Each point is (midpoint, frequency). Multiply them, add, then divide by the total frequency.", ["15 × 4 + 25 × 9 + 35 × 5 + 45 × 2 = 60 + 225 + 175 + 90 = 550", "Total frequency: 4 + 9 + 5 + 2 = 20", "550 ÷ 20 = 27.5 years"], { u: "years", svg: one(aA, [[15, 4], [25, 9], [35, 5], [45, 2]], "Frequency polygon through (15, 4), (25, 9), (35, 5) and (45, 2).") }]
  ];
  NOTES.U840.g = [["In a frequency polygon, plot each frequency at the [?midpoint] of its class.", "Join the points with straight lines using a [?ruler]."], ["midpoint", "ruler", "end"]];
}
})();
