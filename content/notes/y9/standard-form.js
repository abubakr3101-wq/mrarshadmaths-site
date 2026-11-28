// Year 9 Autumn: Calculations with standard form. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;

const reminder = [
  { h: "Standard form reminder" },
  { p: "Standard form writes very big or very small numbers as **A × 10ⁿ**, where 1 ≤ A < 10 and n is a whole number." },
  { table: { head: ["Ordinary number", "Standard form"], rows: [["350 000", "3.5 × 10⁵"], ["7 000 000", "7 × 10⁶"], ["0.004", "4 × 10⁻³"], ["0.000 062", "6.2 × 10⁻⁵"]] } }
];

NOTES.U264 = {
  notes: [
    ...reminder,
    { h: "Multiplying" },
    { p: "Multiply the number parts. Then use the index law: **add the powers**." },
    { key: ["(a × 10ᵐ) × (b × 10ⁿ) = (a × b) × 10ᵐ⁺ⁿ"] },
    { ex: { q: "Work out (3 × 10⁴) × (2 × 10⁵).", w: ["3 × 2 = 6", "10⁴ × 10⁵ = 10⁹", "= **6 × 10⁹**"] } },
    { ex: { q: "Work out (4 × 10³) × (5 × 10⁶).", w: ["4 × 5 = 20 and 10³ × 10⁶ = 10⁹", "20 × 10⁹ is not standard form: 20 = 2 × 10¹", "= 2 × 10¹ × 10⁹ = **2 × 10¹⁰**"] } },
    { h: "Dividing" },
    { p: "Divide the number parts. Then **subtract the powers**." },
    { key: ["(a × 10ᵐ) ÷ (b × 10ⁿ) = (a ÷ b) × 10ᵐ⁻ⁿ"] },
    { ex: { q: "Work out (6 × 10⁸) ÷ (2 × 10³).", w: ["6 ÷ 2 = 3", "10⁸ ÷ 10³ = 10⁵", "= **3 × 10⁵**"] } },
    { ex: { q: "Work out (1.2 × 10⁵) ÷ (4 × 10²).", w: ["1.2 ÷ 4 = 0.3 and 10⁵ ÷ 10² = 10³", "0.3 = 3 × 10⁻¹", "= 3 × 10⁻¹ × 10³ = **3 × 10²**"] } },
    { ex: { q: "Work out (2.5 × 10⁻³) × (4 × 10⁷).", w: ["2.5 × 4 = 10 and 10⁻³ × 10⁷ = 10⁴", "10 × 10⁴ = **1 × 10⁵**"] } },
    { tip: "Check the number part is between 1 and 10 at the end. If it is 20, move one power across (2 × 10¹). If it is 0.3, move one power back (3 × 10⁻¹)." }
  ],
  sheet: {
    title: "Multiplying and Dividing in Standard Form",
    intro: "No calculator. Give answers in standard form.",
    toolkit: ["Multiply: multiply the numbers, ADD the powers", "Divide: divide the numbers, SUBTRACT the powers", "Final answer: A × 10ⁿ with 1 ≤ A < 10"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "(2 × 10³) × (4 × 10⁵)", a: "8 × 10⁸" }, { q: "(3 × 10⁶) × (3 × 10²)", a: "9 × 10⁸" }, { q: "(8 × 10⁹) ÷ (4 × 10³)", a: "2 × 10⁶" },
        { q: "(9 × 10⁷) ÷ (3 × 10²)", a: "3 × 10⁵" }, { q: "(2 × 10⁻³) × (4 × 10⁻⁵)", a: "8 × 10⁻⁸" }, { q: "(6 × 10⁴) ÷ (2 × 10⁻³)", a: "3 × 10⁷" }
      ] },
      { name: "Section B – Fix the answer", note: "Each answer is correct but NOT in standard form. Rewrite it.", table: {
        head: ["Calculation", "Answer given", "In standard form"],
        rows: [
          { cells: ["(4 × 10⁵) × (3 × 10⁶)", "12 × 10¹¹", null], ans: [null, null, "1.2 × 10¹²"] },
          { cells: ["(5 × 10³) × (6 × 10⁴)", "30 × 10⁷", null], ans: [null, null, "3 × 10⁸"] },
          { cells: ["(1.5 × 10⁸) ÷ (6 × 10⁴)", "0.25 × 10⁴", null], ans: [null, null, "2.5 × 10³"] },
          { cells: ["(7 × 10⁶) × (5 × 10⁻²)", "35 × 10⁴", null], ans: [null, null, "3.5 × 10⁵"] },
          { cells: ["(3.6 × 10⁵) × (2.5 × 10⁻³)", "9 × 10²", null], ans: [null, null, "9 × 10² (already correct)"] }
        ] } },
      { name: "Section C – Problems", qs: [
        { q: "A grain of sand has a mass of 4 × 10⁻⁴ g. What is the mass of 3 × 10⁶ grains?", a: "1.2 × 10³ g", w: ["4 × 3 = 12, 10⁻⁴ × 10⁶ = 10²", "12 × 10² = 1.2 × 10³"] },
        { q: "Light travels 3 × 10⁸ m every second. How far does it travel in 5 × 10² seconds?", a: "1.5 × 10¹¹ m", w: ["15 × 10¹⁰"] },
        { q: "A country has a population of 6 × 10⁷. It has an area of 2 × 10⁵ km². Find the number of people per km².", a: "3 × 10² (300 people per km²)", w: ["6 ÷ 2 = 3, 10⁷ ÷ 10⁵ = 10²"] },
        { q: "A square has sides of 4 × 10³ m. Find its area.", a: "1.6 × 10⁷ m²", w: ["(4 × 10³)² = 16 × 10⁶"] }
      ] },
      { name: "Section D – Harder", cols: true, qs: [
        { q: "(4 × 10³)³", a: "6.4 × 10¹⁰", w: ["4³ = 64, (10³)³ = 10⁹"] },
        { q: "(9.6 × 10⁷) ÷ (3 × 10⁻²)", a: "3.2 × 10⁹" },
        { q: "(5 × 10⁻⁴) ÷ (2 × 10³)", a: "2.5 × 10⁻⁷" },
        { q: "{(6 × 10⁵) × (4 × 10²)/8 × 10³}", a: "3 × 10⁴", w: ["24 × 10⁷ ÷ (8 × 10³) = 3 × 10⁴"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out (3 × 10⁴) × (2 × 10⁵).", lines: ["3 × 2 = 6", "10⁴ × 10⁵ = 10²⁰", "6 × 10²⁰"], a: "6 × 10⁹", w: ["Powers are added when multiplying, not multiplied: 4 + 5 = 9"] },
        { q: "Work out (8 × 10⁶) ÷ (4 × 10²).", lines: ["8 ÷ 4 = 2", "10⁶ ÷ 10² = 10³", "2 × 10³"], a: "2 × 10⁴", w: ["Subtract the powers, don't divide them: 6 − 2 = 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that (2.5 × 10⁻³) × (4 × 10⁷) = 1 × 10⁵.", a: "~10 × 10⁴ = 1 × 10⁵~" },
      { q: "(a × 10⁴) × (3 × 10ᵇ) = 1.5 × 10⁹. Find a and b.", a: "a = 5, b = 4", w: ["a × 3 = 15, so a = 5, giving 15 × 10⁴⁺ᵇ = 1.5 × 10⁵⁺ᵇ", "5 + b = 9"] },
      { q: "The mass of the Earth is about 6 × 10²⁴ kg. The mass of the Moon is about 7.5 × 10²² kg. Roughly how many times heavier is the Earth?", a: "80 times", w: ["6 ÷ 7.5 = 0.8, 10²⁴ ÷ 10²² = 10²", "0.8 × 10² = 80"] }
    ] }
  }
};

NOTES.U290 = {
  notes: [
    ...reminder,
    { h: "Adding and subtracting" },
    { p: "You **cannot** just add the number parts unless the powers are the same. The safest way is to change both numbers into ordinary numbers, add or subtract, then change back." },
    { steps: ["Write both numbers as ordinary numbers (line up the place values).", "Add or subtract.", "Write the answer in standard form."] },
    { ex: { q: "Work out (3.2 × 10⁶) + (4.5 × 10⁵).", w: ["3 200 000 + 450 000", "= 3 650 000", "= **3.65 × 10⁶**"] } },
    { ex: { q: "Work out (5.1 × 10⁴) − (3.6 × 10³).", w: ["51 000 − 3 600 = 47 400", "= **4.74 × 10⁴**"] } },
    { ex: { q: "Work out (7 × 10⁻³) + (2.4 × 10⁻⁴).", w: ["0.007 + 0.00024", "= 0.00724 = **7.24 × 10⁻³**"] } },
    { h: "When the powers are the same" },
    { ex: { q: "Work out (6.2 × 10⁸) − (5.8 × 10⁸).", w: ["Same power, so 6.2 − 5.8 = 0.4", "0.4 × 10⁸ = **4 × 10⁷**"] } },
    { tip: "(3 × 10⁴) + (2 × 10³) is NOT 5 × 10⁷. Add the actual values: 30 000 + 2 000 = 32 000 = 3.2 × 10⁴." }
  ],
  sheet: {
    title: "Adding and Subtracting in Standard Form",
    intro: "No calculator. Give answers in standard form.",
    toolkit: ["Change to ordinary numbers → add or subtract → change back", "Same power? You can add the number parts: 2 × 10⁵ + 3 × 10⁵ = 5 × 10⁵"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "(2 × 10⁵) + (3 × 10⁵)", a: "5 × 10⁵" }, { q: "(4.2 × 10⁵) + (3.1 × 10⁵)", a: "7.3 × 10⁵" }, { q: "(6 × 10⁷) + (4 × 10⁶)", a: "6.4 × 10⁷" },
        { q: "(3 × 10⁹) + (2 × 10⁸)", a: "3.2 × 10⁹" }, { q: "(8 × 10⁴) − (5 × 10³)", a: "7.5 × 10⁴" }, { q: "(9 × 10⁶) − (8.5 × 10⁶)", a: "5 × 10⁵" }
      ] },
      { name: "Section B – Ordinary numbers first", note: "Fill in the table.", table: {
        head: ["Calculation", "As ordinary numbers", "Answer in standard form"],
        rows: [
          { cells: ["(3.2 × 10⁶) + (4.5 × 10⁵)", null, null], ans: [null, "3 200 000 + 450 000 = 3 650 000", "3.65 × 10⁶"] },
          { cells: ["(5.1 × 10⁴) − (3.6 × 10³)", null, null], ans: [null, "51 000 − 3600 = 47 400", "4.74 × 10⁴"] },
          { cells: ["(7 × 10⁻³) + (2.4 × 10⁻⁴)", null, null], ans: [null, "0.007 + 0.00024 = 0.00724", "7.24 × 10⁻³"] },
          { cells: ["(8.5 × 10⁻⁴) − (6 × 10⁻⁵)", null, null], ans: [null, "0.00085 − 0.00006 = 0.00079", "7.9 × 10⁻⁴"] }
        ] } },
      { name: "Section C – Problems", qs: [
        { q: "Planet A is 5.8 × 10⁷ km from the Sun. Planet B is 1.08 × 10⁸ km from the Sun. How much further from the Sun is Planet B?", a: "5 × 10⁷ km", w: ["108 000 000 − 58 000 000 = 50 000 000"] },
        { q: "A city has 2.4 × 10⁶ adults and 6.5 × 10⁵ children. Find the total population.", a: "3.05 × 10⁶", w: ["2 400 000 + 650 000"] },
        { q: "A hair is 7 × 10⁻⁵ m thick. A thread is 2.5 × 10⁻⁴ m thick. How much thicker is the thread?", a: "1.8 × 10⁻⁴ m", w: ["0.00025 − 0.00007 = 0.00018"] }
      ] },
      { name: "Section D – Harder", cols: true, qs: [
        { q: "(4 × 10³) + (5 × 10²) + (6 × 10¹)", a: "4.56 × 10³" },
        { q: "(1 × 10⁶) − (1 × 10⁴)", a: "9.9 × 10⁵" },
        { q: "(2.5 × 10⁻²) + (7.5 × 10⁻³)", a: "3.25 × 10⁻²" },
        { q: "Double 4.6 × 10⁸, then subtract 2 × 10⁷", a: "9 × 10⁸", w: ["920 000 000 − 20 000 000"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out (3 × 10⁴) + (2 × 10³).", lines: ["3 + 2 = 5 and 4 + 3 = 7", "5 × 10⁷"], a: "3.2 × 10⁴", w: ["You can't add powers when adding. 30 000 + 2000 = 32 000"] },
        { q: "Work out (6.2 × 10⁸) − (5.8 × 10⁸).", lines: ["6.2 − 5.8 = 0.4", "0.4 × 10⁸"], a: "4 × 10⁷", w: ["0.4 is not between 1 and 10. 0.4 × 10⁸ = 4 × 10⁷"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that (5 × 10³) + (5 × 10²) = 5.5 × 10³.", a: "~5000 + 500 = 5500~" },
      { q: "Put in order, smallest first: 3.2 × 10⁴ + 8 × 10³, 4.1 × 10⁴ − 2 × 10³, 3.85 × 10⁴", a: "3.85 × 10⁴, 4.1 × 10⁴ − 2 × 10³, 3.2 × 10⁴ + 8 × 10³", w: ["38 500, 39 000, 40 000"] },
      { q: "x + (4.7 × 10⁵) = 1.2 × 10⁶. Find x in standard form.", a: "7.3 × 10⁵", w: ["1 200 000 − 470 000 = 730 000"] }
    ] }
  }
};

NOTES.U161 = {
  notes: [
    ...reminder,
    { h: "Typing standard form into a calculator" },
    { p: "Use the **×10ˣ** button (on some calculators it says **EXP** or **EE**). To type 3.4 × 10⁵ press: 3 . 4 ×10ˣ 5. For a negative power use the (−) key: 2.3 ×10ˣ (−) 4." },
    { ex: { q: "Work out (3.4 × 10⁵) × (2.7 × 10⁴).", w: ["3.4 ×10ˣ 5 × 2.7 ×10ˣ 4 =", "= 9 180 000 000 = **9.18 × 10⁹**"] } },
    { ex: { q: "Work out (8.1 × 10⁹) ÷ (2.7 × 10⁻³).", w: ["Use brackets or the ×10ˣ key so the calculator treats each number as one block", "= **3 × 10¹²**"] } },
    { ex: { q: "The Sun is 1.496 × 10⁸ km from Earth. Light travels 3 × 10⁵ km per second. How long does light take to reach Earth? Give your answer to 3 significant figures.", w: ["Time = distance ÷ speed", "1.496 × 10⁸ ÷ (3 × 10⁵) = 498.666…", "= **499 seconds** (about 8.3 minutes)"] } },
    { tip: "Don't type '× 10 ^' without brackets when dividing: 8.1 × 10^9 ÷ 2.7 × 10^−3 gives the wrong answer. Use the ×10ˣ key or put each number in brackets." }
  ],
  sheet: {
    title: "Standard Form with a Calculator",
    intro: "Calculator allowed. Give answers in standard form to 3 significant figures where needed.",
    toolkit: ["Use the ×10ˣ (EXP) key, or brackets round each number", "Final answer: A × 10ⁿ with 1 ≤ A < 10"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "(2.1 × 10⁴) × (3.5 × 10⁴)", a: "7.35 × 10⁸" }, { q: "(3.4 × 10⁵) × (2.7 × 10⁴)", a: "9.18 × 10⁹" }, { q: "(8.1 × 10⁹) ÷ (2.7 × 10⁻³)", a: "3 × 10¹²" },
        { q: "(2.3 × 10⁻⁴) × (6 × 10³)", a: "1.38 × 10⁰ (= 1.38)" }, { q: "(4.8 × 10⁷) ÷ (1.6 × 10³)", a: "3 × 10⁴" }, { q: "(6.4 × 10⁶)²", a: "4.096 × 10¹³" }
      ] },
      { name: "Section B – Complete the table", note: "Write each answer in standard form and as an ordinary number.", table: {
        head: ["Calculation", "Standard form", "Ordinary number"],
        rows: [
          { cells: ["(1.8 × 10⁵) ÷ (6 × 10⁻²)", null, null], ans: [null, "3 × 10⁶", "3 000 000"] },
          { cells: ["(3.2 × 10⁴) × (5 × 10³)", null, null], ans: [null, "1.6 × 10⁸", "160 000 000"] },
          { cells: ["(6 × 10⁵) ÷ (1.2 × 10²)", null, null], ans: [null, "5 × 10³", "5000"] },
          { cells: ["(5 × 10⁻⁴) ÷ (2 × 10³)", null, null], ans: [null, "2.5 × 10⁻⁷", "0.000 000 25"] }
        ] } },
      { name: "Section C – Problems", qs: [
        { q: "The Sun is 1.496 × 10⁸ km from Earth. Light travels 3 × 10⁵ km per second. How many seconds does light take to reach Earth? (3 s.f.)", a: "499 seconds", w: ["1.496 × 10⁸ ÷ (3 × 10⁵) = 498.67"] },
        { q: "The mass of the Earth is 5.97 × 10²⁴ kg. The mass of the Moon is 7.35 × 10²² kg. How many times heavier is the Earth? (3 s.f.)", a: "81.2 times", w: ["5.97 × 10²⁴ ÷ (7.35 × 10²²) = 81.22…"] },
        { q: "One atom of carbon has a mass of 1.99 × 10⁻²³ g. Find the mass of 6.02 × 10²³ atoms. (3 s.f.)", a: "12.0 g", w: ["1.99 × 6.02 = 11.98 → 1.198 × 10¹"] },
        { q: "A year is about 3.15 × 10⁷ seconds. Light travels 3 × 10⁸ m per second. How far does light travel in a year?", a: "9.45 × 10¹⁵ m", w: ["3 × 10⁸ × 3.15 × 10⁷"] }
      ] },
      { name: "Section D – Harder", cols: true, qs: [
        { q: "{(3.6 × 10⁵) + (4.2 × 10⁴)/2 × 10⁻³}", a: "2.01 × 10⁸", w: ["402 000 ÷ 0.002"] },
        { q: "√(6.4 × 10⁹)", a: "8 × 10⁴" },
        { q: "(2.5 × 10³)³", a: "1.5625 × 10¹⁰" },
        { q: "{1/4 × 10⁻⁵}", a: "2.5 × 10⁴" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out (8.1 × 10⁹) ÷ (2.7 × 10⁻³).", lines: ["Typed: 8.1 × 10 ^ 9 ÷ 2.7 × 10 ^ −3", "Answer: 3 000 000"], a: "3 × 10¹²", w: ["Without brackets the calculator multiplies by 10⁻³ at the end. Use brackets or the ×10ˣ key"] },
        { q: "Write 0.000 52 in standard form.", lines: ["5.2 × 10⁴"], a: "5.2 × 10⁻⁴", w: ["Small numbers have negative powers"] }
      ] }
    ],
    ext: { qs: [
      { q: "The population of the world is 7.8 × 10⁹. The population of China is 1.4 × 10⁹. What fraction of people live in China? Give your answer as a percentage to 1 d.p.", a: "17.9%", w: ["1.4 ÷ 7.8 = 0.1794…"] },
      { q: "Show that (4.6 × 10⁹) × (3.15 × 10⁷) is about 1.45 × 10¹⁷.", a: "~1.449 × 10¹⁷ ≈ 1.45 × 10¹⁷~" },
      { q: "A cube has a volume of 2.7 × 10¹⁰ cm³. Find the length of one side in standard form.", a: "3 × 10³ cm", w: ["∛(2.7 × 10¹⁰) = ∛(27 × 10⁹) = 3 × 10³"] }
    ] }
  }
};
})();
