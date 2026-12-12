// Year 9 Summer: Collecting and presenting data (Sparx U322, U571, U520, U717). Style guide: docs/worksheet-style.md
// Each topic follows the Sparx learning points in order. All data sets are made up for practice.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, sector } = window.D;
const INK = "#17223b", GRID = "#bccbea";
const FILL = ["#ffffff", "#d9dde4", "#9aa2b0", "#5c6475"];
const big = s => s.replace('class="dg"', 'class="dg big"');
const f = v => (v < 0 ? "−" : "") + String(Math.round(Math.abs(v) * 100) / 100);
const rect = (x, y, w, h, fill) => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(h, 0).toFixed(1)}" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`;
const vtext = (x, y, s) => `<text transform="translate(${x},${y.toFixed(1)}) rotate(-90)" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="middle" fill="${INK}">${s}</text>`;
// Legend row: [[name, fill]] starting at x, y.
const legend = (items, x, y) => items.map(([n, fl], i) => rect(x + i * 120, y - 7, 14, 14, fl) + t(x + i * 120 + 20, y, n, { size: 13, a: "start" })).join("");

// ---------- bar charts ----------
// o = {cats, series: [vals...], names, ymax, ystep, yt, xt, bw, gap, stacked, h, touch}
function bars(o) {
  const ns = o.series.length, bw = o.bw || (ns > 1 && !o.stacked ? 24 : 40), gap = o.touch ? 0 : (o.gap ?? 20), H = o.h || 200;
  const per = (o.stacked ? 1 : ns) * bw + gap, x0 = 62, top = o.names ? 34 : 14;
  const W = x0 + o.cats.length * per + (o.touch ? 20 : 12) + 4, Y = v => top + H - v / o.ymax * H;
  let s = "";
  for (let v = 0; v <= o.ymax + 1e-9; v += o.ystep) s += ln(x0, Y(v), W - 8, Y(v), { c: GRID, w: 1 }) + t(x0 - 7, Y(v), f(v), { size: 12, a: "end" });
  o.cats.forEach((c, i) => {
    const x = x0 + (o.touch ? 10 : gap / 2) + i * per;
    let base = 0;
    o.series.forEach((vals, j) => {
      const v = vals[i], fl = ns > 1 ? FILL[j] : FILL[1];
      if (o.stacked) { s += rect(x, Y(base + v), bw, Y(base) - Y(base + v), fl); base += v; }
      else s += rect(x + j * bw, Y(v), bw, Y(0) - Y(v), fl);
    });
    if (!o.edges) s += t(x + (o.stacked ? 1 : ns) * bw / 2, top + H + 15, c, { size: 12 });
  });
  if (o.edges) o.edges.forEach((e, i) => s += t(x0 + 10 + i * per, top + H + 15, e, { size: 12 }));
  s += ln(x0, top, x0, top + H, { w: 1.8 }) + ln(x0, top + H, W - 8, top + H, { w: 1.8 });
  if (o.xt) s += t((x0 + W) / 2, top + H + 36, o.xt, { size: 13, b: true });
  s += vtext(14, top + H / 2, o.yt || "Frequency");
  if (o.names) s += legend(o.names.map((n, j) => [n, FILL[j]]), x0 + 4, 14);
  return big(svg(W, top + H + (o.xt ? 48 : 30), s, o.label || "A bar chart.", W));
}
// Back-to-back bar chart. o = {rows (labels), L, R (frequencies), names: [left, right], max, step, mid (centre heading)}
function backBars(o) {
  const n = o.rows.length, rh = 30, sc = 150 / o.max, cx = 200, cw = 46, top = 40;
  const lx = cx - cw / 2, rx = cx + cw / 2, H = n * rh, W = 400;
  let s = t(lx - 75, 14, o.names[0], { size: 14, b: true }) + t(rx + 75, 14, o.names[1], { size: 14, b: true }) + t(cx, top - 10, o.mid || "", { size: 12, b: true });
  for (let v = 0; v <= o.max + 1e-9; v += o.step) { s += ln(lx - v * sc, top, lx - v * sc, top + H, { c: GRID, w: 1 }) + ln(rx + v * sc, top, rx + v * sc, top + H, { c: GRID, w: 1 }); s += t(lx - v * sc, top + H + 14, f(v), { size: 12 }) + t(rx + v * sc, top + H + 14, f(v), { size: 12 }); }
  o.rows.forEach((r, i) => { const y = top + i * rh; s += rect(lx - o.L[i] * sc, y + 5, o.L[i] * sc, rh - 10, FILL[1]) + rect(rx, y + 5, o.R[i] * sc, rh - 10, FILL[2]) + t(cx, y + rh / 2, r, { size: 14, b: true }); });
  s += ln(lx, top, lx, top + H, { w: 1.8 }) + ln(rx, top, rx, top + H, { w: 1.8 });
  s += t(lx - 75, top + H + 34, "Frequency", { size: 12, b: true }) + t(rx + 75, top + H + 34, "Frequency", { size: 12, b: true });
  return big(svg(W, top + H + 44, s, o.label || "A back-to-back bar chart.", W));
}
// ---------- line graph ----------
// o = {xs, series: [{name, vals, dash, lab: [dx, dy]}], ymin, ymax, ystep, yt, xt, xfmt}
function lines(o) {
  const n = o.xs.length, dx = o.dx || 38, H = o.h || 220, x0 = 62, top = 14, W = x0 + (n - 1) * dx + 74;
  const X = i => x0 + 14 + i * dx, Y = v => top + H - (v - o.ymin) / (o.ymax - o.ymin) * H;
  let s = "";
  for (let v = o.ymin; v <= o.ymax + 1e-9; v += o.ystep) s += ln(x0, Y(v), X(n - 1) + 14, Y(v), { c: GRID, w: 1 }) + t(x0 - 7, Y(v), f(v), { size: 12, a: "end" });
  o.xs.forEach((x, i) => s += ln(X(i), top, X(i), top + H, { c: "#e2e9f7", w: 1 }) + t(X(i), top + H + 15, String(x), { size: 12 }));
  o.series.forEach(se => {
    s += `<polyline points="${se.vals.map((v, i) => X(i).toFixed(1) + "," + Y(v).toFixed(1)).join(" ")}" fill="none" stroke="${INK}" stroke-width="2"${se.dash ? ` stroke-dasharray="${se.dash}"` : ""}/>`;
    se.vals.forEach((v, i) => s += `<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="3" fill="${INK}"/>`);
    const [ldx, ldy] = se.lab || [8, 0];
    s += t(X(n - 1) + ldx, Y(se.vals[n - 1]) + ldy, se.name, { size: 13, b: true, a: "start" });
  });
  s += ln(x0, top, x0, top + H, { w: 1.8 }) + ln(x0, top + H, X(n - 1) + 14, top + H, { w: 1.8 });
  s += t((x0 + X(n - 1)) / 2 + 7, top + H + 36, o.xt, { size: 13, b: true }) + vtext(14, top + H / 2, o.yt);
  return big(svg(W, top + H + 48, s, o.label || "A line graph.", W));
}
// ---------- pie chart ----------
// vals are angles (degrees). o = {r, ang (show angles), title}
function pie(cats, vals, o = {}) {
  const R = o.r || 78, c = R + 62, top = (o.title ? 26 : 0) + R + 30 - c;
  let s = o.title ? t(c, 13, o.title, { size: 14, b: true }) : "", a = 90;
  vals.forEach((d, i) => {
    const m = (a - d / 2) * Math.PI / 180;
    s += sector(c, c + top, R, a - d, a, { fill: FILL[i % 4], w: 1.6 });
    const lr = R + 18, lx = c + lr * Math.cos(m), ly = c + top - lr * Math.sin(m), an = Math.cos(m) > 0.25 ? "start" : Math.cos(m) < -0.25 ? "end" : "middle";
    s += t(lx, ly, cats[i], { size: 13, a: an });
    if (o.ang) s += t(c + R * 0.6 * Math.cos(m), c + top - R * 0.6 * Math.sin(m), d + "°", { size: 12, b: true, c: i === 3 ? "#fff" : INK });
    a -= d;
  });
  return big(svg(2 * c, c + top + R + 30, s, o.label || "A pie chart.", 2 * c));
}
// ---------- stem-and-leaf ----------
// o = {stems, right: [[leaves]], left: [[leaves]] (optional, written nearest the stem first), names, key}
function stemLeaf(o) {
  const cw = 20, rh = 28, n = o.stems.length, back = !!o.left;
  const lw = back ? Math.max(...o.left.map(l => l.length)) * cw + 16 : 0, sw = 40, rw = Math.max(...o.right.map(l => l.length)) * cw + 16;
  const top = o.names ? 30 : 8, sx = lw + sw / 2, W = lw + sw + rw + 4;
  let s = "";
  if (o.names) { if (back) s += t(lw / 2, 14, o.names[0], { size: 14, b: true }); s += t(lw + sw + rw / 2, 14, o.names[back ? 1 : 0], { size: 14, b: true }); }
  o.stems.forEach((st, i) => {
    const y = top + i * rh + rh / 2;
    s += t(sx, y, String(st), { size: 15 });
    o.right[i].forEach((l, j) => s += t(lw + sw + 12 + j * cw, y, String(l), { size: 15 }));
    if (back) o.left[i].forEach((l, j) => s += t(lw - 12 - j * cw, y, String(l), { size: 15 }));
  });
  s += ln(lw + sw, top, lw + sw, top + n * rh, { w: 1.6 });
  if (back) s += ln(lw, top, lw, top + n * rh, { w: 1.6 });
  const H = top + n * rh + 28;
  s += t(back ? 4 : 4, H - 10, o.key, { size: 12, a: "start" });
  return big(svg(Math.max(W, 260), H, s, o.label || "A stem-and-leaf diagram.", Math.max(W, 260)));
}
// ---------- scatter graph with two groups (× and ○) ----------
function sc2(o, A, B, extra = [], label = "A scatter graph.") {
  const [xa, xb, xs] = o.x, [ya, yb, ys] = o.y, ux = o.ux, uy = o.uy, L = 66, Bm = 48, T = o.names ? 34 : 12, R = 18;
  const W = L + (xb - xa) * ux + R, H = T + (yb - ya) * uy + Bm, X = v => L + (v - xa) * ux, Y = v => T + (yb - v) * uy;
  let s = "";
  for (let v = xa; v <= xb + 1e-9; v += xs / 2) s += ln(X(v), Y(ya), X(v), Y(yb), { c: GRID, w: 1 });
  for (let v = ya; v <= yb + 1e-9; v += ys / 2) s += ln(X(xa), Y(v), X(xb), Y(v), { c: GRID, w: 1 });
  s += ln(X(xa), Y(ya), X(xb), Y(ya), { w: 1.8 }) + ln(X(xa), Y(ya), X(xa), Y(yb), { w: 1.8 });
  for (let v = xa; v <= xb + 1e-9; v += xs) s += t(X(v), Y(ya) + 15, f(v), { size: 12 });
  for (let v = ya; v <= yb + 1e-9; v += ys) s += t(X(xa) - 7, Y(v), f(v), { size: 12, a: "end" });
  s += t((X(xa) + X(xb)) / 2, H - 11, o.xt, { size: 13, b: true }) + vtext(13, (Y(ya) + Y(yb)) / 2, o.yt);
  const cross = (x, y) => { const a = X(x), b = Y(y), r = 4.5; return ln(a - r, b - r, a + r, b + r, { w: 1.8 }) + ln(a - r, b + r, a + r, b - r, { w: 1.8 }); };
  const ring = (x, y) => `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="4.5" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
  A.forEach(p => s += cross(...p)); B.forEach(p => s += ring(...p));
  extra.forEach(([x, y]) => s += `<rect x="${(X(x) - 5).toFixed(1)}" y="${(Y(y) - 5).toFixed(1)}" width="10" height="10" fill="${INK}"/>`);
  if (o.names) s += `<g>${(() => { const a = L + 10, b = 15, r = 4.5; return ln(a - r, b - r, a + r, b + r, { w: 1.8 }) + ln(a - r, b + r, a + r, b - r, { w: 1.8 }) + t(a + 12, b, o.names[0], { size: 13, a: "start" }) + `<circle cx="${a + 112}" cy="${b}" r="4.5" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` + t(a + 124, b, o.names[1], { size: 13, a: "start" }) + (extra.length ? `<rect x="${a + 222}" y="${b - 5}" width="10" height="10" fill="${INK}"/>` + t(a + 238, b, o.names[2] || "New", { size: 13, a: "start" }) : ""); })()}</g>`;
  return big(svg(W, H, s, label, W));
}
// ---------- data table ----------
function dt(rows, label, cw = 52, hw = 150) {
  const rh = 32; let s = "", y = 1;
  rows.forEach(r => { let x = 1; r.forEach((c, j) => { const w = j === 0 ? hw : cw; s += `<rect x="${x}" y="${y}" width="${w}" height="${rh}" fill="${j === 0 ? "#f1f3f6" : "#fff"}" stroke="${INK}" stroke-width="1.2"/>` + t(x + w / 2, y + rh / 2, c, { size: 14, b: j === 0 }); x += w; }); y += rh; });
  const W = hw + cw * (rows[0].length - 1) + 2;
  return big(svg(W, y + 1, s, label, W));
}
// A short data set shown as a captioned box of text.
function box(title, lines2, label) {
  const W = 330, rh = 24, H = 40 + lines2.length * rh;
  let s = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="#fff" stroke="${INK}" stroke-width="1.2"/>` + t(14, 20, title, { size: 14, b: true, a: "start" });
  lines2.forEach((l, i) => s += t(14, 44 + i * rh, l, { size: 14, a: "start" }));
  return big(svg(W, H, s, label || title, W));
}

// Put several diagrams side by side in one picture.
function side(...list) {
  let x = 0, H = 0, body = "", label = [];
  list.forEach(g => {
    const m = g.match(/viewBox="0 0 (\d+) (\d+)"/), w = +m[1], h = +m[2];
    label.push((g.match(/aria-label="([^"]*)"/) || [])[1] || "");
    body += `<svg x="${x}" y="0" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${g.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "")}</svg>`;
    x += w + 24; H = Math.max(H, h);
  });
  return big(svg(x - 24, H, body, label.join(" "), x - 24));
}

// ======================= U322 Types of data =======================
NOTES.U322 = (() => {
  const pets = bars({ cats: ["0", "1", "2", "3", "4"], series: [[6, 9, 7, 3, 1]], ymax: 10, ystep: 2, xt: "Number of pets", label: "Bar chart of the number of pets owned by 26 students." });
  const hts = bars({ cats: ["", "", "", "", ""], edges: ["140", "150", "160", "170", "180", "190"], touch: true, bw: 50, series: [[3, 8, 11, 6, 2]], ymax: 12, ystep: 2, xt: "Height (cm)", label: "Bar chart of heights with touching bars from 140 to 190 cm." });
  const fruit = bars({ cats: ["Apple", "Banana", "Grape", "Mango"], series: [[7, 5, 3, 6]], ymax: 8, ystep: 2, xt: "Favourite fruit", label: "Bar chart of favourite fruit." });
  const sib = bars({ cats: ["0", "1", "2", "3"], series: [[4, 9, 5, 2]], ymax: 10, ystep: 2, xt: "Number of brothers and sisters", label: "Bar chart of the number of brothers and sisters." });
  const times = bars({ cats: ["", "", "", ""], edges: ["10", "12", "14", "16", "18"], touch: true, bw: 56, series: [[2, 7, 9, 4]], ymax: 10, ystep: 2, xt: "Time to run 100 m (seconds)", label: "Bar chart of 100 m times with touching bars from 10 to 18 seconds." });
  const goals = bars({ cats: ["0", "1", "2", "3", "4", "5"], series: [[4, 7, 6, 3, 1, 1]], ymax: 8, ystep: 2, xt: "Goals in a match", label: "Bar chart of the number of goals in 22 matches." });
  const timesGap = bars({ cats: ["10–12", "12–14", "14–16", "16–18"], series: [[2, 7, 9, 4]], ymax: 10, ystep: 2, bw: 46, xt: "Time to run 100 m (seconds)", label: "The 100 m times drawn with gaps between the bars." });
  return {
    notes: [
      { h: "1. Qualitative or quantitative?" },
      { p: "**Qualitative** data is words or categories, such as eye colour or car brand. **Quantitative** data is numbers, such as height or the number of siblings." },
      { ex: { q: "Decide if each data set is qualitative or quantitative: (a) Shoe brand (b) Height (c) Hair colour (d) Number of siblings", w: ["(a) a word: **qualitative**", "(b) a number: **quantitative**", "(c) a word: **qualitative**", "(d) a number: **quantitative**"] } },
      { h: "2. Discrete or continuous?" },
      { p: "Quantitative data is either **discrete** or **continuous**. Discrete data is **counted** and can only take certain values. Continuous data is **measured** and can take any value in a range." },
      { ex: { q: "Decide if each data set is discrete or continuous: (a) Number of goals (b) Mass (c) Time (d) Number of pages in a book", w: ["(a) counted: **discrete**", "(b) measured: **continuous**", "(c) measured: **continuous**", "(d) counted: **discrete**"] } },
      { h: "3. When it could be either" },
      { p: "Some data sets can be argued either way. Explain using **counted** or **measured**, and how the values are written down." },
      { ex: { q: "Dan says the data set 'Age' is discrete. Eve says it is continuous. Why might each of them think this?", w: ["Dan: age is usually given as a whole number of years, such as 13 or 14", "Eve: age increases all the time, so it can take any value, such as 13.62 years"] } },
      { tip: "Shoe size is discrete even though 5.5 is a shoe size: only certain sizes exist." },
      { h: "4. Primary or secondary?" },
      { list: ["**Primary data**: you collect it yourself, for example with a survey, an experiment or by counting.", "**Secondary data**: someone else collected it, for example a website, a newspaper or a government report."] },
      { ex: { q: "Decide if each data set is primary or secondary: (a) Heights you measured in your class (b) Rainfall data from a weather website", w: ["(a) you collected it: **primary**", "(b) someone else collected it: **secondary**"] } },
      { h: "5. Data in charts" },
      { p: "Look at what is along the bottom of the chart. Words mean **qualitative**. Separate whole numbers with gaps between the bars mean **discrete**. A measured scale with touching bars means **continuous**." },
      { svg: pets, cap: "Number of pets: counted, so **discrete**." },
      { svg: hts, cap: "Height: measured on a scale with touching bars, so **continuous**." }
    ],
    sheet: {
      title: "Types of Data",
      intro: "Give a reason where you are asked.",
      toolkit: ["Qualitative: words      Quantitative: numbers", "Discrete: counted      Continuous: measured      Primary: you collect it"],
      sections: [
        { name: "Section A – Qualitative or quantitative?", cols: true, qs: [
          { q: "Eye colour", a: "Qualitative" },
          { q: "Temperature", a: "Quantitative" },
          { q: "Favourite sport", a: "Qualitative" },
          { q: "Mass of an apple", a: "Quantitative" },
          { q: "Make of phone", a: "Qualitative" },
          { q: "Number of texts sent", a: "Quantitative" }
        ] },
        { name: "Section B – Discrete or continuous?", table: { head: ["Data set", "Discrete or continuous"], rows: [
          { cells: ["Number of people on a bus", null], ans: [null, "Discrete"] },
          { cells: ["Length of a leaf", null], ans: [null, "Continuous"] },
          { cells: ["Time taken to solve a puzzle", null], ans: [null, "Continuous"] },
          { cells: ["Number of sweets in a bag", null], ans: [null, "Discrete"] },
          { cells: ["Volume of water in a glass", null], ans: [null, "Continuous"] },
          { cells: ["Dress size", null], ans: [null, "Discrete"] }
        ] } },
        { name: "Section C – Explain the classification", qs: [
          { q: "Sam thinks the data set 'Hand span, to the nearest cm' is discrete. Why might he think this?", a: "The values are written as whole numbers, such as 18, 19 or 20" },
          { q: "Priya thinks the same data set is continuous. Why might she think this?", a: "Hand span is a length: it is measured and can take any value" },
          { q: "Leo says 'Hours of sleep' is discrete because people say 7 or 8 hours. Explain why it is continuous.", a: "Time is measured and can take any value, such as 7.4 hours" }
        ] },
        { name: "Section D – Primary or secondary?", qs: [
          { q: "Results from a survey you carried out in your school", a: "Primary" },
          { q: "Football results copied from a sports website", a: "Secondary" },
          { q: "The number of birds you counted in a park", a: "Primary" },
          { q: "Population figures from a government report", a: "Secondary" },
          { q: "Your readings from a science experiment", a: "Primary" },
          { q: "Temperatures printed in a newspaper", a: "Secondary" }
        ] },
        { name: "Section E – Data in charts", note: "Is the data in each chart qualitative, discrete or continuous?", qs: [
          { q: "Favourite fruit", svg: fruit, a: "Qualitative", w: ["The categories are words"] },
          { q: "Brothers and sisters", svg: sib, a: "Discrete", w: ["The number of brothers and sisters is counted"] },
          { q: "Time to run 100 m", svg: times, a: "Continuous", w: ["Time is measured, and the bars touch"] }
        ] },
        { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Is shoe size discrete or continuous?", lines: ["Continuous, because a shoe size can be 5.5."], a: "Discrete", w: ["Only certain sizes exist: 5, 5.5, 6, and nothing in between"] },
          { q: "Ola used data about rainfall that she found on a website.", lines: ["This is primary data because I collected it."], a: "Secondary data", w: ["Someone else collected the data. Ola only found it"] },
          { q: "Tom counted the colours of 50 cars.", lines: ["Car colour is quantitative because I counted the cars."], a: "Qualitative", w: ["The data is the colours, which are words. The counts are the frequencies"] }
        ] }
      ],
      ext: { qs: [
        { q: "A survey card is shown. Write down whether each item is qualitative, discrete or continuous.", svg: dt([["Item", "Answer"], ["Favourite subject", "Art"], ["Number of pets", "2"], ["Height (cm)", "158.4"], ["Shoe size", "6.5"], ["Time to get to school", "18 min"]], "A survey card with five items.", 110, 190), a: "Qualitative, discrete, continuous, discrete, continuous", w: ["Favourite subject: a word", "Number of pets and shoe size: only certain values", "Height and time: measured"] },
        { q: "The bar chart shows the number of goals in 22 matches. Is the data discrete or continuous? Explain why there are gaps between the bars.", svg: goals, a: "Discrete. The gaps show that no values exist between the whole numbers", w: ["You cannot score 2.5 goals"] },
        { q: "Mia redrew the 100 m chart from Section E with gaps between the bars. Explain why this is wrong.", svg: timesGap, a: "Time is continuous, so the bars should touch", w: ["A time such as 12 seconds is the end of one group and the start of the next, with no gap between"] }
      ] }
    }
  };
})();

// ======================= U571 Presenting data and making conclusions =======================
NOTES.U571 = (() => {
  const bisc = pie(["Shortbread", "Wafer", "Ginger", "Oat", "Digestive"], [90, 120, 60, 30, 60], { label: "Pie chart of favourite biscuit: wafer is the largest sector, oat the smallest, shortbread a quarter." });
  const town = lines({ xs: [6, 8, 10, 12, 14, 16, 18, 20, 22], ymin: 0, ymax: 25, ystep: 5, yt: "Temperature (°C)", xt: "Time of day (hours)", series: [
    { name: "Town A", vals: [8, 10, 12, 14, 15, 17, 18, 19, 20], lab: [8, -6] },
    { name: "Town B", vals: [6, 9, 13, 17, 20, 21, 18, 14, 11], dash: "8 5", lab: [8, 2] },
    { name: "Town C", vals: [18, 17, 15, 14, 13, 12, 10, 9, 8], dash: "2 4", lab: [8, 6] }], label: "Line graph of temperature in towns A, B and C from 6 to 22 hours." });
  const stack = bars({ cats: ["Mon", "Tue", "Wed", "Thu", "Fri"], series: [[2, 1, 3, 2, 1.5], [1, 2, 1, 2, 1], [3, 2, 1, 1, 4]], names: ["Homework", "Sport", "Screen time"], stacked: true, bw: 40, gap: 26, ymax: 7, ystep: 1, yt: "Hours", label: "Stacked bar chart of hours of homework, sport and screen time from Monday to Friday." });
  const nPie = pie(["Bus", "Walk", "Car", "Cycle"], [150, 105, 75, 30], { label: "Pie chart of how students travel to school." });
  const nLine = lines({ xs: [9, 10, 11, 12, 13, 14, 15, 16], ymin: 0, ymax: 20, ystep: 5, yt: "Rainfall (mm)", xt: "Time (hours)", series: [{ name: "Rain", vals: [2, 5, 9, 14, 12, 7, 4, 1] }], label: "Line graph of rainfall each hour." });
  const nStack = bars({ cats: ["Sat", "Sun"], series: [[3, 1], [2, 4], [1, 2]], names: ["Reading", "Games", "Chores"], stacked: true, ymax: 8, ystep: 2, yt: "Hours", label: "Stacked bar chart for Saturday and Sunday." });
  const pA = pie(["Football", "Other"], [180, 180], { title: "Class A (30 students)", label: "Class A pie chart: football is half." });
  const pB = pie(["Football", "Other"], [180, 180], { title: "Class B (20 students)", label: "Class B pie chart: football is half." });
  const e7 = pie(["Swim", "Run", "Cycle", "Other"], [90, 120, 60, 90], { ang: true, title: "Year 7 (120 students)", label: "Year 7 pie chart: swim 90 degrees." });
  const e8 = pie(["Swim", "Run", "Cycle", "Other"], [144, 96, 72, 48], { ang: true, title: "Year 8 (90 students)", label: "Year 8 pie chart: swim 144 degrees." });
  return {
    notes: [
      { h: "1. Bar chart, pie chart or line graph?" },
      { table: { head: ["Chart", "Use it for"], rows: [["Bar chart", "comparing the frequencies of categories or counted values"], ["Pie chart", "showing how a whole is split into parts"], ["Line graph", "showing how something changes over time"], ["Pictogram", "a small number of categories, counted with symbols"]] } },
      { ex: { q: "Choose the most appropriate chart: (a) the temperature every hour for a day (b) how 60 people split between four favourite films (c) the number of goals scored in 20 matches", w: ["(a) changes over time: **line graph**", "(b) parts of a whole: **pie chart**", "(c) counted values to compare: **bar chart**"] } },
      { h: "2. Pictogram, stem-and-leaf diagram or scatter graph?" },
      { list: ["**Pictogram**: a few categories with simple counts.", "**Stem-and-leaf diagram**: a list of many numbers. It keeps every value and shows the median and range.", "**Scatter graph**: **pairs** of values, to see if they are related."] },
      { ex: { q: "Choose the most appropriate chart: (a) the ages of 30 people at a party (b) the height and arm span of 25 students", w: ["(a) a list of numbers: **stem-and-leaf diagram**", "(b) pairs of values: **scatter graph**"] } },
      { h: "3. Conclusions from a pie chart" },
      { p: "A pie chart shows **proportions**. Half the circle (180°) is half the people. A quarter (90°) is a quarter." },
      { ex: { q: "True or false? (a) Fewer than half of the students travel by bus. (b) About a quarter of the students walk.", svg: nPie, w: ["(a) Bus is less than half the circle: **true**", "(b) Walk is a little more than a quarter (105°): **true**, it is about a quarter"] } },
      { h: "4. Conclusions from a line graph" },
      { ex: { q: "The line graph shows the rainfall each hour. When was the rain heaviest? Describe how the rainfall changed.", svg: nLine, w: ["Highest point: **12 hours (14 mm)**", "The rainfall increased until 12 hours, then decreased"] } },
      { h: "5. Conclusions from a stacked bar chart" },
      { p: "Each bar is split into parts. Read the **length** of each part, not just where it ends." },
      { ex: { q: "How many hours of games were played on Sunday?", svg: nStack, w: ["The Games part on Sunday goes from 1 to 5", "5 − 1 = **4 hours**"] } }
    ],
    sheet: {
      title: "Presenting Data",
      intro: "Choose the best chart, then read charts carefully.",
      toolkit: ["Bar chart: compare categories      Pie chart: parts of a whole", "Line graph: change over time      Scatter graph: pairs of values"],
      sections: [
        { name: "Section A – Bar chart, pie chart or line graph?", note: "The start of three data sets is shown. Choose the most appropriate chart for each.", qs: [
          { q: "Monthly rainfall in a town for a year", svg: dt([["Month", "Jan", "Feb", "Mar", "…"], ["Rainfall (mm)", "78", "62", "55", "…"]], "Monthly rainfall for a year."), a: "Line graph", w: ["It changes over time"] },
          { q: "How the students in a school travel there", svg: dt([["Travel to school", "Walk", "Bus", "Car", "…"], ["Fraction of students", "9/20", "3/10", "3/20", "…"]], "How students travel, as fractions of the whole.", 62), a: "Pie chart", w: ["It shows how the whole is split into parts"] },
          { q: "Goals scored by a team in 20 matches", svg: dt([["Goals in a match", "0", "1", "2", "…"], ["Number of matches", "3", "6", "5", "…"]], "Goals scored in some matches."), a: "Bar chart", w: ["Counted values to compare"] }
        ] },
        { name: "Section B – Pictogram, stem-and-leaf or scatter graph?", note: "Choose the most appropriate chart for each data set.", qs: [
          { q: "Data set 1", svg: box("Ages of 30 people at a party", ["23, 37, 41, 19, 28, 35, 44, 26, …"]), a: "Stem-and-leaf diagram", w: ["A list of many numbers"] },
          { q: "Data set 2", svg: box("Cakes sold at a stall", ["Monday 12, Tuesday 8, Wednesday 16, …"]), a: "Pictogram", w: ["A few categories with simple counts"] },
          { q: "Data set 3", svg: box("Height and arm span of each student", ["(152 cm, 150 cm), (160 cm, 163 cm), …"]), a: "Scatter graph", w: ["Pairs of values"] }
        ] },
        { name: "Section C – Choose the chart", note: "Choose from: bar chart, pie chart, line graph, scatter graph, stem-and-leaf diagram.", table: { head: ["Data set", "Chart"], rows: [
          { cells: ["The temperature in a greenhouse every hour for a day", null], ans: [null, "Line graph"] },
          { cells: ["The favourite pizza topping of 60 people, as parts of the whole", null], ans: [null, "Pie chart"] },
          { cells: ["The reaction times of 40 students", null], ans: [null, "Stem-and-leaf diagram"] },
          { cells: ["The engine size and top speed of 25 cars", null], ans: [null, "Scatter graph"] },
          { cells: ["The number of each type of tree in a park", null], ans: [null, "Bar chart"] }
        ] } },
        { name: "Section D – Pie chart", note: "The pie chart shows the results of a survey into favourite biscuits. True or false?", svg: bisc, qs: [
          { q: "The least popular biscuit was oat.", a: "True" },
          { q: "The most popular biscuit was shortbread.", a: "False", w: ["Wafer has the largest sector"] },
          { q: "About a quarter of the people chose shortbread.", a: "True", w: ["Its sector is a right angle: 90°"] },
          { q: "More than half of the people chose wafer.", a: "False", w: ["Wafer is less than half the circle"] }
        ] },
        { name: "Section E – Line graph", note: "The line graph shows the temperature in three towns during one day.", svg: town, qs: [
          { q: "In which town did the temperature rise gradually all day?", a: "Town A" },
          { q: "In which town did the temperature rise during the day, then cool down in the evening?", a: "Town B" },
          { q: "In which town did the temperature fall all day?", a: "Town C" }
        ] },
        { name: "Section F – Stacked bar chart", note: "The chart shows how many hours Zara spent on three activities each day. True or false?", svg: stack, qs: [
          { q: "The least homework was done on Wednesday.", a: "False", w: ["Wednesday had the most homework (3 hours). The least was Tuesday (1 hour)"] },
          { q: "The most screen time was on Friday.", a: "True", w: ["4 hours"] },
          { q: "Zara did the same amount of sport on Tuesday and Thursday.", a: "True", w: ["2 hours each day"] },
          { q: "The most time in total was spent on Monday.", a: "False", w: ["Monday 6 hours, Friday 6.5 hours"] }
        ] },
        { name: "Section G – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "The pie charts show the favourite sport of the students in two classes.", svg: side(pA, pB), lines: ["The same number of students chose football in each class."], a: "15 in Class A and 10 in Class B", w: ["Half of each class chose football, but the classes are different sizes", "{1/2} of 30 = 15 and {1/2} of 20 = 10"] },
          { q: "Ben wants to show the favourite colours of his class.", lines: ["I will draw a line graph."], a: "A bar chart (or a pie chart)", w: ["A line graph is for change over time. Colours are categories"] }
        ] }
      ],
      ext: { qs: [
        { q: "The pie charts show the favourite sports of students in Year 7 and Year 8. Which year group had more students choose swimming? Show your working.", svg: side(e7, e8), a: "Year 8 (36 students, compared with 30)", w: ["Year 7: {90/360} × 120 = 30", "Year 8: {144/360} × 90 = 36"] },
        { q: "This is Zara's chart from Section F. On which day was the greatest fraction of her time spent on homework?", svg: stack, a: "Wednesday", w: ["Mon {2/6}, Tue {1/5}, Wed {3/5}, Thu {2/5}, Fri {1.5/6.5}", "{3/5} is the greatest"] },
        { q: "This is the line graph from Section E. For about how long was Town B warmer than Town A?", svg: town, a: "About 9 hours", w: ["The lines cross at about 9 hours and again at 18 hours", "18 − 9 = 9"] }
      ] }
    }
  };
})();

// ======================= U520 Comparing populations using diagrams =======================
NOTES.U520 = (() => {
  const shares = lines({ xs: [9, 10, 11, 12, 13, 14, 15, 16], ymin: 100, ymax: 170, ystep: 10, yt: "Price (pence)", xt: "Time (hours)", series: [
    { name: "Share A", vals: [120, 125, 118, 130, 128, 135, 132, 126], lab: [8, 4] },
    { name: "Share B", vals: [140, 128, 150, 135, 160, 145, 138, 152], dash: "8 5", lab: [8, -4] }], label: "Line graph of two share prices from 9 to 16 hours." });
  const dice = bars({ cats: ["1", "2", "3", "4", "5", "6"], series: [[3, 5, 4, 7, 2, 4], [6, 3, 5, 4, 8, 2]], names: ["Amir", "Bea"], ymax: 8, ystep: 1, xt: "Number rolled", label: "Dual bar chart of dice rolls for Amir and Bea." });
  const game = backBars({ rows: ["1", "2", "3", "4", "5"], L: [2, 4, 6, 5, 3], R: [5, 6, 4, 3, 2], names: ["Class A", "Class B"], max: 6, step: 2, mid: "Score", label: "Back-to-back bar chart of scores for Class A and Class B." });
  const clubs = stemLeaf({ stems: [1, 2, 3, 4], left: [[8, 9], [1, 3, 5, 7], [0, 2, 4], [1, 5]], right: [[5, 7, 9], [2, 4, 6], [1, 3, 8], [0]], names: ["Tennis", "Chess"], key: "Key: 8 | 1 | 5 means 18 (Tennis) and 15 (Chess)", label: "Back-to-back stem-and-leaf diagram of the ages of tennis and chess club members." });
  const coatPie = pie(["0 coats", "1 coat", "2 coats", "3 coats"], [40, 100, 150, 70], { title: "Group A", label: "Group A pie chart: 2 coats has the largest sector." });
  const coatBar = bars({ cats: ["0", "1", "2", "3"], series: [[3, 9, 6, 2]], ymax: 10, ystep: 2, xt: "Number of coats", label: "Group B bar chart: 1 coat is the tallest bar." });
  const BA = [[4.2, 30], [4.6, 28], [5, 27], [5.3, 25], [5.7, 23], [6.1, 21]], BB = [[6.4, 13], [6.8, 12], [7.2, 11], [7.6, 9], [8, 8], [8.5, 6]];
  const bact = sc2({ x: [4, 9, 1], y: [0, 35, 5], ux: 64, uy: 7, xt: "pH of medium", yt: "Cells (thousands)", names: ["Bacteria A", "Bacteria B", "New sample"] }, BA, BB, [[5.4, 24, "new"]], "Scatter graph: bacteria A at low pH with many cells, bacteria B at high pH with fewer cells, and a new sample at pH 5.4 with 24 thousand cells.");

  const cities = lines({ xs: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], dx: 26, ymin: 0, ymax: 35, ystep: 5, yt: "Temperature (°C)", xt: "Month", series: [
    { name: "Rome", vals: [8, 9, 12, 15, 19, 24, 27, 27, 23, 18, 13, 9], lab: [8, -4] },
    { name: "Lima", vals: [23, 24, 24, 22, 20, 18, 17, 17, 17, 18, 20, 22], dash: "8 5", lab: [8, 4] }], label: "Line graph of monthly temperature in Rome and Lima." });
  const spin = bars({ cats: ["Red", "Blue", "Green", "Yellow"], series: [[6, 9, 4, 5], [8, 5, 7, 4]], names: ["Spinner P", "Spinner Q"], ymax: 10, ystep: 2, xt: "Colour", label: "Dual bar chart of colours spun on spinners P and Q." });
  const quiz = backBars({ rows: ["6", "7", "8", "9", "10"], L: [1, 3, 5, 7, 4], R: [3, 6, 6, 3, 2], names: ["Team X", "Team Y"], max: 8, step: 2, mid: "Mark", label: "Back-to-back bar chart of quiz marks for Team X and Team Y." });
  const swim = stemLeaf({ stems: [3, 4, 5, 6], left: [[5, 8], [0, 2, 4, 6, 9], [1, 3, 7], [2]], right: [[9], [3, 5, 7, 8], [0, 2, 4, 6, 9], [1, 5]], names: ["Boys", "Girls"], key: "Key: 5 | 3 | 9 means 35 s (boys) and 39 s (girls)", label: "Back-to-back stem-and-leaf diagram of swimming times for boys and girls." });
  const petPie = pie(["0 pets", "1 pet", "2 pets", "3 pets"], [60, 90, 70, 140], { title: "Group C", label: "Group C pie chart: 3 pets has the largest sector." });
  const petBar = bars({ cats: ["0", "1", "2", "3"], series: [[5, 4, 8, 3]], ymax: 10, ystep: 2, xt: "Number of pets", label: "Group D bar chart: 2 pets is the tallest bar." });
  const PA = [[150, 48], [155, 52], [158, 50], [162, 56], [165, 58], [170, 61]], PB = [[172, 72], [176, 70], [180, 76], [183, 79], [187, 82], [190, 85]];
  const plants = sc2({ x: [145, 195, 5], y: [40, 90, 10], ux: 6.4, uy: 4.8, xt: "Height (cm)", yt: "Mass (kg)", names: ["Group P", "Group Q", "New person"] }, PA, PB, [[181, 78, "new"]], "Scatter graph: group P shorter and lighter, group Q taller and heavier, with a new point at 181 cm and 78 kg.");
  const sharesQ = lines({ xs: [9, 10, 11, 12, 13, 14, 15, 16], ymin: 200, ymax: 260, ystep: 10, yt: "Price (pence)", xt: "Time (hours)", series: [
    { name: "Share C", vals: [240, 238, 236, 232, 230, 226, 224, 222], lab: [8, -4] },
    { name: "Share D", vals: [218, 230, 224, 244, 220, 236, 228, 234], dash: "8 5", lab: [8, 4] }], label: "Line graph of shares C and D." });

  return {
    notes: [
      { h: "1. Comparing ranges on line graphs" },
      { p: "Range = highest value − lowest value. On a line graph, find the highest and lowest point of each line." },
      { ex: { q: "The line graph shows the price of two shares during one day. Which share had the larger range?", svg: shares, w: ["Share A: 135 − 118 = 17 pence", "Share B: 160 − 128 = 32 pence", "**Share B**"] } },
      { h: "2. Comparing modes on a dual bar chart" },
      { p: "The mode is the value with the **tallest bar**. A dual bar chart shows two groups side by side." },
      { ex: { q: "Amir and Bea each rolled a dice many times. Whose results have the higher mode?", svg: dice, w: ["Amir's tallest bar is at 4", "Bea's tallest bar is at 5", "**Bea**"] } },
      { h: "3. Comparing means on a back-to-back bar chart" },
      { p: "Mean = total of all the values ÷ number of values. Multiply each value by its frequency to find the total." },
      { ex: { q: "Two classes played a game. Which class had the higher mean score?", svg: game, w: ["Class A: 1×2 + 2×4 + 3×6 + 4×5 + 5×3 = 63, and 2 + 4 + 6 + 5 + 3 = 20, so the mean is 63 ÷ 20 = 3.15", "Class B: 1×5 + 2×6 + 3×4 + 4×3 + 5×2 = 51, and 20 students, so the mean is 51 ÷ 20 = 2.55", "**Class A**"] } },
      { h: "4. Comparing medians on stem-and-leaf diagrams" },
      { p: "In a back-to-back diagram, the leaves on the left are read from the stem outwards. Count to the middle value." },
      { ex: { q: "The diagram shows the ages of the members of two clubs. Which club has the lower median age?", svg: clubs, w: ["Tennis: 11 members, so the median is the 6th: 18, 19, 21, 23, 25, **27**", "Chess: 10 members, so the median is halfway between the 5th and 6th: (24 + 26) ÷ 2 = 25", "**Chess**"] } },
      { h: "5. Comparing modes on a pie chart and a bar chart" },
      { p: "On a pie chart the mode is the **largest sector**. On a bar chart it is the **tallest bar**." },
      { ex: { q: "Two groups were asked how many coats they own. Which group had the larger mode?", svg: side(coatPie, coatBar), w: ["Group A: largest sector is 2 coats", "Group B: tallest bar is 1 coat", "**Group A**"] } },
      { h: "6. Which group does a new point belong to?" },
      { ex: { q: "Two types of bacteria were grown at different pH levels. Another sample, at pH 5.4, had 24 000 cells. Which type is it most likely to be?", svg: bact, w: ["Plot (5.4, 24)", "It is among the crosses", "**Bacteria A**"] } }
    ],
    sheet: {
      title: "Comparing Data",
      intro: "Use the right average or the range for each diagram.",
      toolkit: ["Range = highest − lowest      Mode: tallest bar or largest sector", "Mean = total ÷ number of values      Median: the middle value"],
      sections: [
        { name: "Section A – Ranges on a line graph", note: "The line graph shows the average temperature each month in two cities.", svg: cities, qs: [
          { q: "Work out the range of the temperatures in Rome.", a: "19 °C", w: ["27 − 8 = 19"] },
          { q: "Work out the range of the temperatures in Lima.", a: "7 °C", w: ["24 − 17 = 7"] },
          { q: "Which city had the more consistent temperatures? Give a reason.", a: "Lima", w: ["Its range is smaller"] }
        ] },
        { name: "Section B – Modes on a dual bar chart", note: "Two spinners were spun many times.", svg: spin, qs: [
          { q: "Write down the mode for spinner P.", a: "Blue" },
          { q: "Write down the mode for spinner Q.", a: "Red" }
        ] },
        { name: "Section C – Means on a back-to-back bar chart", note: "The chart shows the marks of two quiz teams.", svg: quiz, qs: [
          { q: "Work out the mean mark for Team X.", a: "8.5", w: ["6×1 + 7×3 + 8×5 + 9×7 + 10×4 = 6 + 21 + 40 + 63 + 40 = 170", "1 + 3 + 5 + 7 + 4 = 20", "170 ÷ 20 = 8.5"] },
          { q: "Work out the mean mark for Team Y. Which team had the higher mean?", a: "7.75, so Team X", w: ["6×3 + 7×6 + 8×6 + 9×3 + 10×2 = 18 + 42 + 48 + 27 + 20 = 155", "3 + 6 + 6 + 3 + 2 = 20", "155 ÷ 20 = 7.75"] }
        ] },
        { name: "Section D – Medians on a stem-and-leaf diagram", note: "The diagram shows the times, in seconds, that some students took to swim a length.", svg: swim, qs: [
          { q: "Find the median time for the boys.", a: "46 s", w: ["11 boys, so the median is the 6th value", "35, 38, 40, 42, 44, 46"] },
          { q: "Find the median time for the girls. Who had the lower median?", a: "51 s, so the boys had the lower median", w: ["12 girls: 39, 43, 45, 47, 48, 50, 52, …", "Halfway between the 6th and 7th: (50 + 52) ÷ 2 = 51"] }
        ] },
        { name: "Section E – Modes on a pie chart and a bar chart", note: "Two groups were asked how many pets they own.", svg: side(petPie, petBar), qs: [
          { q: "Write down the mode for Group C.", a: "3 pets", w: ["The largest sector"] },
          { q: "Which group had the larger mode?", a: "Group C", w: ["Group D's mode is 2 pets"] }
        ] },
        { name: "Section F – Which group?", qs: [
          { q: "The scatter graph shows the heights and masses of two groups of people. A new person is 181 cm tall with a mass of 78 kg. Which group are they most likely to belong to?", svg: plants, a: "Group Q", w: ["The new point is among the circles"] }
        ] },
        { name: "Section G – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Which share had the larger range?", svg: sharesQ, lines: ["Share C, because its price was highest."], a: "Share D", w: ["Range is highest − lowest, not the highest value", "C: 240 − 222 = 18. D: 244 − 218 = 26"] },
          { q: "Find the median of the girls' times in Section D.", lines: ["There are 12 girls, so the median is the 6th value: 50 s."], a: "51 s", w: ["With 12 values, the median is halfway between the 6th and 7th", "(50 + 52) ÷ 2 = 51"] }
        ] }
      ],
      ext: { qs: [
        { q: "This is Amir and Bea's chart from the notes. Work out the mean score for each person. Who had the higher mean?", svg: dice, a: "Amir 3.48, Bea 3.39 (to 2 d.p.), so Amir", w: ["Amir: 3 + 10 + 12 + 28 + 10 + 24 = 87, and 25 rolls: 87 ÷ 25 = 3.48", "Bea: 6 + 6 + 15 + 16 + 40 + 12 = 95, and 28 rolls: 95 ÷ 28 = 3.39…"] },
        { q: "This is the quiz chart from Section C. Find the median and the range for each team.", svg: quiz, a: "Team X: median 9, range 4. Team Y: median 8, range 4", w: ["20 marks each, so the median is halfway between the 10th and 11th", "X: 1 + 3 + 5 = 9 marks up to 8, so the 10th and 11th are 9", "Y: 3 + 6 = 9 up to 7, so the 10th and 11th are 8"] },
        { q: "A new sample of bacteria is grown at pH 6.3. Use the scatter graph to estimate how many cells it would have, and say which type it is most likely to be. Explain why your answer is not certain.", svg: bact, a: "About 15 000 to 20 000 cells; it could be either type", w: ["pH 6.3 is between the two groups", "The point would sit in the gap, so it is not clear which group it belongs to"] }
      ] }
    }
  };
})();

// ======================= U717 Choosing suitable averages and solving problems =======================
NOTES.U717 = (() => {
  const carsT = dt([["Cars owned", "0", "1", "2", "3"], ["Frequency", "5", "11", "7", "2"]], "Frequency table of cars owned.");
  const bikesT = dt([["Bicycles owned", "0", "1", "2", "3", "4"], ["Frequency", "9", "6", "7", "3", "1"]], "Frequency table of bicycles owned.");
  const testsT = dt([["Student P", "64", "71", "58", "80", "69", "75", "62", "77"], ["Student Q", "55", "88", "70", "62", "91", "48", "73", "66"]], "Test marks of students P and Q.", 40, 110);
  const testsS = dt([["Ella", "45", "52", "61", "39", "70", "58", "48", "66"], ["Finn", "54", "57", "50", "60", "55", "52", "58", "61"]], "Test marks of Ella and Finn.", 40, 90);
  const revT = dt([["Stars", "5", "5", "5", "4", "4.5", "3", "0", "0.5", "1", "2"]], "Ten review scores.", 38, 70);
  const revS = dt([["Stars", "0", "0", "0", "1", "2", "3.5", "4", "4.5", "5", "5"]], "Ten review scores.", 38, 70);
  const bars2 = bars({ cats: ["Team 1", "Team 2"], series: [[14, 21]], ymax: 25, ystep: 5, yt: "Mean goals", label: "Bar chart of mean goals: team 1 14 in 9 matches, team 2 21 in 6 matches." });
  return {
    notes: [
      { h: "1. Can you find the mean or the mode?" },
      { p: "The **mode** can be found for any data, including words. The **mean** needs numbers (quantitative data)." },
      { ex: { q: "Can you find the mean, the mode, both or neither? (a) the ages of everyone in a school (b) the names of everyone in a school", w: ["(a) numbers: **both**", "(b) words: you can only find the most common name, so **mode**"] } },
      { h: "2. When to use the mode" },
      { p: "Use the mode for the **most common** value, or when the data is words. It is always one of the actual values." },
      { ex: { q: "Some people were asked how many cars they own. Work out the most common number of cars.", svg: carsT, w: ["The highest frequency is 11", "**1 car**"] } },
      { h: "3. Using the range to compare consistency" },
      { p: "The smaller the range, the more **consistent** the data." },
      { ex: { q: "Two students did a series of tests. Whose results were more consistent? Give a reason.", svg: testsT, w: ["P: 80 − 58 = 22", "Q: 91 − 48 = 43", "**Student P**, because the range of their marks is smaller"] } },
      { h: "4. The effect of an outlier" },
      { ex: { q: "(a) Find the median and the mean of 3, 1, 4, 2, 5. (b) The value 45 is added. Find the new median and mean. (c) Which average changed most?", w: ["(a) In order: 1, 2, 3, 4, 5. Median = 3. Mean = 15 ÷ 5 = 3", "(b) 1, 2, 3, 4, 5, 45. Median = (3 + 4) ÷ 2 = 3.5. Mean = 60 ÷ 6 = 10", "(c) **The mean**: an outlier changes the mean much more than the median"] } },
      { h: "5. Comparing the mode and the mean" },
      { ex: { q: "A shop's last 10 reviews are shown. (a) Find the mean. (b) Find the mode. (c) Which average represents the reviews best?", svg: revT, w: ["(a) Total = 30, so the mean is 30 ÷ 10 = 3", "(b) 5 appears most: mode = 5", "(c) **The mean**: the mode ignores the low reviews"] } },
      { h: "6. Finding a missing value for a given mean" },
      { steps: ["Total needed = mean × number of values.", "Add up the values you know.", "Missing value = total needed − total so far."] },
      { ex: { q: "To pass, a student needs a mean of 70 over 5 tests. So far they have 72, 65, 78 and 61. What is the lowest mark they need in the last test?", w: ["Total needed: 70 × 5 = 350", "So far: 72 + 65 + 78 + 61 = 276", "350 − 276 = **74**"] } },
      { h: "7. The overall mean of two groups" },
      { p: "Do **not** just average the two means. Find each group's **total**, add them, then divide by the total number of values." },
      { ex: { q: "Team 1 played 9 matches with a mean of 14 goals. Team 2 played 6 matches with a mean of 21 goals. Work out the overall mean.", svg: bars2, w: ["Totals: 9 × 14 = 126 and 6 × 21 = 126", "Overall: 252 ÷ 15 = **16.8 goals**", "Not (14 + 21) ÷ 2 = 17.5: Team 1 played more matches"] } }
    ],
    sheet: {
      title: "Choosing Averages",
      intro: "Show your working.",
      toolkit: ["Mode: any data      Mean: numbers only      Range: consistency", "Missing value = mean × number − total so far"],
      sections: [
        { name: "Section A – Mean, mode, both or neither?", table: { head: ["Data set", "Mean, mode, both or neither"], rows: [
          { cells: ["The hair colours of everyone in a class", null], ans: [null, "Mode"] },
          { cells: ["The heights of everyone in a class", null], ans: [null, "Both"] },
          { cells: ["The favourite fruits of 30 people", null], ans: [null, "Mode"] },
          { cells: ["The number of goals in each match of a season", null], ans: [null, "Both"] }
        ] } },
        { name: "Section B – The mode", qs: [
          { q: "Some people were asked how many bicycles they own. Work out the most common number of bicycles.", svg: bikesT, a: "0 bicycles", w: ["The highest frequency is 9"] },
          { q: "Explain why the mode is the best average for the bicycle data if a shop wants to know the most common answer.", a: "The mode is the most common value, and it is an actual answer someone gave" }
        ] },
        { name: "Section C – Consistency", qs: [
          { q: "Ella and Finn did eight tests. Whose results were more consistent? Give a reason.", svg: testsS, a: "Finn, because his range is smaller", w: ["Ella: 70 − 39 = 31", "Finn: 61 − 50 = 11"] }
        ] },
        { name: "Section D – Outliers", qs: [
          { q: "Find the median and the mean of 4, 5, 1, 2, 3.", a: "Median 3, mean 3", w: ["In order: 1, 2, 3, 4, 5", "15 ÷ 5 = 3"] },
          { q: "The value 39 is added. Find the new median and the new mean.", a: "Median 3.5, mean 9", w: ["1, 2, 3, 4, 5, 39: median (3 + 4) ÷ 2 = 3.5", "54 ÷ 6 = 9"] },
          { q: "Which average was affected more by the new value?", a: "The mean" }
        ] },
        { name: "Section E – Mode or mean?", note: "A shop's last 10 reviews are shown.", svg: revS, qs: [
          { q: "Calculate the mean number of stars.", a: "2.5", w: ["Total = 0 + 0 + 0 + 1 + 2 + 3.5 + 4 + 4.5 + 5 + 5 = 25", "25 ÷ 10 = 2.5"] },
          { q: "Write down the modal number of stars.", a: "0" },
          { q: "Which average represents the reviews better? Explain.", a: "The mean", w: ["The mode of 0 ignores the 7 reviews above 0"] }
        ] },
        { name: "Section F – Missing values", qs: [
          { q: "To pass a course, a student needs a mean of 65 over 6 tests. So far they have 68, 59, 71, 62 and 66. What is the lowest mark they need in the last test?", a: "64", w: ["65 × 6 = 390", "68 + 59 + 71 + 62 + 66 = 326", "390 − 326 = 64"] },
          { q: "The mean of four numbers is 12. Three of the numbers are 9, 15 and 10. Find the fourth number.", a: "14", w: ["12 × 4 = 48", "9 + 15 + 10 = 34", "48 − 34 = 14"] }
        ] },
        { name: "Section G – Overall means", qs: [
          { q: "A Year 7 team played 8 matches with a mean of 48 points. A Year 8 team played 12 matches with a mean of 33 points. Work out the overall mean.", a: "39 points", w: ["8 × 48 = 384 and 12 × 33 = 396", "384 + 396 = 780, and 8 + 12 = 20", "780 ÷ 20 = 39"] }
        ] },
        { name: "Section H – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Find the overall mean of the two teams in question 16.", lines: ["(48 + 33) ÷ 2 = 40.5 points"], a: "39 points", w: ["You cannot average the means when the groups are different sizes", "Use the totals: 780 ÷ 20 = 39"] },
          { q: "Can you find the mean of the favourite fruits of 30 people?", lines: ["Yes, add them up and divide by 30."], a: "No, only the mode", w: ["Fruits are words, so they cannot be added"] }
        ] }
      ],
      ext: { qs: [
        { q: "The bar chart shows the mean scores of two groups. Group 1 has 15 people and Group 2 has 10 people. Work out the overall mean.", svg: bars({ cats: ["Group 1", "Group 2"], series: [[62, 74]], ymax: 80, ystep: 10, yt: "Mean score", label: "Bar chart of mean scores: group 1 62, group 2 74." }), a: "66.8", w: ["15 × 62 = 930 and 10 × 74 = 740", "930 + 740 = 1670, and 15 + 10 = 25", "1670 ÷ 25 = 66.8"] },
        { q: "Five cards have a mean of 8, a median of 7 and a mode of 5. The largest card is 14. Find all five cards.", svg: dt([["Card", "?", "?", "7", "?", "14"]], "Five cards: the middle one is 7 and the largest is 14.", 46, 70), a: "5, 5, 7, 9, 14", w: ["Total = 8 × 5 = 40", "The mode is 5, so two cards are 5, and they must be the two smallest", "40 − (5 + 5 + 7 + 14) = 9"] },
        { q: "The frequency table shows the number of bicycles owned. A family with 8 bicycles joins the survey. Which average changes most: the mode, the median or the mean?", svg: bikesT, a: "The mean", w: ["Mode stays 0. Median: 26 values, the 13th and 14th are both 1, so it stays 1", "Mean: 33 ÷ 26 ≈ 1.27 becomes 41 ÷ 27 ≈ 1.52", "The outlier changes the mean most"] }
      ] }
    }
  };
})();
// Shared with the end of topic tests.
window.Y9CD = { bars, backBars, lines, pie, stemLeaf, sc2 };
// ---------- Your turn ----------
{
  const QQ = ["Qualitative", "Quantitative"], DC = ["Discrete", "Continuous"], PS = ["Primary", "Secondary"], TF = ["True", "False"];
  const CH = ["Bar chart", "Line graph", "Pie chart", "Stem-and-leaf diagram", "Scatter graph"];
  const p = (l, opts, i) => [l, { pick: opts, i }];
  NOTES.U322.t = [
    ["Decide if each data set is qualitative or quantitative.", [p("Favourite colour", QQ, 0), p("Mass", QQ, 1), p("Type of pet", QQ, 0), p("Number of cousins", QQ, 1)], "Words are qualitative. Numbers are quantitative.", ["Favourite colour: a word, qualitative", "Mass: a number, quantitative", "Type of pet: a word, qualitative", "Number of cousins: a number, quantitative"]],
    ["Decide if each data set is discrete or continuous.", [p("Number of people on a bus", DC, 0), p("Length", DC, 1), p("Temperature", DC, 1), p("Number of windows in a house", DC, 0)], "Counted data is discrete. Measured data is continuous.", ["People on a bus: counted, discrete", "Length: measured, continuous", "Temperature: measured, continuous", "Windows: counted, discrete"]],
    ["Lily says the data set 'time to run 100 m' is discrete, because her stopwatch shows 12.4 seconds. Is she right?", { pick: ["No: time is measured, so it is continuous", "Yes: a stopwatch shows a fixed number", "Yes: the time has been rounded"], i: 0 }, "Can a time take any value, even between 12.4 and 12.5?", ["Time is measured, so it can take any value", "The stopwatch only rounds it", "No: time is continuous"]],
    ["Decide if each data set is primary or secondary.", [p("A survey you gave to your friends", PS, 0), p("Population data from a government website", PS, 1)], "Who collected the data?", ["Your survey: you collected it, primary", "Website data: someone else collected it, secondary"]]
  ];
  NOTES.U322.g = [["Data in words is [?qualitative].", "Counted data is [?discrete]. Measured data is [?continuous].", "Data you collect yourself is [?primary] data."], ["qualitative", "discrete", "continuous", "primary", "secondary"]];

  const pieT = pie(["Car", "Bus", "Walk", "Cycle"], [190, 80, 60, 30], { label: "Pie chart of how some people travel to work. Car 190 degrees, bus 80, walk 60, cycle 30." });
  const lineT = lines({ xs: [8, 9, 10, 11, 12, 13, 14, 15], ymin: 0, ymax: 30, ystep: 5, yt: "Temperature (°C)", xt: "Time (hours)", series: [{ name: "Temp", vals: [10, 13, 17, 21, 24, 22, 18, 15] }], label: "Line graph of the temperature each hour, highest at 12 hours (24 °C)." });
  const stackT = bars({ cats: ["Sat", "Sun"], series: [[2, 3], [4, 1], [1, 2]], names: ["Reading", "Games", "Chores"], stacked: true, ymax: 8, ystep: 2, yt: "Hours", label: "Stacked bar chart. Saturday: reading 2, games 4, chores 1. Sunday: reading 3, games 1, chores 2." });
  NOTES.U571.t = [
    ["Choose the most appropriate chart for each data set.", [p("Visitors to a museum each month for a year", CH, 1), p("How 90 people split between 3 types of holiday", CH, 2), p("The favourite colours of 30 students", CH, 0)], "Over time: line graph. Parts of a whole: pie chart. Categories to compare: bar chart.", ["Changes over time: line graph", "Parts of a whole: pie chart", "Categories to compare: bar chart"]],
    ["Choose the most appropriate chart for each data set.", [p("The times of 25 runners in a race", CH, 3), p("The age and price of 20 used cars", CH, 4)], "A list of numbers, or pairs of values?", ["A list of numbers: stem-and-leaf diagram", "Pairs of values: scatter graph"]],
    ["The pie chart shows how some people travel to work. True or false?", [p("More than half of the people travel by car", TF, 0), p("More people walk than take the bus", TF, 1)], "Half of the circle is 180°.", ["Car is 190°, more than 180°: true", "Walk is 60° and bus is 80°: false"], { svg: pieT }],
    ["The line graph shows the temperature each hour. When was it warmest? How did the temperature change?", [["Warmest at", 12, { unit: "hours" }], p("How it changed", ["It rose until 12 hours, then fell", "It fell until 12 hours, then rose", "It rose all day"], 0)], "Find the highest point first.", ["Highest point: 12 hours (24 °C)", "It rose until 12 hours, then fell"], { svg: lineT }],
    ["How many hours of chores were done on Sunday?", 2, "Find where the Chores part on Sunday starts and ends.", ["The Chores part on Sunday goes from 4 to 6", "6 − 4 = 2 hours"], { u: "hours", svg: stackT }]
  ];
  NOTES.U571.g = [["Use a [?pie] chart to show how a whole is split into parts.", "Use a [?line] graph to show how something changes over time.", "Use a [?scatter] graph for pairs of values."], ["pie", "line", "scatter", "bar"]];

  const sharesT = lines({ xs: [9, 10, 11, 12, 13, 14, 15, 16], ymin: 120, ymax: 170, ystep: 10, yt: "Price (pence)", xt: "Time (hours)", series: [{ name: "C", vals: [140, 145, 138, 150, 155, 148, 152, 146], lab: [8, -12] }, { name: "D", vals: [130, 150, 165, 140, 128, 135, 158, 145], dash: "6 4", lab: [8, 12] }], label: "Line graph of shares C and D. C goes from 138 to 155 pence. D goes from 128 to 165 pence." });
  const spinT = bars({ cats: ["1", "2", "3", "4", "5"], series: [[4, 6, 3, 7, 5], [8, 2, 5, 4, 6]], names: ["Ali", "Ben"], ymax: 8, ystep: 1, xt: "Number spun", label: "Dual bar chart of spins. Ali: 4, 6, 3, 7, 5. Ben: 8, 2, 5, 4, 6." });
  const gameT = backBars({ rows: ["1", "2", "3", "4", "5"], L: [3, 5, 4, 6, 2], R: [1, 3, 6, 5, 5], names: ["Class C", "Class D"], max: 6, step: 2, mid: "Score", label: "Back-to-back bar chart of scores. Class C: 3, 5, 4, 6, 2. Class D: 1, 3, 6, 5, 5." });
  const clubT = stemLeaf({ stems: [1, 2, 3, 4], left: [[6, 9], [0, 4, 8], [2, 5], [3, 7]], right: [[2, 5, 7], [1, 3, 6, 9], [0, 4], [2]], names: ["Club X", "Club Y"], key: "Key: 6 | 1 | 2 means 16 (Club X) and 12 (Club Y)", label: "Back-to-back stem-and-leaf diagram. Club X: 16, 19, 20, 24, 28, 32, 35, 43, 47. Club Y: 12, 15, 17, 21, 23, 26, 29, 30, 34, 42." });
  const petPie = pie(["0 pets", "1 pet", "2 pets", "3 pets"], [60, 140, 100, 60], { title: "Group A", label: "Group A pie chart: 1 pet has the largest sector." });
  const petBar = bars({ cats: ["0", "1", "2", "3"], series: [[4, 5, 8, 3]], ymax: 10, ystep: 2, xt: "Number of pets", label: "Group B bar chart: 2 pets is the tallest bar." });
  const PA = [[12, 35], [13, 40], [14, 38], [15, 42], [16, 36], [17, 44], [18, 40]], PB = [[22, 15], [23, 20], [24.5, 13], [25, 12], [26, 22], [27, 16], [28, 19], [23.5, 18]];
  const plantT = sc2({ x: [10, 30, 5], y: [0, 50, 10], ux: 14, uy: 4.4, xt: "Temperature (°C)", yt: "Height (cm)", names: ["Plant A", "Plant B", "New plant"] }, PA, PB, [[24, 17]], "Scatter graph: plant A grows at low temperatures and is tall, plant B grows at high temperatures and is short. A new plant at 24 °C is 17 cm tall.");
  NOTES.U520.t = [
    ["The line graph shows the price of two shares during one day. Which share had the larger range? What was its range?", [p("Larger range", ["Share C", "Share D"], 1), ["Its range", 37, { unit: "pence" }]], "Range = highest − lowest.", ["Share C: 155 − 138 = 17 pence", "Share D: 165 − 128 = 37 pence", "Share D"], { svg: sharesT }],
    ["Ali and Ben each spun a spinner many times. Whose results have the higher mode?", { pick: ["Ali", "Ben"], i: 0 }, "The mode is the value with the tallest bar.", ["Ali's tallest bar is at 4", "Ben's tallest bar is at 1", "Ali"], { svg: spinT }],
    ["Two classes played a game. Work out each class's mean score. Which class had the higher mean?", [["Class C mean", 2.95], ["Class D mean", 3.5], p("Higher mean", ["Class C", "Class D"], 1)], "Multiply each score by its frequency, add, then divide by the number of students.", ["Class C: 1×3 + 2×5 + 3×4 + 4×6 + 5×2 = 59, and 20 students, so 59 ÷ 20 = 2.95", "Class D: 1×1 + 2×3 + 3×6 + 4×5 + 5×5 = 70, and 20 students, so 70 ÷ 20 = 3.5", "Class D"], { svg: gameT }],
    ["The diagram shows the ages of the members of two clubs. Find each median. Which club has the lower median age?", [["Club X median", 28], ["Club Y median", 24.5], p("Lower median", ["Club X", "Club Y"], 1)], "Count the members first. For an even number, the median is halfway between the middle two.", ["Club X: 9 members, so the median is the 5th: 16, 19, 20, 24, 28", "Club Y: 10 members, so halfway between the 5th and 6th: (23 + 26) ÷ 2 = 24.5", "Club Y"], { svg: clubT }],
    ["Two groups were asked how many pets they own. Which group had the larger mode?", { pick: ["Group A", "Group B"], i: 1 }, "Mode: the largest sector, or the tallest bar.", ["Group A: largest sector is 1 pet", "Group B: tallest bar is 2 pets", "Group B"], { svg: side(petPie, petBar) }],
    ["A new plant was grown at 24 °C and is 17 cm tall. Which type is it most likely to be?", { pick: ["Plant A", "Plant B"], i: 1 }, "Plot the new point. Which group is it among?", ["Plot (24, 17)", "It is among the circles", "Plant B"], { svg: plantT }]
  ];
  NOTES.U520.g = [["To compare how spread out data is, use the [?range].", "The [?mode] is the value with the highest frequency."], ["range", "mode", "mean"]];

  const AV = ["Mean only", "Mode only", "Both", "Neither"];
  NOTES.U717.t = [
    ["Can you find the mean, the mode, both or neither?", [p("The heights of the trees in a park", AV, 2), p("The favourite sports of a class", AV, 1)], "You can only find a mean for numbers.", ["Heights: numbers, so both", "Sports: words, so only the mode"]],
    ["Some people were asked how many pets they have. Work out the most common number of pets.", 1, "Find the highest frequency.", ["The highest frequency is 12", "1 pet"], { u: "pet", svg: dt([["Number of pets", "0", "1", "2", "3", "4"], ["Frequency", "7", "12", "9", "4", "1"]], "Frequency table of pets: 0 pets 7, 1 pet 12, 2 pets 9, 3 pets 4, 4 pets 1.") }],
    ["Two students did a series of tests. Work out each range. Whose results were more consistent?", [["Range for R", 12], ["Range for S", 47], p("More consistent", ["Student R", "Student S"], 0)], "Range = highest − lowest. A smaller range is more consistent.", ["R: 74 − 62 = 12", "S: 92 − 45 = 47", "Student R, because the range of their marks is smaller"], { svg: dt([["Student R", "62", "70", "65", "74", "68"], ["Student S", "45", "88", "60", "92", "55"]], "Test marks. Student R: 62, 70, 65, 74, 68. Student S: 45, 88, 60, 92, 55.") }],
    ["The numbers are 2, 6, 4, 8, 5. Then the value 35 is added.", [["Median before", 5], ["Mean before", 5], ["Median after", 5.5], ["Mean after", 10], p("Which average changed most?", ["The median", "The mean"], 1)], "Put the numbers in order first. With 6 values, the median is halfway between the 3rd and 4th.", ["In order: 2, 4, 5, 6, 8. Median = 5. Mean = 25 ÷ 5 = 5", "2, 4, 5, 6, 8, 35. Median = (5 + 6) ÷ 2 = 5.5. Mean = 60 ÷ 6 = 10", "The mean: an outlier changes the mean much more than the median"]],
    ["A cafe's last 10 review scores are shown.", [["Mean", 3], ["Mode", 5], p("Which average represents the reviews best?", ["The mean", "The mode"], 0)], "Add the scores and divide by 10. The mode is the most common score.", ["Total = 30, so the mean is 30 ÷ 10 = 3", "5 appears most: mode = 5", "The mean: the mode ignores the low reviews"], { svg: dt([["Score", "5", "1", "5", "2", "5", "1", "5", "3", "1", "2"]], "Ten review scores: 5, 1, 5, 2, 5, 1, 5, 3, 1, 2.", 34, 70) }],
    ["To pass, a student needs a mean of 65 over 4 tests. So far they have 58, 71 and 60. What is the lowest mark they need in the last test?", 71, "Work out the total needed, then subtract what they have so far.", ["Total needed: 65 × 4 = 260", "So far: 58 + 71 + 60 = 189", "260 − 189 = 71"]],
    ["Team 1 played 8 matches with a mean of 15 points. Team 2 played 12 matches with a mean of 20 points. Work out the overall mean.", 18, "Find each team's total first. Don't just average 15 and 20.", ["Totals: 8 × 15 = 120 and 12 × 20 = 240", "Overall: 360 ÷ 20 = 18 points", "Not (15 + 20) ÷ 2 = 17.5: Team 2 played more matches"], { u: "points" }]
  ];
  NOTES.U717.g = [["An outlier changes the [?mean] much more than the median.", "For data in words, the only average you can find is the [?mode].", "A smaller range means the results are more [?consistent]."], ["mean", "mode", "consistent", "median"]];
}
})();
