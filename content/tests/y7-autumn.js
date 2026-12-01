// Year 7 Autumn: end of topic tests for every lesson after Number sense.
// Each test covers every Sparx learning point for every code in the lesson, with our own numbers,
// then a Stretch and challenge box built from the Sparx "deepen" ideas for that lesson.
// m = marks, parts = (a), (b) ..., line = a list of numbers on its own line. Style guide: docs/worksheet-style.md
window.TESTS = window.TESTS || {};
(() => {
const TESTS = window.TESTS;
const { nline, thermo, column, machine, clock, clocks, cal, jug, dial, ruler, side, shp } = window.Y7D;
const { cards, tbl } = window.D;
const { digits, pyramid, balance } = window.TD;
const intro = "Answer every question. Show your working. The marks for each question are in brackets.";
const ansNote = "Marks are in brackets. Check each question you got wrong against the worksheet for that topic.";
const S = (title, sections, ext) => ({ title: title + " – End of Topic Test", intro, ansNote, sections, ext: { name: "Stretch and challenge", prefix: "S", qs: ext } });

// ---------- Adding and subtracting: M928, M429, M347, M152 ----------
TESTS["y7-adding-subtracting"] = S("Adding and Subtracting", [
  { name: "Section A – Adding", qs: [
    { q: "Work out ~4132 + 2645~", m: 1, a: "6777" },
    { q: "Work out ~1427 + 65~", m: 1, a: "1492", w: ["Line up the ones: 7 + 5 = 12, write 2 carry 1", "2 + 6 + 1 = 9"] },
    { q: "Amir ran 1250 m on Monday, 875 m on Tuesday and 2340 m on Wednesday. How far did he run altogether?", m: 2, a: "4465 m", w: ["~1250 + 875 + 2340~", "Ones: 0 + 5 + 0 = 5", "Tens: 5 + 7 + 4 = 16, write 6 carry 1", "Hundreds: 2 + 8 + 3 + 1 = 14, write 4 carry 1", "Thousands: 1 + 2 + 1 = 4"] },
    { q: "Work out ~368 + 479 + 285~", m: 2, a: "1132", w: ["Ones: 8 + 9 + 5 = 22, write 2 carry 2", "Tens: 6 + 7 + 8 + 2 = 23, write 3 carry 2", "Hundreds: 3 + 4 + 2 + 2 = 11"] },
    { q: "Work out ~3.42 + 5.31~", m: 1, a: "8.73" },
    { q: "Work out ~4.68 + 2.57~", m: 1, a: "7.25", w: ["Hundredths: 8 + 7 = 15, write 5 carry 1", "Tenths: 6 + 5 + 1 = 12, write 2 carry 1", "Ones: 4 + 2 + 1 = 7"] },
    { q: "A book costs £7.85 and a bag costs £12. How much do they cost altogether?", m: 1, a: "£19.85", w: ["~12.00 + 7.85~"] },
    { q: "The table shows the prices in a shop. Ali buys a pen, a ruler and a notebook. How much does he spend?", svg: tbl([["Item", "Price"], ["Pen", "£1.75"], ["Ruler", "£0.90"], ["Notebook", "£2.68"], ["Glue", "£1.40"]], "Price list. Pen £1.75, ruler £0.90, notebook £2.68, glue £1.40.", 110), m: 2, a: "£5.33", w: ["~1.75 + 0.90 + 2.68~", "Hundredths: 5 + 0 + 8 = 13, write 3 carry 1", "Tenths: 7 + 9 + 6 + 1 = 23, write 3 carry 2", "Ones: 1 + 0 + 2 + 2 = 5"] },
    { q: "Work out ~27 + 8.86 + 4.79~", m: 2, a: "40.65", w: ["Write 27 as 27.00 and line up the decimal points", "Hundredths: 6 + 9 = 15, write 5 carry 1", "Tenths: 8 + 7 + 1 = 16, write 6 carry 1", "Ones: 7 + 8 + 4 + 1 = 20, write 0 carry 2", "Tens: 2 + 2 = 4"] }
  ] },
  { name: "Section B – Subtracting", qs: [
    { q: "Work out ~587 − 43~", m: 1, a: "544" },
    { q: "Work out ~652 − 38~", m: 1, a: "614", w: ["2 − 8 won't go: exchange 1 ten, 12 − 8 = 4", "4 − 3 = 1, 6 − 0 = 6"] },
    { q: "Subtract 76 from 943.", m: 1, a: "867", w: ["~943 − 76~ (the bigger number goes on top)"] },
    { q: "Sam has £503. He spends £178. How much does he have left?", m: 2, a: "£325", w: ["~503 − 178~", "3 − 8 won't go and there are no tens, so exchange from the hundreds: 503 = 4 hundreds, 9 tens, 13 ones", "13 − 8 = 5, 9 − 7 = 2, 4 − 1 = 3"] },
    { q: "Find the difference between 4006 and 2748.", m: 2, a: "1258", w: ["~4006 − 2748~", "Exchange across the zeros: 4006 = 3 thousands, 9 hundreds, 9 tens, 16 ones", "16 − 8 = 8, 9 − 4 = 5, 9 − 7 = 2, 3 − 2 = 1"] },
    { q: "Work out ~8.76 − 3.42~", m: 1, a: "5.34" },
    { q: "A jacket costs £18.75 in one shop and £12.48 in another. What is the difference in price?", m: 1, a: "£6.27", w: ["~18.75 − 12.48~"] },
    { q: "A plank is 3.4 m long. Ella cuts 1.65 m off it. How long is the plank now?", m: 2, a: "1.75 m", w: ["~3.40 − 1.65~ (write 3.4 as 3.40)", "0 − 5: exchange, 10 − 5 = 5", "3 − 6: exchange, 13 − 6 = 7", "2 − 1 = 1"] },
    { q: "Subtract 2.6 from 7.43", m: 1, a: "4.83", w: ["~7.43 − 2.60~"] },
    { q: "Work out ~20 − 7.36~", m: 2, a: "12.64", w: ["~20.00 − 7.36~", "Exchange across the zeros from the tens: 20.00 = 1 ten, 9 ones, 9 tenths, 10 hundredths"] }
  ] },
  { name: "Section C – Problem solving", qs: [
    { q: "Work out the perimeter of the triangle.", svg: shp({ pts: [[0, 4.42], [12, 4.42], [3.76, 0]], u: 26, labs: ["12 cm", "9.35 cm", "5.8 cm"] }, "Triangle with sides 12 cm, 9.35 cm and 5.8 cm."), m: 2, a: "27.15 cm", w: ["~12.00 + 9.35 + 5.80~"] },
    { q: "The scales balance. What is the missing mass?", svg: balance(["47 kg", "26 kg"], ["38 kg", "?"], "Balanced scales. Left pan: 47 kg and 26 kg. Right pan: 38 kg and a missing mass."), m: 2, a: "35 kg", w: ["Left side: 47 + 26 = 73 kg", "73 − 38 = 35"] },
    { q: "Spot the mistake. Jo writes:", lines: ["6.4 + 2.35 = 2.99"], after: "Explain Jo's mistake, then write the correct answer.", m: 2, a: "8.75", w: ["Jo did not line up the decimal points (she worked out 0.64 + 2.35)", "~6.40 + 2.35 = 8.75~"] },
    { q: "Spot the mistake. Kai writes:", lines: ["602 − 245 = 443"], after: "Explain Kai's mistake, then write the correct answer.", m: 2, a: "357", w: ["Kai took the smaller digit from the bigger one in each column", "He should exchange: 2 − 5 needs an exchange from the hundreds and tens", "~602 − 245 = 357~"] }
  ] }
], [
  { q: "The letters A and B stand for missing digits. Find A and B.", svg: column({ nums: ["3A7", "25B"], op: "+", ans: "624" }, "Column addition: 3 A 7 plus 2 5 B equals 6 2 4."), m: 2, a: "A = 6, B = 7", w: ["Ones: 7 + B ends in 4, so B = 7 (7 + 7 = 14, carry 1)", "Tens: A + 5 + 1 ends in 2, so A = 6 (6 + 5 + 1 = 12, carry 1)", "Check: ~367 + 257 = 624~"] },
  { q: "What number has been subtracted from 72.58 to get 39.6?", m: 2, a: "32.98", w: ["~72.58 − 39.60~"] },
  { q: "Find the missing number: ~548.3 + □ = 612~", m: 2, a: "63.7", w: ["~612.0 − 548.3~"] },
  { q: "Three items cost £36, £9.47 and 85p. What is the total cost?", m: 2, a: "£46.32", w: ["85p = £0.85", "~36.00 + 9.47 + 0.85~"] },
  { q: "Work out ~9000 − 64~", m: 1, a: "8936" },
  { q: "Work out fifty-three point eight plus twenty-six point five.", m: 1, a: "80.3", w: ["~53.8 + 26.5~"] }
]);

// ---------- Multiplying: M113, M911, M187, M803 ----------
TESTS["y7-multiplying"] = S("Multiplying", [
  { name: "Section A – Powers of ten and place value", qs: [
    { q: "Work out", cols: 2, parts: ["~46 × 10~", "~46 × 100~"], m: 2, a: "(a) 460 (b) 4600" },
    { q: "Work out", cols: 2, parts: ["~3700 ÷ 10~", "~3700 ÷ 100~"], m: 2, a: "(a) 370 (b) 37" },
    { q: "Work out", cols: 2, parts: ["~2.83 × 100~", "~0.56 × 1000~"], m: 2, a: "(a) 283 (b) 560" },
    { q: "Work out", cols: 2, parts: ["~64.5 ÷ 100~", "~8.2 ÷ 1000~"], m: 2, a: "(a) 0.645 (b) 0.0082" },
    { q: "Which of these gives the same answer as ~72 × 0.1~?", line: "72 ÷ 10   72 × 10   72 ÷ 100   72 ÷ 0.1", m: 1, a: "72 ÷ 10", w: ["Multiplying by 0.1 is the same as dividing by 10: both give 7.2"] },
    { q: "Work out", cols: 2, parts: ["~7 × 300~", "~40 × 60~"], m: 2, a: "(a) 2100 (b) 2400", w: ["(a) 7 × 3 = 21, then × 100", "(b) 4 × 6 = 24, then × 100"] },
    { q: "Stickers cost 40p each. How much do 300 stickers cost? Give your answer in pounds.", m: 2, a: "£120", w: ["300 × 40 = 12 000p", "12 000 ÷ 100 = £120"] },
    { q: "Work out ~6 × 0.4~", m: 1, a: "2.4", w: ["6 × 4 = 24, then ÷ 10"] },
    { q: "Use ~23 × 4 = 92~ to work out ~2.3 × 0.4~", m: 1, a: "0.92", w: ["2.3 is 23 ÷ 10 and 0.4 is 4 ÷ 10", "92 ÷ 100 = 0.92"] }
  ] },
  { name: "Section B – Written methods", qs: [
    { q: "Work out ~68 × 7~", m: 1, a: "476" },
    { q: "Work out ~4086 × 3~", m: 1, a: "12 258" },
    { q: "Work out ~47 × 36~", m: 2, a: "1692", w: ["47 × 6 = 282", "47 × 30 = 1410", "282 + 1410 = 1692"] },
    { q: "A school buys 125 calculators at £18 each. What is the total cost?", m: 2, a: "£2250", w: ["125 × 8 = 1000", "125 × 10 = 1250", "1000 + 1250 = 2250"] },
    { q: "Pens cost 85p each. How much do 36 pens cost? Give your answer in pounds.", m: 2, a: "£30.60", w: ["36 × 85 = 3060p", "3060p = £30.60 (keep the zero: money has 2 decimal places)"] },
    { q: "Work out ~9 × 0.6~", m: 1, a: "5.4" },
    { q: "Work out ~23 × 4.6~", m: 2, a: "105.8", w: ["23 × 46 = 1058", "1 decimal place in the question, so 105.8"] },
    { q: "Work out ~0.7 × 0.8~", m: 1, a: "0.56", w: ["7 × 8 = 56, and 2 decimal places"] },
    { q: "Work out ~3.4 × 2.7~", m: 2, a: "9.18", w: ["34 × 27 = 918", "2 decimal places in the question, so 9.18"] },
    { q: "Cinema tickets cost £12.75 each. How much do 6 tickets cost?", m: 2, a: "£76.50", w: ["1275 × 6 = 7650", "2 decimal places: 76.50"] }
  ] },
  { name: "Section C – Problem solving", qs: [
    { q: "Work out the area of the rectangle.", svg: shp({ pts: [[0, 0], [7.6, 0], [7.6, 5.2], [0, 5.2]], u: 26, labs: ["38 cm", "26 cm", null, null], ra: true }, "Rectangle 38 cm long and 26 cm wide."), m: 2, a: "988 cm²", w: ["38 × 26", "38 × 6 = 228 and 38 × 20 = 760", "228 + 760 = 988"] },
    { q: "Bus tickets cost £2.35 each. Jodie buys 12 tickets. How much change does she get from £30?", m: 2, a: "£1.80", w: ["12 × 2.35 = 28.20", "30.00 − 28.20 = 1.80"] },
    { q: "Spot the mistake. Rosa writes:", lines: ["0.3 × 0.2 = 0.6"], after: "Explain Rosa's mistake, then write the correct answer.", m: 2, a: "0.06", w: ["3 × 2 = 6, but there are 2 decimal places in the question, so 2 in the answer"] },
    { q: "Spot the mistake. Theo works out 46 × 23 like this:", lines: ["46 × 3 = 138", "46 × 2 = 92", "138 + 92 = 230"], after: "Explain Theo's mistake, then write the correct answer.", m: 2, a: "1058", w: ["The 2 in 23 means 20, so he should work out 46 × 20 = 920", "138 + 920 = 1058"] }
  ] }
], [
  { q: "What number is 100 times bigger than 0.47?", m: 1, a: "47" },
  { q: "Find the missing numbers.", cols: 2, parts: ["~□ × 100 = 293~", "~□ ÷ 10 = 0.06~"], m: 2, a: "(a) 2.93 (b) 0.6", w: ["(a) 293 ÷ 100", "(b) 0.06 × 10"] },
  { q: "Use ~54 × 37 = 1998~ to work out", cols: 2, parts: ["~5.4 × 3700~", "~0.54 × 0.37~"], m: 2, a: "(a) 19 980 (b) 0.1998", w: ["(a) 5.4 is 54 ÷ 10 and 3700 is 37 × 100, so 1998 × 10", "(b) 0.54 is 54 ÷ 100 and 0.37 is 37 ÷ 100, so 1998 ÷ 10 000"] },
  { q: "Work out the number that is halfway between ~24 × 31~ and ~36 × 19~", m: 2, a: "714", w: ["24 × 31 = 744 and 36 × 19 = 684", "(744 + 684) ÷ 2 = 1428 ÷ 2"] },
  { q: "6 friends go paintballing. They each buy 250 paintballs. Paintballs cost £6.40 for 100. Work out the total cost.", m: 2, a: "£96", w: ["6 × 250 = 1500 paintballs", "1500 is 15 lots of 100", "15 × 6.40 = 96"] },
  { q: "What is the largest number you can make by multiplying two different two-digit whole numbers?", m: 2, a: "9702", w: ["The two largest different two-digit numbers are 99 and 98", "99 × 98 = 9702"] }
]);

// ---------- Dividing: M462, M354, M873, M262, M491 ----------
TESTS["y7-dividing"] = S("Dividing", [
  { name: "Section A – Dividing integers", qs: [
    { q: "Work out", cols: 2, parts: ["~56 ÷ 8~", "~72 ÷ 9~"], m: 2, a: "(a) 7 (b) 8" },
    { q: "45 sweets are put into bags of 7. How many bags are filled? How many sweets are left over?", m: 2, a: "6 bags, 3 sweets left over", w: ["7 × 6 = 42", "45 − 42 = 3"] },
    { q: "Use ~24 × 15 = 360~ to work out ~360 ÷ 24~", m: 1, a: "15", w: ["Division is the inverse of multiplication"] },
    { q: "Work out ~684 ÷ 2~", m: 1, a: "342" },
    { q: "Work out ~756 ÷ 3~", m: 1, a: "252", w: ["7 ÷ 3 = 2 r 1, carry the 1", "15 ÷ 3 = 5, 6 ÷ 3 = 2"] },
    { q: "Work out ~952 ÷ 4~", m: 1, a: "238", w: ["9 ÷ 4 = 2 r 1, 15 ÷ 4 = 3 r 3, 32 ÷ 4 = 8"] },
    { q: "245 children are split into 7 equal teams. How many children are in each team?", m: 2, a: "35", w: ["2 ÷ 7 = 0 r 2, carry the 2", "24 ÷ 7 = 3 r 3, 35 ÷ 7 = 5"] },
    { q: "Work out ~2964 ÷ 13~", m: 2, a: "228", w: ["29 ÷ 13 = 2 r 3", "36 ÷ 13 = 2 r 10", "104 ÷ 13 = 8"] }
  ] },
  { name: "Section B – Remainders and decimals", qs: [
    { q: "100 eggs are packed into boxes of 6. How many boxes are filled? How many eggs are left over?", m: 2, a: "16 boxes, 4 eggs left over", w: ["6 × 16 = 96", "100 − 96 = 4"] },
    { q: "Work out ~437 ÷ 6~. Give your answer with a remainder.", m: 1, a: "72 r 5" },
    { q: "230 people are going on a trip. Each coach holds 52 people. How many coaches are needed?", m: 2, a: "5 coaches", w: ["230 ÷ 52 = 4 r 22", "4 coaches leave 22 people behind, so round up"] },
    { q: "Work out ~9.36 ÷ 4~", m: 1, a: "2.34" },
    { q: "Work out ~2.45 ÷ 7~", m: 1, a: "0.35", w: ["2 ÷ 7 = 0 r 2, so the answer starts 0.", "24 ÷ 7 = 3 r 3, 35 ÷ 7 = 5"] },
    { q: "3.6 kg of flour is shared equally into 8 bags. How much flour is in each bag?", m: 2, a: "0.45 kg", w: ["3 ÷ 8 = 0 r 3", "36 ÷ 8 = 4 r 4", "40 ÷ 8 = 5 (add a zero: 3.60)"] },
    { q: "Work out ~27 ÷ 4~. Give your answer as a decimal.", m: 1, a: "6.75", w: ["~27.00 ÷ 4~"] },
    { q: "Work out ~5.7 ÷ 6~", m: 2, a: "0.95", w: ["~5.70 ÷ 6~", "5 ÷ 6 = 0 r 5, 57 ÷ 6 = 9 r 3, 30 ÷ 6 = 5"] },
    { q: "Work out ~42 ÷ 0.6~", m: 1, a: "70", w: ["Multiply both by 10: ~420 ÷ 6~"] },
    { q: "Work out ~1.44 ÷ 0.3~", m: 2, a: "4.8", w: ["Multiply both by 10: ~14.4 ÷ 3~"] },
    { q: "Work out ~8.75 ÷ 1.25~", m: 2, a: "7", w: ["Multiply both by 100: ~875 ÷ 125~"] }
  ] },
  { name: "Section C – Problem solving", qs: [
    { q: "One jumper costs £14. How many jumpers can be bought with £250?", m: 2, a: "17 jumpers", w: ["250 ÷ 14 = 17 r 12", "There is not enough money left for an 18th jumper, so round down"] },
    { q: "A bun tray holds 12 buns. The tray weighs 524 g when full and 32 g when empty. What is the mass of each bun?", m: 2, a: "41 g", w: ["524 − 32 = 492 g of buns", "492 ÷ 12 = 41"] },
    { q: "Spot the mistake. Nadia writes:", lines: ["4.8 ÷ 0.4 = 1.2"], after: "Explain Nadia's mistake, then write the correct answer.", m: 2, a: "12", w: ["Multiply both numbers by 10 first: ~48 ÷ 4 = 12~", "Dividing by a number less than 1 makes the answer bigger"] },
    { q: "Spot the mistake. Leo writes:", lines: ["817 ÷ 4 = 24 r 1"], after: "Explain Leo's mistake, then write the correct answer.", m: 2, a: "204 r 1", w: ["8 ÷ 4 = 2, then 1 ÷ 4 = 0 r 1: Leo missed the 0 in the tens", "17 ÷ 4 = 4 r 1"] }
  ] }
], [
  { q: "Find the missing number: ~576 ÷ □ = 18~", m: 1, a: "32", w: ["~576 ÷ 18 = 32~"] },
  { q: "Use ~600 ÷ 24 = 25~ to find the missing numbers.", cols: 2, parts: ["~600 ÷ □ = 50~", "~6000 ÷ 24 = □~"], m: 2, a: "(a) 12 (b) 250", w: ["(a) Halving the number you divide by doubles the answer", "(b) 6000 is 10 times 600"] },
  { q: "851 divides exactly by 37, giving 23. What is the remainder when 849 is divided by 37?", m: 2, a: "35", w: ["849 is 2 less than 851", "So 849 = 37 × 22 + 35"] },
  { q: "A bakery makes 1080 biscuits. They are put into 18 small packets and 12 large packets, with none left over. Each small packet holds 30 biscuits. How many biscuits are in each large packet?", m: 2, a: "45", w: ["18 × 30 = 540", "1080 − 540 = 540", "540 ÷ 12 = 45"] },
  { q: "Louie has 6.4 kg of coffee. He fills packets that each hold 300 g. How many full packets can he make?", m: 2, a: "21", w: ["6.4 kg = 6400 g", "6400 ÷ 300 = 21 r 100"] },
  { q: "(a) Work out ~1 ÷ 8~ as a decimal. (b) Use your answer to write {3/8} as a decimal.", m: 2, a: "(a) 0.125 (b) 0.375", w: ["(b) {3/8} = 3 × 0.125"] }
]);

// ---------- Calculating with negative numbers: M106, M288 ----------
TESTS["y7-negative-numbers"] = S("Calculating with Negative Numbers", [
  { name: "Section A – Adding and subtracting", qs: [
    { q: "The thermometer shows the temperature at noon. By midnight the temperature has fallen by 9°C. What is the temperature at midnight?", svg: thermo({ min: -10, max: 10, step: 5, u: 9, reading: 4 }, "Thermometer from −10 to 10 degrees Celsius showing 4."), m: 1, a: "−5°C", w: ["~4 − 9 = −5~"] },
    { q: "The temperature is −6°C. It rises by 11°C. What is the new temperature?", m: 1, a: "5°C", w: ["~−6 + 11 = 5~"] },
    { q: "Use the number line to work out", svg: nline({ min: -10, max: 2, step: 1, u: 40, labels: "all" }, "Number line from −10 to 2."), cols: 3, parts: ["~−8 + 3~", "~−2 − 6~", "~−4 − (−1)~"], m: 3, a: "(a) −5 (b) −8 (c) −3", w: ["(b) Start at −2 and count back 6", "(c) Subtracting a negative is the same as adding: ~−4 + 1~"] },
    { q: "Find the missing numbers.", cols: 2, parts: ["~−7 + □ = −2~", "~□ − 6 = −9~"], m: 2, a: "(a) 5 (b) −3", w: ["(a) From −7 to −2 is 5 to the right", "(b) ~−9 + 6 = −3~"] }
  ] },
  { name: "Section B – Multiplying and dividing", qs: [
    { q: "Work out", cols: 3, parts: ["~−6 × 4~", "~−7 × −3~", "~5 × −9~"], m: 3, a: "(a) −24 (b) 21 (c) −45", w: ["Signs the same: positive. Signs different: negative."] },
    { q: "Work out", cols: 3, parts: ["~−36 ÷ 9~", "~−48 ÷ −6~", "~56 ÷ −8~"], m: 3, a: "(a) −4 (b) 8 (c) −7" },
    { q: "Work out", cols: 2, parts: ["~(−5)²~", "~(−9)²~"], m: 2, a: "(a) 25 (b) 81", w: ["(a) ~−5 × −5~"] },
    { q: "Work out the output of the function machine.", svg: machine(["× −4", "− 5"], "−3", "?", "Function machine: input −3, multiply by −4, subtract 5, output unknown."), m: 2, a: "7", w: ["~−3 × −4 = 12~", "~12 − 5 = 7~"] },
    { q: "Work out the output of the function machine.", svg: machine(["÷ −2", "+ 8"], "6", "?", "Function machine: input 6, divide by −2, add 8, output unknown."), m: 1, a: "5", w: ["~6 ÷ −2 = −3~", "~−3 + 8 = 5~"] }
  ] },
  { name: "Section C – Problem solving", qs: [
    { q: "At midnight the temperature in a town was −7°C. At midday it was 6°C. By how many degrees did the temperature rise?", m: 2, a: "13°C", w: ["~6 − (−7) = 6 + 7 = 13~"] },
    { q: "Spot the mistake. Ava writes:", lines: ["−4 − 3 = −1"], after: "Explain Ava's mistake, then write the correct answer.", m: 2, a: "−7", w: ["Start at −4 and count back 3 more: you go further below zero", "Ava counted forwards instead"] },
    { q: "Spot the mistake. Ben writes:", lines: ["(−6)² = −36"], after: "Explain Ben's mistake, then write the correct answer.", m: 2, a: "36", w: ["~(−6)² = −6 × −6~", "A negative times a negative is positive"] }
  ] }
], [
  { q: "Work out", cols: 3, parts: ["~1 − 5 − 3~", "~38 − 75~", "~−4.6 + 2.9~"], m: 3, a: "(a) −7 (b) −37 (c) −1.7", w: ["(b) 75 − 38 = 37, and the answer is below zero", "(c) 4.6 − 2.9 = 1.7, and the answer is below zero"] },
  { q: "Find the missing step in the function machine.", svg: machine(["× ?", "× −3"], "−2", "−30", "Function machine: input −2, multiply by a missing number, multiply by −3, output −30."), m: 2, a: "× −5", w: ["Work backwards: ~−30 ÷ −3 = 10~", "~−2 × □ = 10~, so the number is −5"] },
  { q: "Two numbers multiply to make −28 and add to make 3. What are the two numbers?", m: 2, a: "7 and −4", w: ["Pairs that make −28: 1 and −28, 2 and −14, 4 and −7, 7 and −4, ...", "~7 + (−4) = 3~"] },
  { q: "Work out the range of these numbers.", line: "−4.8   3.5   −7.2   6.1   0.4", m: 2, a: "13.3", w: ["Largest − smallest = ~6.1 − (−7.2)~", "~6.1 + 7.2 = 13.3~"] },
  { q: "Max says, \"When you subtract a number from 5, the answer is never more than 5.\" Give an example to show that Max is wrong.", m: 2, a: "For example ~5 − (−2) = 7~", w: ["Subtracting a negative number gives an answer bigger than 5"] },
  { q: "A sequence starts 23, 15, 7, ... Each term is 8 less than the one before. Find the next three terms.", m: 2, a: "−1, −9, −17" }
]);

// ---------- Order of operations: M135, M521, M952, M409 ----------
TESTS["y7-order-of-operations"] = S("Order of Operations", [
  { name: "Section A – Powers and roots", qs: [
    { q: "Write ~7 × 7 × 7 × 7~ in index form.", m: 1, a: "7⁴" },
    { q: "Work out", cols: 2, parts: ["~2⁵~", "~9¹~"], m: 2, a: "(a) 32 (b) 9", w: ["(a) ~2 × 2 × 2 × 2 × 2~", "(b) Any number to the power 1 is itself"] },
    { q: "Work out ~(−4)²~", m: 1, a: "16" },
    { q: "Work out", cols: 2, parts: ["the square root of 81", "the cube root of 64"], m: 2, a: "(a) 9 (b) 4", w: ["(a) ~9 × 9 = 81~", "(b) ~4 × 4 × 4 = 64~"] }
  ] },
  { name: "Section B – Order of operations", qs: [
    { q: "Work out ~15 − 6 + 4~", m: 1, a: "13", w: ["Same priority: work left to right"] },
    { q: "Work out ~24 ÷ 4 × 3~", m: 1, a: "18", w: ["Same priority: left to right, ~6 × 3~"] },
    { q: "Work out ~20 − 3 × 4~", m: 1, a: "8", w: ["Multiply first: ~20 − 12~"] },
    { q: "Work out ~30 − 12 ÷ 3 × 2~", m: 1, a: "22", w: ["~12 ÷ 3 × 2 = 8~", "~30 − 8 = 22~"] },
    { q: "Work out ~18 ÷ 3 + 2 × 5 − 4~", m: 1, a: "12", w: ["~6 + 10 − 4~"] },
    { q: "Work out ~(9 − 4) × 6~", m: 1, a: "30" },
    { q: "Work out ~(3 + 2 × 4) × 2~", m: 1, a: "22", w: ["Inside the brackets, multiply first: ~3 + 8 = 11~"] },
    { q: "Work out ~5 × 3²~", m: 1, a: "45", w: ["Indices first: ~5 × 9~"] },
    { q: "Work out ~(1 + 3)²~", m: 1, a: "16", w: ["Brackets first: ~4² = 16~"] },
    { q: "Work out ~2 × (7 − 4)² + 3³~", m: 2, a: "45", w: ["Brackets: ~(7 − 4) = 3~", "Indices: ~3² = 9~ and ~3³ = 27~", "~2 × 9 + 27 = 18 + 27~"] }
  ] },
  { name: "Section C – Commutative and associative laws", qs: [
    { q: "~386 + 247 = 633~. Write down the answer to ~247 + 386~", m: 1, a: "633", w: ["Addition is commutative: the order does not matter"] },
    { q: "Fill in the gaps.", cols: 2, parts: ["~7 × 6 = 6 × □~", "~9 × □ = 4 × 9~"], m: 2, a: "(a) 7 (b) 4" },
    { q: "Is ~12 − 5~ the same as ~5 − 12~? Explain your answer.", m: 1, a: "No", w: ["~12 − 5 = 7~ but ~5 − 12 = −7~", "Subtraction is not commutative"] },
    { q: "Is ~20 ÷ 5~ the same as ~5 ÷ 20~? Explain your answer.", m: 1, a: "No", w: ["~20 ÷ 5 = 4~ but ~5 ÷ 20 = 0.25~", "Division is not commutative"] },
    { q: "Work out", cols: 2, parts: ["~(18 + 7) + 3~", "~18 + (7 + 3)~"], m: 2, a: "(a) 28 (b) 28", w: ["Addition is associative: you can group it either way"] },
    { q: "~(6 × 5) × 4 = 120~. Write down the answer to ~6 × (5 × 4)~", m: 1, a: "120" },
    { q: "Show that ~(20 − 8) − 2~ is not the same as ~20 − (8 − 2)~", m: 2, a: "10 is not the same as 14", w: ["~(20 − 8) − 2 = 12 − 2 = 10~", "~20 − (8 − 2) = 20 − 6 = 14~", "Subtraction is not associative"] },
    { q: "Show that ~(48 ÷ 4) ÷ 2~ is not the same as ~48 ÷ (4 ÷ 2)~", m: 2, a: "6 is not the same as 24", w: ["~(48 ÷ 4) ÷ 2 = 12 ÷ 2 = 6~", "~48 ÷ (4 ÷ 2) = 48 ÷ 2 = 24~"] }
  ] },
  { name: "Section D – Spot the mistake", qs: [
    { q: "Mia writes:", lines: ["6 + 4 × 3 = 10 × 3 = 30"], after: "Explain Mia's mistake, then write the correct answer.", m: 2, a: "18", w: ["Multiply before adding: ~4 × 3 = 12~", "~6 + 12 = 18~"] },
    { q: "Omar writes:", lines: ["3 × 4² = 12² = 144"], after: "Explain Omar's mistake, then write the correct answer.", m: 2, a: "48", w: ["Indices come before multiplying: ~4² = 16~", "~3 × 16 = 48~"] }
  ] }
], [
  { q: "Work out", cols: 2, parts: ["~(3 − 9)²~", "~0.3²~"], m: 2, a: "(a) 36 (b) 0.09", w: ["(a) ~(−6)² = 36~", "(b) ~0.3 × 0.3 = 0.09~"] },
  { q: "Add one pair of brackets to make this true: ~3 + 5 × 4 − 2 = 30~", m: 2, a: "~(3 + 5) × 4 − 2 = 30~", w: ["~8 × 4 − 2 = 32 − 2 = 30~"] },
  { q: "Put the numbers 7, 4 and 3 in the boxes to make the calculation correct: ~□ + □ × □ = 19~", m: 2, a: "~7 + 4 × 3 = 19~", w: ["~4 × 3 = 12~ and ~7 + 12 = 19~ (or ~7 + 3 × 4~)"] },
  { q: "One square root of 1225 is 35. What is the other square root of 1225?", m: 1, a: "−35", w: ["~(−35)² = 1225~ too"] },
  { q: "The square root of 60 lies between two whole numbers next to each other. What are they?", m: 2, a: "7 and 8", w: ["~7² = 49~ and ~8² = 64~", "60 is between 49 and 64"] },
  { q: "Find the missing number: ~9 + □ × 6 = 63~", m: 2, a: "9", w: ["~□ × 6 = 63 − 9 = 54~", "~54 ÷ 6 = 9~"] },
  { q: "Use ~111 = 3 × 37~ to work out ~37 × 12~", m: 2, a: "444", w: ["~37 × 12 = 37 × 3 × 4~", "~= 111 × 4 = 444~"] }
]);

// ---------- Expressions: M813, M830, M795, M531, M949 ----------
TESTS["y7-expressions"] = S("Expressions", [
  { name: "Section A – Notation and terminology", qs: [
    { q: "Write each of these in its simplest form.", cols: 2, parts: ["~a × 7~", "~m ÷ 4~"], m: 2, a: "(a) 7a (b) {m/4}", w: ["Write the number first and leave out the × sign", "Write division as a fraction"] },
    { q: "Write an expression for", cols: 2, parts: ["5 less than n", "y more than 8"], m: 2, a: "(a) n − 5 (b) 8 + y (or y + 8)" },
    { q: "Simplify ~3a × 5b~", m: 1, a: "15ab", w: ["~3 × 5 = 15~ and ~a × b = ab~"] },
    { q: "Simplify ~2p × 3q × 4r~", m: 1, a: "24pqr" },
    { q: "Pens cost p pence each. A ruler costs 40p. Write an expression for the cost, in pence, of 6 pens and a ruler.", m: 1, a: "6p + 40" },
    { q: "Look at the expression ~5x + 3y − 7~", parts: ["Write down the variables.", "Write down the terms.", "Write down the coefficient of y."], m: 3, a: "(a) x and y (b) 5x, 3y and −7 (c) 3" },
    { q: "Is each of these an expression, an equation or an inequality?", cols: 3, parts: ["~4x + 2~", "~3y − 1 = 11~", "~2n > 9~"], m: 3, a: "(a) expression (b) equation (c) inequality" }
  ] },
  { name: "Section B – Simplifying", qs: [
    { q: "Simplify ~4a + 3a + a~", m: 1, a: "8a", w: ["a means 1a"] },
    { q: "Simplify ~9m − 4m~", m: 1, a: "5m" },
    { q: "Simplify ~6x + 5 + 2x − 3~", m: 1, a: "8x + 2" },
    { q: "Simplify ~3k − 7k + 2~", m: 1, a: "−4k + 2 (or 2 − 4k)" },
    { q: "Simplify ~4a + 3b + 2a + 5b~", m: 1, a: "6a + 8b" },
    { q: "Simplify ~5x + 2y + 3x + 6~", m: 1, a: "8x + 2y + 6" },
    { q: "Simplify ~7p + 4q − 2p − 6q~", m: 1, a: "5p − 2q" },
    { q: "Simplify ~8a + 3b − 2 − 5a + b + 9~", m: 2, a: "3a + 4b + 7", w: ["a terms: ~8a − 5a = 3a~", "b terms: ~3b + b = 4b~", "Numbers: ~−2 + 9 = 7~"] },
    { q: "Simplify ~4x + 2y + 3z − 2y + x~", m: 1, a: "5x + 3z", w: ["~2y − 2y = 0~, so the y terms cancel"] },
    { q: "Simplify ~3x² + 5x²~", m: 1, a: "8x²" },
    { q: "Simplify ~6y² + 2y − 4y²~", m: 1, a: "2y² + 2y", w: ["y² and y are not like terms"] },
    { q: "Simplify ~5n² + 3n − 2 − n² + 4n + 7~", m: 2, a: "4n² + 7n + 5" },
    { q: "Simplify ~2a² + 3b² + 5a² − b²~", m: 1, a: "7a² + 2b²" },
    { q: "Simplify ~4xy + 3yx~", m: 1, a: "7xy", w: ["yx is the same as xy"] }
  ] },
  { name: "Section C – Problem solving", qs: [
    { q: "Write an expression for the perimeter of the triangle. Simplify your answer.", svg: shp({ pts: [[0, 3], [4, 3], [0, 0]], u: 44, labs: ["4y", "5y", "3y"], ra: [0] }, "Right-angled triangle with sides 3y, 4y and 5y."), m: 2, a: "12y", w: ["~3y + 4y + 5y~"] },
    { q: "Spot the mistake. Ruby writes:", lines: ["3a + 4b = 7ab"], after: "Explain Ruby's mistake.", m: 2, a: "3a + 4b cannot be simplified", w: ["3a and 4b are not like terms, so they cannot be added together"] },
    { q: "Spot the mistake. Dan writes:", lines: ["5x − 2x − x", "= 3x − x", "= 3"], after: "Explain Dan's mistake, then write the correct answer.", m: 2, a: "2x", w: ["~3x − x = 3x − 1x = 2x~", "Dan took away the x as well as the 1"] }
  ] }
], [
  { q: "Simplify ~4b² − 3b − 9b²~", m: 1, a: "−5b² − 3b" },
  { q: "Simplify ~5p − 3d − 5p + 3d~", m: 1, a: "0", w: ["~5p − 5p = 0~ and ~−3d + 3d = 0~"] },
  { q: "Simplify ~6cd + 4c² + 3c − 2dc + c² − d~", m: 2, a: "5c² + 4cd + 3c − d", w: ["dc is the same as cd: ~6cd − 2cd = 4cd~", "~4c² + c² = 5c²~"] },
  { q: "In this pyramid, each brick is the sum of the two bricks below it. What expression goes in the empty brick?", svg: pyramid("9h + 10", "5h + 3", "", "Addition pyramid. Top brick 9h + 10. Bottom left 5h + 3. Bottom right empty."), m: 2, a: "4h + 7", w: ["~(9h + 10) − (5h + 3)~", "~9h − 5h = 4h~ and ~10 − 3 = 7~"] },
  { q: "What goes in the box? ~3f × □ = 21fg~", m: 1, a: "7g" },
  { q: "Write down three different expressions that simplify to 10w.", m: 2, a: "For example 6w + 4w, 12w − 2w, 2 × 5w" },
  { q: "Is ~4x + 3y + 9~ fully simplified? Explain your answer.", m: 1, a: "Yes", w: ["There are no like terms to collect"] }
]);

// ---------- Substitution: M417, M327, M208, M979 ----------
TESTS["y7-substitution"] = S("Substitution", [
  { name: "Section A – Expressions", qs: [
    { q: "When x = 7, work out the value of", cols: 2, parts: ["~x + 12~", "~15 − x~"], m: 2, a: "(a) 19 (b) 8" },
    { q: "When y = 9, work out the value of", cols: 2, parts: ["~6y~", "~{y/3}~"], m: 2, a: "(a) 54 (b) 3" },
    { q: "When m = 8, work out the value of", cols: 4, parts: ["~m + 5~", "~m − 3~", "~4m~", "~{m/2}~"], m: 4, a: "(a) 13 (b) 5 (c) 32 (d) 4" },
    { q: "When a = 4, work out the value of", cols: 3, parts: ["~3a + 5~", "~7a − 6~", "~{a/2} + 9~"], m: 3, a: "(a) 17 (b) 22 (c) 11", w: ["(a) ~3 × 4 + 5~", "(b) ~7 × 4 − 6~", "(c) ~4 ÷ 2 + 9~"] },
    { q: "When n = 5, work out the value of", cols: 2, parts: ["~n²~", "~2n²~"], m: 2, a: "(a) 25 (b) 50", w: ["(b) Square first: ~2 × 25~"] },
    { q: "When x = 6, work out the value of ~3(x + 4)~", m: 1, a: "30", w: ["~3 × 10~"] }
  ] },
  { name: "Section B – Formulae", qs: [
    { q: "~P = 4s~. Work out P when s = 9", m: 1, a: "P = 36" },
    { q: "~A = lw~. Work out A when l = 8 and w = 6", m: 1, a: "A = 48" },
    { q: "~y = 3x + c~. Work out y when x = 5 and c = −4", m: 1, a: "y = 11", w: ["~15 + (−4) = 11~"] },
    { q: "~T = 4(r + 2.5)~. Work out T when r = 1.3", m: 2, a: "T = 15.2", w: ["~4 × 3.8~"] },
    { q: "~E = 2m² + 1~. Work out E when m = −3", m: 2, a: "E = 19", w: ["~(−3)² = 9~", "~2 × 9 + 1~"] },
    { q: "Pay = hours worked × 12. Work out the pay for 7 hours.", m: 1, a: "£84" },
    { q: "Area of a triangle = base × height ÷ 2. Work out the area when the base is 10 cm and the height is 7 cm.", m: 1, a: "35 cm²" },
    { q: "A taxi firm uses this rule: cost in pounds = 2 × number of miles + 5. Work out the cost of a 13 mile journey.", m: 2, a: "£31", w: ["~2 × 13 + 5~"] },
    { q: "The cost, C pounds, of a party for n children is ~C = 15n + 40~. Work out the cost for 12 children.", m: 2, a: "£220", w: ["~15 × 12 + 40 = 180 + 40~"] },
    { q: "The area of a trapezium is ~A = h(a + b) ÷ 2~. Work out A when a = 5, b = 9 and h = 4", m: 2, a: "A = 28", w: ["~4 × 14 ÷ 2~"] }
  ] },
  { name: "Section C – Spot the mistake", qs: [
    { q: "Lily works out ~2x²~ when x = 3:", lines: ["2 × 3 = 6", "6² = 36"], after: "Explain Lily's mistake, then write the correct answer.", m: 2, a: "18", w: ["Only x is squared: ~3² = 9~", "~2 × 9 = 18~"] },
    { q: "Sami works out ~a + 7~ when a = −2:", lines: ["−2 + 7 = −9"], after: "Explain Sami's mistake, then write the correct answer.", m: 2, a: "5", w: ["Start at −2 and count up 7"] }
  ] }
], [
  { q: "Work out", cols: 2, parts: ["~b + 3.7~ when b = 4.6", "~y + 2~ when y = −6"], m: 2, a: "(a) 8.3 (b) −4" },
  { q: "Work out the value of ~x² − 4x~ when x = −3", m: 2, a: "21", w: ["~(−3)² = 9~", "~−4 × −3 = 12~", "~9 + 12 = 21~"] },
  { q: "~θ = 3α + β~. Work out θ when α = 20 and β = −15", m: 2, a: "θ = 45", w: ["~60 + (−15)~"] },
  { q: "~y = 2x + 1~ and ~z = y²~. Work out z when x = 3", m: 2, a: "z = 49", w: ["~y = 7~", "~z = 7² = 49~"] },
  { q: "~a = 2b~ and b = 5. Work out the value of ~3a − b~", m: 2, a: "25", w: ["~a = 10~", "~30 − 5 = 25~"] },
  { q: "To change °C to °F you can use ~F = 1.8C + 32~. Which is warmer, 25°C or 80°F? Show your working.", m: 2, a: "80°F is warmer", w: ["~1.8 × 25 + 32 = 45 + 32 = 77~", "25°C = 77°F, which is less than 80°F"] }
]);

// ---------- Solving equations: M707, M634, M647 ----------
TESTS["y7-solving-equations-y7"] = S("Solving Equations", [
  { name: "Section A – One-step equations", note: "Solve each equation.", cols: 2, qs: [
    { q: "~x − 7 = 12~", m: 1, a: "x = 19" },
    { q: "~y + 9 = 23~", m: 1, a: "y = 14" },
    { q: "~6m = 42~", m: 1, a: "m = 7" },
    { q: "~{n/4} = 9~", m: 1, a: "n = 36" },
    { q: "~31 = p + 17~", m: 1, a: "p = 14" },
    { q: "~12 = 5k~", m: 1, a: "k = 2.4", w: ["~12 ÷ 5~"] },
    { q: "~8 + x = −3~", m: 1, a: "x = −11", w: ["~−3 − 8~"] },
    { q: "~{x/3} = −5~", m: 1, a: "x = −15", w: ["~−5 × 3~"] }
  ] },
  { name: "Section B – Two-step equations", note: "Solve each equation.", cols: 2, qs: [
    { q: "~3x − 4 = 17~", m: 2, a: "x = 7", w: ["~3x = 21~"] },
    { q: "~5x + 8 = 48~", m: 2, a: "x = 8", w: ["~5x = 40~"] },
    { q: "~22 = 4x − 6~", m: 2, a: "x = 7", w: ["~28 = 4x~"] },
    { q: "~19 = 3 + 5x~", m: 2, a: "x = 3.2", w: ["~16 = 5x~"] },
    { q: "~2x − 5 = −13~", m: 2, a: "x = −4", w: ["~2x = −8~"] },
    { q: "~30 − 4x = 10~", m: 2, a: "x = 5", w: ["~30 = 10 + 4x~", "~20 = 4x~"] },
    { q: "~{x/5} + 3 = 11~", m: 2, a: "x = 40", w: ["~{x/5} = 8~"] },
    { q: "~{x/4} − 6 = −2~", m: 2, a: "x = 16", w: ["~{x/4} = 4~"] },
    { q: "~9 = {x/2} − 4~", m: 2, a: "x = 26", w: ["~13 = {x/2}~"] },
    { q: "~15 − {x/3} = 8~", m: 2, a: "x = 21", w: ["~15 = 8 + {x/3}~", "~7 = {x/3}~"] },
    { q: "~{2x/5} + 1 = 9~", m: 2, a: "x = 20", w: ["~{2x/5} = 8~", "~2x = 40~"] }
  ] },
  { name: "Section C – Problem solving", qs: [
    { q: "The output of this function machine is 35. What is the input?", svg: machine(["× 4", "+ 7"], "?", "35", "Function machine: input unknown, multiply by 4, add 7, output 35."), m: 2, a: "7", w: ["~4x + 7 = 35~", "~4x = 28~"] },
    { q: "Spot the mistake. Jay solves ~3x + 5 = 26~:", lines: ["3x = 31", "x = 10.33"], after: "Explain Jay's mistake, then write the correct answer.", m: 2, a: "x = 7", w: ["Jay added 5 instead of subtracting it", "~3x = 26 − 5 = 21~"] },
    { q: "Spot the mistake. Erin solves ~{x/2} − 3 = 5~:", lines: ["{x/2} = 2", "x = 4"], after: "Explain Erin's mistake, then write the correct answer.", m: 2, a: "x = 16", w: ["Erin subtracted 3 instead of adding it", "~{x/2} = 8~, so ~x = 16~"] }
  ] }
], [
  { q: "Solve ~100d = 47~", m: 1, a: "d = 0.47" },
  { q: "Solve ~5c − 2.5 = 12.5~", m: 1, a: "c = 3", w: ["~5c = 15~"] },
  { q: "Solve ~12 = 2p + 3p + p~", m: 2, a: "p = 2", w: ["Simplify first: ~12 = 6p~"] },
  { q: "Solve ~{3h/2} + 15 = 27~", m: 2, a: "h = 8", w: ["~{3h/2} = 12~", "~3h = 24~"] },
  { q: "~f² = 49~. What two values can f have?", m: 2, a: "f = 7 or f = −7" },
  { q: "~y² + 11 = 47~. What values could y have?", m: 2, a: "y = 6 or y = −6", w: ["~y² = 36~"] },
  { q: "Find the values of a and b.", line: "15 = 9 + a      a + 4 = 3 + b", m: 2, a: "a = 6, b = 7", w: ["~a = 15 − 9 = 6~", "~6 + 4 = 10 = 3 + b~"] }
]);

// ---------- Time: M515, M892, M627, M963, M747 ----------
const bus = tbl([["Ash Street", "07:40", "08:25", "09:10"], ["Market", "07:58", "08:43", "09:28"], ["Library", "08:16", "09:01", "09:46"], ["Leisure Centre", "08:31", "09:16", "10:01"]], "Bus timetable. Ash Street 07:40, 08:25, 09:10. Market 07:58, 08:43, 09:28. Library 08:16, 09:01, 09:46. Leisure Centre 08:31, 09:16, 10:01.", [150, 80, 80, 80]);
TESTS["y7-time"] = S("Time", [
  { name: "Section A – Converting units of time", qs: [
    { q: "Change to minutes.", cols: 2, parts: ["4 hours", "3 hours 25 minutes"], m: 2, a: "(a) 240 minutes (b) 205 minutes", w: ["(b) ~3 × 60 + 25~"] },
    { q: "Convert", cols: 2, parts: ["5 minutes 12 seconds into seconds", "200 seconds into minutes and seconds"], m: 2, a: "(a) 312 seconds (b) 3 minutes 20 seconds", w: ["(a) ~5 × 60 + 12~", "(b) ~200 = 3 × 60 + 20~"] },
    { q: "Change 140 minutes into hours and minutes.", m: 1, a: "2 hours 20 minutes" },
    { q: "Work out", cols: 3, parts: ["the number of days in 6 weeks", "the number of hours in {1/4} of a day", "the number of minutes in {3/4} of an hour"], m: 3, a: "(a) 42 (b) 6 (c) 45", w: ["(b) ~24 ÷ 4~", "(c) ~60 ÷ 4 × 3~"] },
    { q: "Change 1 hour 15 minutes into seconds.", m: 2, a: "4500 seconds", w: ["75 minutes", "~75 × 60 = 4500~"] }
  ] },
  { name: "Section B – Clocks", qs: [
    { q: "Draw hands on the clock to show half past 4.", svg: clock({ h: 0, m: 0, hands: "none", r: 60 }, "A blank clock face."), m: 1, a: "Long hand on 6, short hand halfway between 4 and 5", asvg: clock({ h: 4, m: 30, r: 60 }, "Clock showing half past four.") },
    { q: "Write down the time shown on each clock in words.", svg: clocks([{ h: 9, m: 15, cap: "a", r: 60 }, { h: 2, m: 45, cap: "b", r: 60 }], "Clock a shows quarter past nine. Clock b shows quarter to three."), m: 2, a: "(a) quarter past nine (b) quarter to three" },
    { q: "Draw the minute hand to show 6:50", svg: clock({ h: 6, m: 50, hands: "hour", r: 60 }, "Clock with only the hour hand, nearly at 7."), m: 1, a: "Minute hand pointing at 10", asvg: clock({ h: 6, m: 50, r: 60 }, "Clock showing ten to seven.") },
    { q: "Write in the 24 hour clock.", cols: 2, parts: ["7:45 pm", "11:20 am"], m: 2, a: "(a) 19:45 (b) 11:20" },
    { q: "Write in the 12 hour clock, using am or pm.", cols: 2, parts: ["16:05", "00:30"], m: 2, a: "(a) 4:05 pm (b) 12:30 am" },
    { q: "This clock shows a time in the afternoon. Write the time in the 12 hour clock and in the 24 hour clock.", svg: clock({ h: 2, m: 38, r: 60 }, "Clock showing 2:38."), m: 2, a: "2:38 pm and 14:38", w: ["The minute hand is 3 marks past the 7: ~35 + 3 = 38~ minutes"] }
  ] },
  { name: "Section C – Calculating with time", qs: [
    { q: "Work out", cols: 2, parts: ["2 hours 25 minutes after 09:20", "3 hours 15 minutes before 16:50"], m: 2, a: "(a) 11:45 (b) 13:35" },
    { q: "Work out", cols: 2, parts: ["25 minutes after 10:48", "35 minutes before 14:10"], m: 2, a: "(a) 11:13 (b) 13:35", w: ["(a) 12 minutes takes you to 11:00, then 13 more", "(b) 10 minutes back to 14:00, then 25 more"] },
    { q: "A film starts at 18:45 and ends at 21:10. How long is the film?", m: 2, a: "2 hours 25 minutes", w: ["18:45 to 20:45 is 2 hours", "20:45 to 21:10 is 25 minutes"] },
    { q: "The clocks show when a football match started and finished. How long did it last?", svg: clocks([{ h: 2, m: 40, cap: "Start", r: 60 }, { h: 4, m: 15, cap: "Finish", r: 60 }], "Start clock shows 2:40. Finish clock shows 4:15."), m: 2, a: "1 hour 35 minutes", w: ["2:40 to 3:40 is 1 hour", "3:40 to 4:15 is 35 minutes"] }
  ] },
  { name: "Section D – Timetables and calendars", qs: [
    { q: "Here is part of a bus timetable.", svg: bus, parts: ["How long does the first bus take from Ash Street to Leisure Centre?", "Ella is at Market at 08:50. How long does she wait for the next bus?", "A later bus leaves Ash Street at 10:25 and takes the same time to reach Library as the others. When does it arrive at Library?"], m: 3, a: "(a) 51 minutes (b) 38 minutes (c) 11:01", w: ["(a) 07:40 to 08:31", "(b) Next bus at Market is 09:28", "(c) Ash Street to Library takes 36 minutes"] },
    { q: "A train leaves at 08:12 and arrives at 09:47. A later train takes the same time and arrives at 14:20. When did it leave?", m: 2, a: "12:45", w: ["The journey takes 1 hour 35 minutes", "14:20 − 1 hour = 13:20, then − 35 minutes = 12:45"] },
    { q: "Leah must arrive at a match by 13:00. Her train takes 1 hour 25 minutes, then she walks for 20 minutes. What is the latest time she can start her journey?", m: 2, a: "11:15", w: ["Total time: 1 hour 45 minutes", "13:00 − 1 hour 45 minutes"] },
    { q: "Here is a calendar for March 2027.", svg: cal({ title: "March 2027", start: 0, days: 31 }, "Calendar for March 2027, starting on a Monday."), cols: 2, parts: ["How many days are there in March?", "What day of the week is 18 March 2027?"], m: 2, a: "(a) 31 (b) Thursday" },
    { q: "Write", parts: ["14th November 2026 in the form dd/mm/yyyy", "03/07/2027 in words"], m: 2, a: "(a) 14/11/2026 (b) 3rd July 2027" },
    { q: "What date is 12 days after 25th March?", m: 1, a: "6th April", w: ["6 days takes you to 31st March, then 6 more"] },
    { q: "How many days are there from 9th March to 2nd April?", m: 1, a: "24 days", w: ["9th to 31st March is 22 days, then 2 more"] },
    { q: "What date is 3 weeks and 2 days before 28th May?", m: 1, a: "5th May", w: ["23 days before 28th May"] },
    { q: "What date is 4 weeks before 10th June?", m: 1, a: "13th May", w: ["28 days back: 10 days takes you to 31st May, 18 more"] }
  ] }
], [
  { q: "Change 2.4 hours into hours and minutes.", m: 1, a: "2 hours 24 minutes", w: ["~0.4 × 60 = 24~"] },
  { q: "A concert starts at 7:50 pm and lasts 145 minutes. What time does it finish? Give your answer in the 24 hour clock.", m: 2, a: "22:15", w: ["145 minutes = 2 hours 25 minutes", "19:50 + 2 hours 25 minutes"] },
  { q: "How many seconds are there in one day?", m: 2, a: "86 400", w: ["~24 × 60 × 60~"] },
  { q: "Tuesday is 1st December. What day of the week is 25th December?", m: 2, a: "Friday", w: ["24 days later", "~24 = 3 × 7 + 3~, so 3 days after Tuesday"] },
  { q: "Lucy's watch is 18 minutes fast. It shows 10:52. Her film starts at 11:15. How long does she have until the film starts?", m: 2, a: "41 minutes", w: ["The real time is 10:34", "10:34 to 11:15 is 41 minutes"] },
  { q: "Use the bus timetable in Section D. Tom must be at Library by 09:30. What is the latest bus he can catch from Market?", m: 1, a: "08:43", w: ["The 09:28 bus reaches Library at 09:46, too late"] }
]);

// ---------- Measures: M828, M774, M487 ----------
const J = (max, level, minor = 50) => jug({ max, label: 100, minor, level }, `Measuring jug up to ${max} ml, labelled every 100 ml with divisions of ${minor} ml, filled to ${level} ml.`);
const D = (max, reading) => dial({ max, label: 100, minor: 10, reading }, `Weighing scale from 0 to ${max} g, labelled every 100 g with divisions of 10 g, reading ${reading} g.`);
TESTS["y7-measures"] = S("Measures", [
  { name: "Section A – Measuring and estimating", qs: [
    { q: "How much juice is in the jug?", svg: J(500, 350), m: 1, a: "350 ml" },
    { q: "What is the mass of the apples?", svg: D(500, 270), m: 1, a: "270 g", w: ["Each small division is 10 g"] },
    { q: "What is the length of the desk?", svg: ruler({ min: 86, max: 90, to: 88.7 }, "Tape measure from 86 to 90 cm with millimetre marks. The desk ends at 88.7 cm."), m: 1, a: "88.7 cm", w: ["Each small division is 0.1 cm"] },
    { q: "How much water is there altogether in the two jugs?", svg: side([J(500, 300), J(500, 450)], ["A", "B"], "Two jugs. A has 300 ml. B has 450 ml."), m: 2, a: "750 ml", w: ["~300 + 450~"] },
    { q: "The first scale shows an empty bowl. The second shows the bowl with some rice in it. What is the mass of the rice?", svg: side([D(500, 180), D(500, 430)], ["Empty", "With rice"], "Two scales. Empty bowl 180 g. Bowl with rice 430 g."), m: 2, a: "250 g", w: ["~430 − 180~"] },
    { q: "Choose from 4 g, 150 g, 1 kg and 70 kg. Estimate the mass of", cols: 2, parts: ["an apple", "a bag of sugar", "an adult", "a coin"], m: 2, a: "(a) 150 g (b) 1 kg (c) 70 kg (d) 4 g" },
    { q: "Choose from 2 cm, 15 cm, 2 m and 400 km. Estimate the length of", cols: 2, parts: ["a pencil", "the height of a door", "a paperclip", "a car journey between two cities"], m: 2, a: "(a) 15 cm (b) 2 m (c) 2 cm (d) 400 km" },
    { q: "Choose from 5 ml, 250 ml, 10 litres and 150 litres. Estimate the capacity of", cols: 2, parts: ["a teaspoon", "a mug", "a bucket", "a bath"], m: 2, a: "(a) 5 ml (b) 250 ml (c) 10 litres (d) 150 litres" }
  ] },
  { name: "Section B – Converting units", qs: [
    { q: "Convert", cols: 3, parts: ["7 cm into mm", "48 mm into cm", "6.2 mm into cm"], m: 3, a: "(a) 70 mm (b) 4.8 cm (c) 0.62 cm", w: ["1 cm = 10 mm"] },
    { q: "Convert", cols: 3, parts: ["6 m into cm", "4.75 m into cm", "35 cm into m"], m: 3, a: "(a) 600 cm (b) 475 cm (c) 0.35 m", w: ["1 m = 100 cm"] },
    { q: "Convert", cols: 3, parts: ["18 km into m", "6500 m into km", "82 m into km"], m: 3, a: "(a) 18 000 m (b) 6.5 km (c) 0.082 km", w: ["1 km = 1000 m"] },
    { q: "A dog has a mass of 27 kg. What is its mass in grams?", m: 1, a: "27 000 g" },
    { q: "A box weighs 4250 g. What is this in kilograms?", m: 1, a: "4.25 kg" },
    { q: "A cooler holds 3.8 litres of water. How much is this in millilitres?", m: 1, a: "3800 ml" },
    { q: "A bottle holds 650 ml. How many litres is this?", m: 1, a: "0.65 litres" },
    { q: "Convert", cols: 2, parts: ["1347 mm into cm", "15.04 m into cm"], m: 2, a: "(a) 134.7 cm (b) 1504 cm" }
  ] },
  { name: "Section C – Using appropriate units", qs: [
    { q: "Which of milligrams, grams or kilograms is the best unit to measure the mass of", cols: 3, parts: ["a grain of sand", "a banana", "a horse"], m: 3, a: "(a) milligrams (b) grams (c) kilograms" },
    { q: "Which of mm, cm, m or km is the best unit to measure", cols: 3, parts: ["the width of a fingernail", "the length of a football pitch", "the distance from London to Paris"], m: 3, a: "(a) mm (b) m (c) km" },
    { q: "Which of millilitres or litres is the best unit to measure the capacity of", cols: 2, parts: ["a spoonful of medicine", "a fish tank"], m: 2, a: "(a) millilitres (b) litres" },
    { q: "Choose from g, kg, cm, m, km, ml and litres. Write the most sensible unit to measure", cols: 3, parts: ["the capacity of a watering can", "the mass of a pencil", "the length of a bus"], m: 3, a: "(a) litres (b) g (c) m" },
    { q: "Choose from cm, m, km, cm², m² and km². Write the most sensible unit to measure", cols: 2, parts: ["the area of a phone screen", "the area of a country", "the height of a chair", "the area of a classroom floor"], m: 2, a: "(a) cm² (b) km² (c) cm (d) m²" },
    { q: "Spot the mistake. Finn writes:", lines: ["3.5 kg = 350 g"], after: "Explain Finn's mistake, then write the correct answer.", m: 2, a: "3500 g", w: ["There are 1000 g in 1 kg, not 100", "~3.5 × 1000 = 3500~"] }
  ] }
], [
  { q: "Put these masses in order, smallest first.", line: "1.2 kg   950 g   1050 g   0.9 kg", m: 2, a: "0.9 kg, 950 g, 1050 g, 1.2 kg", w: ["In grams: 1200, 950, 1050, 900"] },
  { q: "A jug holds 1.25 litres of juice. It is poured into glasses that hold 200 ml each. How many glasses can be filled? How much juice is left over?", m: 2, a: "6 glasses, 50 ml left over", w: ["1.25 litres = 1250 ml", "~1250 ÷ 200 = 6 r 50~"] },
  { q: "A ribbon is 3 m long. Pieces 45 cm long are cut from it. How many pieces can be cut? How much ribbon is left?", m: 2, a: "6 pieces, 30 cm left", w: ["3 m = 300 cm", "~300 ÷ 45 = 6 r 30~"] },
  { q: "Work out ~2.4 km + 650 m + 1800 m~. Give your answer in km.", m: 2, a: "4.85 km", w: ["~2400 + 650 + 1800 = 4850~ m"] },
  { q: "A bag holds 2 kg of rice. One meal uses 175 g. How many meals can be made from the bag?", m: 2, a: "11 meals", w: ["2 kg = 2000 g", "~2000 ÷ 175 = 11 r 75~"] }
]);
})();
