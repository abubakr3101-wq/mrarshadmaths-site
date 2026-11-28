// Year 9 Autumn: Percentage change. Notes and worksheets by Sparx code. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, path, PEN } = window.D;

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

NOTES.U773 = {
  notes: [
    { h: "Increase or decrease by a percentage" },
    { p: "To **increase** an amount by a percentage, work out the percentage and add it on. To **decrease**, work it out and take it away." },
    { svg: pctBars(115, { rightTop: "60", right: "69", label: "60 is 100%. After a 15% increase it is 115%, which is 69." }), cap: "Increasing 60 by 15%: the extra 15% is 9, so the new amount is 69." },
    { steps: ["Find the percentage of the amount (use 10%, 5% and 1%).", "Increase: add it on. Decrease: subtract it."] },
    { ex: { q: "Increase 60 by 15%.", w: ["10% = 6, 5% = 3, so 15% = 9", "60 + 9 = **69**"] } },
    { ex: { q: "A £45 game is reduced by 20% in a sale. What is the sale price?", w: ["10% = 4.50, so 20% = 9", "45 − 9 = **£36**"] } },
    { ex: { q: "Increase 240 by 12.5%.", w: ["10% = 24, 2.5% = 6", "12.5% = 30", "240 + 30 = **270**"] } },
    { tip: "Read the question. 'Find 20% of £45' wants £9. 'Reduce £45 by 20%' wants the new price, £36." }
  ],
  sheet: {
    title: "Percentage Change (Non-Calculator)",
    intro: "No calculator. Show your working.",
    toolkit: ["Increase: amount + percentage of it", "Decrease: amount − percentage of it", "10% = ÷ 10   5% = half of 10%   1% = ÷ 100"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "Increase 80 by 10%", a: "88" }, { q: "Decrease 50 by 20%", a: "40" }, { q: "Increase 140 by 35%", a: "189", w: ["35% = 49"] },
        { q: "Decrease 260 by 15%", a: "221", w: ["15% = 39"] }, { q: "Increase 72 by 25%", a: "90", w: ["25% = 18"] }, { q: "Decrease 900 by 1%", a: "891" }
      ] },
      { name: "Section B – Complete the table", table: {
        head: ["Original", "Change", "Amount of change", "New amount"],
        rows: [
          { cells: ["£120", "increase 5%", null, null], ans: [null, null, "£6", "£126"] },
          { cells: ["£64", "decrease 25%", null, null], ans: [null, null, "£16", "£48"] },
          { cells: ["350 g", "increase 30%", null, null], ans: [null, null, "105 g", "455 g"] },
          { cells: ["£4.80", "decrease 10%", null, null], ans: [null, null, "48p", "£4.32"] },
          { cells: ["240 ml", "increase 12.5%", null, null], ans: [null, null, "30 ml", "270 ml"] }
        ] } },
      { name: "Section C – Problems", qs: [
        { q: "Use the bar model. A bag of crisps normally weighs 40 g. A special pack has 20% extra free. How much does the special pack weigh?", svg: pctBars(120, { rightTop: "40 g", right: "?" }), a: "48 g", w: ["20% of 40 = 8", "40 + 8"] },
        { q: "A TV costs £360. It is reduced by 15% in a sale. What is the sale price?", a: "£306", w: ["10% = 36, 5% = 18, 15% = 54", "360 − 54"] },
        { q: "Ben earns £8.40 an hour. He gets a 5% pay rise. What is his new hourly pay?", a: "£8.82", w: ["10% = 0.84, 5% = 0.42"] },
        { q: "A shop sells a £50 jacket for 30% off. Another shop sells the same jacket for £38. Which is cheaper?", a: "The first shop (£35)", w: ["30% of 50 = 15", "50 − 15 = 35"] }
      ] },
      { name: "Section D – Two changes", qs: [
        { q: "Increase 200 by 10%, then decrease the answer by 10%.", a: "198", w: ["200 + 20 = 220", "220 − 22 = 198"] },
        { q: "A plant is 80 cm tall. It grows 25% one month and then 10% the next. How tall is it now?", a: "110 cm", w: ["80 + 20 = 100", "100 + 10 = 110"] },
        { q: "Which is bigger: 40 increased by 15%, or 50 decreased by 10%?", a: "40 increased by 15% (46 compared with 45)", w: ["40 + 6 = 46", "50 − 5 = 45"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Decrease £45 by 20%.", lines: ["10% = 4.50", "20% = 9", "Answer: £9"], a: "£36", w: ["£9 is the reduction, not the new price. 45 − 9 = 36"] },
        { q: "Increase 60 by 5%.", lines: ["60 + 5 = 65"], a: "63", w: ["They added 5, not 5% of 60. 5% of 60 = 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that increasing 80 by 25% gives the same answer as decreasing 125 by 20%.", a: "~100 = 100~", w: ["80 + 20 = 100", "125 − 25 = 100"] },
      { q: "A price is increased by 10% and then the new price is decreased by 10%. Is it back to the original price? Use £100 to explain.", a: "No, it is £99", w: ["100 → 110 → 110 − 11 = 99"] },
      { q: "Increase 64 by 37.5%.", a: "88", w: ["37.5% = {3/8}", "{3/8} of 64 = 24", "64 + 24"] }
    ] }
  }
};

NOTES.U671 = {
  notes: [
    { h: "Use a multiplier" },
    { p: "With a calculator, do it in one step. Work out what percentage you will **end up with**, then turn that into a decimal." },
    { svg: pctBars(88, { rightTop: "£84", right: "?", label: "£84 is 100%. After a 12% decrease, 88% is left." }), cap: "A 12% decrease leaves 88%, so multiply by 0.88." },
    { key: ["Increase by x%: multiply by (100 + x) ÷ 100", "Decrease by x%: multiply by (100 − x) ÷ 100"] },
    { table: { head: ["Change", "End up with", "Multiplier"], rows: [["increase 12%", "112%", "1.12"], ["decrease 12%", "88%", "0.88"], ["increase 3.5%", "103.5%", "1.035"], ["decrease 7%", "93%", "0.93"], ["increase 120%", "220%", "2.2"]] } },
    { ex: { q: "Decrease £84 by 12%.", w: ["100% − 12% = 88% → 0.88", "84 × 0.88 = **£73.92**"] } },
    { ex: { q: "A house worth £215 000 rises in value by 4.5%. What is it worth now?", w: ["104.5% → 1.045", "215000 × 1.045 = **£224 675**"] } },
    { tip: "A 5% decrease is × 0.95, not × 0.05 (that only finds the 5%). A 7% increase is × 1.07, not × 1.7." }
  ],
  sheet: {
    title: "Percentage Change (Calculator)",
    intro: "Calculator allowed. Use a multiplier. Round money to the nearest penny.",
    toolkit: ["Increase x%: × (100 + x) ÷ 100", "Decrease x%: × (100 − x) ÷ 100", "e.g. +15% → × 1.15     −15% → × 0.85"],
    sections: [
      { name: "Section A – Fluency", note: "Write down the multiplier for each change.", cols: true, qs: [
        { q: "increase by 30%", a: "1.3" }, { q: "decrease by 30%", a: "0.7" }, { q: "increase by 6%", a: "1.06" },
        { q: "decrease by 2.5%", a: "0.975" }, { q: "increase by 17.5%", a: "1.175" }, { q: "decrease by 45%", a: "0.55" }
      ] },
      { name: "Section B – Complete the table", table: {
        head: ["Original", "Change", "Multiplier", "New amount"],
        rows: [
          { cells: ["£236", "decrease 17%", null, null], ans: [null, null, "0.83", "£195.88"] },
          { cells: ["64.5 kg", "increase 3.5%", null, null], ans: [null, null, "1.035", "66.7575 kg"] },
          { cells: ["1250", "decrease 8%", null, null], ans: [null, null, "0.92", "1150"] },
          { cells: ["£350", "increase 17.5%", null, null], ans: [null, null, "1.175", "£411.25"] },
          { cells: ["720 m", "decrease 4.5%", null, null], ans: [null, null, "0.955", "687.6 m"] }
        ] } },
      { name: "Section C – Problems", qs: [
        { q: "A ticket costs £18.99 before VAT. VAT of 20% is added. What is the price with VAT?", a: "£22.79", w: ["18.99 × 1.2 = 22.788"] },
        { q: "A car is bought for £48 000. It loses 15% of its value in the first year. What is it worth after one year?", a: "£40 800", w: ["48000 × 0.85"] },
        { q: "A coffee costs £2.40. The price goes up by 15%. What is the new price?", a: "£2.76", w: ["2.40 × 1.15"] },
        { q: "A town had 8500 people. The population grew by 2.4%. How many people live there now?", a: "8704", w: ["8500 × 1.024"] }
      ] },
      { name: "Section D – Two changes", qs: [
        { q: "A £120 coat is reduced by 20%. A week later the sale price is reduced by another 10%. Find the final price.", a: "£86.40", w: ["120 × 0.8 = 96", "96 × 0.9 = 86.40"] },
        { q: "Is a 20% decrease followed by a 10% decrease the same as a 30% decrease? Use £120 to explain.", a: "No: £86.40 compared with £84", w: ["120 × 0.7 = 84", "Two reductions: 120 × 0.8 × 0.9 = 86.40"] },
        { q: "A price rises by 25% and then falls by 20%. What is the overall change?", a: "No change", w: ["1.25 × 0.8 = 1"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Decrease £60 by 5%.", lines: ["60 × 0.05 = £3"], a: "£57", w: ["× 0.05 finds the 5%. A 5% decrease leaves 95%: 60 × 0.95"] },
        { q: "Increase 250 by 7%.", lines: ["250 × 1.7 = 425"], a: "267.5", w: ["107% is 1.07, not 1.7. 250 × 1.07"] }
      ] }
    ],
    ext: { qs: [
      { q: "A phone loses 18% of its value each year. It was bought for £650. What is it worth after 2 years?", a: "£437.06", w: ["650 × 0.82 × 0.82 = 437.06"] },
      { q: "Show that increasing by 10% twice is the same as increasing by 21%.", a: "~1.1 × 1.1 = 1.21~", w: ["A 21% increase is × 1.21"] },
      { q: "A price is multiplied by 0.935. What percentage change is this?", a: "A decrease of 6.5%", w: ["0.935 = 93.5%", "100 − 93.5 = 6.5"] }
    ] }
  }
};

NOTES.U286 = {
  notes: [
    { h: "Finding the original amount" },
    { p: "Sometimes you know the amount **after** a percentage change and need the amount **before**. This is a reverse percentage." },
    { svg: pctBars(80, { rightTop: "?", right: "£56", label: "The original price is 100%. After 20% off, £56 is 80%." }), cap: "After 20% off, the sale price is 80% of the original." },
    { steps: ["Work out what percentage the new amount is (e.g. 80% or 115%).", "Divide to find 1%, then multiply by 100. Or divide by the multiplier."] },
    { key: ["Original = new amount ÷ multiplier"] },
    { ex: { q: "After 20% off, a coat costs £56. What was the original price?", w: ["£56 is 80% of the original", "1% = 56 ÷ 80 = 0.7", "100% = 0.7 × 100 = **£70**", "or: 56 ÷ 0.8 = £70"] } },
    { ex: { q: "After a 15% pay rise, Jo earns £276 a week. What did she earn before?", w: ["£276 is 115%", "276 ÷ 1.15 = **£240**"] } },
    { ex: { q: "A price including 20% VAT is £54. Find the price before VAT.", w: ["54 ÷ 1.2 = **£45**"] } },
    { tip: "Never take the percentage off the new amount. 15% of £276 is not the same as 15% of the original. Check: £240 × 1.15 = £276 ✓" }
  ],
  sheet: {
    title: "Reverse Percentages",
    intro: "Calculator allowed. Show your working.",
    toolkit: ["Original = new amount ÷ multiplier", "After 20% off → new is 80% → ÷ 0.8", "After a 15% rise → new is 115% → ÷ 1.15"],
    sections: [
      { name: "Section A – Fluency", note: "Find the original amount.", cols: true, qs: [
        { q: "After a 10% increase: 66", a: "60", w: ["66 ÷ 1.1"] },
        { q: "After a 20% decrease: 56", a: "70", w: ["56 ÷ 0.8"] },
        { q: "After a 50% increase: 90", a: "60", w: ["90 ÷ 1.5"] },
        { q: "After a 25% decrease: 36", a: "48", w: ["36 ÷ 0.75"] },
        { q: "After a 12% increase: 85.12", a: "76", w: ["85.12 ÷ 1.12"] },
        { q: "After a 28% decrease: 46.8", a: "65", w: ["46.8 ÷ 0.72"] }
      ] },
      { name: "Section B – Complete the table", table: {
        head: ["Change", "New amount is…", "Multiplier", "New amount", "Original"],
        rows: [
          { cells: ["30% off", null, null, "£42", null], ans: [null, "70%", "0.7", null, "£60"] },
          { cells: ["5% increase", null, null, "£399", null], ans: [null, "105%", "1.05", null, "£380"] },
          { cells: ["40% off", null, null, "£27", null], ans: [null, "60%", "0.6", null, "£45"] },
          { cells: ["20% VAT added", null, null, "£54", null], ans: [null, "120%", "1.2", null, "£45"] }
        ] } },
      { name: "Section C – Problems", qs: [
        { q: "A bike costs £276 after a 15% price rise. What did it cost before?", a: "£240", w: ["276 ÷ 1.15"] },
        { q: "A school has 1150 students this year. That is 15% more than 5 years ago. How many students were there 5 years ago?", a: "1000", w: ["1150 ÷ 1.15"] },
        { q: "A jumper costs £34.65 in a sale with 10% off. What was the normal price?", a: "£38.50", w: ["34.65 ÷ 0.9"] },
        { q: "A bottle of shampoo contains 300 ml, which is 25% more than the normal bottle. How much does a normal bottle hold?", svg: pctBars(125, { rightTop: "?", right: "300 ml" }), a: "240 ml", w: ["300 ÷ 1.25"] }
      ] },
      { name: "Section D – Harder problems", qs: [
        { q: "After a 12% decrease, a car is worth £13 200. How much value did it lose?", a: "£1800", w: ["Original = 13200 ÷ 0.88 = 15000", "15000 − 13200"] },
        { q: "A price including VAT at 20% is £149.99. How much of this is VAT?", a: "£25.00", w: ["Before VAT: 149.99 ÷ 1.2 = 124.99…", "VAT = 149.99 − 124.99… = 25.00 (to the nearest penny)"] },
        { q: "After two years, each with a 10% increase, a membership costs £60.50. What did it cost two years ago?", a: "£50", w: ["60.50 ÷ 1.1 ÷ 1.1"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "After a 20% reduction, a coat costs £56. Find the original price.", lines: ["20% of 56 = 11.20", "56 + 11.20 = £67.20"], a: "£70", w: ["The 20% is of the original price, not the sale price. 56 ÷ 0.8 = 70"] },
        { q: "After a 15% rise, a wage is £276. Find the wage before the rise.", lines: ["276 × 0.85 = £234.60"], a: "£240", w: ["Undoing × 1.15 means ÷ 1.15, not × 0.85"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that the original price of an item that costs £63 after 30% off is £90.", a: "~63 ÷ 0.7 = 90~", w: ["Check: 90 × 0.7 = 63"] },
      { q: "A number is increased by 20% and then decreased by 20%. The answer is 96. What was the number?", a: "100", w: ["× 1.2 × 0.8 = × 0.96", "96 ÷ 0.96"] },
      { q: "In a sale everything is 35% off. Amir pays £91 for a jacket and £29.25 for a shirt. How much did he save in total?", a: "£64.75", w: ["Total paid = 91 + 29.25 = £120.25, which is 65%", "Original = 120.25 ÷ 0.65 = 185", "Saved = 185 − 120.25"] }
    ] }
  }
};

NOTES.U278 = {
  notes: [
    { h: "How much has it changed by?" },
    { p: "To find the percentage change, compare the **change** with the **original** amount." },
    { key: ["Percentage change = {change/original} × 100"] },
    { svg: pctBars(124, { rightTop: "£50", right: "£62", c: "+£12", label: "Price rises from £50 to £62, a change of £12." }), cap: "The change is £12 out of the original £50." },
    { ex: { q: "A price rises from £50 to £62. Find the percentage increase.", w: ["Change = 62 − 50 = 12", "{12/50} × 100 = **24% increase**"] } },
    { ex: { q: "A car's value falls from £8500 to £6800. Find the percentage decrease.", w: ["Change = 8500 − 6800 = 1700", "{1700/8500} × 100 = **20% decrease**"] } },
    { h: "Profit and loss" },
    { p: "The same method finds percentage profit: profit ÷ cost price × 100." },
    { ex: { q: "A shop buys a toy for £2.40 and sells it for £2.85. Find the percentage profit.", w: ["Profit = 0.45", "{0.45/2.40} × 100 = **18.75%**"] } },
    { tip: "Always divide by the **original** amount, not the new one. From £62 back to £50 is a 19.4% decrease, not 24%." }
  ],
  sheet: {
    title: "Percentage Change",
    intro: "Calculator allowed. Give answers to 1 decimal place where needed.",
    toolkit: ["Percentage change = change ÷ original × 100", "Percentage profit = profit ÷ cost price × 100"],
    sections: [
      { name: "Section A – Fluency", note: "Find the percentage change. Say if it is an increase or decrease.", cols: true, qs: [
        { q: "50 → 62", a: "24% increase" }, { q: "40 → 34", a: "15% decrease" }, { q: "76 → 95", a: "25% increase" },
        { q: "850 → 680", a: "20% decrease" }, { q: "0.96 → 1.2", a: "25% increase" }, { q: "250 → 237.5", a: "5% decrease" }
      ] },
      { name: "Section B – Complete the table", table: {
        head: ["Original", "New", "Change", "Percentage change"],
        rows: [
          { cells: ["£80", "£92", null, null], ans: [null, null, "£12", "15% increase"] },
          { cells: ["£2.40", "£2.85", null, null], ans: [null, null, "£0.45", "18.75% increase"] },
          { cells: ["640 g", "560 g", null, null], ans: [null, null, "80 g", "12.5% decrease"] },
          { cells: ["£1500", "£1830", null, null], ans: [null, null, "£330", "22% increase"] }
        ] } },
      { name: "Section C – Problems", qs: [
        { q: "Mia's test score went from 45 to 54. Find the percentage increase.", a: "20%", w: ["9 ÷ 45 × 100"] },
        { q: "A shop buys trainers for £45 and sells them for £72. Find the percentage profit.", a: "60%", w: ["27 ÷ 45 × 100"] },
        { q: "A town's population fell from 24 500 to 22 785. Find the percentage decrease.", a: "7%", w: ["1715 ÷ 24500 × 100"] },
        { q: "Ali grew from 1.52 m to 1.61 m. Find the percentage increase, to 1 decimal place.", a: "5.9%", w: ["0.09 ÷ 1.52 × 100 = 5.92…"] }
      ] },
      { name: "Section D – Compare", qs: [
        { q: "Shop A cuts a £60 price to £48. Shop B cuts an £85 price to £70. Which shop gave the bigger percentage reduction?", a: "Shop A (20% compared with 17.6%)", w: ["A: 12 ÷ 60 = 20%", "B: 15 ÷ 85 = 17.6%"] },
        { q: "A price rises from £50 to £62 and then falls back to £50. Why is the percentage decrease not 24%?", a: "The decrease is 19.4%", w: ["The original for the fall is £62: 12 ÷ 62 × 100 = 19.35…"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the percentage increase from 40 to 50.", lines: ["10 ÷ 50 × 100 = 20%"], a: "25%", w: ["Divide by the original, 40: 10 ÷ 40 × 100"] },
        { q: "Find the percentage decrease from 80 to 68.", lines: ["68 ÷ 80 × 100 = 85%"], a: "15% decrease", w: ["85% is what is left. The change is 12: 12 ÷ 80 × 100"] }
      ] }
    ],
    ext: { qs: [
      { q: "A square has side 10 cm. Each side is increased by 10%. Find the percentage increase in the area.", a: "21%", w: ["Area 100 → 11 × 11 = 121"] },
      { q: "Show that going from 80 to 100 is a 25% increase but going from 100 to 80 is a 20% decrease.", a: "~20 ÷ 80 = 25%, 20 ÷ 100 = 20%~" },
      { q: "A price rises by 20%, then the new price falls by 20%. Find the overall percentage change.", a: "4% decrease", w: ["1.2 × 0.8 = 0.96"] }
    ] }
  }
};

NOTES.U533 = {
  notes: [
    { h: "Simple interest" },
    { p: "When you save money in a bank you may earn **interest**. With **simple interest** you earn the same amount every year, because it is always worked out on the money you first put in." },
    { key: ["Interest each year = rate % of the amount you put in", "Total interest = interest each year × number of years"] },
    { table: { head: ["Year", "Interest earned", "Total in the account"], rows: [["start", "", "£400"], ["1", "£12", "£412"], ["2", "£12", "£424"], ["3", "£12", "£436"], ["4", "£12", "£448"], ["5", "£12", "£460"]] } },
    { ex: { q: "£400 is saved at 3% simple interest for 5 years. Find the total in the account.", w: ["3% of 400 = £12 per year", "12 × 5 = £60 interest", "400 + 60 = **£460**"] } },
    { ex: { q: "£2500 is invested at 4.5% simple interest. How much interest is earned in 3 years?", w: ["0.045 × 2500 = 112.50 per year", "112.50 × 3 = **£337.50**"] } },
    { ex: { q: "£600 earns £96 simple interest in 4 years. What is the interest rate?", w: ["Interest per year = 96 ÷ 4 = 24", "{24/600} × 100 = **4%**"] } },
    { tip: "Check if the question wants the interest or the total amount. Simple interest does not grow: it is the same every year." }
  ],
  sheet: {
    title: "Simple Interest",
    intro: "Calculator allowed. Show your working.",
    toolkit: ["Interest per year = rate% × amount invested", "Total interest = interest per year × years", "Total amount = amount invested + total interest"],
    sections: [
      { name: "Section A – Fluency", note: "Find the interest for ONE year.", cols: true, qs: [
        { q: "£200 at 5%", a: "£10" }, { q: "£800 at 2%", a: "£16" }, { q: "£1500 at 3%", a: "£45" },
        { q: "£350 at 4%", a: "£14" }, { q: "£2400 at 1.5%", a: "£36" }, { q: "£640 at 2.5%", a: "£16" }
      ] },
      { name: "Section B – Complete the table", table: {
        head: ["Invested", "Rate", "Years", "Total interest", "Total amount"],
        rows: [
          { cells: ["£400", "3%", "5", null, null], ans: [null, null, null, "£60", "£460"] },
          { cells: ["£2500", "4.5%", "3", null, null], ans: [null, null, null, "£337.50", "£2837.50"] },
          { cells: ["£800", "2.1%", "4", null, null], ans: [null, null, null, "£67.20", "£867.20"] },
          { cells: ["£1200", "3.5%", "2.5", null, null], ans: [null, null, null, "£105", "£1305"] }
        ] } },
      { name: "Section C – Problems", qs: [
        { q: "Kim saves £750 at 2% simple interest for 6 years. How much will she have at the end?", a: "£840", w: ["15 per year × 6 = 90"] },
        { q: "Bank A pays 3% simple interest. Bank B pays 2.5%. Leo invests £2000 for 4 years. How much more interest does Bank A pay?", a: "£40", w: ["A: 60 × 4 = 240", "B: 50 × 4 = 200"] },
        { q: "A loan of £900 is charged 6% simple interest per year. How much is owed after 3 years?", a: "£1062", w: ["54 × 3 = 162"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "£5000 earns £150 simple interest in 3 years. Find the rate.", a: "1%", w: ["50 per year", "50 ÷ 5000 × 100"] },
        { q: "£600 is invested at 4% simple interest and earns £96. How many years was it invested for?", a: "4 years", w: ["24 per year", "96 ÷ 24"] },
        { q: "An amount invested at 5% simple interest earns £30 a year. How much was invested?", a: "£600", w: ["30 ÷ 0.05"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "£300 at 4% simple interest for 3 years. Find the total amount.", lines: ["4% of 300 = 12", "Total = £312"], a: "£336", w: ["They only did one year. 12 × 3 = 36, 300 + 36"] },
        { q: "£500 at 2% simple interest for 2 years. Find the interest.", lines: ["Year 1: 2% of 500 = 10", "Year 2: 2% of 510 = 10.20", "Interest = £20.20"], a: "£20", w: ["That is compound interest. Simple interest is on the original £500 every year: 10 + 10"] }
      ] }
    ],
    ext: { qs: [
      { q: "How many years will it take for £400 to double at 5% simple interest?", a: "20 years", w: ["Need £400 interest at £20 a year"] },
      { q: "Show that £1000 at 3% for 4 years earns the same simple interest as £1200 at 2.5% for 4 years.", a: "~£120 = £120~", w: ["30 × 4 = 120", "30 × 4 = 120"] },
      { q: "After 3 years at 4% simple interest, an account has £1568. How much was put in?", a: "£1400", w: ["Total is 112% of the amount put in", "1568 ÷ 1.12"] }
    ] }
  }
};
})();
