// Year 7 Autumn: Dividing. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { busStop } = window.Y7D;

// ---------- M462 Dividing numbers into equal groups ----------
NOTES.M462 = {
  notes: [
    { h: "Division and times tables" },
    { p: "Division is the inverse of multiplication. \"How many times does 7 divide into 56?\" means 56 ÷ 7." },
    { ex: { q: "How many times does 7 divide into 56?", w: ["7 × 8 = 56", "**8**"] } },
    { h: "Equal groups with a remainder" },
    { ex: { q: "4 friends share 17 sweets equally. How many does each get? How many are left over?", w: ["4 × 4 = 16, and 4 × 5 = 20 is too many", "Each friend gets **4**", "17 − 16 = **1** left over"] } },
    { h: "Using a times table you can build" },
    { ex: { q: "Use the 13 times table to work out 91 ÷ 13.", table: { head: ["× 1", "× 2", "× 3", "× 4", "× 5", "× 6", "× 7"], rows: [["13", "26", "39", "52", "65", "78", "91"]] }, w: ["Keep adding 13 until you reach 91", "91 = 13 × 7, so 91 ÷ 13 = **7**"] } },
    { tip: "The remainder must always be smaller than the number you divide by." }
  ],
  sheet: {
    title: "Dividing into Equal Groups",
    intro: "Use your times tables.",
    toolkit: ["56 ÷ 7 = 8 because 7 × 8 = 56", "17 ÷ 4 = 4 remainder 1"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "42 ÷ 6", a: "7" },
        { q: "63 ÷ 9", a: "7" },
        { q: "48 ÷ 8", a: "6" },
        { q: "72 ÷ 12", a: "6" },
        { q: "56 ÷ 7", a: "8" },
        { q: "81 ÷ 9", a: "9" },
        { q: "36 ÷ 4", a: "9" },
        { q: "99 ÷ 11", a: "9" }
      ] },
      { name: "Section B – Complete the table", note: "Share the items equally between the groups.", table: { head: ["Items", "Groups", "Each group gets", "Left over"], rows: [
        { cells: ["17", "3", null, null], ans: [null, null, "5", "2"] },
        { cells: ["25", "4", null, null], ans: [null, null, "6", "1"] },
        { cells: ["38", "5", null, null], ans: [null, null, "7", "3"] },
        { cells: ["50", "6", null, null], ans: [null, null, "8", "2"] },
        { cells: ["45", "7", null, null], ans: [null, null, "6", "3"] }
      ] } },
      { name: "Section C – Related calculations", qs: [
        { q: "Use the 15 times table to work out 105 ÷ 15.", a: "7", w: ["15, 30, 45, 60, 75, 90, 105"] },
        { q: "Given that 16 × 7 = 112, work out 112 ÷ 16.", a: "7" },
        { q: "Given that 23 × 6 = 138, work out 138 ÷ 6.", a: "23" },
        { q: "Use the 12 times table to work out 132 ÷ 12.", a: "11" }
      ] },
      { name: "Section D – Applied", qs: [
        { q: "29 children are put into teams of 4. How many full teams are there? How many children are left over?", a: "7 teams, 1 left over" },
        { q: "Eggs are packed in boxes of 6. How many boxes can be filled with 50 eggs?", a: "8 boxes", w: ["50 ÷ 6 = 8 remainder 2"] },
        { q: "How many 7s are there in 70?", a: "10" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "22 sweets are shared between 5 people. How many each, and how many left over?", lines: ["22 ÷ 5 = 4 remainder 1"], a: "4 each, 2 left over", w: ["5 × 4 = 20, and 22 − 20 = 2"] },
        { q: "How many times does 8 divide into 56?", lines: ["8 × 56 = 448"], a: "7", w: ["This is a division, not a multiplication: 56 ÷ 8"] }
      ] }
    ],
    ext: { qs: [
      { q: "A number is divided by 7. The answer is 8 remainder 3. What is the number?", a: "59", w: ["7 × 8 + 3"] },
      { q: "Given that 17 × 13 = 221, work out 221 ÷ 17.", a: "13" },
      { q: "Find the smallest number bigger than 1 that leaves a remainder of 1 when divided by 2, by 3 and by 4.", a: "13", w: ["12 is the smallest number that 2, 3 and 4 all divide into", "12 + 1"] },
      { q: "100 sweets are shared equally between 9 people. How many does each person get, and how many are left over?", a: "11 each, 1 left over" }
    ] }
  }
};

