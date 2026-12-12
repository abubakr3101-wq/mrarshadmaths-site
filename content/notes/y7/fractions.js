// Year 7 Spring: Writing and comparing fractions. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { bar, pie, grid, svg, INK } = window.D;
const { shp, side, big } = window.Y7D;
const B = (n, k, w = 300) => big(bar(n, k, { w, h: 46 }));
const P = (n, k) => pie(n, k, { r: 56 });
const G = (r, c, k) => grid(r, c, k, { u: 30 });
// Shape made of squares. rows: strings where "#" is shaded, "o" is unshaded and "." is empty.
const cs = (rows, label) => { const u = 30; let s = ""; rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") s += `<rect x="${6 + x * u}" y="${6 + y * u}" width="${u}" height="${u}" fill="${ch === "#" ? "rgba(29,78,216,0.28)" : "#fff"}" stroke="${INK}" stroke-width="1.6"/>`; })); const W = Math.max(...rows.map(r => r.length)) * u + 12; return svg(W, rows.length * u + 12, s, label, W); };
// Unequal parts: a bar split at a fraction p, left part shaded.
const uneq = (p, label) => { const W = 300, H = 46; return svg(W + 20, H + 20, `<rect x="10" y="10" width="${W * p}" height="${H}" fill="rgba(29,78,216,0.28)" stroke="${INK}" stroke-width="1.6"/><rect x="${10 + W * p}" y="10" width="${W * (1 - p)}" height="${H}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`, label, W + 20); };

// ---------- M158 Finding fractions of shapes ----------
NOTES.M158 = {
  notes: [
    { h: "Fraction shaded" },
    { key: ["Fraction shaded = {number of shaded parts/total number of equal parts}"] },
    { ex: { q: "What fraction of each shape is shaded?", svg: side([B(5, 1, 250), G(2, 4, 1)], ["a", "b"], "A bar in 5 equal parts with 1 shaded, and a 2 by 4 grid with 1 square shaded."), w: ["a) 1 out of 5 equal parts: **{1/5}**", "b) 1 out of 8 equal squares: **{1/8}**"] } },
    { ex: { q: "What fraction of each shape is shaded?", svg: side([B(7, 3, 280), P(6, 5)], ["a", "b"], "A bar in 7 equal parts with 3 shaded, and a circle in 6 equal parts with 5 shaded."), w: ["a) **{3/7}**", "b) **{5/6}**"] } },
    { h: "Shading a fraction" },
    { ex: { q: "Shade {5/6} of a rectangle made of 12 squares.", svg: G(2, 6, 10), w: ["12 ÷ 6 = 2 squares in each sixth", "5 × 2 = **10 squares**"] } },
    { ex: { q: "Shade {3/5} of a rectangle split into 10 equal parts.", svg: B(10, 6), w: ["10 parts ÷ 5 = 2 parts in each fifth", "3 × 2 = **6 parts**"] } },
    { h: "Irregular shapes" },
    { ex: { q: "What fraction of this shape is shaded?", svg: cs(["#o..", "#o..", "oooo", "o#o."], "An L shape made of 11 squares with 3 shaded."), w: ["Count all the squares: 11", "Count the shaded squares: 3", "**{3/11}**"] } },
    { tip: "The parts must be equal. If they are not the same size, you cannot just count them." }
  ],
  sheet: {
    title: "Fractions of Shapes",
    intro: "Count the shaded parts and the total number of equal parts.",
    toolkit: ["Fraction shaded = shaded parts ÷ total equal parts", "To shade {3/4} of 8 squares: 8 ÷ 4 = 2, then 3 × 2 = 6 squares"],
    sections: [
      { name: "Section A – Fluency", note: "What fraction of each shape is shaded?", cols: true, qs: [
        { q: "", svg: B(4, 1, 200), a: "{1/4}" }, { q: "", svg: P(8, 3), a: "{3/8}" }, { q: "", svg: G(2, 3, 5), a: "{5/6}" },
        { q: "", svg: B(9, 2, 240), a: "{2/9}" }, { q: "", svg: P(5, 2), a: "{2/5}" }, { q: "", svg: G(3, 4, 7), a: "{7/12}" }
      ] },
      { name: "Section B – Complete the table", note: "A rectangle is made of 24 equal squares. How many squares should be shaded?", table: { head: ["Fraction to shade", "Squares to shade"], rows: [
        { cells: ["{1/2}", null], ans: [null, "12"] },
        { cells: ["{1/3}", null], ans: [null, "8"] },
        { cells: ["{3/4}", null], ans: [null, "18"] },
        { cells: ["{5/6}", null], ans: [null, "20"] },
        { cells: ["{3/8}", null], ans: [null, "9"] }
      ] } },
      { name: "Section C – Shading", qs: [
        { q: "Shade {3/5} of the shape.", svg: B(5, 0), a: "3 parts shaded", asvg: B(5, 3) },
        { q: "Shade {5/8} of the shape.", svg: G(2, 4, 0), a: "5 squares shaded", asvg: G(2, 4, 5) },
        { q: "Shade {2/3} of the shape.", svg: G(3, 4, 0), a: "8 squares shaded", w: ["12 ÷ 3 = 4", "2 × 4 = 8"], asvg: G(3, 4, 8) },
        { q: "Shade {3/4} of the shape.", svg: B(8, 0), a: "6 parts shaded", w: ["8 ÷ 4 = 2", "3 × 2 = 6"], asvg: B(8, 6) }
      ] },
      { name: "Section D – Irregular shapes", note: "What fraction of each shape is shaded?", cols: 2, qs: [
        { q: "", svg: cs(["o...", "#...", "#o#o"], "An L shape made of 6 squares with 3 shaded."), a: "{3/6} = {1/2}" },
        { q: "", svg: cs(["o#oo", ".#..", ".o..", ".#.."], "A T shape made of 7 squares with 3 shaded."), a: "{3/7}" },
        { q: "", svg: cs(["oo#.", "#ooo", ".o#o"], "A shape made of 10 squares with 3 shaded."), a: "{3/10}" },
        { q: "", svg: cs([".#.", "#o#", ".#."], "A plus shape made of 5 squares with 4 shaded."), a: "{4/5}" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "What fraction of the bar is shaded?", svg: uneq(0.3, "A bar split into two unequal parts. The smaller part is shaded."), lines: ["{1/2}, because 1 of the 2 parts is shaded"], a: "Less than {1/2}", w: ["The two parts are not equal, so it is not {1/2}", "The shaded part is smaller than the other part"] },
        { q: "What fraction of the shape is shaded?", svg: G(2, 5, 3), lines: ["{3/7}, because 3 are shaded and 7 are not"], a: "{3/10}", w: ["The bottom number is the total number of parts: 10"] }
      ] }
    ],
    ext: { qs: [
      { q: "6 squares of a 4 by 4 grid are shaded. What fraction is shaded? Give your answer in its simplest form.", a: "{3/8}", w: ["{6/16} = {3/8}"] },
      { q: "A shape is made of 12 squares. {3/4} of it is shaded. How many squares are not shaded?", a: "3", w: ["12 ÷ 4 = 3, so 9 are shaded"] },
      { q: "A square is split into 4 triangles by its two diagonals. One triangle is shaded. What fraction is shaded? Explain.", a: "{1/4}, because the 4 triangles are all the same size" },
      { q: "How many squares of a 3 by 5 grid must be shaded to show {2/5}?", a: "6", w: ["15 ÷ 5 = 3", "2 × 3"] }
    ] }
  }
};

// ---------- M939 Constructing fractions ----------
NOTES.M939 = {
  notes: [
    { h: "Writing a fraction" },
    { key: ["Fraction = {part/whole}"] },
    { ex: { q: "Write seven out of fifteen as a fraction.", w: ["**{7/15}**"] } },
    { ex: { q: "A bag has 11 beads. 6 of them are red. What fraction of the beads are red?", w: ["**{6/11}**"] } },
    { h: "Different units" },
    { p: "Put the part and the whole into the **same units** first." },
    { ex: { q: "What fraction of £1 is 23p? What fraction of 1 hour is 19 minutes?", w: ["£1 = 100p: **{23/100}**", "1 hour = 60 minutes: **{19/60}**"] } },
    { h: "Sharing and taking away" },
    { ex: { q: "A cake is shared equally between 10 people. What fraction does each person get?", w: ["**{1/10}**"] } },
    { ex: { q: "Natalia had 20 grapes. She gave her friend 7. What fraction of the grapes does she have now?", w: ["20 − 7 = 13 left", "**{13/20}**"] } },
    { h: "Finding the total first" },
    { ex: { q: "A bag has 5 red and 12 blue counters. What fraction are red?", w: ["Total: 5 + 12 = 17", "**{5/17}**"] } },
    { ex: { q: "A 3 cm square is cut out of a 6 cm by 4 cm rectangle. What fraction of the rectangle has been removed?", svg: shp({ pts: [[0, 0], [6, 0], [6, 4], [0, 4]], labs: ["6 cm", "4 cm", null, null], holes: [{ pts: [[1.5, 0.5], [4.5, 0.5], [4.5, 3.5], [1.5, 3.5]], labs: ["3 cm", null, null, null] }] }, "6 by 4 rectangle with a 3 by 3 square removed."), w: ["Removed: 3 × 3 = 9 cm²", "Whole: 6 × 4 = 24 cm²", "**{9/24}**"] } },
    { tip: "The bottom number is always the whole amount, not the amount left over." }
  ],
  sheet: {
    title: "Writing Fractions",
    intro: "Write the part over the whole. Use the same units for both.",
    toolkit: ["Fraction = part ÷ whole", "£1 = 100p   1 hour = 60 minutes   1 m = 100 cm   1 kg = 1000 g"],
    sections: [
      { name: "Section A – Fluency", note: "Write each as a fraction.", cols: 2, qs: [
        { q: "Three out of eight", a: "{3/8}" },
        { q: "Eleven out of twenty", a: "{11/20}" },
        { q: "A bag has 9 sweets. 4 are red. What fraction are red?", a: "{4/9}" },
        { q: "A class has 30 students. 13 are girls. What fraction are girls?", a: "{13/30}" },
        { q: "What fraction of £1 is 41p?", a: "{41/100}" },
        { q: "What fraction of 1 hour is 37 minutes?", a: "{37/60}" }
      ] },
      { name: "Section B – Complete the table", note: "Write the first amount as a fraction of the second.", table: { head: ["Part", "Whole", "Fraction"], rows: [
        { cells: ["13 hours", "1 day", null], ans: [null, null, "{13/24}"] },
        { cells: ["450 g", "1 kg", null], ans: [null, null, "{450/1000}"] },
        { cells: ["5 months", "1 year", null], ans: [null, null, "{5/12}"] },
        { cells: ["70 cm", "1 m", null], ans: [null, null, "{70/100}"] },
        { cells: ["3 days", "1 week", null], ans: [null, null, "{3/7}"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A pizza is shared equally between 6 people. What fraction does each person get?", a: "{1/6}" },
        { q: "Tom had 25 stickers. He gave away 9. What fraction of his stickers does he have left?", a: "{16/25}", w: ["25 − 9 = 16"] },
        { q: "A drawer has 7 white socks and 16 black socks. What fraction are white? What fraction are black?", a: "White {7/23}, black {16/23}", w: ["Total: 7 + 16 = 23"] },
        { q: "A class has 14 boys and 13 girls. What fraction of the class are boys?", a: "{14/27}" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Sam spends 45 minutes on homework. What fraction of 2 hours is this?", a: "{45/120}", w: ["2 hours = 120 minutes"] },
        { q: "What fraction of £5 is 73p?", a: "{73/500}", w: ["£5 = 500p"] },
        { q: "A 2 cm by 3 cm rectangle is cut out of an 8 cm by 5 cm rectangle. What fraction has been removed?", svg: shp({ pts: [[0, 0], [8, 0], [8, 5], [0, 5]], labs: ["8 cm", "5 cm", null, null], holes: [{ pts: [[3, 1], [5, 1], [5, 4], [3, 4]], labs: ["2 cm", "3 cm", null, null] }] }, "8 by 5 rectangle with a 2 by 3 hole."), a: "{6/40}", w: ["Removed: 2 × 3 = 6", "Whole: 8 × 5 = 40"] },
        { q: "A bag has 4 red, 7 blue and 9 green counters. What fraction are not blue?", a: "{13/20}", w: ["Total: 20", "Not blue: 4 + 9 = 13"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A bag has 5 red and 8 blue counters. What fraction are red?", lines: ["{5/8}"], a: "{5/13}", w: ["The bottom number is the total: 5 + 8 = 13"] },
        { q: "What fraction of 1 hour is 20 minutes?", lines: ["{20/100}"], a: "{20/60}", w: ["There are 60 minutes in an hour, not 100"] }
      ] }
    ],
    ext: { qs: [
      { q: "What fraction of a day is 8 hours?", a: "{8/24}" },
      { q: "In a year of 365 days, what fraction of the days are in January?", a: "{31/365}" },
      { q: "A 1 cm by 2 cm rectangle is cut out of a 3 cm by 4 cm rectangle. What fraction of the rectangle is left?", a: "{10/12}", w: ["Whole: 12", "Left: 12 − 2 = 10"] },
      { q: "In a car park of 40 cars, 15 are red, 12 are blue and the rest are silver. What fraction are silver?", a: "{13/40}", w: ["40 − 15 − 12 = 13"] }
    ] }
  }
};

// ---------- M410 Finding equivalent fractions ----------
NOTES.M410 = {
  notes: [
    { h: "Equivalent fractions" },
    { p: "**Equivalent** fractions are worth the same. Multiply or divide the top and the bottom by the **same** number." },
    { ex: { q: "Show that {2/3} = {8/12}. What is the multiplier?", svg: side([B(3, 2, 300), B(12, 8, 300)], ["2/3", "8/12"], "Two bars of the same length: 3 parts with 2 shaded, and 12 parts with 8 shaded. The same amount is shaded."), w: ["The same amount of each bar is shaded", "2 × 4 = 8 and 3 × 4 = 12", "The multiplier is **× 4**"] } },
    { ex: { q: "Find the missing number: ~{1/4} = {□/20}~", w: ["4 × 5 = 20, so multiply the top by 5 too", "1 × 5 = **5**"] } },
    { ex: { q: "Find the missing number: ~{3/5} = {□/35}~", w: ["5 × 7 = 35", "3 × 7 = **21**"] } },
    { ex: { q: "Find the missing number: ~{4/7} = {12/□}~", w: ["4 × 3 = 12", "7 × 3 = **21**"] } },
    { ex: { q: "Find the missing numbers: ~{2/3} = {□/12} = {10/□}~", w: ["3 × 4 = 12, so 2 × 4 = **8**", "2 × 5 = 10, so 3 × 5 = **15**"] } },
    { tip: "Never add the same number to the top and bottom. {1/2} is not equal to {2/3}." }
  ],
  sheet: {
    title: "Equivalent Fractions",
    intro: "Multiply or divide the top and bottom by the same number.",
    toolkit: ["{2/3} = {8/12}: both × 4", "Find the multiplier from the pair you know, then use it on the other"],
    sections: [
      { name: "Section A – Fluency", note: "Find the missing number.", cols: true, qs: [
        { q: "~{1/3} = {□/12}~", a: "4" }, { q: "~{1/5} = {□/30}~", a: "6" }, { q: "~{3/4} = {□/20}~", a: "15" }, { q: "~{2/9} = {□/27}~", a: "6" },
        { q: "~{5/6} = {20/□}~", a: "24" }, { q: "~{3/8} = {15/□}~", a: "40" }, { q: "~{7/10} = {□/50}~", a: "35" }, { q: "~{4/5} = {36/□}~", a: "45" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Fraction", "× 2", "× 3", "× 5"], rows: [
        { cells: ["{1/4}", null, null, null], ans: [null, "{2/8}", "{3/12}", "{5/20}"] },
        { cells: ["{2/3}", null, null, null], ans: [null, "{4/6}", "{6/9}", "{10/15}"] },
        { cells: ["{3/7}", null, null, null], ans: [null, "{6/14}", "{9/21}", "{15/35}"] }
      ] } },
      { name: "Section C – Applied", note: "Find the missing numbers.", cols: 2, qs: [
        { q: "~{3/4} = {□/12} = {15/□}~", a: "9 and 20" },
        { q: "~{2/5} = {□/20} = {12/□}~", a: "8 and 30" },
        { q: "~{5/6} = {□/18} = {25/□}~", a: "15 and 30" },
        { q: "What is the multiplier? ~{4/9} = {28/63}~", a: "× 7" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "~{12/18} = {□/3}~", a: "2", w: ["18 ÷ 6 = 3, so 12 ÷ 6"] },
        { q: "~{20/35} = {4/□}~", a: "7", w: ["20 ÷ 5 = 4, so 35 ÷ 5"] },
        { q: "~{□/40} = {3/8}~", a: "15", w: ["8 × 5 = 40, so 3 × 5"] },
        { q: "Which of these is not equal to {3/4}? {6/8}, {9/12}, {10/14}, {15/20}", a: "{10/14}", w: ["{10/14} simplifies to {5/7}, not {3/4}"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the missing number: ~{2/5} = {□/15}~", lines: ["15 − 5 = 10, so 2 + 10 = 12"], a: "6", w: ["You must multiply, not add: 5 × 3 = 15, so 2 × 3"] },
        { q: "Find the missing number: ~{3/4} = {9/□}~", lines: ["9 − 3 = 6, so 4 + 6 = 10"], a: "12", w: ["3 × 3 = 9, so 4 × 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write three fractions that are equivalent to {3/5}.", a: "For example {6/10}, {9/15}, {12/20}" },
      { q: "Find a fraction equivalent to {2/3} whose numerator and denominator add up to 35.", a: "{14/21}", w: ["2 + 3 = 5", "35 ÷ 5 = 7, so multiply by 7"] },
      { q: "Are {18/24} and {27/36} equivalent? Explain.", a: "Yes, they both simplify to {3/4}" },
      { q: "~{a/12} = {15/20}~. Find a.", a: "a = 9", w: ["{15/20} = {3/4}", "{3/4} = {9/12}"] }
    ] }
  }
};

// ---------- M671 Simplifying fractions ----------
NOTES.M671 = {
  notes: [
    { h: "Simplest form" },
    { p: "Divide the top and the bottom by a **common factor**. A fraction is in its **simplest form** when 1 is the only common factor." },
    { ex: { q: "Simplify {3/12}.", w: ["3 divides into both: 3 ÷ 3 = 1 and 12 ÷ 3 = 4", "**{1/4}**"] } },
    { ex: { q: "Simplify {6/15}.", w: ["Common factor 3", "**{2/5}**"] } },
    { ex: { q: "Simplify {12/30} and {27/36}.", w: ["{12/30}: ÷ 6 gives **{2/5}** (or ÷ 2 then ÷ 3)", "{27/36}: ÷ 9 gives **{3/4}**"] } },
    { ex: { q: "Simplify {35/100} and {32/100}.", w: ["{35/100}: ÷ 5 gives **{7/20}**", "{32/100}: ÷ 4 gives **{8/25}**"] } },
    { ex: { q: "Can {25/49} be simplified?", w: ["Factors of 25: 1, 5, 25", "Factors of 49: 1, 7, 49", "**No**. 1 is the only common factor"] } },
    { ex: { q: "A school has 240 students. 80 of them study French. What fraction study French? Simplify fully.", w: ["{80/240}", "÷ 80 gives **{1/3}**"] } },
    { tip: "Keep dividing until there are no more common factors. Dividing by the HCF does it in one step." }
  ],
  sheet: {
    title: "Simplifying Fractions",
    intro: "Divide the top and bottom by the same number until you cannot go further.",
    toolkit: ["Divide top and bottom by a common factor", "Fastest way: divide by the HCF"],
    sections: [
      { name: "Section A – Fluency", note: "Simplify fully.", cols: true, qs: [
        { q: "{2/10}", a: "{1/5}" }, { q: "{4/12}", a: "{1/3}" }, { q: "{6/9}", a: "{2/3}" }, { q: "{10/15}", a: "{2/3}" },
        { q: "{8/20}", a: "{2/5}" }, { q: "{14/21}", a: "{2/3}" }, { q: "{9/12}", a: "{3/4}" }, { q: "{15/25}", a: "{3/5}" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Fraction", "HCF of top and bottom", "Simplest form"], rows: [
        { cells: ["{18/24}", null, null], ans: [null, "6", "{3/4}"] },
        { cells: ["{20/45}", null, null], ans: [null, "5", "{4/9}"] },
        { cells: ["{28/35}", null, null], ans: [null, "7", "{4/5}"] },
        { cells: ["{36/48}", null, null], ans: [null, "12", "{3/4}"] },
        { cells: ["{45/100}", null, null], ans: [null, "5", "{9/20}"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Simplify fully: {25/100}, {60/100}, {44/100}, {85/100}", a: "{1/4}, {3/5}, {11/25}, {17/20}" },
        { q: "Which of these fractions are already in their simplest form? {7/12}, {9/15}, {16/25}, {21/28}", a: "{7/12} and {16/25}" },
        { q: "Simplify {16/100}.", a: "{4/25}" }
      ] },
      { name: "Section D – Worded problems", note: "Give each answer as a fraction in its simplest form.", qs: [
        { q: "A school has 280 students. 70 of them walk to school. What fraction walk?", a: "{1/4}" },
        { q: "In a 60-minute lesson, 45 minutes are spent writing. What fraction of the lesson is spent writing?", a: "{3/4}" },
        { q: "Ella has read 24 pages of a 36-page book. What fraction has she read?", a: "{2/3}" },
        { q: "A team won 18 out of 30 games. What fraction did they win?", a: "{3/5}" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Simplify {12/18} fully.", lines: ["{12/18} = {6/9}"], a: "{2/3}", w: ["6 and 9 still have a common factor of 3"] },
        { q: "Simplify {14/35}.", lines: ["14 ÷ 2 = 7 and 35 ÷ 5 = 7, so {7/7} = 1"], a: "{2/5}", w: ["You must divide the top and bottom by the same number: ÷ 7"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write three different fractions that simplify to {2/7}.", a: "For example {4/14}, {6/21}, {10/35}" },
      { q: "Which is the odd one out? {6/8}, {15/20}, {9/12}, {10/15}", a: "{10/15}, because it simplifies to {2/3}. The others are {3/4}" },
      { q: "A bag has 54 sweets. 18 are red, 24 are green and the rest are yellow. What fraction are yellow? Simplify fully.", a: "{2/9}", w: ["54 − 18 − 24 = 12", "{12/54} = {2/9}"] },
      { q: "Simplify {125/1000}.", a: "{1/8}", w: ["÷ 125"] }
    ] }
  }
};

// ---------- M335 Ordering fractions ----------
NOTES.M335 = {
  notes: [
    { h: "Same denominator" },
    { ex: { q: "Put {5/11}, {2/11}, {8/11} in ascending order (smallest first).", w: ["Same denominator: compare the numerators", "**{2/11}, {5/11}, {8/11}**"] } },
    { h: "Different denominators" },
    { p: "Write them with a **common denominator**, then compare the numerators." },
    { ex: { q: "Which is bigger, {2/3} or {3/5}?", w: ["Common denominator 15: {10/15} and {9/15}", "**{2/3}** is bigger"] } },
    { ex: { q: "Put {1/2}, {3/8}, {5/8} in ascending order.", w: ["{1/2} = {4/8}", "**{3/8}, {1/2}, {5/8}**"] } },
    { ex: { q: "Put {3/4}, {5/8}, {1/2}, {11/16} in ascending order.", w: ["Use sixteenths: {12/16}, {10/16}, {8/16}, {11/16}", "**{1/2}, {5/8}, {11/16}, {3/4}**"] } },
    { ex: { q: "Put {2/3}, {3/4}, {5/6} in ascending order.", w: ["None of these is a common denominator. Use 12", "{8/12}, {9/12}, {10/12}", "**{2/3}, {3/4}, {5/6}**"] } },
    { ex: { q: "Which is bigger, {3/5} or {4/7}?", w: ["Use 5 × 7 = 35: {21/35} and {20/35}", "**{3/5}** is bigger"] } },
    { h: "A fraction in between" },
    { ex: { q: "Find a fraction between {1/3} and {1/2}.", w: ["Use twelfths: {4/12} and {6/12}", "**{5/12}** is between them"] } },
    { tip: "With the same numerator, the bigger the denominator, the smaller the fraction: {1/8} is smaller than {1/5}." }
  ],
  sheet: {
    title: "Ordering Fractions",
    intro: "Write the fractions with a common denominator, then compare the numerators.",
    toolkit: ["Ascending: smallest first      Descending: largest first", "{2/3} and {3/5}: {10/15} and {9/15}"],
    sections: [
      { name: "Section A – Fluency", qs: [
        { q: "Put in ascending order: {4/9}, {1/9}, {7/9}", a: "{1/9}, {4/9}, {7/9}" },
        { q: "Put in ascending order: {5/12}, {11/12}, {7/12}, {1/12}", a: "{1/12}, {5/12}, {7/12}, {11/12}" },
        { q: "Which is bigger, {3/4} or {5/8}?", a: "{3/4}", w: ["{6/8} and {5/8}"] },
        { q: "Which is bigger, {2/5} or {3/10}?", a: "{2/5}", w: ["{4/10} and {3/10}"] },
        { q: "Which is bigger, {1/3} or {2/9}?", a: "{1/3}", w: ["{3/9} and {2/9}"] },
        { q: "Which is bigger, {5/6} or {7/12}?", a: "{5/6}", w: ["{10/12} and {7/12}"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Fractions", "With a common denominator", "Smallest to largest"], rows: [
        { cells: ["{1/2}, {3/8}, {1/4}", null, null], ans: [null, "{4/8}, {3/8}, {2/8}", "{1/4}, {3/8}, {1/2}"] },
        { cells: ["{2/3}, {5/6}, {7/12}", null, null], ans: [null, "{8/12}, {10/12}, {7/12}", "{7/12}, {2/3}, {5/6}"] },
        { cells: ["{3/4}, {2/3}, {5/6}", null, null], ans: [null, "{9/12}, {8/12}, {10/12}", "{2/3}, {3/4}, {5/6}"] },
        { cells: ["{3/5}, {7/10}, {1/2}", null, null], ans: [null, "{6/10}, {7/10}, {5/10}", "{1/2}, {3/5}, {7/10}"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Put in ascending order: {1/2}, {7/10}, {3/5}, {13/20}", a: "{1/2}, {3/5}, {13/20}, {7/10}", w: ["{10/20}, {14/20}, {12/20}, {13/20}"] },
        { q: "Put in ascending order: {2/3}, {5/9}, {7/18}, {1/2}", a: "{7/18}, {1/2}, {5/9}, {2/3}", w: ["{12/18}, {10/18}, {7/18}, {9/18}"] },
        { q: "Ali ate {3/8} of a pizza. Ben ate {2/5} of the same size pizza. Who ate more?", a: "Ben", w: ["{15/40} and {16/40}"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Which is bigger, {2/3} or {5/7}?", a: "{5/7}", w: ["{14/21} and {15/21}"] },
        { q: "Which is bigger, {3/4} or {4/5}?", a: "{4/5}", w: ["{15/20} and {16/20}"] },
        { q: "Find a fraction between {1/4} and {1/2}.", a: "For example {3/8}", w: ["{2/8} and {4/8}"] },
        { q: "Find a fraction between {2/5} and {3/5}.", a: "For example {1/2}", w: ["{4/10} and {6/10}, so {5/10}"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Which is bigger, {1/5} or {1/8}?", lines: ["{1/8}, because 8 is bigger than 5"], a: "{1/5}", w: ["Splitting into 8 parts makes each part smaller than splitting into 5"] },
        { q: "Which is smaller, {2/3} or {3/4}?", lines: ["{2/3} = {8/12} and {3/4} = {6/12}, so {3/4} is smaller"], a: "{2/3}", w: ["{3/4} = {9/12}, not {6/12}", "{8/12} is smaller than {9/12}"] }
      ] }
    ],
    ext: { qs: [
      { q: "Put in descending order: {5/6}, {4/5}, {7/8}", a: "{7/8}, {5/6}, {4/5}", w: ["Use 120ths: {100/120}, {96/120}, {105/120}"] },
      { q: "Find a fraction with a denominator of 14 that is between {3/7} and {4/7}.", a: "{7/14}", w: ["{6/14} and {8/14}"] },
      { q: "Which is closer to {1/2}: {3/8} or {5/8}?", a: "They are equally close", w: ["{1/2} = {4/8}", "Both are {1/8} away"] },
      { q: "Put in ascending order: {3/5}, {2/3}, {7/15}, {4/9}", a: "{4/9}, {7/15}, {3/5}, {2/3}", w: ["Use 45ths: {27/45}, {30/45}, {21/45}, {20/45}"] }
    ] }
  }
};

// ---------- M601 Mixed numbers and improper fractions ----------
NOTES.M601 = {
  notes: [
    { h: "Types of fraction" },
    { key: ["**Proper** fraction: the top is smaller than the bottom, like {3/5}", "**Improper** fraction: the top is bigger than the bottom, like {7/4}", "**Mixed number**: a whole number and a fraction, like 2{1/3}"] },
    { h: "Mixed number to improper fraction" },
    { ex: { q: "Write 1{1/4} as an improper fraction.", svg: side([B(4, 4, 200), B(4, 1, 200)], null, "Two bars in quarters: one fully shaded, one with 1 quarter shaded."), w: ["1 whole = {4/4}", "{4/4} + {1/4} = **{5/4}**"] } },
    { ex: { q: "Write 3{2/5} as an improper fraction.", w: ["3 wholes = 3 × 5 = 15 fifths", "15 + 2 = 17", "**{17/5}**"] } },
    { h: "Improper fraction to mixed number" },
    { ex: { q: "Write {7/6} as a mixed number.", w: ["{6/6} = 1 whole, with {1/6} left", "**1{1/6}**"] } },
    { ex: { q: "Write {23/4} as a mixed number.", w: ["23 ÷ 4 = 5 remainder 3", "**5{3/4}**"] } },
    { h: "Ordering" },
    { ex: { q: "Put {9/4}, 2{1/2}, {11/5} in ascending order.", w: ["{9/4} = 2{1/4}      {11/5} = 2{1/5}", "Compare the fractions: {1/5}, {1/4}, {1/2}", "**{11/5}, {9/4}, 2{1/2}**"] } },
    { tip: "The denominator stays the same when you convert. Only the numerator changes." }
  ],
  sheet: {
    title: "Mixed Numbers and Improper Fractions",
    intro: "Multiply the whole number by the denominator, then add the numerator.",
    toolkit: ["3{2/5} = (3 × 5 + 2) fifths = {17/5}", "{23/4}: 23 ÷ 4 = 5 remainder 3, so 5{3/4}"],
    sections: [
      { name: "Section A – Fluency", note: "Convert each one.", cols: true, qs: [
        { q: "1{1/3}", a: "{4/3}" }, { q: "1{1/7}", a: "{8/7}" }, { q: "2{1/2}", a: "{5/2}" }, { q: "3{3/4}", a: "{15/4}" },
        { q: "{9/5}", a: "1{4/5}" }, { q: "{7/3}", a: "2{1/3}" }, { q: "{17/6}", a: "2{5/6}" }, { q: "{22/7}", a: "3{1/7}" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Mixed number", "Improper fraction"], rows: [
        { cells: ["4{2/3}", null], ans: [null, "{14/3}"] },
        { cells: [null, "{29/8}"], ans: ["3{5/8}", null] },
        { cells: ["5{1/6}", null], ans: [null, "{31/6}"] },
        { cells: [null, "{43/10}"], ans: ["4{3/10}", null] },
        { cells: ["6{4/9}", null], ans: [null, "{58/9}"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Which of these are improper fractions? {5/3}, {3/5}, 2{1/4}, {9/2}, {8/9}", a: "{5/3} and {9/2}" },
        { q: "A recipe uses {11/4} cups of flour. Write this as a mixed number.", a: "2{3/4} cups" },
        { q: "How many quarters are there in 3{1/4}?", a: "13", w: ["3 × 4 + 1"] },
        { q: "How many thirds are there in 5{2/3}?", a: "17", w: ["5 × 3 + 2"] }
      ] },
      { name: "Section D – Ordering", qs: [
        { q: "Put in ascending order: {7/3}, 2{1/2}, {9/4}", a: "{9/4}, {7/3}, 2{1/2}", w: ["2{1/3}, 2{1/2}, 2{1/4}", "{1/4} < {1/3} < {1/2}"] },
        { q: "Put in ascending order: {13/5}, 2{3/4}, {5/2}", a: "{5/2}, {13/5}, 2{3/4}", w: ["2{3/5}, 2{3/4}, 2{1/2}", "In twentieths: 2{12/20}, 2{15/20}, 2{10/20}"] },
        { q: "Which is bigger, {17/4} or 4{1/3}?", a: "4{1/3}", w: ["{17/4} = 4{1/4}", "{1/3} is bigger than {1/4}"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 2{3/5} as an improper fraction.", lines: ["2 × 3 + 5 = 11, so {11/5}"], a: "{13/5}", w: ["Multiply the whole number by the denominator: 2 × 5 + 3 = 13"] },
        { q: "Write {19/4} as a mixed number.", lines: ["19 ÷ 4 = 4 remainder 3, so 4{3/19}"], a: "4{3/4}", w: ["The remainder is out of 4, so the denominator stays 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write {100/7} as a mixed number.", a: "14{2/7}", w: ["7 × 14 = 98", "100 − 98 = 2"] },
      { q: "Between which two whole numbers is {47/6}?", a: "7 and 8", w: ["{47/6} = 7{5/6}"] },
      { q: "How many halves are there in 4{1/2}?", a: "9" },
      { q: "Put in descending order: {11/3}, 3{3/4}, {18/5}, 3{2/3}", a: "3{3/4}, {11/3} and 3{2/3} (equal), {18/5}", w: ["{11/3} = 3{2/3}", "{18/5} = 3{3/5}", "{3/4} > {2/3} > {3/5}"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
const NS = { nosimp: true };
NOTES.M158.t = [
  ["What fraction of each shape is shaded?", [["a)", "1/6", NS], ["b)", "1/9", NS]], "Count the shaded parts and the total number of equal parts.", ["a) 1 out of 6 equal parts: **{1/6}**", "b) 1 out of 9 equal squares: **{1/9}**"], { svg: side([B(6, 1, 250), G(3, 3, 1)], ["a", "b"], "A bar in 6 equal parts with 1 shaded, and a 3 by 3 grid with 1 square shaded.") }],
  ["What fraction of each shape is shaded?", [["a)", "5/9", NS], ["b)", "3/8", NS]], "Shaded parts on top, total parts on the bottom.", ["a) **{5/9}**", "b) **{3/8}**"], { svg: side([B(9, 5, 300), P(8, 3)], ["a", "b"], "A bar in 9 equal parts with 5 shaded, and a circle in 8 equal parts with 3 shaded.") }],
  ["A rectangle is made of 15 squares. How many squares should you shade to show {2/3} of it?", 10, "15 ÷ 3 = 5 squares in each third.", ["15 ÷ 3 = 5 squares in each third", "2 × 5 = 10 squares"], { svg: G(3, 5, 0), u: "squares" }],
  ["A bar is split into 12 equal parts. How many parts should you shade to show {3/4} of it?", 9, "12 ÷ 4 = 3 parts in each quarter.", ["12 ÷ 4 = 3 parts in each quarter", "3 × 3 = 9 parts"], { svg: B(12, 0), u: "parts" }],
  ["What fraction of this shape is shaded?", "4/9", "Count all the squares, then the shaded ones.", ["All the squares: 9", "Shaded: 4", "{4/9}"], { svg: cs(["##o.", "o#o.", "o#o."], "A shape made of 9 squares with 4 shaded."), nosimp: true }]
];
NOTES.M158.g = [["In a fraction, the bottom number is the total number of [?equal] parts.", "The top number is the number of parts [?shaded]."], ["equal", "shaded", "unshaded"]];
NOTES.M939.t = [
  ["Write five out of thirteen as a fraction.", "5/13", "Part on top, whole on the bottom.", ["{5/13}"], NS],
  ["A box has 17 pens. 9 of them are black. What fraction of the pens are black?", "9/17", "Black pens on top, all the pens on the bottom.", ["{9/17}"], NS],
  ["Write as fractions:", [["a) 41p as a fraction of £1", "41/100", NS], ["b) 37 minutes as a fraction of 1 hour", "37/60", NS]], "£1 = 100p. 1 hour = 60 minutes.", ["£1 = 100p: **{41/100}**", "1 hour = 60 minutes: **{37/60}**"]],
  ["A pizza is shared equally between 7 people. What fraction does each person get?", "1/7", "One share out of 7.", ["{1/7}"], NS],
  ["Omar had 25 stickers. He gave away 8. What fraction of the stickers does he have now?", "17/25", "How many are left? Put that over the 25 he started with.", ["25 − 8 = 17 left", "{17/25}"], NS],
  ["A bag has 7 green and 4 yellow counters. What fraction are green?", "7/11", "Find the total first.", ["Total: 7 + 4 = 11", "{7/11}"], NS],
  ["A 2 cm by 2 cm square is cut out of a 5 cm by 3 cm rectangle. What fraction of the rectangle has been removed?", "4/15", "Removed area over the whole area.", ["Removed: 2 × 2 = 4 cm²", "Whole: 5 × 3 = 15 cm²", "{4/15}"], NS]
];
NOTES.M939.g = [["In a fraction, the top number is the [?part] and the bottom number is the [?whole].", "3 out of 10 as a fraction is [?3/10]."], ["part", "whole"]];
NOTES.M410.t = [
  ["{3/4} = {9/12}. What is the multiplier?", 3, "What do you multiply 4 by to get 12?", ["3 × 3 = 9 and 4 × 3 = 12", "× 3"], { pre: "×" }],
  ["Find the missing number: ~{1/3} = {□/18}~", 6, "3 × 6 = 18, so multiply the top by 6 too.", ["3 × 6 = 18", "1 × 6 = 6"]],
  ["Find the missing number: ~{2/5} = {□/30}~", 12, "5 × 6 = 30.", ["5 × 6 = 30", "2 × 6 = 12"]],
  ["Find the missing number: ~{3/8} = {15/□}~", 40, "3 × 5 = 15.", ["3 × 5 = 15", "8 × 5 = 40"]],
  ["Find the missing numbers: ~{3/4} = {□/20} = {21/□}~", [["First box", 15], ["Second box", 28]], "4 × 5 = 20. Then 3 × 7 = 21.", ["4 × 5 = 20, so 3 × 5 = **15**", "3 × 7 = 21, so 4 × 7 = **28**"]]
];
NOTES.M410.g = [["To make an equivalent fraction, [?multiply] the top and bottom by the same number.", "{1/2} = {□/10}: the missing number is [?5]."], ["multiply", "add", "5"]];
NOTES.M671.t = [
  ["Simplify {4/12}.", "1/3", "4 divides into both.", ["4 ÷ 4 = 1 and 12 ÷ 4 = 3", "{1/3}"]],
  ["Simplify {10/25}.", "2/5", "5 divides into both.", ["Common factor 5", "{2/5}"]],
  ["Simplify:", [["a) {18/24}", "3/4"], ["b) {20/45}", "4/9"]], "Divide by the HCF: 6 for the first, 5 for the second.", ["{18/24}: ÷ 6 gives **{3/4}**", "{20/45}: ÷ 5 gives **{4/9}**"]],
  ["Simplify:", [["a) {45/100}", "9/20"], ["b) {28/100}", "7/25"]], "Try dividing by 5 or by 4.", ["{45/100}: ÷ 5 gives **{9/20}**", "{28/100}: ÷ 4 gives **{7/25}**"]],
  ["Can {16/27} be simplified?", { pick: ["Yes", "No"], i: 1 }, "List the factors of 16 and of 27. Is there a common factor other than 1?", ["Factors of 16: 1, 2, 4, 8, 16", "Factors of 27: 1, 3, 9, 27", "No"]],
  ["A club has 150 members. 50 of them are juniors. What fraction are juniors? Simplify fully.", "1/3", "{50/150}: divide the top and bottom by 50.", ["{50/150}", "÷ 50 gives {1/3}"]]
];
NOTES.M671.g = [["To simplify a fraction, [?divide] the top and bottom by a common factor.", "{6/8} simplified is [?3/4]."], ["divide", "multiply"]];
NOTES.M335.t = [
  ["Put {4/9}, {7/9}, {1/9} in ascending order.", "1/9, 4/9, 7/9", "Same denominator: compare the numerators. Type them with commas.", ["{1/9}, {4/9}, {7/9}"]],
  ["Which is bigger, {3/4} or {4/5}?", { pick: ["{3/4}", "{4/5}"], i: 1 }, "Use 20ths: {15/20} and {16/20}.", ["{15/20} and {16/20}", "{4/5} is bigger"]],
  ["Put {1/2}, {5/8}, {3/8} in descending order (biggest first).", "5/8, 1/2, 3/8", "{1/2} = {4/8}.", ["{1/2} = {4/8}", "{5/8}, {1/2}, {3/8}"]],
  ["Put {2/3}, {5/6}, {7/12}, {3/4} in ascending order.", "7/12, 2/3, 3/4, 5/6", "Use twelfths.", ["{8/12}, {10/12}, {7/12}, {9/12}", "{7/12}, {2/3}, {3/4}, {5/6}"]],
  ["Put {3/4}, {2/3}, {7/10} in ascending order.", "2/3, 7/10, 3/4", "Use 60ths: 45, 40 and 42.", ["{45/60}, {40/60}, {42/60}", "{2/3}, {7/10}, {3/4}"]],
  ["Which is bigger, {5/8} or {2/3}?", { pick: ["{5/8}", "{2/3}"], i: 1 }, "Use 24ths.", ["{15/24} and {16/24}", "{2/3} is bigger"]],
  ["Which fraction is between {1/4} and {1/2}?", { pick: ["{1/5}", "{3/8}", "{5/8}"], i: 1 }, "Use eighths: {1/4} = {2/8} and {1/2} = {4/8}.", ["{2/8} and {4/8}", "{3/8} is between them"]]
];
NOTES.M335.g = [["To compare fractions, give them a common [?denominator].", "{1/8} is [?smaller|less] than {1/5}.", "Ascending means [?smallest] first."], ["denominator", "numerator", "smaller", "smallest"]];
NOTES.M601.t = [
  ["Write 1{2/3} as an improper fraction.", "5/3", "1 whole = {3/3}.", ["{3/3} + {2/3}", "{5/3}"]],
  ["Write 4{3/7} as an improper fraction.", "31/7", "4 wholes = 4 × 7 = 28 sevenths.", ["4 × 7 = 28", "28 + 3 = 31", "{31/7}"]],
  ["Write {9/8} as a mixed number.", "1 1/8", "{8/8} = 1 whole.", ["{8/8} = 1, with {1/8} left", "1{1/8}"]],
  ["Write {29/6} as a mixed number.", "4 5/6", "29 ÷ 6 = 4 remainder 5.", ["29 ÷ 6 = 4 r 5", "4{5/6}"]],
  ["Put {7/3}, 2{1/2}, {11/5} in ascending order.", "11/5, 7/3, 2 1/2", "Write each one as a mixed number first.", ["{7/3} = 2{1/3}      {11/5} = 2{1/5}", "{11/5}, {7/3}, 2{1/2}"], { label: "Your answer (type 2 1/2 for 2{1/2})" }]
];
NOTES.M601.g = [["In an improper fraction, the top is [?bigger|greater|larger] than the bottom.", "2{1/4} as an improper fraction is [?9/4].", "{7/2} as a mixed number is [?3 1/2]."], ["bigger", "smaller"]];
})();
