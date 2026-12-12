// Year 7 Summer: Multiplying and dividing fractions. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;

// ---------- M216 Reciprocals ----------
NOTES.M216 = {
  notes: [
    { h: "What is a reciprocal?" },
    { p: "The **reciprocal** of a number is 1 divided by that number. For a fraction, turn it upside down. A number times its reciprocal is always 1." },
    { ex: { q: "Find the reciprocal of a) {3/4} b) {13/11}", w: ["a) **{4/3}**", "b) **{11/13}**"] } },
    { ex: { q: "Find the reciprocal of a) {1/3} b) 15", w: ["a) {3/1} = **3**", "b) 15 = {15/1}, so the reciprocal is **{1/15}**"] } },
    { h: "Mixed numbers" },
    { ex: { q: "Find the reciprocal of ~4{1/9}~", w: ["Change to an improper fraction first: ~4{1/9} = {37/9}~", "Reciprocal: **{9/37}**"] } },
    { ex: { q: "Find the reciprocal of {3/14}. Give your answer as a mixed number.", w: ["Reciprocal: {14/3}", "14 ÷ 3 = 4 remainder 2", "**4{2/3}**"] } },
    { tip: "Never flip a mixed number as it is. Make it an improper fraction first." }
  ],
  sheet: {
    title: "Reciprocals",
    toolkit: ["Reciprocal of {a/b} is {b/a}", "Reciprocal of a whole number n is {1/n}", "Mixed number: make it improper first, then flip"],
    sections: [
      { name: "Section A – Fluency", note: "Write the reciprocal of each number.", cols: true, qs: [
        { q: "{2/5}", a: "{5/2}" },
        { q: "{7/3}", a: "{3/7}" },
        { q: "{1/6}", a: "6" },
        { q: "9", a: "{1/9}" },
        { q: "{1/10}", a: "10" },
        { q: "{11/4}", a: "{4/11}" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Number", "Reciprocal"], rows: [
        { cells: ["{5/8}", null], ans: [null, "{8/5}"] },
        { cells: ["{1/12}", null], ans: [null, "12"] },
        { cells: ["20", null], ans: [null, "{1/20}"] },
        { cells: ["2{1/3}", null], ans: [null, "{3/7}"] },
        { cells: ["1{4/5}", null], ans: [null, "{5/9}"] },
        { cells: [null, "{1/7}"], ans: ["7", null] }
      ] } },
      { name: "Section C – Mixed numbers", note: "Write the reciprocal of each number. In questions 16 to 18, give your answer as a mixed number.", cols: 2, qs: [
        { q: "3{1/2}", a: "{2/7}", w: ["{7/2}"] },
        { q: "5{2/3}", a: "{3/17}", w: ["{17/3}"] },
        { q: "1{1/8}", a: "{8/9}", w: ["{9/8}"] },
        { q: "{4/13}", a: "3{1/4}", w: ["{13/4}"] },
        { q: "{2/9}", a: "4{1/2}", w: ["{9/2}"] },
        { q: "{5/17}", a: "3{2/5}", w: ["{17/5}"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Which number is its own reciprocal?", a: "1 (and −1)", w: ["1 × 1 = 1"] },
        { q: "Find the reciprocal of 0.25.", a: "4", w: ["0.25 = {1/4}"] },
        { q: "Work out ~{3/5} × {5/3}~. What do you notice?", a: "1. A number times its reciprocal is 1" },
        { q: "The reciprocal of a number is {2/7}. What is the number? Give it as a mixed number.", a: "3{1/2}", w: ["{7/2}"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the reciprocal of 2{1/3}.", lines: ["Flip the fraction part: 2{3/1} = 2 + 3 = 5"], a: "{3/7}", w: ["Make it improper first: ~2{1/3} = {7/3}~"] },
        { q: "Find the reciprocal of 5.", lines: ["The reciprocal of 5 is −5"], a: "{1/5}", w: ["The reciprocal is 1 ÷ 5, not the negative"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find the reciprocal of 0.2.", a: "5", w: ["0.2 = {1/5}"] },
      { q: "Explain why 0 has no reciprocal.", a: "1 ÷ 0 cannot be worked out. No number times 0 gives 1" },
      { q: "Find a number whose reciprocal is bigger than the number itself.", a: "Any number between 0 and 1, e.g. {1/2} (reciprocal 2)" },
      { q: "The reciprocal of a mixed number is {4/11}. What is the mixed number?", a: "2{3/4}", w: ["{11/4} = 2{3/4}"] }
    ] }
  }
};

// ---------- M157 Multiplying fractions ----------
NOTES.M157 = {
  notes: [
    { h: "A whole number times a fraction" },
    { ex: { q: "Work out a) ~8 × {1/9}~ b) ~{3/5} × 2~", w: ["Multiply the numerator only", "a) **{8/9}**", "b) **{6/5}**"] } },
    { h: "A fraction times a fraction" },
    { key: ["Multiply the numerators", "Multiply the denominators", "Simplify if you can"] },
    { ex: { q: "Work out ~{4/7} × {5/11}~", w: ["~{4 × 5/7 × 11}~", "**{20/77}**"] } },
    { ex: { q: "Work out ~6 × {5/9}~. Simplify your answer.", w: ["{30/9} = {10/3}", "**3{1/3}**"] } },
    { ex: { q: "A bag of sand weighs 20 kg. How much does {3/4} of a bag weigh?", w: ["~{3/4} × 20 = {60/4}~", "**15 kg**"] } },
    { h: "Simplifying first" },
    { p: "You can cancel a numerator with a denominator before you multiply. The numbers stay smaller." },
    { ex: { q: "Work out ~{3/8} × {4/5}~", w: ["4 and 8 share a factor of 4: ~{3/2} × {1/5}~", "**{3/10}**"] } },
    { ex: { q: "Work out ~{6/7} × {14/15}~", w: ["6 and 15 share 3: becomes 2 and 5", "14 and 7 share 7: becomes 2 and 1", "~{2/1} × {2/5}~ = **{4/5}**"] } },
    { tip: "Multiplying by a fraction less than 1 makes a number smaller." }
  ],
  sheet: {
    title: "Multiplying Fractions",
    toolkit: ["~{a/b} × {c/d} = {a × c/b × d}~", "Whole number: multiply the numerator only", "Cancel common factors first, or simplify at the end"],
    sections: [
      { name: "Section A – Fluency", note: "Work out.", cols: true, qs: [
        { q: "~7 × {1/8}~", a: "{7/8}" },
        { q: "~{2/9} × 4~", a: "{8/9}" },
        { q: "~{1/3} × {2/5}~", a: "{2/15}" },
        { q: "~{3/4} × {5/7}~", a: "{15/28}" },
        { q: "~{2/3} × {4/5}~", a: "{8/15}" },
        { q: "~{5/6} × {1/4}~", a: "{5/24}" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Before simplifying", "Simplest form"], rows: [
        { cells: ["~4 × {5/6}~", null, null], ans: [null, "{20/6}", "3{1/3}"] },
        { cells: ["~{3/8} × {2/3}~", null, null], ans: [null, "{6/24}", "{1/4}"] },
        { cells: ["~{5/12} × {3/10}~", null, null], ans: [null, "{15/120}", "{1/8}"] },
        { cells: ["~9 × {2/3}~", null, null], ans: [null, "{18/3}", "6"] },
        { cells: ["~{4/9} × {3/8}~", null, null], ans: [null, "{12/72}", "{1/6}"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A sack holds 30 kg of potatoes. How much is {2/5} of a sack?", a: "12 kg", w: ["~{2/5} × 30 = {60/5}~"] },
        { q: "Each glass holds {2/5} of a litre. How much do 10 glasses hold?", a: "4 litres", w: ["{20/5}"] },
        { q: "A recipe needs {3/4} of a cup of sugar. How much is needed to make 3 times the recipe?", a: "2{1/4} cups", w: ["{9/4}"] },
        { q: "A rectangle measures {3/4} m by {2/3} m. Work out its area.", a: "{1/2} m²", w: ["{6/12}"] }
      ] },
      { name: "Section D – Simplify first", note: "Cancel common factors, then multiply.", cols: 2, qs: [
        { q: "~{6/7} × {14/15}~", a: "{4/5}" },
        { q: "~{9/10} × {5/12}~", a: "{3/8}", w: ["~{3/2} × {1/4}~"] },
        { q: "~{8/9} × {15/16}~", a: "{5/6}", w: ["~{1/3} × {5/2}~"] },
        { q: "~{10/21} × {7/25}~", a: "{2/15}", w: ["~{2/3} × {1/5}~"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out ~{2/3} × {4/5}~", lines: ["~{2/3} × {4/5} = {2 + 4/3 + 5} = {6/8}~"], a: "{8/15}", w: ["Multiply the numerators and the denominators. Do not add them"] },
        { q: "Work out ~4 × {2/7}~", lines: ["~4 × {2/7} = {8/28}~"], a: "{8/7} = 1{1/7}", w: ["Only the numerator is multiplied by 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find the missing number: ~{□/5} × {3/4} = {9/20}~", a: "3" },
      { q: "Work out ~{1/2} × {2/3} × {3/4} × {4/5}~", a: "{1/5}", w: ["Each numerator cancels with the next denominator"] },
      { q: "Without working it out, explain why ~{3/4} × {2/3}~ is less than {2/3}.", a: "You are taking {3/4} of {2/3}, which is only part of it" },
      { q: "A field measures {5/8} km by {2/5} km. Work out its area.", a: "{1/4} km²", w: ["{10/40}"] }
    ] }
  }
};

// ---------- M110 Dividing fractions ----------
NOTES.M110 = {
  notes: [
    { h: "Dividing by a unit fraction" },
    { ex: { q: "Work out ~4 ÷ {1/3}~", w: ["How many thirds fit into 4?", "Each whole has 3 thirds: 4 × 3 = **12**"] } },
    { h: "Keep, flip, change" },
    { key: ["**Keep** the first fraction", "**Flip** the second fraction (use its reciprocal)", "**Change** ÷ to ×"] },
    { ex: { q: "Work out ~6 ÷ {2/5}~", w: ["~6 × {5/2} = {30/2}~", "**15**"] } },
    { ex: { q: "Work out ~{3/4} ÷ {2/5}~", w: ["~{3/4} × {5/2} = {15/8}~", "**1{7/8}**"] } },
    { ex: { q: "Work out ~8 ÷ {6/7}~", w: ["~8 × {7/6} = {56/6} = {28/3}~", "**9{1/3}**"] } },
    { ex: { q: "Work out ~{5/6} ÷ {10/9}~", w: ["~{5/6} × {9/10}~", "Cancel 5 and 10, and 9 and 6: ~{1/2} × {3/2}~", "**{3/4}**"] } },
    { tip: "Only flip the fraction you are dividing by, never the first one." }
  ],
  sheet: {
    title: "Dividing Fractions",
    toolkit: ["Keep, flip, change", "~{a/b} ÷ {c/d} = {a/b} × {d/c}~", "Simplify your answer"],
    sections: [
      { name: "Section A – Fluency", note: "Work out.", cols: true, qs: [
        { q: "~3 ÷ {1/4}~", a: "12" },
        { q: "~5 ÷ {1/2}~", a: "10" },
        { q: "~2 ÷ {1/6}~", a: "12" },
        { q: "~4 ÷ {2/3}~", a: "6", w: ["~4 × {3/2}~"] },
        { q: "~3 ÷ {3/5}~", a: "5", w: ["~3 × {5/3}~"] },
        { q: "~{1/2} ÷ {1/4}~", a: "2", w: ["~{1/2} × 4~"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Keep, flip, change", "Answer"], rows: [
        { cells: ["~{2/3} ÷ {1/5}~", null, null], ans: [null, "~{2/3} × 5~", "3{1/3}"] },
        { cells: ["~{3/7} ÷ {2/3}~", null, null], ans: [null, "~{3/7} × {3/2}~", "{9/14}"] },
        { cells: ["~{4/5} ÷ {8/15}~", null, null], ans: [null, "~{4/5} × {15/8}~", "1{1/2}"] },
        { cells: ["~6 ÷ {4/5}~", null, null], ans: [null, "~6 × {5/4}~", "7{1/2}"] },
        { cells: ["~{5/8} ÷ {5/6}~", null, null], ans: [null, "~{5/8} × {6/5}~", "{3/4}"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "How many {1/4} hour slots are there in 3 hours?", a: "12", w: ["~3 ÷ {1/4}~"] },
        { q: "A 6 m rope is cut into pieces {3/4} m long. How many pieces are there?", a: "8", w: ["~6 × {4/3} = {24/3}~"] },
        { q: "{3/4} of a pizza is shared equally between 3 people. What fraction of the pizza does each get?", a: "{1/4}", w: ["~{3/4} ÷ 3 = {3/4} × {1/3}~"] },
        { q: "How many cups holding {2/5} of a litre can be filled from 4 litres?", a: "10", w: ["~4 × {5/2}~"] }
      ] },
      { name: "Section D – Harder", cols: 2, qs: [
        { q: "~{7/9} ÷ {14/27}~", a: "1{1/2}", w: ["~{7/9} × {27/14} = {1/1} × {3/2}~"] },
        { q: "~10 ÷ {5/6}~", a: "12", w: ["~10 × {6/5}~"] },
        { q: "~{9/10} ÷ {3/4}~", a: "1{1/5}", w: ["~{9/10} × {4/3} = {6/5}~"] },
        { q: "~□ ÷ {1/3} = 15~", a: "5", w: ["~□ × 3 = 15~"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out ~{3/4} ÷ {1/2}~", lines: ["~{3/4} × {1/2} = {3/8}~"], a: "1{1/2}", w: ["The second fraction must be flipped: ~{3/4} × {2/1} = {6/4}~"] },
        { q: "Work out ~{2/5} ÷ {3/4}~", lines: ["~{5/2} × {3/4} = {15/8}~"], a: "{8/15}", w: ["The wrong fraction was flipped. Keep {2/5}, flip {3/4}: ~{2/5} × {4/3}~"] }
      ] }
    ],
    ext: { qs: [
      { q: "Explain why ~6 ÷ {1/2}~ is bigger than 6.", a: "There are 2 halves in every whole, so there are 12 halves in 6" },
      { q: "Work out ~({1/2} ÷ {1/4}) ÷ {1/8}~", a: "16", w: ["{1/2} ÷ {1/4} = 2", "2 ÷ {1/8} = 16"] },
      { q: "How many {3/8} kg bags can be filled from {9/2} kg of rice?", a: "12", w: ["~{9/2} × {8/3} = {72/6}~"] },
      { q: "What is any fraction divided by itself? Show it with ~{a/b} ÷ {a/b}~.", a: "1", w: ["~{a/b} × {b/a} = {ab/ab}~"] }
    ] }
  }
};

// ---------- M197 Multiplying with mixed numbers ----------
NOTES.M197 = {
  notes: [
    { h: "Make improper fractions first" },
    { key: ["Change each mixed number to an improper fraction", "Multiply the numerators and the denominators", "Simplify, then change back to a mixed number"] },
    { ex: { q: "Work out ~2{1/3} × 4~", w: ["~{7/3} × 4 = {28/3}~", "**9{1/3}**"] } },
    { ex: { q: "Work out ~{3/5} × 2{1/4}~", w: ["~{3/5} × {9/4} = {27/20}~", "**1{7/20}**"] } },
    { ex: { q: "Work out ~1{1/4} × 8~", w: ["~{5/4} × 8 = {40/4}~", "**10**"] } },
    { ex: { q: "Work out ~{4/9} × 1{1/2}~", w: ["~{4/9} × {3/2}~", "Cancel: ~{2/3} × {1/1}~", "**{2/3}**"] } },
    { ex: { q: "Work out ~1{1/2} × 2{2/3}~", w: ["~{3/2} × {8/3}~", "Cancel the 3s and 8 with 2: ~{1/1} × {4/1}~", "**4**"] } },
    { tip: "Do not multiply the whole numbers and the fractions separately. It gives the wrong answer." }
  ],
  sheet: {
    title: "Multiplying with Mixed Numbers",
    toolkit: ["Mixed to improper: ~2{1/3} = {7/3}~", "Multiply, simplify, then back to a mixed number"],
    sections: [
      { name: "Section A – Fluency", note: "Work out.", cols: true, qs: [
        { q: "~1{1/2} × 3~", a: "4{1/2}", w: ["{9/2}"] },
        { q: "~2{1/4} × 2~", a: "4{1/2}", w: ["{18/4}"] },
        { q: "~3{1/3} × 3~", a: "10", w: ["{30/3}"] },
        { q: "~1{2/5} × 4~", a: "5{3/5}", w: ["{28/5}"] },
        { q: "~2{1/2} × 6~", a: "15", w: ["{30/2}"] },
        { q: "~1{3/4} × 5~", a: "8{3/4}", w: ["{35/4}"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Improper fractions", "Answer"], rows: [
        { cells: ["~1{1/3} × {2/5}~", null, null], ans: [null, "~{4/3} × {2/5}~", "{8/15}"] },
        { cells: ["~2{1/2} × {3/4}~", null, null], ans: [null, "~{5/2} × {3/4}~", "1{7/8}"] },
        { cells: ["~{3/8} × 2{2/3}~", null, null], ans: [null, "~{3/8} × {8/3}~", "1"] },
        { cells: ["~1{1/4} × 1{1/5}~", null, null], ans: [null, "~{5/4} × {6/5}~", "1{1/2}"] },
        { cells: ["~2{1/3} × 1{1/2}~", null, null], ans: [null, "~{7/3} × {3/2}~", "3{1/2}"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A bottle holds 1{3/4} litres. How much do 6 bottles hold?", a: "10{1/2} litres", w: ["~{7/4} × 6 = {42/4}~"] },
        { q: "A rectangle is 2{1/2} cm long and 1{1/5} cm wide. Work out its area.", a: "3 cm²", w: ["~{5/2} × {6/5} = {30/10}~"] },
        { q: "Sam walks 1{2/3} km every day. How far does Sam walk in 5 days?", a: "8{1/3} km", w: ["~{5/3} × 5 = {25/3}~"] },
        { q: "A recipe needs 2{1/4} cups of flour. How much flour is needed for half the recipe?", a: "1{1/8} cups", w: ["~{9/4} × {1/2} = {9/8}~"] }
      ] },
      { name: "Section D – Two mixed numbers", note: "Work out. Simplify your answers.", cols: 2, qs: [
        { q: "~2{2/3} × 1{1/4}~", a: "3{1/3}", w: ["~{8/3} × {5/4} = {40/12}~"] },
        { q: "~3{1/2} × 2{2/7}~", a: "8", w: ["~{7/2} × {16/7}~"] },
        { q: "~1{1/6} × 2{4/7}~", a: "3", w: ["~{7/6} × {18/7}~"] },
        { q: "~(1{1/3})²~", a: "1{7/9}", w: ["~{4/3} × {4/3} = {16/9}~"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out ~1{1/2} × 2{1/2}~", lines: ["1 × 2 = 2 and ~{1/2} × {1/2} = {1/4}~", "So the answer is 2{1/4}"], a: "3{3/4}", w: ["Change to improper fractions first: ~{3/2} × {5/2} = {15/4}~"] },
        { q: "Work out ~2{1/3} × 3~", lines: ["2 × 3 = 6, so the answer is 6{1/3}"], a: "7", w: ["The {1/3} must be multiplied by 3 too: ~{7/3} × 3 = {21/3}~"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find the missing number: ~2{1/2} × □ = 10~", a: "4" },
      { q: "Work out ~1{1/2} × 1{1/3} × 1{1/4}~", a: "2{1/2}", w: ["~{3/2} × {4/3} × {5/4} = {5/2}~"] },
      { q: "Which is bigger: ~2{1/2} × 2{1/2}~ or ~2 × 3~? By how much?", a: "~2{1/2} × 2{1/2}~, by {1/4}", w: ["{25/4} = 6{1/4}", "2 × 3 = 6"] },
      { q: "A square has sides of 3{1/2} cm. Work out its area and perimeter.", a: "Area 12{1/4} cm², perimeter 14 cm", w: ["~{7/2} × {7/2} = {49/4}~", "~3{1/2} × 4 = 14~"] }
    ] }
  }
};

// ---------- M265 Dividing with mixed numbers ----------
NOTES.M265 = {
  notes: [
    { h: "Improper fractions, then keep, flip, change" },
    { ex: { q: "Work out ~5 ÷ 2{1/3}~", w: ["~5 ÷ {7/3} = 5 × {3/7}~", "{15/7} = **2{1/7}**"] } },
    { ex: { q: "Work out ~2{1/4} ÷ {3/8}~", w: ["~{9/4} × {8/3}~", "Cancel: ~{3/1} × {2/1}~", "**6**"] } },
    { ex: { q: "Work out ~6 ÷ 1{1/2}~", w: ["~6 × {2/3} = {12/3}~", "**4**"] } },
    { ex: { q: "Work out ~1{2/3} ÷ {5/6}~", w: ["~{5/3} × {6/5}~", "Cancel: ~{1/1} × {2/1}~", "**2**"] } },
    { ex: { q: "Work out ~2{2/5} ÷ 1{1/3}~", w: ["~{12/5} ÷ {4/3} = {12/5} × {3/4}~", "{36/20} = {9/5} = **1{4/5}**"] } },
    { tip: "Change every mixed number first. Only then flip the second fraction." }
  ],
  sheet: {
    title: "Dividing with Mixed Numbers",
    toolkit: ["Mixed numbers to improper fractions", "Keep, flip, change", "Simplify, then back to a mixed number"],
    sections: [
      { name: "Section A – Fluency", note: "Work out.", cols: true, qs: [
        { q: "~3 ÷ 1{1/2}~", a: "2", w: ["~3 × {2/3}~"] },
        { q: "~10 ÷ 2{1/2}~", a: "4", w: ["~10 × {2/5}~"] },
        { q: "~14 ÷ 1{3/4}~", a: "8", w: ["~14 × {4/7}~"] },
        { q: "~4 ÷ 1{1/3}~", a: "3", w: ["~4 × {3/4}~"] },
        { q: "~6 ÷ 1{1/5}~", a: "5", w: ["~6 × {5/6}~"] },
        { q: "~2 ÷ 1{1/3}~", a: "1{1/2}", w: ["~2 × {3/4} = {6/4}~"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Keep, flip, change", "Answer"], rows: [
        { cells: ["~1{1/2} ÷ {3/4}~", null, null], ans: [null, "~{3/2} × {4/3}~", "2"] },
        { cells: ["~2{1/3} ÷ {2/3}~", null, null], ans: [null, "~{7/3} × {3/2}~", "3{1/2}"] },
        { cells: ["~3{3/4} ÷ {5/8}~", null, null], ans: [null, "~{15/4} × {8/5}~", "6"] },
        { cells: ["~1{4/5} ÷ {3/10}~", null, null], ans: [null, "~{9/5} × {10/3}~", "6"] },
        { cells: ["~5 ÷ 1{2/3}~", null, null], ans: [null, "~5 × {3/5}~", "3"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A plank 8{3/4} m long is cut into pieces 1{1/4} m long. How many pieces are there?", a: "7", w: ["~{35/4} × {4/5} = {35/5}~"] },
        { q: "4{1/2} litres of juice is poured into jugs that hold {3/4} of a litre. How many jugs are filled?", a: "6", w: ["~{9/2} × {4/3} = {36/6}~"] },
        { q: "5{1/4} kg of flour is put into bags of 1{3/4} kg. How many bags are filled?", a: "3", w: ["~{21/4} × {4/7}~"] },
        { q: "3{1/3} pizzas are shared equally between 5 people. How much pizza does each person get?", a: "{2/3} of a pizza", w: ["~{10/3} × {1/5} = {10/15}~"] }
      ] },
      { name: "Section D – Two mixed numbers", note: "Work out. Simplify your answers.", cols: 2, qs: [
        { q: "~3{1/2} ÷ 1{3/4}~", a: "2", w: ["~{7/2} × {4/7}~"] },
        { q: "~2{2/5} ÷ 1{1/3}~", a: "1{4/5}", w: ["~{12/5} × {3/4}~"] },
        { q: "~4{1/6} ÷ 2{1/2}~", a: "1{2/3}", w: ["~{25/6} × {2/5} = {50/30}~"] },
        { q: "~1{1/8} ÷ 2{1/4}~", a: "{1/2}", w: ["~{9/8} × {4/9}~"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out ~3{1/2} ÷ 1{1/2}~", lines: ["3 ÷ 1 = 3 and ~{1/2} ÷ {1/2} = 1~", "3 + 1 = 4"], a: "2{1/3}", w: ["Change to improper fractions first: ~{7/2} × {2/3} = {7/3}~"] },
        { q: "Work out ~6 ÷ 1{1/2}~", lines: ["6 ÷ 1 = 6 and ~6 ÷ {1/2} = 12~", "6 + 12 = 18"], a: "4", w: ["~6 ÷ {3/2} = 6 × {2/3}~"] }
      ] }
    ],
    ext: { qs: [
      { q: "A rectangle has an area of 7{1/2} cm². Its width is 2{1/2} cm. How long is it?", a: "3 cm", w: ["~{15/2} × {2/5}~"] },
      { q: "Find the missing number: ~□ × 1{1/4} = 3{3/4}~", a: "3", w: ["~3{3/4} ÷ 1{1/4} = {15/4} × {4/5}~"] },
      { q: "How many songs lasting 2{1/2} minutes can be played in an hour?", a: "24", w: ["~60 × {2/5}~"] },
      { q: "Is ~5 ÷ 1{1/4}~ bigger or smaller than 5? Explain, then work it out.", a: "Smaller: 4", w: ["Dividing by a number bigger than 1 makes it smaller", "~5 × {4/5}~"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M216.t = [
  ["Find the reciprocal of:", [["a) {2/7}", "7/2"], ["b) {9/5}", "5/9"]], "Swap the numerator and the denominator.", ["a) **{7/2}**", "b) **{5/9}**"]],
  ["Find the reciprocal of:", [["a) {1/6}", 6], ["b) 8", "1/8"]], "8 = {8/1}.", ["a) {6/1} = **6**", "b) **{1/8}**"]],
  ["Find the reciprocal of ~2{3/5}~.", "5/13", "Make an improper fraction first: 2{3/5} = {13/5}.", ["2{3/5} = {13/5}", "{5/13}"]],
  ["Find the reciprocal of {4/11}. Give your answer as a mixed number.", "2 3/4", "The reciprocal is {11/4}. Then 11 ÷ 4.", ["{11/4}", "11 ÷ 4 = 2 remainder 3", "2{3/4}"]]
];
NOTES.M216.g = [["The reciprocal of {3/8} is [?8/3].", "The reciprocal of 5 is [?1/5].", "Before finding the reciprocal of a mixed number, change it to an [?improper] fraction."], ["improper", "proper"]];
NOTES.M157.t = [
  ["Work out:", [["a) ~5 × {1/7}~", "5/7"], ["b) ~{2/9} × 4~", "8/9"]], "Multiply the numerator only.", ["a) **{5/7}**", "b) **{8/9}**"]],
  ["Work out ~{2/5} × {3/7}~.", "6/35", "Multiply the tops, multiply the bottoms.", ["{2 × 3/5 × 7}", "{6/35}"]],
  ["Work out ~4 × {5/6}~. Give your answer as a mixed number.", "3 1/3", "{20/6} = {10/3}.", ["{20/6} = {10/3}", "3{1/3}"]],
  ["A box of apples weighs 12 kg. How much does {2/3} of a box weigh?", 8, "{2/3} × 12.", ["12 ÷ 3 × 2", "8 kg"], { u: "kg" }],
  ["Work out ~{5/6} × {3/10}~.", "1/4", "Cancel first: 5 and 10 share 5, 3 and 6 share 3.", ["{1/2} × {1/2}", "{1/4}"]],
  ["Work out ~{4/9} × {15/16}~.", "5/12", "4 and 16 share 4. 15 and 9 share 3.", ["{1/3} × {5/4}", "{5/12}"]]
];
NOTES.M157.g = [["To multiply fractions, multiply the [?numerators] and multiply the denominators.", "{1/2} × {1/3} = [?1/6]"], ["numerators", "denominators"]];
NOTES.M110.t = [
  ["Work out ~3 ÷ {1/4}~.", 12, "How many quarters fit into 3?", ["Each whole has 4 quarters", "3 × 4 = 12"]],
  ["Work out ~8 ÷ {4/5}~.", 10, "Keep, flip, change: 8 × {5/4}.", ["8 × {5/4} = {40/4}", "10"]],
  ["Work out ~{2/3} ÷ {3/5}~.", "1 1/9", "{2/3} × {5/3}.", ["{2/3} × {5/3} = {10/9}", "1{1/9}"]],
  ["Work out ~5 ÷ {3/4}~.", "6 2/3", "5 × {4/3}.", ["5 × {4/3} = {20/3}", "6{2/3}"]],
  ["Work out ~{4/9} ÷ {8/15}~.", "5/6", "{4/9} × {15/8}, then cancel.", ["Cancel 4 and 8, 15 and 9: {1/3} × {5/2}", "{5/6}"]]
];
NOTES.M110.g = [["To divide by a fraction: keep, [?flip], change.", "{2/3} ÷ {1/4} = {2/3} × [?4/1|4]"], ["flip", "add"]];
NOTES.M197.t = [
  ["Work out ~3{1/2} × 3~.", "10 1/2", "3{1/2} = {7/2}.", ["{7/2} × 3 = {21/2}", "10{1/2}"]],
  ["Work out ~{2/3} × 1{3/5}~.", "1 1/15", "1{3/5} = {8/5}.", ["{2/3} × {8/5} = {16/15}", "1{1/15}"]],
  ["Work out ~2{1/3} × 6~.", 14, "2{1/3} = {7/3}.", ["{7/3} × 6 = {42/3}", "14"]],
  ["Work out ~{5/8} × 2{2/5}~.", "1 1/2", "2{2/5} = {12/5}. Then cancel.", ["{5/8} × {12/5}", "Cancel: {1/2} × {3/1}", "{3/2} = 1{1/2}"]],
  ["Work out ~1{1/3} × 2{1/4}~.", 3, "{4/3} × {9/4}. Cancel the 4s and the 3 with 9.", ["{4/3} × {9/4}", "{1/1} × {3/1}", "3"]]
];
NOTES.M197.g = [["Before multiplying, change mixed numbers to [?improper] fractions.", "1{1/2} as an improper fraction is [?3/2]."], ["improper", "proper"]];
NOTES.M265.t = [
  ["Work out ~4 ÷ 1{2/3}~.", "2 2/5", "1{2/3} = {5/3}. Then 4 × {3/5}.", ["4 ÷ {5/3} = 4 × {3/5}", "{12/5} = 2{2/5}"]],
  ["Work out ~3{1/3} ÷ {5/9}~.", 6, "{10/3} × {9/5}, then cancel.", ["{10/3} × {9/5}", "Cancel: {2/1} × {3/1}", "6"]],
  ["Work out ~10 ÷ 2{1/2}~.", 4, "2{1/2} = {5/2}. 10 × {2/5}.", ["10 × {2/5} = {20/5}", "4"]],
  ["Work out ~2{1/4} ÷ {3/4}~.", 3, "{9/4} × {4/3}.", ["{9/4} × {4/3}", "Cancel: {3/1} × {1/1}", "3"]],
  ["Work out ~3{1/5} ÷ 1{1/3}~.", "2 2/5", "{16/5} ÷ {4/3} = {16/5} × {3/4}.", ["{16/5} × {3/4} = {48/20}", "{12/5} = 2{2/5}"]]
];
NOTES.M265.g = [["Change every mixed number first, then [?flip] the second fraction.", "2{1/2} ÷ {1/2} = [?5]"], ["flip", "add"]];
})();
