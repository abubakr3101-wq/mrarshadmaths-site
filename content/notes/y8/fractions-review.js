// Year 8 Summer: Fractions review. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;

// ---------- M645 Mixed problems: calculating with fractions ----------
NOTES.M645 = {
  notes: [
    { h: "Adding and subtracting: one denominator is a multiple of the other" },
    { p: "Fractions must have the same denominator before you add or subtract. If one denominator goes into the other, change just one fraction." },
    { ex: { q: "Work out ~{3/10} + {2/5}~.", w: ["10 is a multiple of 5: ~{2/5} = {4/10}~", "~{3/10} + {4/10} = **{7/10}**~"] } },
    { ex: { q: "Work out ~{9/22} − {3/11}~.", w: ["~{3/11} = {6/22}~", "~{9/22} − {6/22} = **{3/22}**~"] } },
    { h: "Finding a common denominator" },
    { ex: { q: "Work out ~{4/9} + {1/6}~.", w: ["The lowest common multiple of 9 and 6 is 18", "~{8/18} + {3/18} = **{11/18}**~"] } },
    { ex: { q: "Work out ~{5/6} − {3/4}~.", w: ["Common denominator 12", "~{10/12} − {9/12} = **{1/12}**~"] } },
    { h: "Three fractions" },
    { ex: { q: "Work out ~{3/4} − {1/5} + {3/10}~.", w: ["Common denominator 20", "~{15/20} − {4/20} + {6/20} = **{17/20}**~"] } },
    { h: "Multiplying fractions" },
    { p: "Multiply the numerators, multiply the denominators. Cancel first if you can: it keeps the numbers small." },
    { ex: { q: "Work out ~{4/7} × {5/11}~.", w: ["~{4 × 5/7 × 11} = **{20/77}**~"] } },
    { ex: { q: "Work out ~{35/12} × {9/14}~. Give your answer in its simplest form.", w: ["Cancel 35 and 14 by 7: 5 and 2", "Cancel 9 and 12 by 3: 3 and 4", "~{5/4} × {3/2} = **{15/8}** = 1{7/8}~"] } },
    { h: "Dividing fractions" },
    { p: "Keep the first fraction, change ÷ to ×, flip the second fraction." },
    { ex: { q: "Work out ~{3/7} ÷ {2/5}~.", w: ["~{3/7} × {5/2} = **{15/14}** = 1{1/14}~"] } },
    { ex: { q: "Work out ~{5/8} ÷ {15/16}~.", w: ["~{5/8} × {16/15}~", "Cancel 5 and 15 by 5, and 16 and 8 by 8", "~{1/1} × {2/3} = **{2/3}**~"] } },
    { h: "Division in context" },
    { ex: { q: "Each glass holds ~{2/9}~ of a litre. How many glasses can be filled from ~{4/3}~ litres?", w: ["How many ~{2/9}~ in ~{4/3}~? Divide", "~{4/3} ÷ {2/9} = {4/3} × {9/2} = {36/6}~ = **6 glasses**"] } },
    { tip: "Only add and subtract need a common denominator. For × and ÷ you never need one." }
  ],
  sheet: {
    title: "Calculating with Fractions",
    intro: "Give every answer in its simplest form.",
    toolkit: ["+ and −: same denominator first", "×: top × top, bottom × bottom (cancel first if you can)", "÷: keep, change, flip"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "~{1/4} + {3/8}~", a: "{5/8}" },
        { q: "~{5/6} − {1/3}~", a: "{1/2}", w: ["~{5/6} − {2/6} = {3/6}~"] },
        { q: "~{2/5} + {1/3}~", a: "{11/15}", w: ["~{6/15} + {5/15}~"] },
        { q: "~{3/4} − {2/7}~", a: "{13/28}", w: ["~{21/28} − {8/28}~"] },
        { q: "~{2/3} × {4/5}~", a: "{8/15}" },
        { q: "~{3/8} × {4/9}~", a: "{1/6}", w: ["~{1/2} × {1/3}~"] },
        { q: "~{5/7} ÷ {1/3}~", a: "~{15/7} = 2{1/7}~", w: ["~{5/7} × {3/1}~"] },
        { q: "~{4/9} ÷ {2/3}~", a: "{2/3}", w: ["~{4/9} × {3/2} = {12/18}~"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Working", "Simplest form"], rows: [
        { cells: ["~{1/2} + {3/10}~", null, null], ans: [null, "~{5/10} + {3/10}~", "{4/5}"] },
        { cells: ["~{7/12} − {1/4}~", null, null], ans: [null, "~{7/12} − {3/12}~", "{1/3}"] },
        { cells: ["~{1/6} + {3/4}~", null, null], ans: [null, "~{2/12} + {9/12}~", "{11/12}"] },
        { cells: ["~{5/9} ÷ {5/6}~", null, null], ans: [null, "~{5/9} × {6/5}~", "{2/3}"] },
        { cells: ["~{14/15} × {10/21}~", null, null], ans: [null, "~{2/3} × {2/3}~", "{4/9}"] }
      ] } },
      { name: "Section C – Three fractions and simplifying", note: "Work out:", cols: 2, qs: [
        { q: "~{1/2} + {1/3} + {1/6}~", a: "1", w: ["~{3/6} + {2/6} + {1/6}~"] },
        { q: "~{3/4} + {1/6} − {2/3}~", a: "{1/4}", w: ["~{9/12} + {2/12} − {8/12} = {3/12}~"] },
        { q: "~{2/5} + {1/4} + {3/10}~", a: "{19/20}", w: ["~{8/20} + {5/20} + {6/20}~"] },
        { q: "~{21/25} × {10/27}~", a: "{14/45}", w: ["Cancel 21 and 27 by 3, 10 and 25 by 5", "~{7/5} × {2/9}~"] },
        { q: "~{16/21} × {7/12}~", a: "{4/9}", w: ["Cancel 7 and 21 by 7, 16 and 12 by 4", "~{4/3} × {1/3}~"] },
        { q: "~{8/15} ÷ {4/5}~", a: "{2/3}", w: ["~{8/15} × {5/4}~", "~{2/3} × {1/1}~"] }
      ] },
      { name: "Section D – Applied and working backwards", qs: [
        { q: "A ribbon is ~{3/4}~ m long. It is cut into pieces that are each ~{1/8}~ m long. How many pieces are there?", a: "6", w: ["~{3/4} ÷ {1/8} = {3/4} × {8/1} = {24/4}~"] },
        { q: "A jug holds ~{5/6}~ of a litre. A cup holds ~{5/24}~ of a litre. How many cups of water fill the jug?", a: "4", w: ["~{5/6} ÷ {5/24} = {5/6} × {24/5}~"] },
        { q: "Amir spends ~{1/3}~ of his money on food and ~{2/5}~ on travel. What fraction of his money is left?", a: "{4/15}", w: ["~{5/15} + {6/15} = {11/15}~", "~1 − {11/15}~"] },
        { q: "Find the missing fraction: ~□ × {2/3} = {8/15}~", a: "{4/5}", w: ["~{8/15} ÷ {2/3} = {8/15} × {3/2} = {24/30}~"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out ~{1/3} + {2/5}~.", lines: ["~{1/3} + {2/5} = {3/8}~"], a: "{11/15}", w: ["You cannot add the denominators. Use a common denominator", "~{5/15} + {6/15}~"] },
        { q: "Work out ~{3/4} ÷ {2/5}~.", lines: ["~{4/3} × {2/5} = {8/15}~"], a: "~{15/8} = 1{7/8}~", w: ["The wrong fraction was flipped: keep the first, flip the second", "~{3/4} × {5/2}~"] }
      ] }
    ],
    ext: { qs: [
      { q: "Sam eats ~{1/4}~ of a cake. Mia eats ~{2/3}~ of what is left. What fraction of the cake is left now?", a: "{1/4}", w: ["Left after Sam: ~{3/4}~", "Mia eats ~{2/3} × {3/4} = {1/2}~", "~1 − {1/4} − {1/2}~"] },
      { q: "A rectangle has an area of ~{5/6}~ m² and a width of ~{2/3}~ m. Find its length.", a: "~1{1/4}~ m", w: ["~{5/6} ÷ {2/3} = {5/6} × {3/2} = {15/12} = {5/4}~"] },
      { q: "Find the missing fraction: ~{1/4} + □ + {1/3} = {11/12}~", a: "{1/3}", w: ["~{11/12} − {3/12} − {4/12} = {4/12}~"] },
      { q: "Each kilogram of flour needs ~{1/12}~ of a packet of yeast. How many kilograms of flour can be used with ~{5/6}~ of a packet?", a: "10 kg", w: ["~{5/6} ÷ {1/12} = {5/6} × {12/1} = {60/6}~"] }
    ] }
  }
};

