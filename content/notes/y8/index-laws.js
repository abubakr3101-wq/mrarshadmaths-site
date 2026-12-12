// Year 8 Autumn: Index laws. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const D = window.D;
// SVG text cannot use the page's <sup> trick, and Comic Sans has no superscript digits, so raise them with a tspan.
const SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻", NORM = "0123456789−";
const raise = str => str.replace(/>([^<]*[⁰¹²³⁴⁵⁶⁷⁸⁹⁻][^<]*)</g, (m, txt) => ">" + txt.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, sp => `<tspan baseline-shift="super" font-size="70%">${[...sp].map(c => NORM[SUPS.indexOf(c)]).join("")}</tspan>`) + "<");
const svg = (...a) => raise(D.svg(...a)), t = D.t, rectDim = (...a) => raise(D.rectDim(...a)), tbl = (...a) => raise(D.tbl(...a));

// Two rectangles side by side with side labels.
function twoRects(a, b, label) {
  const R = (x, o) => `<rect x="${x}" y="30" width="${o.w}" height="${o.h}" fill="#fff" stroke="#17223b" stroke-width="2"/>` + t(x + o.w / 2, 18, o.top, { size: 16 }) + t(x + o.w + 8, 30 + o.h / 2, o.side, { size: 16, a: "start" }) + t(x + o.w / 2, 30 + o.h / 2, o.name, { size: 17, b: true });
  const W = 30 + a.w + 70 + b.w + 70;
  return svg(W, 40 + Math.max(a.h, b.h), R(20, a) + R(20 + a.w + 80, b), label, W).replace('class="dg"', 'class="dg big"');
}

// Powers of a number going down, dividing each time.
const ladder = (b, top) => tbl([["Power"].concat(Array.from({ length: top + 3 }, (_, i) => `${b}${["³", "²", "¹", "⁰", "⁻¹", "⁻²"][i + 3 - top] || ""}`)), ["Value"].concat(Array.from({ length: top + 3 }, (_, i) => { const p = top - i; return p >= 0 ? String(b ** p) : `1/${b ** -p}`; }))], `Powers of ${b} from ${b} to the power ${top} down to ${b} to the power minus 2.`, 70);

