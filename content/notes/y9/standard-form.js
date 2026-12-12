// Year 9 Autumn: Calculations with standard form. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, rectDim, segBar, PEN } = window.D;
const big = x => x.replace('class="dg"', 'class="dg big"');
const SH = "rgba(29,78,216,0.28)";

// Oblique cuboid with edge labels. w, h, d in px.
function cuboid(w, h, d, labs, label) {
  const x0 = 70, y0 = 20 + d * 0.6, dx = d * 0.8, dy = d * 0.6;
  let s = poly([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], { fill: "rgba(29,78,216,0.10)" });
  s += poly([[x0, y0], [x0 + dx, y0 - dy], [x0 + w + dx, y0 - dy], [x0 + w, y0]]);
  s += poly([[x0 + w, y0], [x0 + w + dx, y0 - dy], [x0 + w + dx, y0 + h - dy], [x0 + w, y0 + h]]);
  if (labs[0]) s += t(x0 + w / 2, y0 + h + 18, labs[0], { size: 16 });
  if (labs[1]) s += t(x0 - 8, y0 + h / 2, labs[1], { size: 16, a: "end" });
  if (labs[2]) s += t(x0 + w + dx / 2 + 10, y0 + h - dy / 2 + 6, labs[2], { size: 16, a: "start" });
  if (labs[3]) s += t(x0 + w / 2, y0 + h / 2, labs[3], { size: 15, b: true });
  const W = x0 + w + dx + 120, H = y0 + h + 32;
  return big(svg(W, H, s, label, W));
}
// Circle with a labelled radius.
function circleR(lab, label) {
  const c = 120, r = 100;
  const s = `<circle cx="${c}" cy="${c}" r="${r}" fill="rgba(29,78,216,0.10)" stroke="#17223b" stroke-width="2"/>` + ln(c, c, c + r, c) + `<circle cx="${c}" cy="${c}" r="3" fill="#17223b"/>` + t(c + r / 2, c - 14, lab, { size: 16 });
  return big(svg(2 * c, 2 * c, s, label, 2 * c));
}

const reminder = [
  { h: "Standard form reminder" },
  { p: "Standard form writes very big or very small numbers as **A × 10ⁿ**, where 1 ≤ A < 10 and n is a whole number." },
  { table: { head: ["Ordinary number", "Standard form"], rows: [["350 000", "3.5 × 10⁵"], ["7 000 000", "7 × 10⁶"], ["0.004", "4 × 10⁻³"], ["0.000 062", "6.2 × 10⁻⁵"]] } }
];

