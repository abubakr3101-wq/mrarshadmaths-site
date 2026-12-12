// Year 8 Autumn: Percentage change. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, rectDim, cards } = window.D;

// Two bars comparing an original amount (100%) with the new amount after a change.
function pctBars(newPct, labels = {}) {
  const u = 3, x0 = 70, h = 34, W = x0 + Math.max(100, newPct) * u + 70;
  const rect = (y, pct, fill, lab) => `<rect x="${x0}" y="${y}" width="${pct * u}" height="${h}" fill="${fill}" stroke="#17223b" stroke-width="1.8"/>` + t(x0 + pct * u / 2, y + h / 2, lab, { size: 14 });
  let s = t(x0 - 10, 27, labels.before || "Before", { size: 13, a: "end" }) + rect(10, 100, "#fff", labels.a || "100%");
  s += t(x0 - 10, 81, labels.after || "After", { size: 13, a: "end" });
  if (newPct >= 100) {
    s += rect(64, 100, "#fff", labels.a2 || "100%");
    s += `<rect x="${x0 + 100 * u}" y="64" width="${(newPct - 100) * u}" height="${h}" fill="rgba(29,78,216,0.28)" stroke="#17223b" stroke-width="1.8"/>` + t(x0 + 100 * u + (newPct - 100) * u / 2, 81, labels.c || `+${newPct - 100}%`, { size: 13 });
  } else {
    s += rect(64, newPct, "rgba(29,78,216,0.28)", labels.b || `${newPct}%`);
    s += `<rect x="${x0 + newPct * u}" y="64" width="${(100 - newPct) * u}" height="${h}" fill="#fff" stroke="#17223b" stroke-width="1.8" stroke-dasharray="5 4"/>` + t(x0 + newPct * u + (100 - newPct) * u / 2, 81, labels.c || `−${100 - newPct}%`, { size: 13 });
  }
  if (labels.right) s += t(x0 + Math.max(100, newPct) * u + 10, 81, labels.right, { size: 14, a: "start", b: true });
  if (labels.rightTop) s += t(x0 + 100 * u + 10, 27, labels.rightTop, { size: 14, a: "start", b: true });
  return svg(W, 108, s, labels.label || `Bar model: before is 100%, after is ${newPct}%`, W);
}

