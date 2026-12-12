// Year 7 Autumn: Number sense. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { nline, thermo } = window.Y7D;

// ---------- M763 Using number lines ----------
NOTES.M763 = {
  notes: [
    { h: "Finding a missing number" },
    { p: "First work out what each gap on the number line is worth: find the difference between two labelled numbers and divide by the number of gaps between them." },
    { ex: { q: "What number goes in the box?", svg: nline({ min: 40, max: 70, step: 5, labels: [40, 45, 50], box: 60 }, "Number line from 40 to 70 in steps of 5. 40, 45 and 50 are labelled. There is a box at the 5th mark."), w: ["Each gap: 45 − 40 = 5", "Count on: 50, 55, 60", "**60**"] } },
    { h: "Missing decimals" },
    { ex: { q: "What number goes in the box?", svg: nline({ min: 3, max: 4, step: 0.1, labels: [3, 4], box: 3.6 }, "Number line from 3 to 4 with 10 equal gaps. There is a box at the 6th mark."), w: ["From 3 to 4 there are 10 gaps", "Each gap: 1 ÷ 10 = 0.1", "**3.6**"] } },
    { h: "Adding decimals with a number line" },
    { ex: { q: "Work out 1.8 + 0.5.", svg: nline({ min: 1.7, max: 2.4, step: 0.1, labels: [1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4], jumps: [[1.8, 2, "+0.2"], [2, 2.3, "+0.3"]] }, "Number line from 1.7 to 2.4. A jump of 0.2 from 1.8 to 2, then a jump of 0.3 from 2 to 2.3."), w: ["Jump to the next whole number: 1.8 + 0.2 = 2", "Then jump the rest: 2 + 0.3", "**2.3**"] } },
    { h: "Halfway between two numbers" },
    { ex: { q: "What number is halfway between 24 and 25?", svg: nline({ min: 24, max: 25, step: 0.5, u: 160, arrow: 24.5, labels: [24, 25] }, "Number line from 24 to 25 with an arrow halfway between them."), w: ["Halfway between two whole numbers is .5", "**24.5**"] } },
    { ex: { q: "What number is halfway between 6 and 10?", w: ["Add them and halve: (6 + 10) ÷ 2", "**8**"] } },
    { tip: "Do not assume each gap is worth 1. Always work it out from two labelled numbers." }
  ],
  sheet: {
    title: "Using Number Lines",
    intro: "Work out what each gap is worth first.",
    toolkit: ["Each gap = difference between two labels ÷ number of gaps", "Halfway between a and b = (a + b) ÷ 2"],
    sections: [
      { name: "Section A – Fluency", note: "What number goes in the box?", qs: [
        { q: "Find the missing number.", svg: nline({ min: 0, max: 50, step: 10, labels: [0, 10], box: 30 }, "Number line from 0 to 50 in steps of 10, with 0 and 10 labelled and a box at 30."), a: "30" },
        { q: "Find the missing number.", svg: nline({ min: 100, max: 200, step: 25, labels: [100, 125], box: 175 }, "Number line from 100 to 200 with 4 gaps. 100 and 125 are labelled. A box is at the 4th mark."), a: "175", w: ["Each gap: 25"] },
        { q: "Find the missing number.", svg: nline({ min: 4, max: 5, step: 0.1, labels: [4, 5], box: 4.3 }, "Number line from 4 to 5 with 10 gaps and a box at the 3rd mark."), a: "4.3", w: ["Each gap: 0.1"] },
        { q: "Find the missing number.", svg: nline({ min: 6, max: 7, step: 0.2, labels: [6, 7], box: 6.6 }, "Number line from 6 to 7 with 5 gaps and a box at the 3rd mark."), a: "6.6", w: ["Each gap: 1 ÷ 5 = 0.2"] }
      ] },
      { name: "Section B – Complete the table", note: "Use jumps on a number line to help you.", table: { head: ["Start", "Add", "Answer"], rows: [
        { cells: ["1.6", "0.5", null], ans: [null, null, "2.1"] },
        { cells: ["2.7", "0.8", null], ans: [null, null, "3.5"] },
        { cells: ["0.9", "0.4", null], ans: [null, null, "1.3"] },
        { cells: ["4.5", "0.7", null], ans: [null, null, "5.2"] },
        { cells: ["3.8", "1.3", null], ans: [null, null, "5.1"] }
      ] } },
      { name: "Section C – Halfway and arrows", qs: [
        { q: "What number is the arrow pointing to?", svg: nline({ min: 7, max: 8, step: 0.5, u: 160, arrow: 7.5, labels: [7, 8] }, "Number line from 7 to 8 with an arrow halfway between them."), a: "7.5" },
        { q: "What number is the arrow pointing to?", svg: nline({ min: 0, max: 1, step: 0.1, labels: [0, 1], arrow: 0.7 }, "Number line from 0 to 1 with 10 gaps and an arrow at the 7th mark."), a: "0.7" },
        { q: "What number is halfway between 20 and 30?", a: "25" },
        { q: "What number is halfway between 3.4 and 3.6?", a: "3.5" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "What number goes in the box?", svg: nline({ min: 0, max: 2, step: 0.25, labels: [0, 2], box: 1.25 }, "Number line from 0 to 2 with 8 gaps and a box at the 5th mark."), a: "1.25", w: ["8 gaps from 0 to 2", "Each gap: 2 ÷ 8 = 0.25"] },
        { q: "A number line goes from 3 to 4 with 5 equal gaps. What is each gap worth?", a: "0.2", w: ["1 ÷ 5"] },
        { q: "What number is halfway between 2.6 and 3.2?", a: "2.9", w: ["(2.6 + 3.2) ÷ 2 = 5.8 ÷ 2"] },
        { q: "Work out 3.6 + 0.8. Draw the jumps on the number line.", svg: nline({ min: 3.5, max: 4.5, step: 0.1, labels: [3.5, 4, 4.5] }, "Number line from 3.5 to 4.5 in steps of 0.1."), a: "4.4", w: ["3.6 + 0.4 = 4", "4 + 0.4 = 4.4"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "What number goes in the box?", svg: nline({ min: 0, max: 20, step: 5, labels: [0, 20], box: 15 }, "Number line from 0 to 20 with 4 gaps and a box at the 3rd mark."), lines: ["Each gap is 1, so the box is 3"], a: "15", w: ["There are 4 gaps from 0 to 20, so each gap is 20 ÷ 4 = 5"] },
        { q: "Work out 2.8 + 0.5.", lines: ["2.8 + 0.5 = 2.13"], a: "3.3", w: ["8 tenths + 5 tenths = 13 tenths = 1.3", "2 + 1.3 = 3.3"] }
      ] }
    ],
    ext: { qs: [
      { q: "What number is halfway between −3 and 5?", a: "1", w: ["(−3 + 5) ÷ 2 = 2 ÷ 2"] },
      { q: "What number goes in the box?", svg: nline({ min: 1.2, max: 1.3, step: 0.01, labels: [1.2, 1.3], box: 1.27 }, "Number line from 1.2 to 1.3 with 10 gaps and a box at the 7th mark."), a: "1.27", w: ["Each gap: 0.1 ÷ 10 = 0.01"] },
      { q: "An arrow points to a number that is three-quarters of the way from 8 to 9. What is the number?", a: "8.75" },
      { q: "What number is exactly halfway between 0.6 and 1?", a: "0.8", w: ["(0.6 + 1) ÷ 2 = 1.6 ÷ 2"] }
    ] }
  }
};

// ---------- M704 Integer place value ----------
NOTES.M704 = {
  notes: [
    { h: "Place value" },
    { p: "The value of a digit depends on its place in the number." },
    { table: { head: ["Millions", "Hundred thousands", "Ten thousands", "Thousands", "Hundreds", "Tens", "Ones"], rows: [["1", "0", "0", "2", "0", "4", "2"]] } },
    { p: "This number is 1 002 042: one million, two thousand and forty-two. We leave a small space every three digits from the right." },
    { h: "Ordering integers" },
    { ex: { q: "Put these numbers in order, smallest first: 638, 591, 627, 586", w: ["Compare the hundreds first: 5 < 6", "586 and 591: compare the tens, 8 < 9", "627 and 638: compare the tens, 2 < 3", "**586, 591, 627, 638**"] } },
    { h: "Partitioning" },
    { ex: { q: "Fill in the gap: 782 = 700 + □ + 2", w: ["782 is 7 hundreds, 8 tens and 2 ones", "**80**"] } },
    { h: "Writing numbers in figures" },
    { ex: { q: "Write six hundred and three in figures.", w: ["6 hundreds, 0 tens, 3 ones", "**603**"] } },
    { ex: { q: "Write two million, fifty thousand and eight in figures.", w: ["2 million: 2 _ _ _ _ _ _", "Fifty thousand: 0 5 0 in the thousands block", "Eight: 0 0 8 in the last block", "**2 050 008**"] } },
    { tip: "Use a 0 to hold any place that is empty. Six hundred and three is 603, not 63 or 6003." }
  ],
  sheet: {
    title: "Integer Place Value",
    intro: "Use place value to order, partition and write numbers.",
    toolkit: ["Millions | Thousands | Ones: 1 002 042", "Use 0 as a place holder"],
    sections: [
      { name: "Section A – Fluency", note: "Write in figures.", cols: 2, qs: [
        { q: "three hundred and sixty-two", a: "362" },
        { q: "six hundred and five", a: "605" },
        { q: "nine hundred and forty", a: "940" },
        { q: "two thousand and eight", a: "2008" },
        { q: "four thousand, three hundred and seven", a: "4307" },
        { q: "seventy thousand and fifty", a: "70 050" },
        { q: "one million, three hundred thousand", a: "1 300 000" },
        { q: "two million and six", a: "2 000 006" }
      ] },
      { name: "Section B – Complete the table", note: "Find the missing number.", table: { head: ["Partitioned number", "Missing number"], rows: [
        { cells: ["482 = 400 + □ + 2", null], ans: [null, "80"] },
        { cells: ["619 = □ + 10 + 9", null], ans: [null, "600"] },
        { cells: ["358 = 300 + 50 + □", null], ans: [null, "8"] },
        { cells: ["2946 = 2000 + □ + 40 + 6", null], ans: [null, "900"] },
        { cells: ["5073 = 5000 + □ + 3", null], ans: [null, "70"] }
      ] } },
      { name: "Section C – Ordering", qs: [
        { q: "Put in order, smallest first: 671, 617, 716, 761, 167", a: "167, 617, 671, 716, 761" },
        { q: "Put in order, largest first: 309, 390, 903, 930, 399", a: "930, 903, 399, 390, 309" },
        { q: "Put in order, smallest first: 4052, 4502, 4250, 4025", a: "4025, 4052, 4250, 4502" },
        { q: "What is the value of the 7 in 3 762 410?", a: "700 000 (seven hundred thousand)" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Use the digits 4, 0 and 8 once each. Write the largest and the smallest 3-digit numbers you can make.", a: "Largest 840, smallest 408", w: ["A 3-digit number cannot start with 0"] },
        { q: "Write the number that is 100 more than 3950.", a: "4050" },
        { q: "Write 40 302 in words.", a: "Forty thousand, three hundred and two" },
        { q: "How many thousands are there in 26 000?", a: "26" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write six hundred and four in figures.", lines: ["6004"], a: "604", w: ["Six hundred is 600, not 6000. Add the 4 ones"] },
        { q: "Write one million, fifty thousand in figures.", lines: ["1 500 000"], a: "1 050 000", w: ["Fifty thousand is 050 in the thousands block, not 500"] }
      ] }
    ],
    ext: { qs: [
      { q: "Use 3, 7, 0 and 5 once each. Make the largest even 4-digit number.", a: "7530", w: ["Even numbers end in 0", "Put the other digits largest first: 7, 5, 3"] },
      { q: "Write three million, forty thousand and nine in figures.", a: "3 040 009" },
      { q: "Partition 60 708 into its place values.", a: "60 000 + 700 + 8" },
      { q: "How many hundreds are there in 52 400?", a: "524", w: ["52 400 ÷ 100"] }
    ] }
  }
};

// ---------- M522 Decimal place value ----------
NOTES.M522 = {
  notes: [
    { h: "Decimal places" },
    { p: "After the decimal point come **tenths**, then **hundredths**, then thousandths." },
    { table: { head: ["Hundreds", "Tens", "Ones", ".", "Tenths", "Hundredths"], rows: [["2", "0", "5", ".", "3", "0"]] } },
    { h: "Writing decimals in figures" },
    { ex: { q: "Write the number with six ones and two tenths.", w: ["6 ones, then 2 tenths after the point", "**6.2**"] } },
    { ex: { q: "Write the decimal with 3 tenths, 5 ones and 2 hundreds.", w: ["Put each digit in its column: 2 hundreds, 0 tens, 5 ones, 3 tenths", "**205.3**"] } },
    { h: "Ordering decimals" },
    { ex: { q: "Order, smallest first: 1.8, 1.2, 1.5, 1.4", w: ["The ones are the same, so compare the tenths", "**1.2, 1.4, 1.5, 1.8**"] } },
    { ex: { q: "Order, smallest first: 5.62, 5.8, 5.07, 5.71, 5.6", w: ["Give each number 2 decimal places: 5.62, 5.80, 5.07, 5.71, 5.60", "Compare tenths, then hundredths", "**5.07, 5.6, 5.62, 5.71, 5.8**"] } },
    { tip: "More digits does not mean bigger: 5.8 is bigger than 5.71. Add zeros so the numbers have the same number of decimal places." }
  ],
  sheet: {
    title: "Decimal Place Value",
    intro: "Line the numbers up by their decimal points.",
    toolkit: ["... Tens | Ones . Tenths | Hundredths", "Add zeros to compare: 5.8 = 5.80"],
    sections: [
      { name: "Section A – Fluency", note: "Write in figures.", cols: 2, qs: [
        { q: "6 ones and 2 tenths", a: "6.2" },
        { q: "3 ones and 9 tenths", a: "3.9" },
        { q: "4 tens, 5 ones and 1 tenth", a: "45.1" },
        { q: "7 ones and 3 hundredths", a: "7.03" },
        { q: "2 hundreds, 8 ones and 6 tenths", a: "208.6" },
        { q: "9 tenths and 4 hundredths", a: "0.94" }
      ] },
      { name: "Section B – Complete the table", note: "Write the value of the digit 5.", table: { head: ["Number", "Value of the 5"], rows: [
        { cells: ["3.5", null], ans: [null, "5 tenths (0.5)"] },
        { cells: ["5.2", null], ans: [null, "5 ones (5)"] },
        { cells: ["0.75", null], ans: [null, "5 hundredths (0.05)"] },
        { cells: ["52.1", null], ans: [null, "5 tens (50)"] },
        { cells: ["508.3", null], ans: [null, "5 hundreds (500)"] }
      ] } },
      { name: "Section C – Ordering", note: "Write in order, smallest first.", qs: [
        { q: "2.4, 2.8, 2.1, 2.6", a: "2.1, 2.4, 2.6, 2.8" },
        { q: "0.7, 0.3, 0.9, 0.5", a: "0.3, 0.5, 0.7, 0.9" },
        { q: "4.36, 4.6, 4.06, 4.63", a: "4.06, 4.36, 4.6, 4.63" },
        { q: "8.5, 8.45, 8.05, 8.54, 8.4", a: "8.05, 8.4, 8.45, 8.5, 8.54" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Write in descending order (largest first): 12.3, 1.23, 12.03, 13.2", a: "13.2, 12.3, 12.03, 1.23" },
        { q: "Write a decimal that is between 3.4 and 3.5.", a: "For example 3.45" },
        { q: "Which is bigger, 0.6 or 0.58? Explain.", a: "0.6", w: ["0.6 = 0.60, and 60 hundredths is more than 58 hundredths"] },
        { q: "Write in figures: 1 ten, 4 tenths and 7 hundredths.", a: "10.47" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Order, smallest first: 3.12, 3.5, 3.08", lines: ["3.5, 3.08, 3.12", "3.5 has the fewest digits, so it is the smallest"], a: "3.08, 3.12, 3.5", w: ["Compare tenths: 0 < 1 < 5"] },
        { q: "Write 4 ones and 7 hundredths in figures.", lines: ["4.7"], a: "4.07", w: ["4.7 is 7 tenths. There are no tenths, so put a 0 in the tenths place"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write in figures: six hundreds, two tenths and five hundredths.", a: "600.25" },
      { q: "Use the digits 1, 5 and 8 once each, and a decimal point. Make the smallest number that is greater than 5.", a: "5.18" },
      { q: "Put in order, smallest first: 0.4, 0.04, 0.44, 0.404", a: "0.04, 0.4, 0.404, 0.44", w: ["0.040, 0.400, 0.404, 0.440"] },
      { q: "Sara says 2.15 is bigger than 2.5 because 15 is bigger than 5. Explain why she is wrong.", a: "2.5 = 2.50. 50 hundredths is more than 15 hundredths, so 2.5 is bigger" }
    ] }
  }
};

// ---------- M527 Ordering negative numbers ----------
NOTES.M527 = {
  notes: [
    { h: "Negative numbers" },
    { p: "Negative numbers are less than zero. On a number line they are to the left of 0. The further left, the smaller the number." },
    { svg: nline({ min: -6, max: 6, step: 1 }, "Number line from −6 to 6."), cap: "−6 is the smallest number here. 6 is the biggest." },
    { h: "Comparing temperatures" },
    { ex: { q: "Which temperature is lower: −4°C or −9°C?", svg: thermo({ min: -10, max: 10, step: 5, reading: -4 }, "Thermometer from −10 to 10 degrees Celsius showing −4."), w: ["−9 is further below zero than −4", "**−9°C** is lower"] } },
    { h: "Reading a number line" },
    { ex: { q: "What number is the arrow pointing to?", svg: nline({ min: -5, max: 3, step: 1, labels: [-5, 0, 3], arrow: -2 }, "Number line from −5 to 3 with −5, 0 and 3 labelled and an arrow 2 marks to the left of 0."), w: ["Count left from 0: −1, −2", "**−2**"] } },
    { h: "Using < and >" },
    { ex: { q: "Write < or > between each pair: −3 □ 1,  −2 □ −6", w: ["−3 is left of 1: **−3 < 1**", "−2 is right of −6: **−2 > −6**"] } },
    { h: "Ordering" },
    { ex: { q: "Write in ascending order: 66, −16, 50, 640, −600, −6", w: ["Negatives first, the one furthest from zero first: −600, −16, −6", "Then positives: 50, 66, 640", "**−600, −16, −6, 50, 66, 640**"] } },
    { ex: { q: "Write in ascending order: 3.2, −5.7, 5.5, −5.4, −3, −3.6", w: ["**−5.7, −5.4, −3.6, −3, 3.2, 5.5**"] } },
    { tip: "With negative numbers, the bigger the digits, the smaller the number: −8 < −3." }
  ],
  sheet: {
    title: "Ordering Negative Numbers",
    intro: "Think of a number line: left is smaller, right is bigger.",
    toolkit: ["< means 'is less than'      > means 'is greater than'", "−8 < −3 because −8 is further left"],
    sections: [
      { name: "Section A – Fluency", cols: 2, qs: [
        { q: "Which is lower: −4°C or −9°C?", a: "−9°C" },
        { q: "Which is higher: −2°C or −8°C?", a: "−2°C" },
        { q: "Which is lower: −5°C or 1°C?", a: "−5°C" },
        { q: "Which is higher: 0°C or −3°C?", a: "0°C" },
        { q: "What temperature does the thermometer show?", svg: thermo({ min: -10, max: 10, step: 5, reading: -3 }, "Thermometer from −10 to 10 showing −3."), a: "−3°C" },
        { q: "What temperature does the thermometer show?", svg: thermo({ min: -10, max: 10, step: 5, reading: -7 }, "Thermometer from −10 to 10 showing −7."), a: "−7°C" }
      ] },
      { name: "Section B – Complete the table", note: "Write < or > in the box.", table: { head: ["Statement", "< or >"], rows: [
        { cells: ["−3 □ 2", null], ans: [null, "<"] },
        { cells: ["−8 □ −5", null], ans: [null, "<"] },
        { cells: ["0 □ −4", null], ans: [null, ">"] },
        { cells: ["−1 □ −10", null], ans: [null, ">"] },
        { cells: ["−12 □ −21", null], ans: [null, ">"] }
      ] } },
      { name: "Section C – Number lines", qs: [
        { q: "What number is the arrow pointing to?", svg: nline({ min: -6, max: 4, step: 1, labels: [-6, 0, 4], arrow: -3 }, "Number line from −6 to 4 with an arrow 3 marks to the left of 0."), a: "−3" },
        { q: "What number is the arrow pointing to?", svg: nline({ min: -10, max: 0, step: 1, labels: [-10, 0], arrow: -7 }, "Number line from −10 to 0 with an arrow at the 3rd mark from −10."), a: "−7", w: ["Count back 7 from 0"] },
        { q: "Put in order, lowest first: 3, −5, 0, −1, 4", a: "−5, −1, 0, 3, 4" },
        { q: "Put in order, lowest first: −2, 7, −9, 5, −4", a: "−9, −4, −2, 5, 7" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Write in ascending order: 45, −54, −5, 504, −450, 4", a: "−450, −54, −5, 4, 45, 504" },
        { q: "Write in ascending order: −2.5, 1.8, −2.8, −1.5, 0.5, −0.8", a: "−2.8, −2.5, −1.5, −0.8, 0.5, 1.8" },
        { q: "The temperature in Oslo is −6°C. In Moscow it is −11°C. Which city is colder?", a: "Moscow" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Which is bigger, −8 or −3?", lines: ["−8, because 8 is bigger than 3"], a: "−3", w: ["−3 is closer to zero, so it is further right on a number line"] },
        { q: "Put in order, lowest first: −2, −6, 1, −4", lines: ["−2, −4, −6, 1"], a: "−6, −4, −2, 1", w: ["The negatives are the wrong way round: −6 is the lowest"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write all the integers between −4 and 2.", a: "−3, −2, −1, 0, 1" },
      { q: "Put in order, smallest first: −0.5, −0.05, −5, −0.55", a: "−5, −0.55, −0.5, −0.05" },
      { q: "The temperature rises from −7°C to 3°C. How many degrees does it rise by?", a: "10 degrees" },
      { q: "What number is halfway between −8 and 2?", a: "−3", w: ["From −8 to 2 is 10 steps", "Half of 10 is 5: −8 + 5"] }
    ] }
  }
};

// ---------- M111 Rounding integers ----------
NOTES.M111 = {
  notes: [
    { h: "Rounding to the nearest 10" },
    { p: "Find the two multiples of 10 either side, then look at the **ones** digit. 5 or more: round up. 4 or less: round down." },
    { svg: nline({ min: 60, max: 70, step: 1, labels: [60, 65, 70], marks: [[64, "64"], [67, "67"]] }, "Number line from 60 to 70 with 64 and 67 marked."), cap: "64 is nearer 60. 67 is nearer 70." },
    { ex: { q: "Round 64 and 67 to the nearest 10.", w: ["64: ones digit 4, round down: **60**", "67: ones digit 7, round up: **70**"] } },
    { h: "Rounding to the nearest 100" },
    { ex: { q: "Round 450 to the nearest 100.", w: ["Between 400 and 500. Look at the tens digit: 5", "5 rounds up: **500**"] } },
    { h: "Which numbers round to a value?" },
    { ex: { q: "Which of these round to 8000 to the nearest 1000? 7489, 7512, 8499, 8501, 7950", w: ["Numbers from 7500 up to 8499 round to 8000", "**7512, 8499 and 7950**"] } },
    { h: "When the digit is a 9" },
    { ex: { q: "Round 3997 and 39 977 to the nearest 100.", w: ["3997 is between 3900 and 4000. Tens digit 9: up to **4000**", "39 977 is between 39 900 and 40 000. Up to **40 000**"] } },
    { tip: "Rounding never changes the size of a number by much: 3997 rounds to 4000, not 3000 or 400." }
  ],
  sheet: {
    title: "Rounding Integers",
    intro: "Look at the digit to the right of the one you are rounding to.",
    toolkit: ["5, 6, 7, 8, 9: round up      0, 1, 2, 3, 4: round down", "Nearest 10: look at the ones. Nearest 100: look at the tens"],
    sections: [
      { name: "Section A – Fluency", note: "Round each number.", cols: true, qs: [
        { q: "43 to the nearest 10", a: "40" },
        { q: "87 to the nearest 10", a: "90" },
        { q: "125 to the nearest 10", a: "130" },
        { q: "996 to the nearest 10", a: "1000" },
        { q: "349 to the nearest 100", a: "300" },
        { q: "851 to the nearest 100", a: "900" },
        { q: "250 to the nearest 100", a: "300" },
        { q: "1432 to the nearest 100", a: "1400" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Number", "Nearest 10", "Nearest 100", "Nearest 1000"], rows: [
        { cells: ["4567", null, null, null], ans: [null, "4570", "4600", "5000"] },
        { cells: ["2345", null, null, null], ans: [null, "2350", "2300", "2000"] },
        { cells: ["7950", null, null, null], ans: [null, "7950", "8000", "8000"] },
        { cells: ["19 995", null, null, null], ans: [null, "20 000", "20 000", "20 000"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Which of these round to 400 to the nearest 100? 351, 449, 450, 349, 405", a: "351, 449 and 405" },
        { q: "The crowd at a match was 38 642. Round this to the nearest 1000.", a: "39 000" },
        { q: "A whole number rounds to 70 to the nearest 10. Write all the numbers it could be.", a: "65, 66, 67, 68, 69, 70, 71, 72, 73, 74" },
        { q: "Round 2996 to the nearest 10.", a: "3000" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Round 49 960 to the nearest 100.", a: "50 000" },
        { q: "What is the smallest whole number that rounds to 500 to the nearest 100?", a: "450" },
        { q: "What is the largest whole number that rounds to 500 to the nearest 100?", a: "549" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Round 2961 to the nearest 100.", lines: ["The hundreds digit 9 goes up to 10", "2 1000"], a: "3000", w: ["29 hundreds rounds up to 30 hundreds = 3000"] },
        { q: "Round 745 to the nearest 10.", lines: ["740, because 5 rounds down"], a: "750", w: ["A 5 rounds up"] }
      ] }
    ],
    ext: { qs: [
      { q: "A number rounds to 3000 to the nearest 1000, and to 2500 to the nearest 100. Give a number it could be.", a: "Any whole number from 2500 to 2549, for example 2520" },
      { q: "Round 99 950 to the nearest 100.", a: "100 000" },
      { q: "How many whole numbers round to 60 to the nearest 10?", a: "10", w: ["55, 56, ..., 64"] },
      { q: "Show that 849 rounds to 800 to the nearest 100, but 850 rounds to 900.", a: "849: tens digit 4, round down to 800. 850: tens digit 5, round up to 900" }
    ] }
  }
};

// ---------- M431 Rounding decimals ----------
NOTES.M431 = {
  notes: [
    { h: "Rounding to the nearest integer" },
    { p: "Look at the **tenths** digit. 5 or more: round up. 4 or less: round down." },
    { ex: { q: "Round 6.8 and 14.49 to the nearest integer.", w: ["6.8: tenths digit 8, round up: **7**", "14.49: tenths digit 4, round down: **14**"] } },
    { h: "Rounding to 1 decimal place" },
    { p: "Keep one digit after the point. Look at the **hundredths** digit to decide." },
    { ex: { q: "Round 45.68 and 12.341 to 1 decimal place.", w: ["45.68: hundredths digit 8, round up: **45.7**", "12.341: hundredths digit 4, round down: **12.3**"] } },
    { h: "Rounding to 2 decimal places" },
    { ex: { q: "Round 11.242 and 8.9381 to 2 decimal places.", w: ["11.242: thousandths digit 2, round down: **11.24**", "8.9381: thousandths digit 8, round up: **8.94**"] } },
    { h: "Rounding to two different accuracies" },
    { ex: { q: "Round 4.647 to 2 decimal places, then to 1 decimal place.", w: ["2 d.p.: 4.647, look at the 7: **4.65**", "1 d.p.: always round the **original** number 4.647. Look at the 4: **4.6**"] } },
    { h: "When the digit is a 9" },
    { ex: { q: "Round 21.96 to 1 decimal place.", w: ["The 9 tenths goes up to 10 tenths, which is 1 whole", "**22.0** (keep the 0 to show 1 decimal place)"] } },
    { tip: "Never round in steps. 4.647 to 1 d.p. is 4.6, even though 4.65 would round to 4.7." }
  ],
  sheet: {
    title: "Rounding Decimals",
    intro: "Look at the digit straight after the last one you keep.",
    toolkit: ["Nearest integer: look at the tenths      1 d.p.: look at the hundredths", "Always round the original number"],
    sections: [
      { name: "Section A – Fluency", note: "Round each number.", cols: true, qs: [
        { q: "4.7 to the nearest integer", a: "5" },
        { q: "12.3 to the nearest integer", a: "12" },
        { q: "8.5 to the nearest integer", a: "9" },
        { q: "19.62 to the nearest integer", a: "20" },
        { q: "3.47 to 1 d.p.", a: "3.5" },
        { q: "6.82 to 1 d.p.", a: "6.8" },
        { q: "0.65 to 1 d.p.", a: "0.7" },
        { q: "12.049 to 1 d.p.", a: "12.0" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Number", "1 d.p.", "2 d.p."], rows: [
        { cells: ["5.678", null, null], ans: [null, "5.7", "5.68"] },
        { cells: ["2.345", null, null], ans: [null, "2.3", "2.35"] },
        { cells: ["0.894", null, null], ans: [null, "0.9", "0.89"] },
        { cells: ["14.996", null, null], ans: [null, "15.0", "15.00"] },
        { cells: ["7.4049", null, null], ans: [null, "7.4", "7.40"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A pencil is 14.68 cm long. Round this to the nearest cm.", a: "15 cm" },
        { q: "Fuel costs £1.456 per litre. Round this to the nearest penny.", a: "£1.46", w: ["Nearest penny = 2 decimal places"] },
        { q: "A runner's time is 12.47 seconds. Round it to 1 decimal place.", a: "12.5 seconds" },
        { q: "A bag has a mass of 2.995 kg. Round it to 2 decimal places.", a: "3.00 kg" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Round 3.449 to 1 decimal place.", a: "3.4", w: ["The hundredths digit is 4, so round down"] },
        { q: "Write a number with 2 decimal places that rounds to 4.6 to 1 decimal place.", a: "Any from 4.55 to 4.64, for example 4.58" },
        { q: "What is the smallest number with 2 decimal places that rounds to 7.3 to 1 decimal place?", a: "7.25" },
        { q: "Round 9.96 to 1 decimal place.", a: "10.0" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Round 1.348 to 1 decimal place.", lines: ["1.348 rounds to 1.35", "1.35 rounds to 1.4"], a: "1.3", w: ["Round the original number in one step: the hundredths digit is 4, so round down"] },
        { q: "Round 5.97 to 1 decimal place.", lines: ["5.10"], a: "6.0", w: ["9 tenths + 1 tenth = 10 tenths = 1 whole, so 5 becomes 6"] }
      ] }
    ],
    ext: { qs: [
      { q: "π = 3.14159... Round π to 1, 2 and 3 decimal places.", a: "3.1, 3.14, 3.142" },
      { q: "A number rounds to 2.4 to 1 decimal place. What is the smallest it could be?", a: "2.35" },
      { q: "Round 0.0952 to 2 decimal places.", a: "0.10" },
      { q: "Ali rounds 6.45 to the nearest integer. He rounds 6.45 to 6.5, then 6.5 to 7. Explain why he is wrong.", a: "He rounded twice. Round the original: tenths digit 4, so 6.45 rounds to 6" }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M763.t = [
  ["What number goes in the box?", 90, "Find the gap first: 60 − 50 = 10. Then count on.", ["Each gap: 60 − 50 = 10", "Count on: 70, 80, 90", "90"], { svg: nline({ min: 50, max: 100, step: 10, labels: [50, 60], box: 90 }, "Number line from 50 to 100 in steps of 10. 50 and 60 are labelled. There is a box at the 5th mark.") }],
  ["What number goes in the box?", 7.3, "From 7 to 8 there are 10 gaps, so each gap is 0.1.", ["Each gap: 1 ÷ 10 = 0.1", "7.3"], { svg: nline({ min: 7, max: 8, step: 0.1, u: 44, labels: [7, 8], box: 7.3 }, "Number line from 7 to 8 with 10 equal gaps. There is a box at the 3rd mark.") }],
  ["Work out 2.7 + 0.6.", 3.3, "Jump to the next whole number first: 2.7 + 0.3 = 3.", ["2.7 + 0.3 = 3", "3 + 0.3", "3.3"]],
  ["What number is halfway between 15 and 16?", 15.5, "Halfway between two whole numbers next to each other is .5", ["15.5"]],
  ["What number is halfway between 8 and 14?", 11, "Add them and halve.", ["(8 + 14) ÷ 2 = 22 ÷ 2", "11"]]
];
NOTES.M763.g = [["To find what each gap is worth, find the [?difference] between two labelled numbers, then [?divide] by the number of gaps.", "From 3 to 4 split into 10 equal gaps, each gap is worth [?0.1].", "Halfway between 4 and 10 is [?7]."], ["difference", "divide", "multiply", "total"]];
NOTES.M704.t = [
  ["Put these numbers in order, smallest first: 472, 427, 481, 418", "418, 427, 472, 481", "Compare the hundreds, then the tens. Separate the numbers with commas.", ["All have 4 hundreds, so compare the tens: 1, 2, 7, 8", "418, 427, 472, 481"]],
  ["Fill in the gap: 659 = 600 + □ + 9", 50, "659 is 6 hundreds, 5 tens and 9 ones.", ["5 tens = 50", "50"]],
  ["Write four hundred and seven in figures.", 407, "Use a 0 to hold the empty tens place.", ["4 hundreds, 0 tens, 7 ones", "407"]],
  ["Write three million, forty thousand and six in figures.", 3040006, "Write it in blocks of three digits: 3 | 040 | 006.", ["3 million: 3 _ _ _ _ _ _", "Forty thousand: 040", "Six: 006", "3 040 006"]]
];
NOTES.M704.g = [["In 5 382, the digit 3 is worth [?300].", "Six hundred and five in figures is [?605].", "We use a [?0|zero] to hold a place that is empty."], ["0", "300", "605", "30"]];
NOTES.M522.t = [
  ["Write the number with four ones and seven tenths.", 4.7, "Ones go before the point, tenths go just after it.", ["4 ones, then 7 tenths", "4.7"]],
  ["Write the decimal with 6 tenths, 2 ones and 3 hundreds.", 302.6, "Put each digit in its column. There are no tens, so use a 0.", ["3 hundreds, 0 tens, 2 ones, 6 tenths", "302.6"]],
  ["Order, smallest first: 3.6, 3.1, 3.9, 3.4", "3.1, 3.4, 3.6, 3.9", "The ones are the same, so compare the tenths.", ["3.1, 3.4, 3.6, 3.9"]],
  ["Order, smallest first: 2.45, 2.5, 2.09, 2.4, 2.51", "2.09, 2.4, 2.45, 2.5, 2.51", "Give each number 2 decimal places: 2.45, 2.50, 2.09, 2.40, 2.51", ["2.45, 2.50, 2.09, 2.40, 2.51", "Compare tenths, then hundredths", "2.09, 2.4, 2.45, 2.5, 2.51"]]
];
NOTES.M522.g = [["The first digit after the decimal point is the [?tenths] digit.", "The second digit after the point is the [?hundredths] digit.", "[?3.7] is bigger than 3.65."], ["tenths", "hundredths", "thousandths", "3.7"]];
NOTES.M527.t = [
  ["Which temperature is lower: −7°C or −2°C?", { pick: ["−7°C", "−2°C"], i: 0 }, "Which one is further below zero?", ["−7 is further below zero than −2", "−7°C is lower"]],
  ["What number is the arrow pointing to?", -3, "Count left from 0.", ["Count left from 0: −1, −2, −3", "−3"], { svg: nline({ min: -6, max: 2, step: 1, labels: [-6, 0, 2], arrow: -3 }, "Number line from −6 to 2 with −6, 0 and 2 labelled and an arrow 3 marks to the left of 0.") }],
  ["Choose < or > for each pair.", [["−5 □ 2", { pick: ["<", ">"], i: 0 }], ["−1 □ −8", { pick: ["<", ">"], i: 1 }]], "The number further left on the number line is smaller.", ["−5 is left of 2: −5 < 2", "−1 is right of −8: −1 > −8"]],
  ["Write in ascending order: 45, −45, −4, 400, −400, 4", "−400, −45, −4, 4, 45, 400", "Negatives first, starting with the one furthest from zero.", ["Negatives: −400, −45, −4", "Positives: 4, 45, 400", "−400, −45, −4, 4, 45, 400"]],
  ["Write in ascending order: 2.4, −2.8, 1.9, −2.1, −1, −0.5", "−2.8, −2.1, −1, −0.5, 1.9, 2.4", "Negatives first: the one furthest from zero is smallest.", ["−2.8, −2.1, −1, −0.5, 1.9, 2.4"]]
];
NOTES.M527.g = [["Negative numbers are to the [?left] of 0 on a number line.", "−9 is [?smaller|less] than −3.", "Ascending order means from [?smallest] to largest."], ["left", "right", "smaller", "bigger", "smallest"]];
NOTES.M111.t = [
  ["Round to the nearest 10:", [["a) 83", 80], ["b) 86", 90]], "Look at the ones digit. 5 or more: round up.", ["83: ones digit 3, round down: **80**", "86: ones digit 6, round up: **90**"]],
  ["Round 750 to the nearest 100.", 800, "It is between 700 and 800. Look at the tens digit.", ["Tens digit is 5, so round up", "800"]],
  ["Which of these round to 3000 to the nearest 1000? Tap the one that does: 2399, 2501, 3501", { pick: ["2399", "2501", "3501"], i: 1 }, "Numbers from 2500 up to 3499 round to 3000.", ["2500 to 3499 round to 3000", "2501"]],
  ["Round to the nearest 100:", [["a) 5968", 6000], ["b) 29 951", 30000]], "The tens digit is 5 or more, so the hundreds digit goes up. A 9 going up becomes 10.", ["5968 is between 5900 and 6000: **6000**", "29 951 is between 29 900 and 30 000: **30 000**"]]
];
NOTES.M111.g = [["To round to the nearest 10, look at the [?ones|units] digit.", "If that digit is 5 or more, round [?up].", "347 rounded to the nearest 100 is [?300]."], ["ones", "tens", "up", "down"]];
NOTES.M431.t = [
  ["Round to the nearest integer:", [["a) 9.6", 10], ["b) 23.38", 23]], "Look at the tenths digit.", ["9.6: tenths digit 6, round up: **10**", "23.38: tenths digit 3, round down: **23**"]],
  ["Round to 1 decimal place:", [["a) 17.36", 17.4], ["b) 5.829", 5.8]], "Look at the hundredths digit.", ["17.36: hundredths digit 6, round up: **17.4**", "5.829: hundredths digit 2, round down: **5.8**"]],
  ["Round to 2 decimal places:", [["a) 6.784", 6.78], ["b) 3.1259", 3.13]], "Look at the thousandths digit.", ["6.784: thousandths digit 4, round down: **6.78**", "3.1259: thousandths digit 5, round up: **3.13**"]],
  ["Round 7.354 to 2 decimal places, then round 7.354 to 1 decimal place.", [["2 d.p.", 7.35], ["1 d.p.", 7.4]], "Always round the original number 7.354.", ["2 d.p.: look at the 4: **7.35**", "1 d.p.: look at the 5: **7.4**"]],
  ["Round 13.97 to 1 decimal place.", "14.0", "9 tenths goes up to 10 tenths, which is 1 whole. Keep a 0 to show 1 decimal place.", ["13.97 → 14.0", "14.0"]]
];
NOTES.M431.g = [["To round to 1 decimal place, look at the [?hundredths] digit.", "8.46 rounded to 1 decimal place is [?8.5].", "6.97 rounded to 1 decimal place is [?7.0]."], ["tenths", "hundredths"]];
})();