NOTES.M608 = {
  notes: [
    { h: "Index form" },
    { p: "A **power** (or **index**) tells you how many times a number is multiplied by itself. 5 × 5 × 5 is written 5³: the **base** is 5 and the **index** is 3." },
    { ex: { q: "Write 5 × 5 × 5 and 13 × 13 × 13 × 13 in index form.", w: ["**5³**", "**13⁴**"] } },
    { h: "Powers of 1 and 0" },
    { p: "Going down the powers, you divide by the base each time. So any number to the power 1 is itself, and any number to the power 0 is 1." },
    { svg: ladder(14, 2), cap: "14² = 196, then ÷ 14 gives 14¹ = 14, then ÷ 14 gives 14⁰ = 1." },
    { key: ["a¹ = a", "a⁰ = 1"] },
    { ex: { q: "Write down the value of 19¹ and 14⁰.", w: ["19¹ = **19**", "14⁰ = **1**"] } },
    { h: "Multiplying powers of the same number" },
    { ex: { q: "Write 26³ × 26 as a single power.", w: ["26 = 26¹", "26³ × 26¹ = 26³⁺¹ = **26⁴**"] } },
    { key: ["aᵐ × aⁿ = aᵐ⁺ⁿ   add the indices"] },
    { ex: { q: "Write 6⁸ × 6⁴ and 7⁵ × 7³ × 7² as single powers.", w: ["6⁸⁺⁴ = **6¹²**", "7⁵⁺³⁺² = **7¹⁰**"] } },
    { h: "Dividing powers of the same number" },
    { ex: { q: "Write {2 × 2 × 2 × 2 × 2 × 2/2 × 2} as a power of 2.", w: ["Cancel two 2s from the top and bottom", "2 × 2 × 2 × 2 = **2⁴**"] } },
    { key: ["aᵐ ÷ aⁿ = aᵐ⁻ⁿ   subtract the indices"] },
    { ex: { q: "Write 13¹⁸ ÷ 13⁵ and {9¹⁴/9⁶} as single powers.", w: ["13¹⁸⁻⁵ = **13¹³**", "9¹⁴⁻⁶ = **9⁸**"] } },
    { h: "Both together" },
    { ex: { q: "Write {5⁷ × 5/5⁴} as a single power of 5.", w: ["Top: 5⁷ × 5¹ = 5⁸", "5⁸ ÷ 5⁴ = **5⁴**"] } },
    { tip: "The rules only work when the base is the same. Keep the base: 3⁴ × 3⁵ = 3⁹, not 9⁹. Add when multiplying, subtract when dividing." }
  ],
  sheet: {
    title: "Index Rules (Positive Indices)",
    intro: "Write each answer as a single power unless told otherwise.",
    toolkit: ["aᵐ × aⁿ = aᵐ⁺ⁿ   aᵐ ÷ aⁿ = aᵐ⁻ⁿ", "a¹ = a   a⁰ = 1"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "Write 8 × 8 × 8 × 8 in index form", a: "8⁴" },
        { q: "Write 3 × 3 × 3 × 3 × 3 × 3 × 3 in index form", a: "3⁷" },
        { q: "Write down the value of 23¹", a: "23" },
        { q: "Write down the value of 47⁰", a: "1" },
        { q: "6⁵ × 6", a: "6⁶" },
        { q: "4³ × 4⁷", a: "4¹⁰" },
        { q: "9¹¹ ÷ 9⁴", a: "9⁷" },
        { q: "{12⁹/12²}", a: "12⁷" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "As a single power"], rows: [
        { cells: ["7² × 7⁵ × 7", null], ans: [null, "7⁸"] },
        { cells: ["15¹⁰ ÷ 15", null], ans: [null, "15⁹"] },
        { cells: ["{3⁶ × 3⁴/3⁵}", null], ans: [null, "3⁵"] },
        { cells: ["10⁴ × 10⁰", null], ans: [null, "10⁴"] },
        { cells: ["2⁸ ÷ 2³ × 2²", null], ans: [null, "2⁷"] }
      ] } },
      { name: "Section C – Applying the rules", qs: [
        { q: "A rectangle is 3⁵ cm long and 3² cm wide. Write its area as a power of 3.", svg: rectDim({ w: 190, h: 90, top: "3⁵ cm", side: "3² cm" }, "A rectangle 3 to the power 5 centimetres by 3 squared centimetres."), a: "3⁷ cm²", w: ["Area = 3⁵ × 3²"] },
        { q: "A rectangle has an area of 2¹⁰ cm². Its length is 2⁶ cm. Write its width as a power of 2.", a: "2⁴ cm", w: ["Width = 2¹⁰ ÷ 2⁶"] },
        { q: "Write 25 × 5³ as a single power of 5.", a: "5⁵", w: ["25 = 5²", "5² × 5³"] },
        { q: "A cube has edges of length 6² cm. Write its volume as a power of 6.", a: "6⁶ cm³", w: ["Volume = 6² × 6² × 6²"] }
      ] },
      { name: "Section D – Working backwards", note: "Find the value of n.", cols: true, qs: [
        { q: "8ⁿ × 8³ = 8¹¹", a: "n = 8", w: ["n + 3 = 11"] },
        { q: "11¹⁵ ÷ 11ⁿ = 11⁹", a: "n = 6", w: ["15 − n = 9"] },
        { q: "{7ⁿ × 7/7⁴} = 7⁵", a: "n = 8", w: ["n + 1 − 4 = 5"] },
        { q: "4⁶ × 4ⁿ = 4⁶", a: "n = 0", w: ["6 + n = 6"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 3⁴ × 3⁵ as a single power.", lines: ["3⁴ × 3⁵ = 9⁹"], a: "3⁹", w: ["The base stays the same. Only add the indices"] },
        { q: "Write 6¹² ÷ 6³ as a single power.", lines: ["6¹² ÷ 6³ = 6⁴"], a: "6⁹", w: ["The indices were divided. Subtract them: 12 − 3 = 9"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that 2⁵ × 4 = 2⁷.", a: "2⁵ × 2² = 2⁷", w: ["4 = 2 × 2 = 2²", "2⁵⁺² = 2⁷"] },
      { q: "Rectangle A is 3⁴ cm by 3² cm. Square B has sides of 3³ cm. Show that they have the same area.", svg: twoRects({ w: 190, h: 70, top: "3⁴ cm", side: "3² cm", name: "A" }, { w: 110, h: 110, top: "3³ cm", side: "3³ cm", name: "B" }, "Rectangle A, 3 to the power 4 by 3 squared. Square B with sides 3 cubed."), a: "Both areas are 3⁶ cm²", w: ["A: 3⁴ × 3² = 3⁶", "B: 3³ × 3³ = 3⁶"] },
      { q: "Work out the value of {10⁸ × 10³/10⁹}.", a: "100", w: ["10⁸⁺³⁻⁹ = 10²"] },
      { q: "Write 9 × 3⁵ ÷ 27 as a single power of 3.", a: "3⁴", w: ["9 = 3² and 27 = 3³", "3²⁺⁵⁻³ = 3⁴"] }
    ] }
  }
};

NOTES.M150 = {
  notes: [
    { h: "Negative powers" },
    { p: "Keep dividing by the base and the powers go below zero. A negative power means **one over** the positive power." },
    { svg: ladder(5, 2), cap: "Each step to the right divides by 5: 5⁰ = 1, 5⁻¹ = {1/5}, 5⁻² = {1/25}." },
    { key: ["a⁻ⁿ = {1/aⁿ}"] },
    { ex: { q: "Write {1/5} and {1/6¹²} as powers.", w: ["{1/5} = **5⁻¹**", "{1/6¹²} = **6⁻¹²**"] } },
    { ex: { q: "Write 3⁻⁴ as a fraction without any indices.", w: ["3⁻⁴ = {1/3⁴}", "= {1/3 × 3 × 3 × 3} = **{1/81}**"] } },
    { h: "The same rules still work" },
    { p: "Add the indices when multiplying and subtract them when dividing, being careful with the negative numbers." },
    { ex: { q: "Write 9¹² × 9⁻⁵ as a single power.", w: ["12 + (−5) = 7", "**9⁷**"] } },
    { ex: { q: "Write 2⁻⁸ × 2³ as a single power.", w: ["−8 + 3 = −5", "**2⁻⁵**"] } },
    { ex: { q: "Write {11⁴/11⁹} as a single power.", w: ["4 − 9 = −5", "**11⁻⁵**"] } },
    { tip: "A negative power does not make a negative number: 4⁻² = {1/16}, not −16." }
  ],
  sheet: {
    title: "Index Rules (Negative Indices)",
    intro: "Use the index rules. A negative power means one over.",
    toolkit: ["a⁻ⁿ = {1/aⁿ}   e.g. 2⁻³ = {1/2³} = {1/8}", "aᵐ × aⁿ = aᵐ⁺ⁿ   aᵐ ÷ aⁿ = aᵐ⁻ⁿ"],
    sections: [
      { name: "Section A – Fluency", note: "Questions 1 to 4: write as a power. Questions 5 to 8: write as a fraction.", cols: true, qs: [
        { q: "{1/7}", a: "7⁻¹" },
        { q: "{1/2⁵}", a: "2⁻⁵" },
        { q: "{1/10³}", a: "10⁻³" },
        { q: "{1/9⁸}", a: "9⁻⁸" },
        { q: "5⁻²", a: "{1/25}" },
        { q: "2⁻³", a: "{1/8}" },
        { q: "10⁻¹", a: "{1/10}" },
        { q: "4⁻³", a: "{1/64}" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Single power", "As a fraction"], rows: [
        { cells: ["2³ × 2⁻⁵", null, null], ans: [null, "2⁻²", "{1/4}"] },
        { cells: ["{5²/5⁴}", null, null], ans: [null, "5⁻²", "{1/25}"] },
        { cells: ["10⁻⁶ × 10³", null, null], ans: [null, "10⁻³", "{1/1000}"] },
        { cells: ["{3⁴/3⁷}", null, null], ans: [null, "3⁻³", "{1/27}"] },
        { cells: ["4⁻⁵ × 4⁴", null, null], ans: [null, "4⁻¹", "{1/4}"] }
      ] } },
      { name: "Section C – Simplifying", note: "Write as a single power.", cols: true, qs: [
        { q: "8¹⁰ × 8⁻⁴", a: "8⁶" },
        { q: "7⁻³ × 7⁻⁵", a: "7⁻⁸" },
        { q: "12⁵ × 12⁻⁹", a: "12⁻⁴" },
        { q: "{6³/6¹⁰}", a: "6⁻⁷" },
        { q: "9⁻² ÷ 9⁴", a: "9⁻⁶", w: ["−2 − 4"] },
        { q: "{2⁻³ × 2⁵/2⁶}", a: "2⁻⁴", w: ["−3 + 5 − 6"] }
      ] },
      { name: "Section D – Working backwards", note: "Find the value of n.", cols: true, qs: [
        { q: "5ⁿ = {1/125}", a: "n = −3", w: ["125 = 5³"] },
        { q: "3⁻⁴ × 3ⁿ = 3²", a: "n = 6", w: ["−4 + n = 2"] },
        { q: "{7ⁿ/7⁵} = 7⁻⁸", a: "n = −3", w: ["n − 5 = −8"] },
        { q: "10ⁿ = 0.01", a: "n = −2", w: ["0.01 = {1/100} = {1/10²}"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 4⁻² as a fraction.", lines: ["4⁻² = −16"], a: "{1/16}", w: ["A negative power means one over, not a negative number", "4⁻² = {1/4²}"] },
        { q: "Write 2⁻³ × 2⁵ as a single power.", lines: ["2⁻³ × 2⁵ = 2⁻¹⁵"], a: "2²", w: ["The indices were multiplied. Add them: −3 + 5 = 2"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write these in order, smallest first: 2⁻³, 3⁻², 4⁰, 5⁻¹", a: "3⁻², 2⁻³, 5⁻¹, 4⁰", w: ["2⁻³ = {1/8}, 3⁻² = {1/9}, 4⁰ = 1, 5⁻¹ = {1/5}", "{1/9} < {1/8} < {1/5} < 1"] },
      { q: "A square has sides of length 3⁻² m. Find its area as a power of 3 and as a fraction.", svg: rectDim({ w: 110, h: 110, top: "3⁻² m", side: "3⁻² m" }, "A square with sides 3 to the power minus 2 metres."), a: "3⁻⁴ m² = {1/81} m²", w: ["3⁻² × 3⁻² = 3⁻⁴", "{1/3⁴} = {1/81}"] },
      { q: "Show that 8 × 2⁻⁵ = {1/4}.", a: "2⁻² = {1/4}", w: ["8 = 2³", "2³ × 2⁻⁵ = 2⁻²", "2⁻² = {1/2²} = {1/4}"] },
      { q: "A sheet of paper is folded in half 6 times. What fraction of the original sheet is one layer? Write it as a power of 2.", a: "2⁻⁶ = {1/64}", w: ["Each fold halves it: {1/2} × {1/2} × … six times", "{1/2⁶} = 2⁻⁶"] }
    ] }
  }
};

NOTES.M120 = {
  notes: [
    { h: "Index laws with letters" },
    { p: "The rules for numbers also work for letters, because letters stand for numbers." },
    { ex: { q: "Write m × m × m × m × m in index form.", w: ["**m⁵**"] } },
    { key: ["x¹ = x", "x⁰ = 1", "xᵐ × xⁿ = xᵐ⁺ⁿ", "xᵐ ÷ xⁿ = xᵐ⁻ⁿ"] },
    { ex: { q: "Simplify q¹ and q⁰.", w: ["q¹ = **q**", "q⁰ = **1**"] } },
    { ex: { q: "Simplify g⁷ × g⁴ and n³ × n × n⁶.", w: ["g⁷⁺⁴ = **g¹¹**", "n³⁺¹⁺⁶ = **n¹⁰**"] } },
    { ex: { q: "Simplify {c¹⁴/c⁶} and p¹⁰ ÷ p⁴.", w: ["c¹⁴⁻⁶ = **c⁸**", "p¹⁰⁻⁴ = **p⁶**"] } },
    { ex: { q: "Simplify {k¹⁵ × k⁸/k⁶}.", w: ["Top: k²³", "k²³⁻⁶ = **k¹⁷**"] } },
    { h: "Numbers in front (coefficients)" },
    { p: "Multiply or divide the numbers in front. Use the index laws for the letters." },
    { ex: { q: "Simplify 6a⁴ × 3a².", w: ["6 × 3 = 18", "a⁴ × a² = a⁶", "**18a⁶**"] } },
    { ex: { q: "Write {15d¹²/10d⁴} as a fraction in its simplest form.", w: ["{15/10} = {3/2}", "d¹²⁻⁴ = d⁸", "**{3d⁸/2}**"] } },
    { h: "More than one letter" },
    { p: "Deal with each letter on its own." },
    { ex: { q: "Simplify 4x⁵y⁹ × 6x⁷y³.", w: ["4 × 6 = 24", "x⁵⁺⁷ = x¹², y⁹⁺³ = y¹²", "**24x¹²y¹²**"] } },
    { tip: "Multiply the numbers in front, but add the powers: 3a² × 4a⁵ = 12a⁷, not 7a⁷ or 12a¹⁰." }
  ],
  sheet: {
    title: "Simplifying Expressions Using Index Laws",
    intro: "Simplify each expression fully.",
    toolkit: ["xᵐ × xⁿ = xᵐ⁺ⁿ   xᵐ ÷ xⁿ = xᵐ⁻ⁿ   x¹ = x   x⁰ = 1", "Multiply or divide the numbers, then use the index laws"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "t × t × t × t × t × t", a: "t⁶" },
        { q: "w¹", a: "w" },
        { q: "z⁰", a: "1" },
        { q: "a⁵ × a³", a: "a⁸" },
        { q: "b² × b × b⁷", a: "b¹⁰" },
        { q: "{c⁹/c⁴}", a: "c⁵" },
        { q: "d¹⁵ ÷ d⁵", a: "d¹⁰" },
        { q: "{e⁶ × e⁷/e²}", a: "e¹¹" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Expression", "Simplified"], rows: [
        { cells: ["3x² × 5x⁴", null], ans: [null, "15x⁶"] },
        { cells: ["2y⁷ × 4y", null], ans: [null, "8y⁸"] },
        { cells: ["{12m⁹/4m³}", null], ans: [null, "3m⁶"] },
        { cells: ["{20p⁸/8p²}", null], ans: [null, "{5p⁶/2}"] },
        { cells: ["5a³b² × 2a⁴b⁶", null], ans: [null, "10a⁷b⁸"] },
        { cells: ["{18n¹⁰/6n¹⁰}", null], ans: [null, "3"] }
      ] } },
      { name: "Section C – Area and volume", qs: [
        { q: "Find an expression for the area of this rectangle.", svg: rectDim({ w: 190, h: 90, top: "4x³", side: "3x²" }, "A rectangle 4 x cubed by 3 x squared."), a: "12x⁵", w: ["4x³ × 3x²"] },
        { q: "A rectangle has an area of 24y⁹. Its length is 6y⁴. Find its width.", a: "4y⁵", w: ["24y⁹ ÷ 6y⁴"] },
        { q: "A square has sides of length 5a². Find its area.", a: "25a⁴", w: ["5a² × 5a²"] },
        { q: "A cuboid measures 2x by 3x² by x⁴. Find its volume.", a: "6x⁷", w: ["2 × 3 = 6", "x¹⁺²⁺⁴ = x⁷"] }
      ] },
      { name: "Section D – Working backwards", note: "Find the missing value or expression.", cols: true, qs: [
        { q: "x⁴ × xⁿ = x¹¹. Find n.", a: "n = 7" },
        { q: "{yⁿ/y³} = y⁹. Find n.", a: "n = 12" },
        { q: "5a³ × ? = 20a⁸", a: "4a⁵", w: ["20 ÷ 5 = 4, 8 − 3 = 5"] },
        { q: "? ÷ 3b² = 6b⁵", a: "18b⁷", w: ["3 × 6 = 18, 2 + 5 = 7"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Simplify 3a² × 4a⁵.", lines: ["3a² × 4a⁵ = 7a⁷"], a: "12a⁷", w: ["The numbers in front must be multiplied, not added: 3 × 4 = 12"] },
        { q: "Simplify {10x⁸/2x²}.", lines: ["{10x⁸/2x²} = 5x⁴"], a: "5x⁶", w: ["The indices were divided. Subtract them: 8 − 2 = 6"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that rectangles A and B have the same area.", svg: twoRects({ w: 200, h: 70, top: "6x⁵", side: "2x³", name: "A" }, { w: 120, h: 100, top: "4x²", side: "3x⁶", name: "B" }, "Rectangle A: 6 x to the 5 by 2 x cubed. Rectangle B: 4 x squared by 3 x to the 6."), a: "Both are 12x⁸", w: ["A: 6x⁵ × 2x³ = 12x⁸", "B: 4x² × 3x⁶ = 12x⁸"] },
      { q: "Simplify {8a⁶b⁵ × 3a²b/6a³b⁴}.", a: "4a⁵b²", w: ["Top: 24a⁸b⁶", "24 ÷ 6 = 4, a⁸⁻³ = a⁵, b⁶⁻⁴ = b²"] },
      { q: "A cube has edges of length 2x³. Find its volume.", a: "8x⁹", w: ["2x³ × 2x³ × 2x³", "2 × 2 × 2 = 8, x³⁺³⁺³ = x⁹"] },
      { q: "3xⁿ × kx² = 15x⁹. Find n and k.", a: "n = 7, k = 5", w: ["3 × k = 15", "n + 2 = 9"] }
    ] }
  }
};

NOTES.M568 = {
  notes: [
    { h: "Cancelling common factors" },
    { p: "An algebraic fraction simplifies in the same way as a number fraction: divide the top and bottom by a **common factor**. The factor can be a number, a letter, or both." },
    { ex: { q: "Simplify {6w/9} and {15h/20b}.", w: ["Divide top and bottom by 3: **{2w/3}**", "Divide top and bottom by 5: **{3h/4b}**"] } },
    { ex: { q: "Simplify {5k/11kp}.", w: ["k is on the top and bottom, so cancel it", "**{5/11p}**"] } },
    { ex: { q: "Fully simplify {10ab/15a}.", w: ["Divide top and bottom by 5a", "**{2b/3}**"] } },
    { h: "Using the index laws" },
    { key: ["{xᵐ/xⁿ} = xᵐ⁻ⁿ"] },
    { ex: { q: "Fully simplify {m¹²/m⁵n⁴}.", w: ["m¹² ÷ m⁵ = m⁷, and n⁴ stays on the bottom", "**{m⁷/n⁴}**"] } },
    { ex: { q: "Fully simplify {6p⁴qr³/18pq³r}.", w: ["6 ÷ 18 = {1/3}", "p⁴ ÷ p = p³, r³ ÷ r = r²", "q ÷ q³ leaves q² on the bottom", "**{p³r²/3q²}**"] } },
    { h: "Brackets" },
    { p: "A bracket is one factor. Cancel what is **outside** the bracket. Never cancel part of a bracket." },
    { ex: { q: "Fully simplify {8(x + 3)/4y}.", w: ["Divide top and bottom by 4", "**{2(x + 3)/y}**"] } },
    { ex: { q: "Fully simplify {6k(3m − 1)/18k}.", w: ["Divide top and bottom by 6k", "**{3m − 1/3}**"] } },
    { tip: "You can only cancel factors that multiply the whole top and the whole bottom. In {x + 6/6} you cannot cancel the 6s." }
  ],
  sheet: {
    title: "Simplifying Algebraic Fractions",
    intro: "Cancel common factors to write each fraction in its simplest form.",
    toolkit: ["Divide the top and bottom by the same factor: a number, a letter, or both", "{xᵐ/xⁿ} = xᵐ⁻ⁿ   Cancel factors outside a bracket, never inside"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "{4x/10}", a: "{2x/5}" },
        { q: "{9y/12}", a: "{3y/4}" },
        { q: "{6a/8b}", a: "{3a/4b}" },
        { q: "{3m/7mn}", a: "{3/7n}" },
        { q: "{12p/16pq}", a: "{3/4q}" },
        { q: "{20cd/15c}", a: "{4d/3}" },
        { q: "{k⁹/k⁴}", a: "k⁵" },
        { q: "{h⁷/h²j}", a: "{h⁵/j}" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Fraction", "Highest common factor", "Simplest form"], rows: [
        { cells: ["{8x/12}", null, null], ans: [null, "4", "{2x/3}"] },
        { cells: ["{5ab/10b}", null, null], ans: [null, "5b", "{a/2}"] },
        { cells: ["{14m²/21m}", null, null], ans: [null, "7m", "{2m/3}"] },
        { cells: ["{9pq/27p²q}", null, null], ans: [null, "9pq", "{1/3p}"] },
        { cells: ["{6(x + 1)/9}", null, null], ans: [null, "3", "{2(x + 1)/3}"] }
      ] } },
      { name: "Section C – Harder fractions", cols: true, qs: [
        { q: "{x⁶y³/x²y}", a: "x⁴y²" },
        { q: "{12a⁵b²/8a²b⁶}", a: "{3a³/2b⁴}" },
        { q: "{4(n − 2)/10n}", a: "{2(n − 2)/5n}" },
        { q: "{15y(x + 4)/5y}", a: "3(x + 4)" }
      ] },
      { name: "Section D – Working backwards", note: "Find the missing expression.", cols: true, qs: [
        { q: "{?/6x} = {2/3}", a: "4x", w: ["{4x/6x} = {2/3}"] },
        { q: "{18a³/?} = 6a", a: "3a²", w: ["18 ÷ 6 = 3, a³ ÷ a = a²"] },
        { q: "{10xy/?} = {2/y}", a: "5xy²", w: ["{10xy/5xy²} = {2/y}"] },
        { q: "A rectangle has area 12x² and length 4x. Write its width as a fraction, then simplify it.", a: "3x", w: ["{12x²/4x} = 3x"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Fully simplify {8a/12ab}.", lines: ["{8a/12ab} = {2a/3b}"], a: "{2/3b}", w: ["The a on the top and bottom was not cancelled"] },
        { q: "Fully simplify {a⁸/a²}.", lines: ["{a⁸/a²} = a⁴"], a: "a⁶", w: ["The indices were divided. Subtract them: 8 − 2 = 6"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that {6x³ × 4x/8x²} simplifies to 3x².", a: "3x²", w: ["Top: 24x⁴", "24 ÷ 8 = 3, x⁴⁻² = x²"] },
      { q: "This rectangle has an area of 15a³b. Its width is 5ab. Find its length.", svg: rectDim({ w: 200, h: 90, top: "length = ?", side: "5ab" }, "A rectangle with width 5ab and an unknown length."), a: "3a²", w: ["{15a³b/5ab}", "15 ÷ 5 = 3, a³ ÷ a = a², b ÷ b = 1"] },
      { q: "Simplify {12(y + 3)/4(y + 3)}.", a: "3", w: ["(y + 3) is a common factor, and 12 ÷ 4 = 3"] },
      { q: "Fully simplify {20m⁴n(2p + 1)/15m²n³}.", a: "{4m²(2p + 1)/3n²}", w: ["20 ÷ 15 = {4/3}", "m⁴ ÷ m² = m², n ÷ n³ leaves n² on the bottom"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8I = { raise, ladder, twoRects };

// ---------- Your turn and Fill in the gaps ----------
NOTES.M608.t = [
  ["Write in index form:", [["a) 4 × 4 × 4 × 4", "4⁴"], ["b) 9 × 9 × 9 × 9 × 9", "9⁵"]], "Count how many times the number is multiplied.", ["**4⁴**", "**9⁵**"]],
  ["Write down the value of:", [["a) 23¹", 23], ["b) 8⁰", 1]], "a¹ = a and a⁰ = 1.", ["23¹ = **23**", "8⁰ = **1**"]],
  ["Write 15⁶ × 15 as a single power.", "15⁷", "15 = 15¹.", ["15⁶⁺¹", "15⁷"]],
  ["Write as single powers:", [["a) 3⁹ × 3⁵", "3¹⁴"], ["b) 4² × 4⁶ × 4³", "4¹¹"]], "Add the indices.", ["3⁹⁺⁵ = **3¹⁴**", "4²⁺⁶⁺³ = **4¹¹**"]],
  ["Write {7 × 7 × 7 × 7 × 7/7 × 7 × 7} as a power of 7.", "7²", "Cancel three 7s from the top and bottom.", ["7 × 7", "7²"]],
  ["Write as single powers:", [["a) 8¹⁵ ÷ 8⁷", "8⁸"], ["b) {5¹²/5³}", "5⁹"]], "Subtract the indices.", ["8¹⁵⁻⁷ = **8⁸**", "5¹²⁻³ = **5⁹**"]],
  ["Write {2⁹ × 2/2³} as a single power of 2.", "2⁷", "Top first: 2⁹ × 2¹ = 2¹⁰.", ["2¹⁰ ÷ 2³", "2⁷"]]
];
NOTES.M608.g = [["When multiplying powers of the same number, [?add] the indices.", "When dividing, [?subtract] the indices.", "Any number to the power 0 is [?1]."], ["add", "subtract", "multiply", "1", "0"]];
NOTES.M150.t = [
  ["Write as powers:", [["a) {1/7}", "7⁻¹"], ["b) {1/4⁹}", "4⁻⁹"]], "a⁻ⁿ = {1/aⁿ}.", ["**7⁻¹**", "**4⁻⁹**"]],
  ["Write 2⁻⁵ as a fraction without any indices.", "1/32", "2⁻⁵ = {1/2⁵}.", ["{1/2⁵} = {1/32}"]],
  ["Write 6¹⁰ × 6⁻⁴ as a single power.", "6⁶", "10 + (−4).", ["6⁶"]],
  ["Write 5⁻⁷ × 5² as a single power.", "5⁻⁵", "−7 + 2.", ["5⁻⁵"]],
  ["Write {3²/3⁸} as a single power.", "3⁻⁶", "2 − 8.", ["3⁻⁶"]]
];
NOTES.M150.g = [["2⁻¹ = [?1/2]", "10⁻² = {1/[?100]}", "A negative power does [?not] make a negative number."], ["not", "1/2", "100"]];
NOTES.M120.t = [
  ["Write t × t × t × t in index form.", "t⁴", "Count the t's.", ["t⁴"]],
  ["Simplify:", [["a) y¹", "y"], ["b) y⁰", 1]], "x¹ = x and x⁰ = 1.", ["**y**", "**1**"]],
  ["Simplify:", [["a) h⁵ × h⁸", { alg: "h¹³" }], ["b) w² × w × w⁷", { alg: "w¹⁰" }]], "Add the powers. w = w¹.", ["h⁵⁺⁸ = **h¹³**", "w²⁺¹⁺⁷ = **w¹⁰**"]],
  ["Simplify:", [["a) {d¹²/d³}", { alg: "d⁹" }], ["b) e¹¹ ÷ e⁶", { alg: "e⁵" }]], "Subtract the powers.", ["d¹²⁻³ = **d⁹**", "e¹¹⁻⁶ = **e⁵**"]],
  ["Simplify {m⁹ × m⁶/m⁴}.", { alg: "m¹¹" }, "Top first: m¹⁵.", ["m¹⁵⁻⁴", "m¹¹"]],
  ["Simplify 5b³ × 4b⁶.", { alg: "20b⁹" }, "Multiply the numbers, add the powers.", ["5 × 4 = 20", "b³⁺⁶ = b⁹", "20b⁹"]],
  ["Write {12f¹⁰/8f³} as a fraction in its simplest form.", { alg: "3f⁷/2", show: "{3f⁷/2}" }, "{12/8} = {3/2}. Subtract the powers.", ["{12/8} = {3/2}", "f¹⁰⁻³ = f⁷", "{3f⁷/2}"]],
  ["Simplify 3x⁴y² × 5x³y⁶.", { alg: "15x⁷y⁸" }, "Multiply the numbers, add the powers of x, add the powers of y.", ["3 × 5 = 15", "x⁴⁺³ = x⁷, y²⁺⁶ = y⁸", "15x⁷y⁸"]]
];
NOTES.M120.g = [["x³ × x⁴ = x[?⁷|^7|7]", "2a × 3a = [?6a²|6a^2]"], null, "Multiply the numbers in front, add the powers."];
NOTES.M568.t = [
  ["Simplify:", [["a) {4y/10}", { alg: "2y/5", show: "{2y/5}" }], ["b) {12g/18c}", { alg: "2g/3c", show: "{2g/3c}" }]], "Divide the top and bottom by 2, then by 6.", ["**{2y/5}**", "**{2g/3c}**"]],
  ["Simplify {7t/9tr}.", { alg: "7/(9r)", show: "{7/9r}" }, "t is on the top and the bottom.", ["{7/9r}"]],
  ["Fully simplify {12xy/16x}.", { alg: "3y/4", show: "{3y/4}" }, "Divide top and bottom by 4x.", ["{3y/4}"]],
  ["Fully simplify {a⁹/a⁴b³}.", { alg: "a⁵/b³", show: "{a⁵/b³}" }, "a⁹ ÷ a⁴ = a⁵. b³ stays on the bottom.", ["{a⁵/b³}"]],
  ["Fully simplify {4m⁵n²p/12mn⁴p}.", { alg: "m⁴/(3n²)", show: "{m⁴/3n²}" }, "4 ÷ 12 = {1/3}. m⁵ ÷ m = m⁴. n² ÷ n⁴ leaves n² on the bottom. p cancels.", ["{m⁴/3n²}"]],
  ["Fully simplify {10(x − 2)/5y}.", { alg: "2(x − 2)/y", show: "{2(x − 2)/y}" }, "Divide the top and bottom by 5.", ["{2(x − 2)/y}"]],
  ["Fully simplify {8a(2b + 1)/24a}.", { alg: "(2b + 1)/3", show: "{2b + 1/3}" }, "Divide the top and bottom by 8a.", ["{2b + 1/3}"]]
];
NOTES.M568.g = [["You can only cancel a [?factor] of the whole top and the whole bottom.", "{6x/3} = [?2x]"], ["factor", "term", "2x"]];
})();
