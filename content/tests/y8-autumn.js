// Year 8 Autumn: end of topic tests. Each test covers every Sparx learning point for every code in the lesson,
// with our own numbers, then a Stretch and challenge box built from the Sparx "deepen" ideas.
// Shapes are drawn to match their labels. Style guide: docs/worksheet-style.md
window.TESTS = window.TESTS || {};
(() => {
const TESTS = window.TESTS;
const { shp } = window.Y7D;
const { segBar, cards } = window.D;
const { tenths, pctBars } = window.Y8PC;
const { lineAngles } = window.Y8E;
const { seqRow, patterns, lShape, tShape, cross, block, circ, sq } = window.Y8Q;
const { counters, shaded } = window.Y8R;
const { onRuler, bus, boat, map, squared } = window.Y8M;
const intro = "Answer every question. Show your working. The marks for each question are in brackets.";
const ansNote = "Marks are in brackets. Check each question you got wrong against the worksheet for that topic.";
const S = (title, sections, ext) => ({ title: title + " – End of Topic Test", intro, ansNote, sections, ext: { name: "Stretch and challenge", prefix: "S", qs: ext } });
// Printed tests are black and grey: swap the notes' pale blue shading for a grey that prints clearly.
const dk = s => s.replace(/rgba\(29,78,216,0\.(28|10)\)/g, m => m.endsWith("0.10)") ? "#eeeeee" : "#bdbdbd");

// ---------- Percentages of amounts: M437, M905 ----------
TESTS["y8-percentages-of-amounts"] = S("Percentages of Amounts", [
  { name: "Section A – Without a calculator", qs: [
    { q: "Work out", cols: 4, parts: ["1% of 600", "10% of 340", "50% of 86", "25% of 120"], m: 4, a: "(a) 6 (b) 34 (c) 43 (d) 30" },
    { q: "The bar shows 90 split into ten equal parts. Use it to work out 30% of 90.", svg: dk(tenths(3, "100% = 90", "A bar showing 90 split into ten parts of 10%. Three parts are shaded.", { above: "30% = ?" })), m: 1, a: "27", w: ["10% of 90 is 9", "~3 × 9~"] },
    { q: "Work out", cols: 4, parts: ["7% of 450", "40% of 260", "5% of 180", "35% of 60"], m: 4, a: "(a) 31.5 (b) 104 (c) 9 (d) 21", w: ["(a) 1% is 4.5, so ~7 × 4.5~", "(b) 10% is 26, so ~4 × 26~", "(c) 10% is 18, so 5% is half of that", "(d) ~25% + 10% = 15 + 6~"] },
    { q: "A coat costs £70. Work out 15% of £70.", m: 2, a: "£10.50", w: ["10% = £7, 5% = £3.50", "~7 + 3.50~"] },
    { q: "Spot the mistake. Ravi works out 5% of 80:", lines: ["80 ÷ 5 = 16"], after: "Explain Ravi's mistake, then write the correct answer.", m: 2, a: "4", w: ["Dividing by 5 finds 20%, not 5%", "10% is 8, so 5% is 4"] }
  ] },
  { name: "Section B – With a calculator", qs: [
    { q: "Work out", cols: 3, parts: ["37% of 820", "6% of 45", "135% of 60", "12.5% of 64", "2.4% of 350"], m: 5, a: "(a) 303.4 (b) 2.7 (c) 81 (d) 8 (e) 8.4", w: ["(a) ~0.37 × 820~", "(b) ~0.06 × 45~", "(c) ~1.35 × 60~", "(d) ~0.125 × 64~", "(e) ~0.024 × 350~"] },
    { q: "A school has 1240 pupils. 45% of them are boys. How many boys are there?", m: 2, a: "558", w: ["~0.45 × 1240~"] },
    { q: "A plant was 40 cm tall. Its height is now 115% of what it was. How tall is it now?", m: 2, a: "46 cm", w: ["~1.15 × 40~"] },
    { q: "A meal costs £48. A service charge of 12.5% is added. What is the total cost?", m: 2, a: "£54", w: ["~0.125 × 48 = 6~", "~48 + 6~"] }
  ] }
], [
  { q: "A field has an area of 2400 m². 10% is planted with lettuces, 30% with parsnips and the rest with carrots. Work out the area of the carrot section.", svg: segBar([{ v: 1, lab: "L" }, { v: 3, lab: "Parsnips" }, { v: 6, lab: "Carrots" }], { total: "2400 m²", w: 420 }, "A bar split into lettuces 10%, parsnips 30% and carrots."), m: 2, a: "1440 m²", w: ["Carrots: ~100 − 10 − 30 = 60%~", "~0.6 × 2400~"] },
  { q: "Find the missing number: 25% of □ is 120", m: 1, a: "480", w: ["~120 × 4~"] },
  { q: "Fill in the missing numbers so that each answer is 40.", cols: 3, parts: ["50% of □", "□% of 400", "80% of □"], m: 3, a: "(a) 80 (b) 10 (c) 50" },
  { q: "A bag has some counters. 4% of them are green and 40% are blue. There are 32 green counters. How many blue counters are there?", m: 2, a: "320", w: ["40% is 10 times 4%", "~10 × 32~"] },
  { q: "Ezra and Ava each get a bonus of £800. Ezra spends 7% of his bonus. Ava spends ~{1/20}~ of hers. How much more does Ezra spend than Ava?", m: 2, a: "£16", w: ["Ezra: ~0.07 × 800 = 56~", "Ava: ~800 ÷ 20 = 40~"] },
  { q: "Without a calculator, work out 99% of 8000.", m: 2, a: "7920", w: ["1% is 80", "~8000 − 80~"] },
  { q: "A square has sides of 40 cm. A smaller square has sides that are 80% as long. Is the area of the smaller square 80% of the area of the larger square? Show your working.", m: 3, a: "No, it is 64%", w: ["Small side: ~0.8 × 40 = 32~ cm", "Areas: ~32² = 1024~ and ~40² = 1600~", "~1024 ÷ 1600 = 0.64~"] }
]);

// ---------- Percentage change: M476, M533 ----------
TESTS["y8-percentage-change-y8"] = S("Percentage Change", [
  { name: "Section A – Without a calculator", qs: [
    { q: "Use the bar model to increase 260 by 10%.", svg: dk(pctBars(110, { rightTop: "260", right: "?", label: "Bar model: 260 is 100%. After a 10% increase it is 110%." })), m: 2, a: "286", w: ["10% of 260 is 26", "~260 + 26~"] },
    { q: "Work out", cols: 2, parts: ["Increase 64 by 50%", "Decrease 700 by 1%", "Increase 140 by 5%", "Decrease 85 by 20%"], m: 4, a: "(a) 96 (b) 693 (c) 147 (d) 68", w: ["(a) ~64 + 32~", "(b) ~700 − 7~", "(c) ~140 + 7~", "(d) ~85 − 17~"] },
    { q: "Decrease 260 by 35%.", m: 2, a: "169", w: ["~10% = 26~, ~5% = 13~", "~35% = 3 × 26 + 13 = 91~", "~260 − 91~"] },
    { q: "A jumper costs £45. In a sale the price is reduced by 30%. What is the sale price?", m: 2, a: "£31.50", w: ["~30% = 3 × 4.50 = 13.50~", "~45 − 13.50~"] },
    { q: "A train ticket costs £12. The price goes up by 15%. What is the new price?", m: 2, a: "£13.80", w: ["~10% = 1.20~, ~5% = 0.60~", "~12 + 1.80~"] }
  ] },
  { name: "Section B – With a calculator", qs: [
    { q: "Work out", cols: 3, parts: ["Increase 76 by 23%", "Increase 450 by 4%", "Decrease 830 by 7%"], m: 3, a: "(a) 93.48 (b) 468 (c) 771.9", w: ["(a) ~1.23 × 76~", "(b) ~1.04 × 450~", "(c) ~0.93 × 830~"] },
    { q: "A bike costs £349. Its price is reduced by 18%. What is the sale price?", m: 2, a: "£286.18", w: ["~0.82 × 349~"] },
    { q: "Work out", cols: 2, parts: ["Increase 64 by 12.5%", "Decrease 520 by 2.5%"], m: 2, a: "(a) 72 (b) 507", w: ["(a) ~1.125 × 64~", "(b) ~0.975 × 520~"] },
    { q: "A car is worth £12 400. Its value falls by 14.5%. What is it worth now?", m: 2, a: "£10 602", w: ["~0.855 × 12 400~"] },
    { q: "A plant is 2.4 m tall. Its height increases by 7.5%. How tall is it now?", m: 2, a: "2.58 m", w: ["~1.075 × 2.4~"] },
    { q: "Spot the mistake. Zara increases £40 by 15%:", lines: ["15% of 40 = 6", "The answer is £6"], after: "Explain Zara's mistake, then write the correct answer.", m: 2, a: "£46", w: ["She found the increase but did not add it on", "~40 + 6~"] }
  ] }
], [
  { q: "A building is worth £251 000. Its value falls by 3.5%. What is its new value?", m: 2, a: "£242 215", w: ["~0.965 × 251 000~"] },
  { q: "(a) Find 110% of 60. (b) Increase 60 by 110%.", m: 2, a: "(a) 66 (b) 126", w: ["(b) ~210% of 60 = 2.1 × 60~"] },
  { q: "Without a calculator, increase ~{12/55}~ by 25%.", m: 2, a: "{3/11}", w: ["Increasing by 25% multiplies by ~{5/4}~", "~{12/55} × {5/4} = {60/220}~"] },
  { q: "Sam's bill is £60. He has a voucher for £20 off and a voucher for 20% off. (a) In which order should he use them to save the most? (b) What is his final bill?", m: 3, a: "(a) 20% off first, then £20 off (b) £28", w: ["20% first: ~60 × 0.8 = 48~, then ~48 − 20 = 28~", "£20 first: ~40 × 0.8 = 32~"] },
  { q: "Summer buys a computer for £400. She pays a 30% deposit, then pays the rest in 8 equal monthly payments. How much does she pay each month?", m: 2, a: "£35", w: ["Deposit: £120", "~280 ÷ 8~"] },
  { q: "Holly increases 800 by 40%. She then decreases the answer by 40%. What is her final number?", m: 2, a: "672", w: ["~800 × 1.4 = 1120~", "~1120 × 0.6~"] },
  { q: "Chaz is 120 cm tall. Anna says \"I am 25% taller than Chaz.\" Chaz says \"I am 20% shorter than Anna.\" Explain why they can both be correct.", m: 2, a: "Anna is 150 cm. 30 cm is 25% of 120 but 20% of 150", w: ["The percentages are of different amounts"] }
]);

// ---------- Calculating with money: M222, M681 ----------
const MENU = cards([{ title: "Juice", lines: ["£1.75"] }, { title: "Sandwich", lines: ["£3.40"] }, { title: "Crisps", lines: ["85p"] }, { title: "Cake", lines: ["£2.15"] }], { bw: 110 }, "Café menu: juice £1.75, sandwich £3.40, crisps 85p, cake £2.15.");
TESTS["y8-money"] = S("Calculating with Money", [
  { name: "Section A – Operations with money", qs: [
    { q: "Write", cols: 4, parts: ["£3.45 in pence", "1250p in pounds", "8p in pounds", "£0.60 in pence"], m: 4, a: "(a) 345p (b) £12.50 (c) £0.08 (d) 60p" },
    { q: "Here is a café menu.", svg: MENU, parts: ["Work out the cost of a sandwich and a packet of crisps.", "How much more does a sandwich cost than a cake?", "Tom buys a juice, a sandwich and crisps. He pays with a £10 note. How much change does he get?", "Work out the cost of 3 juices and 2 cakes."], m: 6, a: "(a) £4.25 (b) £1.25 (c) £4.00 (d) £9.55", w: ["(a) ~3.40 + 0.85~", "(b) ~3.40 − 2.15~", "(c) ~1.75 + 3.40 + 0.85 = 6.00~, ~10 − 6~", "(d) ~3 × 1.75 + 2 × 2.15 = 5.25 + 4.30~"] },
    { q: "Spot the mistake. Kim writes:", lines: ["£2.50 + 75p = £77.50"], after: "Explain Kim's mistake, then write the correct answer.", m: 2, a: "£3.25", w: ["She added pounds and pence without converting", "75p = £0.75, so ~2.50 + 0.75~"] }
  ] },
  { name: "Section B – Value for money", qs: [
    { q: "6 pens cost £4.50. How much does one pen cost?", m: 1, a: "75p" },
    { q: "3 cinema tickets cost £8.40. How much do 12 tickets cost?", m: 2, a: "£33.60", w: ["12 is 4 times 3", "~4 × 8.40~"] },
    { q: "20 stickers cost £3.60. How much do 5 stickers cost?", m: 2, a: "90p", w: ["5 is a quarter of 20", "~3.60 ÷ 4~"] },
    { q: "8 bottles of water cost £6. How much do 5 bottles cost?", m: 2, a: "£3.75", w: ["One bottle: ~6 ÷ 8 = 0.75~", "~5 × 0.75~"] },
    { q: "Work out the cost of", parts: ["6 loaves at £1.40 each with the offer \"buy 2, get 1 free\"", "2 pizzas at £8 each with the offer \"buy one, get one half price\""], m: 3, a: "(a) £5.60 (b) £12", w: ["(a) Pay for 4 loaves: ~4 × 1.40~", "(b) ~8 + 4~"] },
    { q: "Shop A sells 4 cans for £2.60. Shop B sells 6 cans for £3.72. Which shop is better value? Show your working.", m: 2, a: "Shop B", w: ["A: ~260 ÷ 4 = 65p~ a can", "B: ~372 ÷ 6 = 62p~ a can"] },
    { q: "Rice comes in a 250 g bag for £1.80 or a 750 g bag for £5.10. Which is better value? Show your working.", m: 2, a: "The 750 g bag", w: ["Three 250 g bags cost ~3 × 1.80 = 5.40~", "£5.10 is less"] },
    { q: "Shop X sells a game for £24 with 25% off. Shop Y sells the same game for £20 with £1 off. Which shop is cheaper?", m: 2, a: "Shop X", w: ["X: ~24 − 6 = 18~", "Y: ~20 − 1 = 19~"] }
  ] }
], [
  { q: "Harrison changes £450 into dollars. The travel agent gives £1 = $1.34. The post office gives £1 = $1.29. How many more dollars does he get from the travel agent?", m: 2, a: "$22.50", w: ["~450 × 1.34 = 603~", "~450 × 1.29 = 580.50~"] },
  { q: "A British website sells 250 g of spice mix for £6.50, plus £2.99 delivery. An Italian website sells 200 g for €4.80, plus €3.50 delivery. €1 = £0.95. Which website is cheaper for 500 g, including delivery? By how much?", m: 3, a: "The Italian website, by £1.26", w: ["British: ~2 × 6.50 + 2.99 = £15.99~", "Italian: ~2.5 × 4.80 + 3.50 = €15.50~", "~15.50 × 0.95 = £14.725~, about £14.73"] },
  { q: "Kaiden buys 2 meals. Restaurant A: £16.50 each, buy one get another half price. Restaurant B: £18 each, 15% off the cost of both meals. What is the difference between the two prices?", m: 3, a: "£5.85", w: ["A: ~16.50 + 8.25 = 24.75~", "B: ~36 × 0.85 = 30.60~"] },
  { q: "A pack of 12 cookies costs £9.60. The offer is \"buy 2 packs, get a third pack half price\". What is the cost of one cookie when you buy 3 packs?", m: 2, a: "About 66.7p", w: ["~9.60 + 9.60 + 4.80 = 24~", "~2400 ÷ 36~"] },
  { q: "£1 = €1.16. How many pounds is €50 worth? Give your answer to the nearest penny.", m: 2, a: "£43.10", w: ["~50 ÷ 1.16 = 43.10...~"] }
]);

// ---------- Index laws: M608, M150, M120, M568 ----------
TESTS["y8-index-laws"] = S("Index Laws", [
  { name: "Section A – Index laws with numbers", qs: [
    { q: "Write in index form", cols: 2, parts: ["~5 × 5 × 5 × 5~", "~7 × 7 × 7 × 2 × 2~"], m: 2, a: "(a) 5⁴ (b) 7³ × 2²" },
    { q: "Write down the value of", cols: 2, parts: ["9¹", "6⁰"], m: 2, a: "(a) 9 (b) 1" },
    { q: "Simplify. Leave your answers in index form.", cols: 3, parts: ["~3⁴ × 3⁵~", "~7⁶ × 7~", "~5⁹ ÷ 5³~", "~{2¹⁰/2⁴}~", "~{4⁵ × 4³/4²}~"], m: 5, a: "(a) 3⁹ (b) 7⁷ (c) 5⁶ (d) 2⁶ (e) 4⁶", w: ["Multiplying: add the powers. Dividing: subtract the powers", "(b) 7 is 7¹"] }
  ] },
  { name: "Section B – Negative indices", qs: [
    { q: "Write", parts: ["~{1/3⁴}~ as a power of 3", "2⁻³ as a fraction", "10⁻² as a fraction"], m: 3, a: "(a) 3⁻⁴ (b) {1/8} (c) {1/100}" },
    { q: "Simplify. Leave your answers in index form.", cols: 4, parts: ["~6⁻³ × 6⁵~", "~8⁻² × 8⁻⁴~", "~5³ ÷ 5⁷~", "~{9²/9⁶}~"], m: 4, a: "(a) 6² (b) 8⁻⁶ (c) 5⁻⁴ (d) 9⁻⁴", w: ["(a) ~−3 + 5 = 2~", "(b) ~−2 + −4 = −6~", "(c) ~3 − 7 = −4~"] }
  ] },
  { name: "Section C – Index laws with algebra", qs: [
    { q: "Simplify", cols: 4, parts: ["x⁰", "~a³ × a⁴~", "~y⁸ ÷ y³~", "~{m⁶ × m²/m³}~"], m: 4, a: "(a) 1 (b) a⁷ (c) y⁵ (d) m⁵" },
    { q: "Simplify", cols: 2, parts: ["~3x⁴ × 5x²~", "~20y⁷ ÷ 4y³~", "~2a³b × 4ab²~", "~{18p⁵/6p²}~"], m: 4, a: "(a) 15x⁶ (b) 5y⁴ (c) 8a⁴b³ (d) 3p³", w: ["Multiply or divide the numbers. Add or subtract the powers"] },
    { q: "Spot the mistake. Lee writes:", lines: ["a³ × a⁴ = a¹²"], after: "Explain Lee's mistake, then write the correct answer.", m: 2, a: "a⁷", w: ["He multiplied the powers. When you multiply, add the powers"] }
  ] },
  { name: "Section D – Algebraic fractions", qs: [
    { q: "Simplify", cols: 3, parts: ["~{6x/9}~", "~{ab/b}~", "~{12x²/8x}~", "~{x⁷/x³}~", "~{x⁵y³/x²y}~", "~{4(x + 1)/8}~"], m: 6, a: "(a) {2x/3} (b) a (c) {3x/2} (d) x⁴ (e) x³y² (f) {x + 1/2}" },
    { q: "Spot the mistake. Mo writes:", lines: ["{10x²/5x} = 2x²"], after: "Explain Mo's mistake, then write the correct answer.", m: 2, a: "2x", w: ["He cancelled the numbers but not the x", "~x² ÷ x = x~"] }
  ] }
], [
  { q: "Which two of these are equal to 5⁻³?", line: "~{1/5³}~      −125      ~{1/125}~      −15      ~5 × 5 × 5~", m: 2, a: "{1/5³} and {1/125}" },
  { q: "Find x when ~3²⁰ ÷ 3⁵ × 3² = 3ˣ~", m: 2, a: "x = 17", w: ["~20 − 5 + 2~"] },
  { q: "~2¹⁴ = 16 384~. Use this to work out 2¹³.", m: 1, a: "8192", w: ["~2¹³ = 2¹⁴ ÷ 2~"] },
  { q: "Find x when ~9 × 27 = 3ˣ~", m: 2, a: "x = 5", w: ["~3² × 3³ = 3⁵~"] },
  { q: "Work out the value of ~2³ + 2²~", m: 1, a: "12", w: ["~8 + 4~. You cannot add the powers when adding"] },
  { q: "~8³ = 512~ and ~8⁵ = 32 768~. Use this to work out ~32 768 ÷ 512~ without a calculator.", m: 2, a: "64", w: ["~8⁵ ÷ 8³ = 8²~"] },
  { q: "Write ~10 × 8⁻²~ as a fraction in its simplest form.", m: 2, a: "{5/32}", w: ["~8⁻² = {1/64}~", "~{10/64}~"] }
]);

// ---------- Solving equations: M401, M902, M387, M554, M957 ----------
const RECT = shp({ pts: [[0, 0], [10, 0], [10, 8], [0, 8]], u: 18, labs: ["2x", "x + 3", null, null], ra: true }, "A rectangle with length 2x and width x + 3.");
TESTS["y8-solving-equations-y8"] = S("Solving Equations", [
  { name: "Section A – Equations with fractions", qs: [
    { q: "Solve", cols: 2, parts: ["~{x + 5/3} = 6~", "~{x − 4/7} = 2~", "~−3 = {x + 7/2}~", "~4 = {11 − x/2}~"], m: 4, a: "(a) x = 13 (b) x = 18 (c) x = −13 (d) x = 3", w: ["(c) ~x + 7 = −6~", "(d) ~11 − x = 8~"] }
  ] },
  { name: "Section B – Equations with brackets", qs: [
    { q: "Solve", cols: 2, parts: ["~3(x + 4) = 27~", "~5(x − 2) = 35~", "~4(2x − 3) = 28~", "~18 = 4(2x + 3)~", "~2(x + 7) + 3x = 4~"], m: 5, a: "(a) x = 5 (b) x = 9 (c) x = 5 (d) x = 0.75 (e) x = −2", w: ["(c) ~8x − 12 = 28~", "(d) ~8x + 12 = 18~, ~8x = 6~", "(e) ~5x + 14 = 4~, ~5x = −10~"] }
  ] },
  { name: "Section C – The unknown in the denominator", qs: [
    { q: "Solve", cols: 2, parts: ["~{24/x} = 6~", "~{9/2x} = 6~", "~{12/x} − 3 = 5~", "~7 = {18/4x} + 1~"], m: 4, a: "(a) x = 4 (b) x = 0.75 (c) x = 1.5 (d) x = 0.75", w: ["(b) ~12x = 9~", "(c) ~{12/x} = 8~, ~8x = 12~", "(d) ~{18/4x} = 6~, ~24x = 18~"] }
  ] },
  { name: "Section D – The unknown on both sides", qs: [
    { q: "Solve", cols: 2, parts: ["~24 − 3x = 5x~", "~20 + 2x = 7x~", "~5x = 2x − 12~", "~9x + 4 = 5x − 8~", "~26 − 3x = 2 − x~"], m: 5, a: "(a) x = 3 (b) x = 4 (c) x = −4 (d) x = −3 (e) x = 12", w: ["(a) ~24 = 8x~", "(b) ~20 = 5x~", "(c) ~3x = −12~", "(d) ~4x = −12~", "(e) ~24 = 2x~"] },
    { q: "Spot the mistake. Ben solves ~3(x + 2) = 18~:", lines: ["3x + 2 = 18", "3x = 16", "x = 5.33"], after: "Explain Ben's mistake, then write the correct answer.", m: 2, a: "x = 4", w: ["He did not multiply the 2 by 3", "~3x + 6 = 18~"] }
  ] },
  { name: "Section E – Forming and solving equations", qs: [
    { q: "I think of a number. I multiply it by 4 and subtract 7. The answer is 29. What is my number?", m: 2, a: "9", w: ["~4n − 7 = 29~"] },
    { q: "The perimeter of this rectangle is 36 cm. Find x.", svg: RECT, m: 3, a: "x = 5", w: ["~2(2x + x + 3) = 36~", "~6x + 6 = 36~"] },
    { q: "Work out the value of x. Then find the size of each angle.", svg: lineAngles("2x + 10", "3x − 5", "Two angles on a straight line: 3x − 5 on the left and 2x + 10 on the right.", 80), m: 3, a: "x = 35. The angles are 100° and 80°", w: ["~3x − 5 + 2x + 10 = 180~", "~5x = 175~"] },
    { q: "A rectangle is 6 cm wide and ~(2x + 2)~ cm long. Its area is 48 cm². Find x.", m: 2, a: "x = 3", w: ["~6(2x + 2) = 48~", "~2x + 2 = 8~"] },
    { q: "A taxi charges £3 plus £2 for each mile. A journey costs £19. How many miles long is it?", m: 2, a: "8 miles", w: ["~3 + 2m = 19~"] },
    { q: "An isosceles triangle has two equal sides of ~(3x + 1)~ cm and ~(5x − 7)~ cm. Find x.", m: 2, a: "x = 4", w: ["~3x + 1 = 5x − 7~", "~8 = 2x~"] }
  ] }
], [
  { q: "Solve ~x − 9 + 3x + 4 = 44 − 3x~", m: 2, a: "x = 7", w: ["~4x − 5 = 44 − 3x~", "~7x = 49~"] },
  { q: "Solve ~{d − 1/6} = −4~", m: 2, a: "d = −23", w: ["~d − 1 = −24~"] },
  { q: "Solve ~2(5y + 9) − 3(2y + 7) = 5~", m: 2, a: "y = 2", w: ["~10y + 18 − 6y − 21 = 5~", "~4y − 3 = 5~"] },
  { q: "Solve ~3(2a − 8) = 2(4 − a)~", m: 2, a: "a = 4", w: ["~6a − 24 = 8 − 2a~", "~8a = 32~"] },
  { q: "Find the two values that x can have if ~6x² + 25 = 79~", m: 2, a: "x = 3 or x = −3", w: ["~6x² = 54~, ~x² = 9~"] },
  { q: "Solve ~{150/t} = 6t~, where t is positive.", m: 2, a: "t = 5", w: ["~150 = 6t²~", "~t² = 25~"] },
  { q: "Sam is y years old. His brother is twice his age. Their sister is 11. Their ages add up to 26. (a) Write an equation. (b) Solve it to find Sam's age.", m: 3, a: "(a) y + 2y + 11 = 26 (b) 5 years old", w: ["~3y = 15~"] }
]);

// ---------- Term-to-term rules: M381, M241 ----------
const combo = k => { let s = ""; for (let i = 0; i <= k; i++) s += circ(i * 22 + 11, 11); for (let i = 0; i < k; i++) s += sq(i * 22 + 11, 24); return { s, w: (k + 1) * 22, h: 48 }; };
const dbl = k => block(2 ** (k - 1));
TESTS["y8-term-to-term"] = S("Term-to-term Rules", [
  { name: "Section A – Number sequences", qs: [
    { q: "Write down", parts: ["the next term of 7, 11, 15, 19, …", "the next two terms of 40, 34, 28, 22, …"], m: 3, a: "(a) 23 (b) 16, 10" },
    { q: "Write down the term-to-term rule for each sequence.", cols: 3, parts: ["3, 8, 13, 18, …", "25, 21, 17, 13, …", "2, 6, 18, 54, …"], m: 3, a: "(a) add 5 (b) subtract 4 (c) multiply by 3" },
    { q: "The rule for this sequence is add 4. Work out the first term.", svg: seqRow(["?", "9", "13", "17"], ["+ 4", "+ 4", "+ 4"], "A sequence: missing first term, then 9, 13, 17, adding 4 each time."), m: 1, a: "5", w: ["~9 − 4~"] },
    { q: "Here is a sequence: 4, 7, 10, 13, … Work out the 10th term.", m: 2, a: "31", w: ["From the 1st to the 10th term is 9 steps of 3", "~4 + 9 × 3~"] },
    { q: "Write down the next two terms of each sequence.", cols: 2, parts: ["3, 6, 12, 24, …", "400, 200, 100, …"], m: 2, a: "(a) 48, 96 (b) 50, 25" },
    { q: "The rule for a sequence is multiply by 2, then add 1. Write down the next two terms of 3, 7, 15, 31, …", m: 2, a: "63, 127", w: ["~31 × 2 + 1~", "~63 × 2 + 1~"] },
    { q: "Spot the mistake. Ella finds the next term of 2, 6, 18, 54:", lines: ["The differences are 4, 12, 36", "So the next term is 54 + 36 = 90"], after: "Explain Ella's mistake, then write the correct answer.", m: 2, a: "162", w: ["The rule is multiply by 3, so the differences also grow", "~54 × 3~"] }
  ] },
  { name: "Section B – Sequences of patterns", qs: [
    { q: "Here are the first three patterns in a sequence.", svg: patterns(lShape, [1, 2, 3], "L-shaped patterns of 3, 5 and 7 circles."), parts: ["Draw pattern 4.", "How many circles are in pattern 4?"], m: 2, a: "(b) 9", asvg: patterns(lShape, [4], "Pattern 4: an L shape of 9 circles.") },
    { q: "Each pattern is made from squares and circles.", svg: patterns(combo, [1, 2, 3], "Pattern 1: 1 square and 2 circles. Pattern 2: 2 squares and 3 circles. Pattern 3: 3 squares and 4 circles."), parts: ["Draw pattern 4.", "How many squares and how many circles are in pattern 4?"], m: 2, a: "(b) 4 squares and 5 circles", asvg: patterns(combo, [4], "Pattern 4: 4 squares and 5 circles.") },
    { q: "The number of circles doubles each time.", svg: patterns(dbl, [1, 2, 3, 4], "Patterns of 1, 2, 4 and 8 circles."), parts: ["How many circles are in pattern 5?", "How many circles are in pattern 7?"], m: 2, a: "(a) 16 (b) 64", w: ["1, 2, 4, 8, 16, 32, 64"] }
  ] }
], [
  { q: "The terms in this sequence go up by the same amount each time. Work out the missing terms.", line: "5   ___   ___   ___   17", m: 2, a: "8, 11, 14", w: ["4 steps from 5 to 17: ~12 ÷ 4 = 3~"] },
  { q: "One term in this sequence is wrong. Which one is it, and what should it be?", line: "5   12   19   25   33", m: 2, a: "25 should be 26", w: ["The rule is add 7"] },
  { q: "The terms go up by the same amount each time. Work out the first two terms.", line: "___   ___   0.7   0.9   1.1", m: 2, a: "0.3, 0.5" },
  { q: "The rule for a sequence is multiply by 4, then subtract 31. The 9th term is 25. Work out the 11th term.", m: 2, a: "245", w: ["10th: ~25 × 4 − 31 = 69~", "11th: ~69 × 4 − 31~"] },
  { q: "Brody has 1000 g of sugar in a jar. Each day he empties out half of the sugar in the jar. (a) How much sugar is left after 5 days? (b) Will the jar ever be empty? Explain.", m: 3, a: "(a) 31.25 g (b) No. Half of what is left always stays in the jar", w: ["(a) 500, 250, 125, 62.5, 31.25"] },
  { q: "In this sequence each term is the sum of the two terms before it. Write down the next two terms.", line: "2   5   7   12", m: 2, a: "19, 31" }
]);

// ---------- Position-to-term rules: M166, M991, M866 ----------
TESTS["y8-position-to-term"] = S("Position-to-term Rules", [
  { name: "Section A – Using an nth term rule", qs: [
    { q: "Write down the first three terms of the sequence with nth term", cols: 3, parts: ["5n", "3n + 4", "6n − 2"], m: 3, a: "(a) 5, 10, 15 (b) 7, 10, 13 (c) 4, 10, 16" },
    { q: "Work out", parts: ["the 20th term of the sequence with nth term 4n − 7", "the first three terms of the sequence with nth term n² + 5"], m: 3, a: "(a) 73 (b) 6, 9, 14", w: ["(a) ~4 × 20 − 7~", "(b) ~1 + 5~, ~4 + 5~, ~9 + 5~"] },
    { q: "The nth term of a sequence is 7n + 3. Which term is equal to 108?", m: 2, a: "The 15th term", w: ["~7n + 3 = 108~", "~7n = 105~"] }
  ] },
  { name: "Section B – Finding the nth term", qs: [
    { q: "Find the nth term of each sequence.", cols: 2, parts: ["6, 12, 18, 24, …", "5, 8, 11, 14, …", "3, 10, 17, 24, …", "−5, −1, 3, 7, …"], m: 6, a: "(a) 6n (b) 3n + 2 (c) 7n − 4 (d) 4n − 9", w: ["(b) Goes up 3: 3n gives 3, 6, 9, … so add 2", "(c) Goes up 7: 7n gives 7, 14, … so subtract 4", "(d) Goes up 4: 4n gives 4, 8, … so subtract 9"] },
    { q: "Here is a sequence: 9, 14, 19, 24, … (a) Find the nth term. (b) Work out the 50th term.", m: 3, a: "(a) 5n + 4 (b) 254", w: ["(b) ~5 × 50 + 4~"] },
    { q: "Spot the mistake. Tom finds the nth term of 4, 9, 14, 19, …", lines: ["It goes up by 5, so the nth term is n + 5"], after: "Explain Tom's mistake, then write the correct answer.", m: 2, a: "5n − 1", w: ["Going up by 5 means 5n", "5n gives 5, 10, 15, … so subtract 1"] }
  ] },
  { name: "Section C – Sequences of patterns", qs: [
    { q: "The number of circles in pattern n is ~3n + 1~.", svg: patterns(tShape, [1, 2, 3], "T-shaped patterns of 4, 7 and 10 circles."), parts: ["How many circles are in pattern 20?", "Which pattern has 151 circles?"], cols: 2, m: 3, a: "(a) 61 (b) Pattern 50", w: ["(b) ~3n + 1 = 151~"] },
    { q: "Find the nth term for the number of circles in these patterns.", svg: patterns(cross, [1, 2, 3], "Cross-shaped patterns of 5, 9 and 13 circles."), m: 2, a: "4n + 1", w: ["5, 9, 13 goes up by 4"] },
    { q: "Here are some patterns.", svg: patterns(lShape, [1, 2, 3], "L-shaped patterns of 3, 5 and 7 circles."), parts: ["Find the nth term for the number of circles.", "How many circles are in pattern 50?", "Which pattern has 75 circles?"], m: 4, a: "(a) 2n + 1 (b) 101 (c) Pattern 37", w: ["(c) ~2n + 1 = 75~"] }
  ] }
], [
  { q: "The nth term of a sequence is 2ⁿ. Write down the first three terms.", m: 1, a: "2, 4, 8" },
  { q: "The nth term of a sequence is ~n² + 60~. How many terms are less than 100?", m: 2, a: "6", w: ["~n² < 40~", "~6² = 36~, ~7² = 49~"] },
  { q: "The nth term of a sequence is ~46 − 4n~. What is the first negative term?", m: 2, a: "−2", w: ["~n = 11~ gives 2", "~n = 12~ gives −2"] },
  { q: "Jo buys 15 apples. She eats 3 each day. She says the number left after n days is ~15 − 3n~. (a) What does her rule give for 4 days and for 10 days? (b) Explain why the rule does not work for every value of n.", m: 3, a: "(a) 3 and −15 (b) You cannot have a negative number of apples. The rule only works up to 5 days" },
  { q: "The first term of a sequence is 11. The term-to-term rule is add 6. Find the nth term.", m: 2, a: "6n + 5" },
  { q: "The nth term of a sequence is ~{n²/2}~. Work out the 3rd term and the 10th term.", m: 2, a: "4.5 and 50" }
]);

// ---------- Ratio: M885, M543, M267, M801, M525 ----------
TESTS["y8-ratio-y8"] = S("Ratio", [
  { name: "Section A – Writing and simplifying ratios", qs: [
    { q: "Write down the ratio of filled counters to empty counters.", svg: dk(counters(5, 3, "5 filled counters and 3 empty counters.")), m: 1, a: "5 : 3" },
    { q: "A class has 12 boys and 18 girls. Write the ratio of boys to girls in its simplest form.", m: 1, a: "2 : 3" },
    { q: "Simplify", cols: 4, parts: ["15 : 25", "36 : 24", "12 : 18 : 30", "2.4 : 0.6"], m: 4, a: "(a) 3 : 5 (b) 3 : 2 (c) 2 : 3 : 5 (d) 4 : 1", w: ["(d) Multiply by 10: 24 : 6"] },
    { q: "A bag has 6 red, 9 blue and some green sweets. There are 30 sweets. Write the ratio red : blue : green in its simplest form.", m: 2, a: "2 : 3 : 5", w: ["Green: ~30 − 15 = 15~", "6 : 9 : 15"] }
  ] },
  { name: "Section B – Ratios in the form 1 : n", qs: [
    { q: "Write in the form 1 : n", cols: 2, parts: ["4 : 10", "5 : 17"], m: 2, a: "(a) 1 : 2.5 (b) 1 : 3.4" },
    { q: "Write 13 : 6 in the form n : 1. Give n to 2 decimal places.", m: 1, a: "2.17 : 1" },
    { q: "Write 3 : 5 : 11 in the form 1 : m : n. Give m and n to 2 decimal places.", m: 2, a: "1 : 1.67 : 3.67" },
    { q: "Drink A is cordial and water in the ratio 2 : 7. Drink B is 3 : 11. Which drink has more cordial compared to water? Show your working.", m: 2, a: "Drink A", w: ["A: 1 : 3.5", "B: 1 : 3.67. Less water for each part of cordial means A is stronger"] }
  ] },
  { name: "Section C – Ratios, fractions and percentages", qs: [
    { q: "Look at the grid.", svg: dk(shaded(4, 5, 8, "A 4 by 5 grid with 8 squares shaded.")), parts: ["Write the ratio of shaded to unshaded squares in its simplest form.", "What fraction of the grid is shaded?"], m: 2, a: "(a) 2 : 3 (b) {2/5}" },
    { q: "Apples and pears are in the ratio 3 : 7. What", parts: ["fraction of the fruit are apples?", "percentage of the fruit are pears?"], cols: 2, m: 2, a: "(a) {3/10} (b) 70%" },
    { q: "~{2/5}~ of a class are boys. Write the ratio of boys to girls.", m: 1, a: "2 : 3" },
    { q: "Some money is shared in the ratio 3 : 5 : 12. What percentage of the money is the largest share?", m: 2, a: "60%", w: ["~3 + 5 + 12 = 20~", "~{12/20} = 60%~"] },
    { q: "In a box of beads, ~{1/4}~ are red, 35% are blue and the rest are green. Write the ratio red : blue : green in its simplest form.", m: 2, a: "5 : 7 : 8", w: ["25% : 35% : 40%"] }
  ] },
  { name: "Section D – Finding and sharing amounts", qs: [
    { q: "Squash and water are mixed in the ratio 1 : 6. How much water goes with 150 ml of squash?", m: 1, a: "900 ml" },
    { q: "The ratio of boys to girls in a club is 4 : 5. There are 28 boys. How many girls are there?", m: 2, a: "35", w: ["One part is ~28 ÷ 4 = 7~"] },
    { q: "Red and blue cars are in the ratio 3 : 8. There are 24 red cars. How many cars are there altogether?", m: 2, a: "88", w: ["One part: 8", "~11 × 8~"] },
    { q: "a : b : c = 2 : 5 : 3 and b = 40. Find a and c.", m: 2, a: "a = 16, c = 24", w: ["One part: ~40 ÷ 5 = 8~"] },
    { q: "The sides of this triangle are in the ratio 3 : 4 : 5. The shortest side is 9 cm. Work out the perimeter.", svg: shp({ pts: [[0, 3], [4, 3], [0, 0]], u: 40, labs: [null, null, "9 cm"], ra: [0] }, "A right-angled triangle whose sides are in the ratio 3 : 4 : 5. The shortest side is 9 cm."), m: 2, a: "36 cm", w: ["One part: 3 cm", "~12 × 3~"] },
    { q: "Share £72 in the ratio 5 : 3.", m: 2, a: "£45 and £27", w: ["~72 ÷ 8 = 9~"] },
    { q: "Flour, butter and sugar are mixed in the ratio 5 : 3 : 2 to make 600 g of dough. How much butter is used?", m: 2, a: "180 g", w: ["~600 ÷ 10 = 60~", "~3 × 60~"] },
    { q: "Spot the mistake. Lily shares £40 in the ratio 3 : 5:", lines: ["40 ÷ 3 = 13.33 and 40 ÷ 5 = 8"], after: "Explain Lily's mistake, then write the correct answer.", m: 2, a: "£15 and £25", w: ["Divide by the total number of parts, 8", "One part is £5"] }
  ] }
], [
  { q: "~{3/4}~ of a litre of milk and ~{1/6}~ of a litre of ice cream make a milkshake. Write the ratio of milk to ice cream in its simplest form.", m: 2, a: "9 : 2", w: ["Multiply both by 12: 9 : 2"] },
  { q: "Write ~2{1/3} : 1{1/2}~ in its simplest form.", m: 2, a: "14 : 9", w: ["~{7/3} : {3/2}~, multiply by 6"] },
  { q: "Find the value of x that makes ~x − 4 : 2x~ equivalent to 1 : 3.", m: 2, a: "x = 12", w: ["~3(x − 4) = 2x~", "~3x − 12 = 2x~"] },
  { q: "Use two of the cards 3, 4, 9 and 10 to make these ratios equivalent: □ : 12 = □ : 4", m: 2, a: "9 : 12 = 3 : 4" },
  { q: "A bag has red and blue counters in the ratio 2 : 7. One counter is picked at random. What is the probability that it is red?", m: 1, a: "{2/9}" },
  { q: "Three amounts are in the ratio x : 3x : 4x. What fraction of the total is the middle amount?", m: 1, a: "{3/8}" }
]);

// ---------- Scale diagrams: M112 ----------
TESTS["y8-scale-diagrams"] = S("Scale Diagrams", [
  { name: "Section A – Using a scale", qs: [
    { q: "The scale is 1 cm represents 2 m. How long is the real bus?", svg: onRuler(6, bus(6), "A drawing of a bus 6 cm long on a centimetre ruler."), m: 2, a: "12 m", w: ["~6 × 2~"] },
    { q: "How far is Ashby from Brook in real life?", svg: map({ Ashby: [50, 50], Brook: [290, 100] }, [["Ashby", "Brook", "7 cm"]], "A map with Ashby and Brook 7 cm apart. Scale 1 cm represents 5 km.", { W: 360, H: 175, scale: "1 cm represents 5 km" }), m: 2, a: "35 km", w: ["~7 × 5~"] },
    { q: "A garden is 18 m long and 12 m wide. Draw a scale diagram of it on the squared paper. Use 1 cm represents 3 m.", svg: squared(10, 6), m: 2, a: "A rectangle 6 cm by 4 cm", w: ["~18 ÷ 3 = 6~", "~12 ÷ 3 = 4~"] },
    { q: "Two towns are 24 km apart. On a map they are 6 cm apart. Complete the scale: 1 cm represents ___ km.", m: 2, a: "4 km", w: ["~24 ÷ 6~"] },
    { q: "Spot the mistake. The scale is 1 cm represents 5 km. Sam measures 3.2 cm on the map and writes:", lines: ["3.2 + 5 = 8.2 km"], after: "Explain Sam's mistake, then write the correct answer.", m: 2, a: "16 km", w: ["He should multiply, not add", "~3.2 × 5~"] }
  ] },
  { name: "Section B – Scales as ratios", qs: [
    { q: "A model car is made to a scale of 1 : 50. The model is 8 cm long. How long is the real car in metres?", m: 2, a: "4 m", w: ["~8 × 50 = 400 cm~"] },
    { q: "A plan has a scale of 1 : 200. A room is 3.5 cm long on the plan. How long is the real room in metres?", m: 2, a: "7 m", w: ["~3.5 × 200 = 700 cm~"] },
    { q: "This boat is drawn to a scale of 1 : 400. How long is the real boat in metres?", svg: onRuler(4.5, boat(4.5), "A drawing of a boat 4.5 cm long on a centimetre ruler."), m: 2, a: "18 m", w: ["~4.5 × 400 = 1800 cm~"] },
    { q: "A map has a scale of 1 : 25 000. Two farms are 8 cm apart on the map. How far apart are they in real life, in km?", m: 2, a: "2 km", w: ["~8 × 25 000 = 200 000 cm~", "200 000 cm = 2000 m = 2 km"] },
    { q: "On a map, 4 cm represents 2 km. Write the scale as a ratio in the form 1 : n.", m: 2, a: "1 : 50 000", w: ["2 km = 200 000 cm", "~200 000 ÷ 4~"] }
  ] }
], [
  { q: "A square field is drawn with sides of 3.5 cm. The scale is 1 cm represents 20 m. Work out the perimeter of the real field.", m: 2, a: "280 m", w: ["Side: ~3.5 × 20 = 70 m~", "~4 × 70~"] },
  { q: "In a scale drawing, Billy is 6 cm tall and Aiza is 5.4 cm tall. Billy is 1.8 m tall in real life. (a) Write the scale as a ratio in its simplest form. (b) How tall is Aiza in real life?", m: 3, a: "(a) 1 : 30 (b) 1.62 m", w: ["(a) 6 cm : 180 cm", "(b) ~5.4 × 30 = 162 cm~"] },
  { q: "On a plan, 2 cm represents 7 m. A wall is 9 cm long on the plan. How long is the real wall?", m: 2, a: "31.5 m", w: ["1 cm represents 3.5 m", "~9 × 3.5~"] },
  { q: "On a plan, 1 cm represents 3 m. A patio is a rectangle 4 cm by 2 cm on the plan. (a) Work out the real area of the patio. (b) How many m² does 1 cm² on the plan represent?", m: 3, a: "(a) 72 m² (b) 9 m²", w: ["(a) ~12 m × 6 m~", "(b) ~3 × 3~"] },
  { q: "A lake has an area of 2 cm² on a map with scale 1 : 50 000. Work out its real area in km².", m: 2, a: "0.5 km²", w: ["1 cm represents 0.5 km", "1 cm² represents ~0.5 × 0.5 = 0.25 km²~", "~2 × 0.25~"] }
]);
})();
