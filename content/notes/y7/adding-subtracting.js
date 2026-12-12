// Year 7 Autumn: Adding and subtracting. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { column } = window.Y7D;
const { tbl } = window.D;

// ---------- M928 Adding integers ----------
NOTES.M928 = {
  notes: [
    { h: "The column method" },
    { p: "Line the numbers up by place value: ones under ones, tens under tens. Add each column, starting from the **ones** on the right." },
    { ex: { q: "Work out 614 + 235.", svg: column({ nums: ["614", "235"], ans: "849" }, "Column addition: 614 plus 235 equals 849."), w: ["Ones: 4 + 5 = 9", "Tens: 1 + 3 = 4", "Hundreds: 6 + 2 = 8", "**849**"] } },
    { h: "Carrying" },
    { p: "If a column adds to 10 or more, write the ones digit and **carry** the tens digit into the next column." },
    { ex: { q: "Work out 374 + 51.", svg: column({ nums: ["374", "51"], ans: "425", carry: "1  " }, "Column addition: 374 plus 51 equals 425, with a 1 carried into the hundreds."), w: ["Ones: 4 + 1 = 5", "Tens: 7 + 5 = 12. Write 2, carry 1", "Hundreds: 3 + 1 = 4", "**425**"] } },
    { h: "Adding three numbers" },
    { ex: { q: "Ishaan mixes 348 g of flour, 40 g of sugar and 215 g of butter. What is the total mass?", w: ["348 + 40 + 215", "Ones: 8 + 0 + 5 = 13. Write 3, carry 1", "Tens: 4 + 4 + 1 + 1 = 10. Write 0, carry 1", "Hundreds: 3 + 2 + 1 = 6", "**603 g**"] } },
    { ex: { q: "Add together 718, 3506 and 49.", svg: column({ nums: ["718", "3506", "49"], ans: "4273", carry: "1 2 " }, "Column addition of 718, 3506 and 49 giving 4273, with a 2 carried into the tens and a 1 into the thousands."), w: ["Ones: 8 + 6 + 9 = 23. Write 3, **carry 2**", "Tens: 1 + 0 + 4 + 2 = 7", "Hundreds: 7 + 5 = 12. Write 2, carry 1", "Thousands: 3 + 1 = 4", "**4273**"] } },
    { tip: "Line up the numbers from the right. 51 goes under the 74 of 374, not under the 37." }
  ],
  sheet: {
    title: "Adding Integers",
    intro: "Use the column method. Show your carries.",
    toolkit: ["Line up ones under ones", "Column total 10 or more: write the ones, carry the tens"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "523 + 241", a: "764" },
        { q: "405 + 382", a: "787" },
        { q: "136 + 52", a: "188" },
        { q: "617 + 71", a: "688" },
        { q: "458 + 37", a: "495" },
        { q: "266 + 58", a: "324" },
        { q: "709 + 95", a: "804" },
        { q: "384 + 27", a: "411" }
      ] },
      { name: "Section B – Complete the table", note: "Add the three numbers.", table: { head: ["Numbers", "Total"], rows: [
        { cells: ["125,   302,   61", null], ans: [null, "488"] },
        { cells: ["246,   38,   515", null], ans: [null, "799"] },
        { cells: ["637,   2405,   58", null], ans: [null, "3100"] },
        { cells: ["829,   3617,   47", null], ans: [null, "4493"] },
        { cells: ["95,   486,   1378", null], ans: [null, "1959"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A cake uses 236 g of flour, 85 g of sugar and 140 g of butter. What is the total mass?", a: "461 g" },
        { q: "A school has 418 boys and 397 girls. How many pupils are there altogether?", a: "815" },
        { q: "A coach travels 287 km, then 164 km, then 58 km. How far does it travel in total?", a: "509 km" },
        { q: "A triangle has sides of 125 cm, 98 cm and 147 cm. Find its perimeter.", a: "370 cm" }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "Find the missing number: ~□ + 245 = 683~", a: "438", w: ["683 − 245"] },
        { q: "Find the missing digits: ~4□7 + 26□ = 723~", a: "457 + 266 = 723", w: ["Ones: 7 + □ ends in 3, so □ = 6 (carry 1)", "Tens: □ + 6 + 1 = 12, so □ = 5 (carry 1)"] },
        { q: "What must be added to 1758 to make 3000?", a: "1242" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 374 + 51.", lines: ["  374", "+ 51", "= 884"], a: "425", w: ["51 was lined up under the 37, as if it were 510", "Line up the ones: 374 + 51 = 425"] },
        { q: "Work out 568 + 275.", lines: ["568 + 275 = 733"], a: "843", w: ["The carries were not added", "Ones 13: write 3, carry 1. Tens 6 + 7 + 1 = 14: write 4, carry 1. Hundreds 5 + 2 + 1 = 8"] }
      ] }
    ],
    ext: { qs: [
      { q: "Three numbers add up to 1000. Two of them are 387 and 249. Find the third number.", a: "364", w: ["387 + 249 = 636", "1000 − 636"] },
      { q: "Use the digits 1, 2, 3, 4, 5 and 6 once each to make two 3-digit numbers with the largest possible total.", a: "1173 (for example 641 + 532)", w: ["Put 6 and 5 in the hundreds, 4 and 3 in the tens, 2 and 1 in the ones"] },
      { q: "Add together 2958, 1647 and 395.", a: "5000" },
      { q: "Ishaan says 2958 + 1647 = 3605. Use an estimate to show he is wrong.", a: "3000 + 1600 = 4600, so the answer must be about 4600 (it is 4605)" }
    ] }
  }
};

