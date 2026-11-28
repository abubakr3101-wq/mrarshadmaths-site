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

NOTES.U888 = {
  notes: [
    { h: "Three ways to write the same amount" },
    { p: "A fraction, a decimal and a percentage can all describe exactly the same amount. Per cent means **out of 100**, so 100% is one whole." },
    { svg: bar(10, 4, { labels: ["0.1", "0.1", "0.1", "0.1", "", "", "", "", "", ""] }), cap: "4 out of 10 equal parts are shaded: {4/10} = 0.4 = 40%" },
    { h: "Moving between them" },
    { svg: convert, cap: "The arrows show how to convert in each direction." },
    { key: ["Decimal → percentage: × 100", "Percentage → decimal: ÷ 100", "Fraction → decimal: top ÷ bottom"] },
    { h: "Ones worth knowing by heart" },
    { table: { head: ["Fraction", "Decimal", "Percentage"], rows: [
      ["{1/2}", "0.5", "50%"], ["{1/4}", "0.25", "25%"], ["{3/4}", "0.75", "75%"], ["{1/5}", "0.2", "20%"],
      ["{1/10}", "0.1", "10%"], ["{1/8}", "0.125", "12.5%"], ["{1/3}", "0.333…", "33.3…%"], ["{1/100}", "0.01", "1%"]] } },
    { ex: { q: "Write {3/8} as a decimal and as a percentage.", w: ["3 ÷ 8 = **0.375**", "0.375 × 100 = **37.5%**"] } },
    { ex: { q: "Write {7/25} as a percentage without a calculator.", w: ["Make the bottom 100: {7/25} = {28/100}", "= **28%**"] } },
    { ex: { q: "Write 0.35 as a fraction in its simplest form.", w: ["0.35 is 35 hundredths: {35/100}", "Divide top and bottom by 5: **{7/20}**"] } },
    { ex: { q: "Write 12.5% as a fraction in its simplest form.", w: ["12.5% = {12.5/100} = {125/1000}", "Divide by 125: **{1/8}**"] } },
    { tip: "0.4 is 40%, not 4%. 0.05 is 5%, not 50%. Amounts bigger than one whole are more than 100%: 1.25 = 125%." }
  ],
  sheet: {
    title: "Converting Fractions, Decimals and Percentages",
    intro: "Show your working. Give fractions in their simplest form.",
    toolkit: ["Decimal → % : × 100      % → decimal: ÷ 100", "Fraction → decimal: top ÷ bottom", "% → fraction: write over 100, then simplify"],
    sections: [
      { name: "Section A – Fluency", note: "Convert each one.", cols: true, qs: [
        { q: "0.7 as a percentage", a: "70%" },
        { q: "0.09 as a percentage", a: "9%" },
        { q: "1.35 as a percentage", a: "135%" },
        { q: "45% as a decimal", a: "0.45" },
        { q: "6% as a decimal", a: "0.06" },
        { q: "{3/4} as a decimal", a: "0.75" }
      ] },
      { name: "Section B – Complete the table", note: "Fill in the missing values.", table: {
        head: ["Fraction", "Decimal", "Percentage"],
        rows: [
          { cells: ["{1/5}", null, null], ans: [null, "0.2", "20%"] },
          { cells: [null, "0.35", null], ans: ["{7/20}", null, "35%"] },
          { cells: [null, null, "64%"], ans: ["{16/25}", "0.64", null] },
          { cells: ["{3/8}", null, null], ans: [null, "0.375", "37.5%"] },
          { cells: [null, "0.025", null], ans: ["{1/40}", null, "2.5%"] },
          { cells: [null, null, "140%"], ans: ["{7/5} or 1{2/5}", "1.4", null] }
        ] } },
      { name: "Section C – Shaded shapes and problems", qs: [
        { q: "What fraction, decimal and percentage of the bar is shaded?", svg: bar(20, 7, { w: 400, h: 36 }), a: "{7/20} = 0.35 = 35%", w: ["7 of 20 parts: {7/20} = {35/100}"] },
        { q: "What percentage of the circle is shaded?", svg: pie(8, 3, { r: 55 }), a: "37.5%", w: ["{3/8} = 3 ÷ 8 = 0.375"] },
        { q: "What percentage of the grid is shaded?", svg: grid(5, 10, 18), a: "36%", w: ["18 out of 50 = {36/100}"] },
        { q: "Ali scored {17/20} in a test. Ben scored 84%. Who did better? Show how you know.", a: "Ali", w: ["{17/20} = {85/100} = 85%", "85% > 84%"] }
      ] },
      { name: "Section D – Harder conversions", cols: true, qs: [
        { q: "{2/3} as a percentage, to 1 decimal place", a: "66.7%", w: ["2 ÷ 3 = 0.6666…"] },
        { q: "0.125 as a fraction", a: "{1/8}", w: ["{125/1000} ÷ 125"] },
        { q: "17.5% as a fraction", a: "{7/40}", w: ["{17.5/100} = {175/1000} ÷ 25"] },
        { q: "1{3/4} as a percentage", a: "175%", w: ["1{3/4} = 1.75"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Jo converts 0.6 to a percentage.", lines: ["0.6 = 6%"], a: "60%", w: ["Jo did not multiply by 100. 0.6 × 100 = 60"] },
        { q: "Mo converts {3/5} to a decimal.", lines: ["{3/5} = 0.35"], a: "0.6", w: ["Mo just wrote the digits 3 and 5 after the point. Divide: 3 ÷ 5 = 0.6"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write {7/12} as a percentage, to 1 decimal place.", a: "58.3%", w: ["7 ÷ 12 = 0.58333…", "× 100 = 58.333…"] },
      { q: "Show that ~0.15 + {3/20} = 30%~.", a: "~0.15 + 0.15 = 0.3 = 30%~", w: ["{3/20} = {15/100} = 0.15"] },
      { q: "{x/40} = 0.35. Find x.", a: "x = 14", w: ["x = 0.35 × 40"] },
      { q: "Which is bigger, {5/16} or 31%? Show your working.", a: "{5/16}", w: ["5 ÷ 16 = 0.3125 = 31.25%", "31.25% > 31%"] }
    ] }
  }
};

NOTES.U594 = {
  notes: [
    { h: "Make them all the same type" },
    { p: "You can't easily compare {3/7} with 42%. Change everything into **decimals**, compare those, then write the answer using the **original** numbers." },
    { steps: ["Convert each value to a decimal (to 3 or 4 decimal places).", "Line the decimals up by the decimal point and compare digit by digit.", "Write the original values in order."] },
    { ex: { q: "Put in order, smallest first: 0.43, {3/7}, 42%, {4/9}",
      svg: markLine({ min: 0.41, max: 0.45, step: 0.01, minor: 0.002, w: 500, pts: [{ v: 0.42, lab: "42%" }, { v: 3 / 7, lab: "3/7" }, { v: 0.43, lab: "0.43" }, { v: 4 / 9, lab: "4/9" }] }, "A number line from 0.41 to 0.45 showing 42% at 0.42, 3/7 at about 0.4286, 0.43, and 4/9 at about 0.4444."),
      w: ["0.43 → 0.430", "{3/7} → 3 ÷ 7 = 0.4285…", "42% → 0.420", "{4/9} → 4 ÷ 9 = 0.4444…", "Order: **42%, {3/7}, 0.43, {4/9}**"] } },
    { ex: { q: "Which is larger, 0.605 or {5/8}?", w: ["{5/8} = 0.625", "Compare 0.605 and 0.625: the hundredths digit 2 is bigger than 0", "**{5/8}** is larger"] } },
    { h: "Using inequality signs" },
    { key: ["< means 'is less than'      > means 'is greater than'", "The open end faces the bigger number: 0.6 < {5/8}"] },
    { tip: "More digits does not mean bigger: 0.605 is smaller than 0.62. Fill gaps with zeros (0.620) so every decimal has the same number of places." }
  ],
  sheet: {
    title: "Ordering Fractions, Decimals and Percentages",
    intro: "Convert to decimals first. Answer using the original numbers.",
    toolkit: ["Fraction → decimal: top ÷ bottom      % → decimal: ÷ 100", "Line up the decimal points and compare digit by digit."],
    sections: [
      { name: "Section A – Fluency", note: "Write < or > between each pair.", cols: true, qs: [
        { q: "0.7 ☐ 0.65", a: "0.7 > 0.65" },
        { q: "0.38 ☐ 0.4", a: "0.38 < 0.4" },
        { q: "{1/4} ☐ 0.3", a: "{1/4} < 0.3", w: ["0.25 < 0.3"] },
        { q: "45% ☐ 0.405", a: "45% > 0.405", w: ["0.45 > 0.405"] },
        { q: "{3/5} ☐ 58%", a: "{3/5} > 58%", w: ["0.6 > 0.58"] },
        { q: "0.09 ☐ 10%", a: "0.09 < 10%", w: ["0.09 < 0.10"] }
      ] },
      { name: "Section B – Convert, then order", note: "Fill in the decimal column, then number the values 1 (smallest) to 4.", table: {
        head: ["Value", "Decimal", "Order"],
        rows: [
          { cells: ["{5/8}", null, null], ans: [null, "0.625", "4"] },
          { cells: ["0.6", null, null], ans: [null, "0.6", "2"] },
          { cells: ["58%", null, null], ans: [null, "0.58", "1"] },
          { cells: ["0.605", null, null], ans: [null, "0.605", "3"] }
        ] } },
      { name: "Section C – Put in order", note: "Smallest first.", qs: [
        { q: "{2/3}, 0.67, 66%, {13/20}", a: "{13/20}, 66%, {2/3}, 0.67", w: ["0.6666…, 0.67, 0.66, 0.65"] },
        { q: "{7/8}, 0.87, 88%, 0.8", a: "0.8, 0.87, {7/8}, 88%", w: ["0.875, 0.87, 0.88, 0.8"] },
        { q: "1.2, {5/4}, 115%, 1{1/10}", a: "1{1/10}, 115%, 1.2, {5/4}", w: ["1.2, 1.25, 1.15, 1.1"] },
        { q: "Mark these on the number line: 0.27, {3/11}, 27.5%", svg: markLine({ min: 0.26, max: 0.28, step: 0.005, minor: 0.001, w: 480, fmt: v => v.toFixed(3) }, "A blank number line from 0.26 to 0.28"),
          a: "0.27 < {3/11} < 27.5%", w: ["{3/11} = 0.2727…, 27.5% = 0.275"] }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "Three shops have a sale. Shop A: {1/3} off. Shop B: 30% off. Shop C: 0.35 off. Which shop gives the biggest discount?", a: "Shop C", w: ["0.333…, 0.30, 0.35"] },
        { q: "In a test, Sara got {19/25}, Tom got 77% and Una got 0.765 of the marks. Put them in order, highest first.", a: "Tom, Una, Sara", w: ["Sara {19/25} = 0.76", "Tom 0.77, Una 0.765"] },
        { q: "Write down a fraction that lies between 0.6 and 65%.", a: "Any value between 0.6 and 0.65, for example {5/8} or {31/50}" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Kai orders these from smallest.", lines: ["0.8, 0.75, 0.125"], a: "0.125, 0.75, 0.8", w: ["Kai thought more digits means bigger. 0.800 > 0.750 > 0.125"] },
        { q: "Lena compares {4/5} and 45%.", lines: ["45% is bigger because 45 > 4 and 45 > 5"], a: "{4/5} is bigger", w: ["Lena compared the digits, not the values. {4/5} = 0.8 = 80%, and 80% > 45%"] }
      ] }
    ],
    ext: { qs: [
      { q: "Put in order, smallest first: {5/12}, 0.42, 41.6%, {3/7}", a: "41.6%, {5/12}, 0.42, {3/7}", w: ["{5/12} = 0.41666…", "41.6% = 0.416", "{3/7} = 0.42857…"] },
      { q: "Find a fraction with denominator 9 that lies between 0.5 and 0.6.", a: "{5/9}", w: ["{5/9} = 0.555…"] },
      { q: "x is a whole number and {x/20} lies between 0.62 and 70%. Find all possible values of x.", a: "x = 13", w: ["0.62 × 20 = 12.4 and 0.7 × 20 = 14", "x must be bigger than 12.4 and less than 14"] }
    ] }
  }
};

NOTES.U881 = {
  notes: [
    { h: "Divide by the bottom, times by the top" },
    { p: "To find {3/5} of 40, split 40 into 5 equal parts, then take 3 of them." },
    { svg: bar(5, 3, { labels: ["8", "8", "8", "8", "8"], total: "40" }), cap: "40 ÷ 5 = 8 in each part. 3 parts = 24." },
    { key: ["Fraction of an amount: ÷ by the denominator, then × by the numerator"] },
    { ex: { q: "Find {3/7} of 56.", w: ["56 ÷ 7 = 8", "8 × 3 = **24**"] } },
    { ex: { q: "Find {5/8} of £36.", w: ["36 ÷ 8 = 4.5", "4.5 × 5 = **£22.50**"] } },
    { h: "Working backwards" },
    { p: "If you know what a fraction of the amount is worth, find one part first, then the whole." },
    { ex: { q: "{2/5} of a number is 18. What is the number?", svg: bar(5, 2, { labels: ["9", "9", "", "", ""], total: "?" }),
      w: ["2 parts = 18, so 1 part = 9", "5 parts = 9 × 5 = **45**"] } },
    { tip: "Divide first, then multiply. It keeps the numbers small, so it is easier without a calculator. Write money with two decimal places: £22.50, not £22.5." }
  ],
  sheet: {
    title: "Fractions of Amounts (Non-Calculator)",
    intro: "No calculator. Show your working.",
    toolkit: ["Find {a/b} of an amount: ÷ b, then × a", "Working backwards: find one part first"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "{1/6} of 42", a: "7" }, { q: "{3/5} of 40", a: "24" }, { q: "{2/3} of 27", a: "18" },
        { q: "{5/8} of 64", a: "40" }, { q: "{7/10} of 90", a: "63" }, { q: "{4/9} of 72", a: "32" }
      ] },
      { name: "Section B – Bar models", note: "Use the bar model to answer each question.", qs: [
        { q: "Find {3/4} of 120.", svg: bar(4, 3, { total: "120", w: 320 }), a: "90", w: ["120 ÷ 4 = 30", "30 × 3"] },
        { q: "Find {5/6} of 3.6 kg.", svg: bar(6, 5, { total: "3.6 kg", w: 360 }), a: "3 kg", w: ["3.6 ÷ 6 = 0.6", "0.6 × 5"] },
        { q: "Find {2/7} of £84.", svg: bar(7, 2, { total: "£84", w: 350 }), a: "£24", w: ["84 ÷ 7 = 12", "12 × 2"] }
      ] },
      { name: "Section C – Problems", qs: [
        { q: "A jacket costs £35. In a sale it has {2/5} off. How much does it cost in the sale?", a: "£21", w: ["{2/5} of 35 = 14", "35 − 14 = 21"] },
        { q: "There are 32 students in a class. {3/8} of them are boys. How many are girls?", a: "20", w: ["{3/8} of 32 = 12 boys", "32 − 12 = 20"] },
        { q: "Sam spends {1/3} of £48 on a game and {1/4} of £48 on food. How much is left?", a: "£20", w: ["16 + 12 = 28", "48 − 28 = 20"] },
        { q: "Which is bigger: {3/4} of 60 or {2/3} of 66?", a: "{3/4} of 60", w: ["{3/4} of 60 = 45", "{2/3} of 66 = 44"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "{1/5} of a number is 14. Find the number.", a: "70", w: ["14 × 5"] },
        { q: "{3/8} of a number is 27. Find the number.", svg: bar(8, 3, { total: "?", w: 400 }), a: "72", w: ["1 part = 27 ÷ 3 = 9", "8 parts = 72"] },
        { q: "After spending {2/5} of her money, Mia has £33 left. How much did she start with?", a: "£55", w: ["£33 is {3/5} of the money", "1 fifth = 11, so 5 fifths = 55"] },
        { q: "{2/3} of A = {1/2} of 36. Find A.", a: "A = 27", w: ["{1/2} of 36 = 18", "{2/3} of A = 18, so {1/3} of A = 9"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find {3/4} of 28.", lines: ["28 ÷ 3 = 9.33…", "9.33… × 4 = 37.3"], a: "21", w: ["They divided by the numerator and multiplied by the denominator. 28 ÷ 4 = 7, then 7 × 3"] },
        { q: "{2/5} of a number is 30. Find the number.", lines: ["{2/5} of 30 = 12"], a: "75", w: ["30 is the part, not the whole. 1 fifth = 15, so the number is 15 × 5"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find {2/3} of {3/4} of 48.", a: "24", w: ["{3/4} of 48 = 36", "{2/3} of 36 = 24"] },
      { q: "A tank holds 120 litres. It is {3/8} full. How many more litres are needed to fill it?", a: "75 litres", w: ["{3/8} of 120 = 45", "120 − 45 = 75"] },
      { q: "Show that {3/5} of 45 is the same as {9/10} of 30.", a: "~27 = 27~", w: ["45 ÷ 5 × 3 = 27", "30 ÷ 10 × 9 = 27"] },
      { q: "Ravi gives {1/4} of his sweets to Ella and {1/3} of what is left to Jack. He has 30 sweets left. How many did he start with?", a: "60", w: ["After Ella: {3/4} left. Jack gets {1/3} of that, so {2/3} of {3/4} = {1/2} is left", "{1/2} of the sweets = 30"] }
    ] }
  }
};

NOTES.U916 = {
  notes: [
    { h: "Same method, harder numbers" },
    { p: "The method is the same as without a calculator: divide by the denominator, then multiply by the numerator. The calculator just handles awkward numbers." },
    { key: ["{a/b} of x = x ÷ b × a"] },
    { ex: { q: "Find {5/9} of 247.5.", w: ["247.5 ÷ 9 × 5 = **137.5**"] } },
    { ex: { q: "Find {4/15} of £1240. Give your answer to the nearest penny.", w: ["1240 ÷ 15 × 4 = 330.666…", "= **£330.67**"] } },
    { h: "Using the fraction button" },
    { p: "Most scientific calculators have a fraction key (it looks like ▭/▭). Type the fraction, then × the amount. Press S⇔D to change the answer into a decimal." },
    { ex: { q: "A plot of land is 3250 m². {7/13} of it is used for crops. What area is not used for crops?", w: ["{7/13} × 3250 = 1750 m² for crops", "3250 − 1750 = **1500 m²**"] } },
    { tip: "Check your answer makes sense. {5/9} is a bit more than a half, so {5/9} of 247.5 should be a bit more than 124. Round money to 2 decimal places." }
  ],
  sheet: {
    title: "Fractions of Amounts (Calculator)",
    intro: "Calculator allowed. Round money to the nearest penny.",
    toolkit: ["{a/b} of x = x ÷ b × a", "Check: does the size of the answer make sense?"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "{7/12} of 352.8", a: "205.8" }, { q: "{3/7} of 98.7", a: "42.3" }, { q: "{11/16} of 532", a: "365.75" },
        { q: "{13/20} of 86.4", a: "56.16" }, { q: "{3/8} of £45.60", a: "£17.10" }, { q: "{2/7} of £59.99", a: "£17.14", w: ["17.14… to the nearest penny"] }
      ] },
      { name: "Section B – Estimate, then calculate", note: "Estimate first using rounded numbers, then use a calculator.", table: {
        head: ["Question", "Estimate", "Calculator answer"],
        rows: [
          { cells: ["{1/4} of 398", null, null], ans: [null, "100", "99.5"] },
          { cells: ["{2/3} of 61.5", null, null], ans: [null, "40", "41"] },
          { cells: ["{5/6} of 1275", null, null], ans: [null, "1000", "1062.5"] },
          { cells: ["{9/10} of 47.3", null, null], ans: [null, "45", "42.57"] }
        ] } },
      { name: "Section C – Problems", qs: [
        { q: "A car costs £12 480. Mr Khan pays a deposit of {3/16} of the price. How much is the deposit?", a: "£2340", w: ["12480 ÷ 16 × 3"] },
        { q: "A field has an area of 3250 m². {7/13} of it is used for crops. What area is NOT used for crops?", a: "1500 m²", w: ["{7/13} × 3250 = 1750", "3250 − 1750"] },
        { q: "A recipe uses {5/8} of a 1.5 kg bag of flour. How many grams of flour are left?", a: "562.5 g", w: ["{3/8} is left: 1500 ÷ 8 × 3"] },
        { q: "Zara earns £1845 a month. She spends {2/9} on rent and {1/5} on food. How much does she have left?", a: "£1066", w: ["Rent: 1845 ÷ 9 × 2 = 410", "Food: 1845 ÷ 5 = 369", "1845 − 410 − 369 = 1066"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "{4/7} of a number is 105.6. Find the number.", a: "184.8", w: ["105.6 ÷ 4 × 7"] },
        { q: "{5/12} of a journey is 37.5 km. How long is the whole journey?", a: "90 km", w: ["37.5 ÷ 5 × 12"] },
        { q: "After {3/11} of the tickets were sold, 1928 tickets were left. How many tickets were there?", a: "2651", w: ["1928 is {8/11} of the tickets", "1928 ÷ 8 × 11 = 2651"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find {5/9} of 247.5.", lines: ["247.5 ÷ 5 × 9 = 445.5"], a: "137.5", w: ["Divided by the numerator. It should be ÷ 9 then × 5. {5/9} of something must be smaller than it"] },
        { q: "Find {2/7} of £59.99 to the nearest penny.", lines: ["59.99 ÷ 7 × 2 = 17.14…", "Answer: £17.1"], a: "£17.14", w: ["Money needs 2 decimal places"] }
      ] }
    ],
    ext: { qs: [
      { q: "Which is bigger: {7/9} of 46.8 or {11/15} of 49.5? By how much?", a: "{7/9} of 46.8, by 0.1", w: ["{7/9} × 46.8 = 36.4", "{11/15} × 49.5 = 36.3", "36.4 − 36.3 = 0.1"] },
      { q: "A school has 1260 students. {4/9} are in KS3 and {3/7} of the rest are in KS4. How many are in neither?", a: "400", w: ["KS3: 560. Rest: 700", "KS4: {3/7} × 700 = 300", "700 − 300 = 400"] },
      { q: "Show that {3/8} of 2.4 is equal to {9/20} of 2.", a: "~0.9 = 0.9~", w: ["2.4 ÷ 8 × 3 = 0.9", "2 ÷ 20 × 9 = 0.9"] }
    ] }
  }
};

NOTES.U554 = {
  notes: [
    { h: "Build any percentage from easy pieces" },
    { p: "Without a calculator, find a few easy percentages and add them together." },
    { table: { head: ["Percentage", "How to find it", "Example: of 240"], rows: [
      ["100%", "the whole amount", "240"], ["50%", "÷ 2", "120"], ["25%", "÷ 4", "60"], ["10%", "÷ 10", "24"], ["5%", "half of 10%", "12"], ["1%", "÷ 100", "2.4"]] } },
    { svg: bar(10, 3, { labels: ["24", "24", "24", "", "", "", "", "", "", ""], total: "240 = 100%" }), cap: "Each tenth of 240 is 24, so 30% of 240 = 3 × 24 = 72" },
    { ex: { q: "Find 35% of 80.", w: ["10% = 8, so 30% = 24", "5% = 4", "35% = 24 + 4 = **28**"] } },
    { ex: { q: "Find 17% of 300.", w: ["10% = 30, 5% = 15, 1% = 3", "17% = 10% + 5% + 1% + 1%", "= 30 + 15 + 3 + 3 = **51**"] } },
    { ex: { q: "Find 95% of 60.", w: ["5% = 3", "95% = 100% − 5% = 60 − 3 = **57**"] } },
    { tip: "x% of y is the same as y% of x. So 8% of 50 = 50% of 8 = 4. Use whichever is easier!" }
  ],
  sheet: {
    title: "Percentages of Amounts (Non-Calculator)",
    intro: "No calculator. Show your working.",
    toolkit: ["10% = ÷ 10      1% = ÷ 100      5% = half of 10%", "50% = ÷ 2      25% = ÷ 4      Build others by adding"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "10% of 340", a: "34" }, { q: "5% of 180", a: "9" }, { q: "1% of 350", a: "3.5" },
        { q: "35% of 80", a: "28" }, { q: "15% of 260", a: "39" }, { q: "75% of 48", a: "36" }
      ] },
      { name: "Section B – Build it up", note: "Fill in the table for the amount 360.", table: {
        head: ["10%", "5%", "1%", "20%", "45%", "12%"],
        rows: [
          { cells: [null, null, null, null, null, null], ans: ["36", "18", "3.6", "72", "162", "43.2"] }
        ] } },
      { name: "Section C – Problems", qs: [
        { q: "A coat costs £120. It is reduced by 15%. How much money is taken off?", a: "£18", w: ["10% = 12, 5% = 6"] },
        { q: "A school has 640 students. 45% walk to school. How many walk?", a: "288", w: ["10% = 64, 40% = 256", "5% = 32", "256 + 32"] },
        { q: "Which is greater: 30% of 70 or 70% of 30?", a: "They are the same (21)", w: ["30% of 70 = 21", "70% of 30 = 21"] },
        { q: "The bar shows £60. What is 12.5% of £60?", svg: bar(8, 1, { total: "£60", w: 360 }), a: "£7.50", w: ["12.5% = {1/8}", "60 ÷ 8 = 7.5"] }
      ] },
      { name: "Section D – Harder percentages", cols: true, qs: [
        { q: "17% of 300", a: "51", w: ["30 + 15 + 3 + 3"] },
        { q: "95% of 60", a: "57", w: ["60 − 3"] },
        { q: "2.5% of 840", a: "21", w: ["10% = 84, 5% = 42, 2.5% = 21"] },
        { q: "8% of 50", a: "4", w: ["= 50% of 8"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find 5% of 80.", lines: ["5% = 80 ÷ 5 = 16"], a: "4", w: ["Dividing by 5 finds 20%, not 5%. 10% = 8, so 5% = 4"] },
        { q: "Find 15% of 40.", lines: ["10% = 4", "5% = 2", "15% = 4 × 2 = 8"], a: "6", w: ["The parts should be added, not multiplied: 4 + 2"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find 37.5% of 96.", a: "36", w: ["37.5% = {3/8}", "96 ÷ 8 × 3"] },
      { q: "Show that 16% of 25 is 4.", a: "~16% of 25 = 25% of 16 = 4~", w: ["25% of 16 = 16 ÷ 4"] },
      { q: "45% of a number is 27. What is 15% of the same number?", a: "9", w: ["15% is a third of 45%", "27 ÷ 3"] },
      { q: "Amy says 'To find 20% you divide by 20.' Use 20% of 60 to show she is wrong.", a: "20% of 60 = 12, but 60 ÷ 20 = 3", w: ["20% = {1/5}, so divide by 5"] }
    ] }
  }
};

NOTES.U349 = {
  notes: [
    { h: "Use a decimal multiplier" },
    { p: "With a calculator, change the percentage into a decimal (÷ 100) and multiply. This decimal is called the **multiplier**." },
    { key: ["x% of an amount = (x ÷ 100) × amount"] },
    { table: { head: ["Percentage", "Multiplier"], rows: [["23%", "0.23"], ["17.5%", "0.175"], ["8%", "0.08"], ["0.5%", "0.005"], ["112%", "1.12"]] } },
    { ex: { q: "Find 23% of 418.", w: ["0.23 × 418 = **96.14**"] } },
    { ex: { q: "Find 3.5% of £68 000.", w: ["3.5% = 0.035", "0.035 × 68 000 = **£2380**"] } },
    { ex: { q: "A shirt costs £36.95. Find 60% of the price.", w: ["0.6 × 36.95 = 22.17", "= **£22.17**"] } },
    { tip: "8% is 0.08, not 0.8 (that is 80%). Always divide by 100: move the digits two places." }
  ],
  sheet: {
    title: "Percentages of Amounts (Calculator)",
    intro: "Calculator allowed. Round money to the nearest penny.",
    toolkit: ["Multiplier = percentage ÷ 100", "x% of an amount = multiplier × amount"],
    sections: [
      { name: "Section A – Fluency", note: "Write each percentage as a multiplier.", cols: true, qs: [
        { q: "37%", a: "0.37" }, { q: "4%", a: "0.04" }, { q: "12.5%", a: "0.125" },
        { q: "0.8%", a: "0.008" }, { q: "130%", a: "1.3" }, { q: "99%", a: "0.99" }
      ] },
      { name: "Section B – Calculate", note: "Fill in the table.", table: {
        head: ["Question", "Multiplier", "Answer"],
        rows: [
          { cells: ["17.5% of 64", null, null], ans: [null, "0.175", "11.2"] },
          { cells: ["8.5% of 2600", null, null], ans: [null, "0.085", "221"] },
          { cells: ["62% of 37.5", null, null], ans: [null, "0.62", "23.25"] },
          { cells: ["3.2% of 850", null, null], ans: [null, "0.032", "27.2"] },
          { cells: ["112% of 45", null, null], ans: [null, "1.12", "50.4"] }
        ] } },
      { name: "Section C – Problems", qs: [
        { q: "VAT is charged at 20%. How much VAT is charged on a laptop costing £429.99?", a: "£86.00", w: ["0.2 × 429.99 = 85.998"] },
        { q: "A town has a population of 68 000. 3.5% are over 90. How many people is that?", a: "2380", w: ["0.035 × 68000"] },
        { q: "A tip of 15% is added to a bill of £24.80. How much is the tip?", a: "£3.72", w: ["0.15 × 24.80"] },
        { q: "In a survey of 1500 people, 0.6% had never used a mobile phone. How many people is that?", a: "9 people", w: ["0.006 × 1500 = 9"] }
      ] },
      { name: "Section D – Compare", qs: [
        { q: "Which is greater: 13% of 270 or 27% of 130?", a: "They are equal (35.1)", w: ["0.13 × 270 = 35.1", "0.27 × 130 = 35.1"] },
        { q: "Shop A takes 18% off £64. Shop B takes 22% off £52. Which discount is bigger, and by how much?", a: "Shop A, by £0.08", w: ["A: 0.18 × 64 = 11.52", "B: 0.22 × 52 = 11.44"] },
        { q: "Find 0.5% of £3 600 000.", a: "£18 000", w: ["0.005 × 3600000"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find 8% of 250.", lines: ["0.8 × 250 = 200"], a: "20", w: ["8% is 0.08, not 0.8. 0.08 × 250 = 20"] },
        { q: "Find 17.5% of 64.", lines: ["17.5 × 64 = 1120"], a: "11.2", w: ["They forgot to divide by 100. 0.175 × 64 = 11.2"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find 2.75% of 18 400.", a: "506", w: ["0.0275 × 18400"] },
      { q: "Show that 35% of 46 + 65% of 46 = 46.", a: "~16.1 + 29.9 = 46~", w: ["35% + 65% = 100%"] },
      { q: "x% of 640 is 76.8. Find x.", a: "x = 12", w: ["76.8 ÷ 640 = 0.12"] }
    ] }
  }
};
})();
