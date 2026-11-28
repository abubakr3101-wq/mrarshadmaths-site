// Year 9 Autumn: Fractions, decimals and percentages review. Notes and worksheets by Sparx code.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { bar, pie, grid, flow, markLine, svg, t, ln, PEN } = window.D;

// Conversion diagram: Fraction, Decimal, Percentage with the moves between them.
const convert = flow(520, 230, [
  { x: 190, y: 10, w: 140, h: 46, text: "Decimal" },
  { x: 10, y: 170, w: 140, h: 46, text: "Fraction" },
  { x: 370, y: 170, w: 140, h: 46, text: "Percentage" }
], [
  { from: [330, 40], to: [420, 168], label: "× 100", lx: 366, ly: 112, a: "end" },
  { from: [440, 168], to: [350, 26], label: "÷ 100", lx: 414, ly: 96, a: "start" },
  { from: [80, 168], to: [188, 40], label: "top ÷ bottom", lx: 126, ly: 96, a: "end" },
  { from: [198, 56], to: [110, 168], label: "place value", lx: 160, ly: 128, a: "start" },
  { from: [368, 200], to: [152, 200], label: "write over 100, simplify", lx: 260, ly: 222 }
], "Fraction to decimal: divide top by bottom. Decimal to fraction: use place value. Decimal to percentage: multiply by 100. Percentage to decimal: divide by 100. Percentage to fraction: write over 100 and simplify.");


