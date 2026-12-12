// Year 7 Spring: Adding and subtracting fractions. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;

// ---------- M835 Adding and subtracting fractions ----------
NOTES.M835 = {
  notes: [
    { h: "Same denominator" },
    { p: "When the denominators are the same, add or subtract the **numerators**. The denominator stays the same." },
    { ex: { q: "Work out ~{2/7} + {3/7}~ and ~{5/9} − {1/9}~.", w: ["2 + 3 = 5: **{5/7}**", "5 − 1 = 4: **{4/9}**"] } },
    { ex: { q: "Work out ~{1/8} + {3/8}~. Simplify your answer.", w: ["{4/8}", "Simplify: **{1/2}**"] } },
    { h: "Different denominators" },
    { p: "Change the fractions so they have a **common denominator**, then add or subtract." },
    { ex: { q: "Work out ~{1/4} + {3/8}~ and ~{5/6} − {1/3}~.", w: ["{1/4} = {2/8}, so {2/8} + {3/8} = **{5/8}**", "{1/3} = {2/6}, so {5/6} − {2/6} = {3/6} = **{1/2}**"] } },
    { ex: { q: "Work out ~{2/3} + {1/4}~ and ~{3/5} − {1/3}~.", w: ["Use 12: {8/12} + {3/12} = **{11/12}**", "Use 15: {9/15} − {5/15} = **{4/15}**"] } },
    { ex: { q: "Work out ~{1/2} + {1/5} + {1/4}~.", w: ["Use 20: {10/20} + {4/20} + {5/20}", "**{19/20}**"] } },
    { h: "Equations and problems" },
    { ex: { q: "Solve ~x + {1/4} = {5/6}~.", w: ["x = {5/6} − {1/4}", "Use 12: {10/12} − {3/12}", "x = **{7/12}**"] } },
    { ex: { q: "Sam spends {1/3} of his money on rent and {1/4} on food. What fraction is left?", w: ["{1/3} + {1/4} = {4/12} + {3/12} = {7/12}", "1 − {7/12} = **{5/12}**"] } },
    { tip: "Never add the denominators. {1/3} + {1/4} is not {2/7}." }
  ],
  sheet: {
    title: "Adding and Subtracting Fractions",
    intro: "Make the denominators the same, then add or subtract the numerators.",
    toolkit: ["Same denominator: add or subtract the tops only", "{2/3} + {1/4} = {8/12} + {3/12} = {11/12}"],
    sections: [
      { name: "Section A – Fluency", note: "Work out. Simplify where you can.", cols: true, qs: [
        { q: "~{1/5} + {2/5}~", a: "{3/5}" }, { q: "~{4/9} + {3/9}~", a: "{7/9}" }, { q: "~{6/7} − {2/7}~", a: "{4/7}" }, { q: "~{7/11} − {3/11}~", a: "{4/11}" },
        { q: "~{3/10} + {5/10}~", a: "{4/5}", w: ["{8/10}"] }, { q: "~{5/6} − {1/6}~", a: "{2/3}", w: ["{4/6}"] }, { q: "~{1/12} + {5/12}~", a: "{1/2}", w: ["{6/12}"] }, { q: "~{7/8} − {3/8}~", a: "{1/2}", w: ["{4/8}"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Common denominator", "Rewritten", "Answer"], rows: [
        { cells: ["~{1/2} + {1/6}~", null, null, null], ans: [null, "6", "~{3/6} + {1/6}~", "{2/3}"] },
        { cells: ["~{3/4} − {1/8}~", null, null, null], ans: [null, "8", "~{6/8} − {1/8}~", "{5/8}"] },
        { cells: ["~{2/5} + {1/3}~", null, null, null], ans: [null, "15", "~{6/15} + {5/15}~", "{11/15}"] },
        { cells: ["~{5/6} − {3/4}~", null, null, null], ans: [null, "12", "~{10/12} − {9/12}~", "{1/12}"] }
      ] } },
      { name: "Section C – Applied", note: "Work out. Simplify where you can.", cols: 2, qs: [
        { q: "~{1/3} + {1/9}~", a: "{4/9}" }, { q: "~{7/10} − {2/5}~", a: "{3/10}" }, { q: "~{1/4} + {2/3}~", a: "{11/12}" },
        { q: "~{4/5} − {1/2}~", a: "{3/10}" }, { q: "~{3/7} + {1/3}~", a: "{16/21}" }, { q: "~{5/8} − {1/6}~", a: "{11/24}", w: ["{15/24} − {4/24}"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Work out ~{1/2} + {1/4} + {1/8}~.", a: "{7/8}", w: ["{4/8} + {2/8} + {1/8}"] },
        { q: "Work out ~{1/3} + {1/4} + {1/6}~.", a: "{3/4}", w: ["{4/12} + {3/12} + {2/12} = {9/12}"] },
        { q: "Solve ~x + {2/5} = {9/10}~.", a: "x = {1/2}", w: ["{9/10} − {4/10} = {5/10}"] },
        { q: "Solve ~x − {1/3} = {1/4}~.", a: "x = {7/12}", w: ["x = {1/4} + {1/3} = {3/12} + {4/12}"] },
        { q: "In a class, {1/4} of the students walk to school and {2/5} come by bus. The rest come by car. What fraction come by car?", a: "{7/20}", w: ["{5/20} + {8/20} = {13/20}", "1 − {13/20}"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out ~{1/3} + {1/4}~.", lines: ["~{1/3} + {1/4} = {2/7}~"], a: "{7/12}", w: ["Do not add the denominators", "{4/12} + {3/12}"] },
        { q: "Work out ~{3/4} − {1/2}~.", lines: ["~{3/4} − {1/2} = {2/2} = 1~"], a: "{1/4}", w: ["The denominators must be the same first", "{3/4} − {2/4}"] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out ~{1/2} + {1/3} + {1/5}~. Give your answer as a mixed number.", a: "1{1/30}", w: ["{15/30} + {10/30} + {6/30} = {31/30}"] },
      { q: "Ella reads {1/3} of a book on Monday and {2/5} of it on Tuesday. What fraction of the book is left?", a: "{4/15}", w: ["{5/15} + {6/15} = {11/15}", "1 − {11/15}"] },
      { q: "Find two different unit fractions (numerator 1) that add up to {5/6}.", a: "{1/2} and {1/3}", w: ["{3/6} + {2/6}"] },
      { q: "~{3/4} − x = {1/6}~. Find x.", a: "x = {7/12}", w: ["x = {3/4} − {1/6} = {9/12} − {2/12}"] }
    ] }
  }
};

// ---------- M931 Adding and subtracting mixed numbers ----------
NOTES.M931 = {
  notes: [
    { h: "Adding mixed numbers" },
    { p: "Add the **whole numbers**, then add the **fractions**." },
    { ex: { q: "Work out ~3 + 2{1/5}~ and ~2{1/7} + 3{4/7}~.", w: ["3 + 2{1/5} = **5{1/5}**", "2 + 3 = 5 and {1/7} + {4/7} = {5/7}: **5{5/7}**"] } },
    { ex: { q: "Work out ~1{3/5} + 2{4/5}~.", w: ["Wholes: 1 + 2 = 3", "Fractions: {3/5} + {4/5} = {7/5} = 1{2/5}", "3 + 1{2/5} = **4{2/5}**"] } },
    { ex: { q: "Work out ~2{1/4} + 1{1/3}~ and ~1{2/3} + 2{3/4}~.", w: ["3 and {3/12} + {4/12} = {7/12}: **3{7/12}**", "3 and {8/12} + {9/12} = {17/12} = 1{5/12}: **4{5/12}**"] } },
    { h: "Subtracting mixed numbers" },
    { ex: { q: "Work out ~4{5/9} − 1{2/9}~ and ~3 − {3/8}~.", w: ["3 and {3/9}: **3{1/3}**", "3 = 2{8/8}, so 2{8/8} − {3/8} = **2{5/8}**"] } },
    { ex: { q: "Work out ~5{3/4} − 2{1/3}~.", w: ["Wholes: 5 − 2 = 3", "Fractions: {9/12} − {4/12} = {5/12}", "**3{5/12}**"] } },
    { p: "If the first fraction is **smaller** than the second, change both to improper fractions first." },
    { ex: { q: "Work out ~4{1/5} − 1{3/5}~.", w: ["{21/5} − {8/5} = {13/5}", "**2{3/5}**"] } },
    { ex: { q: "Work out ~5{1/4} − 2{2/3}~.", w: ["{21/4} − {8/3}", "Use 12: {63/12} − {32/12} = {31/12}", "**2{7/12}**"] } },
    { tip: "If the fractions add up to more than 1, carry the extra whole into the whole-number part." }
  ],
  sheet: {
    title: "Adding and Subtracting Mixed Numbers",
    intro: "Deal with the whole numbers and the fractions separately, or use improper fractions.",
    toolkit: ["~2{1/4} + 1{1/3} = 3 + {7/12} = 3{7/12}~", "First fraction smaller? Use improper fractions: ~4{1/5} − 1{3/5} = {21/5} − {8/5}~"],
    sections: [
      { name: "Section A – Fluency", note: "Work out. Give answers as mixed numbers in their simplest form.", cols: 2, qs: [
        { q: "~4 + 1{2/3}~", a: "5{2/3}" }, { q: "~1{1/5} + 2{3/5}~", a: "3{4/5}" }, { q: "~3{5/8} − 1{2/8}~", a: "2{3/8}" },
        { q: "~5{6/7} − 2{4/7}~", a: "3{2/7}" }, { q: "~2{3/4} + 1{3/4}~", a: "4{1/2}", w: ["3 + {6/4} = 3 + 1{2/4}"] }, { q: "~1{5/6} + 3{5/6}~", a: "5{2/3}", w: ["4 + {10/6} = 4 + 1{4/6}"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Whole numbers", "Fractions", "Answer"], rows: [
        { cells: ["~2{1/3} + 1{1/4}~", null, null, null], ans: [null, "3", "{7/12}", "3{7/12}"] },
        { cells: ["~3{1/2} + 2{1/5}~", null, null, null], ans: [null, "5", "{7/10}", "5{7/10}"] },
        { cells: ["~1{2/3} + 1{1/2}~", null, null, null], ans: [null, "2", "{7/6} = 1{1/6}", "3{1/6}"] },
        { cells: ["~4{3/4} + 2{2/3}~", null, null, null], ans: [null, "6", "{17/12} = 1{5/12}", "7{5/12}"] }
      ] } },
      { name: "Section C – Subtracting", note: "Work out.", cols: 2, qs: [
        { q: "~2 − {1/3}~", a: "1{2/3}" }, { q: "~5 − {2/7}~", a: "4{5/7}" },
        { q: "~4{5/6} − 1{1/3}~", a: "3{1/2}", w: ["3 and {5/6} − {2/6} = {3/6}"] }, { q: "~6{3/4} − 2{1/6}~", a: "4{7/12}", w: ["4 and {9/12} − {2/12}"] }
      ] },
      { name: "Section D – Harder", note: "The first fraction is smaller than the second. Use improper fractions.", cols: 2, qs: [
        { q: "~3{1/4} − 1{3/4}~", a: "1{1/2}", w: ["{13/4} − {7/4} = {6/4}"] },
        { q: "~5{1/3} − 2{2/3}~", a: "2{2/3}", w: ["{16/3} − {8/3} = {8/3}"] },
        { q: "~4{1/5} − 1{1/2}~", a: "2{7/10}", w: ["{21/5} − {3/2} = {42/10} − {15/10} = {27/10}"] },
        { q: "~6{1/6} − 3{3/4}~", a: "2{5/12}", w: ["{37/6} − {15/4} = {74/12} − {45/12} = {29/12}"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out ~2{3/5} + 1{4/5}~.", lines: ["3{7/5}"], a: "4{2/5}", w: ["{7/5} is more than 1: {7/5} = 1{2/5}", "3 + 1{2/5}"] },
        { q: "Work out ~3{1/4} − 1{1/2}~.", lines: ["3 − 1 = 2 and {1/2} − {1/4} = {1/4}, so 2{1/4}"], a: "1{3/4}", w: ["They took the fractions away the wrong way round", "{13/4} − {6/4} = {7/4}"] }
      ] }
    ],
    ext: { qs: [
      { q: "A plank is 5{1/2} m long. A piece 2{3/4} m long is cut off. How much is left?", a: "2{3/4} m", w: ["{22/4} − {11/4} = {11/4}"] },
      { q: "A recipe uses 1{2/3} cups of flour and 2{1/4} cups of sugar. How many cups is that altogether?", a: "3{11/12} cups", w: ["3 and {8/12} + {3/12}"] },
      { q: "A rectangle is 2{1/2} cm long and 1{1/3} cm wide. Work out its perimeter.", a: "7{2/3} cm", w: ["2{1/2} + 1{1/3} = 3{5/6}", "2 × 3{5/6} = 6{10/6} = 7{4/6}"] },
      { q: "Find the missing number: ~2{3/8} + □ = 5~", a: "2{5/8}", w: ["5 − 2{3/8}"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M835.t = [
  ["Work out:", [["a) ~{3/11} + {5/11}~", "8/11"], ["b) ~{7/10} − {4/10}~", "3/10"]], "Same denominator: add or subtract the numerators only.", ["3 + 5 = 8: **{8/11}**", "7 − 4 = 3: **{3/10}**"]],
  ["Work out ~{1/6} + {3/6}~. Simplify your answer.", "2/3", "{4/6}, then simplify.", ["{4/6}", "Simplify: {2/3}"]],
  ["Work out:", [["a) ~{1/3} + {4/9}~", "7/9"], ["b) ~{7/10} − {1/5}~", "1/2"]], "{1/3} = {3/9}.  {1/5} = {2/10}.", ["{3/9} + {4/9} = **{7/9}**", "{7/10} − {2/10} = {5/10} = **{1/2}**"]],
  ["Work out:", [["a) ~{3/4} + {1/5}~", "19/20"], ["b) ~{5/6} − {3/4}~", "1/12"]], "Use 20 for the first and 12 for the second.", ["{15/20} + {4/20} = **{19/20}**", "{10/12} − {9/12} = **{1/12}**"]],
  ["Work out ~{1/3} + {1/4} + {1/6}~.", "3/4", "Use 12ths.", ["{4/12} + {3/12} + {2/12} = {9/12}", "{3/4}"]],
  ["Solve ~x + {1/3} = {3/4}~.", "5/12", "x = {3/4} − {1/3}. Use 12ths.", ["x = {9/12} − {4/12}", "x = {5/12}"], { pre: "x =" }],
  ["Ana spends {1/2} of her money on a coat and {1/5} on shoes. What fraction is left?", "3/10", "Add the two fractions, then take the total from 1.", ["{1/2} + {1/5} = {5/10} + {2/10} = {7/10}", "1 − {7/10} = {3/10}"]]
];
NOTES.M835.g = [["To add fractions, the [?denominators] must be the same.", "{1/2} + {1/4} = {2/4} + {1/4} = [?3/4]", "Never add the [?denominators|bottom numbers]."], ["denominators", "numerators"]];
NOTES.M931.t = [
  ["Work out:", [["a) ~4 + 1{2/7}~", "5 2/7"], ["b) ~1{2/9} + 2{5/9}~", "3 7/9"]], "Add the wholes, then add the fractions.", ["4 + 1{2/7} = **5{2/7}**", "1 + 2 = 3 and {2/9} + {5/9} = {7/9}: **3{7/9}**"]],
  ["Work out ~2{2/3} + 1{2/3}~.", "4 1/3", "{2/3} + {2/3} = {4/3} = 1{1/3}.", ["Wholes: 2 + 1 = 3", "Fractions: {4/3} = 1{1/3}", "3 + 1{1/3} = 4{1/3}"]],
  ["Work out:", [["a) ~1{1/2} + 2{1/3}~", "3 5/6"], ["b) ~2{3/4} + 1{1/2}~", "4 1/4"]], "Add the wholes. Use a common denominator for the fractions.", ["3 and {3/6} + {2/6} = {5/6}: **3{5/6}**", "3 and {3/4} + {2/4} = {5/4} = 1{1/4}: **4{1/4}**"]],
  ["Work out:", [["a) ~5{6/7} − 2{4/7}~", "3 2/7"], ["b) ~4 − {2/5}~", "3 3/5"]], "For b), write 4 as 3{5/5}.", ["3 and {2/7}: **3{2/7}**", "3{5/5} − {2/5} = **3{3/5}**"]],
  ["Work out ~4{5/6} − 1{1/4}~.", "3 7/12", "Wholes: 4 − 1. Fractions: use 12ths.", ["Wholes: 3", "Fractions: {10/12} − {3/12} = {7/12}", "3{7/12}"]],
  ["Work out ~3{1/7} − 1{4/7}~.", "1 4/7", "Make improper fractions: {22/7} − {11/7}.", ["{22/7} − {11/7} = {11/7}", "1{4/7}"]],
  ["Work out ~4{1/3} − 1{3/4}~.", "2 7/12", "{13/3} − {7/4}. Use 12ths.", ["{52/12} − {21/12} = {31/12}", "2{7/12}"]]
];
NOTES.M931.g = [["To add mixed numbers, add the [?wholes|whole numbers] and then add the fractions.", "{6/5} = 1[?1/5]", "2{1/3} + 1{1/3} = [?3 2/3]"], ["wholes", "fractions"]];
})();