// ---------- M354 Using a written method to divide integers ----------
NOTES.M354 = {
  notes: [
    { h: "Short division" },
    { p: "Divide each digit in turn, from the left. Write each answer digit above. If there is a remainder, carry it to the next digit." },
    { ex: { q: "Work out 884 ÷ 4.", svg: busStop({ d: "4", n: "884", q: "221" }, "Short division: 884 divided by 4 equals 221."), w: ["8 ÷ 4 = 2,  8 ÷ 4 = 2,  4 ÷ 4 = 1", "**221**"] } },
    { h: "Carrying a remainder" },
    { ex: { q: "Work out 42 ÷ 3.", svg: busStop({ d: "3", n: "42", q: "14", carry: { 1: "1" } }, "Short division: 42 divided by 3 equals 14, with 1 carried."), w: ["4 ÷ 3 = 1 remainder 1. Carry the 1", "12 ÷ 3 = 4", "**14**"] } },
    { ex: { q: "Work out 744 ÷ 3.", svg: busStop({ d: "3", n: "744", q: "248", carry: { 1: "1", 2: "2" } }, "Short division: 744 divided by 3 equals 248."), w: ["7 ÷ 3 = 2 r 1", "14 ÷ 3 = 4 r 2", "24 ÷ 3 = 8", "**248**"] } },
    { h: "When the first digit does not divide" },
    { ex: { q: "188 seeds are shared equally between 4 flower beds. How many in each bed?", svg: busStop({ d: "4", n: "188", q: "047", carry: { 1: "1", 2: "2" } }, "Short division: 188 divided by 4 equals 47."), w: ["1 ÷ 4 = 0 r 1", "18 ÷ 4 = 4 r 2", "28 ÷ 4 = 7", "**47 seeds**"] } },
    { h: "Dividing by a bigger number" },
    { ex: { q: "Work out 5880 ÷ 15.", svg: busStop({ d: "15", n: "5880", q: " 392", carry: { 2: "13", 3: "3" } }, "Short division: 5880 divided by 15 equals 392."), w: ["Write some of the 15 times table: 15, 30, 45, 60, 75, 90, 105, 120, 135", "58 ÷ 15 = 3 r 13", "138 ÷ 15 = 9 r 3", "30 ÷ 15 = 2", "**392**"] } },
    { tip: "Keep the place values: 618 ÷ 3 = 206. If a digit does not divide, write 0 in the answer." }
  ],
  sheet: {
    title: "Written Division",
    intro: "Use short division. Show your carries.",
    toolkit: ["Divide each digit from the left", "Carry the remainder in front of the next digit"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "486 ÷ 2", a: "243" },
        { q: "936 ÷ 3", a: "312" },
        { q: "72 ÷ 4", a: "18" },
        { q: "96 ÷ 6", a: "16" },
        { q: "85 ÷ 5", a: "17" },
        { q: "576 ÷ 4", a: "144" },
        { q: "735 ÷ 5", a: "147" },
        { q: "952 ÷ 7", a: "136" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Answer"], rows: [
        { cells: ["168 ÷ 3", null], ans: [null, "56"] },
        { cells: ["245 ÷ 7", null], ans: [null, "35"] },
        { cells: ["384 ÷ 6", null], ans: [null, "64"] },
        { cells: ["516 ÷ 4", null], ans: [null, "129"] },
        { cells: ["1395 ÷ 5", null], ans: [null, "279"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "174 seeds are shared equally between 3 flower beds. How many are in each bed?", a: "58" },
        { q: "312 pupils are put into 8 equal classes. How many pupils are in each class?", a: "39" },
        { q: "£456 is shared equally by 6 people. How much does each get?", a: "£76" },
        { q: "A 245 cm ribbon is cut into 7 equal pieces. How long is each piece?", a: "35 cm" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Work out 4130 ÷ 14.", a: "295" },
        { q: "Work out 2856 ÷ 12.", a: "238" },
        { q: "Find the missing number: ~□ × 6 = 834~", a: "139" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 618 ÷ 3.", lines: ["618 ÷ 3 = 26"], a: "206", w: ["1 ÷ 3 does not go, so a 0 must be written in the tens place"] },
        { q: "Work out 512 ÷ 4.", lines: ["5 ÷ 4 = 1 r 1", "1 ÷ 4 = 0 r 1", "2 ÷ 4 = 0 r 2", "Answer: 100"], a: "128", w: ["The remainders were not carried", "5 ÷ 4 = 1 r 1, 11 ÷ 4 = 2 r 3, 32 ÷ 4 = 8"] }
      ] }
    ],
    ext: { qs: [
      { q: "9 friends share £2142 equally. How much does each get?", a: "£238" },
      { q: "A number multiplied by 8 is 1000. What is the number?", a: "125" },
      { q: "Work out 1001 ÷ 7, then divide your answer by 11.", a: "13", w: ["1001 ÷ 7 = 143", "143 ÷ 11 = 13"] },
      { q: "Work out 7560 ÷ 18.", a: "420" }
    ] }
  }
};

// ---------- M873 Dividing with a remainder ----------
NOTES.M873 = {
  notes: [
    { h: "Remainders" },
    { ex: { q: "A teacher has 49 pens. He puts them into sets of 6. How many pens are left over?", w: ["6 × 8 = 48", "49 − 48 = **1 pen** left over"] } },
    { h: "Written division with a remainder" },
    { ex: { q: "Work out 385 ÷ 3. Give your answer as a whole number and a remainder.", svg: busStop({ d: "3", n: "385", q: "128", carry: { 2: "2" } }, "Short division: 385 divided by 3 equals 128 remainder 1."), w: ["3 ÷ 3 = 1", "8 ÷ 3 = 2 r 2", "25 ÷ 3 = 8 r 1", "**128 remainder 1**"] } },
    { h: "What does the remainder mean?" },
    { p: "In a real problem, decide whether to round **up** or **down**." },
    { ex: { q: "Gemma needs 460 balloons. Balloons come in packs of 8. What is the smallest number of packs she needs?", w: ["460 ÷ 8 = 57 remainder 4", "57 packs is only 456 balloons, which is not enough", "Round up: **58 packs**"] } },
    { ex: { q: "Boxes hold 8 cakes. How many boxes can be filled with 460 cakes?", w: ["460 ÷ 8 = 57 remainder 4", "The last 4 cakes do not fill a box", "Round down: **57 boxes**"] } },
    { tip: "\"How many do you need?\" usually means round up. \"How many full ...?\" means round down." }
  ],
  sheet: {
    title: "Dividing with Remainders",
    intro: "Think about what the remainder means.",
    toolkit: ["59 ÷ 7 = 8 remainder 3 (because 7 × 8 = 56)", "Need enough: round up.  Full groups: round down"],
    sections: [
      { name: "Section A – Fluency", note: "Give each answer as a whole number and a remainder.", cols: true, qs: [
        { q: "23 ÷ 4", a: "5 r 3" },
        { q: "47 ÷ 6", a: "7 r 5" },
        { q: "59 ÷ 7", a: "8 r 3" },
        { q: "80 ÷ 9", a: "8 r 8" },
        { q: "137 ÷ 5", a: "27 r 2" },
        { q: "254 ÷ 3", a: "84 r 2" },
        { q: "509 ÷ 4", a: "127 r 1" },
        { q: "1000 ÷ 7", a: "142 r 6" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Problem", "Division", "Answer"], rows: [
        { cells: ["75 people sit in rows of 8. How many full rows?", null, null], ans: [null, "75 ÷ 8 = 9 r 3", "9 rows"] },
        { cells: ["75 people travel in cars that take 4. How many cars are needed?", null, null], ans: [null, "75 ÷ 4 = 18 r 3", "19 cars"] },
        { cells: ["Boxes hold 12 eggs. How many full boxes from 100 eggs?", null, null], ans: [null, "100 ÷ 12 = 8 r 4", "8 boxes"] },
        { cells: ["Tables seat 6. How many tables for 100 guests?", null, null], ans: [null, "100 ÷ 6 = 16 r 4", "17 tables"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A teacher has 53 pens. She puts them into sets of 5. How many pens are left over?", a: "3" },
        { q: "Harrison needs 580 balloons. They come in packs of 9. What is the smallest number of packs he needs?", a: "65", w: ["580 ÷ 9 = 64 r 4", "Round up"] },
        { q: "£250 is shared between 7 people in whole pounds. How much is left over?", a: "£5", w: ["250 ÷ 7 = 35 r 5"] },
        { q: "A bus holds 52 pupils. How many buses are needed for 315 pupils?", a: "7", w: ["315 ÷ 52 = 6 r 3"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "A number divided by 6 gives 23 remainder 4. What is the number?", a: "142", w: ["6 × 23 + 4"] },
        { q: "What is the remainder when 1000 is divided by 9?", a: "1", w: ["9 × 111 = 999"] },
        { q: "Boxes hold 24 cans. There are 500 cans. How many more cans are needed to fill one more box?", a: "4", w: ["500 ÷ 24 = 20 r 20", "24 − 20"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Balloons come in packs of 9. How many packs are needed for 580 balloons?", lines: ["580 ÷ 9 = 64 r 4", "64 packs"], a: "65 packs", w: ["64 packs is only 576 balloons. Round up"] },
        { q: "Work out 385 ÷ 3.", lines: ["385 ÷ 3 = 127 r 4"], a: "128 r 1", w: ["The remainder 4 is bigger than 3, so 3 more fits in"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find a number between 40 and 60 that leaves a remainder of 2 when divided by 3 and when divided by 4.", a: "50", w: ["48 is divisible by 3 and 4", "48 + 2"] },
      { q: "How many whole days and hours are there in 1000 hours?", a: "41 days and 16 hours", w: ["1000 ÷ 24 = 41 r 16"] },
      { q: "Ice creams cost £3. How many can you buy with £50, and how much change do you get?", a: "16 ice creams, £2 change" },
      { q: "Explain why 7 cars are needed for 25 people if each car takes 4 people.", a: "25 ÷ 4 = 6 r 1. 6 cars take 24, so 1 person needs a 7th car" }
    ] }
  }
};

// ---------- M262 Dividing by integers to get a decimal answer ----------
NOTES.M262 = {
  notes: [
    { h: "Dividing a decimal" },
    { p: "Use short division. Put the decimal point in the answer straight above the decimal point in the question." },
    { ex: { q: "Calculate 47.1 ÷ 3.", svg: busStop({ d: "3", n: "47.1", q: "15.7", carry: { 1: "1", 3: "2" } }, "Short division: 47.1 divided by 3 equals 15.7."), w: ["4 ÷ 3 = 1 r 1,  17 ÷ 3 = 5 r 2,  21 ÷ 3 = 7", "**15.7**"] } },
    { h: "When the first digit does not divide" },
    { ex: { q: "Work out 142.8 ÷ 3.", w: ["1 ÷ 3 = 0 r 1,  14 ÷ 3 = 4 r 2,  22 ÷ 3 = 7 r 1,  18 ÷ 3 = 6", "**47.6**"] } },
    { ex: { q: "A rope is 215.04 m long. It is cut into 4 equal pieces. How long is each piece?", w: ["215.04 ÷ 4", "2 ÷ 4 = 0 r 2,  21 ÷ 4 = 5 r 1,  15 ÷ 4 = 3 r 3,  30 ÷ 4 = 7 r 2,  24 ÷ 4 = 6", "**53.76 m**"] } },
    { h: "Getting a decimal answer" },
    { p: "If there is a remainder at the end, put a decimal point and zeros on the number and keep dividing." },
    { ex: { q: "Work out 33 ÷ 4.", svg: busStop({ d: "4", n: "33.00", q: "08.25", carry: { 1: "3", 3: "1", 4: "2" } }, "Short division: 33.00 divided by 4 equals 8.25."), w: ["33 ÷ 4 = 8 r 1", "Write 33 as 33.00 and carry on: 10 ÷ 4 = 2 r 2,  20 ÷ 4 = 5", "**8.25**"] } },
    { ex: { q: "Work out 31.8 ÷ 12.", w: ["3 ÷ 12 = 0 r 3,  31 ÷ 12 = 2 r 7,  78 ÷ 12 = 6 r 6", "Add a zero: 60 ÷ 12 = 5", "**2.65**"] } },
    { tip: "Never write a remainder after a decimal point. Add zeros and keep dividing instead." }
  ],
  sheet: {
    title: "Division with Decimal Answers",
    intro: "Line up the decimal points. Add zeros if you need to.",
    toolkit: ["Decimal point in the answer goes above the decimal point in the question", "27 = 27.00: add zeros and keep dividing"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "8.4 ÷ 2", a: "4.2" },
        { q: "9.6 ÷ 3", a: "3.2" },
        { q: "15.5 ÷ 5", a: "3.1" },
        { q: "25.2 ÷ 4", a: "6.3" },
        { q: "4.8 ÷ 6", a: "0.8" },
        { q: "2.94 ÷ 7", a: "0.42" },
        { q: "17 ÷ 4", a: "4.25" },
        { q: "23 ÷ 5", a: "4.6" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Answer"], rows: [
        { cells: ["56.4 ÷ 4", null], ans: [null, "14.1"] },
        { cells: ["132.6 ÷ 6", null], ans: [null, "22.1"] },
        { cells: ["9 ÷ 8", null], ans: [null, "1.125"] },
        { cells: ["45 ÷ 6", null], ans: [null, "7.5"] },
        { cells: ["22.5 ÷ 12", null], ans: [null, "1.875"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A rope is 106.68 m long. It is cut into 7 equal pieces. How long is each piece?", a: "15.24 m" },
        { q: "£38.40 is shared equally by 6 people. How much does each get?", a: "£6.40" },
        { q: "27 kg of rice is put into 4 equal bags. How much is in each bag?", a: "6.75 kg" },
        { q: "A plank 3.15 m long is cut into 5 equal pieces. How long is each piece?", a: "0.63 m" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Work out 41.4 ÷ 12.", a: "3.45" },
        { q: "5 numbers add up to 63. What is their mean?", a: "12.6", w: ["63 ÷ 5"] },
        { q: "Find the missing number: ~□ × 8 = 30~", a: "3.75", w: ["30 ÷ 8"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 7.2 ÷ 8.", lines: ["7.2 ÷ 8 = 9"], a: "0.9", w: ["7 ÷ 8 does not go, so the answer starts 0.  Then 72 tenths ÷ 8 = 9 tenths"] },
        { q: "Work out 27 ÷ 4.", lines: ["27 ÷ 4 = 6 r 3", "= 6.3"], a: "6.75", w: ["A remainder of 3 is not 0.3. Add zeros: 30 ÷ 4 = 7 r 2, 20 ÷ 4 = 5"] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out 100 ÷ 8.", a: "12.5" },
      { q: "Work out 1 ÷ 8.", a: "0.125" },
      { q: "7 pizzas are shared equally between 4 people. How much pizza does each person get?", a: "1.75 pizzas" },
      { q: "Show that 9.6 ÷ 4 = 2.4.", a: "9 ÷ 4 = 2 r 1, 16 ÷ 4 = 4, so 2.4", w: ["Check: 2.4 × 4 = 9.6"] }
    ] }
  }
};

// ---------- M491 Using a written method to divide by decimals ----------
NOTES.M491 = {
  notes: [
    { h: "Dividing by a decimal" },
    { p: "Multiply **both** numbers by 10, 100 or 1000 until you are dividing by a whole number. The answer does not change." },
    { ex: { q: "Work out 42 ÷ 0.03.", w: ["Multiply both by 100: 4200 ÷ 3", "**1400**"] } },
    { h: "A decimal divided by a decimal" },
    { ex: { q: "Work out 3.48 ÷ 0.4.", w: ["Multiply both by 10: 34.8 ÷ 4", "34 ÷ 4 = 8 r 2,  28 ÷ 4 = 7", "**8.7**"] } },
    { h: "Dividing by a decimal bigger than 1" },
    { ex: { q: "Work out 4.74 ÷ 1.2.", w: ["Multiply both by 10: 47.4 ÷ 12", "47 ÷ 12 = 3 r 11,  114 ÷ 12 = 9 r 6,  60 ÷ 12 = 5", "**3.95**"] } },
    { tip: "Dividing by a number less than 1 makes the answer **bigger**: 42 ÷ 0.03 = 1400." }
  ],
  sheet: {
    title: "Dividing by Decimals",
    intro: "Make the number you divide by a whole number first.",
    toolkit: ["Multiply both numbers by the same power of 10", "4.2 ÷ 0.7 = 42 ÷ 7"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "6 ÷ 0.2", a: "30" },
        { q: "12 ÷ 0.3", a: "40" },
        { q: "8 ÷ 0.5", a: "16" },
        { q: "15 ÷ 0.03", a: "500" },
        { q: "2.4 ÷ 0.6", a: "4" },
        { q: "3.6 ÷ 0.4", a: "9" },
        { q: "0.56 ÷ 0.7", a: "0.8" },
        { q: "4.5 ÷ 0.09", a: "50" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Equivalent calculation", "Answer"], rows: [
        { cells: ["7.2 ÷ 0.8", null, null], ans: [null, "72 ÷ 8", "9"] },
        { cells: ["4.8 ÷ 0.06", null, null], ans: [null, "480 ÷ 6", "80"] },
        { cells: ["2.55 ÷ 0.5", null, null], ans: [null, "25.5 ÷ 5", "5.1"] },
        { cells: ["9.36 ÷ 1.2", null, null], ans: [null, "93.6 ÷ 12", "7.8"] },
        { cells: ["0.84 ÷ 0.04", null, null], ans: [null, "84 ÷ 4", "21"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "How many 0.25 kg bags can be filled from 6 kg of sugar?", a: "24", w: ["600 ÷ 25"] },
        { q: "A ribbon 4.2 m long is cut into pieces 0.35 m long. How many pieces are there?", a: "12", w: ["420 ÷ 35"] },
        { q: "Petrol costs £1.50 per litre. Sam spends £42. How many litres does he buy?", a: "28 litres", w: ["420 ÷ 15"] },
        { q: "Work out 5.36 ÷ 0.8.", a: "6.7", w: ["53.6 ÷ 8"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Work out 5.82 ÷ 1.2.", a: "4.85", w: ["58.2 ÷ 12"] },
        { q: "Find the missing number: ~□ × 0.6 = 4.2~", a: "7" },
        { q: "Which is bigger: 3 ÷ 0.5 or 3 × 0.5?", a: "3 ÷ 0.5", w: ["3 ÷ 0.5 = 6", "3 × 0.5 = 1.5"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 4.2 ÷ 0.7.", lines: ["4.2 ÷ 0.7 = 0.6"], a: "6", w: ["Multiply both by 10: 42 ÷ 7 = 6"] },
        { q: "Work out 96 ÷ 0.08.", lines: ["96 ÷ 8 = 12"], a: "1200", w: ["Only one number was changed. Multiply both by 100: 9600 ÷ 8"] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out 0.144 ÷ 0.012.", a: "12", w: ["144 ÷ 12"] },
      { q: "A car uses 0.08 litres of fuel per km. How far can it travel on 36 litres?", a: "450 km", w: ["3600 ÷ 8"] },
      { q: "Work out 1 ÷ 0.125.", a: "8", w: ["1000 ÷ 125"] },
      { q: "Explain why 20 ÷ 0.5 is bigger than 20.", a: "It asks how many halves are in 20. There are 40" }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M462.t = [
  ["How many times does 6 divide into 54?", 9, "Which number times 6 makes 54?", ["6 × 9 = 54", "9"]],
  ["5 friends share 23 sweets equally. How many does each get, and how many are left over?", [["Each gets", 4], ["Left over", 3]], "5 × 4 = 20 and 5 × 5 = 25 is too many.", ["5 × 4 = 20", "Each gets **4**", "23 − 20 = **3** left over"]],
  ["Use the 14 times table to work out 98 ÷ 14.", 7, "Keep adding 14: 14, 28, 42, ...", ["14, 28, 42, 56, 70, 84, 98", "98 = 14 × 7", "7"]]
];
NOTES.M462.g = [["32 ÷ 4 = [?8] because 4 × 8 = 32.", "17 ÷ 5 = 3 remainder [?2].", "The remainder must be [?smaller|less] than the number you divide by."], ["smaller", "bigger", "2", "8"]];
NOTES.M354.t = [
  ["Work out 696 ÷ 3.", 232, "Divide each digit by 3.", ["6 ÷ 3 = 2,  9 ÷ 3 = 3,  6 ÷ 3 = 2", "232"]],
  ["Work out 72 ÷ 4.", 18, "7 ÷ 4 = 1 remainder 3. Carry the 3.", ["7 ÷ 4 = 1 r 3", "32 ÷ 4 = 8", "18"]],
  ["Work out 852 ÷ 3.", 284, "8 ÷ 3 = 2 r 2. Carry the 2.", ["8 ÷ 3 = 2 r 2", "25 ÷ 3 = 8 r 1", "12 ÷ 3 = 4", "284"]],
  ["174 plants are shared equally between 6 gardens. How many in each garden?", 29, "1 ÷ 6 = 0 r 1, so start with 17 ÷ 6.", ["17 ÷ 6 = 2 r 5", "54 ÷ 6 = 9", "29 plants"]],
  ["Work out 4935 ÷ 15.", 329, "Write out some of the 15 times table first.", ["49 ÷ 15 = 3 r 4", "43 ÷ 15 = 2 r 13", "135 ÷ 15 = 9", "329"]]
];
NOTES.M354.g = [["In short division, if a digit doesn't divide exactly, [?carry] the remainder to the next digit.", "If a digit is too small to divide, write [?0|zero] in the answer.", "624 ÷ 3 = [?208]"], ["carry", "borrow", "0"]];
NOTES.M873.t = [
  ["A coach has 58 stickers. She puts them into sets of 7. How many stickers are left over?", 2, "7 × 8 = 56.", ["7 × 8 = 56", "58 − 56 = 2"]],
  ["Work out 467 ÷ 4. Give your answer as a whole number and a remainder.", [["Whole number", 116], ["Remainder", 3]], "4 ÷ 4 = 1, then 6 ÷ 4, then 27 ÷ 4.", ["4 ÷ 4 = 1", "6 ÷ 4 = 1 r 2", "27 ÷ 4 = 6 r 3", "**116 remainder 3**"]],
  ["Sam needs 350 cups. Cups come in packs of 6. What is the smallest number of packs she needs?", 59, "350 ÷ 6 = 58 remainder 2. Is 58 packs enough?", ["350 ÷ 6 = 58 remainder 2", "58 packs is only 348 cups: not enough", "Round up: 59 packs"]],
  ["Egg boxes hold 6 eggs. How many boxes can be filled with 350 eggs?", 58, "350 ÷ 6 = 58 remainder 2. The last 2 eggs don't fill a box.", ["350 ÷ 6 = 58 remainder 2", "Round down: 58 boxes"]]
];
NOTES.M873.g = [["\"What is the smallest number of buses needed?\" means round [?up].", "\"How many full boxes?\" means round [?down].", "25 ÷ 4 = 6 remainder [?1]."], ["up", "down"]];
NOTES.M262.t = [
  ["Calculate 58.4 ÷ 4.", 14.6, "Keep the decimal point in line with the one in 58.4.", ["5 ÷ 4 = 1 r 1,  18 ÷ 4 = 4 r 2,  24 ÷ 4 = 6", "14.6"]],
  ["Work out 163.5 ÷ 5.", 32.7, "1 ÷ 5 = 0 r 1, so start with 16 ÷ 5.", ["16 ÷ 5 = 3 r 1,  13 ÷ 5 = 2 r 3,  35 ÷ 5 = 7", "32.7"]],
  ["A plank is 176.32 cm long. It is cut into 4 equal pieces. How long is each piece?", 44.08, "Work out 176.32 ÷ 4.", ["17 ÷ 4 = 4 r 1,  16 ÷ 4 = 4,  3 ÷ 4 = 0 r 3,  32 ÷ 4 = 8", "44.08 cm"], { u: "cm" }],
  ["Work out 27 ÷ 4.", 6.75, "27 ÷ 4 = 6 r 3. Write 27 as 27.00 and carry on.", ["27 ÷ 4 = 6 r 3", "30 ÷ 4 = 7 r 2,  20 ÷ 4 = 5", "6.75"]],
  ["Work out 40.2 ÷ 12.", 3.35, "40 ÷ 12 = 3 r 4. Carry on with 42 ÷ 12, then add a zero.", ["40 ÷ 12 = 3 r 4", "42 ÷ 12 = 3 r 6", "60 ÷ 12 = 5", "3.35"]]
];
NOTES.M262.g = [["Never write a [?remainder] after a decimal point.", "Instead, add [?zeros|zero|0] and keep dividing.", "9 ÷ 4 = [?2.25]"], ["remainder", "zeros"]];
NOTES.M491.t = [
  ["Work out 36 ÷ 0.04.", 900, "Multiply both numbers by 100: 3600 ÷ 4.", ["3600 ÷ 4", "900"]],
  ["Work out 4.56 ÷ 0.6.", 7.6, "Multiply both numbers by 10: 45.6 ÷ 6.", ["45.6 ÷ 6", "45 ÷ 6 = 7 r 3,  36 ÷ 6 = 6", "7.6"]],
  ["Work out 5.52 ÷ 2.4.", 2.3, "Multiply both numbers by 10: 55.2 ÷ 24.", ["55.2 ÷ 24", "55 ÷ 24 = 2 r 7,  72 ÷ 24 = 3", "2.3"]]
];
NOTES.M491.g = [["To work out 6 ÷ 0.2, multiply both numbers by [?10] to get 60 ÷ 2 = [?30].", "Dividing by a number less than 1 makes the answer [?bigger|larger]."], ["bigger", "smaller", "10", "100"]];
})();