// Built to match the Sparx learning points for each code, in order.
NOTES.U888 = {
  notes: [
    { h: "Three ways to write the same amount" },
    { p: "A fraction, a decimal and a percentage can all describe the same amount. Per cent means **out of 100**, so 100% is one whole." },
    { svg: bar(10, 4, { labels: ["0.1", "0.1", "0.1", "0.1", "", "", "", "", "", ""] }), cap: "4 out of 10 equal parts are shaded: {4/10} = 0.4 = 40%" },
    { svg: convert, cap: "How to convert in each direction." },
    { key: ["Decimal → percentage: × 100", "Percentage → decimal: ÷ 100", "Fraction → decimal: top ÷ bottom, or make the bottom 10, 100 or 1000"] },
    { ex: { q: "Write 0.44 as a fraction in its simplest form.", w: ["0.44 is 44 hundredths: {44/100}", "Divide top and bottom by 4: **{11/25}**"] } },
    { ex: { q: "Write {7/20} as a decimal.", w: ["Make the bottom 100: × 5 on top and bottom", "{7/20} = {35/100} = **0.35**"] } },
    { ex: { q: "Write 65% as a fraction in its simplest form.", w: ["65% = {65/100}", "Divide by 5: **{13/20}**"] } },
    { ex: { q: "Write {9/25} as a percentage.", w: ["× 4 on top and bottom: {36/100}", "**36%**"] } },
    { ex: { q: "Write 0.07, 0.035 and 1.2 as percentages.", w: ["× 100 each time", "0.07 = **7%**, 0.035 = **3.5%**, 1.2 = **120%**"] } },
    { ex: { q: "Write 4%, 62.5% and 145% as decimals.", w: ["÷ 100 each time", "4% = **0.04**, 62.5% = **0.625**, 145% = **1.45**"] } },
    { table: { head: ["Fraction", "Decimal", "Percentage"], rows: [["{1/2}", "0.5", "50%"], ["{1/4}", "0.25", "25%"], ["{3/4}", "0.75", "75%"], ["{1/5}", "0.2", "20%"], ["{1/8}", "0.125", "12.5%"], ["{3/2}", "1.5", "150%"]] } },
    { tip: "0.4 is 40%, not 4%. 0.05 is 5%, not 50%. Always simplify fractions fully: {45/100} = {9/20}." }
  ],
  sheet: {
    title: "Converting Fractions, Decimals and Percentages",
    intro: "No calculator. Give fractions in their simplest form.",
    toolkit: ["Decimal → % : × 100      % → decimal: ÷ 100", "Fraction → decimal: make the bottom 10, 100 or 1000", "% → fraction: write over 100, then simplify"],
    sections: [
      { name: "Section A – Fluency", note: "Write each as a fraction in its simplest form, or as a decimal.", cols: true, qs: [
        { q: "0.6 as a fraction", a: "{3/5}" },
        { q: "0.08 as a fraction", a: "{2/25}" },
        { q: "0.36 as a fraction", a: "{9/25}" },
        { q: "{4/5} as a decimal", a: "0.8" },
        { q: "{3/20} as a decimal", a: "0.15", w: ["{15/100}"] },
        { q: "{13/25} as a decimal", a: "0.52", w: ["{52/100}"] },
        { q: "30% as a fraction", a: "{3/10}" },
        { q: "85% as a fraction", a: "{17/20}" },
        { q: "44% as a fraction", a: "{11/25}" }
      ] },
      { name: "Section B – Complete the table", note: "Fill in the missing values.", table: { head: ["Fraction", "Decimal", "Percentage"], rows: [
        { cells: ["{2/5}", null, null], ans: [null, "0.4", "40%"] },
        { cells: [null, "0.65", null], ans: ["{13/20}", null, "65%"] },
        { cells: [null, null, "8%"], ans: ["{2/25}", "0.08", null] },
        { cells: ["{3/8}", null, null], ans: [null, "0.375", "37.5%"] },
        { cells: [null, "1.6", null], ans: ["{8/5} or 1{3/5}", null, "160%"] },
        { cells: [null, null, "12.5%"], ans: ["{1/8}", "0.125", null] },
        { cells: [null, null, "250%"], ans: ["{5/2} or 2{1/2}", "2.5", null] }
      ] } },
      { name: "Section C – Write as percentages", cols: true, qs: [
        { q: "{7/20}", a: "35%" },
        { q: "{11/25}", a: "44%" },
        { q: "{4/5}", a: "80%" },
        { q: "0.27", a: "27%" },
        { q: "0.8", a: "80%" },
        { q: "0.06", a: "6%" },
        { q: "0.045", a: "4.5%" },
        { q: "1.72", a: "172%" },
        { q: "2.05", a: "205%" }
      ] },
      { name: "Section D – Write as decimals", cols: true, qs: [
        { q: "34%", a: "0.34" },
        { q: "3%", a: "0.03" },
        { q: "60%", a: "0.6" },
        { q: "47.5%", a: "0.475" },
        { q: "128%", a: "1.28" },
        { q: "0.5%", a: "0.005" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 0.05 as a percentage.", lines: ["0.05 = 50%"], a: "5%", w: ["0.05 × 100 = 5"] },
        { q: "Write 45% as a fraction in its simplest form.", lines: ["45% = {45/100} = {9/25}"], a: "{9/20}", w: ["45 ÷ 5 = 9 but 100 ÷ 5 = 20"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write 1.375 as a fraction in its simplest form and as a percentage.", a: "{11/8} (or 1{3/8}) and 137.5%", w: ["1.375 = 1 + {375/1000} = 1 + {3/8}"] },
      { q: "Write {2/3} as a percentage to 1 decimal place.", a: "66.7%", w: ["2 ÷ 3 = 0.6666…"] },
      { q: "Show that {3/8} = 37.5%.", a: "{3/8} = {375/1000} = 0.375 = 37.5%", w: ["× 125 on top and bottom"] }
    ] }
  }
};

NOTES.U594 = {
  notes: [
    { h: "Ordering decimals" },
    { p: "Line up the decimal points and compare digit by digit, from the left. Fill gaps with zeros so every number has the same number of decimal places." },
    { ex: { q: "Write in ascending order: 5.62, 5.7, 5.08, 5.66, 5.6", w: ["As hundredths: 5.62, 5.70, 5.08, 5.66, 5.60", "**5.08, 5.6, 5.62, 5.66, 5.7**"] } },
    { h: "Ordering fractions" },
    { ex: { q: "Write in ascending order: {3/5}, {13/20}, {31/50}, {59/100}", w: ["Make every bottom 100: {60/100}, {65/100}, {62/100}, {59/100}", "**{59/100}, {3/5}, {31/50}, {13/20}**"] } },
    { h: "Mixed values" },
    { key: ["Change everything to decimals (or percentages), then compare"] },
    { ex: { q: "Write in descending order: 0.64, {33/50}, 0.6, {13/20}", w: ["{33/50} = 0.66, {13/20} = 0.65", "**{33/50}, {13/20}, 0.64, 0.6**"] } },
    { ex: { q: "Write in ascending order: 0.3, {7/25}, 31%, {1/4}, 0.305", w: ["As decimals: 0.3, 0.28, 0.31, 0.25, 0.305", "**{1/4}, {7/25}, 0.3, 0.305, 31%**"] } },
    { ex: { q: "A prize is shared. Ali gets {9/25} and Ben gets 31%. Cara gets the rest. Who gets the most?", w: ["Ali: {9/25} = 36%", "Cara: 100 − 36 − 31 = 33%", "**Ali**"] } },
    { tip: "More digits does not mean bigger: 0.8 is bigger than 0.75. Compare 0.80 with 0.75." }
  ],
  sheet: {
    title: "Ordering Fractions, Decimals and Percentages",
    intro: "Change every value to a decimal before you compare.",
    toolkit: ["Fill gaps with zeros: 0.8 = 0.80", "Fractions: make the bottom 100", "Ascending: smallest first. Descending: largest first"],
    sections: [
      { name: "Section A – Fluency", note: "Write in ascending order.", qs: [
        { q: "4.62, 4.7, 4.08, 4.66, 4.6", a: "4.08, 4.6, 4.62, 4.66, 4.7" },
        { q: "0.82, 0.8, 0.28, 0.825, 0.087", a: "0.087, 0.28, 0.8, 0.82, 0.825" },
        { q: "{3/5}, {13/20}, {31/50}, {59/100}", a: "{59/100}, {3/5}, {31/50}, {13/20}", w: ["60, 65, 62 and 59 hundredths"] },
        { q: "{7/10}, {17/25}, {3/4}, {71/100}", a: "{17/25}, {7/10}, {71/100}, {3/4}", w: ["70, 68, 75 and 71 hundredths"] }
      ] },
      { name: "Section B – Complete the table", note: "Write each value as a decimal. Then number them 1 to 5, smallest first.", table: { head: ["Value", "As a decimal", "Order"], rows: [
        { cells: ["{3/8}", null, null], ans: [null, "0.375", "3"] },
        { cells: ["0.4", null, null], ans: [null, "0.4", "5"] },
        { cells: ["38%", null, null], ans: [null, "0.38", "4"] },
        { cells: ["{9/25}", null, null], ans: [null, "0.36", "2"] },
        { cells: ["0.35", null, null], ans: [null, "0.35", "1"] }
      ] } },
      { name: "Section C – Mixed values", qs: [
        { q: "Write in descending order: 0.54, {14/25}, 0.5, {11/20}", a: "{14/25}, {11/20}, 0.54, 0.5", w: ["{14/25} = 0.56, {11/20} = 0.55"] },
        { q: "Write in ascending order: 0.3, {7/25}, 31%, {1/5}, 0.305", a: "{1/5}, {7/25}, 0.3, 0.305, 31%", w: ["0.3, 0.28, 0.31, 0.2, 0.305"] },
        { q: "A bag holds red, blue, green and yellow counters. P(red) = 0.32, P(blue) = {3/10}, P(green) = 33%, P(yellow) = {7/20}. Write the colours from least likely to most likely.", a: "Blue, red, green, yellow", w: ["0.3, 0.32, 0.33, 0.35"] }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "Three friends paint a fence. Gita paints {6/25} and Hal paints 35%. Ivy paints the rest. Who paints the most?", a: "Ivy", w: ["Gita 24%, Hal 35%", "Ivy: 100 − 24 − 35 = 41%"] },
        { q: "Dev, Eve and Finn share some money. Dev gets {2/5} and Eve gets 27%. Finn gets the rest. Who gets the least?", a: "Eve", w: ["Dev 40%, Eve 27%, Finn 33%"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write in ascending order: 0.5, 0.45, 0.405", lines: ["0.5, 0.45, 0.405 (the more digits, the bigger)"], a: "0.405, 0.45, 0.5", w: ["Compare 0.500, 0.450, 0.405"] },
        { q: "Which is bigger, {3/4} or 0.8?", lines: ["{3/4} = 0.34, so 0.8 is bigger."], a: "0.8 (but {3/4} = 0.75)", w: ["3 ÷ 4 = 0.75, not 0.34"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write in ascending order: {1/3}, 0.3, 33%, 0.34", a: "0.3, 33%, {1/3}, 0.34", w: ["{1/3} = 0.333…"] },
      { q: "Write down a fraction between {2/5} and {1/2}.", a: "Any fraction between 0.4 and 0.5, for example {9/20}" },
      { q: "In a quiz, Amy scores {17/20}, Ben scores 84% and Cal scores 0.845 of the marks. Who came first?", a: "Amy", w: ["{17/20} = 0.85, so 0.85 > 0.845 > 0.84"] }
    ] }
  }
};

NOTES.U881 = {
  notes: [
    { h: "Unit fractions" },
    { p: "To find {1/5} of an amount, divide it by 5." },
    { svg: bar(5, 1, { labels: ["8", "8", "8", "8", "8"] }), cap: "{1/5} of 40: 40 ÷ 5 = 8" },
    { h: "Other fractions" },
    { key: ["Divide by the bottom, multiply by the top"] },
    { ex: { q: "Find {3/5} of 45.", w: ["{1/5} of 45 = 45 ÷ 5 = 9", "{3/5} = 9 × 3 = **27**"] } },
    { ex: { q: "Hasan had £45. He spent {2/5} of it on a book. How much did the book cost?", w: ["45 ÷ 5 = 9", "9 × 2 = **£18**"] } },
    { ex: { q: "What is {3/10} of 17, as a decimal?", w: ["17 ÷ 10 = 1.7", "1.7 × 3 = **5.1**"] } },
    { ex: { q: "30 students: {3/5} walk to school and the rest come by bus. How many come by bus?", w: ["Walk: 30 ÷ 5 × 3 = 18", "Bus: 30 − 18 = **12**"] } },
    { h: "Working backwards" },
    { ex: { q: "Mira has read {2/7} of her book. She has read 48 pages. How many pages does the book have?", w: ["{2/7} is 48 pages, so {1/7} is 48 ÷ 2 = 24", "Whole book: 24 × 7 = **168 pages**"] } },
    { tip: "Divide by the bottom first, then multiply by the top. To work backwards, divide by the top, then multiply by the bottom." }
  ],
  sheet: {
    title: "Fractions of Amounts (Non-calculator)",
    intro: "Divide by the bottom, multiply by the top.",
    toolkit: ["{a/b} of an amount: ÷ b, then × a", "Working backwards: ÷ a, then × b"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "{1/2} of 34", a: "17" },
        { q: "{1/6} of 42", a: "7" },
        { q: "{1/4} of 36", a: "9" },
        { q: "{1/10} of 90", a: "9" },
        { q: "{2/3} of 21", a: "14" },
        { q: "{3/5} of 45", a: "27" },
        { q: "{3/4} of 28", a: "21" },
        { q: "{5/8} of 48", a: "30" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Amount", "Fraction", "One part", "Answer"], rows: [
        { cells: ["60", "{2/5}", null, null], ans: [null, null, "12", "24"] },
        { cells: ["72", "{5/6}", null, null], ans: [null, null, "12", "60"] },
        { cells: ["56", "{3/7}", null, null], ans: [null, null, "8", "24"] },
        { cells: ["90", "{7/10}", null, null], ans: [null, null, "9", "63"] },
        { cells: ["120", "{3/8}", null, null], ans: [null, null, "15", "45"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "Lena had £35. She spent {4/7} of it on a game. How much did the game cost?", a: "£20" },
        { q: "What is {3/4} of 31, as a decimal?", a: "23.25", w: ["31 ÷ 4 = 7.75", "7.75 × 3"] },
        { q: "What is {2/5} of 13, as a decimal?", a: "5.2", w: ["13 ÷ 5 = 2.6", "2.6 × 2"] },
        { q: "A class of 36 students voted for a trip. {5/9} voted for the zoo and the rest voted for the museum. (a) How many voted for the zoo? (b) How many voted for the museum?", a: "(a) 20 (b) 16", w: ["36 ÷ 9 × 5 = 20", "36 − 20 = 16"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "Mira has read {2/7} of her book. She has read 48 pages. How many pages are in the book?", a: "168", w: ["48 ÷ 2 = 24", "24 × 7"] },
        { q: "Omar has planted {3/5} of a packet of seeds. He has planted 72 seeds. How many seeds were in the packet?", a: "120", w: ["72 ÷ 3 = 24", "24 × 5"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find {2/3} of 24.", lines: ["24 ÷ 2 × 3 = 36"], a: "16", w: ["Divide by the bottom (3), multiply by the top (2)"] },
        { q: "{3/4} of a number is 30. Find the number.", lines: ["{3/4} of 30 = 22.5"], a: "40", w: ["Work backwards: 30 ÷ 3 = 10, 10 × 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "Sam has £80. He spends {1/4} of it on Monday and {2/5} of what is left on Tuesday. How much does he have left?", a: "£36", w: ["Monday: £20, leaving £60", "Tuesday: {2/5} of 60 = £24, leaving £36"] },
      { q: "Show that {3/8} of 64 is the same as {2/5} of 60.", a: "Both are 24", w: ["64 ÷ 8 × 3 = 24", "60 ÷ 5 × 2 = 24"] },
      { q: "{5/9} of 360 tickets are sold on Friday. {1/4} of the rest are sold on Saturday. How many are not sold?", a: "120", w: ["Friday: 200, leaving 160", "Saturday: 40, leaving 120"] }
    ] }
  }
};

NOTES.U916 = {
  notes: [
    { h: "Using a calculator" },
    { p: "Divide by the bottom and multiply by the top, or type the fraction in with the fraction key and multiply." },
    { ex: { q: "Work out {7/12} of 504 cm.", w: ["504 ÷ 12 × 7", "**294 cm**"] } },
    { ex: { q: "Work out {3/8} of 517. Give your answer as a decimal.", w: ["517 ÷ 8 × 3", "**193.875**"] } },
    { ex: { q: "A bottle is 9.6 cm tall. The lid is {3/16} of the total height. What is the height of the rest of the bottle?", w: ["Lid: 9.6 ÷ 16 × 3 = 1.8 cm", "Rest: 9.6 − 1.8 = **7.8 cm**"] } },
    { tip: "Read the question carefully: does it ask for the fraction, or for what is left?" }
  ],
  sheet: {
    title: "Fractions of Amounts (Calculator)",
    intro: "Use a calculator. Show what you typed.",
    toolkit: ["{a/b} of an amount = amount ÷ b × a", "What is left = whole − part"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "{7/12} of 504", a: "294" },
        { q: "{3/11} of 616", a: "168" },
        { q: "{5/9} of 738", a: "410" },
        { q: "{4/15} of 345", a: "92" },
        { q: "{3/8} of 517", a: "193.875" },
        { q: "{5/16} of 342", a: "106.875" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Amount", "Fraction", "Answer"], rows: [
        { cells: ["846 km", "{5/18}", null], ans: [null, null, "235 km"] },
        { cells: ["1240 g", "{7/16}", null], ans: [null, null, "542.5 g"] },
        { cells: ["93.6 m", "{5/12}", null], ans: [null, null, "39 m"] },
        { cells: ["£418", "{3/40}", null], ans: [null, null, "£31.35"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "A rope is 12.6 m long. {5/14} of it is cut off. How long is the piece that is cut off?", a: "4.5 m" },
        { q: "A tin of beans weighs 650 g. {3/8} of the weight is sauce. How much does the sauce weigh?", a: "243.75 g" },
        { q: "A bottle is 9.6 cm tall. The lid is {3/16} of the total height. What is the height of the rest of the bottle?", a: "7.8 cm", w: ["Lid: 1.8 cm", "9.6 − 1.8"] }
      ] },
      { name: "Section D – Multi-step", qs: [
        { q: "A table is 76.5 cm high. The legs are {13/17} of the height. How tall is the rest of the table?", a: "18 cm", w: ["Legs: 76.5 ÷ 17 × 13 = 58.5 cm", "76.5 − 58.5"] },
        { q: "£4250 is shared. Ada gets {7/25}, Bo gets {3/10} and Cy gets the rest. How much does Cy get?", a: "£1785", w: ["Ada £1190, Bo £1275", "4250 − 1190 − 1275"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out {5/12} of 330.", lines: ["330 ÷ 5 × 12 = 792"], a: "137.5", w: ["Divide by 12, multiply by 5"] },
        { q: "A rope is 8.4 m long. {2/7} is cut off. How long is the rest?", lines: ["{2/7} × 8.4 = 2.4 m"], a: "6 m", w: ["2.4 m is the piece cut off", "8.4 − 2.4 = 6"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that {7/13} of 845 is equal to {5/9} of 819.", a: "Both are 455" },
      { q: "A recipe uses {3/8} of a 1.2 kg bag of flour. How many grams of flour are left?", a: "750 g", w: ["Used: 450 g", "1200 − 450"] },
      { q: "{17/20} of a number is 61.2. Find the number.", a: "72", w: ["61.2 ÷ 17 × 20"] }
    ] }
  }
};

NOTES.U554 = {
  notes: [
    { h: "The building blocks" },
    { table: { head: ["Percentage", "How to find it"], rows: [["100%", "the whole amount"], ["50%", "÷ 2"], ["25%", "÷ 4"], ["10%", "÷ 10"], ["5%", "half of 10%"], ["1%", "÷ 100"]] } },
    { ex: { q: "Find 1% of 4300 and 10% of 6500.", w: ["4300 ÷ 100 = **43**", "6500 ÷ 10 = **650**"] } },
    { ex: { q: "Find 3% of 400.", w: ["1% = 4", "3% = 4 × 3 = **12**"] } },
    { ex: { q: "Find 40% of 110 and 5% of 80.", w: ["10% of 110 = 11, so 40% = **44**", "10% of 80 = 8, so 5% = **4**"] } },
    { h: "Combining percentages" },
    { ex: { q: "Find 15% of 25.", w: ["10% = 2.5 and 5% = 1.25", "15% = 2.5 + 1.25 = **3.75**"] } },
    { ex: { q: "A cupcake costs £2. 73% of the price is the cost of making it. How much does it cost to make?", w: ["1% of £2 = 2p, so 73% = 146p", "**£1.46**"] } },
    { ex: { q: "Find 135% of 200 and 1.5% of 600.", w: ["100% = 200, 35% = 70, so 135% = **270**", "1% = 6, 0.5% = 3, so 1.5% = **9**"] } },
    { tip: "5% is half of 10%, not 10% ÷ 5. Check that your answer is sensible: 135% of an amount must be more than the amount." }
  ],
  sheet: {
    title: "Percentages of Amounts (Non-calculator)",
    intro: "Build every percentage from 10%, 5% and 1%.",
    toolkit: ["10%: ÷ 10   5%: half of 10%   1%: ÷ 100", "50%: ÷ 2   25%: ÷ 4"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "1% of 3700", a: "37" },
        { q: "10% of 4800", a: "480" },
        { q: "50% of 74", a: "37" },
        { q: "25% of 96", a: "24" },
        { q: "3% of 500", a: "15" },
        { q: "30% of 140", a: "42" },
        { q: "5% of 140", a: "7" },
        { q: "5% of 260", a: "13" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Amount", "10%", "5%", "1%", "16%"], rows: [
        { cells: ["300", null, null, null, null], ans: [null, "30", "15", "3", "48"] },
        { cells: ["640", null, null, null, null], ans: [null, "64", "32", "6.4", "102.4"] },
        { cells: ["85", null, null, null, null], ans: [null, "8.5", "4.25", "0.85", "13.6"] },
        { cells: ["1200", null, null, null, null], ans: [null, "120", "60", "12", "192"] }
      ] } },
      { name: "Section C – Combining percentages", qs: [
        { q: "Find 15% of 35.", a: "5.25", w: ["10% = 3.5, 5% = 1.75"] },
        { q: "Find 35% of 47.", a: "16.45", w: ["30% = 14.1, 5% = 2.35"] },
        { q: "Find 17% of 420.", a: "71.4", w: ["10% = 42, 5% = 21, 2% = 8.4"] },
        { q: "A sandwich costs £3. 64% of the price is profit. How much profit is made on one sandwich?", a: "£1.92", w: ["1% = 3p, so 64% = 192p"] }
      ] },
      { name: "Section D – Harder percentages", cols: true, qs: [
        { q: "135% of 200", a: "270" },
        { q: "120% of 450", a: "540", w: ["450 + 90"] },
        { q: "2.5% of 600", a: "15", w: ["1% = 6, 0.5% = 3"] },
        { q: "1.2% of 300", a: "3.6", w: ["1% = 3, 0.1% = 0.3, 0.2% = 0.6"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find 5% of 80.", lines: ["10% = 8, so 5% = 16"], a: "4", w: ["5% is half of 10%"] },
        { q: "Find 1% of 3500.", lines: ["3500 ÷ 10 = 350"], a: "35", w: ["1% means ÷ 100"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that 35% of 80 is equal to 80% of 35.", a: "Both are 28" },
      { q: "Find 112.5% of 64.", a: "72", w: ["100% = 64, 10% = 6.4, 2.5% = 1.6"] },
      { q: "A shop keeps 17.5% of a £240 sale as profit. How much profit is that?", a: "£42", w: ["10% = 24, 5% = 12, 2.5% = 6"] }
    ] }
  }
};

NOTES.U349 = {
  notes: [
    { h: "Using a multiplier" },
    { p: "To find a percentage of an amount with a calculator, write the percentage as a decimal and multiply." },
    { key: ["17% → 0.17   7% → 0.07   124% → 1.24   0.8% → 0.008", "Percentage of an amount = decimal × amount"] },
    { ex: { q: "Find 17% of 68.", w: ["0.17 × 68", "**11.56**"] } },
    { ex: { q: "Find 7% of 61.", w: ["7% = 0.07, not 0.7", "0.07 × 61 = **4.27**"] } },
    { ex: { q: "Find 124% of 73.", w: ["1.24 × 73 = **90.52**"] } },
    { ex: { q: "Find 0.8% of 85.", w: ["0.008 × 85 = **0.68**"] } },
    { ex: { q: "Billy surveys 40 people: 37.5% own a dog. He then surveys 80 people: 27.5% own a dog. How many more dog owners are in the second survey?", w: ["0.375 × 40 = 15 and 0.275 × 80 = 22", "22 − 15 = **7**"] } },
    { tip: "A single-digit percentage needs a 0 after the decimal point: 7% = 0.07." }
  ],
  sheet: {
    title: "Percentages of Amounts (Calculator)",
    intro: "Use a decimal multiplier each time.",
    toolkit: ["Percentage ÷ 100 = decimal multiplier", "Answer = multiplier × amount"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "23% of 460", a: "105.8" },
        { q: "37% of 85", a: "31.45" },
        { q: "8% of 57", a: "4.56" },
        { q: "3% of 89", a: "2.67" },
        { q: "156% of 75", a: "117" },
        { q: "4.8% of 325", a: "15.6" },
        { q: "0.6% of 95", a: "0.57" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Amount", "Percentage", "Multiplier", "Answer"], rows: [
        { cells: ["240", "35%", null, null], ans: [null, null, "0.35", "84"] },
        { cells: ["68", "7%", null, null], ans: [null, null, "0.07", "4.76"] },
        { cells: ["125", "132%", null, null], ans: [null, null, "1.32", "165"] },
        { cells: ["412", "2.5%", null, null], ans: [null, null, "0.025", "10.3"] },
        { cells: ["90", "0.3%", null, null], ans: [null, null, "0.003", "0.27"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "A sofa costs £640. A delivery fee of 4.75% of the price is added. How much is the delivery fee?", a: "£30.40" },
        { q: "A flight costs £385. A booking fee of 2.4% is added. How much is the booking fee?", a: "£9.24" },
        { q: "A sunflower is 42 cm tall. In a month it is expected to be 162.5% of this height. How tall should it be?", a: "68.25 cm" },
        { q: "A puppy weighs 3.4 kg. By one year old it should weigh 245% of this. How much should it weigh?", a: "8.33 kg" }
      ] },
      { name: "Section D – Multi-step", qs: [
        { q: "In a survey of 60 people, 35% own a cat. In a second survey of 120 people, 27.5% own a cat. How many more cat owners are in the second survey?", a: "12", w: ["0.35 × 60 = 21", "0.275 × 120 = 33", "33 − 21"] },
        { q: "In class A, 62.5% of 32 students passed a test. In class B, 75% of 28 students passed. Which class had more students pass, and by how many?", a: "Class B, by 1", w: ["A: 20 students", "B: 21 students"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find 7% of 350.", lines: ["350 × 0.7 = 245"], a: "24.5", w: ["7% = 0.07"] },
        { q: "Find 112% of 60.", lines: ["60 × 0.12 = 7.2"], a: "67.2", w: ["112% = 1.12"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that 17.5% of 368 is equal to 23% of 280.", a: "Both are 64.4" },
      { q: "71% of the Earth's surface is water. The surface is about 510 million km². How much is water?", a: "About 362 million km²", w: ["0.71 × 510 = 362.1"] },
      { q: "x% of 250 is 41. Find x.", a: "16.4", w: ["41 ÷ 250 = 0.164"] }
    ] }
  }
};
})();
