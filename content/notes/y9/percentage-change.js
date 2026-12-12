// Year 9 Autumn: Percentage change. Notes and worksheets by Sparx code. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, path, PEN, rectDim, cards, tbl } = window.D;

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


// Built to match the Sparx learning points for each code, in order.

// A small two-row data table drawn as a diagram.
function dataTable(rows, label) {
  const cw = [110, 90, 90, 90], rh = 34; let s = "", y = 1;
  rows.forEach((r, i) => { let x = 1; r.forEach((c, j) => { s += `<rect x="${x}" y="${y}" width="${cw[j]}" height="${rh}" fill="${j === 0 ? "rgba(29,78,216,0.10)" : "#fff"}" stroke="#000" stroke-width="1.2"/>` + t(x + cw[j] / 2, y + rh / 2, c, { size: 14, b: j === 0 }); x += cw[j]; }); y += rh; });
  return svg(cw.reduce((a, b) => a + b) + 2, y + 1, s, label, 382);
}
const town = dataTable([["Year", "2010", "2015", "2020"], ["Population", "18 400", "17 296", "19 320"]], "Population of a town: 18 400 in 2010, 17 296 in 2015 and 19 320 in 2020.");
NOTES.U773 = {
  notes: [
    { h: "Increase or decrease without a calculator" },
    { p: "Find the percentage of the amount, then add it on (increase) or take it away (decrease)." },
    { svg: pctBars(115, { rightTop: "60", right: "69", label: "60 is 100%. After a 15% increase it is 115%, which is 69." }), cap: "Increasing 60 by 15%: 15% of 60 is 9, so the new amount is 69." },
    { key: ["10%: ÷ 10   5%: half of 10%   1%: ÷ 100   20%: 10% × 2"] },
    { ex: { q: "Increase 530 by 10%.", w: ["10% of 530 = 53", "530 + 53 = **583**"] } },
    { ex: { q: "Decrease 5000 by 1%.", w: ["1% of 5000 = 50", "5000 − 50 = **4950**"] } },
    { ex: { q: "Increase 260 by 5%.", w: ["10% = 26, so 5% = 13", "260 + 13 = **273**"] } },
    { ex: { q: "Decrease 85 by 20%.", w: ["10% = 8.5, so 20% = 17", "85 − 17 = **68**"] } },
    { ex: { q: "A necklace costs £380. In a sale the price is reduced by 15%. What is the sale price?", w: ["10% = £38, 5% = £19, so 15% = £57", "380 − 57 = **£323**"] } },
    { ex: { q: "A car bought for £3200 rises in value by 24%. What is its new value?", w: ["10% = 320, 20% = 640, 1% = 32, 4% = 128", "24% = 768", "3200 + 768 = **£3968**"] } },
    { ex: { q: "Decrease 40 by 37%.", w: ["10% = 4, 30% = 12, 5% = 2, 1% = 0.4, 2% = 0.8", "37% = 14.8", "40 − 14.8 = **25.2**"] } },
    { ex: { q: "Increase 70 by 150%.", w: ["100% = 70, 50% = 35, so 150% = 105", "70 + 105 = **175**"] } },
    { tip: "Do not stop after finding the percentage: you must add it on or take it away." }
  ],
  sheet: {
    title: "Percentage Change (Non-calculator)",
    intro: "Find the percentage, then add it on or take it away.",
    toolkit: ["Increase: amount + percentage", "Decrease: amount − percentage", "10%: ÷ 10   5%: half of 10%   1%: ÷ 100"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "Increase 720 by 10%", a: "792" },
        { q: "Increase 350 by 10%", a: "385" },
        { q: "Decrease 3000 by 1%", a: "2970" },
        { q: "Decrease 8600 by 1%", a: "8514" },
        { q: "Increase 480 by 5%", a: "504" },
        { q: "Increase 140 by 5%", a: "147" },
        { q: "Decrease 65 by 20%", a: "52" },
        { q: "Decrease 135 by 20%", a: "108" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Amount", "Change", "Amount of change", "New amount"], rows: [
        { cells: ["250", "increase by 30%", null, null], ans: [null, null, "75", "325"] },
        { cells: ["640", "decrease by 25%", null, null], ans: [null, null, "160", "480"] },
        { cells: ["90", "decrease by 15%", null, null], ans: [null, null, "13.5", "76.5"] },
        { cells: ["1800", "increase by 6%", null, null], ans: [null, null, "108", "1908"] },
        { cells: ["44", "decrease by 35%", null, null], ans: [null, null, "15.4", "28.6"] }
      ] } },
      { name: "Section C – Money", qs: [
        { q: "A jacket costs £180. In a sale the price is reduced by 15%. What is the sale price?", a: "£153", w: ["15% = 18 + 9 = £27"] },
        { q: "A bike costs £420. Its price is reduced by 35%. What is the new price?", a: "£273", w: ["35% = 126 + 21 = £147"] },
        { q: "A painting bought for £2400 rises in value by 45%. What is its new value?", a: "£3480", w: ["45% = 960 + 120 = £1080"] },
        { q: "Monthly rent of £850 goes up by 4%. What is the new rent?", a: "£884", w: ["1% = 8.5, 4% = £34"] }
      ] },
      { name: "Section D – Harder changes", cols: true, qs: [
        { q: "Decrease 70 by 23%", a: "53.9", w: ["23% = 14 + 2.1 = 16.1"] },
        { q: "Decrease 30 by 41%", a: "17.7", w: ["41% = 12 + 0.3 = 12.3"] },
        { q: "Increase 60 by 150%", a: "150", w: ["150% = 90"] },
        { q: "Increase 45 by 120%", a: "99", w: ["120% = 54"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Decrease 80 by 5%.", lines: ["5% of 80 = 16, so 80 − 16 = 64"], a: "76", w: ["16 is 20%. 5% is half of 10%: 4"] },
        { q: "Increase 50 by 120%.", lines: ["120% of 50 = 60"], a: "110", w: ["60 is the increase: add it on", "50 + 60"] }
      ] }
    ],
    ext: { qs: [
      { q: "A £200 price goes up by 10%, then the new price goes down by 10%. Show that it ends below £200.", a: "£198", w: ["£220, then 10% of 220 = 22", "220 − 22 = 198"] },
      { q: "A rectangle is 60 cm by 40 cm. Its length is increased by 15% and its width is decreased by 15%. Does the area go up or down? By how much?", svg: rectDim({ w: 180, h: 120, top: "60 cm", side: "40 cm" }, "A rectangle 60 cm by 40 cm."), a: "Down by 54 cm²", w: ["New length: 60 + 9 = 69 cm", "New width: 40 − 6 = 34 cm", "Old area 2400 cm², new area 69 × 34 = 2346 cm²", "2400 − 2346"] },
      { q: "Three shops sell the same coat. Which shop is cheapest? Show your working.", svg: cards([{ title: "Shop A", lines: ["£84", "25% off"] }, { title: "Shop B", lines: ["£92", "30% off"] }, { title: "Shop C", lines: ["£72", "10% off"] }], {}, "Shop A: £84 with 25% off. Shop B: £92 with 30% off. Shop C: £72 with 10% off."), a: "Shop A (£63)", w: ["A: 84 − 21 = £63", "B: 92 − 27.60 = £64.40", "C: 72 − 7.20 = £64.80"] }
    ] }
  }
};