NOTES.U264 = {
  notes: [
    ...reminder,
    { h: "Multiplying" },
    { p: "Multiply the number parts. Then use the index law: **add the powers**. Multiplying by a plain number only changes the number part." },
    { key: ["(a × 10ᵐ) × (b × 10ⁿ) = (a × b) × 10ᵐ⁺ⁿ"] },
    { ex: { q: "Work out 4 × (2 × 10⁶) and (6 × 10³) × 10⁵.", w: ["4 × 2 = 8, so **8 × 10⁶**", "10³ × 10⁵ = 10⁸, so **6 × 10⁸**"] } },
    { ex: { q: "Work out (2 × 10⁴) × (3 × 10⁶).", w: ["2 × 3 = 6", "10⁴ × 10⁶ = 10¹⁰", "= **6 × 10¹⁰**"] } },
    { ex: { q: "Work out (5 × 10⁶) × (8 × 10³).", w: ["5 × 8 = 40 and 10⁶ × 10³ = 10⁹", "40 × 10⁹ is not standard form: 40 = 4 × 10¹", "= 4 × 10¹ × 10⁹ = **4 × 10¹⁰**"] } },
    { h: "Dividing" },
    { p: "Divide the number parts. Then **subtract the powers**." },
    { key: ["(a × 10ᵐ) ÷ (b × 10ⁿ) = (a ÷ b) × 10ᵐ⁻ⁿ"] },
    { ex: { q: "Work out (9 × 10⁶) ÷ 3 and (7 × 10⁸) ÷ 10⁵.", w: ["9 ÷ 3 = 3, so **3 × 10⁶**", "10⁸ ÷ 10⁵ = 10³, so **7 × 10³**"] } },
    { ex: { q: "Work out (8 × 10⁹) ÷ (2 × 10⁴).", w: ["8 ÷ 2 = 4", "10⁹ ÷ 10⁴ = 10⁵", "= **4 × 10⁵**"] } },
    { ex: { q: "Work out (8.4 × 10⁵) ÷ (4 × 10⁻³).", w: ["8.4 ÷ 4 = 2.1", "5 − (−3) = 8, so 10⁸", "= **2.1 × 10⁸**"] } },
    { ex: { q: "Work out (1.2 × 10⁹) ÷ (4 × 10⁴).", w: ["1.2 ÷ 4 = 0.3 and 10⁹ ÷ 10⁴ = 10⁵", "0.3 is not between 1 and 10: 0.3 = 3 × 10⁻¹", "= 3 × 10⁻¹ × 10⁵ = **3 × 10⁴**"] } },
    { tip: "Check the number part is between 1 and 10 at the end. If it is 40, write 4 × 10¹ and add 1 to the power. If it is 0.3, write 3 × 10⁻¹ and subtract 1 from the power." }
  ],
  sheet: {
    title: "Multiplying and Dividing in Standard Form",
    intro: "No calculator. Give every answer in standard form.",
    toolkit: ["Multiply: multiply the numbers, ADD the powers", "Divide: divide the numbers, SUBTRACT the powers", "Final answer: A × 10ⁿ with 1 ≤ A < 10"],
    sections: [
      { name: "Section A – Multiplying", note: "Work out:", cols: true, qs: [
        { q: "3 × (3 × 10⁵)", a: "9 × 10⁵" },
        { q: "2 × (4.5 × 10⁸)", a: "9 × 10⁸" },
        { q: "(6 × 10³) × 10⁴", a: "6 × 10⁷" },
        { q: "(2 × 10⁴) × (4 × 10³)", a: "8 × 10⁷" },
        { q: "(3 × 10⁶) × (1.5 × 10²)", a: "4.5 × 10⁸" },
        { q: "(5 × 10⁵) × (6 × 10⁸)", a: "3 × 10¹⁴", w: ["30 × 10¹³"] },
        { q: "(8 × 10⁷) × (7 × 10³)", a: "5.6 × 10¹¹", w: ["56 × 10¹⁰"] },
        { q: "(2.5 × 10⁴) × (6 × 10⁻⁹)", a: "1.5 × 10⁻⁴", w: ["15 × 10⁻⁵"] }
      ] },
      { name: "Section B – Dividing", note: "Work out:", cols: true, qs: [
        { q: "(9 × 10⁸) ÷ 3", a: "3 × 10⁸" },
        { q: "(8 × 10⁶) ÷ 10²", a: "8 × 10⁴" },
        { q: "(6 × 10⁹) ÷ (2 × 10⁴)", a: "3 × 10⁵" },
        { q: "(8.8 × 10⁷) ÷ (4 × 10³)", a: "2.2 × 10⁴" },
        { q: "(6 × 10⁴) ÷ (3 × 10⁻²)", a: "2 × 10⁶", w: ["4 − (−2) = 6"] },
        { q: "(9 × 10⁻³) ÷ (3 × 10⁵)", a: "3 × 10⁻⁸", w: ["−3 − 5 = −8"] },
        { q: "(3 × 10⁵) ÷ (6 × 10⁹)", a: "5 × 10⁻⁵", w: ["0.5 × 10⁻⁴"] },
        { q: "(1.4 × 10⁸) ÷ (7 × 10²)", a: "2 × 10⁵", w: ["0.2 × 10⁶"] }
      ] },
      { name: "Section C – Complete the table", note: "Some answers need converting at the end.", table: {
        head: ["Calculation", "Number part", "Power of 10", "Standard form"],
        rows: [
          { cells: ["(4 × 10⁵) × (3 × 10⁶)", null, null, null], ans: [null, "12", "10¹¹", "1.2 × 10¹²"] },
          { cells: ["(9 × 10³) × (5 × 10⁴)", null, null, null], ans: [null, "45", "10⁷", "4.5 × 10⁸"] },
          { cells: ["(2 × 10⁷) ÷ (8 × 10²)", null, null, null], ans: [null, "0.25", "10⁵", "2.5 × 10⁴"] },
          { cells: ["(4.5 × 10⁻²) ÷ (9 × 10⁴)", null, null, null], ans: [null, "0.5", "10⁻⁶", "5 × 10⁻⁷"] },
          { cells: ["(7 × 10⁻³) × (6 × 10⁻⁴)", null, null, null], ans: [null, "42", "10⁻⁷", "4.2 × 10⁻⁶"] }
        ] } },
      { name: "Section D – Problems", qs: [
        { q: "A grain of sand has a mass of 4 × 10⁻⁴ g. What is the mass of 3 × 10⁶ grains?", a: "1.2 × 10³ g", w: ["4 × 3 = 12, 10⁻⁴ × 10⁶ = 10²", "12 × 10² = 1.2 × 10³"] },
        { q: "Find the area of this rectangular field.", svg: rectDim({ w: 260, h: 110, top: "3 × 10⁵ m", side: "6 × 10⁴ m" }, "A rectangle 3 × 10⁵ m by 6 × 10⁴ m."), a: "1.8 × 10¹⁰ m²", w: ["3 × 6 = 18, 10⁵ × 10⁴ = 10⁹", "18 × 10⁹"] },
        { q: "A country has a population of 6 × 10⁷. Its area is 2 × 10⁵ km². How many people are there per km²?", a: "3 × 10²", w: ["6 ÷ 2 = 3, 10⁷ ÷ 10⁵ = 10²"] },
        { q: "A computer does 4 × 10⁹ calculations each second. How many seconds does it take to do 2 × 10¹³ calculations?", a: "5 × 10³ seconds", w: ["(2 × 10¹³) ÷ (4 × 10⁹) = 0.5 × 10⁴"] }
      ] },
      { name: "Section E – Working backwards", qs: [
        { q: "(2 × 10⁵) × ☐ = 8 × 10¹¹. What number goes in the box?", a: "4 × 10⁶", w: ["8 ÷ 2 = 4 and 11 − 5 = 6"] },
        { q: "☐ ÷ (5 × 10³) = 3 × 10⁴. What number goes in the box?", a: "1.5 × 10⁸", w: ["(3 × 10⁴) × (5 × 10³) = 15 × 10⁷"] }
      ] },
      { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out (3 × 10⁴) × (2 × 10⁵).", lines: ["3 × 2 = 6", "10⁴ × 10⁵ = 10²⁰", "6 × 10²⁰"], a: "6 × 10⁹", w: ["Powers are added when multiplying, not multiplied: 4 + 5 = 9"] },
        { q: "Work out (6 × 10⁴) ÷ (2 × 10⁻³).", lines: ["6 ÷ 2 = 3", "4 − 3 = 1", "3 × 10¹"], a: "3 × 10⁷", w: ["The power is −3, so 4 − (−3) = 7"] }
      ] }
    ],
    ext: { qs: [
      { q: "The rectangle has an area of 2.4 × 10⁹ m². Its width is 6 × 10³ m. Find its length in standard form.", svg: rectDim({ w: 260, h: 110, top: "?", side: "6 × 10³ m", inner: [{ x: 0, y: 0, w: 260, h: 110, lab: "Area = 2.4 × 10⁹ m²", fill: "rgba(29,78,216,0.10)" }] }, "A rectangle with area 2.4 × 10⁹ m², width 6 × 10³ m and unknown length."), a: "4 × 10⁵ m", w: ["(2.4 × 10⁹) ÷ (6 × 10³)", "2.4 ÷ 6 = 0.4 and 9 − 3 = 6", "0.4 × 10⁶ = 4 × 10⁵"] },
      { q: "Find the volume of this cuboid. Give your answer in standard form.", svg: cuboid(200, 90, 70, ["5 × 10² cm", "2 × 10³ cm", "3 × 10⁴ cm"], "A cuboid with edges 5 × 10² cm, 2 × 10³ cm and 3 × 10⁴ cm."), a: "3 × 10¹⁰ cm³", w: ["5 × 2 × 3 = 30", "10² × 10³ × 10⁴ = 10⁹", "30 × 10⁹ = 3 × 10¹⁰"] },
      { q: "(a × 10⁴) × (3 × 10ᵇ) = 1.5 × 10⁹, where 1 ≤ a < 10. Find a and b.", a: "a = 5, b = 4", w: ["a × 3 must be 15, so a = 5", "15 × 10⁴⁺ᵇ = 1.5 × 10⁵⁺ᵇ", "5 + b = 9"] }
    ] }
  }
};

