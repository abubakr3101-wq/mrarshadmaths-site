// Year 9 Spring: Ratio. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln } = window.D;

// Bar model: rows = [[name, parts]], each part a box. val = text inside every box (optional). note = text to the right of each row.
function bars(rows, o = {}) {
  const bw = o.bw || 46, bh = 34, x0 = 80, y0 = 10, gap = 14;
  let s = "", maxP = Math.max(...rows.map(r => r[1]));
  rows.forEach(([name, n, note], i) => {
    const y = y0 + i * (bh + gap);
    s += t(x0 - 10, y + bh / 2, name, { size: 15, a: "end", b: true });
    for (let k = 0; k < n; k++) s += `<rect x="${x0 + k * bw}" y="${y}" width="${bw}" height="${bh}" fill="${i ? "#fff" : "rgba(29,78,216,0.14)"}" stroke="#17223b" stroke-width="2"/>` + (o.val ? t(x0 + k * bw + bw / 2, y + bh / 2, o.val, { size: 13 }) : "");
    if (note) s += t(x0 + n * bw + 10, y + bh / 2, note, { size: 14, a: "start", b: true });
  });
  if (o.diff) { // bracket over the extra parts of row 0
    const [a, b] = o.diff, y = y0 + rows.length * (bh + gap) - 4;
    s += ln(x0 + b * bw, y0 - 2, x0 + b * bw, y, { dash: "4 4", w: 1.4 });
    s += t(x0 + (a + b) / 2 * bw, y + 6, o.diffLab, { size: 13, b: true });
  }
  const W = x0 + maxP * bw + (o.noteW || 110), H = y0 + rows.length * (bh + gap) + (o.diff ? 16 : 0);
  return svg(W, H, s, o.label || "Bar model: " + rows.map(r => `${r[0]} has ${r[1]} equal parts`).join(", ") + ".", Math.min(W, 460));
}
// Counters: red filled, blue open.
function counters(r, b) {
  let s = ""; const per = 10, u = 26;
  for (let i = 0; i < r + b; i++) { const x = 18 + (i % per) * u, y = 18 + Math.floor(i / per) * u;
    s += `<circle cx="${x}" cy="${y}" r="9" fill="${i < r ? "#17223b" : "#fff"}" stroke="#17223b" stroke-width="2"/>`; }
  return svg(per * u + 10, Math.ceil((r + b) / per) * u + 10, s, `${r} filled counters and ${b} empty counters.`, 270);
}

