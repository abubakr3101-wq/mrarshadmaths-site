// Year 7 Summer: Fractions of an amount. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const bar = window.D.bar;

// ---------- M695 Fractions of amounts without a calculator ----------
NOTES.M695 = {
  notes: [
    { h: "Unit fractions" },
    { p: "To find {1/5} of an amount, divide it into 5 equal parts." },
    { ex: { q: "Work out {1/5} of 45.", svg: bar(5, 1, { labels: ["9", "9", "9", "9", "9"], total: "45", label: "A bar of 45 split into 5 parts of 9. One part is shaded." }), w: ["45 ÷ 5 = **9**"] } },
    { h: "Any fraction" },
    { key: ["Divide by the denominator (bottom) to find one part", "Multiply by the numerator (top) to find that many parts"] },
    { ex: { q: "Work out {3/5} of 35.", svg: bar(5, 3, { labels: ["7", "7", "7", "7", "7"], total: "35", label: "A bar of 35 split into 5 parts of 7. Three parts are shaded." }), w: ["{1/5} of 35: 35 ÷ 5 = 7", "{3/5}: 7 × 3 = **21**"] } },
    { ex: { q: "Hayley had £60. She spent {2/5} of it on a toy car. How much did the toy car cost?", w: ["60 ÷ 5 = 12", "12 × 2 = **£24**"] } },
    { h: "Decimal answers" },
    { ex: { q: "What is {7/10} of 11 as a decimal?", w: ["11 ÷ 10 = 1.1", "1.1 × 7 = **7.7**"] } },
    { h: "How much is left?" },
    { ex: { q: "32 pupils voted on a trip. {3/8} voted for the zoo. How many did **not** vote for the zoo?", w: ["32 ÷ 8 = 4, so {3/8} is 4 × 3 = 12", "32 − 12 = **20**", "Or: {5/8} did not, and 4 × 5 = 20"] } },
    { tip: "Divide by the bottom, times by the top." }
  ],
  sheet: {
    title: "Fractions of Amounts",
    toolkit: ["Divide by the denominator, multiply by the numerator", "Amount left = whole − part, or use the fraction left"],
    sections: [
      { name: "Section A – Fluency", note: "Work out.", cols: true, qs: [
        { q: "{1/2} of 24", a: "12" },
        { q: "{1/4} of 36", a: "9" },
        { q: "{1/10} of 70", a: "7" },
        { q: "{2/3} of 30", a: "20", w: ["30 ÷ 3 × 2"] },
        { q: "{3/4} of 40", a: "30", w: ["40 ÷ 4 × 3"] },
        { q: "{5/8} of 32", a: "20", w: ["32 ÷ 8 × 5"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Fraction", "Amount", "One part", "Answer"], rows: [
        { cells: ["{2/5}", "50", null, null], ans: [null, null, "10", "20"] },
        { cells: ["{3/7}", "42", null, null], ans: [null, null, "6", "18"] },
        { cells: ["{4/9}", "63", null, null], ans: [null, null, "7", "28"] },
        { cells: ["{5/6}", "£48", null, null], ans: [null, null, "£8", "£40"] },
        { cells: ["{7/12}", "120 cm", null, null], ans: [null, null, "10 cm", "70 cm"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Samuel had £20. He spent {3/4} of it. How much did he spend?", a: "£15" },
        { q: "A bag has 45 sweets. {2/9} of them are red. How many are red?", a: "10", w: ["45 ÷ 9 × 2"] },
        { q: "What is {1/2} of 13 as a decimal?", a: "6.5" },
        { q: "What is {3/10} of 21 as a decimal?", a: "6.3", w: ["21 ÷ 10 = 2.1", "2.1 × 3"] },
        { q: "What is {3/4} of 18 as a decimal?", a: "13.5", w: ["18 ÷ 4 = 4.5", "4.5 × 3"] }
      ] },
      { name: "Section D – How much is left?", qs: [
        { q: "A class of 35 pupils voted. {2/5} voted for a museum trip. How many did not vote for the museum?", a: "21", w: ["{3/5} of 35: 35 ÷ 5 × 3"] },
        { q: "A cake weighs 600 g. Tom eats {1/4} of it and Ana eats {1/3} of it. How much cake is left?", a: "250 g", w: ["Tom 150 g, Ana 200 g", "600 − 350"] },
        { q: "Jo has £80. She spends {3/8} on a jacket and {1/4} on shoes. How much does she have left?", a: "£30", w: ["Jacket £30, shoes £20", "80 − 50"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out {3/4} of 20.", lines: ["20 ÷ 3 × 4"], a: "15", w: ["Divide by the denominator 4, then multiply by 3", "20 ÷ 4 × 3"] },
        { q: "A book has 60 pages. Ali has read {2/3} of it. How many pages are left?", lines: ["60 ÷ 3 × 2 = 40 pages left"], a: "20", w: ["40 is the number read", "60 − 40"] }
      ] }
    ],
    ext: { qs: [
      { q: "{2/5} of a number is 24. What is the number?", a: "60", w: ["{1/5} is 12", "12 × 5"] },
      { q: "Which is bigger: {3/4} of 60 or {2/3} of 66?", a: "{3/4} of 60", w: ["{3/4} of 60 = 45", "{2/3} of 66 = 44"] },
      { q: "Ben spends {1/2} of his money, then {1/3} of what is left. He has £12 left. How much did he start with?", a: "£36", w: ["After the first spend he has {1/2}", "He then keeps {2/3} of that: {1/3} of the start", "£12 × 3"] },
      { q: "Find {3/5} of {5/6} of 120.", a: "60", w: ["{5/6} of 120 = 100", "{3/5} of 100 = 60"] }
    ] }
  }
};

// ---------- M684 Fractions of amounts with a calculator ----------
NOTES.M684 = {
  notes: [
    { h: "Using a calculator" },
    { p: "The method is the same: divide by the denominator, then multiply by the numerator. The calculator does the hard sums." },
    { ex: { q: "Work out {1/7} of 3549.", w: ["3549 ÷ 7 = **507**"] } },
    { ex: { q: "Work out {5/9} of 1782.", w: ["1782 ÷ 9 = 198", "198 × 5 = **990**"] } },
    { ex: { q: "A school has 1248 pupils. {3/8} of them walk to school. How many walk?", w: ["1248 ÷ 8 × 3", "**468**"] } },
    { ex: { q: "Work out {3/8} of 125. Give your answer as a decimal.", w: ["125 ÷ 8 × 3", "**46.875**"] } },
    { tip: "You can type the whole thing in one go: 1248 ÷ 8 × 3. Then check the answer is less than the amount when the fraction is less than 1." }
  ],
  sheet: {
    title: "Fractions of Amounts with a Calculator",
    intro: "You may use a calculator.",
    toolkit: ["Amount ÷ denominator × numerator", "Check: a proper fraction gives less than the amount"],
    sections: [
      { name: "Section A – Fluency", note: "Work out.", cols: true, qs: [
        { q: "{1/6} of 4362", a: "727" },
        { q: "{1/8} of 2936", a: "367" },
        { q: "{1/12} of 1704", a: "142" },
        { q: "{4/7} of 2366", a: "1352", w: ["2366 ÷ 7 × 4"] },
        { q: "{5/9} of 3015", a: "1675", w: ["3015 ÷ 9 × 5"] },
        { q: "{7/11} of 2849", a: "1813", w: ["2849 ÷ 11 × 7"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Fraction", "Amount", "Answer"], rows: [
        { cells: ["{3/4}", "1964", null], ans: [null, null, "1473"] },
        { cells: ["{2/13}", "4342", null], ans: [null, null, "668"] },
        { cells: ["{5/16}", "£1072", null], ans: [null, null, "£335"] },
        { cells: ["{9/20}", "3580 m", null], ans: [null, null, "1611 m"] },
        { cells: ["{11/25}", "8725", null], ans: [null, null, "3839"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A school has 1248 pupils. {5/12} of them have a pet. How many have a pet?", a: "520" },
        { q: "A car costs £14 670. A deposit of {2/9} of the price is paid. How much is the deposit?", a: "£3260" },
        { q: "A football stadium holds 52 416 fans. {7/16} of the seats are in the home end. How many seats is that?", a: "22 932" }
      ] },
      { name: "Section D – Decimal answers", note: "Give each answer as a decimal.", cols: 2, qs: [
        { q: "{3/8} of 125", a: "46.875" },
        { q: "{7/20} of 93", a: "32.55" },
        { q: "{4/25} of 61.5", a: "9.84" },
        { q: "{5/16} of 210", a: "65.625" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out {3/7} of 2618.", lines: ["2618 ÷ 3 × 7 = 6108.666..."], a: "1122", w: ["The answer is bigger than 2618, which cannot be right", "2618 ÷ 7 × 3"] },
        { q: "A shop had 3600 items. It sold {5/8} of them. How many are left?", lines: ["3600 ÷ 8 × 5 = 2250 items left"], a: "1350", w: ["2250 were sold", "3600 − 2250"] }
      ] }
    ],
    ext: { qs: [
      { q: "{3/11} of a number is 4245. What is the number?", a: "15 565", w: ["4245 ÷ 3 = 1415", "1415 × 11"] },
      { q: "A town has 28 560 people. {3/8} are under 25. {2/5} of the under 25s are at school. How many is that?", a: "4284", w: ["28 560 ÷ 8 × 3 = 10 710", "10 710 ÷ 5 × 2"] },
      { q: "Which is bigger: {5/13} of 9724 or {3/7} of 8771?", a: "{3/7} of 8771 (3759 compared with 3740)" },
      { q: "A tank holds 3750 litres. It is {4/15} full. How many more litres are needed to fill it?", a: "2750 litres", w: ["{11/15} of 3750"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M695.t = [
  ["Work out {1/6} of 42.", 7, "Divide by the denominator.", ["42 ÷ 6 = 7"], { svg: bar(6, 1, { labels: ["?", "?", "?", "?", "?", "?"], total: "42", label: "A bar of 42 split into 6 equal parts. One part is shaded." }) }],
  ["Work out {3/4} of 28.", 21, "Find {1/4} first, then times by 3.", ["28 ÷ 4 = 7", "7 × 3 = 21"]],
  ["Sam had £45. He spent {2/9} of it on a book. How much did the book cost?", 10, "45 ÷ 9, then × 2.", ["45 ÷ 9 = 5", "5 × 2 = £10"], { pre: "£" }],
  ["What is {3/10} of 13 as a decimal?", 3.9, "13 ÷ 10 = 1.3, then × 3.", ["13 ÷ 10 = 1.3", "1.3 × 3 = 3.9"]],
  ["40 pupils chose a sport. {3/5} chose football. How many did not choose football?", 16, "Find {3/5} of 40, then subtract from 40. Or find {2/5} of 40.", ["40 ÷ 5 = 8, so {3/5} = 24", "40 − 24 = 16"]]
];
NOTES.M695.g = [["To find a fraction of an amount, divide by the [?denominator|bottom], then times by the [?numerator|top].", "{2/3} of 12 = [?8]"], ["denominator", "numerator", "8"]];
NOTES.M684.t = [
  ["Work out {1/8} of 2936.", 367, "2936 ÷ 8.", ["2936 ÷ 8 = 367"]],
  ["Work out {4/7} of 1645.", 940, "1645 ÷ 7 = 235, then × 4.", ["1645 ÷ 7 = 235", "235 × 4 = 940"]],
  ["A town has 2650 houses. {3/5} of them have a garden. How many have a garden?", 1590, "2650 ÷ 5 × 3.", ["2650 ÷ 5 = 530", "530 × 3 = 1590"]],
  ["Work out {5/8} of 214. Give your answer as a decimal.", 133.75, "214 ÷ 8 × 5.", ["214 ÷ 8 = 26.75", "26.75 × 5 = 133.75"]]
];
NOTES.M684.g = [["{3/4} of 1000 = 1000 ÷ [?4] × 3 = [?750]"], null, "Divide by the bottom, times by the top."];
})();