NOTES.U290 = {
  notes: [
    ...reminder,
    { h: "When the powers are the same" },
    { p: "If both numbers have the **same power of 10**, add or subtract the number parts and keep the power." },
    { ex: { q: "Work out (6 × 10⁵) + (2 × 10⁵) and (7 × 10⁴) − (5 × 10⁴).", w: ["6 + 2 = 8, so **8 × 10⁵**", "7 − 5 = 2, so **2 × 10⁴**"] } },
    { ex: { q: "Work out (8 × 10⁶) + (6 × 10⁶).", w: ["8 + 6 = 14, so 14 × 10⁶", "14 = 1.4 × 10¹", "= **1.4 × 10⁷**"] } },
    { ex: { q: "Work out (3.1 × 10⁴) − (2.6 × 10⁴).", w: ["3.1 − 2.6 = 0.5, so 0.5 × 10⁴", "0.5 = 5 × 10⁻¹", "= **5 × 10³**"] } },
    { h: "When the powers are different" },
    { p: "You **cannot** just add the number parts. Change both numbers into ordinary numbers, add or subtract, then change back." },
    { steps: ["Write both numbers as ordinary numbers (line up the place values).", "Add or subtract.", "Write the answer in standard form."] },
    { ex: { q: "Work out (5.2 × 10⁴) + (3 × 10³).", w: ["52 000 + 3000 = 55 000", "= **5.5 × 10⁴**"] } },
    { ex: { q: "Work out (4.6 × 10⁵) − (7.2 × 10⁴).", w: ["460 000 − 72 000 = 388 000", "= **3.88 × 10⁵**"] } },
    { h: "Negative powers" },
    { ex: { q: "Work out (6.2 × 10⁻³) + (4.5 × 10⁻⁴).", w: ["0.0062 + 0.00045 = 0.00665", "= **6.65 × 10⁻³**"] } },
    { ex: { q: "Work out (7.43 × 10⁻²) − (3 × 10⁻⁴).", w: ["0.0743 − 0.0003 = 0.074", "= **7.4 × 10⁻²**"] } },
    { tip: "(3 × 10⁴) + (2 × 10³) is NOT 5 × 10⁷. Add the actual values: 30 000 + 2000 = 32 000 = 3.2 × 10⁴." }
  ],
  sheet: {
    title: "Adding and Subtracting in Standard Form",
    intro: "No calculator. Give every answer in standard form.",
    toolkit: ["Same power: add or subtract the number parts, keep the power", "Different powers: ordinary numbers → add or subtract → change back", "Check the number part is between 1 and 10"],
    sections: [
      { name: "Section A – Same powers", note: "Work out:", cols: true, qs: [
        { q: "(3 × 10⁶) + (5 × 10⁶)", a: "8 × 10⁶" },
        { q: "(9 × 10³) − (4 × 10³)", a: "5 × 10³" },
        { q: "(4.2 × 10⁵) + (3.1 × 10⁵)", a: "7.3 × 10⁵" },
        { q: "(8 × 10⁴) + (6 × 10⁴)", a: "1.4 × 10⁵", w: ["14 × 10⁴"] },
        { q: "(6.5 × 10⁷) + (5.5 × 10⁷)", a: "1.2 × 10⁸", w: ["12 × 10⁷"] },
        { q: "(3.4 × 10⁶) − (2.8 × 10⁶)", a: "6 × 10⁵", w: ["0.6 × 10⁶"] },
        { q: "(5.1 × 10⁹) − (4.9 × 10⁹)", a: "2 × 10⁸", w: ["0.2 × 10⁹"] },
        { q: "(9.2 × 10⁻³) + (1.3 × 10⁻³)", a: "1.05 × 10⁻²", w: ["10.5 × 10⁻³"] }
      ] },
      { name: "Section B – Different powers", note: "Fill in the table.", table: {
        head: ["Calculation", "As ordinary numbers", "Standard form"],
        rows: [
          { cells: ["(3.2 × 10⁶) + (4.5 × 10⁵)", null, null], ans: [null, "3 200 000 + 450 000 = 3 650 000", "3.65 × 10⁶"] },
          { cells: ["(6 × 10⁴) + (8.5 × 10³)", null, null], ans: [null, "60 000 + 8500 = 68 500", "6.85 × 10⁴"] },
          { cells: ["(5.1 × 10⁴) − (3.6 × 10³)", null, null], ans: [null, "51 000 − 3600 = 47 400", "4.74 × 10⁴"] },
          { cells: ["(2.3 × 10⁵) − (4 × 10⁴)", null, null], ans: [null, "230 000 − 40 000 = 190 000", "1.9 × 10⁵"] },
          { cells: ["(7 × 10⁻³) + (2.4 × 10⁻⁴)", null, null], ans: [null, "0.007 + 0.00024 = 0.00724", "7.24 × 10⁻³"] },
          { cells: ["(6.38 × 10⁻²) − (8 × 10⁻⁴)", null, null], ans: [null, "0.0638 − 0.0008 = 0.063", "6.3 × 10⁻²"] }
        ] } },
      { name: "Section C – Problems", qs: [
        { q: "Planet A is 5.8 × 10⁷ km from the Sun. Planet B is 1.08 × 10⁸ km from the Sun. How much further from the Sun is planet B?", a: "5 × 10⁷ km", w: ["108 000 000 − 58 000 000 = 50 000 000"] },
        { q: "A city has 2.4 × 10⁶ adults and 6.5 × 10⁵ children. Find the total population.", a: "3.05 × 10⁶", w: ["2 400 000 + 650 000 = 3 050 000"] },
        { q: "A hair is 7 × 10⁻⁵ m thick. A thread is 2.5 × 10⁻⁴ m thick. How much thicker is the thread?", a: "1.8 × 10⁻⁴ m", w: ["0.00025 − 0.00007 = 0.00018"] },
        { q: "A tank holds 4.5 × 10⁴ litres of water. 7.2 × 10³ litres are used. How much water is left?", a: "3.78 × 10⁴ litres", w: ["45 000 − 7200 = 37 800"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "x + (4.7 × 10⁵) = 1.2 × 10⁶. Find x in standard form.", a: "7.3 × 10⁵", w: ["1 200 000 − 470 000 = 730 000"] },
        { q: "(6.4 × 10⁻³) − y = 5.9 × 10⁻³. Find y in standard form.", a: "5 × 10⁻⁴", w: ["6.4 − 5.9 = 0.5, so 0.5 × 10⁻³"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out (3 × 10⁴) + (2 × 10³).", lines: ["3 + 2 = 5 and 4 + 3 = 7", "5 × 10⁷"], a: "3.2 × 10⁴", w: ["You cannot add the powers when adding. 30 000 + 2000 = 32 000"] },
        { q: "Work out (6.2 × 10⁸) − (5.8 × 10⁸).", lines: ["6.2 − 5.8 = 0.4", "0.4 × 10⁸"], a: "4 × 10⁷", w: ["0.4 is not between 1 and 10. 0.4 × 10⁸ = 4 × 10⁷"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find the perimeter of this rectangle. How much longer is the long side than the short side?", svg: rectDim({ w: 280, h: 90, top: "3.6 × 10⁴ m", side: "8 × 10³ m" }, "A rectangle 3.6 × 10⁴ m by 8 × 10³ m."), a: "Perimeter 8.8 × 10⁴ m. Longer by 2.8 × 10⁴ m", w: ["36 000 + 8000 + 36 000 + 8000 = 88 000", "36 000 − 8000 = 28 000"] },
      { q: "A road is 1.2 × 10⁴ m long. It is made of three sections, as the diagram shows. Find the length of the third section in standard form.", svg: segBar([{ v: 4750, lab: "4.75 × 10³ m", fill: SH }, { v: 3800, lab: "3.8 × 10³ m", fill: SH }, { v: 3450, lab: "?" }], { w: 500, total: "1.2 × 10⁴ m" }, "A road 1.2 × 10⁴ m long in three sections: 4.75 × 10³ m, 3.8 × 10³ m and an unknown section."), a: "3.45 × 10³ m", w: ["12 000 − 4750 − 3800 = 3450"] },
      { q: "Put in order, smallest first: (3.2 × 10⁴) + (8 × 10³), (4.1 × 10⁴) − (2 × 10³), 3.85 × 10⁴", a: "3.85 × 10⁴, then (4.1 × 10⁴) − (2 × 10³), then (3.2 × 10⁴) + (8 × 10³)", w: ["38 500, 39 000, 40 000"] }
    ] }
  }
};

NOTES.U161 = {
  notes: [
    ...reminder,
    { h: "Typing standard form into a calculator" },
    { p: "Use the **×10ˣ** button (some calculators say **EXP** or **EE**). To type 3.4 × 10⁵ press 3 . 4 ×10ˣ 5. For a negative power use the (−) key: 2.3 ×10ˣ (−) 4." },
    { h: "Multiplying and dividing" },
    { ex: { q: "Work out (6.2 × 10⁻⁷) × (4.5 × 10³).", w: ["Calculator: 0.00279", "= **2.79 × 10⁻³**"] } },
    { ex: { q: "Work out (7.4 × 10⁶) ÷ (3.1 × 10⁻²). Give your answer to 3 s.f.", w: ["Calculator: 238 709 677.4…", "= 2.387… × 10⁸", "= **2.39 × 10⁸** (3 s.f.)"] } },
    { h: "Adding and subtracting" },
    { ex: { q: "Work out (5.83 × 10⁸) + (7.4 × 10⁷).", w: ["583 000 000 + 74 000 000 = 657 000 000", "= **6.57 × 10⁸**"] } },
    { ex: { q: "Work out (3 × 10⁻²) − (4.6 × 10⁻³).", w: ["0.03 − 0.0046 = 0.0254", "= **2.54 × 10⁻²**"] } },
    { h: "Order of operations" },
    { ex: { q: "Work out [(4.2 × 10⁵) + (3.6 × 10⁴)] ÷ (1.5 × 10⁻³).", w: ["Top first: 420 000 + 36 000 = 456 000", "456 000 ÷ 0.0015 = 304 000 000", "= **3.04 × 10⁸**"] } },
    { h: "Problems in context" },
    { ex: { q: "A paperclip weighs 9 × 10⁻⁴ kg. A lorry can carry 3.25 × 10⁴ kg. How many paperclips could the lorry carry? Give your answer to 2 s.f.", w: ["Number = total mass ÷ mass of one", "(3.25 × 10⁴) ÷ (9 × 10⁻⁴) = 36 111 111.1…", "= **3.6 × 10⁷** (2 s.f.)"] } },
    { tip: "Put brackets round each number, or use the ×10ˣ key. Typing 8.1 × 10^9 ÷ 2.7 × 10^−3 without brackets gives the wrong answer." }
  ],
  sheet: {
    title: "Standard Form with a Calculator",
    intro: "Calculator allowed. Give answers in standard form, to 3 significant figures where needed.",
    toolkit: ["Use the ×10ˣ (EXP) key, or brackets round each number", "Final answer: A × 10ⁿ with 1 ≤ A < 10"],
    sections: [
      { name: "Section A – Multiplying and dividing", note: "Work out. Round to 3 s.f. where needed.", cols: true, qs: [
        { q: "(2.1 × 10⁴) × (3.5 × 10⁴)", a: "7.35 × 10⁸" },
        { q: "(5.6 × 10⁻⁶) × (7.3 × 10³)", a: "4.088 × 10⁻²" },
        { q: "(8.1 × 10⁹) ÷ (2.7 × 10⁻³)", a: "3 × 10¹²" },
        { q: "(6.3 × 10⁵) ÷ (1.7 × 10⁻²)", a: "3.71 × 10⁷", w: ["37 058 823.5…"] },
        { q: "(9.2 × 10⁻⁴) ÷ (3.6 × 10³)", a: "2.56 × 10⁻⁷", w: ["2.5555… × 10⁻⁷"] },
        { q: "(4.4 × 10⁸) ÷ (7.9 × 10²)", a: "5.57 × 10⁵", w: ["556 962.0…"] }
      ] },
      { name: "Section B – Adding and subtracting", note: "Fill in the table.", table: {
        head: ["Calculation", "Ordinary number", "Standard form"],
        rows: [
          { cells: ["(4.77 × 10⁹) + (6.2 × 10⁸)", null, null], ans: [null, "5 390 000 000", "5.39 × 10⁹"] },
          { cells: ["(2.85 × 10⁶) + (9.6 × 10⁵)", null, null], ans: [null, "3 810 000", "3.81 × 10⁶"] },
          { cells: ["(1.2 × 10⁵) − (9.5 × 10⁴)", null, null], ans: [null, "25 000", "2.5 × 10⁴"] },
          { cells: ["(8 × 10⁻³) − (3.75 × 10⁻⁴)", null, null], ans: [null, "0.007625", "7.625 × 10⁻³"] },
          { cells: ["(5 × 10⁻¹) − (6.4 × 10⁻²)", null, null], ans: [null, "0.436", "4.36 × 10⁻¹"] }
        ] } },
      { name: "Section C – Order of operations", note: "Give your answers to 3 s.f.", qs: [
        { q: "[(7.2 × 10⁴) − (5.3 × 10³)] ÷ (2.9 × 10⁻³)", a: "2.30 × 10⁷", w: ["66 700 ÷ 0.0029 = 23 000 000"] },
        { q: "[(4.8 × 10³) + (6.1 × 10⁵)] ÷ (3.7 × 10⁻²)", a: "1.66 × 10⁷", w: ["614 800 ÷ 0.037 = 16 616 216.2…"] },
        { q: "(3.6 × 10⁵)² ÷ (8 × 10⁻²)", a: "1.62 × 10¹²", w: ["1.296 × 10¹¹ ÷ 0.08"] }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "The Sun is 1.496 × 10⁸ km from Earth. Light travels 3 × 10⁵ km per second. How many seconds does light take to reach Earth? Give your answer to 3 s.f.", a: "499 seconds", w: ["(1.496 × 10⁸) ÷ (3 × 10⁵) = 498.67…"] },
        { q: "The mass of the Earth is 5.97 × 10²⁴ kg. The mass of the Moon is 7.35 × 10²² kg. How many times heavier is the Earth? Give your answer to 3 s.f.", a: "81.2 times", w: ["(5.97 × 10²⁴) ÷ (7.35 × 10²²) = 81.22…"] },
        { q: "A grain of rice weighs 2.8 × 10⁻⁵ kg. A sack holds 25 kg of rice. About how many grains are in the sack? Give your answer in standard form to 2 s.f.", a: "8.9 × 10⁵", w: ["25 ÷ (2.8 × 10⁻⁵) = 892 857.1…"] },
        { q: "A year is about 3.15 × 10⁷ seconds. Light travels 3 × 10⁸ m per second. How far does light travel in a year?", a: "9.45 × 10¹⁵ m", w: ["(3 × 10⁸) × (3.15 × 10⁷)"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out (8.1 × 10⁹) ÷ (2.7 × 10⁻³).", lines: ["Typed: 8.1 × 10 ^ 9 ÷ 2.7 × 10 ^ −3", "Answer: 3 000 000"], a: "3 × 10¹²", w: ["Without brackets the calculator multiplies by 10⁻³ at the end. Use brackets or the ×10ˣ key"] },
        { q: "Work out (3 × 10⁻²) − (4.6 × 10⁻³).", lines: ["3 − 4.6 = −1.6", "−1.6 × 10⁻²"], a: "2.54 × 10⁻²", w: ["The powers are different, so you cannot subtract the number parts", "0.03 − 0.0046 = 0.0254"] }
      ] }
    ],
    ext: { qs: [
      { q: "A cube has a volume of 2.7 × 10¹⁰ cm³. Find the length of one edge, and the total surface area of the cube. Give both in standard form.", svg: cuboid(110, 110, 70, ["Volume = 2.7 × 10¹⁰ cm³", "", "", ""], "A cube with volume 2.7 × 10¹⁰ cm³."), a: "Edge 3 × 10³ cm, surface area 5.4 × 10⁷ cm²", w: ["∛(2.7 × 10¹⁰) = 3000", "One face: 3000² = 9 × 10⁶ cm²", "6 faces: 5.4 × 10⁷ cm²"] },
      { q: "The world population is 8.1 × 10⁹. China has 1.41 × 10⁹ people and India has 1.43 × 10⁹ people. What percentage of the world's people live in neither country? Give your answer to 1 d.p.", svg: segBar([{ v: 1.41, lab: "China", fill: SH }, { v: 1.43, lab: "India", fill: SH }, { v: 5.26, lab: "Other" }], { w: 500, total: "8.1 × 10⁹ people" }, "A bar showing the world population of 8.1 × 10⁹: China, India and other countries."), a: "64.9%", w: ["Other: 8.1 × 10⁹ − 1.41 × 10⁹ − 1.43 × 10⁹ = 5.26 × 10⁹", "5.26 ÷ 8.1 × 100 = 64.938…"] },
      { q: "A circular microchip has a radius of 4.5 × 10⁻³ m. Find its area in m². Give your answer in standard form to 3 s.f.", svg: circleR("4.5 × 10⁻³ m", "A circle with radius 4.5 × 10⁻³ m."), a: "6.36 × 10⁻⁵ m²", w: ["π × (4.5 × 10⁻³)²", "= 6.3617… × 10⁻⁵"] }
    ] }
  }
};
const SF = { keys: ["pow"], label: "Your answer (like 3.2 × 10⁴: type x for ×)", strict: "Nearly! That is the right value, but write it in standard form: a number from 1 to less than 10, × a power of 10." };
const SF2 = (a, b) => [[a[0], a[1], SF], [b[0], b[1], SF]];
NOTES.U264.t = [
  ["Work out 3 × (3 × 10⁵) and (4 × 10²) × 10⁶.", SF2(["3 × (3 × 10⁵)", "9 × 10⁵"], ["(4 × 10²) × 10⁶", "4 × 10⁸"]), "Multiply the number parts. Add the powers.", ["3 × 3 = 9, so 9 × 10⁵", "10² × 10⁶ = 10⁸, so 4 × 10⁸"]],
  ["Work out (4 × 10³) × (2 × 10⁵).", "8 × 10⁸", "4 × 2, and 10³ × 10⁵.", ["4 × 2 = 8", "10³ × 10⁵ = 10⁸", "8 × 10⁸"], SF],
  ["Work out (6 × 10⁴) × (7 × 10²).", "4.2 × 10⁷", "6 × 7 = 42, which is not between 1 and 10.", ["6 × 7 = 42 and 10⁴ × 10² = 10⁶", "42 = 4.2 × 10¹", "4.2 × 10⁷"], SF],
  ["Work out (8 × 10⁷) ÷ 4 and (9 × 10⁹) ÷ 10³.", SF2(["(8 × 10⁷) ÷ 4", "2 × 10⁷"], ["(9 × 10⁹) ÷ 10³", "9 × 10⁶"]), "Divide the number parts. Subtract the powers.", ["8 ÷ 4 = 2, so 2 × 10⁷", "10⁹ ÷ 10³ = 10⁶, so 9 × 10⁶"]],
  ["Work out (6 × 10⁸) ÷ (3 × 10²).", "2 × 10⁶", "6 ÷ 3, and 10⁸ ÷ 10².", ["6 ÷ 3 = 2", "10⁸ ÷ 10² = 10⁶", "2 × 10⁶"], SF],
  ["Work out (9.6 × 10⁴) ÷ (3 × 10⁻²).", "3.2 × 10⁶", "4 − (−2) = 6.", ["9.6 ÷ 3 = 3.2", "4 − (−2) = 6, so 10⁶", "3.2 × 10⁶"], SF],
  ["Work out (1.5 × 10⁸) ÷ (5 × 10³).", "3 × 10⁴", "1.5 ÷ 5 = 0.3, which is not between 1 and 10.", ["1.5 ÷ 5 = 0.3 and 10⁸ ÷ 10³ = 10⁵", "0.3 = 3 × 10⁻¹", "3 × 10⁴"], SF]
];
NOTES.U264.g = [["When you multiply powers of 10, [?add] the powers.", "When you divide powers of 10, [?subtract] the powers."], ["add", "subtract", "multiply"]];
NOTES.U290.t = [
  ["Work out (5 × 10⁶) + (3 × 10⁶) and (9 × 10³) − (4 × 10³).", SF2(["Sum", "8 × 10⁶"], ["Difference", "5 × 10³"]), "The powers are the same, so add or subtract the number parts.", ["5 + 3 = 8, so 8 × 10⁶", "9 − 4 = 5, so 5 × 10³"]],
  ["Work out (7 × 10⁵) + (9 × 10⁵).", "1.6 × 10⁶", "7 + 9 = 16. Then write 16 in standard form.", ["16 × 10⁵", "16 = 1.6 × 10¹", "1.6 × 10⁶"], SF],
  ["Work out (4.3 × 10⁶) − (3.9 × 10⁶).", "4 × 10⁵", "4.3 − 3.9 = 0.4.", ["0.4 × 10⁶", "0.4 = 4 × 10⁻¹", "4 × 10⁵"], SF],
  ["Work out (6.1 × 10⁵) + (4 × 10⁴).", "6.5 × 10⁵", "Write them as ordinary numbers first.", ["610 000 + 40 000 = 650 000", "6.5 × 10⁵"], SF],
  ["Work out (3.2 × 10⁶) − (5.4 × 10⁵).", "2.66 × 10⁶", "3 200 000 − 540 000.", ["3 200 000 − 540 000 = 2 660 000", "2.66 × 10⁶"], SF],
  ["Work out (4.8 × 10⁻³) + (3.2 × 10⁻⁴).", "5.12 × 10⁻³", "0.0048 + 0.00032.", ["0.0048 + 0.00032 = 0.00512", "5.12 × 10⁻³"], SF],
  ["Work out (8.56 × 10⁻²) − (6 × 10⁻⁴).", "8.5 × 10⁻²", "0.0856 − 0.0006.", ["0.0856 − 0.0006 = 0.085", "8.5 × 10⁻²"], SF]
];
NOTES.U290.g = [["To add numbers in standard form with different powers, first write them as [?ordinary] numbers.", "(3 × 10⁴) + (2 × 10³) = 30 000 + 2000 = [?32000|32 000]"], null, "You cannot just add the powers."];
NOTES.U161.t = [
  ["Work out (3.5 × 10⁻⁵) × (6.4 × 10²).", "2.24 × 10⁻²", "Use brackets on your calculator.", ["Calculator: 0.0224", "2.24 × 10⁻²"], SF],
  ["Work out (9.2 × 10⁷) ÷ (4.3 × 10⁻³). Give your answer to 3 s.f.", "2.14 × 10¹⁰", "Use the ×10ˣ key, or brackets.", ["Calculator: 21 395 348 837…", "= 2.139… × 10¹⁰", "2.14 × 10¹⁰ (3 s.f.)"], SF],
  ["Work out (4.26 × 10⁷) + (8.1 × 10⁶).", "5.07 × 10⁷", "42 600 000 + 8 100 000.", ["42 600 000 + 8 100 000 = 50 700 000", "5.07 × 10⁷"], SF],
  ["Work out (5 × 10⁻³) − (2.7 × 10⁻⁴).", "4.73 × 10⁻³", "0.005 − 0.00027.", ["0.005 − 0.00027 = 0.00473", "4.73 × 10⁻³"], SF],
  ["Work out [(6.3 × 10⁴) + (2.7 × 10³)] ÷ (2 × 10⁻²).", "3.285 × 10⁶", "Work out the top first.", ["63 000 + 2700 = 65 700", "65 700 ÷ 0.02 = 3 285 000", "3.285 × 10⁶"], SF],
  ["A grain of rice weighs 2.5 × 10⁻⁵ kg. A sack holds 2.4 × 10¹ kg of rice. How many grains are in the sack? Give your answer in standard form.", "9.6 × 10⁵", "Total mass ÷ mass of one grain.", ["(2.4 × 10¹) ÷ (2.5 × 10⁻⁵) = 960 000", "9.6 × 10⁵"], SF]
];
NOTES.U161.g = [["On a calculator, put [?brackets] round each number in standard form."], ["brackets", "commas"]];
})();