NOTES.U687 = {
  notes: [
    { h: "What a ratio means" },
    { p: "A ratio compares amounts. **2 : 3** means for every 2 of the first, there are 3 of the second. The order matters: 2 : 3 is not the same as 3 : 2." },
    { svg: bars([["Red", 2], ["Blue", 3]]), cap: "red : blue = 2 : 3" },
    { h: "Simplifying" },
    { p: "Divide every part by the **highest common factor** (HCF). A ratio is in its simplest form when the parts are whole numbers with no common factor." },
    { ex: { q: "Simplify 45 : 60.", w: ["HCF of 45 and 60 is 15", "45 ÷ 15 : 60 ÷ 15", "**3 : 4**"] } },
    { ex: { q: "Simplify 12 : 18 : 30.", w: ["Every part divides by 6", "**2 : 3 : 5**"] } },
    { h: "Units and decimals" },
    { p: "Make the units the same first, then leave them out. If there are decimals, multiply every part by 10 (or 100) to make whole numbers." },
    { ex: { q: "Simplify 40 cm : 2 m.", w: ["2 m = 200 cm", "40 : 200", "**1 : 5**"] } },
    { ex: { q: "Simplify 2.5 : 4.", w: ["× 2 (or × 10): 5 : 8", "**5 : 8**"] } },
    { h: "The form 1 : n" },
    { ex: { q: "Write 4 : 10 in the form 1 : n.", w: ["Divide both parts by the first part, 4", "**1 : 2.5**"] } },
    { tip: "A ratio is not a fraction of the total. In red : blue = 2 : 3 there are 5 parts, so {2/5} are red, not {2/3}." }
  ],
  sheet: {
    title: "Writing and Simplifying Ratios",
    intro: "Write every ratio in its simplest form.",
    toolkit: ["Divide every part by the HCF", "Same units first      No decimals in the answer"],
    sections: [
      { name: "Section A – Fluency", note: "Simplify:", cols: true, qs: [
        { q: "12 : 20", a: "3 : 5" }, { q: "36 : 84", a: "3 : 7" }, { q: "45 : 75", a: "3 : 5" },
        { q: "64 : 16", a: "4 : 1" }, { q: "18 : 27 : 45", a: "2 : 3 : 5" }, { q: "100 : 250", a: "2 : 5" },
        { q: "1.5 : 4.5", a: "1 : 3" }, { q: "0.4 : 1", a: "2 : 5" }, { q: "2.4 : 3.6", a: "2 : 3" }
      ] },
      { name: "Section B – Units", table: { head: ["Ratio", "Simplest form"], rows: [
        { cells: ["50 cm : 2 m", null], ans: [null, "1 : 4"] },
        { cells: ["250 g : 1.5 kg", null], ans: [null, "1 : 6"] },
        { cells: ["45 minutes : 2 hours", null], ans: [null, "3 : 8"] },
        { cells: ["300 ml : 1.2 litres", null], ans: [null, "1 : 4"] },
        { cells: ["£1.20 : 80p", null], ans: [null, "3 : 2"] },
        { cells: ["4 days : 2 weeks", null], ans: [null, "2 : 7"] }
      ] } },
      { name: "Section C – Ratios and fractions", qs: [
        { q: "Write the ratio filled : empty in its simplest form.", svg: counters(12, 18), a: "2 : 3", w: ["12 : 18"] },
        { q: "A class has 14 boys and 16 girls. Write the ratio girls : boys. What fraction of the class are boys?", a: "8 : 7 and {7/15}", w: ["16 : 14 = 8 : 7", "{14/30} = {7/15}"] },
        { q: "Sand and cement are mixed in the ratio 5 : 3. What fraction of the mix is cement?", a: "{3/8}" },
        { q: "Write 5 : 8 in the form 1 : n.", a: "1 : 1.6", w: ["÷ 5"] },
        { q: "Write 6 : 15 in the form n : 1.", a: "0.4 : 1", w: ["÷ 15"] }
      ] },
      { name: "Section D – Equivalent ratios", cols: true, qs: [
        { q: "3 : 7 = 12 : ?", a: "28" }, { q: "5 : 2 = ? : 18", a: "45" }, { q: "Are 6 : 9 and 10 : 15 equivalent?", a: "Yes, both are 2 : 3" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Simplify 20 : 45.", lines: ["÷ 10: 2 : 4.5"], a: "4 : 9", w: ["Divide by the HCF, 5, so the answer has whole numbers"] },
        { q: "Simplify 30 cm : 1.5 m.", lines: ["30 : 1.5", "= 20 : 1"], a: "1 : 5", w: ["Change to the same units first: 30 : 150"] }
      ] }
    ],
    ext: { qs: [
      { q: "a : b = 2 : 3 and b : c = 4 : 5. Write a : b : c in its simplest form.", a: "8 : 12 : 15", w: ["Make b the same: 8 : 12 and 12 : 15"] },
      { q: "Write {2/3} : {3/4} as a ratio of whole numbers in its simplest form.", a: "8 : 9", w: ["× 12: 8 : 9"] },
      { q: "Simplify 3x : 12x².", a: "1 : 4x", w: ["÷ 3x"] }
    ] }
  }
};

NOTES.U577 = {
  notes: [
    { h: "Sharing using a bar model" },
    { steps: ["Add the parts to find the total number of parts.", "Divide the amount by the total parts to find **one part**.", "Multiply each part of the ratio by one part."] },
    { ex: { q: "Share £150 in the ratio 2 : 3.", svg: bars([["Ali", 2, "£60"], ["Ben", 3, "£90"]], { val: "£30" }), w: ["2 + 3 = 5 parts", "One part = 150 ÷ 5 = £30", "**£60 and £90**"] } },
    { ex: { q: "Share £120 in the ratio 1 : 2 : 3.", w: ["6 parts, so one part = £20", "**£20, £40 and £60**"] } },
    { h: "When you know one share" },
    { ex: { q: "Boys : girls = 4 : 5. There are 28 boys. How many girls are there?", svg: bars([["Boys", 4, "28"], ["Girls", 5, "?"]], { val: "7" }), w: ["4 parts = 28, so one part = 7", "Girls = 5 × 7 **= 35**"] } },
    { h: "When you know the difference" },
    { ex: { q: "Money is shared in the ratio 2 : 7. The larger share is £45 more than the smaller. How much was shared?", w: ["The difference is 7 − 2 = 5 parts", "5 parts = £45, so one part = £9", "Total = 9 parts **= £81**"] } },
    { tip: "Check your shares add up to the total. Divide by the total number of parts, not by one of the numbers in the ratio." }
  ],
  sheet: {
    title: "Sharing in a Ratio",
    intro: "Draw a bar model if it helps.",
    toolkit: ["Total parts → one part → multiply", "Check: the shares add up to the total"],
    sections: [
      { name: "Section A – Fluency", note: "Share:", cols: true, qs: [
        { q: "£40 in the ratio 3 : 5", a: "£15 and £25" }, { q: "96 in the ratio 5 : 7", a: "40 and 56" }, { q: "72 in the ratio 1 : 3", a: "18 and 54" },
        { q: "£200 in the ratio 7 : 3", a: "£140 and £60" }, { q: "450 g in the ratio 2 : 7", a: "100 g and 350 g" }, { q: "£120 in the ratio 1 : 2 : 3", a: "£20, £40 and £60" },
        { q: "£5.60 in the ratio 3 : 4", a: "£2.40 and £3.20" }, { q: "84 in the ratio 2 : 5 : 7", a: "12, 30 and 42" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Ratio", "Total", "First share", "Second share"], rows: [
        { cells: ["2 : 3", "60", null, null], ans: [null, null, "24", "36"] },
        { cells: ["5 : 1", "42", null, null], ans: [null, null, "35", "7"] },
        { cells: ["4 : 5", null, "28", null], ans: [null, "63", null, "35"] },
        { cells: ["3 : 8", null, null, "40"], ans: [null, "55", "15", null] },
        { cells: ["9 : 2", "121", null, null], ans: [null, null, "99", "22"] }
      ] } },
      { name: "Section C – Problems", qs: [
        { q: "Amy and Jo share sweets in the ratio 4 : 3. Amy gets 12 more sweets than Jo. How many sweets are there altogether?", svg: bars([["Amy", 4], ["Jo", 3]], { label: "Bar model: Amy has 4 parts, Jo has 3 parts." }), a: "84", w: ["The difference is 1 part = 12", "7 parts = 84"] },
        { q: "Red and white paint are mixed in the ratio 2 : 5. Sam uses 14 litres of white paint. How much red paint does he use?", a: "5.6 litres", w: ["5 parts = 14, so 1 part = 2.8", "2 × 2.8"] },
        { q: "The angles in a triangle are in the ratio 2 : 3 : 4. Find each angle.", a: "40°, 60° and 80°", w: ["9 parts = 180°, so 1 part = 20°"] },
        { q: "Cement and sand are mixed in the ratio 1 : 3. How much sand is in 24 kg of the mix?", a: "18 kg", w: ["4 parts = 24, so 1 part = 6"] }
      ] },
      { name: "Section D – Harder problems", qs: [
        { q: "Money is shared in the ratio 2 : 7. The larger share is £45 more than the smaller one. How much money was shared?", a: "£81", w: ["5 parts = £45, so 1 part = £9", "9 parts"] },
        { q: "A recipe uses flour, sugar and butter in the ratio 5 : 2 : 3. It uses 150 g of butter. What is the total mass of these three ingredients?", a: "500 g", w: ["3 parts = 150 g, so 1 part = 50 g", "10 parts"] },
        { q: "The length and width of a rectangle are in the ratio 5 : 2. Its perimeter is 42 cm. Find its area.", a: "90 cm²", w: ["Length + width = 21 cm", "7 parts = 21, so 1 part = 3", "15 × 6"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Share £60 in the ratio 1 : 4.", lines: ["60 ÷ 4 = 15", "£15 and £45"], a: "£12 and £48", w: ["There are 1 + 4 = 5 parts, so divide by 5"] },
        { q: "Two shares are in the ratio 3 : 5. The first share is 12. Find the second share.", lines: ["3 + 5 = 8", "12 ÷ 8 = 1.5", "5 × 1.5 = 7.5"], a: "20", w: ["12 is the first share (3 parts), not the total", "1 part = 4, so 5 × 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "Ann and Bo share some money in the ratio 3 : 5. Bo then gives Ann £10, and now they have the same amount. How much money was shared?", a: "£80", w: ["Equal means each has 4 parts, so Bo gave 1 part = £10", "8 parts = £80"] },
      { q: "x : y = 2 : 3 and y : z = 6 : 7. Share 85 in the ratio x : y : z.", a: "20, 30 and 35", w: ["x : y : z = 4 : 6 : 7", "17 parts = 85, so 1 part = 5"] },
      { q: "A bag has red and blue counters in the ratio 3 : 4. Six red counters are added, and now the ratio is 1 : 1. How many blue counters are there?", a: "24", w: ["Red = 3k, blue = 4k", "3k + 6 = 4k, so k = 6"] }
    ] }
  }
};
})();
