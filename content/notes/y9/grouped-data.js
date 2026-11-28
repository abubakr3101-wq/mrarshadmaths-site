// Year 9 Summer: Grouped data. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, plot, dot } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');
const INK = "#17223b", PEN = "#1d4ed8";

// A small data table drawn as a picture, so it can sit inside a question.
function tbl(head, rows, label) {
  const cols = head.length, cw = head.map((h, j) => Math.max(h.length, ...rows.map(r => String(r[j]).length)) * 8.2 + 26), rh = 30;
  const W = cw.reduce((a, b) => a + b, 0) + 2, H = rh * (rows.length + 1) + 2;
  let s = `<rect x="1" y="1" width="${W - 2}" height="${rh}" fill="rgba(29,78,216,0.12)"/>`, x = 1;
  [head, ...rows].forEach((r, i) => { let x = 1; r.forEach((c, j) => { s += t(x + cw[j] / 2, 1 + i * rh + rh / 2, String(c), { size: 14, b: i === 0 }); x += cw[j]; }); });
  for (let i = 0; i <= rows.length + 1; i++) s += ln(1, 1 + i * rh, W - 1, 1 + i * rh, { w: 1.4 });
  cw.reduce((acc, w) => { s += ln(acc, 1, acc, H - 1, { w: 1.4 }); return acc + w; }, 1); s += ln(W - 1, 1, W - 1, H - 1, { w: 1.4 });
  return svg(W, H, s, label, W);
}
// Frequency polygon(s): series = [{pts: [[x, f]], dash, lab, at}]
function poly(o, series, label) {
  return plot(o, P => series.map(S => {
    let s = "";
    for (let i = 1; i < S.pts.length; i++) s += P.seg(...S.pts[i - 1], ...S.pts[i], { dash: S.dash, w: 2.2 });
    S.pts.forEach(([x, y]) => s += dot(P.x(x), P.y(y), { r: 3.5, c: PEN }));
    if (S.lab) s += P.text(S.at[0], S.at[1], S.lab, { size: 14, b: true });
    return s;
  }).join(""), label);
}

const TIMES = [["0 < t ≤ 10", 4], ["10 < t ≤ 20", 9], ["20 < t ≤ 30", 7]];
const HEIGHTS = [["140 < h ≤ 150", 5], ["150 < h ≤ 160", 12], ["160 < h ≤ 170", 9], ["170 < h ≤ 180", 4]];
const LATE = [["0 < m ≤ 4", 10], ["4 < m ≤ 8", 6], ["8 < m ≤ 12", 3], ["12 < m ≤ 16", 1]];
const hTable = tbl(["Height (h cm)", "Frequency"], HEIGHTS, "Table of heights: 140 to 150, 5 students; 150 to 160, 12; 160 to 170, 9; 170 to 180, 4.");
const lTable = tbl(["Minutes late (m)", "Frequency"], LATE, "Table of minutes late: 0 to 4, 10; 4 to 8, 6; 8 to 12, 3; 12 to 16, 1.");

