// Year 8 Spring: Standard form. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const D = window.D;
// Comic Sans has no superscript digits, so inside SVG text they are drawn as raised normal digits.
const SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻", NORM = "0123456789−";
const raise = str => str.replace(/>([^<]*[⁰¹²³⁴⁵⁶⁷⁸⁹⁻][^<]*)</g, (m, txt) => ">" + txt.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, sp => `<tspan baseline-shift="super" font-size="70%">${[...sp].map(c => NORM[SUPS.indexOf(c)]).join("")}</tspan>`) + "<");
const tbl = (...a) => raise(D.tbl(...a));

NOTES.M719 = {
  notes: [
    { h: "What is standard form?" },
    { p: "Standard form is a short way to write very big numbers. A number in standard form looks like **A × 10ⁿ**." },
    { key: ["A × 10ⁿ", "A is at least 1 and less than 10", "n is a whole number"] },
    { p: "So 4.2 × 10³ is in standard form, but 42 × 10² is not, because 42 is bigger than 10." },
    { h: "Standard form to an ordinary number" },
    { p: "× 10³ means × 1000. The digits move 3 places to the left (bigger)." },
    { ex: { q: "Write 4.2 × 10³ as an ordinary number.", w: ["4.2 × 1000", "= **4200**"] } },
    { ex: { q: "Write 6.05 × 10⁵ as an ordinary number.", w: ["Move the digits 5 places", "= **605 000**"] } },
    { h: "An ordinary number to standard form" },
    { steps: ["Put the decimal point after the first digit that is not zero. This gives A.", "Count how many places the digits moved. This gives n."] },
    { ex: { q: "Write 38 000 in standard form.", w: ["A = 3.8", "3.8 to 38 000: the digits move 4 places", "**3.8 × 10⁴**"] } },
    { ex: { q: "Write 7 000 000 in standard form.", w: ["A = 7", "**7 × 10⁶**"] } },
    { h: "Zeros in the middle" },
    { p: "Zeros in the middle of a number must stay in A." },
    { ex: { q: "Write 50 300 in standard form.", w: ["A = 5.03", "**5.03 × 10⁴**"] } },
    { ex: { q: "Write 2.007 × 10⁴ as an ordinary number.", w: ["**20 070**"] } },
    { h: "In context" },
    { ex: { q: "The Sun is about 150 000 000 km from the Earth. Write this in standard form.", w: ["A = 1.5, the digits move 8 places", "**1.5 × 10⁸ km**"] } },
    { h: "Fixing numbers that are not in standard form" },
    { ex: { q: "Write 23 × 10⁵ in standard form.", w: ["23 = 2.3 × 10", "2.3 × 10 × 10⁵", "= **2.3 × 10⁶**"] } },
    { ex: { q: "Write 0.6 × 10⁴ in standard form.", w: ["0.6 = 6 ÷ 10", "= **6 × 10³**"] } },
    { h: "Ordering" },
    { p: "Compare the powers first: the bigger the power, the bigger the number. If the powers are the same, compare A." },
    { ex: { q: "Write in order, smallest first: ~3.2 × 10⁵~, ~41 000~, ~9.8 × 10⁴~, ~3.15 × 10⁵~", w: ["41 000 = 4.1 × 10⁴", "**41 000, 9.8 × 10⁴, 3.15 × 10⁵, 3.2 × 10⁵**"] } },
    { tip: "A must be at least 1 and less than 10. 0.6 × 10⁴ and 23 × 10⁵ are not in standard form." }
  ],
  sheet: {
    title: "Standard Form with Positive Powers",
    intro: "A × 10ⁿ, where A is at least 1 and less than 10.",
    toolkit: ["Standard form: A × 10ⁿ, where 1 ≤ A < 10", "The power n tells you how many places the digits move"],
    sections: [
      { name: "Section A – Fluency", note: "Questions 1 to 4: write as an ordinary number. Questions 5 to 8: write in standard form.", cols: true, qs: [
        { q: "3 × 10⁴", a: "30 000" },
        { q: "5.6 × 10³", a: "5600" },
        { q: "8.12 × 10⁵", a: "812 000" },
        { q: "1.4 × 10⁷", a: "14 000 000" },
        { q: "7000", a: "7 × 10³" },
        { q: "64 000", a: "6.4 × 10⁴" },
        { q: "925 000", a: "9.25 × 10⁵" },
        { q: "30 100 000", a: "3.01 × 10⁷" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Ordinary number", "Standard form"], rows: [
        { cells: ["480 000", null], ans: [null, "4.8 × 10⁵"] },
        { cells: [null, "2.06 × 10⁴"], ans: ["20 600", null] },
        { cells: ["9 000 000", null], ans: [null, "9 × 10⁶"] },
        { cells: [null, "7.003 × 10⁶"], ans: ["7 003 000", null] },
        { cells: ["50 040", null], ans: [null, "5.004 × 10⁴"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "The population of the UK is about 68 000 000. Write this in standard form.", a: "6.8 × 10⁷" },
        { q: "Light travels at 3 × 10⁸ metres per second. Write this as an ordinary number.", a: "300 000 000 m/s" },
        { q: "A hard drive stores 2.5 × 10¹² bytes. Write this as an ordinary number.", a: "2 500 000 000 000 bytes" },
        { q: "Mars is about 2.25 × 10⁸ km from the Sun. Write this as an ordinary number.", a: "225 000 000 km" }
      ] },
      { name: "Section D – Fixing and ordering", qs: [
        { q: "Write 45 × 10⁴ in standard form.", a: "4.5 × 10⁵", w: ["45 = 4.5 × 10"] },
        { q: "Write 0.7 × 10⁶ in standard form.", a: "7 × 10⁵", w: ["0.7 = 7 ÷ 10"] },
        { q: "Write 360 × 10² in standard form.", a: "3.6 × 10⁴", w: ["360 = 3.6 × 10²"] },
        { q: "Write in order, smallest first: ~6.1 × 10⁴~, ~59 000~, ~6.08 × 10⁴~, ~6 × 10⁵~", a: "59 000, 6.08 × 10⁴, 6.1 × 10⁴, 6 × 10⁵", w: ["59 000 = 5.9 × 10⁴", "6 × 10⁵ has the biggest power"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 240 000 in standard form.", lines: ["240 000 = 24 × 10⁴"], a: "2.4 × 10⁵", w: ["24 is not between 1 and 10, so this is not standard form", "2.4 × 10⁵"] },
        { q: "Write 3.05 × 10⁴ as an ordinary number.", lines: ["Write 4 zeros after the digits", "3.05 × 10⁴ = 3050000"], a: "30 500", w: ["× 10⁴ moves the digits 4 places. It does not add 4 zeros", "3.05 × 10 000 = 30 500"] }
      ] }
    ],
    ext: { qs: [
      { q: "The table shows how far some planets are from the Sun. Write the planets in order, closest to the Sun first.", svg: tbl([["Planet", "Distance (km)"], ["Earth", "1.5 × 10⁸"], ["Jupiter", "7.78 × 10⁸"], ["Mercury", "5.8 × 10⁷"], ["Mars", "2.28 × 10⁸"], ["Venus", "1.08 × 10⁸"]], "Distances from the Sun: Earth 1.5 × 10 to the 8 km, Jupiter 7.78 × 10 to the 8, Mercury 5.8 × 10 to the 7, Mars 2.28 × 10 to the 8, Venus 1.08 × 10 to the 8.", [110, 150]), a: "Mercury, Venus, Earth, Mars, Jupiter", w: ["Mercury has the smallest power (10⁷)", "The rest are × 10⁸: 1.08, 1.5, 2.28, 7.78"] },
      { q: "Work out (3 × 10⁴) × (2 × 10³). Give your answer in standard form.", a: "6 × 10⁷", w: ["30 000 × 2000 = 60 000 000"] },
      { q: "Work out 2.4 × 10⁵ + 6 × 10⁴. Give your answer in standard form.", a: "3 × 10⁵", w: ["240 000 + 60 000 = 300 000"] },
      { q: "n is a whole number. 4 × 10ⁿ is bigger than 30 000 and smaller than 500 000. Find all the possible values of n.", a: "n = 4 or n = 5", w: ["4 × 10⁴ = 40 000", "4 × 10⁵ = 400 000", "4 × 10³ = 4000 is too small and 4 × 10⁶ is too big"] }
    ] }
  }
};

NOTES.M678 = {
  notes: [
    { h: "Small numbers in standard form" },
    { p: "Very small numbers use a **negative** power of 10. The negative power tells you how many places the digits move to the right (smaller)." },
    { table: { head: ["Power", "Ordinary number"], rows: [["10⁻¹", "0.1"], ["10⁻²", "0.01"], ["10⁻³", "0.001"], ["10⁻⁴", "0.0001"]] } },
    { h: "An ordinary number to standard form" },
    { steps: ["Put the decimal point after the first digit that is not zero. This gives A.", "Count how many places the digits moved. The power is negative."] },
    { ex: { q: "Write 0.004 in standard form.", w: ["A = 4, the digits move 3 places", "**4 × 10⁻³**"] } },
    { ex: { q: "Write 0.00062 in standard form.", w: ["A = 6.2, the digits move 4 places", "**6.2 × 10⁻⁴**"] } },
    { ex: { q: "Write 0.0705 in standard form.", w: ["A = 7.05, the digits move 2 places", "**7.05 × 10⁻²**"] } },
    { h: "Standard form to an ordinary number" },
    { ex: { q: "Write 3 × 10⁻⁴ as an ordinary number.", w: ["Move the digits 4 places to the right", "**0.0003**"] } },
    { ex: { q: "Write 8.1 × 10⁻² as an ordinary number.", w: ["**0.081**"] } },
    { ex: { q: "Write 2.46 × 10⁻⁵ as an ordinary number.", w: ["**0.0000246**"] } },
    { h: "In context" },
    { ex: { q: "A bacterium is 0.0000025 m long. Write this in standard form.", w: ["A = 2.5, the digits move 6 places", "**2.5 × 10⁻⁶ m**"] } },
    { ex: { q: "A grain of sand has a mass of 6.7 × 10⁻⁴ g. Write this as an ordinary number.", w: ["**0.00067 g**"] } },
    { h: "Ordering" },
    { p: "With negative powers, the power closer to zero gives the bigger number: 10⁻² is bigger than 10⁻³." },
    { ex: { q: "Write in order, smallest first: ~4.1 × 10⁻³~, ~0.0005~, ~3.9 × 10⁻²~, ~4 × 10⁻³~", w: ["0.0005 = 5 × 10⁻⁴", "**0.0005, 4 × 10⁻³, 4.1 × 10⁻³, 3.9 × 10⁻²**"] } },
    { tip: "The number of zeros before the first digit (counting the one in front of the point) is the same as the power: 0.004 has 3 zeros, so it is 4 × 10⁻³." }
  ],
  sheet: {
    title: "Standard Form with Negative Powers",
    intro: "Small numbers have a negative power of 10.",
    toolkit: ["Standard form: A × 10ⁿ, where 1 ≤ A < 10", "10⁻¹ = 0.1     10⁻² = 0.01     10⁻³ = 0.001", "Negative power: the digits move to the right (smaller)"],
    sections: [
      { name: "Section A – Fluency", note: "Questions 1 to 4: write in standard form. Questions 5 to 8: write as an ordinary number.", cols: true, qs: [
        { q: "0.006", a: "6 × 10⁻³" },
        { q: "0.08", a: "8 × 10⁻²" },
        { q: "0.00045", a: "4.5 × 10⁻⁴" },
        { q: "0.0302", a: "3.02 × 10⁻²" },
        { q: "7 × 10⁻²", a: "0.07" },
        { q: "5.3 × 10⁻³", a: "0.0053" },
        { q: "9.06 × 10⁻⁴", a: "0.000906" },
        { q: "1 × 10⁻⁶", a: "0.000001" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Ordinary number", "Standard form"], rows: [
        { cells: ["0.0071", null], ans: [null, "7.1 × 10⁻³"] },
        { cells: [null, "2.5 × 10⁻⁵"], ans: ["0.000025", null] },
        { cells: ["0.000804", null], ans: [null, "8.04 × 10⁻⁴"] },
        { cells: [null, "6 × 10⁻¹"], ans: ["0.6", null] },
        { cells: ["0.0000039", null], ans: [null, "3.9 × 10⁻⁶"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "A human hair is about 0.00008 m wide. Write this in standard form.", a: "8 × 10⁻⁵ m" },
        { q: "A grain of rice has a mass of 2.9 × 10⁻² g. Write this as an ordinary number.", a: "0.029 g" },
        { q: "A virus is 1.2 × 10⁻⁷ m long. Write this as an ordinary number.", a: "0.00000012 m" },
        { q: "A raindrop has a mass of 0.00034 kg. Write this in standard form.", a: "3.4 × 10⁻⁴ kg" }
      ] },
      { name: "Section D – Ordering and fixing", qs: [
        { q: "Write in order, smallest first: ~3.4 × 10⁻³~, ~0.00029~, ~3.04 × 10⁻³~, ~2 × 10⁻²~", a: "0.00029, 3.04 × 10⁻³, 3.4 × 10⁻³, 2 × 10⁻²", w: ["0.00029 = 2.9 × 10⁻⁴"] },
        { q: "Which is bigger, 5 × 10⁻⁴ or 4 × 10⁻³? Explain how you know.", a: "4 × 10⁻³", w: ["4 × 10⁻³ = 0.004", "5 × 10⁻⁴ = 0.0005"] },
        { q: "Write 0.52 × 10⁻³ in standard form.", a: "5.2 × 10⁻⁴", w: ["0.52 = 5.2 × 10⁻¹"] },
        { q: "Write 36 × 10⁻⁵ in standard form.", a: "3.6 × 10⁻⁴", w: ["36 = 3.6 × 10"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 0.0006 in standard form.", lines: ["The digits move 4 places", "0.0006 = 6 × 10⁴"], a: "6 × 10⁻⁴", w: ["The number is small, so the power must be negative", "6 × 10⁴ = 60 000"] },
        { q: "Write 0.0032 in standard form.", lines: ["There are 2 zeros after the point", "So 0.0032 = 3.2 × 10⁻²"], a: "3.2 × 10⁻³", w: ["The digits move 3 places to get from 3.2 to 0.0032", "3.2 × 10⁻² = 0.032"] }
      ] }
    ],
    ext: { qs: [
      { q: "The table shows the sizes of some small things. Write them in order, largest first.", svg: tbl([["Object", "Size (m)"], ["Grain of sand", "6.2 × 10⁻⁴"], ["Red blood cell", "8 × 10⁻⁶"], ["Ant", "4 × 10⁻³"], ["Speck of dust", "1.5 × 10⁻⁵"]], "Sizes: grain of sand 6.2 × 10 to the −4 m, red blood cell 8 × 10 to the −6, ant 4 × 10 to the −3, speck of dust 1.5 × 10 to the −5.", [150, 140]), a: "Ant, grain of sand, speck of dust, red blood cell", w: ["The power closest to zero is the largest: 10⁻³, then 10⁻⁴, 10⁻⁵, 10⁻⁶"] },
      { q: "Write 0.3 × 10⁻² in standard form.", a: "3 × 10⁻³", w: ["0.3 × 10⁻² = 0.003"] },
      { q: "A sheet of paper is 1 × 10⁻⁴ m thick. How thick is a pile of 500 sheets? Give your answer in standard form.", a: "5 × 10⁻² m", w: ["500 × 0.0001 = 0.05 m"] },
      { q: "Write in order, smallest first: ~2.1 × 10³~, ~0.021~, ~2.1 × 10⁻³~, ~210~", a: "2.1 × 10⁻³, 0.021, 210, 2.1 × 10³", w: ["2.1 × 10⁻³ = 0.0021", "2.1 × 10³ = 2100"] }
    ] }
  }
};
const SF = { keys: ["pow"], label: "Your answer (like 3.2 × 10⁴: type x for ×)", strict: "Nearly! That is the right value, but write it in standard form: a number from 1 to less than 10, × a power of 10." };
const ORD = (vals, o = {}) => vals.map((v, i) => [["Smallest", "2nd", "3rd", "Largest"][i], v, { keys: ["pow"], ...o }]);
NOTES.M719.t = [
  ["Write 5.7 × 10³ as an ordinary number.", 5700, "10³ = 1000.", ["5.7 × 1000", "= 5700"]],
  ["Write 3.08 × 10⁵ as an ordinary number.", 308000, "Move the digits 5 places.", ["Move the digits 5 places", "= 308 000"]],
  ["Write 64 000 in standard form.", "6.4 × 10⁴", "A = 6.4. How many places do the digits move?", ["A = 6.4", "6.4 to 64 000: the digits move 4 places", "6.4 × 10⁴"], SF],
  ["Write 9 000 000 in standard form.", "9 × 10⁶", "A = 9. Count the places.", ["A = 9", "9 × 10⁶"], SF],
  ["Write 70 400 in standard form.", "7.04 × 10⁴", "Keep the zero between 7 and 4: A = 7.04.", ["A = 7.04", "7.04 × 10⁴"], SF],
  ["Write 6.003 × 10⁴ as an ordinary number.", 60030, "Move the digits 4 places.", ["60 030"]],
  ["Light travels about 300 000 km in one second. Write this in standard form.", "3 × 10⁵", "A = 3.", ["A = 3, the digits move 5 places", "3 × 10⁵ km"], { ...SF, u: "km" }],
  ["Write 47 × 10⁶ in standard form.", "4.7 × 10⁷", "47 = 4.7 × 10.", ["47 = 4.7 × 10", "4.7 × 10 × 10⁶", "= 4.7 × 10⁷"], SF],
  ["Write 0.9 × 10⁵ in standard form.", "9 × 10⁴", "0.9 = 9 ÷ 10.", ["0.9 = 9 ÷ 10", "= 9 × 10⁴"], SF],
  ["Write in order, smallest first: ~2.6 × 10⁴~, ~31 000~, ~8.5 × 10³~, ~2.65 × 10⁴~", ORD([8500, 26000, 26500, 31000]), "Write them all in the same form first.", ["31 000 = 3.1 × 10⁴", "8.5 × 10³, 2.6 × 10⁴, 2.65 × 10⁴, 31 000"]]
];
NOTES.M719.g = [["In standard form, A × 10ⁿ, A must be at least [?1] and less than [?10].", "So 52 000 = [?5.2] × 10⁴."], null, "A has one digit before the decimal point."];
NOTES.M678.t = [
  ["Write 0.007 in standard form.", "7 × 10⁻³", "A = 7. The power is negative for small numbers.", ["A = 7, the digits move 3 places", "7 × 10⁻³"], SF],
  ["Write 0.00045 in standard form.", "4.5 × 10⁻⁴", "A = 4.5.", ["A = 4.5, the digits move 4 places", "4.5 × 10⁻⁴"], SF],
  ["Write 0.0308 in standard form.", "3.08 × 10⁻²", "A = 3.08.", ["A = 3.08, the digits move 2 places", "3.08 × 10⁻²"], SF],
  ["Write 6 × 10⁻⁵ as an ordinary number.", 0.00006, "Move the digits 5 places to the right.", ["0.00006"]],
  ["Write 9.3 × 10⁻² as an ordinary number.", 0.093, "Move the digits 2 places.", ["0.093"]],
  ["Write 1.72 × 10⁻⁴ as an ordinary number.", 0.000172, "Move the digits 4 places.", ["0.000172"]],
  ["A virus is 0.00000018 m wide. Write this in standard form.", "1.8 × 10⁻⁷", "A = 1.8.", ["A = 1.8, the digits move 7 places", "1.8 × 10⁻⁷ m"], { ...SF, u: "m" }],
  ["A speck of dust has a mass of 5.2 × 10⁻³ g. Write this as an ordinary number.", 0.0052, "Move the digits 3 places.", ["0.0052 g"], { u: "g" }],
  ["Write in order, smallest first: ~6.2 × 10⁻⁴~, ~0.003~, ~5.8 × 10⁻³~, ~6 × 10⁻⁴~", ORD([0.0006, 0.00062, 0.003, 0.0058]), "Write them all in the same form first.", ["0.003 = 3 × 10⁻³", "6 × 10⁻⁴, 6.2 × 10⁻⁴, 0.003, 5.8 × 10⁻³"]]
];
NOTES.M678.g = [["Small numbers have a [?negative] power of 10.", "0.0006 = 6 × 10[?⁻⁴|^-4|-4]"], ["negative", "positive", "⁻⁴"]];
})();
