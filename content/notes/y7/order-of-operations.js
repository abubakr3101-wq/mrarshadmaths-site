// Year 7 Autumn: Order of operations. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;

// ---------- M135 Calculating with roots and powers ----------
NOTES.M135 = {
  notes: [
    { h: "Index form" },
    { p: "A **power** (or index) tells you how many times to multiply a number by itself." },
    { ex: { q: "Write 5 × 5 × 5 in index form.", w: ["5 is multiplied 3 times", "**5³** (\"5 cubed\")"] } },
    { h: "Calculating powers" },
    { ex: { q: "Calculate 7², 2³ and 19¹.", w: ["7² = 7 × 7 = **49**", "2³ = 2 × 2 × 2 = **8**", "19¹ = **19** (a power of 1 leaves the number as it is)"] } },
    { h: "Squaring a negative number" },
    { ex: { q: "Work out the value of (−11)².", w: ["(−11)² = −11 × −11", "Same signs: **121**"] } },
    { h: "Square roots and cube roots" },
    { p: "The **square root** √ undoes squaring. The **cube root** undoes cubing." },
    { ex: { q: "Calculate √49 and the cube root of 64.", w: ["7 × 7 = 49, so √49 = **7**", "4 × 4 × 4 = 64, so the cube root of 64 is **4**"] } },
    { tip: "5³ means 5 × 5 × 5 = 125, not 5 × 3 = 15." }
  ],
  sheet: {
    title: "Roots and Powers",
    intro: "A power tells you how many times to multiply the number by itself.",
    toolkit: ["4² = 4 × 4 = 16      2³ = 2 × 2 × 2 = 8", "√16 = 4      cube root of 8 = 2"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "4²", a: "16" },
        { q: "9²", a: "81" },
        { q: "3³", a: "27" },
        { q: "10³", a: "1000" },
        { q: "8¹", a: "8" },
        { q: "√36", a: "6" },
        { q: "√100", a: "10" },
        { q: "The cube root of 27", a: "3" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Multiplication", "Index form", "Value"], rows: [
        { cells: ["6 × 6", null, null], ans: [null, "6²", "36"] },
        { cells: ["2 × 2 × 2 × 2", null, null], ans: [null, "2⁴", "16"] },
        { cells: ["5 × 5 × 5", null, null], ans: [null, "5³", "125"] },
        { cells: ["1 × 1 × 1 × 1 × 1", null, null], ans: [null, "1⁵", "1"] },
        { cells: ["12", null, null], ans: [null, "12¹", "12"] }
      ] } },
      { name: "Section C – Negatives and roots", note: "Work out:", cols: 2, qs: [
        { q: "(−7)²", a: "49" },
        { q: "(−13)²", a: "169" },
        { q: "√144", a: "12" },
        { q: "The cube root of 125", a: "5" },
        { q: "The cube root of 1000", a: "10" },
        { q: "√1", a: "1" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Which is bigger, 2⁵ or 5²?", a: "2⁵", w: ["2⁵ = 32", "5² = 25"] },
        { q: "Find a number that goes in the box: ~□² = 64~", a: "8 (or −8)" },
        { q: "Find the number that goes in the box: ~□³ = 216~", a: "6" },
        { q: "Work out 3² + 4².", a: "25" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 5³.", lines: ["5³ = 15"], a: "125", w: ["5³ = 5 × 5 × 5, not 5 × 3"] },
        { q: "Work out √49.", lines: ["√49 = 24.5"], a: "7", w: ["The square root is not half. 7 × 7 = 49"] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out 2¹⁰.", a: "1024" },
      { q: "Find a number less than 100 (but more than 1) that is both a square number and a cube number.", a: "64", w: ["8² = 64 and 4³ = 64"] },
      { q: "Work out √(9 + 16).", a: "5", w: ["√25"] },
      { q: "Show that 1⁵⁰ = 1.", a: "1 × 1 × 1 × ... is always 1" }
    ] }
  }
};

// ---------- M521 Using the correct order of operations ----------
NOTES.M521 = {
  notes: [
    { h: "The order of operations" },
    { key: ["**B**rackets", "**I**ndices (powers and roots)", "**D**ivision and **M**ultiplication, left to right", "**A**ddition and **S**ubtraction, left to right"] },
    { h: "Operations of equal importance" },
    { ex: { q: "Calculate 15 − 4 + 3.", w: ["+ and − are equal, so work left to right", "15 − 4 = 11, then 11 + 3 = **14**"] } },
    { ex: { q: "Work out 18 ÷ 3 × 2.", w: ["÷ and × are equal, so work left to right", "18 ÷ 3 = 6, then 6 × 2 = **12**"] } },
    { h: "Multiplication and division first" },
    { ex: { q: "Calculate 17 − 6 × 2.", w: ["6 × 2 = 12 first", "17 − 12 = **5**"] } },
    { ex: { q: "Calculate 50 − 4 × 5 + 2.", w: ["4 × 5 = 20", "50 − 20 + 2 = **32**"] } },
    { h: "Brackets" },
    { ex: { q: "Calculate 12 − (4 + 8 ÷ 4).", w: ["Inside the brackets, ÷ first: 8 ÷ 4 = 2, then 4 + 2 = 6", "12 − 6 = **6**"] } },
    { h: "Indices" },
    { ex: { q: "Calculate 2 × 4².", w: ["Indices before multiplication: 4² = 16", "2 × 16 = **32**"] } },
    { ex: { q: "Calculate 10 × (1 + 2²)².", w: ["Brackets: 1 + 4 = 5", "Index: 5² = 25", "10 × 25 = **250**"] } },
    { tip: "Multiplication does not always come before division. They are equal: work left to right." }
  ],
  sheet: {
    title: "The Order of Operations",
    intro: "Brackets, Indices, Division and Multiplication, Addition and Subtraction.",
    toolkit: ["B, I, then D and M (left to right), then A and S (left to right)"],
    sections: [
      { name: "Section A – Fluency", note: "Calculate:", cols: true, qs: [
        { q: "20 − 5 + 3", a: "18" },
        { q: "12 ÷ 4 × 3", a: "9" },
        { q: "3 + 4 × 5", a: "23" },
        { q: "18 − 6 ÷ 2", a: "15" },
        { q: "2 × (6 + 4)", a: "20" },
        { q: "(9 − 3) × 5", a: "30" },
        { q: "3 × 2²", a: "12" },
        { q: "5 + 3²", a: "14" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "First step", "Answer"], rows: [
        { cells: ["30 − 4 × 6", null, null], ans: [null, "4 × 6 = 24", "6"] },
        { cells: ["5 × 8 − 12 ÷ 3", null, null], ans: [null, "5 × 8 = 40 and 12 ÷ 3 = 4", "36"] },
        { cells: ["36 ÷ (2 + 7)", null, null], ans: [null, "2 + 7 = 9", "4"] },
        { cells: ["(3 + 2)²", null, null], ans: [null, "3 + 2 = 5", "25"] },
        { cells: ["40 − 3 × 4 + 6", null, null], ans: [null, "3 × 4 = 12", "34"] }
      ] } },
      { name: "Section C – Brackets and indices", note: "Calculate:", cols: 2, qs: [
        { q: "20 − (6 + 12 ÷ 4)", a: "11", w: ["6 + 3 = 9"] },
        { q: "2² + (8 − 5)²", a: "13", w: ["4 + 9"] },
        { q: "4 × (1 + 2)²", a: "36", w: ["4 × 9"] },
        { q: "100 ÷ (2 × 5)²", a: "1", w: ["100 ÷ 100"] },
        { q: "7 + 3 × (10 − 4)", a: "25", w: ["7 + 18"] },
        { q: "(15 − 3) ÷ 4 + 2", a: "5", w: ["12 ÷ 4 = 3"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "Add brackets to make this true: ~2 + 3 × 4 = 20~", a: "(2 + 3) × 4 = 20" },
        { q: "Add brackets to make this true: ~12 − 4 − 2 = 10~", a: "12 − (4 − 2) = 10" },
        { q: "Add brackets to make this true: ~24 ÷ 4 + 2 = 4~", a: "24 ÷ (4 + 2) = 4" },
        { q: "Use 3, 4 and 5 once each, with + and ×, to make 17.", a: "3 × 4 + 5 = 17" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Calculate 10 − 2 × 3.", lines: ["10 − 2 = 8", "8 × 3 = 24"], a: "4", w: ["Multiply first: 2 × 3 = 6", "10 − 6 = 4"] },
        { q: "Calculate 2 × 3².", lines: ["2 × 3 = 6", "6² = 36"], a: "18", w: ["Indices come before multiplication: 3² = 9", "2 × 9 = 18"] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out (2 + 3)² − 2² − 3².", a: "12", w: ["25 − 4 − 9"] },
      { q: "Calculate 5 × (1 + 3²)².", a: "500", w: ["1 + 9 = 10", "10² = 100"] },
      { q: "Calculate (48 ÷ (2 + 6)) × 3 − 4.", a: "14", w: ["48 ÷ 8 = 6", "6 × 3 − 4"] },
      { q: "Show that 3 + 4² is not the same as (3 + 4)².", a: "3 + 4² = 3 + 16 = 19, but (3 + 4)² = 7² = 49" }
    ] }
  }
};

// ---------- M952 Using the commutative laws ----------
NOTES.M952 = {
  notes: [
    { h: "Commutative means order does not matter" },
    { p: "Addition and multiplication are **commutative**: you can swap the numbers round and get the same answer." },
    { key: ["a + b = b + a:  7 + 5 = 5 + 7 = 12", "a × b = b × a:  3 × 8 = 8 × 3 = 24"] },
    { ex: { q: "What number goes in the gap? 38 + 15 = 15 + □", w: ["Addition is commutative", "**38**"] } },
    { h: "Multiplication grids" },
    { p: "In a multiplication grid, 3 × 7 and 7 × 3 give the same answer, so you only need to work out half the grid." },
    { table: { head: ["×", "3", "7"], rows: [["3", "9", "21"], ["7", "21", "49"]] } },
    { h: "Subtraction and division are not commutative" },
    { ex: { q: "Work out 9 − 3 and 3 − 9. Are they the same?", w: ["9 − 3 = 6", "3 − 9 = −6", "**No**, so subtraction is not commutative"] } },
    { ex: { q: "Given that 4 ÷ 100 = 0.04, is 4 ÷ 100 = 100 ÷ 4?", w: ["100 ÷ 4 = 25", "**No**, so division is not commutative"] } },
    { tip: "Only swap the order for + and ×. Swapping changes the answer for − and ÷." }
  ],
  sheet: {
    title: "The Commutative Laws",
    intro: "Commutative: you can swap the order.",
    toolkit: ["a + b = b + a      a × b = b × a", "a − b ≠ b − a      a ÷ b ≠ b ÷ a"],
    sections: [
      { name: "Section A – Fluency", note: "What number goes in the box?", cols: 2, qs: [
        { q: "~23 + 45 = 45 + □~", a: "23" },
        { q: "~□ + 17 = 17 + 9~", a: "9" },
        { q: "~6 × 8 = 8 × □~", a: "6" },
        { q: "~12 × □ = 7 × 12~", a: "7" },
        { q: "~3.5 + 1.2 = 1.2 + □~", a: "3.5" },
        { q: "~□ × 25 = 25 × 4~", a: "4" }
      ] },
      { name: "Section B – Complete the grid", note: "Use 3 × 7 = 7 × 3 and so on to save work.", table: { head: ["×", "3", "7", "9"], rows: [
        { cells: ["3", null, null, null], ans: [null, "9", "21", "27"] },
        { cells: ["7", null, null, null], ans: [null, "21", "49", "63"] },
        { cells: ["9", null, null, null], ans: [null, "27", "63", "81"] }
      ] } },
      { name: "Section C – True or false?", note: "Work out both sides. Write true or false.", qs: [
        { q: "~10 − 4 = 4 − 10~", a: "False", w: ["10 − 4 = 6, 4 − 10 = −6"] },
        { q: "~20 ÷ 5 = 5 ÷ 20~", a: "False", w: ["20 ÷ 5 = 4, 5 ÷ 20 = 0.25"] },
        { q: "~6 × 9 = 9 × 6~", a: "True", w: ["Both are 54"] },
        { q: "Which two operations are commutative?", a: "Addition and multiplication" }
      ] },
      { name: "Section D – Using the laws", qs: [
        { q: "Use 4 × 25 = 100 to work out 25 × 7 × 4.", a: "700", w: ["25 × 4 × 7 = 100 × 7"] },
        { q: "Work out 2 × 37 × 5 by changing the order.", a: "370", w: ["2 × 5 × 37 = 10 × 37"] },
        { q: "Given that 8 − 3 = 5, what is 3 − 8?", a: "−5" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake.", qs: [
        { q: "Work out 3 ÷ 12.", lines: ["12 ÷ 3 = 4, so 3 ÷ 12 = 4"], a: "3 ÷ 12 = 0.25", w: ["Division is not commutative: swapping changes the answer"] },
        { q: "Work out 2 − 7.", lines: ["7 − 2 = 5, and order does not matter", "so 2 − 7 = 5"], a: "−5", w: ["Subtraction is not commutative"] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out 17 + 46 + 3 in the easiest order.", a: "66", w: ["17 + 3 = 20, then 20 + 46"] },
      { q: "Work out 5 × 13 × 2 in the easiest order.", a: "130", w: ["5 × 2 = 10, then 10 × 13"] },
      { q: "Find two numbers a and b where a − b = b − a.", a: "Any two equal numbers, for example 4 − 4 = 0" },
      { q: "Is 2 + 3 × 4 equal to 4 × 3 + 2? Explain.", a: "Yes. Both are 14: 3 × 4 = 4 × 3, and 2 + 12 = 12 + 2" }
    ] }
  }
};

// ---------- M409 Using the associative laws ----------
NOTES.M409 = {
  notes: [
    { h: "Associative means grouping does not matter" },
    { p: "For addition and multiplication, you can choose which pair to work out first. Brackets show which pair is done first." },
    { ex: { q: "Work out 5 + 8 + 9 in two different ways.", w: ["(5 + 8) + 9 = 13 + 9 = **22**", "5 + (8 + 9) = 5 + 17 = **22**"] } },
    { ex: { q: "Work out 7 × 4 × 25.", w: ["7 × (4 × 25) = 7 × 100", "**700**"] } },
    { h: "Subtraction is not associative" },
    { ex: { q: "Calculate (60 − 12) − 3 and 60 − (12 − 3).", w: ["(60 − 12) − 3 = 48 − 3 = **45**", "60 − (12 − 3) = 60 − 9 = **51**", "Different answers"] } },
    { h: "Division is not associative" },
    { ex: { q: "Calculate 32 ÷ (8 ÷ 2) and (32 ÷ 8) ÷ 2.", w: ["32 ÷ (8 ÷ 2) = 32 ÷ 4 = **8**", "(32 ÷ 8) ÷ 2 = 4 ÷ 2 = **2**"] } },
    { tip: "With no brackets, do − and ÷ from left to right: 60 − 12 − 3 = 45." }
  ],
  sheet: {
    title: "The Associative Laws",
    intro: "Associative: you can group the numbers either way.",
    toolkit: ["(a + b) + c = a + (b + c)      (a × b) × c = a × (b × c)", "This is not true for − and ÷"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: 2, qs: [
        { q: "(8 + 15) + 5", a: "28" },
        { q: "8 + (15 + 5)", a: "28" },
        { q: "(3 × 4) × 5", a: "60" },
        { q: "3 × (4 × 5)", a: "60" },
        { q: "~(12 + 9) + 1 = 12 + (□ + 1)~", a: "9" },
        { q: "~(4 × 5) × 3 = 4 × (5 × □)~", a: "3" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Answer"], rows: [
        { cells: ["(40 − 10) − 5", null], ans: [null, "25"] },
        { cells: ["40 − (10 − 5)", null], ans: [null, "35"] },
        { cells: ["(48 ÷ 4) ÷ 2", null], ans: [null, "6"] },
        { cells: ["48 ÷ (4 ÷ 2)", null], ans: [null, "24"] },
        { cells: ["(2 × 6) × 5", null], ans: [null, "60"] },
        { cells: ["2 × (6 × 5)", null], ans: [null, "60"] }
      ] } },
      { name: "Section C – Clever grouping", note: "Choose which pair to work out first.", cols: 2, qs: [
        { q: "37 + 48 + 52", a: "137", w: ["37 + (48 + 52) = 37 + 100"] },
        { q: "9 × 4 × 25", a: "900", w: ["9 × (4 × 25) = 9 × 100"] },
        { q: "19 × 5 × 2", a: "190", w: ["19 × (5 × 2)"] },
        { q: "2.5 + 6.8 + 3.2", a: "12.5", w: ["2.5 + (6.8 + 3.2) = 2.5 + 10"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Find the missing number: ~(7 × □) × 5 = 7 × (2 × 5)~", a: "2" },
        { q: "Is (20 − 8) − 2 the same as 20 − (8 − 2)? Show your working.", a: "No", w: ["(20 − 8) − 2 = 10", "20 − (8 − 2) = 14"] },
        { q: "Work out (100 ÷ 10) ÷ 2 and 100 ÷ (10 ÷ 2).", a: "5 and 20" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Calculate 60 − 12 − 3.", lines: ["12 − 3 = 9", "60 − 9 = 51"], a: "45", w: ["Subtraction is not associative. Work left to right: 60 − 12 = 48, 48 − 3 = 45"] },
        { q: "Calculate 24 ÷ 4 ÷ 2.", lines: ["4 ÷ 2 = 2", "24 ÷ 2 = 12"], a: "3", w: ["Work left to right: 24 ÷ 4 = 6, 6 ÷ 2 = 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out 25 × 13 × 4.", a: "1300", w: ["(25 × 4) × 13"] },
      { q: "Work out 1.25 × 7 × 8.", a: "70", w: ["(1.25 × 8) × 7 = 10 × 7"] },
      { q: "Find a value of c that makes (10 − 4) − c = 10 − (4 − c) true.", a: "c = 0" },
      { q: "Show that (2 × 3) × 4 = 2 × (3 × 4).", a: "(2 × 3) × 4 = 6 × 4 = 24, and 2 × (3 × 4) = 2 × 12 = 24" }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M135.t = [
  ["Write 7 × 7 × 7 × 7 in index form.", "7⁴|7^4", "How many times is 7 multiplied?", ["7 is multiplied 4 times", "7⁴"], { keys: ["pow"] }],
  ["Calculate:", [["a) 6²", 36], ["b) 4³", 64], ["c) 23¹", 23]], "6² = 6 × 6.  4³ = 4 × 4 × 4.  A power of 1 leaves the number as it is.", ["6² = 6 × 6 = **36**", "4³ = 4 × 4 × 4 = **64**", "23¹ = **23**"]],
  ["Work out the value of (−9)².", 81, "(−9)² means −9 × −9. Same signs give a positive answer.", ["(−9)² = −9 × −9", "81"]],
  ["Calculate:", [["a) √81", 9], ["b) the cube root of 27", 3]], "Which number times itself makes 81? Which number × itself × itself makes 27?", ["9 × 9 = 81, so √81 = **9**", "3 × 3 × 3 = 27, so the cube root of 27 is **3**"]]
];
NOTES.M135.g = [["4³ means 4 × 4 × [?4], which equals [?64].", "The square root of 100 is [?10].", "Any number to the power 1 is [?itself|the same number]."], ["4", "3", "10", "itself"]];
NOTES.M521.t = [
  ["Calculate 20 − 7 + 4.", 17, "+ and − are equal, so work left to right.", ["20 − 7 = 13", "13 + 4 = 17"]],
  ["Work out 24 ÷ 4 × 3.", 18, "÷ and × are equal, so work left to right.", ["24 ÷ 4 = 6", "6 × 3 = 18"]],
  ["Calculate 23 − 4 × 5.", 3, "Multiply before you subtract.", ["4 × 5 = 20", "23 − 20 = 3"]],
  ["Calculate 40 − 6 × 3 + 5.", 27, "Do 6 × 3 first, then work left to right.", ["6 × 3 = 18", "40 − 18 + 5 = 27"]],
  ["Calculate 15 − (2 + 12 ÷ 3).", 9, "Inside the brackets, divide first: 12 ÷ 3 = 4.", ["12 ÷ 3 = 4, then 2 + 4 = 6", "15 − 6 = 9"]],
  ["Calculate 3 × 5².", 75, "Indices come before multiplication.", ["5² = 25", "3 × 25 = 75"]],
  ["Calculate 2 × (3 + 1²)².", 32, "Brackets first: 3 + 1 = 4. Then square, then multiply.", ["Brackets: 3 + 1 = 4", "Index: 4² = 16", "2 × 16 = 32"]]
];
NOTES.M521.g = [["The order is: Brackets, [?Indices], Division and Multiplication, Addition and Subtraction.", "Division and multiplication are equal, so work from [?left] to right.", "4 + 3 × 2 = [?10]"], ["Indices", "left", "right", "14"]];
NOTES.M952.t = [
  ["What number goes in the gap? 27 + 46 = 46 + □", 27, "Addition is commutative: you can swap the order.", ["Addition is commutative", "27"]],
  ["Work out 10 − 4 and 4 − 10.", [["10 − 4", 6], ["4 − 10", -6], ["Are they the same?", { pick: ["Yes", "No"], i: 1 }]], "Subtract each way round.", ["10 − 4 = **6**", "4 − 10 = **−6**", "**No**, so subtraction is not commutative"]],
  ["Given that 5 ÷ 10 = 0.5, is 5 ÷ 10 = 10 ÷ 5?", { pick: ["Yes", "No"], i: 1 }, "Work out 10 ÷ 5.", ["10 ÷ 5 = 2, which is not 0.5", "No, so division is not commutative"]]
];
NOTES.M952.g = [["Addition and [?multiplication] are commutative: you can swap the order.", "Subtraction and division are [?not] commutative.", "6 × 9 = 9 × [?6]"], ["multiplication", "subtraction", "not", "6"]];
NOTES.M409.t = [
  ["Work out 6 + 7 + 3 in two different ways.", [["(6 + 7) + 3", 16], ["6 + (7 + 3)", 16]], "Do the brackets first each time.", ["(6 + 7) + 3 = 13 + 3 = **16**", "6 + (7 + 3) = 6 + 10 = **16**"]],
  ["Work out 9 × 5 × 20.", 900, "Do 5 × 20 first: it makes 100.", ["9 × (5 × 20) = 9 × 100", "900"]],
  ["Calculate:", [["a) (40 − 15) − 5", 20], ["b) 40 − (15 − 5)", 30]], "Do the brackets first each time.", ["(40 − 15) − 5 = 25 − 5 = **20**", "40 − (15 − 5) = 40 − 10 = **30**"]],
  ["Calculate:", [["a) 48 ÷ (12 ÷ 2)", 8], ["b) (48 ÷ 12) ÷ 2", 2]], "Do the brackets first each time.", ["48 ÷ (12 ÷ 2) = 48 ÷ 6 = **8**", "(48 ÷ 12) ÷ 2 = 4 ÷ 2 = **2**"]]
];
NOTES.M409.g = [["For + and ×, where you put the brackets [?does not matter|doesn't matter].", "(20 − 8) − 2 = [?10] but 20 − (8 − 2) = [?14]."], ["does not matter", "matters"]];
})();