NOTES.U312 = {
  notes: [
    { h: "Grouping data" },
    { p: "When there is a lot of data, or it is continuous, we sort it into **classes**." },
    { table: { head: ["Class", "Means"], rows: [["0 < t ≤ 10", "more than 0, up to and including 10"], ["10 < t ≤ 20", "more than 10, up to and including 20"], ["20 < t ≤ 30", "more than 20, up to and including 30"]] } },
    { p: "The classes do not overlap and leave no gaps, so every value fits in exactly one class." },
    { ex: { q: "Sort these times (minutes) into the classes above: 4, 12, 18, 25, 10, 21, 7, 15, 30, 19.", w: ["0 < t ≤ 10: 4, 10, 7 → 3", "10 < t ≤ 20: 12, 18, 15, 19 → 4", "20 < t ≤ 30: 25, 21, 30 → 3", "**Frequencies 3, 4, 3** (total 10 ✓)"] } },
    { key: ["Modal class: the class with the highest frequency"] },
    { ex: { q: "Times: 0 < t ≤ 10 has 4, 10 < t ≤ 20 has 9, 20 < t ≤ 30 has 7. Find the modal class and the class that contains the median.", w: ["Highest frequency is 9: **modal class 10 < t ≤ 20**", "20 values, so the median is between the 10th and 11th", "The first class holds the 1st to 4th, the second the 5th to 13th", "**The median is in 10 < t ≤ 20**"] } },
    { tip: "A value of exactly 10 goes in 0 < t ≤ 10, not 10 < t ≤ 20. Read the ≤ sign carefully." }
  ],
  sheet: {
    title: "Grouped Frequency Tables",
    intro: "Read the inequality signs carefully.",
    toolkit: ["10 < t ≤ 20: more than 10, up to and including 20", "Modal class: highest frequency"],
    sections: [
      { name: "Section A – Fluency", note: "The classes are 0 < h ≤ 5, 5 < h ≤ 10 and 10 < h ≤ 15. Which class does each value go in?", cols: true, qs: [
        { q: "3", a: "0 < h ≤ 5" },
        { q: "5", a: "0 < h ≤ 5" },
        { q: "7.5", a: "5 < h ≤ 10" },
        { q: "10", a: "5 < h ≤ 10" },
        { q: "10.1", a: "10 < h ≤ 15" },
        { q: "15", a: "10 < h ≤ 15" }
      ] },
      { name: "Section B – Make the table", note: "Masses (kg) of 20 parcels: 2.4, 5.1, 3.8, 7.2, 1.5, 4.0, 6.6, 2.9, 5.5, 8.0, 3.1, 4.7, 6.0, 1.9, 7.7, 4.4, 2.0, 5.9, 3.6, 6.8.", table: { head: ["Mass (m kg)", "Frequency"], rows: [
        { cells: ["0 < m ≤ 2", null], ans: [null, "3"] },
        { cells: ["2 < m ≤ 4", null], ans: [null, "6"] },
        { cells: ["4 < m ≤ 6", null], ans: [null, "6"] },
        { cells: ["6 < m ≤ 8", null], ans: [null, "5"] }
      ] } },
      { name: "Section C – Using a table", note: "The table shows the heights of 30 students. Use it for questions 11 to 14.", qs: [
        { q: "Write down the modal class.", svg: hTable, a: "150 < h ≤ 160" },
        { q: "How many students are taller than 160 cm?", a: "13", w: ["9 + 4"] },
        { q: "Which class contains the median?", a: "150 < h ≤ 160", w: ["30 students: the median is between the 15th and 16th", "The first two classes hold the 1st to 17th"] },
        { q: "Explain why you cannot find the height of the tallest student.", a: "Grouping hides the exact values", w: ["We only know it is between 170 cm and 180 cm"] }
      ] },
      { name: "Section D – Designing classes", qs: [
        { q: "Ella uses the classes 0–10, 10–20 and 20–30 for times in seconds. What is wrong? How could she fix it?", a: "10 and 20 fit in two classes", w: ["Use 0 < t ≤ 10, 10 < t ≤ 20, 20 < t ≤ 30"] },
        { q: "Students' ages go from 11 to 18 (whole years). Design four equal classes.", a: "11–12, 13–14, 15–16, 17–18" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Which class does a time of 20 seconds go in?", lines: ["20 < t ≤ 30"], a: "10 < t ≤ 20", w: ["20 < t means more than 20, so 20 itself is not included"] },
        { q: "Find the modal class of the heights table in question 11.", lines: ["The modal class is 12."], a: "150 < h ≤ 160", w: ["12 is the frequency. The answer is the class"] }
      ] }
    ],
    ext: { qs: [
      { q: "A table has four classes with frequencies x, 2x, 3x and 4x. The total frequency is 50. Find x.", a: "x = 5", w: ["10x = 50"] },
      { q: "Make up frequencies for four classes where the modal class is the first class but the median is in the second.", a: "For example 10, 2, 2, 9", w: ["Total 23: the 12th value is in the second class"] },
      { q: "Give one advantage and one disadvantage of grouping data.", a: "Easier to see the pattern; the exact values are lost" }
    ] }
  }
};

NOTES.U877 = {
  notes: [
    { h: "Estimating the mean" },
    { steps: ["Find the midpoint of each class.", "Multiply each midpoint by its frequency.", "Add up these results.", "Divide by the total frequency."] },
    { table: { head: ["Time (t min)", "Frequency", "Midpoint", "Midpoint × frequency"], rows: [["0 < t ≤ 10", "4", "5", "20"], ["10 < t ≤ 20", "9", "15", "135"], ["20 < t ≤ 30", "7", "25", "175"], ["**Total**", "**20**", "", "**330**"]] } },
    { ex: { q: "Estimate the mean time.", w: ["330 ÷ 20", "**= 16.5 minutes**"] } },
    { p: "It is only an **estimate**: we do not know the exact times, so we use the midpoint of each class instead." },
    { ex: { q: "Use the same table. Write down the modal class and the class containing the median.", w: ["Modal class: **10 < t ≤ 20** (frequency 9)", "Median: between the 10th and 11th values, so **10 < t ≤ 20**"] } },
    { tip: "Divide by the total frequency (20), not by the number of classes (3). Check your mean sits inside the range of the data." }
  ],
  sheet: {
    title: "Averages from Grouped Data",
    intro: "Show the midpoint column in your working.",
    toolkit: ["Estimated mean = {total of midpoint × frequency/total frequency}"],
    sections: [
      { name: "Section A – Fluency", note: "Write down the midpoint of each class.", cols: true, qs: [
        { q: "0 < t ≤ 10", a: "5" },
        { q: "10 < t ≤ 20", a: "15" },
        { q: "20 < x ≤ 40", a: "30" },
        { q: "1.5 < m ≤ 2.5", a: "2" },
        { q: "100 < h ≤ 150", a: "125" },
        { q: "50 < w ≤ 60", a: "55" }
      ] },
      { name: "Section B – Complete the table", note: "The heights of 30 students.", table: { head: ["Height (h cm)", "Frequency", "Midpoint", "Midpoint × frequency"], rows: [
        { cells: ["140 < h ≤ 150", "5", null, null], ans: [null, null, "145", "725"] },
        { cells: ["150 < h ≤ 160", "12", null, null], ans: [null, null, "155", "1860"] },
        { cells: ["160 < h ≤ 170", "9", null, null], ans: [null, null, "165", "1485"] },
        { cells: ["170 < h ≤ 180", "4", null, null], ans: [null, null, "175", "700"] }
      ] } },
      { name: "Section C – Estimate", qs: [
        { q: "Use the table in Section B to estimate the mean height.", a: "159 cm", w: ["Total: 725 + 1860 + 1485 + 700 = 4770", "4770 ÷ 30"] },
        { q: "The table shows how late 20 trains were. Estimate the mean number of minutes late.", svg: lTable, a: "5 minutes", w: ["Midpoints 2, 6, 10, 14", "20 + 36 + 30 + 14 = 100", "100 ÷ 20"] },
        { q: "Write down the modal class for the trains.", a: "0 < m ≤ 4" },
        { q: "Explain why your answers to questions 11 and 12 are only estimates.", a: "We use midpoints because the exact values are not known" }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "The estimated mean of this table is 14. Find x.", svg: tbl(["Age (a)", "Frequency"], [["0 < a ≤ 10", "5"], ["10 < a ≤ 20", "x"], ["20 < a ≤ 30", "3"]], "Table: 0 to 10, 5; 10 to 20, x; 20 to 30, 3."), a: "x = 12", w: ["(25 + 15x + 75) ÷ (8 + x) = 14", "100 + 15x = 112 + 14x"] },
        { q: "Could the estimated mean height in Section B be 185 cm? Explain.", a: "No", w: ["Every height is 180 cm or less, so the mean must be too"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Times: 0 < t ≤ 10 has 4, 10 < t ≤ 20 has 9, 20 < t ≤ 30 has 7. Estimate the mean.", lines: ["5 × 4 + 15 × 9 + 25 × 7 = 330", "330 ÷ 3 = 110 minutes"], a: "16.5 minutes", w: ["Divide by the total frequency, 20, not the number of classes"] },
        { q: "Using the same table:", lines: ["10 × 4 + 10 × 9 + 10 × 7 = 200", "200 ÷ 20 = 10 minutes"], a: "16.5 minutes", w: ["They multiplied by the class width. Use the midpoints 5, 15, 25"] }
      ] }
    ],
    ext: { qs: [
      { q: "Explain why the estimate of the mean is usually better when the classes are narrower.", a: "The midpoints are closer to the real values" },
      { q: "Which class contains the median height in Section B?", a: "150 < h ≤ 160", w: ["The 15th and 16th heights are in the second class (6th to 17th)"] },
      { q: "Estimate how many students in Section B are taller than 165 cm.", a: "About 8 or 9", w: ["About half of the 9 in 160 < h ≤ 170, plus the 4 in 170 < h ≤ 180"] }
    ] }
  }
};

const tAx = { xmin: 0, xmax: 30, ymin: 0, ymax: 10, ux: 12, uy: 18, xstep: 5, ystep: 1, gx: 5, xlab: "Time (min)", ylab: "Frequency" };
const lAx = { xmin: 0, xmax: 16, ymin: 0, ymax: 12, ux: 22, uy: 16, xstep: 2, ystep: 2, gx: 2, gy: 1, xlab: "Minutes", ylab: "Frequency" };
const MARKS = [[5, 2], [15, 6], [25, 10], [35, 7], [45, 3]];
const mAx = { xmin: 0, xmax: 50, ymin: 0, ymax: 12, ux: 6.5, uy: 16, xstep: 10, ystep: 2, gx: 5, gy: 1, xlab: "Mark", ylab: "Frequency" };
const GA = [[15, 3], [25, 9], [35, 5], [45, 1]], GB = [[15, 1], [25, 5], [35, 8], [45, 5]];
const gAx = { xmin: 10, xmax: 50, ymin: 0, ymax: 10, ux: 8, uy: 18, xstep: 10, ystep: 1, gx: 5, xlab: "Time (min)", ylab: "Frequency" };

NOTES.U840 = {
  notes: [
    { h: "Drawing a frequency polygon" },
    { steps: ["Find the midpoint of each class.", "Plot each frequency above its midpoint.", "Join the points in order with straight lines.", "Do not join the last point back to the first."] },
    { svg: poly(tAx, [{ pts: [[5, 4], [15, 9], [25, 7]] }], "Frequency polygon through (5, 4), (15, 9) and (25, 7)."), cap: "The times table: plot (5, 4), (15, 9) and (25, 7), then join them." },
    { h: "Comparing two groups" },
    { p: "Two frequency polygons on one grid make comparison easy. The group whose polygon is further **right** has **bigger** values on average." },
    { ex: { q: "Groups A and B did a puzzle. Which group was faster?", svg: poly(gAx, [{ pts: GA, lab: "A", at: [24, 9.6] }, { pts: GB, dash: "6 4", lab: "B", at: [36, 8.6] }], "Two frequency polygons: A peaks at 25 minutes, B (dashed) peaks at 35 minutes."), w: ["A's peak is at 20 < t ≤ 30, B's at 30 < t ≤ 40", "**Group A was faster**: its times are further left (smaller)"] } },
    { tip: "Plot at the **midpoint**, not at the end of the class: (5, 4), not (10, 4)." }
  ],
  sheet: {
    title: "Frequency Polygons",
    intro: "Use a ruler to join the points.",
    toolkit: ["Plot (midpoint, frequency)      Join with straight lines", "Do not close the shape"],
    sections: [
      { name: "Section A – Fluency", note: "Write the point you would plot for each class.", cols: true, qs: [
        { q: "0 < t ≤ 10, frequency 4", a: "(5, 4)" },
        { q: "10 < t ≤ 20, frequency 9", a: "(15, 9)" },
        { q: "20 < x ≤ 40, frequency 6", a: "(30, 6)" },
        { q: "140 < h ≤ 150, frequency 5", a: "(145, 5)" },
        { q: "1 < m ≤ 3, frequency 8", a: "(2, 8)" },
        { q: "50 < w ≤ 60, frequency 11", a: "(55, 11)" }
      ] },
      { name: "Section B – Complete the table", note: "How late 20 trains were.", table: { head: ["Minutes late (m)", "Frequency", "Midpoint"], rows: [
        { cells: ["0 < m ≤ 4", "10", null], ans: [null, null, "2"] },
        { cells: ["4 < m ≤ 8", "6", null], ans: [null, null, "6"] },
        { cells: ["8 < m ≤ 12", "3", null], ans: [null, null, "10"] },
        { cells: ["12 < m ≤ 16", "1", null], ans: [null, null, "14"] }
      ] } },
      { name: "Section C – Draw and read", qs: [
        { q: "Draw a frequency polygon for the trains in Section B.", svg: big(plot(lAx, () => "", "Blank axes: minutes 0 to 16, frequency 0 to 12.")), a: "See the graph", asvg: big(poly(lAx, [{ pts: [[2, 10], [6, 6], [10, 3], [14, 1]] }], "Frequency polygon through (2, 10), (6, 6), (10, 3), (14, 1).")) },
        { q: "The frequency polygon shows the test marks of a class, in classes 0 < m ≤ 10, 10 < m ≤ 20, and so on. How many students took the test?", svg: big(poly(mAx, [{ pts: MARKS }], "Frequency polygon through (5, 2), (15, 6), (25, 10), (35, 7), (45, 3).")), a: "28", w: ["2 + 6 + 10 + 7 + 3"] },
        { q: "Write down the modal class of the marks.", a: "20 < m ≤ 30" },
        { q: "How many students scored more than 30?", a: "10", w: ["7 + 3"] }
      ] },
      { name: "Section D – Comparing", qs: [
        { q: "Groups A and B did a puzzle. Which group was faster? Explain.", svg: big(poly(gAx, [{ pts: GA, lab: "A", at: [24, 9.6] }, { pts: GB, dash: "6 4", lab: "B", at: [36, 8.6] }], "Two frequency polygons: A peaks at 25 minutes, B (dashed) peaks at 35 minutes.")), a: "Group A", w: ["A's polygon is further left: shorter times", "Modal classes: A 20 < t ≤ 30, B 30 < t ≤ 40"] },
        { q: "Estimate the mean time for group A. The classes are 10 < t ≤ 20, 20 < t ≤ 30, 30 < t ≤ 40 and 40 < t ≤ 50.", a: "27.2 minutes (1 d.p.)", w: ["15 × 3 + 25 × 9 + 35 × 5 + 45 × 1 = 490", "490 ÷ 18"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Times: 0 < t ≤ 10 has 4, 10 < t ≤ 20 has 9, 20 < t ≤ 30 has 7. Which points should be plotted?", lines: ["(10, 4), (20, 9), (30, 7)"], a: "(5, 4), (15, 9), (25, 7)", w: ["Plot at the midpoints, not the ends of the classes"] },
        { q: "Max drew a frequency polygon.", lines: ["I joined the last point back to the first to finish the shape."], a: "Leave it open", w: ["A frequency polygon is not a closed shape"] }
      ] }
    ],
    ext: { qs: [
      { q: "A frequency polygon goes through (5, 4), (15, 9) and (25, 7). Estimate the mean.", a: "16.5", w: ["(20 + 135 + 175) ÷ 20"] },
      { q: "Every class in a table has a frequency of 5. Describe its frequency polygon.", a: "A horizontal straight line", w: ["Every point is at height 5"] },
      { q: "Explain why a frequency polygon cannot tell you the largest value in the data.", a: "Only the classes are known, not the exact values" }
    ] }
  }
};
})();