// ---------- M619 Mixed problems: calculating with mixed numbers ----------
NOTES.M619 = {
  notes: [
    { h: "Adding mixed numbers" },
    { p: "Add the whole numbers, then add the fractions using a common denominator." },
    { ex: { q: "Work out ~2{1/3} + 1{2/5}~.", w: ["Wholes: 2 + 1 = 3", "Fractions: ~{5/15} + {6/15} = {11/15}~", "**~3{11/15}~**"] } },
    { h: "When the fractions add to more than 1" },
    { ex: { q: "Work out ~2{3/4} + 1{2/3}~.", w: ["Wholes: 2 + 1 = 3", "Fractions: ~{9/12} + {8/12} = {17/12} = 1{5/12}~", "~3 + 1{5/12} = **4{5/12}**~"] } },
    { h: "Subtracting mixed numbers" },
    { ex: { q: "Work out ~5{3/4} − 2{1/3}~.", w: ["The first fraction is bigger, so subtract the parts", "Wholes: 5 − 2 = 3", "Fractions: ~{9/12} − {4/12} = {5/12}~", "**~3{5/12}~**"] } },
    { h: "When the first fraction is smaller" },
    { p: "Change both mixed numbers to improper fractions first." },
    { ex: { q: "Work out ~4{1/6} − 1{3/4}~.", w: ["~{25/6} − {7/4}~", "~{50/12} − {21/12} = {29/12}~", "= **~2{5/12}~**"] } },
    { h: "Multiplying" },
    { p: "For × and ÷, always change mixed numbers to improper fractions first." },
    { ex: { q: "Work out ~{4/9} × 1{7/8}~.", w: ["~{4/9} × {15/8}~", "Cancel 4 and 8 by 4, 15 and 9 by 3", "~{1/3} × {5/2} = **{5/6}**~"] } },
    { ex: { q: "Work out ~1{2/3} × 2{1/5}~.", w: ["~{5/3} × {11/5}~", "Cancel the 5s: ~{1/3} × {11/1} = {11/3}~", "= **~3{2/3}~**"] } },
    { h: "Dividing" },
    { ex: { q: "Work out ~2{1/4} ÷ {3/8}~.", w: ["~{9/4} ÷ {3/8} = {9/4} × {8/3}~", "Cancel: ~{3/1} × {2/1}~ = **6**"] } },
    { ex: { q: "Work out ~3{1/3} ÷ 1{1/4}~.", w: ["~{10/3} ÷ {5/4} = {10/3} × {4/5}~", "~{2/3} × {4/1} = {8/3}~ = **~2{2/3}~**"] } },
    { tip: "Never multiply the whole numbers and the fractions separately. Change to improper fractions first." }
  ],
  sheet: {
    title: "Calculating with Mixed Numbers",
    intro: "Give answers as mixed numbers in their simplest form.",
    toolkit: ["+ and −: wholes, then fractions (or use improper fractions)", "× and ÷: change to improper fractions first", "~2{1/3} = {7/3}~ because 2 × 3 + 1 = 7"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "~1{1/4} + 2{1/3}~", a: "~3{7/12}~" },
        { q: "~3{1/2} + 1{1/5}~", a: "~4{7/10}~" },
        { q: "~2{2/3} + 1{1/2}~", a: "~4{1/6}~", w: ["~3 + {7/6}~"] },
        { q: "~4{5/6} − 1{1/3}~", a: "~3{1/2}~", w: ["~3 + {3/6}~"] },
        { q: "~3{3/5} − 1{1/2}~", a: "~2{1/10}~" },
        { q: "~{2/3} × 1{1/2}~", a: "1", w: ["~{2/3} × {3/2}~"] },
        { q: "~1{1/3} × 1{1/2}~", a: "2", w: ["~{4/3} × {3/2}~"] },
        { q: "~1{1/2} ÷ {3/4}~", a: "2", w: ["~{3/2} × {4/3}~"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "As improper fractions", "Answer"], rows: [
        { cells: ["~2{1/2} × 1{1/5}~", null, null], ans: [null, "~{5/2} × {6/5}~", "3"] },
        { cells: ["~3{1/3} ÷ {5/6}~", null, null], ans: [null, "~{10/3} × {6/5}~", "4"] },
        { cells: ["~1{3/4} × {2/7}~", null, null], ans: [null, "~{7/4} × {2/7}~", "{1/2}"] },
        { cells: ["~2{2/5} ÷ 1{1/5}~", null, null], ans: [null, "~{12/5} × {5/6}~", "2"] },
        { cells: ["~3{3/4} ÷ 1{1/2}~", null, null], ans: [null, "~{15/4} × {2/3}~", "~2{1/2}~"] }
      ] } },
      { name: "Section C – Harder", note: "Work out:", cols: 2, qs: [
        { q: "~3{5/6} + 2{3/4}~", a: "~6{7/12}~", w: ["~5 + {10/12} + {9/12} = 5 + {19/12}~"] },
        { q: "~1{4/5} + 2{2/3}~", a: "~4{7/15}~", w: ["~3 + {12/15} + {10/15} = 3 + {22/15}~"] },
        { q: "~5{1/4} − 2{2/3}~", a: "~2{7/12}~", w: ["~{21/4} − {8/3} = {63/12} − {32/12} = {31/12}~"] },
        { q: "~4{1/5} − 1{1/2}~", a: "~2{7/10}~", w: ["~{42/10} − {15/10} = {27/10}~"] },
        { q: "~2{1/3} × 1{4/5}~", a: "~4{1/5}~", w: ["~{7/3} × {9/5} = {7/1} × {3/5} = {21/5}~"] },
        { q: "~2{1/2} ÷ 1{1/3}~", a: "~1{7/8}~", w: ["~{5/2} × {3/4} = {15/8}~"] }
      ] },
      { name: "Section D – Applied and working backwards", qs: [
        { q: "A plank is ~3{3/4}~ m long. Josh cuts off ~1{5/6}~ m. How much is left?", a: "~1{11/12}~ m", w: ["~{45/12} − {22/12} = {23/12}~"] },
        { q: "A rectangle measures ~3{1/2}~ cm by ~2{2/7}~ cm. Find its area.", a: "8 cm²", w: ["~{7/2} × {16/7} = {16/2}~"] },
        { q: "How many ~1{1/4}~ litre bottles can be filled from ~8{3/4}~ litres?", a: "7", w: ["~{35/4} ÷ {5/4} = {35/4} × {4/5}~"] },
        { q: "Find the missing number: ~□ + 1{2/3} = 4{1/4}~", a: "~2{7/12}~", w: ["~4{1/4} − 1{2/3} = {51/12} − {20/12} = {31/12}~"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out ~1{1/2} × 2{1/3}~.", lines: ["1 × 2 = 2", "~{1/2} × {1/3} = {1/6}~", "Answer: ~2{1/6}~"], a: "~3{1/2}~", w: ["You cannot multiply the parts separately. Use improper fractions", "~{3/2} × {7/3} = {7/2}~"] },
        { q: "Work out ~3{1/4} − 1{1/2}~.", lines: ["3 − 1 = 2", "~{1/2} − {1/4} = {1/4}~", "Answer: ~2{1/4}~"], a: "~1{3/4}~", w: ["The fractions were subtracted the wrong way round", "~{13/4} − {6/4} = {7/4}~"] }
      ] }
    ],
    ext: { qs: [
      { q: "A tank holds ~12{1/2}~ litres when full. It is ~{2/5}~ full. How many more litres are needed to fill it?", a: "~7{1/2}~ litres", w: ["~{3/5} × {25/2} = {75/10}~"] },
      { q: "Find the perimeter of a rectangle that measures ~2{3/4}~ cm by ~1{5/6}~ cm.", a: "~9{1/6}~ cm", w: ["~{33/12} + {22/12} = {55/12}~", "~2 × {55/12} = {55/6}~"] },
      { q: "Work out ~(1{1/2} + 2{1/3}) ÷ 2{5/6}~.", a: "~1{6/17}~", w: ["~1{1/2} + 2{1/3} = 3{5/6} = {23/6}~", "~{23/6} ÷ {17/6} = {23/17}~"] },
      { q: "A car travels ~37{1/2}~ miles in ~{3/4}~ of an hour. Find its average speed in miles per hour.", a: "50 mph", w: ["~{75/2} ÷ {3/4} = {75/2} × {4/3} = {300/6}~"] }
    ] }
  }
};
const MX = "Your answer (type a mixed number like 2 1/3)";
NOTES.M645.t = [
  ["Work out ~{1/4} + {3/8}~.", "5/8", "Change {1/4} into eighths.", ["{1/4} = {2/8}", "{2/8} + {3/8} = {5/8}"]],
  ["Work out ~{11/15} − {2/5}~.", "1/3", "Change {2/5} into fifteenths. Then simplify.", ["{2/5} = {6/15}", "{11/15} − {6/15} = {5/15} = {1/3}"]],
  ["Work out ~{2/9} + {5/12}~.", "23/36", "The lowest common multiple of 9 and 12 is 36.", ["{8/36} + {15/36} = {23/36}"]],
  ["Work out ~{7/8} − {5/6}~.", "1/24", "Common denominator 24.", ["{21/24} − {20/24} = {1/24}"]],
  ["Work out ~{2/3} − {1/4} + {5/12}~.", "5/6", "Common denominator 12.", ["{8/12} − {3/12} + {5/12} = {10/12}", "= {5/6}"]],
  ["Work out ~{3/5} × {2/7}~.", "6/35", "Multiply the tops and multiply the bottoms.", ["{3 × 2/5 × 7} = {6/35}"]],
  ["Work out ~{21/10} × {5/14}~. Give your answer in its simplest form.", "3/4", "Cancel 21 and 14 by 7, and 5 and 10 by 5.", ["{3/2} × {1/2}", "= {3/4}"]],
  ["Work out ~{4/5} ÷ {3/7}~. Give your answer as a mixed number.", "1 13/15", "Flip the second fraction and multiply.", ["{4/5} × {7/3} = {28/15}", "= 1{13/15}"], { label: MX }],
  ["Work out ~{3/10} ÷ {9/20}~.", "2/3", "{3/10} × {20/9}, then cancel.", ["{3/10} × {20/9}", "Cancel 3 and 9 by 3, and 20 and 10 by 10", "{1/1} × {2/3} = {2/3}"]],
  ["Each bottle holds ~{3/8}~ of a litre. How many bottles can be filled from ~{9/2}~ litres?", 12, "How many {3/8} in {9/2}? Divide.", ["{9/2} ÷ {3/8} = {9/2} × {8/3}", "= {72/6} = 12 bottles"], { u: "bottles" }]
];
NOTES.M645.g = [["To add or subtract fractions you need a common [?denominator].", "To divide by a fraction, multiply by its [?reciprocal]: flip it upside down."], ["denominator", "numerator", "reciprocal"]];
NOTES.M619.t = [
  ["Work out ~1{1/4} + 2{2/3}~.", "3 11/12", "Add the wholes, then the fractions.", ["Wholes: 1 + 2 = 3", "Fractions: {3/12} + {8/12} = {11/12}", "3{11/12}"], { label: MX }],
  ["Work out ~3{4/5} + 1{1/2}~.", "5 3/10", "The fractions add to more than 1.", ["Wholes: 3 + 1 = 4", "Fractions: {8/10} + {5/10} = {13/10} = 1{3/10}", "4 + 1{3/10} = 5{3/10}"], { label: MX }],
  ["Work out ~6{5/6} − 3{1/4}~.", "3 7/12", "The first fraction is bigger, so subtract the parts.", ["Wholes: 6 − 3 = 3", "Fractions: {10/12} − {3/12} = {7/12}", "3{7/12}"], { label: MX }],
  ["Work out ~5{1/5} − 2{2/3}~.", "2 8/15", "Change to improper fractions first.", ["{26/5} − {8/3}", "{78/15} − {40/15} = {38/15}", "= 2{8/15}"], { label: MX }],
  ["Work out ~{6/7} × 2{1/3}~.", 2, "2{1/3} = {7/3}. Then cancel.", ["{6/7} × {7/3}", "Cancel the 7s, and 6 and 3 by 3", "{2/1} × {1/1} = 2"]],
  ["Work out ~2{1/2} × 1{3/5}~.", 4, "Change both to improper fractions.", ["{5/2} × {8/5}", "Cancel the 5s, and 8 and 2 by 2", "{1/1} × {4/1} = 4"]],
  ["Work out ~3{3/4} ÷ {5/8}~.", 6, "3{3/4} = {15/4}.", ["{15/4} ÷ {5/8} = {15/4} × {8/5}", "Cancel: {3/1} × {2/1} = 6"]],
  ["Work out ~2{2/5} ÷ 1{1/2}~.", "1 3/5", "Change both to improper fractions.", ["{12/5} ÷ {3/2} = {12/5} × {2/3}", "{4/5} × {2/1} = {8/5}", "= 1{3/5}"], { label: MX }]
];
NOTES.M619.g = [["To multiply or divide mixed numbers, first change them to [?improper] fractions.", "2{1/3} as an improper fraction is [?7/3]."], ["improper", "proper", "7/3", "5/3"]];
})();