NOTES.M476 = {
  notes: [
    { h: "Increase or decrease without a calculator" },
    { p: "Find the percentage of the amount first. Then **add it on** for an increase, or **take it away** for a decrease." },
    { svg: pctBars(110, { rightTop: "380", right: "418", label: "380 is 100%. After a 10% increase it is 110%, which is 418." }), cap: "Increasing 380 by 10%: 10% of 380 is 38, so the new amount is 418." },
    { key: ["10%: ÷ 10", "5%: half of 10%", "1%: ÷ 100", "50%: ÷ 2"] },
    { ex: { q: "Increase 380 by 10%.", w: ["10% of 380 = 38", "380 + 38 = **418**"] } },
    { ex: { q: "Increase 36 by 50%.", w: ["50% of 36 = 18", "36 + 18 = **54**"] } },
    { ex: { q: "Decrease 5000 by 1%.", w: ["1% of 5000 = 50", "5000 − 50 = **4950**"] } },
    { ex: { q: "Increase 800 by 5%.", w: ["10% = 80, so 5% = 40", "800 + 40 = **840**"] } },
    { ex: { q: "Decrease 60 by 20%.", w: ["10% = 6, so 20% = 12", "60 − 12 = **48**"] } },
    { ex: { q: "A necklace costs £480. In a sale its price is reduced by 15%. What is the sale price?", w: ["10% = £48, 5% = £24, so 15% = £72", "480 − 72 = **£408**"] } },
    { ex: { q: "Decrease 500 by 36%.", w: ["10% = 50, so 30% = 150", "1% = 5, so 6% = 30", "36% = 180", "500 − 180 = **320**"] } },
    { ex: { q: "A classic car was bought for £3200. Its value increased by 35%. What is its new value?", w: ["10% = 320, so 30% = 960", "5% = 160", "35% = 1120", "3200 + 1120 = **£4320**"] } },
    { tip: "Finding the percentage is only half the job. Remember to add it on or take it away." }
  ],
  sheet: {
    title: "Percentage Change (Non-calculator)",
    intro: "Find the percentage, then add it on or take it away.",
    toolkit: ["Increase: amount + percentage   Decrease: amount − percentage", "10%: ÷ 10   5%: half of 10%   1%: ÷ 100   50%: ÷ 2"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "Increase 530 by 10%", a: "583" },
        { q: "Increase 72 by 50%", a: "108" },
        { q: "Decrease 3000 by 1%", a: "2970" },
        { q: "Increase 200 by 5%", a: "210" },
        { q: "Decrease 40 by 20%", a: "32" },
        { q: "Decrease 900 by 10%", a: "810" },
        { q: "Increase 260 by 25%", a: "325", w: ["25% = 260 ÷ 4 = 65"] },
        { q: "Decrease 84 by 50%", a: "42" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Amount", "Change", "Amount of change", "New amount"], rows: [
        { cells: ["350", "increase by 10%", null, null], ans: [null, null, "35", "385"] },
        { cells: ["80", "decrease by 15%", null, null], ans: [null, null, "12", "68"] },
        { cells: ["1200", "increase by 3%", null, null], ans: [null, null, "36", "1236"] },
        { cells: ["450", "decrease by 40%", null, null], ans: [null, null, "180", "270"] },
        { cells: ["60", "increase by 35%", null, null], ans: [null, null, "21", "81"] }
      ] } },
      { name: "Section C – Money", qs: [
        { q: "The bar model shows a price of £60 being increased by 25%. What is the new price?", svg: pctBars(125, { rightTop: "£60", right: "?", label: "£60 is 100%. After a 25% increase it is 125%." }), a: "£75", w: ["25% of 60 = 15"] },
        { q: "A necklace costs £320. In a sale its price is reduced by 15%. What is the sale price?", a: "£272", w: ["10% = 32, 5% = 16, so 15% = 48", "320 − 48"] },
        { q: "Trainers cost £85. They are reduced by 20%. What is the new price?", svg: cards([{ title: "Trainers", lines: ["£85", "20% off"] }], { bw: 170 }, "A price tag: trainers £85, 20% off."), a: "£68", w: ["10% = 8.50, so 20% = 17", "85 − 17"] },
        { q: "A house is worth £240 000. Its value goes up by 5%. What is it worth now?", a: "£252 000", w: ["10% = 24 000, so 5% = 12 000"] },
        { q: "A phone contract costs £30 a month. The price goes up by 12%. What is the new monthly price?", a: "£33.60", w: ["10% = 3, 1% = 0.30, so 2% = 0.60", "12% = 3.60", "30 + 3.60"] }
      ] },
      { name: "Section D – Harder changes", qs: [
        { q: "Decrease 700 by 23%.", a: "539", w: ["20% = 140, 1% = 7, so 3% = 21", "23% = 161", "700 − 161"] },
        { q: "Amy increased a number by 50% and got 42. What was the number?", a: "28", w: ["42 is 150% of the number", "50% = 42 ÷ 3 = 14", "100% = 28"] },
        { q: "Which is bigger: 80 increased by 15%, or 100 decreased by 10%?", a: "80 increased by 15%", w: ["80 + 12 = 92", "100 − 10 = 90"] },
        { q: "200 is decreased by 10%. The answer is then decreased by 10% again. What is the final answer?", a: "162", w: ["200 − 20 = 180", "180 − 18"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Decrease 60 by 5%.", lines: ["5% of 60 = 12", "60 − 12 = 48"], a: "57", w: ["12 is 20% of 60, not 5%", "10% = 6, so 5% = 3", "60 − 3"] },
        { q: "Increase 40 by 15%.", lines: ["10% = 4, 5% = 2", "15% = 6", "Answer: 6"], a: "46", w: ["6 is only the increase. It must be added on", "40 + 6"] }
      ] }
    ],
    ext: { qs: [
      { q: "A rectangle is 50 cm by 20 cm. Its length is increased by 10% and its width is decreased by 10%. The dashed shape shows the new rectangle. Does the area go up or down, and by how much?", svg: rectDim({ w: 200, h: 80, top: "50 cm", side: "20 cm", ghost: { w: 220, h: 72 } }, "A rectangle 50 cm by 20 cm, with a dashed rectangle that is longer and thinner."), a: "Down by 10 cm²", w: ["New length = 50 + 5 = 55 cm", "New width = 20 − 2 = 18 cm", "Old area = 1000 cm², new area = 55 × 18 = 990 cm²"] },
      { q: "A price of £80 is increased by 25%. The new price is then decreased by 20%. Show that the final price is £80 again.", a: "£80", w: ["25% of 80 = 20, so 80 + 20 = £100", "20% of 100 = 20, so 100 − 20 = £80"] },
      { q: "The same coat is sold in three shops. Which shop is cheapest?", svg: cards([{ title: "Shop A", lines: ["£60", "15% off"] }, { title: "Shop B", lines: ["£56", "10% off"] }, { title: "Shop C", lines: ["£48", "+ 10% delivery"] }], { bw: 160 }, "Shop A: £60 with 15% off. Shop B: £56 with 10% off. Shop C: £48 plus 10% delivery."), a: "Shop B (£50.40)", w: ["A: 60 − 9 = £51", "B: 56 − 5.60 = £50.40", "C: 48 + 4.80 = £52.80"] },
      { q: "In January a gym had 800 members. In February the number went up by 15%. In March it went down by 15%. How many members did it have in March?", a: "782", w: ["15% of 800 = 120, so 920 in February", "10% of 920 = 92, 5% = 46, so 15% = 138", "920 − 138"] }
    ] }
  }
};