// ---------- M429 Adding decimals ----------
const prices = tbl([["Item", "Pen", "Notebook", "Bag", "Calculator"], ["Price", "£1.45", "£3.80", "£12", "£8.99"]], "Price list: pen £1.45, notebook £3.80, bag £12, calculator £8.99.");
const rain = tbl([["Day", "Mon", "Tue", "Wed", "Thu", "Fri"], ["Rain (mm)", "4.6", "0.85", "12", "3.27", "6.4"]], "Rainfall: Monday 4.6 mm, Tuesday 0.85 mm, Wednesday 12 mm, Thursday 3.27 mm, Friday 6.4 mm.");
NOTES.M429 = {
  notes: [
    { h: "Adding decimals" },
    { p: "Line up the **decimal points**. Then add like whole numbers, starting from the right. The decimal point in the answer goes straight under the others." },
    { ex: { q: "Work out 5.3 + 2.6.", svg: column({ nums: ["5.3", "2.6"], ans: "7.9" }, "Column addition: 5.3 plus 2.6 equals 7.9."), w: ["Tenths: 3 + 6 = 9", "Ones: 5 + 2 = 7", "**7.9**"] } },
    { ex: { q: "Work out 7.45 + 3.27.", svg: column({ nums: ["7.45", "3.27"], ans: "10.72", carry: "1 .1 " }, "Column addition: 7.45 plus 3.27 equals 10.72."), w: ["Hundredths: 5 + 7 = 12. Write 2, carry 1", "Tenths: 4 + 2 + 1 = 7", "Ones: 7 + 3 = 10", "**10.72**"] } },
    { h: "Money" },
    { ex: { q: "Football boots cost £56.49 and a kit costs £38. How much do they cost altogether?", w: ["Write £38 as £38.00", "56.49 + 38.00", "**£94.49**"] } },
    { h: "Using a table" },
    { svg: rain, cap: "Rainfall on five days." },
    { ex: { q: "How much rain fell on Monday, Thursday and Friday altogether?", w: ["4.6 + 3.27 + 6.4", "Fill the gaps with zeros: 4.60 + 3.27 + 6.40", "**14.27 mm**"] } },
    { h: "Whole numbers and decimals together" },
    { ex: { q: "Add together 83.14, 72.005 and 688.", svg: column({ nums: ["83.14", "72.005", "688"], ans: "843.145", carry: "21 .   " }, "Column addition of 83.14, 72.005 and 688 giving 843.145."), w: ["688 has its decimal point at the end: 688.000", "Ones: 3 + 2 + 8 = 13. Write 3, carry 1", "Tens: 8 + 7 + 8 + 1 = 24. Write 4, **carry 2**", "Hundreds: 6 + 2 = 8", "**843.145**"] } },
    { tip: "A whole number has its decimal point at the end: 688 = 688.0. Never line up 688 under the decimals." }
  ],
  sheet: {
    title: "Adding Decimals",
    intro: "Line up the decimal points.",
    toolkit: ["Decimal points in a straight line", "Fill gaps with zeros: 4.6 = 4.60,  12 = 12.00"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "2.4 + 3.5", a: "5.9" },
        { q: "6.1 + 1.7", a: "7.8" },
        { q: "4.32 + 2.45", a: "6.77" },
        { q: "3.8 + 2.6", a: "6.4" },
        { q: "5.67 + 2.85", a: "8.52" },
        { q: "9.48 + 3.76", a: "13.24" },
        { q: "0.75 + 0.6", a: "1.35" },
        { q: "12.5 + 3.84", a: "16.34" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Answer"], rows: [
        { cells: ["4.6 + 3", null], ans: [null, "7.6"] },
        { cells: ["2.75 + 1.5", null], ans: [null, "4.25"] },
        { cells: ["8 + 0.36", null], ans: [null, "8.36"] },
        { cells: ["15.2 + 4.85", null], ans: [null, "20.05"] },
        { cells: ["6.08 + 3.9", null], ans: [null, "9.98"] }
      ] } },
      { name: "Section C – Money", note: "Use the price list.", svg: prices, cols: 2, qs: [
        { q: "Find the cost of a pen and a bag.", a: "£13.45" },
        { q: "Find the cost of a notebook and a calculator.", a: "£12.79" },
        { q: "Find the cost of two pens and a notebook.", a: "£6.70", w: ["1.45 + 1.45 + 3.80"] },
        { q: "Find the cost of one of each item.", a: "£26.24", w: ["1.45 + 3.80 + 12.00 + 8.99"] }
      ] },
      { name: "Section D – Harder", note: "The table shows the rainfall on five days.", svg: rain, qs: [
        { q: "How much rain fell on Tuesday, Wednesday and Friday altogether?", a: "19.25 mm", w: ["0.85 + 12.00 + 6.40"] },
        { q: "How much rain fell over all five days?", a: "27.12 mm" },
        { q: "Add together 45.12, 37.008 and 576.", a: "658.128" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out £4 + £2.35.", lines: ["£4 + £2.35 = £2.39"], a: "£6.35", w: ["The 4 was added to the pennies. £4 = £4.00"] },
        { q: "Work out 1.8 + 2.7.", lines: ["1.8 + 2.7 = 3.15"], a: "4.5", w: ["8 tenths + 7 tenths = 15 tenths = 1.5, not 0.15", "1 + 2 + 1.5 = 4.5"] }
      ] }
    ],
    ext: { qs: [
      { q: "Which two of these numbers add up to exactly 10? 3.45,  6.65,  6.55,  4.35", a: "3.45 and 6.55" },
      { q: "Add together 0.009, 0.09, 0.9 and 9.", a: "9.999" },
      { q: "Three pieces of wood are 1.25 m, 85 cm and 2.4 m long. Find the total length in metres.", a: "4.5 m", w: ["85 cm = 0.85 m", "1.25 + 0.85 + 2.40"] },
      { q: "Find the missing number: ~3.47 + □ = 10~", a: "6.53" }
    ] }
  }
};

