// Year 7 Autumn: Multiplying. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { column } = window.Y7D;

// ---------- M113 Multiplying and dividing by 10, 100 and 1000 ----------
NOTES.M113 = {
  notes: [
    { h: "Multiplying by 10, 100 and 1000" },
    { p: "When you multiply by 10, every digit moves **one place to the left**. By 100, two places. By 1000, three places. Fill empty places with zeros." },
    { table: { head: ["", "Thousands", "Hundreds", "Tens", "Ones"], rows: [["73", "", "", "7", "3"], ["73 × 10", "", "7", "3", "0"], ["73 × 100", "7", "3", "0", "0"]] } },
    { ex: { q: "Work out 73 × 10 and 73 × 100.", w: ["**730** and **7300**"] } },
    { h: "Dividing by 10 and 100" },
    { p: "When you divide, the digits move to the **right**: one place for ÷ 10, two places for ÷ 100." },
    { ex: { q: "Work out 47 ÷ 10 and 47 ÷ 100.", w: ["47 ÷ 10 = **4.7**", "47 ÷ 100 = **0.47**"] } },
    { h: "Decimals" },
    { ex: { q: "Work out 0.62 × 100 and 0.62 × 1000.", w: ["Move the digits 2 places left: **62**", "Move the digits 3 places left: **620**"] } },
    { ex: { q: "Work out 5.3 ÷ 100 and 5.3 ÷ 1000.", w: ["Move the digits 2 places right: **0.053**", "Move the digits 3 places right: **0.0053**"] } },
    { h: "Multiplying by 0.1" },
    { p: "0.1 is one tenth, so multiplying by 0.1 is the same as dividing by 10." },
    { ex: { q: "Work out 34 ÷ 10 and 34 × 0.1.", w: ["34 ÷ 10 = **3.4**", "34 × 0.1 = **3.4** too"] } },
    { tip: "Do not just \"add a zero\": 4.5 × 10 is 45, not 4.50." }
  ],
  sheet: {
    title: "Multiplying and Dividing by 10, 100 and 1000",
    intro: "Move the digits, not the decimal point.",
    toolkit: ["× 10: one place left      × 100: two places left      × 1000: three places left", "÷ moves the digits right.  × 0.1 is the same as ÷ 10"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "56 × 10", a: "560" },
        { q: "56 × 100", a: "5600" },
        { q: "3.2 × 10", a: "32" },
        { q: "0.47 × 100", a: "47" },
        { q: "82 ÷ 10", a: "8.2" },
        { q: "82 ÷ 100", a: "0.82" },
        { q: "6.5 ÷ 100", a: "0.065" },
        { q: "0.9 × 1000", a: "900" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Number", "× 10", "× 100", "÷ 10", "÷ 100"], rows: [
        { cells: ["25", null, null, null, null], ans: [null, "250", "2500", "2.5", "0.25"] },
        { cells: ["4.6", null, null, null, null], ans: [null, "46", "460", "0.46", "0.046"] },
        { cells: ["380", null, null, null, null], ans: [null, "3800", "38 000", "38", "3.8"] },
        { cells: ["0.7", null, null, null, null], ans: [null, "7", "70", "0.07", "0.007"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A box holds 24 pencils. How many pencils are in 100 boxes?", a: "2400" },
        { q: "A pen costs £0.85. How much do 100 pens cost?", a: "£85" },
        { q: "A pile of 1000 sheets of paper is 9.5 cm tall. How thick is one sheet?", a: "0.0095 cm", w: ["9.5 ÷ 1000"] },
        { q: "Work out 45 × 0.1.", a: "4.5", w: ["Same as 45 ÷ 10"] }
      ] },
      { name: "Section D – Working backwards", note: "Find the missing number.", cols: 2, qs: [
        { q: "~□ × 100 = 370~", a: "3.7" },
        { q: "~6.4 ÷ □ = 0.064~", a: "100" },
        { q: "~□ ÷ 1000 = 0.025~", a: "25" },
        { q: "~52 × □ = 5.2~", a: "0.1" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 4.5 × 10.", lines: ["4.5 × 10 = 4.50"], a: "45", w: ["Adding a zero after a decimal does not change it. Move the digits one place left"] },
        { q: "Work out 3.7 ÷ 100.", lines: ["3.7 ÷ 100 = 0.37"], a: "0.037", w: ["This only moved the digits one place. ÷ 100 moves them two places right"] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out 2.4 × 1000 ÷ 10.", a: "240" },
      { q: "How many 0.1s are there in 7?", a: "70", w: ["7 ÷ 0.1 = 7 × 10"] },
      { q: "Work out 0.035 × 10 × 100.", a: "35" },
      { q: "Show that 56 × 0.1 gives the same answer as 56 ÷ 10.", a: "0.1 is one tenth, so × 0.1 finds a tenth: both give 5.6" }
    ] }
  }
};

// ---------- M911 Multiplying using place value ----------
NOTES.M911 = {
  notes: [
    { h: "Multiplying by multiples of 10 and 100" },
    { p: "Use a times-table fact, then adjust for the zeros." },
    { ex: { q: "Multiply 5 by 900.", w: ["5 × 9 = 45", "900 is 9 × 100, so multiply by 100", "**4500**"] } },
    { ex: { q: "Work out 50 × 70.", w: ["5 × 7 = 35", "There are two zeros in the question, so put two zeros on: **3500**"] } },
    { h: "Money" },
    { ex: { q: "Ali buys 200 pens costing 30p each. How much does she spend, in pounds?", w: ["2 × 3 = 6, so 200 × 30 = 6000p", "100p = £1, so 6000p = **£60**"] } },
    { h: "Multiplying by a decimal" },
    { ex: { q: "Work out 3 × 0.007.", w: ["3 × 7 = 21", "0.007 has 3 decimal places, so the answer has 3: **0.021**"] } },
    { h: "Using a related calculation" },
    { ex: { q: "Given that 23 × 145 = 3335, work out 2.3 × 1.45.", w: ["2.3 has 1 decimal place and 1.45 has 2. Total: 3", "**3.335**"] } },
    { tip: "Count the zeros and decimal places in the question. The answer must have the same number of decimal places." }
  ],
  sheet: {
    title: "Multiplying Using Place Value",
    intro: "Use a times-table fact, then adjust.",
    toolkit: ["40 × 30: 4 × 3 = 12, two zeros: 1200", "7 × 0.03: 7 × 3 = 21, two decimal places: 0.21"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "6 × 300", a: "1800" },
        { q: "8 × 700", a: "5600" },
        { q: "40 × 20", a: "800" },
        { q: "60 × 50", a: "3000" },
        { q: "90 × 80", a: "7200" },
        { q: "4 × 0.2", a: "0.8" },
        { q: "7 × 0.03", a: "0.21" },
        { q: "9 × 0.006", a: "0.054" }
      ] },
      { name: "Section B – Complete the table", note: "You are told that 34 × 26 = 884.", table: { head: ["Calculation", "Answer"], rows: [
        { cells: ["3.4 × 26", null], ans: [null, "88.4"] },
        { cells: ["34 × 2.6", null], ans: [null, "88.4"] },
        { cells: ["3.4 × 2.6", null], ans: [null, "8.84"] },
        { cells: ["0.34 × 26", null], ans: [null, "8.84"] },
        { cells: ["340 × 26", null], ans: [null, "8840"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Adam buys 400 pens costing 30p each. How much does he spend in pounds?", a: "£120", w: ["400 × 30 = 12 000p"] },
        { q: "60 concert tickets cost £40 each. Find the total cost.", a: "£2400" },
        { q: "A sticker costs 8p. How much do 500 stickers cost in pounds?", a: "£40", w: ["8 × 500 = 4000p"] },
        { q: "A sweet has a mass of 0.005 kg. Find the mass of 7 sweets.", a: "0.035 kg" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Given that 47 × 125 = 5875, work out 4.7 × 1.25.", a: "5.875" },
        { q: "Given that 47 × 125 = 5875, work out 0.47 × 12.5.", a: "5.875", w: ["2 + 1 = 3 decimal places"] },
        { q: "Find the missing number: ~□ × 40 = 2800~", a: "70" },
        { q: "Which is bigger: 30 × 400 or 200 × 50?", a: "30 × 400", w: ["30 × 400 = 12 000", "200 × 50 = 10 000"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 40 × 50.", lines: ["4 × 5 = 20", "40 × 50 = 200"], a: "2000", w: ["4 × 5 = 20 already ends in a 0. Add both zeros from the question: 20 + 00"] },
        { q: "Work out 4 × 0.006.", lines: ["4 × 6 = 24", "4 × 0.006 = 0.24"], a: "0.024", w: ["0.006 has 3 decimal places, so the answer needs 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out 300 × 400 × 5.", a: "600 000" },
      { q: "Given that 18 × 32 = 576, work out 1.8 × 0.32.", a: "0.576" },
      { q: "Work out 0.3 × 0.02.", a: "0.006" },
      { q: "A school buys 600 books at £7 each and 40 boxes at £30 each. Find the total cost.", a: "£5400", w: ["600 × 7 = 4200", "40 × 30 = 1200"] }
    ] }
  }
};

// ---------- M187 Using a written method to multiply integers ----------
NOTES.M187 = {
  notes: [
    { h: "Short multiplication" },
    { ex: { q: "Work out 16 × 3.", svg: column({ nums: ["16", "3"], op: "×", ans: "48", carry: "1 " }, "Column multiplication: 16 times 3 equals 48."), w: ["3 × 6 = 18. Write 8, carry 1", "3 × 1 = 3, plus 1 = 4", "**48**"] } },
    { ex: { q: "Calculate 304 × 6.", svg: column({ nums: ["304", "6"], op: "×", ans: "1824", carry: "  2 " }, "Column multiplication: 304 times 6 equals 1824."), w: ["6 × 4 = 24. Write 4, carry 2", "6 × 0 = 0, plus 2 = 2", "6 × 3 = 18", "**1824**"] } },
    { h: "The grid method" },
    { p: "Split each number into tens and ones. Multiply each part, then add." },
    { ex: { q: "Work out 48 × 36.", table: { head: ["×", "40", "8"], rows: [["30", "1200", "240"], ["6", "240", "48"]] }, w: ["1200 + 240 + 240 + 48", "**1728**"] } },
    { h: "Money problems" },
    { ex: { q: "A chair costs £46. How much would 807 chairs cost?", w: ["46 × 807 = 46 × 800 + 46 × 7", "= 36 800 + 322", "**£37 122**"] } },
    { ex: { q: "A name badge costs 36p. A school needs 245 badges. How much is this in pounds?", w: ["36 × 245 = 7200 + 1620 = 8820p", "100p = £1, so 8820p = **£88.20**"] } },
    { tip: "Money in pounds needs 2 decimal places: write £88.20, not £88.2." }
  ],
  sheet: {
    title: "Written Multiplication",
    intro: "Use the column method or the grid method.",
    toolkit: ["Grid: 34 × 27 = 30 × 20 + 30 × 7 + 4 × 20 + 4 × 7", "100p = £1"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "23 × 4", a: "92" },
        { q: "17 × 6", a: "102" },
        { q: "45 × 8", a: "360" },
        { q: "208 × 7", a: "1456" },
        { q: "506 × 3", a: "1518" },
        { q: "409 × 8", a: "3272" }
      ] },
      { name: "Section B – Complete the table", note: "Use the grid method.", table: { head: ["Calculation", "The four parts", "Answer"], rows: [
        { cells: ["34 × 27", null, null], ans: [null, "600 + 210 + 80 + 28", "918"] },
        { cells: ["52 × 43", null, null], ans: [null, "2000 + 150 + 80 + 6", "2236"] },
        { cells: ["67 × 24", null, null], ans: [null, "1200 + 240 + 140 + 28", "1608"] },
        { cells: ["85 × 39", null, null], ans: [null, "2400 + 450 + 320 + 45", "3315"] },
        { cells: ["76 × 58", null, null], ans: [null, "3500 + 560 + 300 + 48", "4408"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A desk costs £63. How much would 408 desks cost?", a: "£25 704", w: ["63 × 400 = 25 200", "63 × 8 = 504"] },
        { q: "A pen costs 45p. How much do 128 pens cost? Give your answer in pounds.", a: "£57.60", w: ["45 × 128 = 5760p"] },
        { q: "A coach has 53 seats. How many seats are there on 24 coaches?", a: "1272" },
        { q: "A theatre sells 365 tickets at £17 each. How much money does it take?", a: "£6205" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Find the missing digit: ~2□ × 6 = 162~", a: "7", w: ["162 ÷ 6 = 27"] },
        { q: "Which is bigger: 46 × 32 or 48 × 31?", a: "48 × 31", w: ["46 × 32 = 1472", "48 × 31 = 1488"] },
        { q: "There are 365 days in a year and 24 hours in a day. How many hours are there in a year?", a: "8760" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 56 × 38.", lines: ["50 × 30 = 1500", "6 × 8 = 48", "1500 + 48 = 1548"], a: "2128", w: ["Two parts are missing: 50 × 8 = 400 and 6 × 30 = 180", "1500 + 400 + 180 + 48"] },
        { q: "A badge costs 48p. Find the cost of 195 badges in pounds.", lines: ["48 × 195 = 9360", "£9360"], a: "£93.60", w: ["9360 is in pence. Divide by 100"] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out 125 × 64.", a: "8000" },
      { q: "Two numbers next to each other multiply to make 756. Find them.", a: "27 and 28" },
      { q: "A hall has 36 rows of 48 seats. 1500 people come. Are there enough seats? Show your working.", a: "Yes: 36 × 48 = 1728 seats, so 228 are spare" },
      { q: "Work out 999 × 7.", a: "6993", w: ["1000 × 7 − 7"] }
    ] }
  }
};

// ---------- M803 Using a written method to multiply decimals ----------
NOTES.M803 = {
  notes: [
    { h: "Multiplying decimals" },
    { p: "Ignore the decimal points and multiply. Then count the decimal places in the question: the answer has the same number." },
    { ex: { q: "Work out 3 × 0.9.", w: ["3 × 9 = 27", "One decimal place: **2.7**"] } },
    { ex: { q: "Work out 3 × 15.4.", svg: column({ nums: ["15.4", "3"], op: "×", ans: "46.2", carry: "11.  " }, "Column multiplication: 15.4 times 3 equals 46.2."), w: ["3 × 154 = 462", "One decimal place: **46.2**"] } },
    { h: "Two decimals" },
    { ex: { q: "Work out 0.4 × 0.3.", w: ["4 × 3 = 12", "1 + 1 = 2 decimal places: **0.12**"] } },
    { ex: { q: "Work out 1.7 × 1.5.", table: { head: ["×", "10", "7"], rows: [["10", "100", "70"], ["5", "50", "35"]] }, w: ["17 × 15 = 100 + 70 + 50 + 35 = 255", "2 decimal places: **2.55**"] } },
    { h: "Money" },
    { ex: { q: "5 people buy bus tickets. A ticket costs £4.32. How much is paid in total?", w: ["5 × 432 = 2160", "2 decimal places: **£21.60**"] } },
    { tip: "Check with an estimate: 1.7 × 1.5 is about 2 × 1.5 = 3, so 2.55 is sensible and 25.5 is not." }
  ],
  sheet: {
    title: "Multiplying Decimals",
    intro: "Multiply without the points, then put them back.",
    toolkit: ["Count the decimal places in the question", "The answer has the same number of decimal places"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "6 × 0.3", a: "1.8" },
        { q: "4 × 0.7", a: "2.8" },
        { q: "5 × 0.8", a: "4" },
        { q: "9 × 0.6", a: "5.4" },
        { q: "0.2 × 0.3", a: "0.06" },
        { q: "0.5 × 0.7", a: "0.35" },
        { q: "0.9 × 0.8", a: "0.72" },
        { q: "0.6 × 0.04", a: "0.024" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Without decimal points", "Answer"], rows: [
        { cells: ["2.3 × 4", null, null], ans: [null, "23 × 4 = 92", "9.2"] },
        { cells: ["1.2 × 1.4", null, null], ans: [null, "12 × 14 = 168", "1.68"] },
        { cells: ["3.5 × 2.6", null, null], ans: [null, "35 × 26 = 910", "9.1"] },
        { cells: ["0.8 × 4.5", null, null], ans: [null, "8 × 45 = 360", "3.6"] },
        { cells: ["2.4 × 0.25", null, null], ans: [null, "24 × 25 = 600", "0.6"] }
      ] } },
      { name: "Section C – Written methods", note: "Work out:", cols: 2, qs: [
        { q: "4 × 16.8", a: "67.2" },
        { q: "7 × 12.35", a: "86.45" },
        { q: "1.4 × 2.3", a: "3.22", w: ["14 × 23 = 322"] },
        { q: "2.5 × 3.6", a: "9", w: ["25 × 36 = 900"] }
      ] },
      { name: "Section D – Applied", qs: [
        { q: "6 cinema tickets cost £4.75 each. Find the total cost.", a: "£28.50" },
        { q: "A carpet is 3.2 m long and 4.5 m wide. Find its area.", a: "14.4 m²", w: ["32 × 45 = 1440"] },
        { q: "Petrol costs £1.45 per litre. Find the cost of 38 litres.", a: "£55.10" },
        { q: "Find the missing number: ~□ × 0.4 = 2.8~", a: "7" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 0.3 × 0.2.", lines: ["0.3 × 0.2 = 0.6"], a: "0.06", w: ["There are 2 decimal places in the question, so the answer needs 2"] },
        { q: "Work out 1.6 × 1.8.", lines: ["1 × 1 = 1", "0.6 × 0.8 = 0.48", "1.6 × 1.8 = 1.48"], a: "2.88", w: ["Two parts are missing. 16 × 18 = 288, so the answer is 2.88"] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out 1.5 × 1.5 × 1.5.", a: "3.375", w: ["1.5 × 1.5 = 2.25", "2.25 × 1.5"] },
      { q: "Work out 0.12 × 0.3.", a: "0.036" },
      { q: "A rectangle is 2.4 m long and 1.25 m wide. Find its area.", a: "3 m²", w: ["24 × 125 = 3000, 3 decimal places"] },
      { q: "Show that 0.5 × 0.5 is smaller than 0.5.", a: "0.5 × 0.5 = 0.25, which is less than 0.5" }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M113.t = [
  ["Work out:", [["a) 58 × 10", 580], ["b) 58 × 100", 5800]], "× 10 moves the digits 1 place left. × 100 moves them 2 places.", ["58 × 10 = **580**", "58 × 100 = **5800**"]],
  ["Work out:", [["a) 63 ÷ 10", 6.3], ["b) 63 ÷ 100", 0.63]], "÷ 10 moves the digits 1 place right. ÷ 100 moves them 2 places.", ["63 ÷ 10 = **6.3**", "63 ÷ 100 = **0.63**"]],
  ["Work out:", [["a) 0.47 × 100", 47], ["b) 0.47 × 1000", 470]], "Move the digits 2 places left, then 3 places left.", ["0.47 × 100 = **47**", "0.47 × 1000 = **470**"]],
  ["Work out:", [["a) 8.2 ÷ 100", 0.082], ["b) 8.2 ÷ 1000", 0.0082]], "Move the digits 2 places right, then 3 places right.", ["8.2 ÷ 100 = **0.082**", "8.2 ÷ 1000 = **0.0082**"]],
  ["Work out:", [["a) 56 ÷ 10", 5.6], ["b) 56 × 0.1", 5.6]], "Multiplying by 0.1 is the same as dividing by 10.", ["56 ÷ 10 = **5.6**", "56 × 0.1 = **5.6**"]]
];
NOTES.M113.g = [["Multiplying by 100 moves the digits [?2|two] places to the left.", "Dividing by 10 moves the digits 1 place to the [?right].", "Multiplying by 0.1 is the same as dividing by [?10]."], ["left", "right", "2", "10"]];
NOTES.M911.t = [
  ["Multiply 7 by 800.", 5600, "Work out 7 × 8 first, then multiply by 100.", ["7 × 8 = 56", "56 × 100", "5600"]],
  ["Work out 60 × 40.", 2400, "6 × 4 = 24, then put two zeros on.", ["6 × 4 = 24", "Two zeros: 2400"]],
  ["Leo buys 300 stickers costing 20p each. How much does he spend, in pounds?", 60, "3 × 2 = 6, so 300 × 20 = 6000p. Then change to pounds.", ["300 × 20 = 6000p", "6000p = £60"], { pre: "£" }],
  ["Work out 4 × 0.006.", 0.024, "4 × 6 = 24. 0.006 has 3 decimal places.", ["4 × 6 = 24", "3 decimal places: 0.024"]],
  ["Given that 34 × 126 = 4284, work out 3.4 × 1.26.", 4.284, "Count the decimal places: 1 + 2 = 3.", ["3.4 has 1 decimal place, 1.26 has 2. Total: 3", "4.284"]]
];
NOTES.M911.g = [["To work out 30 × 50, do 3 × 5 = 15 then add [?2|two] zeros: [?1500].", "0.4 × 2 = [?0.8]"], null, "Count the zeros and the decimal places in the question."];
NOTES.M187.t = [
  ["Work out 27 × 3.", 81, "3 × 7 = 21. Write 1, carry 2.", ["3 × 7 = 21. Write 1, carry 2", "3 × 2 = 6, plus 2 = 8", "81"]],
  ["Calculate 207 × 8.", 1656, "8 × 7 = 56. Write 6, carry 5. Don't forget the 0 in the tens.", ["8 × 7 = 56. Write 6, carry 5", "8 × 0 = 0, plus 5 = 5", "8 × 2 = 16", "1656"]],
  ["Work out 53 × 24.", 1272, "Use a grid: 50 × 20, 50 × 4, 3 × 20 and 3 × 4.", ["1000 + 200 + 60 + 12", "1272"]],
  ["A bike costs £68. How much would 304 bikes cost?", 20672, "68 × 304 = 68 × 300 + 68 × 4.", ["68 × 300 = 20 400", "68 × 4 = 272", "£20 672"], { pre: "£" }],
  ["A pencil costs 24p. A school buys 315 pencils. How much is this in pounds?", 75.6, "Work out 24 × 315 in pence, then divide by 100.", ["24 × 315 = 6300 + 1260 = 7560p", "£75.60"], { pre: "£", show: "£75.60" }]
];
NOTES.M187.g = [["In 46 × 3, first do 3 × 6 = 18: write 8 and [?carry] 1.", "46 × 3 = [?138]", "Money in pounds needs [?2|two] decimal places."], ["carry", "borrow", "2", "3"]];
NOTES.M803.t = [
  ["Work out 4 × 0.7.", 2.8, "4 × 7 = 28. One decimal place.", ["4 × 7 = 28", "2.8"]],
  ["Work out 4 × 12.3.", 49.2, "4 × 123 = 492. One decimal place.", ["4 × 123 = 492", "49.2"]],
  ["Work out 0.6 × 0.2.", 0.12, "6 × 2 = 12. Count the decimal places: 1 + 1 = 2.", ["6 × 2 = 12", "2 decimal places: 0.12"]],
  ["Work out 1.3 × 2.4.", 3.12, "13 × 24 = 312. Count the decimal places: 1 + 1 = 2.", ["13 × 24 = 200 + 40 + 60 + 12 = 312", "2 decimal places: 3.12"]],
  ["6 people buy cinema tickets. A ticket costs £5.25. How much is paid in total?", 31.5, "6 × 525 = 3150. Two decimal places.", ["6 × 525 = 3150", "£31.50"], { pre: "£", show: "£31.50" }]
];
NOTES.M803.g = [["To work out 0.3 × 0.5, do 3 × 5 = 15, then count [?2|two] decimal places: [?0.15].", "2.1 × 3 = [?6.3]"], null, "Count the decimal places in both numbers and add them."];
})();
