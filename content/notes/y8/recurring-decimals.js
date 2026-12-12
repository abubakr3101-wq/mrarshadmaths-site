// Year 8 Summer: Fractions and recurring decimals. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
// In this file a digit followed by ' is a recurring digit: 0.4' means 0.4 with a dot over the 4.
// dots() turns each one into the digit plus U+0307, which app.js draws as a dot above the digit.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const dots = v => typeof v === "string" ? v.replace(/([0-9])'/g, "$1̇") : Array.isArray(v) ? v.map(dots) : (v && typeof v === "object") ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, dots(x)])) : v;

// ---------- M701 Using recurring decimal notation ----------
NOTES.M701 = dots({
  notes: [
    { h: "Recurring decimals" },
    { p: "A **recurring decimal** has digits that repeat forever. We put a dot over the digits that repeat, instead of writing \"...\"." },
    { h: "One digit repeating" },
    { ex: { q: "Write 0.444444... using dot notation.", w: ["Only the 4 repeats", "**0.4'**"] } },
    { h: "Two digits repeating" },
    { ex: { q: "Write 0.292929... using dot notation.", w: ["The block 29 repeats: a dot over each digit", "**0.2'9'**"] } },
    { h: "Repeating after the first digits" },
    { ex: { q: "Write 0.633333... and 1.499999... using dot notation.", w: ["Only the 3 repeats: **0.63'**", "Only the 9 repeats: **1.49'**"] } },
    { h: "Writing out a recurring decimal" },
    { ex: { q: "Write the first six decimal places of 0.327'.", w: ["Only the 7 repeats", "0.327777..., so the digits are **3 2 7 7 7 7**"] } },
    { p: "When three or more digits repeat, the dots go on the **first** and **last** digit of the block. Every digit in between repeats too." },
    { ex: { q: "Write the first seven decimal places of 0.2'68' and 0.5'05'.", w: ["0.2'68' = 0.268268268...: **2 6 8 2 6 8 2**", "0.5'05' = 0.505505505...: **5 0 5 5 0 5 5**"] } },
    { h: "Rounding a recurring decimal" },
    { ex: { q: "Round 0.1'5' to 3 decimal places.", w: ["Write it out: 0.1515...", "The 4th decimal place is 5, so round up", "**0.152**"] } },
    { tip: "Always write out a few more digits than you need before you round." }
  ],
  sheet: {
    title: "Using Recurring Decimal Notation",
    intro: "A dot over a digit means it repeats forever.",
    toolkit: ["0.5' = 0.5555...      0.2'7' = 0.272727...      0.61' = 0.61111...", "0.1'23' = 0.123123... (dots on the first and last digit of the block)"],
    sections: [
      { name: "Section A – Fluency", note: "Write using dot notation:", cols: true, qs: [
        { q: "0.555555...", a: "0.5'" },
        { q: "0.888888...", a: "0.8'" },
        { q: "0.272727...", a: "0.2'7'" },
        { q: "0.090909...", a: "0.0'9'" },
        { q: "0.611111...", a: "0.61'" },
        { q: "3.244444...", a: "3.24'" },
        { q: "0.123123...", a: "0.1'23'" },
        { q: "0.583838...", a: "0.58'3'" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Dot notation", "First six decimal places"], rows: [
        { cells: ["0.6'", null], ans: [null, "6 6 6 6 6 6"] },
        { cells: ["0.4'1'", null], ans: [null, "4 1 4 1 4 1"] },
        { cells: ["0.25'", null], ans: [null, "2 5 5 5 5 5"] },
        { cells: ["0.1'47'", null], ans: [null, "1 4 7 1 4 7"] },
        { cells: ["0.30'8'", null], ans: [null, "3 0 8 0 8 0"] },
        { cells: ["2.0'6'", null], ans: [null, "0 6 0 6 0 6"] }
      ] } },
      { name: "Section C – Rounding", note: "Round each number to the number of decimal places shown.", cols: 2, qs: [
        { q: "0.3' to 2 decimal places", a: "0.33", w: ["0.333..."] },
        { q: "0.6' to 3 decimal places", a: "0.667", w: ["0.6666..."] },
        { q: "0.4'7' to 3 decimal places", a: "0.475", w: ["0.4747..."] },
        { q: "0.8'1' to 4 decimal places", a: "0.8182", w: ["0.81818..."] },
        { q: "0.12'9' to 3 decimal places", a: "0.129", w: ["0.12929..."] },
        { q: "0.86' to 3 decimal places", a: "0.867", w: ["0.8666..."] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Write these in order, smallest first: 0.3',  0.33,  0.3'4',  0.34'", a: "0.33,  0.3',  0.3'4',  0.34'", w: ["0.33,  0.3333...,  0.3434...,  0.3444..."] },
        { q: "What is the 10th digit after the decimal point in 0.1'23'?", a: "1", w: ["The block 123 has 3 digits", "Digits 1, 4, 7, 10 are all 1"] },
        { q: "What is the 20th digit after the decimal point in 0.4'7'?", a: "7", w: ["Every even-numbered digit is 7"] },
        { q: "Which is bigger, 0.6' or 0.67? Explain.", a: "0.67", w: ["0.6' = 0.6666..., which is less than 0.6700"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 0.272727... using dot notation.", lines: ["0.27'"], a: "0.2'7'", w: ["0.27' means 0.27777...", "Both digits repeat, so both need a dot"] },
        { q: "Round 0.5'8' to 2 decimal places.", lines: ["0.5'8' = 0.58, so it is 0.58"], a: "0.59", w: ["Write it out: 0.5858...", "The 3rd decimal place is 5, so round up"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write 0.142857142857... using dot notation.", a: "0.1'42857'", w: ["The block 142857 repeats: dots on the first and last digits"] },
      { q: "Write the first eight decimal places of 0.12'34'.", a: "1 2 3 4 3 4 3 4", w: ["Only the block 34 repeats"] },
      { q: "What is the 100th digit after the decimal point in 0.0'7'?", a: "7", w: ["Odd places are 0, even places are 7", "100 is even"] },
      { q: "Write these in order, smallest first: 0.4'5',  0.45',  0.454,  0.45", a: "0.45,  0.454,  0.4'5',  0.45'", w: ["0.4500,  0.4540,  0.4545...,  0.4555..."] }
    ] }
  }
});

// ---------- M922 Converting fractions to recurring decimals ----------
NOTES.M922 = dots({
  notes: [
    { h: "Fractions to decimals" },
    { p: "A fraction is a division: ~{1/3} = 1 ÷ 3~. Use short division, adding zeros after the decimal point. When a remainder comes back again, the digits start to repeat." },
    { h: "Unit fractions" },
    { ex: { q: "Write ~{1/3}~ as a recurring decimal.", w: ["10 ÷ 3 = 3 remainder 1", "The remainder 1 keeps coming back, so 3 keeps repeating", "~{1/3}~ = **0.3'**"] } },
    { h: "Non-unit fractions" },
    { ex: { q: "Write ~{4/9}~ as a recurring decimal.", w: ["~{1/9}~ = 0.1', so ~{4/9}~ = 4 × 0.1'", "**0.4'**"] } },
    { ex: { q: "Write ~{9/11}~ as a recurring decimal.", w: ["90 ÷ 11 = 8 remainder 2", "20 ÷ 11 = 1 remainder 9", "Remainder 9 again: the block 81 repeats", "**0.8'1'**"] } },
    { ex: { q: "Write ~{11/15}~ as a recurring decimal.", w: ["110 ÷ 15 = 7 remainder 5", "50 ÷ 15 = 3 remainder 5", "Remainder 5 again: only the 3 repeats", "**0.73'**"] } },
    { h: "Simplify first" },
    { ex: { q: "Write ~{9/66}~ as a recurring decimal.", w: ["~{9/66} = {3/22}~", "30 ÷ 22 = 1 r 8", "80 ÷ 22 = 3 r 14", "140 ÷ 22 = 6 r 8", "Remainder 8 again: the block 36 repeats", "**0.13'6'**"] } },
    { h: "Improper fractions" },
    { ex: { q: "Write ~{19/12}~ as a recurring decimal.", w: ["~{19/12} = 1{7/12}~", "70 ÷ 12 = 5 r 10", "100 ÷ 12 = 8 r 4", "40 ÷ 12 = 3 r 4", "~{7/12}~ = 0.583', so ~{19/12}~ = **1.583'**"] } },
    { tip: "Learn these: ~{1/3}~ = 0.3',  ~{2/3}~ = 0.6',  ~{1/9}~ = 0.1',  ~{1/6}~ = 0.16'." }
  ],
  sheet: {
    title: "Converting Fractions to Recurring Decimals",
    intro: "Divide the numerator by the denominator. Watch for a remainder that comes back.",
    toolkit: ["~{a/b} = a ÷ b~: use short division and add zeros", "Simplify the fraction first. Improper fractions: change to a mixed number"],
    sections: [
      { name: "Section A – Fluency", note: "Write as a recurring decimal using dot notation:", cols: true, qs: [
        { q: "{1/3}", a: "0.3'" },
        { q: "{1/9}", a: "0.1'" },
        { q: "{2/3}", a: "0.6'" },
        { q: "{5/9}", a: "0.5'" },
        { q: "{7/9}", a: "0.7'" },
        { q: "{1/6}", a: "0.16'", w: ["10 ÷ 6 = 1 r 4", "40 ÷ 6 = 6 r 4"] },
        { q: "{2/11}", a: "0.1'8'", w: ["20 ÷ 11 = 1 r 9", "90 ÷ 11 = 8 r 2"] },
        { q: "{5/6}", a: "0.83'", w: ["50 ÷ 6 = 8 r 2", "20 ÷ 6 = 3 r 2"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Fraction", "Simplified", "Recurring decimal"], rows: [
        { cells: ["{6/9}", null, null], ans: [null, "{2/3}", "0.6'"] },
        { cells: ["{3/18}", null, null], ans: [null, "{1/6}", "0.16'"] },
        { cells: ["{6/22}", null, null], ans: [null, "{3/11}", "0.2'7'"] },
        { cells: ["{10/45}", null, null], ans: [null, "{2/9}", "0.2'"] },
        { cells: ["{12/45}", null, null], ans: [null, "{4/15}", "0.26'"] },
        { cells: ["{40/55}", null, null], ans: [null, "{8/11}", "0.7'2'"] }
      ] } },
      { name: "Section C – Short division", note: "Write as a recurring decimal. Show your division.", cols: 2, qs: [
        { q: "{7/11}", a: "0.6'3'", w: ["70 ÷ 11 = 6 r 4", "40 ÷ 11 = 3 r 7"] },
        { q: "{13/15}", a: "0.86'", w: ["130 ÷ 15 = 8 r 10", "100 ÷ 15 = 6 r 10"] },
        { q: "{5/12}", a: "0.416'", w: ["50 ÷ 12 = 4 r 2", "20 ÷ 12 = 1 r 8", "80 ÷ 12 = 6 r 8"] },
        { q: "{1/12}", a: "0.083'", w: ["10 ÷ 12 = 0 r 10", "100 ÷ 12 = 8 r 4", "40 ÷ 12 = 3 r 4"] }
      ] },
      { name: "Section D – Improper fractions", note: "Write as a recurring decimal.", cols: 2, qs: [
        { q: "{7/3}", a: "2.3'", w: ["~2{1/3}~"] },
        { q: "{13/6}", a: "2.16'", w: ["~2{1/6}~"] },
        { q: "{22/15}", a: "1.46'", w: ["~1{7/15}~", "70 ÷ 15 = 4 r 10", "100 ÷ 15 = 6 r 10"] },
        { q: "{17/12}", a: "1.416'", w: ["~1{5/12}~"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write ~{2/9}~ as a recurring decimal.", lines: ["~{2/9}~ = 0.2"], a: "0.2'", w: ["0.2 = ~{1/5}~. The 2 repeats forever, so it needs a dot"] },
        { q: "Write ~{5/6}~ as a recurring decimal.", lines: ["~{5/6}~ = 0.8'3'"], a: "0.83'", w: ["5 ÷ 6 = 0.8333...: only the 3 repeats"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write ~{1/7}~ as a recurring decimal.", a: "0.1'42857'", w: ["10 ÷ 7 = 1 r 3", "30 ÷ 7 = 4 r 2", "20 ÷ 7 = 2 r 6", "60 ÷ 7 = 8 r 4", "40 ÷ 7 = 5 r 5", "50 ÷ 7 = 7 r 1"] },
      { q: "Which of these fractions give recurring decimals? ~{3/8},  {2/7},  {7/20},  {5/12}~", a: "~{2/7}~ and ~{5/12}~", w: ["~{3/8}~ = 0.375 and ~{7/20}~ = 0.35 stop"] },
      { q: "Write ~{8/37}~ as a recurring decimal.", a: "0.2'16'", w: ["80 ÷ 37 = 2 r 6", "60 ÷ 37 = 1 r 23", "230 ÷ 37 = 6 r 8", "Remainder 8 again"] },
      { q: "~{1/11}~ = 0.0'9'. Use this to write ~{5/11}~ as a recurring decimal.", a: "0.4'5'", w: ["5 × 0.090909... = 0.454545..."] }
    ] }
  }
});
// Shared with the end of topic tests.
window.Y8RD = { dots };
const RD = { keys: ["dot"], label: "Your answer (use the dot button after a digit)" };
const D6 = s => s.split("").join(" ") + "|" + s + "|" + s.split("").join(", ");
NOTES.M701.t = [
  ["Write 0.777777... using dot notation.", "0.7̇", "Only the 7 repeats: put a dot over it.", ["Only the 7 repeats", "0.7̇"], RD],
  ["Write 0.454545... using dot notation.", "0.4̇5̇", "The block 45 repeats: a dot over each digit.", ["The block 45 repeats", "0.4̇5̇"], RD],
  ["Write 0.855555... and 2.316666... using dot notation.", [["0.855555...", "0.85̇", RD], ["2.316666...", "2.316̇", RD]], "Only the last digit repeats in each.", ["Only the 5 repeats: 0.85̇", "Only the 6 repeats: 2.316̇"]],
  ["Write the first six decimal places of 0.841̇.", D6("841111"), "Only the 1 repeats.", ["0.841111...", "8 4 1 1 1 1"], { label: "Digits (like 1 2 3 3 3 3)" }],
  ["Write the first seven decimal places of 0.3̇52̇.", D6("3523523"), "The block 352 repeats.", ["0.3̇52̇ = 0.352352352...", "3 5 2 3 5 2 3"], { label: "Digits (like 1 2 3 1 2 3 1)" }],
  ["Round 0.3̇6̇ to 3 decimal places.", "0.364", "Write it out: 0.3636...", ["0.3636...", "The 4th decimal place is 6, so round up", "0.364"]]
];
NOTES.M701.g = [["In 0.5̇, the digit 5 [?repeats|recurs] for ever.", "0.1̇2̇ means 0.121212..., and 0.12̇ means [?0.12222...|0.1222...|0.12222|0.1222]"], null, "The dot shows which digits repeat."];
NOTES.M922.t = [
  ["Write ~{2/3}~ as a recurring decimal.", "0.6̇", "20 ÷ 3 = 6 remainder 2.", ["20 ÷ 3 = 6 remainder 2", "The remainder 2 keeps coming back, so 6 keeps repeating", "0.6̇"], RD],
  ["Write ~{7/9}~ as a recurring decimal.", "0.7̇", "{1/9} = 0.1̇.", ["{1/9} = 0.1̇, so {7/9} = 7 × 0.1̇", "0.7̇"], RD],
  ["Write ~{5/11}~ as a recurring decimal.", "0.4̇5̇", "50 ÷ 11 = 4 remainder 6.", ["50 ÷ 11 = 4 remainder 6", "60 ÷ 11 = 5 remainder 5", "Remainder 5 again: the block 45 repeats", "0.4̇5̇"], RD],
  ["Write ~{5/6}~ as a recurring decimal.", "0.83̇", "50 ÷ 6 = 8 remainder 2.", ["50 ÷ 6 = 8 remainder 2", "20 ÷ 6 = 3 remainder 2", "Remainder 2 again: only the 3 repeats", "0.83̇"], RD],
  ["Write ~{12/66}~ as a recurring decimal.", "0.1̇8̇", "Simplify first: {12/66} = {2/11}.", ["{12/66} = {2/11}", "20 ÷ 11 = 1 r 9", "90 ÷ 11 = 8 r 2", "Remainder 2 again: the block 18 repeats", "0.1̇8̇"], RD],
  ["Write ~{13/12}~ as a recurring decimal.", "1.083̇", "{13/12} = 1{1/12}.", ["{13/12} = 1{1/12}", "10 ÷ 12 = 0 r 10", "100 ÷ 12 = 8 r 4", "40 ÷ 12 = 3 r 4", "{1/12} = 0.083̇, so {13/12} = 1.083̇"], RD]
];
NOTES.M922.g = [["{1/3} = 0.333..., so it is written with a [?dot] over the 3.", "To change a fraction to a decimal, [?divide] the top by the bottom."], null, "Learn: {1/3} = 0.3̇, {2/3} = 0.6̇."];
})();