// ---------- M347 Subtracting integers ----------
NOTES.M347 = {
  notes: [
    { h: "Column subtraction" },
    { p: "Put the bigger number on top. Line up the place values and subtract each column, starting from the **ones**." },
    { ex: { q: "Work out 486 − 25.", svg: column({ nums: ["486", "25"], op: "−", ans: "461" }, "Column subtraction: 486 minus 25 equals 461."), w: ["Ones: 6 − 5 = 1", "Tens: 8 − 2 = 6", "Hundreds: 4 − 0 = 4", "**461**"] } },
    { h: "Borrowing (exchanging)" },
    { p: "If the top digit is smaller, **borrow** 1 from the next column: it is worth 10 in this column." },
    { ex: { q: "Work out 485 − 26.", svg: column({ nums: ["485", "26"], op: "−", ans: "459" }, "Column subtraction: 485 minus 26 equals 459."), w: ["Ones: 5 − 6 cannot be done. Borrow 1 ten: the 8 becomes 7, the 5 becomes 15", "15 − 6 = 9", "Tens: 7 − 2 = 5", "Hundreds: 4", "**459**"] } },
    { h: "Reading the question carefully" },
    { ex: { q: "Subtract 238 from 529.", w: ["\"Subtract 238 from 529\" means 529 − 238", "**291**"] } },
    { h: "Two borrows in a row" },
    { ex: { q: "Lochlan had £2635. He spent £2557. How much does he have left?", w: ["2635 − 2557", "Ones: 5 − 7: borrow from the tens: 15 − 7 = 8", "Tens: 2 − 5: borrow from the hundreds: 12 − 5 = 7", "Hundreds: 5 − 5 = 0. Thousands: 1 − 1 = 0", "**£78**"] } },
    { h: "Borrowing across a zero" },
    { ex: { q: "Find the difference between 502 and 47.", w: ["502 − 47", "The tens digit is 0, so borrow from the hundreds first: 5 becomes 4, the 0 becomes 10", "Then borrow from the tens: 10 becomes 9, the 2 becomes 12", "12 − 7 = 5,  9 − 4 = 5,  4 − 0 = 4", "**455**"] } },
    { tip: "\"The difference between\" means take the smaller number from the bigger one." }
  ],
  sheet: {
    title: "Subtracting Integers",
    intro: "Use column subtraction. Show your borrowing.",
    toolkit: ["Bigger number on top, ones under ones", "\"Subtract A from B\" means B − A"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "758 − 36", a: "722" },
        { q: "694 − 52", a: "642" },
        { q: "863 − 41", a: "822" },
        { q: "572 − 38", a: "534" },
        { q: "841 − 27", a: "814" },
        { q: "935 − 59", a: "876" },
        { q: "620 − 43", a: "577" },
        { q: "704 − 68", a: "636" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Question", "Calculation", "Answer"], rows: [
        { cells: ["Subtract 145 from 389", null, null], ans: [null, "389 − 145", "244"] },
        { cells: ["Take 76 away from 512", null, null], ans: [null, "512 − 76", "436"] },
        { cells: ["258 less than 640", null, null], ans: [null, "640 − 258", "382"] },
        { cells: ["The difference between 93 and 401", null, null], ans: [null, "401 − 93", "308"] },
        { cells: ["Subtract 1250 from 3000", null, null], ans: [null, "3000 − 1250", "1750"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Emma had £1846 saved. She spent £1768 on a computer. How much does she have left?", a: "£78" },
        { q: "A stadium holds 2500 people. 1863 tickets have been sold. How many are left?", a: "637" },
        { q: "One mountain is 3264 m high. Another is 2879 m high. Find the difference in their heights.", a: "385 m" },
        { q: "A book has 352 pages. Ravi has read 187 pages. How many pages are left?", a: "165" }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "Find the missing number: ~□ − 156 = 278~", a: "434", w: ["278 + 156"] },
        { q: "Find the missing number: ~□ + 397 = 1005~", a: "608", w: ["1005 − 397"] },
        { q: "Find the missing digit: ~7□3 − 258 = 465~", a: "2", w: ["465 + 258 = 723"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 485 − 26.", lines: ["5 − 6 cannot be done, so I did 6 − 5 = 1", "485 − 26 = 461"], a: "459", w: ["You cannot swap the digits. Borrow 1 ten: 15 − 6 = 9", "Then 7 − 2 = 5"] },
        { q: "Subtract 238 from 529.", lines: ["529 − 238 = 391"], a: "291", w: ["After borrowing for the tens, the hundreds digit 5 becomes 4", "4 − 2 = 2"] }
      ] }
    ],
    ext: { qs: [
      { q: "Use the digits 2, 7 and 4 once each. Find the difference between the largest and smallest 3-digit numbers you can make.", a: "495", w: ["742 − 247"] },
      { q: "Work out 2000 − 1374.", a: "626" },
      { q: "A number minus 485 is 1279. What is the number?", a: "1764", w: ["1279 + 485"] },
      { q: "Start at 1000. Subtract 99 three times. What number do you get?", a: "703", w: ["1000 − 297"] }
    ] }
  }
};

// ---------- M152 Subtracting decimals ----------
NOTES.M152 = {
  notes: [
    { h: "Subtracting decimals" },
    { p: "Line up the **decimal points**. Fill any gaps with zeros, then subtract like whole numbers." },
    { ex: { q: "Work out 46.7 − 25.4.", svg: column({ nums: ["46.7", "25.4"], op: "−", ans: "21.3" }, "Column subtraction: 46.7 minus 25.4 equals 21.3."), w: ["Tenths: 7 − 4 = 3", "Ones: 6 − 5 = 1", "Tens: 4 − 2 = 2", "**21.3**"] } },
    { h: "Money" },
    { ex: { q: "Find the difference between £8.45 and £3.65.", w: ["8.45 − 3.65", "Tenths: 4 − 6: borrow, 14 − 6 = 8", "**£4.80**"] } },
    { h: "Measures" },
    { ex: { q: "Elodi has 13.07 m of string. She uses 4.51 m. How much is left?", svg: column({ nums: ["13.07", "4.51"], op: "−", ans: "8.56" }, "Column subtraction: 13.07 minus 4.51 equals 8.56."), w: ["Hundredths: 7 − 1 = 6", "Tenths: 0 − 5: borrow from the ones, 10 − 5 = 5", "Ones: 2 − 4: borrow from the tens, 12 − 4 = 8", "**8.56 m**"] } },
    { h: "Different numbers of decimal places" },
    { ex: { q: "Subtract 34.06 from 793.3.", w: ["\"Subtract 34.06 from 793.3\" means 793.3 − 34.06", "Write 793.3 as 793.30", "**759.24**"] } },
    { h: "Subtracting from a whole number" },
    { ex: { q: "Work out the number that is 36.4 less than 120.", w: ["120 − 36.4 = 120.0 − 36.4", "Borrow across the zeros", "**83.6**"] } },
    { tip: "Write whole numbers with a decimal point and zeros: 120 = 120.0. Then line up the points." }
  ],
  sheet: {
    title: "Subtracting Decimals",
    intro: "Line up the decimal points. Fill gaps with zeros.",
    toolkit: ["Decimal points in a straight line", "10 = 10.0      7.2 = 7.20"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "8.7 − 3.2", a: "5.5" },
        { q: "15.9 − 4.6", a: "11.3" },
        { q: "6.48 − 2.15", a: "4.33" },
        { q: "9.3 − 4.7", a: "4.6" },
        { q: "7.25 − 3.8", a: "3.45" },
        { q: "12.4 − 5.65", a: "6.75" },
        { q: "10 − 3.6", a: "6.4" },
        { q: "5 − 1.25", a: "3.75" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Question", "Calculation", "Answer"], rows: [
        { cells: ["Subtract 2.4 from 7.9", null, null], ans: [null, "7.9 − 2.4", "5.5"] },
        { cells: ["1.35 less than 4", null, null], ans: [null, "4 − 1.35", "2.65"] },
        { cells: ["The difference between 3.6 and 11.25", null, null], ans: [null, "11.25 − 3.6", "7.65"] },
        { cells: ["Subtract 24.08 from 105.7", null, null], ans: [null, "105.7 − 24.08", "81.62"] },
        { cells: ["Take 0.7 away from 20", null, null], ans: [null, "20 − 0.7", "19.3"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Corey has 16.05 m of string. He uses 7.68 m. How much is left?", a: "8.37 m" },
        { q: "A meal costs £13.47. Jo pays with a £20 note. How much change does she get?", a: "£6.53" },
        { q: "Find the difference between £12.30 and £8.75.", a: "£3.55" },
        { q: "Two runners take 14.62 seconds and 13.9 seconds. Find the difference in their times.", a: "0.72 seconds" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Find the missing number: ~□ + 3.75 = 10~", a: "6.25" },
        { q: "A jug holds 2.5 litres of juice. 0.85 litres are poured out, then another 1.2 litres. How much is left?", a: "0.45 litres", w: ["2.5 − 0.85 = 1.65", "1.65 − 1.2"] },
        { q: "What number is 48.6 less than 200?", a: "151.4" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 7.2 − 3.45.", lines: ["7.2 − 3.45 = 4.25"], a: "3.75", w: ["7.2 must be written as 7.20, and 0 − 5 needs a borrow", "7.20 − 3.45 = 3.75"] },
        { q: "Work out 12 − 4.6.", lines: ["12 − 4.6 = 8.6"], a: "7.4", w: ["12 = 12.0. Borrow: 10 tenths − 6 tenths = 4 tenths, and 11 − 4 = 7"] }
      ] }
    ],
    ext: { qs: [
      { q: "Subtract 56.08 from 612.5.", a: "556.42", w: ["612.50 − 56.08"] },
      { q: "A ribbon is 10 m long. Pieces of 2.35 m and 4.8 m are cut off. How much is left?", a: "2.85 m", w: ["2.35 + 4.8 = 7.15", "10 − 7.15"] },
      { q: "Find the missing number: ~15.2 − □ = 7.65~", a: "7.55" },
      { q: "Show that 5 − 2.37 − 1.63 = 1.", a: "2.37 + 1.63 = 4, and 5 − 4 = 1" }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M928.t = [
  ["Work out 523 + 364.", 887, "Line up the digits from the right. Add the ones, then the tens, then the hundreds.", ["Ones: 3 + 4 = 7", "Tens: 2 + 6 = 8", "Hundreds: 5 + 3 = 8", "887"]],
  ["Work out 258 + 63.", 321, "Ones: 8 + 3 = 11. Write 1, carry 1.", ["Ones: 8 + 3 = 11. Write 1, carry 1", "Tens: 5 + 6 + 1 = 12. Write 2, carry 1", "Hundreds: 2 + 1 = 3", "321"]],
  ["A cake uses 264 g of flour, 50 g of cocoa and 187 g of sugar. What is the total mass?", 501, "Add all three: 264 + 50 + 187.", ["Ones: 4 + 0 + 7 = 11. Write 1, carry 1", "Tens: 6 + 5 + 8 + 1 = 20. Write 0, carry 2", "Hundreds: 2 + 1 + 2 = 5", "501 g"], { u: "g" }],
  ["Add together 926, 4507 and 68.", 5501, "Line up from the right. The ones add to 21: write 1, carry 2.", ["Ones: 6 + 7 + 8 = 21. Write 1, carry 2", "Tens: 2 + 0 + 6 + 2 = 10. Write 0, carry 1", "Hundreds: 9 + 5 + 1 = 15. Write 5, carry 1", "Thousands: 4 + 1 = 5", "5501"]]
];
NOTES.M928.g = [["In column addition, line up the numbers from the [?right].", "If a column adds up to 10 or more, [?carry] the 1 into the next column.", "In 467 + 85, the ones add to [?12]."], ["left", "right", "carry", "borrow"]];
NOTES.M429.t = [
  ["Work out 4.2 + 3.5.", 7.7, "Line up the decimal points. Add the tenths, then the ones.", ["Tenths: 2 + 5 = 7", "Ones: 4 + 3 = 7", "7.7"]],
  ["Work out 6.38 + 2.85.", 9.23, "Line up the points. Hundredths: 8 + 5 = 13. Write 3, carry 1.", ["Hundredths: 8 + 5 = 13. Write 3, carry 1", "Tenths: 3 + 8 + 1 = 12. Write 2, carry 1", "Ones: 6 + 2 + 1 = 9", "9.23"]],
  ["A jacket costs £42.75 and a hat costs £19. How much do they cost altogether?", 61.75, "Write £19 as £19.00.", ["42.75 + 19.00", "£61.75"], { pre: "£" }],
  ["On Monday 3.8 mm of rain fell, on Tuesday 5.46 mm and on Wednesday 2.7 mm. How much rain fell altogether?", 11.96, "Fill the gaps with zeros: 3.80 + 5.46 + 2.70", ["3.80 + 5.46 + 2.70", "11.96 mm"], { u: "mm" }],
  ["Add together 54.26, 31.008 and 417.", 502.268, "417 has its decimal point at the end: 417.000", ["54.260 + 31.008 + 417.000", "502.268"]]
];
NOTES.M429.g = [["When adding decimals, line up the [?decimal points|points|decimal point].", "A whole number has its decimal point at the [?end]: 54 = 54.0", "Use [?zeros|zero|0] to fill the empty places."], ["decimal points", "end", "start", "zeros"]];
NOTES.M347.t = [
  ["Work out 597 − 34.", 563, "Ones, then tens, then hundreds.", ["Ones: 7 − 4 = 3", "Tens: 9 − 3 = 6", "Hundreds: 5 − 0 = 5", "563"]],
  ["Work out 673 − 48.", 625, "3 − 8 cannot be done, so borrow 1 ten.", ["Borrow: the 7 becomes 6, the 3 becomes 13", "13 − 8 = 5", "Tens: 6 − 4 = 2", "Hundreds: 6", "625"]],
  ["Subtract 347 from 816.", 469, "\"Subtract 347 from 816\" means 816 − 347.", ["816 − 347", "469"]],
  ["Amara had £3724. She spent £3658. How much does she have left?", 66, "Work out 3724 − 3658.", ["3724 − 3658", "£66"], { pre: "£" }],
  ["Find the difference between 704 and 58.", 646, "704 − 58. The tens digit is 0, so borrow from the hundreds first.", ["704 − 58", "Borrow: 7 becomes 6, 0 becomes 10, then 10 becomes 9 and 4 becomes 14", "14 − 8 = 6,  9 − 5 = 4,  6 − 0 = 6", "646"]]
];
NOTES.M347.g = [["\"Subtract 20 from 50\" means [?50 − 20|50-20].", "If the top digit is smaller, [?borrow] 1 from the next column.", "The difference between 9 and 23 is [?14]."], ["borrow", "carry", "50 − 20", "20 − 50"]];
NOTES.M152.t = [
  ["Work out 58.9 − 32.6.", 26.3, "Line up the points. Tenths, then ones, then tens.", ["Tenths: 9 − 6 = 3", "Ones: 8 − 2 = 6", "Tens: 5 − 3 = 2", "26.3"]],
  ["Find the difference between £9.25 and £4.75.", 4.5, "Work out 9.25 − 4.75. Give money with 2 decimal places.", ["9.25 − 4.75", "£4.50"], { pre: "£", show: "£4.50" }],
  ["Kai has 12.06 m of ribbon. He uses 5.32 m. How much is left?", 6.74, "Work out 12.06 − 5.32, lining up the points.", ["12.06 − 5.32", "6.74 m"], { u: "m" }],
  ["Subtract 27.08 from 586.4.", 559.32, "Write 586.4 as 586.40, then work out 586.40 − 27.08.", ["586.40 − 27.08", "559.32"]],
  ["Work out the number that is 48.7 less than 150.", 101.3, "Write 150 as 150.0, then work out 150.0 − 48.7.", ["150.0 − 48.7", "101.3"]]
];
NOTES.M152.g = [["Write 85 as [?85.0] before subtracting 12.4 from it.", "\"Subtract 3.2 from 7.9\" means 7.9 − [?3.2].", "7.9 − 3.2 = [?4.7]"], null, "Line up the decimal points and give whole numbers a decimal point and a zero."];
})();
