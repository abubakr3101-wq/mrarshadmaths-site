// Year 7 Spring: Factors, multiples and primes. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { ftree } = window.Y7D;

// ---------- M752 Multiples ----------
NOTES.M752 = {
  notes: [
    { h: "What is a multiple?" },
    { p: "The **multiples** of a number are the answers in its times table. The multiples of 3 are 3, 6, 9, 12, 15, …" },
    { ex: { q: "The first four multiples of 3 are 3, 6, 9, 12. Write down the next three multiples of 3.", w: ["Keep adding 3", "**15, 18 and 21**"] } },
    { ex: { q: "Write down the first four multiples of 7.", w: ["7 × 1, 7 × 2, 7 × 3, 7 × 4", "**7, 14, 21, 28**"] } },
    { ex: { q: "Work out the fifth multiple of 8.", w: ["8 × 5 = **40**"] } },
    { h: "Spotting multiples" },
    { ex: { q: "Which of these are multiples of 4? 7, 1, 16, 4, 19", w: ["Which ones are in the 4 times table?", "**4 and 16**"] } },
    { ex: { q: "Which of these are multiples of 30? 100, 60, 15, 6, 330", w: ["60 = 30 × 2 and 330 = 30 × 11", "**60 and 330**"] } },
    { ex: { q: "Write down all the multiples of 8 between 30 and 50.", w: ["8 × 4 = 32, 8 × 5 = 40, 8 × 6 = 48", "**32, 40 and 48**"] } },
    { tip: "The first multiple of a number is the number itself, not 1." }
  ],
  sheet: {
    title: "Multiples",
    intro: "The multiples of a number are the answers in its times table.",
    toolkit: ["Multiples of 6: 6, 12, 18, 24, 30, …", "The 5th multiple of 6 is 6 × 5 = 30"],
    sections: [
      { name: "Section A – Fluency", cols: 2, qs: [
        { q: "The first four multiples of 5 are 5, 10, 15, 20. Write down the next three.", a: "25, 30, 35" },
        { q: "Write down the first four multiples of 6.", a: "6, 12, 18, 24" },
        { q: "Write down the first four multiples of 9.", a: "9, 18, 27, 36" },
        { q: "Work out the 7th multiple of 4.", a: "28" },
        { q: "Work out the 10th multiple of 12.", a: "120" },
        { q: "Work out the 6th multiple of 11.", a: "66" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Number", "1st multiple", "3rd multiple", "5th multiple", "8th multiple"], rows: [
        { cells: ["3", null, null, null, null], ans: [null, "3", "9", "15", "24"] },
        { cells: ["7", "7", null, "35", null], ans: [null, null, "21", null, "56"] },
        { cells: ["12", null, null, null, null], ans: [null, "12", "36", "60", "96"] },
        { cells: ["25", null, "75", null, null], ans: [null, "25", null, "125", "200"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Which of these are multiples of 6? 18, 24, 32, 42, 54, 60", a: "18, 24, 42, 54, 60" },
        { q: "Which of these are multiples of 25? 45, 100, 150, 225, 320", a: "100, 150, 225" },
        { q: "Write down all the multiples of 7 between 40 and 70.", a: "42, 49, 56, 63" },
        { q: "Pencils are sold in packs of 12. Can you buy exactly 84 pencils? Can you buy exactly 90?", a: "84: yes (7 packs). 90: no", w: ["84 = 12 × 7", "90 is not in the 12 times table"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Write down all the multiples of 15 between 100 and 160.", a: "105, 120, 135, 150" },
        { q: "Is 1000 a multiple of 8? Explain how you know.", a: "Yes, because 8 × 125 = 1000" },
        { q: "The 4th multiple of a number is 52. What is the number? What is its 9th multiple?", a: "13; 117", w: ["52 ÷ 4 = 13", "13 × 9"] },
        { q: "Find a number between 30 and 40 that is a multiple of both 4 and 6.", a: "36" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write down the first four multiples of 5.", lines: ["1, 5, 10, 15"], a: "5, 10, 15, 20", w: ["1 is not a multiple of 5. The first multiple is 5 × 1 = 5"] },
        { q: "Is 3 a multiple of 12?", lines: ["Yes, because 12 ÷ 3 = 4"], a: "No", w: ["It is the other way round: 12 is a multiple of 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "How many multiples of 9 are there between 1 and 100?", a: "11", w: ["9, 18, …, 99", "99 = 9 × 11"] },
      { q: "What is the smallest multiple of 7 that is greater than 200?", a: "203", w: ["7 × 28 = 196", "7 × 29 = 203"] },
      { q: "I am a multiple of 6 and a multiple of 9. I am between 50 and 60. What number am I?", a: "54" },
      { q: "Work out the sum of the first five multiples of 4.", a: "60", w: ["4 + 8 + 12 + 16 + 20"] }
    ] }
  }
};

// ---------- M227 Finding the lowest common multiple (LCM) ----------
NOTES.M227 = {
  notes: [
    { h: "Common multiples" },
    { p: "A **common multiple** is in the times tables of both numbers. The **lowest common multiple (LCM)** is the smallest one." },
    { ex: { q: "Find the LCM of 4 and 6.", w: ["Multiples of 4: 4, 8, **12**, 16, …", "Multiples of 6: 6, **12**, 18, …", "LCM = **12**"] } },
    { ex: { q: "Find the LCM of 20 and 35.", w: ["List the multiples of the bigger number: 35, 70, 105, 140", "Check each one: 140 ÷ 20 = 7, so 140 is also a multiple of 20", "LCM = **140**"] } },
    { h: "Three numbers" },
    { ex: { q: "Find the LCM of 6, 12 and 16.", w: ["Multiples of 16: 16, 32, 48", "48 ÷ 6 = 8 and 48 ÷ 12 = 4", "LCM = **48**"] } },
    { h: "Problems" },
    { ex: { q: "Neil's blocks are 24 cm tall. Daisy's blocks are 18 cm tall. They build towers of exactly the same height. What is the smallest height the towers could be?", w: ["The heights are multiples of 24 and of 18", "Multiples of 24: 24, 48, 72", "72 ÷ 18 = 4", "**72 cm**"] } },
    { tip: "Multiplying the two numbers always gives a common multiple, but not always the lowest one." }
  ],
  sheet: {
    title: "Lowest Common Multiple",
    intro: "List multiples of the bigger number until one is a multiple of the other.",
    toolkit: ["LCM = the smallest number in both times tables", "LCM of 4 and 6: 4, 8, 12 and 6, 12, so LCM = 12"],
    sections: [
      { name: "Section A – Fluency", note: "Find the LCM of:", cols: true, qs: [
        { q: "3 and 4", a: "12" }, { q: "6 and 8", a: "24" }, { q: "5 and 10", a: "10" }, { q: "9 and 12", a: "36" },
        { q: "10 and 15", a: "30" }, { q: "5 and 7", a: "35" }, { q: "8 and 12", a: "24" }, { q: "4 and 10", a: "20" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Numbers", "First five multiples of the larger number", "LCM"], rows: [
        { cells: ["6 and 9", null, null], ans: [null, "9, 18, 27, 36, 45", "18"] },
        { cells: ["8 and 10", null, null], ans: [null, "10, 20, 30, 40, 50", "40"] },
        { cells: ["12 and 18", null, null], ans: [null, "18, 36, 54, 72, 90", "36"] },
        { cells: ["14 and 21", null, null], ans: [null, "21, 42, 63, 84, 105", "42"] }
      ] } },
      { name: "Section C – Three numbers", note: "Find the LCM of:", cols: 2, qs: [
        { q: "2, 3 and 5", a: "30" }, { q: "4, 6 and 8", a: "24" }, { q: "3, 4 and 6", a: "12" }, { q: "6, 8 and 12", a: "24" }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "One bus leaves every 12 minutes. Another leaves every 15 minutes. They both leave at 09:00. When do they next leave at the same time?", a: "10:00", w: ["LCM of 12 and 15 = 60 minutes"] },
        { q: "Sausages come in packs of 8. Rolls come in packs of 6. What is the smallest number of each pack Ben can buy to have the same number of sausages and rolls?", a: "3 packs of sausages and 4 packs of rolls (24 of each)", w: ["LCM of 8 and 6 = 24"] },
        { q: "One light flashes every 4 seconds. Another flashes every 10 seconds. They flash together. How many seconds until they next flash together?", a: "20 seconds" },
        { q: "Ali runs a lap in 6 minutes. Sara runs a lap in 8 minutes. They start together. After how many minutes are they next at the start together?", a: "24 minutes" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the LCM of 6 and 8.", lines: ["6 × 8 = 48, so the LCM is 48"], a: "24", w: ["48 is a common multiple, but not the lowest", "Multiples of 8: 8, 16, 24, and 24 ÷ 6 = 4"] },
        { q: "Find the LCM of 4 and 12.", lines: ["The LCM is 4"], a: "12", w: ["4 is not a multiple of 12", "12 is a multiple of both 4 and 12"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find the LCM of 20 and 35.", a: "140", w: ["35, 70, 105, 140", "140 ÷ 20 = 7"] },
      { q: "The LCM of 9 and another number is 36. The other number has two digits and is less than 36. What is it?", a: "12", w: ["It must be a factor of 36 that makes the LCM 36", "LCM of 9 and 12 = 36; LCM of 9 and 18 = 18"] },
      { q: "One festival happens every 4 years. Another happens every 6 years. Both happened in 2026. When will they next both happen in the same year?", a: "2038", w: ["LCM of 4 and 6 = 12", "2026 + 12"] },
      { q: "Find the LCM of 6, 10 and 15.", a: "30" }
    ] }
  }
};

// ---------- M823 Finding factors and using divisibility tests ----------
NOTES.M823 = {
  notes: [
    { h: "Divisibility test for 3" },
    { key: ["A number is divisible by 3 if the sum of its digits is divisible by 3."] },
    { ex: { q: "Which of these are divisible by 3? 251, 411, 1902", w: ["251: 2 + 5 + 1 = 8, not in the 3 times table", "411: 4 + 1 + 1 = 6, yes", "1902: 1 + 9 + 0 + 2 = 12, yes", "**411 and 1902**"] } },
    { h: "Factor pairs" },
    { p: "A **factor** divides into a number exactly. Factors come in **pairs** that multiply to make the number." },
    { ex: { q: "List the factor pairs of 33. Write down the factors of 33.", w: ["1 × 33 and 3 × 11", "Factors: **1, 3, 11, 33**"] } },
    { ex: { q: "Work out all the factors of 24.", w: ["1 × 24, 2 × 12, 3 × 8, 4 × 6", "Stop when the pairs meet", "**1, 2, 3, 4, 6, 8, 12, 24**"] } },
    { h: "Square numbers" },
    { ex: { q: "Work out all the factors of 49 and of 100.", w: ["49: 1 × 49, 7 × 7, so **1, 7, 49**", "100: 1 × 100, 2 × 50, 4 × 25, 5 × 20, 10 × 10", "**1, 2, 4, 5, 10, 20, 25, 50, 100**"] } },
    { tip: "A square number has an odd number of factors, because one pair is a number times itself. Write that number only once." }
  ],
  sheet: {
    title: "Factors and Divisibility",
    intro: "Work through the factor pairs in order, starting with 1.",
    toolkit: ["Divisible by 3: the digits add up to a multiple of 3", "Factors of 12: 1 × 12, 2 × 6, 3 × 4, so 1, 2, 3, 4, 6, 12"],
    sections: [
      { name: "Section A – Fluency", note: "Is each number divisible by 3? Use the digit sum.", cols: true, qs: [
        { q: "123", a: "Yes (6)" }, { q: "245", a: "No (11)" }, { q: "1011", a: "Yes (3)" },
        { q: "4572", a: "Yes (18)" }, { q: "2008", a: "No (10)" }, { q: "333", a: "Yes (9)" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Number", "Factor pairs", "All the factors"], rows: [
        { cells: ["21", null, null], ans: [null, "1 × 21, 3 × 7", "1, 3, 7, 21"] },
        { cells: ["35", null, null], ans: [null, "1 × 35, 5 × 7", "1, 5, 7, 35"] },
        { cells: ["30", null, null], ans: [null, "1 × 30, 2 × 15, 3 × 10, 5 × 6", "1, 2, 3, 5, 6, 10, 15, 30"] },
        { cells: ["40", null, null], ans: [null, "1 × 40, 2 × 20, 4 × 10, 5 × 8", "1, 2, 4, 5, 8, 10, 20, 40"] },
        { cells: ["36", null, null], ans: [null, "1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6", "1, 2, 3, 4, 6, 9, 12, 18, 36"] }
      ] } },
      { name: "Section C – Applied", note: "Write down all the factors of:", cols: 2, qs: [
        { q: "42", a: "1, 2, 3, 6, 7, 14, 21, 42" }, { q: "56", a: "1, 2, 4, 7, 8, 14, 28, 56" },
        { q: "64", a: "1, 2, 4, 8, 16, 32, 64" }, { q: "81", a: "1, 3, 9, 27, 81" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Which of 2, 3, 4, 5, 6 and 9 are factors of 270?", a: "2, 3, 5, 6 and 9", w: ["270 ÷ 4 = 67.5, so 4 is not a factor"] },
        { q: "Find all the numbers less than 30 that have exactly 3 factors.", a: "4, 9 and 25", w: ["They are squares of prime numbers"] },
        { q: "Find the smallest number that has exactly 6 factors.", a: "12", w: ["1, 2, 3, 4, 6, 12"] },
        { q: "Is 7236 divisible by 3? Is it divisible by 9?", a: "Yes to both", w: ["7 + 2 + 3 + 6 = 18", "18 is a multiple of 3 and of 9"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write down all the factors of 18.", lines: ["1, 2, 3, 6, 18"], a: "1, 2, 3, 6, 9, 18", w: ["9 is missing: 2 × 9 = 18"] },
        { q: "Is 514 divisible by 3?", lines: ["Yes, because it ends in 4"], a: "No", w: ["Use the digit sum: 5 + 1 + 4 = 10, which is not a multiple of 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "48 students are split into equal groups. Each group has more than 1 student, and there is more than one group. How many different ways can this be done?", a: "8 ways", w: ["Factors of 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48", "Leave out 1 and 48"] },
      { q: "Explain why square numbers always have an odd number of factors.", a: "Factors come in pairs, but one pair is the same number twice (like 6 × 6 for 36), so it is only counted once" },
      { q: "Make a 3-digit number using the digits 1, 4 and 7 once each. Will it always be divisible by 3? Explain.", a: "Yes. The digits always add up to 12, which is a multiple of 3" },
      { q: "How many factors does 100 have?", a: "9", w: ["1, 2, 4, 5, 10, 20, 25, 50, 100"] }
    ] }
  }
};

// ---------- M698 Finding the highest common factor (HCF) ----------
NOTES.M698 = {
  notes: [
    { h: "Common factors" },
    { p: "A **common factor** divides into both numbers. The **highest common factor (HCF)** is the biggest one." },
    { ex: { q: "Find the HCF of 18 and 24.", w: ["Factors of 18: 1, 2, 3, **6**, 9, 18", "Factors of 24: 1, 2, 3, 4, **6**, 8, 12, 24", "Common factors: 1, 2, 3, 6", "HCF = **6**"] } },
    { ex: { q: "Find the HCF of 14 and 21.", w: ["Factors of 14: 1, 2, 7, 14", "Factors of 21: 1, 3, 7, 21", "HCF = **7**"] } },
    { ex: { q: "Find the HCF of 36 and 48.", w: ["Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36", "Factors of 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48", "HCF = **12**"] } },
    { h: "Three numbers" },
    { ex: { q: "Find the HCF of 12, 18 and 30.", w: ["Factors of 12: 1, 2, 3, 4, 6, 12", "6 also divides into 18 and 30", "HCF = **6**"] } },
    { h: "Problems" },
    { ex: { q: "Mia has 24 red sweets and 36 blue sweets. She puts them into identical bags with none left over. What is the largest number of bags she can make?", w: ["The number of bags divides into 24 and 36", "HCF of 24 and 36 = 12", "**12 bags**, each with 2 red and 3 blue"] } },
    { tip: "The HCF can never be bigger than the smallest number." }
  ],
  sheet: {
    title: "Highest Common Factor",
    intro: "List the factors of each number and find the biggest one they share.",
    toolkit: ["HCF = the biggest number that divides into all of them", "HCF of 12 and 18: 1, 2, 3, 6 are common, so HCF = 6"],
    sections: [
      { name: "Section A – Fluency", note: "Find the HCF of:", cols: true, qs: [
        { q: "12 and 16", a: "4" }, { q: "15 and 25", a: "5" }, { q: "18 and 27", a: "9" }, { q: "20 and 30", a: "10" },
        { q: "14 and 35", a: "7" }, { q: "24 and 40", a: "8" }, { q: "9 and 16", a: "1" }, { q: "36 and 54", a: "18" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Numbers", "Factors of the first", "Factors of the second", "HCF"], rows: [
        { cells: ["16 and 24", null, null, null], ans: [null, "1, 2, 4, 8, 16", "1, 2, 3, 4, 6, 8, 12, 24", "8"] },
        { cells: ["21 and 28", null, null, null], ans: [null, "1, 3, 7, 21", "1, 2, 4, 7, 14, 28", "7"] },
        { cells: ["30 and 45", null, null, null], ans: [null, "1, 2, 3, 5, 6, 10, 15, 30", "1, 3, 5, 9, 15, 45", "15"] }
      ] } },
      { name: "Section C – Three numbers", note: "Find the HCF of:", cols: 2, qs: [
        { q: "8, 12 and 20", a: "4" }, { q: "15, 30 and 45", a: "15" }, { q: "12, 18 and 24", a: "6" }, { q: "10, 25 and 35", a: "5" }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "Two ribbons are 36 cm and 60 cm long. They are cut into pieces that are all the same length, with nothing left over. What is the longest each piece can be?", a: "12 cm", w: ["HCF of 36 and 60"] },
        { q: "A teacher has 32 pencils and 48 rubbers. She makes identical packs with nothing left over. What is the largest number of packs she can make? What is in each pack?", a: "16 packs, each with 2 pencils and 3 rubbers", w: ["HCF of 32 and 48 = 16"] },
        { q: "A floor is 120 cm by 90 cm. It is covered with square tiles, all the same size, with no cutting. What is the largest size of tile that can be used?", a: "30 cm by 30 cm", w: ["HCF of 120 and 90 = 30"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the HCF of 12 and 18.", lines: ["The HCF is 3, because 3 goes into both"], a: "6", w: ["3 is a common factor, but 6 also goes into both and is bigger"] },
        { q: "Find the HCF of 8 and 24.", lines: ["The HCF is 24"], a: "8", w: ["24 is not a factor of 8", "8 divides into 8 and into 24"] }
      ] }
    ],
    ext: { qs: [
      { q: "Two numbers between 20 and 40 have an HCF of 6. Neither is a multiple of the other. Find a possible pair.", a: "For example 24 and 30, or 30 and 36" },
      { q: "Find the HCF and the LCM of 12 and 18. Multiply them together. What do you notice?", a: "HCF 6, LCM 36; 6 × 36 = 216, which is the same as 12 × 18" },
      { q: "42 apples, 56 oranges and 70 bananas are shared into identical bowls with none left over. What is the largest number of bowls? What is in each bowl?", a: "14 bowls, each with 3 apples, 4 oranges and 5 bananas", w: ["HCF of 42, 56 and 70 = 14"] },
      { q: "Find the HCF of 17 and 51.", a: "17", w: ["51 = 17 × 3"] }
    ] }
  }
};

// ---------- M322 Finding prime numbers ----------
NOTES.M322 = {
  notes: [
    { h: "Prime numbers" },
    { key: ["A **prime number** has exactly two factors: 1 and itself.", "1 is not prime: it has only one factor.", "2 is the only even prime number."] },
    { ex: { q: "Write down the factors of 15 and of 17. Is either one prime?", w: ["15: 1, 3, 5, 15 (four factors)", "17: 1, 17 (two factors)", "**17 is prime**. 15 is not"] } },
    { ex: { q: "Which of these are prime? 16, 1, 23, 20, 19, 15", w: ["16, 20: even. 15 = 3 × 5. 1 has only one factor", "**23 and 19**"] } },
    { p: "The prime numbers less than 50 are:" },
    { key: ["2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47"] },
    { tip: "Not every odd number is prime: 9, 15, 21, 27 and 51 are all odd but not prime." }
  ],
  sheet: {
    title: "Prime Numbers",
    intro: "A prime number has exactly two factors.",
    toolkit: ["Prime: exactly two factors, 1 and itself", "1 is not prime. 2 is the only even prime"],
    sections: [
      { name: "Section A – Fluency", note: "Write prime or not prime.", cols: true, qs: [
        { q: "7", a: "Prime" }, { q: "9", a: "Not prime" }, { q: "13", a: "Prime" },
        { q: "21", a: "Not prime" }, { q: "2", a: "Prime" }, { q: "1", a: "Not prime" },
        { q: "31", a: "Prime" }, { q: "27", a: "Not prime" }, { q: "41", a: "Prime" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Number", "Factors", "Prime?"], rows: [
        { cells: ["11", null, null], ans: [null, "1, 11", "Yes"] },
        { cells: ["12", null, null], ans: [null, "1, 2, 3, 4, 6, 12", "No"] },
        { cells: ["29", null, null], ans: [null, "1, 29", "Yes"] },
        { cells: ["33", null, null], ans: [null, "1, 3, 11, 33", "No"] },
        { cells: ["37", null, null], ans: [null, "1, 37", "Yes"] }
      ] } },
      { name: "Section C – Applied", note: "Write down the prime numbers in each list.", qs: [
        { q: "4, 5, 15, 17, 22, 29", a: "5, 17, 29" },
        { q: "31, 33, 35, 37, 39", a: "31, 37" },
        { q: "1, 2, 9, 43, 49, 51", a: "2, 43", w: ["49 = 7 × 7 and 51 = 3 × 17"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "List all the prime numbers between 20 and 40.", a: "23, 29, 31, 37" },
        { q: "Two prime numbers add up to 20. Find both possible pairs.", a: "3 and 17, 7 and 13" },
        { q: "Is 91 a prime number? Explain.", a: "No, because 91 = 7 × 13" },
        { q: "Write down the prime numbers between 50 and 60.", a: "53 and 59" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Is 1 a prime number?", lines: ["Yes, because it can only be divided by 1 and itself"], a: "No", w: ["1 and itself are the same number, so 1 has only one factor. Primes need exactly two"] },
        { q: "Is 57 a prime number?", lines: ["Yes, because it is odd"], a: "No", w: ["57 = 3 × 19", "Being odd is not enough"] }
      ] }
    ],
    ext: { qs: [
      { q: "Explain why 2 is the only even prime number.", a: "Every other even number has 2 as a factor as well as 1 and itself, so it has more than two factors" },
      { q: "Work out the sum of the first five prime numbers.", a: "28", w: ["2 + 3 + 5 + 7 + 11"] },
      { q: "Find two prime numbers between 40 and 50 that differ by 2.", a: "41 and 43" },
      { q: "Two prime numbers multiply to make 77. What are they?", a: "7 and 11" }
    ] }
  }
};

// ---------- M108 Prime factor decomposition ----------
NOTES.M108 = {
  notes: [
    { h: "Products of primes" },
    { p: "Every whole number bigger than 1 can be written as prime numbers multiplied together. This is its **prime factor decomposition**." },
    { ex: { q: "Write 35 and 26 as products of their prime factors.", w: ["35 = **5 × 7**", "26 = **2 × 13**"] } },
    { h: "Factor trees" },
    { p: "Split the number into a factor pair. Keep splitting until every branch ends in a prime. Circle the primes." },
    { ex: { q: "Write 30 as the product of its prime factors.", svg: ftree(30, "Factor tree for 30: 2 and 15, then 3 and 5."), w: ["30 = 2 × 15 and 15 = 3 × 5", "30 = **2 × 3 × 5**"] } },
    { ex: { q: "Write 510 as the product of its prime factors.", svg: ftree(510, "Factor tree for 510: 2 and 255, 3 and 85, 5 and 17."), w: ["510 = **2 × 3 × 5 × 17**"] } },
    { h: "Index form" },
    { ex: { q: "Write 126 as the product of its prime factors in index form.", svg: ftree(126, "Factor tree for 126: 2 and 63, 3 and 21, 3 and 7."), w: ["126 = 2 × 3 × 3 × 7", "3 × 3 = 3²", "126 = **2 × 3² × 7**"] } },
    { h: "Working backwards" },
    { ex: { q: "What number has the prime factor decomposition 7² × 13?", w: ["7² = 49", "49 × 13 = **637**"] } },
    { tip: "Check by multiplying your primes back together. You should get the number you started with." }
  ],
  sheet: {
    title: "Prime Factor Decomposition",
    intro: "Use a factor tree. Circle the primes.",
    toolkit: ["Keep splitting until every branch ends in a prime", "Index form: 2 × 2 × 2 × 5 = 2³ × 5"],
    sections: [
      { name: "Section A – Fluency", note: "Write each number as the product of its prime factors.", cols: 2, qs: [
        { q: "15", a: "3 × 5" }, { q: "22", a: "2 × 11" }, { q: "39", a: "3 × 13" },
        { q: "42", a: "2 × 3 × 7" }, { q: "66", a: "2 × 3 × 11" }, { q: "70", a: "2 × 5 × 7" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Number", "Product of primes", "Index form"], rows: [
        { cells: ["12", null, null], ans: [null, "2 × 2 × 3", "2² × 3"] },
        { cells: ["18", null, null], ans: [null, "2 × 3 × 3", "2 × 3²"] },
        { cells: ["40", null, null], ans: [null, "2 × 2 × 2 × 5", "2³ × 5"] },
        { cells: ["45", null, null], ans: [null, "3 × 3 × 5", "3² × 5"] },
        { cells: ["100", null, null], ans: [null, "2 × 2 × 5 × 5", "2² × 5²"] }
      ] } },
      { name: "Section C – Applied", note: "Write each number as the product of its prime factors. Use index form where you can.", cols: 2, qs: [
        { q: "210", a: "2 × 3 × 5 × 7", asvg: ftree(210, "Factor tree for 210.") },
        { q: "330", a: "2 × 3 × 5 × 11", asvg: ftree(330, "Factor tree for 330.") },
        { q: "462", a: "2 × 3 × 7 × 11", asvg: ftree(462, "Factor tree for 462.") },
        { q: "72", a: "2³ × 3²", asvg: ftree(72, "Factor tree for 72.") }
      ] },
      { name: "Section D – Working backwards", note: "Which number has this prime factor decomposition?", cols: 2, qs: [
        { q: "2² × 3 × 5", a: "60" }, { q: "2 × 3² × 7", a: "126" }, { q: "3² × 11", a: "99" }, { q: "2³ × 5²", a: "200" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 20 as the product of its prime factors.", lines: ["20 = 4 × 5"], a: "2² × 5", w: ["4 is not prime: 4 = 2 × 2", "20 = 2 × 2 × 5"] },
        { q: "Write 36 as the product of its prime factors in index form.", lines: ["36 = 2 × 3²"], a: "2² × 3²", w: ["2 × 3² = 18, not 36", "36 = 2 × 2 × 3 × 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "24 = 2³ × 3 and 36 = 2² × 3². Use these to find the HCF and LCM of 24 and 36.", a: "HCF 12, LCM 72", w: ["HCF: the primes they share, 2² × 3 = 12", "LCM: the highest power of each prime, 2³ × 3² = 72"] },
      { q: "What is the smallest number whose prime factors are 2, 3 and 7?", a: "42", w: ["2 × 3 × 7"] },
      { q: "n = 2³ × 5. Is n a multiple of 4? Is it a multiple of 3?", a: "Yes, it is a multiple of 4 (n = 40). No, it is not a multiple of 3", w: ["2³ contains 2 × 2 = 4", "There is no 3 in the decomposition"] },
      { q: "Write 1000 as the product of its prime factors in index form.", a: "2³ × 5³", w: ["1000 = 10 × 10 × 10 = (2 × 5) × (2 × 5) × (2 × 5)"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M752.t = [
  ["The first four multiples of 6 are 6, 12, 18, 24. Write down the next three multiples of 6.", "30, 36, 42", "Keep adding 6.", ["30, 36, 42"]],
  ["Write down the first four multiples of 9.", "9, 18, 27, 36", "9 × 1, 9 × 2, 9 × 3, 9 × 4", ["9, 18, 27, 36"]],
  ["Work out the sixth multiple of 7.", 42, "The sixth multiple is 7 × 6.", ["7 × 6 = 42"]],
  ["Which of these are multiples of 6? 16, 24, 6, 32, 30", { set: "6, 24, 30" }, "Which ones are in the 6 times table?", ["6 = 6 × 1, 24 = 6 × 4, 30 = 6 × 5", "6, 24 and 30"]],
  ["Which of these are multiples of 40? 20, 80, 140, 400, 4", { set: "80, 400" }, "80 = 40 × 2. Check each one.", ["80 = 40 × 2 and 400 = 40 × 10", "80 and 400"]],
  ["Write down all the multiples of 9 between 40 and 70.", { set: "45, 54, 63" }, "9 × 5 = 45 is the first one after 40.", ["9 × 5 = 45, 9 × 6 = 54, 9 × 7 = 63", "45, 54 and 63"]]
];
NOTES.M752.g = [["The multiples of 5 are 5, 10, [?15], 20, ...", "The first multiple of 8 is [?8].", "The third multiple of 4 is [?12]."], null, "Multiples are the numbers in the times table."];
NOTES.M227.t = [
  ["Find the LCM of 6 and 8.", 24, "List the multiples of each number and find the first one that is in both lists.", ["Multiples of 6: 6, 12, 18, 24", "Multiples of 8: 8, 16, 24", "LCM = 24"]],
  ["Find the LCM of 15 and 25.", 75, "List the multiples of 25 and check which one 15 divides into.", ["Multiples of 25: 25, 50, 75", "75 ÷ 15 = 5", "LCM = 75"]],
  ["Find the LCM of 4, 6 and 10.", 60, "List the multiples of 10 and check each one.", ["Multiples of 10: 10, 20, 30, 40, 50, 60", "60 ÷ 4 = 15 and 60 ÷ 6 = 10", "LCM = 60"]],
  ["One bus comes every 12 minutes. Another comes every 20 minutes. They both leave together at 9:00. After how many minutes do they next leave together?", 60, "Find the LCM of 12 and 20.", ["Multiples of 20: 20, 40, 60", "60 ÷ 12 = 5", "60 minutes"], { u: "minutes" }]
];
NOTES.M227.g = [["LCM stands for lowest common [?multiple].", "The LCM of 3 and 4 is [?12]."], ["multiple", "factor", "12", "7"]];
NOTES.M823.t = [
  ["Which of these are divisible by 3? 214, 522, 1311", { set: "522, 1311" }, "Add up the digits of each number.", ["214: 2 + 1 + 4 = 7, no", "522: 5 + 2 + 2 = 9, yes", "1311: 1 + 3 + 1 + 1 = 6, yes", "522 and 1311"]],
  ["Write down all the factors of 35.", { set: "1, 5, 7, 35" }, "Factor pairs: 1 × 35 and 5 × 7.", ["1 × 35 and 5 × 7", "1, 5, 7, 35"]],
  ["Work out all the factors of 30.", { set: "1, 2, 3, 5, 6, 10, 15, 30" }, "Find the factor pairs: 1 × 30, 2 × 15, ...", ["1 × 30, 2 × 15, 3 × 10, 5 × 6", "1, 2, 3, 5, 6, 10, 15, 30"]],
  ["Work out all the factors of 36.", { set: "1, 2, 3, 4, 6, 9, 12, 18, 36" }, "36 is a square number: 6 × 6, so write 6 only once.", ["1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6", "1, 2, 3, 4, 6, 9, 12, 18, 36"]]
];
NOTES.M823.g = [["Factors come in [?pairs].", "A number is divisible by 3 if the sum of its [?digits] is divisible by 3.", "1 and [?20] are a factor pair of 20."], ["pairs", "digits", "20", "multiples"]];
NOTES.M698.t = [
  ["Find the HCF of 16 and 24.", 8, "List the factors of each number. Find the biggest one in both lists.", ["Factors of 16: 1, 2, 4, 8, 16", "Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24", "HCF = 8"]],
  ["Find the HCF of 15 and 25.", 5, "List the factors of each number.", ["Factors of 15: 1, 3, 5, 15", "Factors of 25: 1, 5, 25", "HCF = 5"]],
  ["Find the HCF of 32 and 48.", 16, "List the factors of 32 and check which ones divide into 48.", ["Factors of 32: 1, 2, 4, 8, 16, 32", "48 ÷ 16 = 3", "HCF = 16"]],
  ["Find the HCF of 18, 24 and 42.", 6, "Find the biggest factor of 18 that also divides 24 and 42.", ["Factors of 18: 1, 2, 3, 6, 9, 18", "6 divides into 24 and 42", "HCF = 6"]],
  ["Tom has 30 pencils and 45 rubbers. He puts them into identical packs with none left over. What is the largest number of packs he can make?", 15, "Find the HCF of 30 and 45.", ["HCF of 30 and 45 = 15", "15 packs, each with 2 pencils and 3 rubbers"], { u: "packs" }]
];
NOTES.M698.g = [["HCF stands for highest common [?factor].", "The HCF of 8 and 12 is [?4].", "The HCF can never be bigger than the [?smallest] number."], ["factor", "multiple", "4", "smallest", "biggest"]];
NOTES.M322.t = [
  ["Write down the factors of 21 and of 23. Which one is prime?", [["Factors of 21", { set: "1, 3, 7, 21" }], ["Factors of 23", { set: "1, 23" }], ["Prime", { pick: ["21", "23"], i: 1 }]], "A prime number has exactly two factors.", ["21: **1, 3, 7, 21**", "23: **1, 23**", "**23** is prime"]],
  ["Which of these are prime? 27, 2, 29, 9, 31, 1", { set: "2, 29, 31" }, "1 is not prime. 27 = 3 × 9 and 9 = 3 × 3.", ["2, 29 and 31"]]
];
NOTES.M322.g = [["A prime number has exactly [?two|2] factors.", "[?1|one] is not a prime number.", "The only even prime number is [?2]."], ["two", "1", "2", "three"]];
NOTES.M108.t = [
  ["Write as products of their prime factors:", [["a) 21", "3 × 7|7 × 3"], ["b) 22", "2 × 11|11 × 2"]], "Find two primes that multiply to make each number.", ["21 = **3 × 7**", "22 = **2 × 11**"]],
  ["Write 42 as the product of its prime factors.", "2 × 3 × 7", "42 = 2 × 21, then split 21.", ["42 = 2 × 21 and 21 = 3 × 7", "2 × 3 × 7"]],
  ["Write 330 as the product of its prime factors.", "2 × 3 × 5 × 11", "330 = 2 × 165, 165 = 3 × 55, 55 = 5 × 11.", ["330 = 2 × 165 = 2 × 3 × 55", "2 × 3 × 5 × 11"]],
  ["Write 90 as the product of its prime factors in index form.", "2 × 3² × 5|2 × 3^2 × 5", "90 = 2 × 45, 45 = 3 × 15, 15 = 3 × 5.", ["90 = 2 × 3 × 3 × 5", "3 × 3 = 3²", "2 × 3² × 5"], { keys: ["²"] }],
  ["What number has the prime factor decomposition 5² × 11?", 275, "5² = 25.", ["5² = 25", "25 × 11 = 275"]]
];
NOTES.M108.g = [["A factor tree keeps splitting until every end is a [?prime] number.", "12 = 2 × 2 × 3 = 2[?²|^2] × 3 in index form."], ["prime", "square", "²", "³"]];
})();
