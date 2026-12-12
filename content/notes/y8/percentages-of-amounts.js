// Year 8 Autumn: Percentages of amounts. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { segBar, rectDim, cards, pieLab } = window.D;
const SH = "rgba(29,78,216,0.28)";

// A 100% bar split into ten 10% parts, the first k shaded. total = label under the whole bar.
const tenths = (k, total, label, o = {}) => segBar(Array.from({ length: 10 }, (_, i) => ({ v: 1, lab: o.labs === false ? "" : "10%", fill: i < k ? SH : "#fff" })), { total, above: o.above ? { v: k, lab: o.above } : undefined, w: 420 }, label);

NOTES.M437 = {
  notes: [
    { h: "Per cent means out of 100" },
    { p: "100% is the whole amount. Without a calculator, find an easy percentage first, then build the one you want from it." },
    { svg: tenths(3, "100% = 80", "A bar showing 80 split into ten parts of 10%. Three parts are shaded.", { above: "30% = 24" }), cap: "80 split into ten parts: each 10% is 8, so 30% is 3 × 8 = 24." },
    { key: ["1%: divide by 100", "10%: divide by 10", "50%: divide by 2", "25%: divide by 4"] },
    { h: "The building blocks" },
    { ex: { q: "Work out 1% of 300 and 1% of 9000.", w: ["300 ÷ 100 = **3**", "9000 ÷ 100 = **90**"] } },
    { ex: { q: "Work out 10% of 520 and 10% of 6000.", w: ["520 ÷ 10 = **52**", "6000 ÷ 10 = **600**"] } },
    { ex: { q: "Work out 50% of 74 and 25% of 92.", w: ["50% is a half: 74 ÷ 2 = **37**", "25% is a quarter: 92 ÷ 4 = **23**"] } },
    { h: "Building up from 1% and 10%" },
    { steps: ["Find 1% or 10% of the amount.", "Multiply, halve or add to make the percentage you want."] },
    { ex: { q: "Work out 6% of 300.", w: ["1% = 3", "6% = 6 × 3 = **18**"] } },
    { ex: { q: "Work out 30% of 140.", w: ["10% = 14", "30% = 3 × 14 = **42**"] } },
    { ex: { q: "Work out 5% of 160.", w: ["10% = 16", "5% is half of 10%: **8**"] } },
    { ex: { q: "Work out 11% of 2300.", w: ["10% = 230 and 1% = 23", "11% = 230 + 23 = **253**"] } },
    { ex: { q: "Work out 15% of 35.", w: ["10% = 3.5 and 5% = 1.75", "15% = 3.5 + 1.75 = **5.25**"] } },
    { ex: { q: "Work out 35% of 600.", w: ["10% = 60, so 30% = 180", "5% = 30", "35% = 180 + 30 = **210**"] } },
    { h: "Money" },
    { ex: { q: "A cafe sells smoothies for £4 each. 64% of the price is the cost of making the smoothie. How much does it cost to make?", w: ["1% of £4 = 4p", "64% = 64 × 4p = 256p = **£2.56**"] } },
    { tip: "5% is half of 10%, not 10% ÷ 5. And with money, change pence to pounds at the end: 256p = £2.56." }
  ],
  sheet: {
    title: "Percentages of Amounts (Non-calculator)",
    intro: "Find an easy percentage first, then build up.",
    toolkit: ["1%: ÷ 100   10%: ÷ 10   50%: ÷ 2   25%: ÷ 4", "5% is half of 10%"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "1% of 600", a: "6" },
        { q: "1% of 4200", a: "42" },
        { q: "10% of 370", a: "37" },
        { q: "10% of 8000", a: "800" },
        { q: "50% of 58", a: "29" },
        { q: "25% of 96", a: "24" },
        { q: "4% of 500", a: "20", w: ["1% = 5"] },
        { q: "30% of 160", a: "48", w: ["10% = 16"] },
        { q: "5% of 240", a: "12", w: ["10% = 24"] },
        { q: "11% of 3100", a: "341", w: ["310 + 31"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Amount", "10%", "5%", "1%", "16%"], rows: [
        { cells: ["240", null, null, null, null], ans: [null, "24", "12", "2.4", "38.4"] },
        { cells: ["600", null, null, null, null], ans: [null, "60", "30", "6", "96"] },
        { cells: ["90", null, null, null, null], ans: [null, "9", "4.5", "0.9", "14.4"] },
        { cells: ["1500", null, null, null, null], ans: [null, "150", "75", "15", "240"] },
        { cells: [null, "45", null, null, null], ans: ["450", null, "22.5", "4.5", "72"] }
      ] } },
      { name: "Section C – Applying it", qs: [
        { q: "The whole bar is 260. Each part is 10%. Work out the shaded amount.", svg: tenths(7, "260", "A bar of 260 split into ten parts of 10%. Seven parts are shaded."), a: "182", w: ["10% = 26", "70% = 7 × 26"] },
        { q: "A shop has 400 T-shirts. 15% of them are red. How many red T-shirts are there?", a: "60", w: ["10% = 40, 5% = 20"] },
        { q: "A school has 1200 students. 45% of them walk to school. How many students walk?", a: "540", w: ["10% = 120, 40% = 480", "5% = 60"] },
        { q: "A cafe sells sandwiches for £3 each. 72% of the price is the cost of making the sandwich. How much does it cost to make?", a: "£2.16", w: ["1% of £3 = 3p", "72% = 72 × 3p = 216p"] },
        { q: "A bag of flour holds 25 kg. 15% of the flour is used. How much flour is used?", a: "3.75 kg", w: ["10% = 2.5 kg, 5% = 1.25 kg"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "10% of a number is 34. What is the number? What is 25% of the number?", a: "340, and 25% is 85", w: ["Number = 34 × 10 = 340", "25% = 340 ÷ 4"] },
        { q: "1% of an amount is 6. Work out 23% of the same amount.", a: "138", w: ["23 × 6"] },
        { q: "5% of a number is 9. Work out 35% of the number.", a: "63", w: ["10% = 18, so 30% = 54", "35% = 54 + 9"] },
        { q: "Fill in the gap: ~__% of 300 = 36~", a: "12%", w: ["1% of 300 = 3", "36 ÷ 3 = 12"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 5% of 140.", lines: ["140 ÷ 5 = 28"], a: "7", w: ["Dividing by 5 finds 20%, not 5%", "10% = 14, so 5% = 7"] },
        { q: "Work out 15% of 60.", lines: ["10% = 6", "5% = 0.6", "15% = 6 + 0.6 = 6.6"], a: "9", w: ["5% is half of 10%, so 5% = 3, not 0.6", "15% = 6 + 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "A rectangle measures 80 cm by 50 cm. 35% of it is shaded. Work out the shaded area.", svg: rectDim({ w: 200, h: 125, top: "80 cm", side: "50 cm", inner: [{ x: 0, y: 0, w: 70, h: 125 }] }, "A rectangle 80 cm by 50 cm with part of it shaded."), a: "1400 cm²", w: ["Area = 80 × 50 = 4000 cm²", "10% = 400, 30% = 1200, 5% = 200", "35% = 1200 + 200"] },
      { q: "Show that 35% of 80 is the same as 80% of 35.", a: "Both are 28", w: ["35% of 80: 10% = 8, 30% = 24, 5% = 4, so 28", "80% of 35: 10% = 3.5, 80% = 8 × 3.5 = 28"] },
      { q: "The bar shows 360 counters: 45% are blue, 30% are red and the rest are green. How many counters are green?", svg: segBar([{ v: 45, lab: "Blue 45%", fill: SH }, { v: 30, lab: "Red 30%" }, { v: 25, lab: "Green" }], { total: "360 counters", w: 420 }, "A bar of 360 counters split into blue 45%, red 30% and green."), a: "90", w: ["Green = 100 − 45 − 30 = 25%", "25% of 360 = 360 ÷ 4"] },
      { q: "A jacket is in two shops. Which shop gives the bigger saving, and by how much?", svg: cards([{ title: "Shop A", lines: ["£45", "20% off"] }, { title: "Shop B", lines: ["£48", "15% off"] }], {}, "Shop A: £45 with 20% off. Shop B: £48 with 15% off."), a: "Shop A, by £1.80", w: ["A: 10% = £4.50, 20% = £9", "B: 10% = £4.80, 5% = £2.40, 15% = £7.20", "£9 − £7.20"] }
    ] }
  }
};

NOTES.M905 = {
  notes: [
    { h: "Using a calculator" },
    { p: "Change the percentage to a decimal by dividing by 100, then multiply by the amount." },
    { key: ["23% = 0.23", "8% = 0.08", "135% = 1.35", "4.3% = 0.043"] },
    { steps: ["Divide the percentage by 100 to get a decimal.", "Multiply the decimal by the amount."] },
    { ex: { q: "Work out 23% of 400 and 23% of 57.", w: ["0.23 × 400 = **92**", "0.23 × 57 = **13.11**"] } },
    { ex: { q: "Work out 8% of 37.", w: ["8% = 0.08, not 0.8", "0.08 × 37 = **2.96**"] } },
    { h: "More than 100%" },
    { p: "A percentage over 100 gives an answer bigger than the amount you started with." },
    { svg: segBar([{ v: 100, lab: "100%", fill: SH }, { v: 35, lab: "35%" }], { total: "135% of 84", w: 400 }, "A bar showing 100% shaded and an extra 35% added on."), cap: "135% is the whole amount plus another 35%." },
    { ex: { q: "Work out 135% of 84.", w: ["135% = 1.35", "1.35 × 84 = **113.4**"] } },
    { h: "Decimal percentages" },
    { ex: { q: "Work out 4.3% of 260 and 0.6% of 45.", w: ["4.3 ÷ 100 = 0.043, so 0.043 × 260 = **11.18**", "0.6 ÷ 100 = 0.006, so 0.006 × 45 = **0.27**"] } },
    { h: "In context" },
    { ex: { q: "Mia played 60 games of chess and won 35% of them. How many games did she win?", w: ["0.35 × 60 = **21**"] } },
    { ex: { q: "A plant is 3.8 m tall. After a year it is 125% of its original height. How tall is it now?", w: ["1.25 × 3.8 = **4.75 m**"] } },
    { ex: { q: "A laptop costs €480 before tax. A tax of 17.5% is added. a) Work out the tax. b) Work out the total cost.", w: ["a) 0.175 × 480 = **€84**", "b) 480 + 84 = **€564**"] } },
    { tip: "Single-digit percentages need a 0 after the point: 8% = 0.08 and 0.6% = 0.006. Read the question: does it want the tax, or the total?" }
  ],
  sheet: {
    title: "Percentages of Amounts (Calculator)",
    intro: "Change the percentage to a decimal, then multiply.",
    toolkit: ["Percentage ÷ 100 = decimal   e.g. 7% = 0.07   126% = 1.26   2.5% = 0.025", "Decimal × amount = answer"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "19% of 300", a: "57" },
        { q: "19% of 46", a: "8.74" },
        { q: "7% of 58", a: "4.06" },
        { q: "3% of 91", a: "2.73" },
        { q: "126% of 50", a: "63" },
        { q: "145% of 82", a: "118.9" },
        { q: "2.5% of 360", a: "9" },
        { q: "0.7% of 90", a: "0.63" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Percentage", "As a decimal", "Amount", "Percentage of the amount"], rows: [
        { cells: ["64%", null, "85", null], ans: [null, "0.64", null, "54.4"] },
        { cells: ["9%", null, "230", null], ans: [null, "0.09", null, "20.7"] },
        { cells: ["112%", null, "45", null], ans: [null, "1.12", null, "50.4"] },
        { cells: ["3.6%", null, "150", null], ans: [null, "0.036", null, "5.4"] },
        { cells: ["0.5%", null, "640", null], ans: [null, "0.005", null, "3.2"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "Sam played 75 games of chess and won 64% of them. How many games did Sam win?", a: "48", w: ["0.64 × 75"] },
        { q: "A tree is 5.2 m tall. After a year it is 115% of its original height. How tall is it now?", a: "5.98 m", w: ["1.15 × 5.2"] },
        { q: "A phone costs £340 before tax. A tax of 17.5% is added. a) Work out the tax. b) Work out the total cost of the phone.", a: "a) £59.50   b) £399.50", w: ["a) 0.175 × 340 = 59.5", "b) 340 + 59.50"] },
        { q: "A bike costs £264. A deposit of 12.5% is paid first. How much is the deposit?", svg: cards([{ title: "Bike", lines: ["£264", "12.5% deposit"] }], { bw: 180 }, "A price tag: bike £264, 12.5% deposit."), a: "£33", w: ["0.125 × 264"] }
      ] },
      { name: "Section D – Harder problems", qs: [
        { q: "A town has 48 500 people. 2.4% of them are over 90 years old. How many people is this?", a: "1164", w: ["0.024 × 48 500"] },
        { q: "A pizza base uses 37.5% of 640 g of dough. The rest is used for bread rolls. How much dough is used for the rolls?", a: "400 g", w: ["0.375 × 640 = 240 g for the base", "640 − 240"] },
        { q: "Fill in the gap: ~__% of 250 = 37.5~", a: "15%", w: ["37.5 ÷ 250 = 0.15"] },
        { q: "Show that 12% of 85 is the same as 85% of 12.", a: "Both are 10.2", w: ["0.12 × 85 = 10.2", "0.85 × 12 = 10.2"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 6% of 72.", lines: ["6% = 0.6", "0.6 × 72 = 43.2"], a: "4.32", w: ["6% is 0.06, not 0.6", "0.06 × 72"] },
        { q: "Work out 130% of 40.", lines: ["130% = 0.3", "0.3 × 40 = 12"], a: "52", w: ["130% is 1.3", "1.3 × 40"] }
      ] }
    ],
    ext: { qs: [
      { q: "Each side of this 12 cm by 8 cm rectangle becomes 125% of its length. The dashed rectangle shows the new size. Show that the new area is 156.25% of the old area.", svg: rectDim({ w: 168, h: 112, top: "12 cm", side: "8 cm", ghost: { w: 210, h: 140 } }, "A rectangle 12 cm by 8 cm, with a larger dashed rectangle around it."), a: "150 ÷ 96 = 1.5625 = 156.25%", w: ["New sides: 1.25 × 12 = 15 cm and 1.25 × 8 = 10 cm", "Old area = 96 cm², new area = 150 cm²"] },
      { q: "The same TV is sold in two shops. Tax is added to each price. Which shop is cheaper, and by how much?", svg: cards([{ title: "Shop A", lines: ["€620", "+ 18.5% tax"] }, { title: "Shop B", lines: ["€595", "+ 21.5% tax"] }], { bw: 160 }, "Shop A: €620 plus 18.5% tax. Shop B: €595 plus 21.5% tax."), a: "Shop B, by €11.77", w: ["A: 620 × 1.185 = €734.70", "B: 595 × 1.215 = €722.925 = €722.93", "734.70 − 722.93"] },
      { q: "1250 people chose their favourite sport. The pie chart shows 42% chose football and 31.6% chose cricket. How many people chose tennis?", svg: pieLab([{ deg: 151.2, lab: "Football\n42%" }, { deg: 113.76, lab: "Cricket\n31.6%" }, { deg: 95.04, lab: "Tennis" }], {}, "A pie chart: football 42%, cricket 31.6%, tennis the rest."), a: "330", w: ["Tennis = 100 − 42 − 31.6 = 26.4%", "0.264 × 1250"] },
      { q: "Work out 0.35% of 0.35% of 40 000.", a: "0.49", w: ["0.0035 × 40 000 = 140", "0.0035 × 140"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8PC = Object.assign(window.Y8PC || {}, { tenths });

// ---------- Your turn and Fill in the gaps ----------
NOTES.M437.t = [
  ["Work out:", [["a) 1% of 700", 7], ["b) 1% of 6000", 60]], "1%: divide by 100.", ["700 ÷ 100 = **7**", "6000 ÷ 100 = **60**"]],
  ["Work out:", [["a) 10% of 380", 38], ["b) 10% of 9000", 900]], "10%: divide by 10.", ["380 ÷ 10 = **38**", "9000 ÷ 10 = **900**"]],
  ["Work out:", [["a) 50% of 86", 43], ["b) 25% of 68", 17]], "50% is a half. 25% is a quarter.", ["86 ÷ 2 = **43**", "68 ÷ 4 = **17**"]],
  ["Work out 7% of 400.", 28, "Find 1% first.", ["1% = 4", "7% = 7 × 4 = 28"]],
  ["Work out 40% of 160.", 64, "Find 10% first.", ["10% = 16", "40% = 4 × 16 = 64"]],
  ["Work out 5% of 240.", 12, "5% is half of 10%.", ["10% = 24", "5% = 12"]],
  ["Work out 12% of 3100.", 372, "12% = 10% + 1% + 1%.", ["10% = 310 and 1% = 31", "310 + 31 + 31 = 372"]],
  ["Work out 15% of 46.", 6.9, "10% + 5%.", ["10% = 4.6 and 5% = 2.3", "4.6 + 2.3 = 6.9"]],
  ["Work out 45% of 800.", 360, "40% + 5%.", ["10% = 80, so 40% = 320", "5% = 40", "320 + 40 = 360"]],
  ["A shop sells T-shirts for £6 each. 43% of the price is profit. How much profit is made on one T-shirt?", 2.58, "1% of £6 = 6p.", ["1% = 6p", "43 × 6p = 258p = £2.58"], { pre: "£" }]
];
NOTES.M437.g = [["To find 10% of an amount, divide by [?10].", "5% is [?half] of 10%.", "25% of 40 = [?10]"], ["10", "100", "half", "double", "10"]];
NOTES.M905.t = [
  ["Work out:", [["a) 34% of 600", 204], ["b) 34% of 85", 28.9]], "34% = 0.34.", ["0.34 × 600 = **204**", "0.34 × 85 = **28.9**"]],
  ["Work out 6% of 43.", 2.58, "6% = 0.06, not 0.6.", ["0.06 × 43 = 2.58"]],
  ["Work out 145% of 62.", 89.9, "145% = 1.45.", ["1.45 × 62 = 89.9"]],
  ["Work out:", [["a) 3.5% of 240", 8.4], ["b) 0.4% of 65", 0.26]], "3.5% = 0.035. 0.4% = 0.004.", ["0.035 × 240 = **8.4**", "0.004 × 65 = **0.26**"]],
  ["Leo took 80 penalties and scored 65% of them. How many did he score?", 52, "0.65 × 80.", ["0.65 × 80 = 52"]],
  ["A tree is 4.2 m tall. After a year it is 115% of its original height. How tall is it now?", 4.83, "1.15 × 4.2.", ["1.15 × 4.2 = 4.83 m"], { u: "m" }],
  ["A bike costs €360 before tax. A tax of 12.5% is added.", [["a) The tax (€)", 45], ["b) The total cost (€)", 405]], "0.125 × 360.", ["a) 0.125 × 360 = **€45**", "b) 360 + 45 = **€405**"]]
];
NOTES.M905.g = [["To find 17% of a number on a calculator, multiply by [?0.17].", "9% as a decimal is [?0.09]."], ["0.17", "1.7", "0.09", "0.9"]];
})();