NOTES.U671 = {
  notes: [
    { h: "Using a multiplier" },
    { svg: pctBars(88, { rightTop: "£84", right: "?", label: "£84 is 100%. After a 12% decrease, 88% is left." }), cap: "A 12% decrease leaves 88%, so multiply by 0.88." },
    { key: ["Increase by r%: × (100 + r)%   e.g. +23% → × 1.23", "Decrease by r%: × (100 − r)%   e.g. −6% → × 0.94"] },
    { ex: { q: "Increase 27 by 46%.", w: ["Multiplier 1.46", "27 × 1.46 = **39.42**"] } },
    { ex: { q: "What number is 6% smaller than 74?", w: ["Multiplier 0.94", "74 × 0.94 = **69.56**"] } },
    { ex: { q: "A coat costs £58. Its price is reduced by 17%. What is the sale price?", w: ["58 × 0.83 = 48.14", "**£48.14**"] } },
    { ex: { q: "Increase 52 by 2.6%. Decrease 85 by 31.4%.", w: ["52 × 1.026 = **53.352**", "85 × 0.686 = **58.31**"] } },
    { ex: { q: "A young hippo weighs 312 kg. Its weight increases by 18.5%. How much does it weigh now?", w: ["312 × 1.185 = **369.72 kg**"] } },
    { ex: { q: "A club has 6400 members. Membership falls by 0.5%. How many members are there now?", w: ["6400 × 0.995 = **6368**"] } },
    { ex: { q: "Increase 480 by 135%.", w: ["100% + 135% = 235%", "480 × 2.35 = **1128**"] } },
    { tip: "A 4% decrease is × 0.96, not × 0.4 or × 0.04. A 135% increase is × 2.35, not × 1.35." }
  ],
  sheet: {
    title: "Percentage Change (Calculator)",
    intro: "Write the multiplier, then multiply.",
    toolkit: ["Increase by r%: × (100 + r) ÷ 100", "Decrease by r%: × (100 − r) ÷ 100"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "Increase 28 by 35%", a: "37.8" },
        { q: "Increase 64 by 17%", a: "74.88" },
        { q: "Decrease 92 by 4%", a: "88.32", w: ["× 0.96"] },
        { q: "Decrease 57 by 8%", a: "52.44", w: ["× 0.92"] },
        { q: "What number is 3% smaller than 240?", a: "232.8", w: ["× 0.97"] },
        { q: "What number is 9% bigger than 85?", a: "92.65", w: ["× 1.09"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Amount", "Change", "Multiplier", "New amount"], rows: [
        { cells: ["150", "+12%", null, null], ans: [null, null, "1.12", "168"] },
        { cells: ["84", "−7%", null, null], ans: [null, null, "0.93", "78.12"] },
        { cells: ["36", "+4.5%", null, null], ans: [null, null, "1.045", "37.62"] },
        { cells: ["250", "−12.8%", null, null], ans: [null, null, "0.872", "218"] },
        { cells: ["75", "+160%", null, null], ans: [null, null, "2.6", "195"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "A coat costs £72. In a sale its price is reduced by 15%. What is the sale price?", a: "£61.20" },
        { q: "A TV costs £449. Its price is reduced by 22%. What is the new price?", a: "£350.22" },
        { q: "A baby rhino weighs 54 kg. Its weight increases by 13.5%. How much does it weigh now?", a: "61.29 kg" },
        { q: "A plant is 18.4 cm tall. Its height increases by 37.5%. How tall is it now?", a: "25.3 cm" }
      ] },
      { name: "Section D – Harder changes", qs: [
        { q: "A sports club has 8200 members. The number of members falls by 0.5%. How many members are there now?", a: "8159", w: ["8200 × 0.995"] },
        { q: "A town has 26 400 people. The population falls by 2.75%. What is the new population?", a: "25 674", w: ["26 400 × 0.9725"] },
        { q: "Increase 340 by 145%.", a: "833", w: ["× 2.45"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Decrease 65 by 8%.", lines: ["65 × 0.8 = 52"], a: "59.8", w: ["A decrease of 8% leaves 92%: × 0.92"] },
        { q: "Increase 40 by 125%.", lines: ["40 × 1.25 = 50"], a: "90", w: ["100% + 125% = 225%: × 2.25"] }
      ] }
    ],
    ext: { qs: [
      { q: "Increase 200 by 15%, then decrease the answer by 15%. Explain why you do not get back to 200.", a: "195.5", w: ["200 × 1.15 = 230, 230 × 0.85 = 195.5", "The second 15% is of a bigger amount"] },
      { q: "Each side of this 12.5 cm by 8 cm rectangle is increased by 20%. The dashed rectangle shows the new size. Find the percentage increase in the area.", svg: rectDim({ w: 175, h: 112, top: "12.5 cm", side: "8 cm", ghost: { w: 210, h: 134.4 } }, "A rectangle 12.5 cm by 8 cm, with a larger dashed rectangle around it."), a: "44%", w: ["New sides: 12.5 × 1.2 = 15 cm and 8 × 1.2 = 9.6 cm", "Old area 100 cm², new area 15 × 9.6 = 144 cm²", "Increase of 44 cm² out of 100 cm²"] },
      { q: "Which is bigger: 46 increased by 37%, or 54 increased by 17%?", a: "54 increased by 17%", w: ["46 × 1.37 = 63.02", "54 × 1.17 = 63.18"] }
    ] }
  }
};

NOTES.U286 = {
  notes: [
    { h: "Working back to the original" },
    { svg: pctBars(80, { rightTop: "?", right: "£56", label: "The original price is 100%. After 20% off, £56 is 80%." }), cap: "After 20% off, the sale price is 80% of the original." },
    { key: ["Find 1% first: divide by the percentage you know", "Then multiply by 100"] },
    { ex: { q: "35% of a value is 84. Find the original value.", w: ["1% = 84 ÷ 35 = 2.4", "100% = **240**"] } },
    { ex: { q: "6% of a value is 54. Find the original value.", w: ["1% = 9", "100% = **900**"] } },
    { ex: { q: "130% of a value is 520. Find the original value.", w: ["1% = 4", "100% = **400**"] } },
    { ex: { q: "A number is increased by 45% to give 1015. Find the original number.", w: ["1015 is 145%", "1015 ÷ 1.45 = **700**"] } },
    { ex: { q: "A coat is reduced by 35% in a sale. The sale price is £52. Find the original price.", w: ["£52 is 65%", "52 ÷ 0.65 = **£80**"] } },
    { ex: { q: "A long jumper's new best is 5.67 m, an increase of 8% on her old best. Find her old best.", w: ["5.67 m is 108%", "5.67 ÷ 1.08 = **5.25 m**"] } },
    { ex: { q: "A new recipe has 12.5% less sugar. It now has 8.4 g. How much did it have before?", w: ["8.4 g is 87.5%", "8.4 ÷ 0.875 = **9.6 g**"] } },
    { tip: "Never take the percentage of the new amount. 20% off then +20% does not get you back to the start." }
  ],
  sheet: {
    title: "Finding the Original Amount",
    intro: "Decide what percentage you have been given. Then find 100%.",
    toolkit: ["Original = amount ÷ (percentage ÷ 100)", "After an increase of r%: you have (100 + r)%", "After a decrease of r%: you have (100 − r)%"],
    sections: [
      { name: "Section A – Fluency", note: "Find the original value.", cols: true, qs: [
        { q: "25% of a value is 60", a: "240" },
        { q: "40% of a value is 92", a: "230" },
        { q: "8% of a value is 56", a: "700" },
        { q: "3% of a value is 27", a: "900" },
        { q: "150% of a value is 360", a: "240" },
        { q: "125% of a value is 85", a: "68" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Percentage of the original", "Amount", "1%", "Original (100%)"], rows: [
        { cells: ["20%", "36", null, null], ans: [null, null, "1.8", "180"] },
        { cells: ["45%", "117", null, null], ans: [null, null, "2.6", "260"] },
        { cells: ["7%", "98", null, null], ans: [null, null, "14", "1400"] },
        { cells: ["115%", "253", null, null], ans: [null, null, "2.2", "220"] },
        { cells: ["160%", "72", null, null], ans: [null, null, "0.45", "45"] }
      ] } },
      { name: "Section C – After an increase or decrease", qs: [
        { q: "A number is increased by 35% to give 459. Find the original number.", a: "340", w: ["459 ÷ 1.35"] },
        { q: "After a 20% pay rise, Amir earns £27 000. What did he earn before?", a: "£22 500", w: ["27 000 ÷ 1.2"] },
        { q: "A hoodie is reduced by 30% in a sale. The sale price is £24.50. Find the original price.", a: "£35", w: ["24.50 ÷ 0.7"] },
        { q: "A laptop is reduced by 15%. The sale price is £612. Find the original price.", a: "£720", w: ["612 ÷ 0.85"] }
      ] },
      { name: "Section D – Measures", qs: [
        { q: "A plant grew by 6% and is now 47.7 cm tall. How tall was it before?", a: "45 cm", w: ["47.7 ÷ 1.06"] },
        { q: "A cereal bar now has 12.5% less sugar. It contains 14 g of sugar. How much did it contain before?", a: "16 g", w: ["14 ÷ 0.875"] },
        { q: "A shot-putter's new best throw is 13.52 m, an increase of 4%. What was the old best?", a: "13 m", w: ["13.52 ÷ 1.04"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "After a 20% increase a price is £72. Find the original price.", lines: ["20% of £72 = £14.40, and £72 − £14.40 = £57.60"], a: "£60", w: ["£72 is 120% of the original", "72 ÷ 1.2"] },
        { q: "35% of a value is 70. Find the value.", lines: ["70 × 0.35 = 24.5"], a: "200", w: ["Divide: 70 ÷ 0.35"] }
      ] }
    ],
    ext: { qs: [
      { q: "A price is reduced by 25%, then by a further 10%. It is now £54. What was the original price?", a: "£80", w: ["54 ÷ 0.9 = 60", "60 ÷ 0.75 = 80"] },
      { q: "A rectangle's length was increased by 15% and its width was decreased by 10%. It is now 27.6 cm by 12.6 cm. Find the area of the original rectangle.", svg: rectDim({ w: 221, h: 101, top: "27.6 cm", side: "12.6 cm" }, "A rectangle 27.6 cm by 12.6 cm."), a: "336 cm²", w: ["Length: 27.6 ÷ 1.15 = 24 cm", "Width: 12.6 ÷ 0.9 = 14 cm", "24 × 14"] },
      { q: "The table shows the value of a car and a house now. Which changed by more money? By how much more?", svg: tbl([["Item", "Value now", "Change"], ["Car", "£13 600", "fell by 15%"], ["House", "£262 500", "rose by 5%"]], "Car now £13 600 after falling by 15%. House now £262 500 after rising by 5%.", [96, 116, 116]), a: "The house, by £10 100", w: ["Car before: 13 600 ÷ 0.85 = £16 000, a fall of £2400", "House before: 262 500 ÷ 1.05 = £250 000, a rise of £12 500", "12 500 − 2400"] }
    ] }
  }
};

NOTES.U278 = {
  notes: [
    { h: "Percentage change" },
    { svg: pctBars(124, { rightTop: "£50", right: "£62", c: "+£12", label: "Price rises from £50 to £62, a change of £12." }), cap: "The change is £12 out of the original £50: 24%." },
    { key: ["Percentage change = change ÷ original × 100"] },
    { ex: { q: "Find the percentage increase when 75 is increased to 93.", w: ["Change = 18", "18 ÷ 75 × 100 = **24%**"] } },
    { ex: { q: "Find the percentage decrease when 640 is decreased to 448.", w: ["Change = 192", "192 ÷ 640 × 100 = **30%**"] } },
    { ex: { q: "The table shows the population of a town. Find the percentage decrease from 2010 to 2015.", svg: town, w: ["Change = 1104", "1104 ÷ 18 400 × 100 = **6%**"] } },
    { ex: { q: "Ibrahim bought a model for £36 and sold it for £45.36. Find his percentage profit.", w: ["Profit = £9.36", "9.36 ÷ 36 × 100 = **26%**"] } },
    { ex: { q: "A kitten weighed 104 g at birth and 290 g at two weeks. Find the percentage increase, to the nearest 1%.", w: ["Change = 186 g", "186 ÷ 104 × 100 = 178.8…", "**179%**"] } },
    { tip: "Always divide by the original (the starting) amount, not the new amount." }
  ],
  sheet: {
    title: "Percentage Change",
    intro: "Find the change, then divide by the original.",
    toolkit: ["Percentage change = change ÷ original × 100"],
    sections: [
      { name: "Section A – Fluency", note: "Find the percentage increase or decrease.", cols: true, qs: [
        { q: "50 to 64", a: "28% increase" },
        { q: "80 to 92", a: "15% increase" },
        { q: "120 to 150", a: "25% increase" },
        { q: "200 to 174", a: "13% decrease" },
        { q: "75 to 60", a: "20% decrease" },
        { q: "450 to 288", a: "36% decrease" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Original", "New", "Change", "Percentage change"], rows: [
        { cells: ["40", "46", null, null], ans: [null, null, "+6", "15% increase"] },
        { cells: ["250", "190", null, null], ans: [null, null, "−60", "24% decrease"] },
        { cells: ["64", "80", null, null], ans: [null, null, "+16", "25% increase"] },
        { cells: ["1200", "1074", null, null], ans: [null, null, "−126", "10.5% decrease"] },
        { cells: ["35", "84", null, null], ans: [null, null, "+49", "140% increase"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "The table shows the population of a town. Find the percentage decrease from 2010 to 2015.", svg: town, a: "6%", w: ["1104 ÷ 18 400 × 100"] },
        { q: "Use the same table. Find the percentage increase from 2015 to 2020, to 1 decimal place.", a: "11.7%", w: ["2024 ÷ 17 296 × 100 = 11.70…"] },
        { q: "Leah bought a bike for £85 and sold it for £110.50. Find her percentage profit.", a: "30%", w: ["25.50 ÷ 85 × 100"] },
        { q: "A shop buys mugs for £3.20 and sells them for £5.12. Find the percentage profit.", a: "60%", w: ["1.92 ÷ 3.20 × 100"] }
      ] },
      { name: "Section D – Increases over 100%", qs: [
        { q: "A puppy weighed 240 g at birth and 610 g at two weeks. Find the percentage increase, to the nearest 1%.", a: "154%", w: ["370 ÷ 240 × 100 = 154.1…"] },
        { q: "A sapling grows from 18 cm to 65 cm. Find the percentage increase, to the nearest 1%.", a: "261%", w: ["47 ÷ 18 × 100 = 261.1…"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A price rises from £60 to £75. Find the percentage increase.", lines: ["15 ÷ 75 × 100 = 20%"], a: "25%", w: ["Divide by the original, £60"] },
        { q: "A price falls from £80 to £68. Find the percentage decrease.", lines: ["80 − 68 = 12, so it is a 12% decrease."], a: "15%", w: ["12 ÷ 80 × 100"] }
      ] }
    ],
    ext: { qs: [
      { q: "A price rises by 25%. By what percentage must it now fall to get back to the original price?", a: "20%", w: ["Try £100 → £125. A fall of £25 out of £125 is 20%"] },
      { q: "Use the population table. Find the percentage change from 2015 to 2020, to 1 decimal place. Then find the percentage change from 2010 to 2020. Explain why it is not −6% plus your first answer.", svg: town, a: "+11.7%, then +5%", w: ["2015 to 2020: 2024 ÷ 17 296 × 100 = 11.7%", "2010 to 2020: 920 ÷ 18 400 × 100 = 5%", "Each change is a percentage of a different starting amount"] },
      { q: "Each side of a square grows from 20 cm to 23 cm, as the dashed square shows. Find the percentage increase in the length of a side, and in the area.", svg: rectDim({ w: 140, h: 140, top: "20 cm", side: "20 cm", ghost: { w: 161, h: 161 }, ghostSide: "23 cm", extraW: 40 }, "A square of side 20 cm inside a dashed square of side 23 cm."), a: "Side 15%, area 32.25%", w: ["Side: 3 ÷ 20 × 100 = 15%", "Area: 400 cm² to 529 cm²", "129 ÷ 400 × 100 = 32.25%"] }
    ] }
  }
};

NOTES.U533 = {
  notes: [
    { h: "Simple interest" },
    { p: "With **simple interest** the same amount of interest is added every year. It is always worked out on the starting amount." },
    { key: ["Interest each year = rate × starting amount", "Total interest = interest each year × number of years", "Total = starting amount + total interest"] },
    { ex: { q: "£350 is invested at 3% simple interest per year. How much interest is paid after 4 years?", w: ["3% of 350 = £10.50 a year", "10.50 × 4 = **£42**"] } },
    { ex: { q: "£1800 is saved at 4% per year simple interest. How much is in the account after 12 years?", w: ["4% of 1800 = £72 a year", "72 × 12 = £864", "1800 + 864 = **£2664**"] } },
    { ex: { q: "A loan of £5200 gathers simple interest at 2.5% per year. How much is paid back after 6 years?", w: ["2.5% of 5200 = £130 a year", "130 × 6 = £780", "5200 + 780 = **£5980**"] } },
    { ex: { q: "Yasmin borrowed £750 at 6% simple interest per year. She now owes £1110. How many years have passed?", w: ["Interest = 1110 − 750 = £360", "6% of 750 = £45 a year", "360 ÷ 45 = **8 years**"] } },
    { ex: { q: "£9000 is saved at simple interest. After 6 years there is £10 674. Find the interest rate.", w: ["Interest = £1674, so £279 a year", "279 ÷ 9000 × 100 = **3.1%**"] } },
    { tip: "Simple interest is not added to the amount before the next year. Every year earns the same." }
  ],
  sheet: {
    title: "Simple Interest",
    intro: "Find one year's interest first.",
    toolkit: ["One year's interest = rate × starting amount", "Total = starting amount + one year's interest × years"],
    sections: [
      { name: "Section A – Fluency", note: "How much interest is paid?", cols: true, qs: [
        { q: "£400 at 3% for 5 years", a: "£60" },
        { q: "£650 at 2% for 4 years", a: "£52" },
        { q: "£1200 at 5% for 3 years", a: "£180" },
        { q: "£80 at 4% for 6 years", a: "£19.20" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Start", "Rate per year", "Years", "Interest", "Total"], rows: [
        { cells: ["£500", "4%", "3", null, null], ans: [null, null, null, "£60", "£560"] },
        { cells: ["£2400", "1.5%", "8", null, null], ans: [null, null, null, "£288", "£2688"] },
        { cells: ["£950", "6%", "10", null, null], ans: [null, null, null, "£570", "£1520"] },
        { cells: ["£3600", "2.25%", "4", null, null], ans: [null, null, null, "£324", "£3924"] }
      ] } },
      { name: "Section C – Totals", qs: [
        { q: "Azra puts £2300 into a savings account paying 3% simple interest per year. How much is in the account after 15 years?", a: "£3335", w: ["£69 a year × 15 = £1035"] },
        { q: "Dan takes out a loan of £7400 at 3.5% simple interest per year. He pays it back after 6 years. How much does he pay back?", a: "£8954", w: ["£259 a year × 6 = £1554"] },
        { q: "£12 500 is saved at 1.8% simple interest per year for 5 years. Find the total.", a: "£13 625", w: ["£225 a year × 5 = £1125"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "Alec borrowed £850 at 8% simple interest per year. He now owes £1462. How many years have passed?", a: "9 years", w: ["Interest £612", "£68 a year: 612 ÷ 68"] },
        { q: "Sara saved £1250 at 4% simple interest per year. She now has £1650. How many years has it been?", a: "8 years", w: ["£400 ÷ £50 a year"] },
        { q: "£16 000 is deposited. After 9 years the account holds £19 600. Find the annual interest rate.", a: "2.5%", w: ["£3600 ÷ 9 = £400 a year", "400 ÷ 16 000 × 100"] },
        { q: "£8500 is deposited. After 6 years the account holds £9724. Find the annual interest rate.", a: "2.4%", w: ["£1224 ÷ 6 = £204 a year", "204 ÷ 8500 × 100"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "£300 at 5% simple interest per year for 4 years. Find the total.", lines: ["5% of 300 = 15, so the total is 300 + 15 = £315"], a: "£360", w: ["£15 is one year. 4 years: £60"] },
        { q: "£2000 at 3% simple interest per year for 6 years. Find the interest.", lines: ["2000 × 3 × 6 = £36 000"], a: "£360", w: ["3% = 0.03: 2000 × 0.03 × 6"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that £5000 at 2.4% for 5 years earns the same simple interest as £4000 at 3% for 5 years.", a: "Both earn £600", w: ["£120 × 5 and £120 × 5"] },
      { q: "The table shows Ana's balance. She earns simple interest and takes no money out. Find the interest rate, and her balance after 8 years.", svg: tbl([["Year", "0", "2", "5"], ["Balance", "£1200", "£1272", "£1380"]], "Year 0: £1200. Year 2: £1272. Year 5: £1380."), a: "3%, and £1488", w: ["Interest each year: 72 ÷ 2 = £36", "36 ÷ 1200 × 100 = 3%", "After 8 years: 1200 + 8 × 36"] },
      { q: "Raj puts £2000 into one of these accounts for 4 years. In account B the £50 bonus is added at the start and also earns interest. Which account gives more interest, and by how much?", svg: cards([{ title: "Account A", lines: ["3.5% simple interest", "per year"] }, { title: "Account B", lines: ["£50 bonus at the start", "2.5% simple interest", "per year"] }], { bw: 210 }, "Account A: 3.5% simple interest per year. Account B: £50 bonus at the start, then 2.5% simple interest per year."), a: "Account A, by £25", w: ["A: 3.5% of 2000 = £70 a year, so £280", "B: 2.5% of 2050 = £51.25 a year, so £205", "B total: 205 + 50 = £255", "280 − 255"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9PC = { pctBars, dataTable };
const GBP = { u: "£" }, PCT = { u: "%" };
NOTES.U773.t = [
  ["Increase 640 by 10%.", 704, "Find 10%, then add it on.", ["10% of 640 = 64", "640 + 64 = 704"]],
  ["Decrease 7000 by 1%.", 6930, "Find 1%, then take it away.", ["1% of 7000 = 70", "7000 − 70 = 6930"]],
  ["Increase 340 by 5%.", 357, "5% is half of 10%.", ["10% = 34, so 5% = 17", "340 + 17 = 357"]],
  ["Decrease 65 by 20%.", 52, "20% = 10% × 2.", ["10% = 6.5, so 20% = 13", "65 − 13 = 52"]],
  ["A watch costs £260. In a sale the price is reduced by 15%. What is the sale price?", 221, "15% = 10% + 5%.", ["10% = £26, 5% = £13, so 15% = £39", "260 − 39 = £221"], GBP],
  ["A house worth £4500 for a shed rises in value by 12%. What is its new value?", 5040, "12% = 10% + 1% + 1%.", ["10% = 450, 1% = 45, so 12% = 540", "4500 + 540 = £5040"], GBP],
  ["Decrease 60 by 23%.", 46.2, "23% = 10% + 10% + 1% + 1% + 1%.", ["10% = 6, 20% = 12, 1% = 0.6, 3% = 1.8", "23% = 13.8", "60 − 13.8 = 46.2"]],
  ["Increase 90 by 150%.", 225, "150% = 100% + 50%.", ["100% = 90, 50% = 45, so 150% = 135", "90 + 135 = 225"]]
];
NOTES.U773.t[5][0] = "A shed bought for £4500 rises in value by 12%. What is its new value?";
NOTES.U773.g = [["To increase by a percentage, find the percentage, then [?add] it on.", "To decrease, find the percentage, then [?subtract|take it away] it."], ["add", "subtract"]];
NOTES.U671.t = [
  ["Increase 34 by 28%.", 43.52, "Multiplier 1.28.", ["34 × 1.28 = 43.52"]],
  ["What number is 7% smaller than 86?", 79.98, "Multiplier 0.93.", ["86 × 0.93 = 79.98"]],
  ["A bike costs £240. Its price is reduced by 13%. What is the sale price?", 208.8, "Multiplier 0.87.", ["240 × 0.87 = 208.8", "£208.80"], GBP],
  ["Increase 64 by 3.5%. Decrease 120 by 22.5%.", [["64 increased by 3.5%", 66.24], ["120 decreased by 22.5%", 93]], "Multipliers 1.035 and 0.775.", ["64 × 1.035 = 66.24", "120 × 0.775 = 93"]],
  ["A calf weighs 85 kg. Its weight increases by 42.4%. How much does it weigh now?", 121.04, "Multiplier 1.424.", ["85 × 1.424 = 121.04 kg"], { u: "kg" }],
  ["A town has 18 500 people. The population falls by 0.8%. What is the population now?", 18352, "Multiplier 0.992.", ["18 500 × 0.992 = 18 352"]],
  ["Increase 360 by 125%.", 810, "100% + 125% = 225%.", ["360 × 2.25 = 810"]]
];
NOTES.U671.g = [["To increase by 23%, multiply by [?1.23].", "To decrease by 6%, multiply by [?0.94]."], ["1.23", "0.23", "0.94", "0.06"]];
NOTES.U286.t = [
  ["45% of a value is 117. Find the original value.", 260, "Find 1% first.", ["1% = 117 ÷ 45 = 2.6", "100% = 260"]],
  ["8% of a value is 56. Find the original value.", 700, "1% = 56 ÷ 8.", ["1% = 7", "100% = 700"]],
  ["120% of a value is 540. Find the original value.", 450, "1% = 540 ÷ 120.", ["1% = 4.5", "100% = 450"]],
  ["A number is increased by 35% to give 621. Find the original number.", 460, "621 is 135%.", ["621 is 135%", "621 ÷ 1.35 = 460"]],
  ["A jacket is reduced by 40% in a sale. The sale price is £57. Find the original price.", 95, "£57 is 60%.", ["£57 is 60%", "57 ÷ 0.6 = £95"], GBP],
  ["A runner's new best time is 13.86 s, a decrease of 1% on her old best. Find her old best.", 14, "13.86 s is 99%.", ["13.86 is 99%", "13.86 ÷ 0.99 = 14 s"], { u: "s" }],
  ["A bag of crisps has 15% less salt. It now has 1.36 g. How much did it have before?", 1.6, "1.36 g is 85%.", ["1.36 g is 85%", "1.36 ÷ 0.85 = 1.6 g"], { u: "g" }]
];
NOTES.U286.g = [["After a 20% decrease, the new amount is [?80]% of the original.", "So to find the original, divide by [?0.8]."], ["80", "120", "0.8", "1.2"]];
NOTES.U278.t = [
  ["Find the percentage increase when 60 is increased to 78.", 30, "Change ÷ original × 100.", ["Change = 18", "18 ÷ 60 × 100 = 30%"], PCT],
  ["Find the percentage decrease when 450 is decreased to 342.", 24, "Change ÷ original × 100.", ["Change = 108", "108 ÷ 450 × 100 = 24%"], PCT],
  ["The table shows the population of a town. Find the percentage increase from 2015 to 2020.", 12, "The original is the 2015 population.", ["Change = 19 320 − 17 250 = 2070", "2070 ÷ 17 250 × 100 = 12%"], { svg: dataTable([["Year", "2010", "2015", "2020"], ["Population", "16 800", "17 250", "19 320"]], "Population of a town: 16 800 in 2010, 17 250 in 2015 and 19 320 in 2020."), ...PCT }],
  ["Mia bought a bike for £150 and sold it for £118.50. Find her percentage loss.", 21, "Loss ÷ what she paid × 100.", ["Loss = £31.50", "31.50 ÷ 150 × 100 = 21%"], PCT],
  ["A puppy weighed 450 g at birth and 1.2 kg at four weeks. Find the percentage increase, to the nearest 1%.", 167, "Change both to grams first.", ["1.2 kg = 1200 g", "Change = 750 g", "750 ÷ 450 × 100 = 166.6…", "167%"], PCT]
];
NOTES.U278.g = [["Percentage change = change ÷ [?original] × 100."], ["original", "new"]];
NOTES.U533.t = [
  ["£420 is invested at 5% simple interest per year. How much interest is paid after 3 years?", 63, "5% of 420 each year.", ["5% of 420 = £21 a year", "21 × 3 = £63"], GBP],
  ["£2500 is saved at 3% per year simple interest. How much is in the account after 8 years?", 3100, "Find the interest, then add it to £2500.", ["3% of 2500 = £75 a year", "75 × 8 = £600", "2500 + 600 = £3100"], GBP],
  ["A loan of £6400 gathers simple interest at 1.5% per year. How much is paid back after 5 years?", 6880, "1.5% of 6400 a year.", ["1.5% of 6400 = £96 a year", "96 × 5 = £480", "6400 + 480 = £6880"], GBP],
  ["Leo borrowed £800 at 4% simple interest per year. He now owes £1056. How many years have passed?", 8, "Interest ÷ interest each year.", ["Interest = 1056 − 800 = £256", "4% of 800 = £32 a year", "256 ÷ 32 = 8 years"], { u: "years" }],
  ["£5000 is saved at simple interest. After 4 years there is £5560. Find the interest rate.", 2.8, "Find the interest each year first.", ["Interest = £560, so £140 a year", "140 ÷ 5000 × 100 = 2.8%"], PCT]
];
NOTES.U533.g = [["With simple interest, the interest is the [?same] every year."], ["same", "bigger"]];
})();