NOTES.M533 = {
  notes: [
    { h: "Using a multiplier" },
    { p: "With a calculator you can change an amount in one step. Work out what percentage you will have **after** the change, write it as a decimal, and multiply." },
    { svg: pctBars(72, { rightTop: "34", right: "?", label: "34 is 100%. After a 28% decrease, 72% is left." }), cap: "A 28% decrease leaves 72%, so multiply by 0.72." },
    { key: ["Increase by 36%: 100% + 36% = 136%, so × 1.36", "Decrease by 28%: 100% − 28% = 72%, so × 0.72"] },
    { ex: { q: "Increase 27 by 36%.", w: ["Multiplier 1.36", "27 × 1.36 = **36.72**"] } },
    { ex: { q: "What number is 4% larger than 53?", w: ["100% + 4% = 104%, multiplier 1.04", "53 × 1.04 = **55.12**"] } },
    { ex: { q: "Decrease 34 by 28%.", w: ["Multiplier 0.72", "34 × 0.72 = **24.48**"] } },
    { ex: { q: "What number is 6% smaller than 72?", w: ["100% − 6% = 94%, multiplier 0.94", "72 × 0.94 = **67.68**"] } },
    { ex: { q: "A coat costs £55. In a sale its price is reduced by 16%. What is the sale price?", w: ["55 × 0.84 = 46.2", "**£46.20**"] } },
    { ex: { q: "Increase 64 by 2.5%. Decrease 85 by 12.4%.", w: ["64 × 1.025 = **65.6**", "100 − 12.4 = 87.6, so 85 × 0.876 = **74.46**"] } },
    { ex: { q: "A sports club has 6500 members. The number of members decreases by 0.8%. How many members are there now?", w: ["100 − 0.8 = 99.2%, multiplier 0.992", "6500 × 0.992 = **6448**"] } },
    { ex: { q: "A young elephant weighed 120 kg. Its weight has increased by 17.5%. How much does it weigh now?", w: ["120 × 1.175 = **141 kg**"] } },
    { tip: "A 6% decrease is × 0.94, not × 0.6 or × 0.06. Money answers need two decimal places: £46.20, not £46.2." }
  ],
  sheet: {
    title: "Percentage Change (Calculator)",
    intro: "Write the multiplier, then multiply.",
    toolkit: ["Increase by r%: multiplier = (100 + r) ÷ 100   e.g. +5%: × 1.05", "Decrease by r%: multiplier = (100 − r) ÷ 100   e.g. −5%: × 0.95"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "Increase 32 by 45%", a: "46.4" },
        { q: "Increase 18 by 27%", a: "22.86" },
        { q: "What number is 5% larger than 64?", a: "67.2", w: ["× 1.05"] },
        { q: "What number is 8% larger than 35?", a: "37.8", w: ["× 1.08"] },
        { q: "Decrease 48 by 35%", a: "31.2", w: ["× 0.65"] },
        { q: "Decrease 75 by 22%", a: "58.5", w: ["× 0.78"] },
        { q: "What number is 3% smaller than 82?", a: "79.54", w: ["× 0.97"] },
        { q: "What number is 9% smaller than 56?", a: "50.96", w: ["× 0.91"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Amount", "Change", "Multiplier", "New amount"], rows: [
        { cells: ["140", "+18%", null, null], ans: [null, null, "1.18", "165.2"] },
        { cells: ["65", "−4%", null, null], ans: [null, null, "0.96", "62.4"] },
        { cells: ["38", "+6.5%", null, null], ans: [null, null, "1.065", "40.47"] },
        { cells: ["220", "−13.5%", null, null], ans: [null, null, "0.865", "190.3"] },
        { cells: ["92", "−0.5%", null, null], ans: [null, null, "0.995", "91.54"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "A jumper costs £36. In a sale its price is reduced by 15%. What is the sale price?", a: "£30.60", w: ["36 × 0.85"] },
        { q: "A TV costs £529. Its price is reduced by 23%. What is the new price?", a: "£407.33", w: ["529 × 0.77"] },
        { q: "A young giraffe weighed 98 kg. Its weight has increased by 16.5%. How much does it weigh now?", a: "114.17 kg", w: ["98 × 1.165"] },
        { q: "A sports club has 3200 members. The number of members decreases by 1.5%. How many members are there now?", a: "3152", w: ["3200 × 0.985"] }
      ] },
      { name: "Section D – Harder problems", qs: [
        { q: "Write the multiplier for: a) an increase of 0.3%   b) a decrease of 12.25%", a: "a) 1.003   b) 0.8775", w: ["a) 100.3% = 1.003", "b) 87.75% = 0.8775"] },
        { q: "Which is larger: 44 increased by 18%, or 58 decreased by 11%?", a: "44 increased by 18%", w: ["44 × 1.18 = 51.92", "58 × 0.89 = 51.62"] },
        { q: "A phone costs £420. Shop A takes 12% off. Shop B takes £50 off. Which shop is cheaper?", a: "Shop A, by 40p", w: ["A: 420 × 0.88 = £369.60", "B: 420 − 50 = £370"] },
        { q: "Increase 250 by 4%, then decrease the answer by 4%. Do you get back to 250?", a: "No, you get 249.6", w: ["250 × 1.04 = 260", "260 × 0.96 = 249.6"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Decrease 80 by 7%.", lines: ["Multiplier 0.7", "80 × 0.7 = 56"], a: "74.4", w: ["A 7% decrease leaves 93%, so the multiplier is 0.93", "80 × 0.93"] },
        { q: "Increase 45 by 12%.", lines: ["45 × 0.12 = 5.4"], a: "50.4", w: ["5.4 is only the increase", "Use × 1.12: 45 × 1.12"] }
      ] }
    ],
    ext: { qs: [
      { q: "A rectangle is 15 cm by 8 cm. Its length is increased by 20% and its width is decreased by 15%. The dashed shape shows the new rectangle. Find the percentage change in its area.", svg: rectDim({ w: 180, h: 96, top: "15 cm", side: "8 cm", ghost: { w: 216, h: 81.6 } }, "A rectangle 15 cm by 8 cm, with a dashed rectangle that is longer and thinner."), a: "An increase of 2%", w: ["New sides: 15 × 1.2 = 18 cm and 8 × 0.85 = 6.8 cm", "Old area = 120 cm², new area = 18 × 6.8 = 122.4 cm²", "122.4 ÷ 120 = 1.02"] },
      { q: "A car costs £12 500. In the first year its value falls by 18%. In the second year its value falls by 12%. What is it worth after two years?", a: "£9020", w: ["12 500 × 0.82 = 10 250", "10 250 × 0.88 = 9020"] },
      { q: "The same headphones are sold in three shops. Which shop is cheapest?", svg: cards([{ title: "Shop A", lines: ["£84.99", "15% off"] }, { title: "Shop B", lines: ["£79.50", "8.5% off"] }, { title: "Shop C", lines: ["£68", "+ 6.5% tax"] }], { bw: 160 }, "Shop A: £84.99 with 15% off. Shop B: £79.50 with 8.5% off. Shop C: £68 plus 6.5% tax."), a: "Shop A (£72.24)", w: ["A: 84.99 × 0.85 = 72.2415 = £72.24", "B: 79.50 × 0.915 = 72.7425 = £72.74", "C: 68 × 1.065 = £72.42"] },
      { q: "There are 3200 bacteria in a dish. The number increases by 12.5% every hour. How many bacteria are there after 2 hours?", a: "4050", w: ["After 1 hour: 3200 × 1.125 = 3600", "After 2 hours: 3600 × 1.125 = 4050"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8PC = Object.assign(window.Y8PC || {}, { pctBars });

// ---------- Your turn and Fill in the gaps ----------
NOTES.M476.t = [
  ["Increase 270 by 10%.", 297, "Find 10%, then add it on.", ["10% of 270 = 27", "270 + 27 = 297"]],
  ["Increase 48 by 50%.", 72, "50% is half.", ["50% of 48 = 24", "48 + 24 = 72"]],
  ["Decrease 3000 by 1%.", 2970, "1%: divide by 100.", ["1% of 3000 = 30", "3000 − 30 = 2970"]],
  ["Increase 600 by 5%.", 630, "5% is half of 10%.", ["10% = 60, so 5% = 30", "600 + 30 = 630"]],
  ["Decrease 90 by 30%.", 63, "Find 10%, then 30%.", ["10% = 9, so 30% = 27", "90 − 27 = 63"]],
  ["A sofa costs £640. In a sale its price is reduced by 15%. What is the sale price?", 544, "10% + 5%.", ["10% = £64, 5% = £32, so 15% = £96", "640 − 96 = £544"], { pre: "£" }],
  ["Decrease 400 by 27%.", 292, "20% + 7%.", ["10% = 40, so 20% = 80", "1% = 4, so 7% = 28", "27% = 108", "400 − 108 = 292"]],
  ["A painting was bought for £2400. Its value increased by 45%. What is its new value?", 3480, "40% + 5%.", ["10% = 240, so 40% = 960", "5% = 120", "45% = 1080", "2400 + 1080 = £3480"], { pre: "£" }]
];
NOTES.M476.g = [["To increase by a percentage, work out the percentage and [?add] it on.", "Decrease 50 by 10%: 50 − 5 = [?45]"], ["add", "subtract", "45"]];
NOTES.M533.t = [
  ["Increase 45 by 24%.", 55.8, "Multiplier: 1.24.", ["45 × 1.24 = 55.8"]],
  ["What number is 7% larger than 62?", 66.34, "100% + 7% = 107%, multiplier 1.07.", ["62 × 1.07 = 66.34"]],
  ["Decrease 58 by 35%.", 37.7, "100% − 35% = 65%, multiplier 0.65.", ["58 × 0.65 = 37.7"]],
  ["What number is 3% smaller than 86?", 83.42, "100% − 3% = 97%, multiplier 0.97.", ["86 × 0.97 = 83.42"]],
  ["A jacket costs £65. In a sale its price is reduced by 18%. What is the sale price?", 53.3, "Multiplier 0.82.", ["65 × 0.82 = 53.3", "£53.30"], { pre: "£", show: "£53.30" }],
  ["Work out:", [["a) Increase 72 by 3.5%", 74.52], ["b) Decrease 95 by 14.2%", 81.51]], "1.035 for a), and 100 − 14.2 = 85.8% for b).", ["72 × 1.035 = **74.52**", "95 × 0.858 = **81.51**"]],
  ["A town has 8400 people. The number decreases by 0.5%. How many people are there now?", 8358, "Multiplier: 99.5% = 0.995.", ["8400 × 0.995 = 8358"]],
  ["A puppy weighed 6 kg. Its weight has increased by 32.5%. How much does it weigh now?", 7.95, "Multiplier 1.325.", ["6 × 1.325 = 7.95 kg"], { u: "kg" }]
];
NOTES.M533.g = [["To increase by 15%, multiply by [?1.15].", "To decrease by 15%, multiply by [?0.85]."], ["1.15", "0.85", "0.15"]];
})();
