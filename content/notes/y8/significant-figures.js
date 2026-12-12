// Year 8 Spring: Significant figures. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, tbl, rectDim } = window.D;

// Digits in boxes, with the significant figures numbered underneath.
function sfBoxes(digits, firstSig, label) {
  const bw = 40; let s = "", n = 1;
  [...digits].forEach((d, i) => {
    const x = 10 + i * bw;
    if (d === ".") { s += t(x + bw / 2, 26, ".", { size: 26, b: true }); return; }
    s += `<rect x="${x + 2}" y="6" width="${bw - 4}" height="40" rx="4" fill="${i >= firstSig ? "rgba(29,78,216,0.12)" : "#fff"}" stroke="#17223b" stroke-width="1.6"/>` + t(x + bw / 2, 26, d, { size: 22, b: true });
    if (i >= firstSig) { s += t(x + bw / 2, 62, n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : n + "th", { size: 13 }); n++; }
  });
  const W = digits.length * bw + 20;
  return svg(W, 72, s, label, W);
}

NOTES.M994 = {
  notes: [
    { h: "What is a significant figure?" },
    { p: "The **first significant figure** is the first digit that is not zero. It is the digit with the biggest place value. The digits after it are the 2nd, 3rd, 4th significant figures, and so on." },
    { svg: sfBoxes("48362", 0, "The number 48362 with each digit numbered as a significant figure."), cap: "In 48 362 the 1st significant figure is 4 (it means 40 000)." },
    { key: ["Round at the significant figure you need.", "Look at the next digit: 5 or more rounds up, 4 or less stays the same.", "Fill the gaps with zeros so the number stays the same size."] },
    { h: "Rounding to 1 significant figure" },
    { ex: { q: "Round 7342 to 1 significant figure.", w: ["1st s.f. is 7 (thousands). Next digit is 3, so it stays 7", "**7000**"] } },
    { h: "Rounding to 2 significant figures" },
    { ex: { q: "Round 58 714 to 2 significant figures.", w: ["2nd s.f. is 8 (thousands). Next digit is 7, so round up to 59", "**59 000**"] } },
    { h: "Rounding to 3 significant figures" },
    { ex: { q: "A concert had 26 481 people. Round this to 3 significant figures.", w: ["3rd s.f. is 4 (hundreds). Next digit is 8, so round up to 265", "**26 500 people**"] } },
    { h: "The same number to different significant figures" },
    { ex: { q: "Round 63 759 to 1, 2 and 3 significant figures.", w: ["1 s.f.: **60 000**", "2 s.f.: **64 000**", "3 s.f.: **63 800**"] } },
    { h: "Zeros can be significant" },
    { p: "Once you have started counting, a zero **in the middle** of a number is a significant figure." },
    { ex: { q: "Round 40 571 to 3 significant figures.", w: ["The 3 s.f. are 4, 0, 5. Next digit is 7, so round up to 406", "**40 600**"] } },
    { h: "Rounding up a 9" },
    { p: "If you round up a 9, it becomes 10 and you carry 1 into the column on the left." },
    { ex: { q: "Round 29 683 to 2 significant figures.", w: ["The 2 s.f. are 2, 9. Next digit is 6, so 29 rounds up to 30", "**30 000**"] } },
    { tip: "Your answer must be about the same size as the number you started with. 58 714 to 2 s.f. is 59 000, not 59." }
  ],
  sheet: {
    title: "Rounding Whole Numbers to Significant Figures",
    intro: "Count from the first digit that is not zero.",
    toolkit: ["1st significant figure = first digit that is not zero", "Next digit 5 or more: round up.   4 or less: stay the same", "Fill the gaps with zeros to keep the size"],
    sections: [
      { name: "Section A – Fluency", note: "Round each number to the accuracy given.", cols: true, qs: [
        { q: "4721 to 1 s.f.", a: "5000" },
        { q: "386 to 1 s.f.", a: "400" },
        { q: "62 815 to 1 s.f.", a: "60 000" },
        { q: "9049 to 1 s.f.", a: "9000" },
        { q: "5382 to 2 s.f.", a: "5400" },
        { q: "71 650 to 2 s.f.", a: "72 000" },
        { q: "846 to 2 s.f.", a: "850" },
        { q: "309 400 to 2 s.f.", a: "310 000" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Number", "1 s.f.", "2 s.f.", "3 s.f."], rows: [
        { cells: ["48 276", null, null, null], ans: [null, "50 000", "48 000", "48 300"] },
        { cells: ["7951", null, null, null], ans: [null, "8000", "8000", "7950"] },
        { cells: ["305 862", null, null, null], ans: [null, "300 000", "310 000", "306 000"] },
        { cells: ["6049", null, null, null], ans: [null, "6000", "6000", "6050"] },
        { cells: ["99 718", null, null, null], ans: [null, "100 000", "100 000", "99 700"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "A stadium holds 54 382 people. Round this to 2 significant figures.", a: "54 000 people", w: ["2nd s.f. is 4. Next digit is 3, so it stays"] },
        { q: "A city has a population of 2 846 519. Round this to 3 significant figures.", a: "2 850 000", w: ["3rd s.f. is 4. Next digit is 6, so round up to 285"] },
        { q: "The Moon is 384 400 km from the Earth. Round this to 1 significant figure.", a: "400 000 km", w: ["1st s.f. is 3. Next digit is 8, so round up to 4"] },
        { q: "A car costs £17 960. Round this to 2 significant figures.", a: "£18 000", w: ["2nd s.f. is 7. Next digit is 9, so round up to 18"] }
      ] },
      { name: "Section D – Zeros, carrying and working backwards", qs: [
        { q: "Round 50 482 to 3 significant figures.", a: "50 500", w: ["The 3 s.f. are 5, 0, 4. Next digit is 8, so round up to 505"] },
        { q: "Round 69 742 to 2 significant figures.", a: "70 000", w: ["69 rounds up to 70"] },
        { q: "Round 3997 to 3 significant figures.", a: "4000", w: ["399 rounds up to 400"] },
        { q: "A whole number rounds to 600 to 1 significant figure. What is the smallest and the largest it could be?", a: "Smallest 550, largest 649", w: ["550 is the first number that rounds up to 600", "650 would round to 700, so 649 is the largest"] },
        { q: "A whole number rounds to 3400 to 2 significant figures. What is the smallest it could be?", a: "3350", w: ["3350 rounds up to 3400. 3349 rounds down to 3300"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Round 6482 to 2 significant figures.", lines: ["6482 rounds to 65"], a: "6500", w: ["The zeros are missing, so the number is far too small", "65 must become 6500 to keep the size"] },
        { q: "Round 39 520 to 2 significant figures.", lines: ["The 2 s.f. are 3 and 9", "39 520 rounds to 39 000"], a: "40 000", w: ["The next digit is 5, so 39 rounds up to 40"] }
      ] }
    ],
    ext: { qs: [
      { q: "Ella says that 4999 rounded to 1, 2 and 3 significant figures always gives 5000. Is she right? Show your working.", a: "Yes, she is right", w: ["1 s.f.: 4 rounds up to 5, giving 5000", "2 s.f.: 49 rounds up to 50, giving 5000", "3 s.f.: 499 rounds up to 500, giving 5000"] },
      { q: "The table shows the crowds at four matches. Find the total crowd and round it to 2 significant figures.", svg: tbl([["Match", "1", "2", "3", "4"], ["Crowd", "23 418", "19 765", "31 052", "27 690"]], "Crowds at four matches: 23 418, 19 765, 31 052 and 27 690.", 96), a: "100 000", w: ["Total: 23 418 + 19 765 + 31 052 + 27 690 = 101 925", "The 2 s.f. are 1, 0. Next digit is 1, so it stays", "101 925 rounds to 100 000"] },
      { q: "A whole number rounds to 7000 to 1 significant figure and to 6500 to 2 significant figures. What is the smallest and the largest it could be?", a: "Smallest 6500, largest 6549", w: ["To 1 s.f.: from 6500 to 7499", "To 2 s.f.: from 6450 to 6549", "Both are true from 6500 to 6549"] },
      { q: "Write down a whole number that rounds to 30 000 to 1 significant figure but rounds to 26 000 to 2 significant figures.", a: "Any whole number from 25 500 to 26 499, e.g. 26 000", w: ["To 2 s.f. it must be from 25 500 to 26 499", "All of these round to 30 000 to 1 s.f."] }
    ] }
  }
};

NOTES.M131 = {
  notes: [
    { h: "Decimals to 1 significant figure" },
    { p: "The first significant figure is still the **first digit that is not zero**. Round there, then stop: you do not fill the gaps after the decimal point with zeros." },
    { ex: { q: "Round 0.4729 to 1 significant figure.", w: ["1st s.f. is 4. Next digit is 7, so round up", "**0.5**"] } },
    { h: "Decimals to 2 significant figures" },
    { ex: { q: "Round 0.5163 to 2 significant figures.", w: ["The 2 s.f. are 5, 1. Next digit is 6, so round up to 52", "**0.52**"] } },
    { h: "Numbers bigger than 1" },
    { ex: { q: "Round 7.3862 to 2 significant figures.", w: ["The 2 s.f. are 7, 3. Next digit is 8, so round up", "**7.4**"] } },
    { ex: { q: "Round 26.48 to 3 significant figures.", w: ["The 3 s.f. are 2, 6, 4. Next digit is 8, so round up", "**26.5**"] } },
    { h: "Zeros at the start do not count" },
    { svg: sfBoxes("0.003071", 4, "The number 0.003071. The zeros at the start are not significant. The 1st significant figure is 3."), cap: "In 0.003071 the zeros at the start just hold the place. The 1st significant figure is 3." },
    { ex: { q: "Round 0.003071 to 3 significant figures.", w: ["The 3 s.f. are 3, 0, 7. Next digit is 1, so it stays", "**0.00307**"] } },
    { h: "Zeros at the end can be significant" },
    { p: "If a rounded answer ends in zero, **keep the zero**. It shows how many significant figures you rounded to." },
    { ex: { q: "Round 0.4035 to 2 significant figures.", w: ["The 2 s.f. are 4, 0. Next digit is 3, so it stays", "**0.40** (the 0 is the 2nd significant figure)"] } },
    { h: "Rounding up a 9" },
    { ex: { q: "Round 0.0698 to 2 significant figures.", w: ["The 2 s.f. are 6, 9. Next digit is 8, so 69 rounds up to 70", "**0.070**"] } },
    { tip: "0.070 and 0.07 are the same number, but only 0.070 shows it is correct to 2 significant figures." }
  ],
  sheet: {
    title: "Rounding Decimals to Significant Figures",
    intro: "Zeros at the start don't count. Start counting at the first digit that is not zero.",
    toolkit: ["1st significant figure = first digit that is not zero", "Zeros at the start are not significant", "Keep a zero at the end if it is one of your significant figures"],
    sections: [
      { name: "Section A – Fluency", note: "Round each number to the accuracy given.", cols: true, qs: [
        { q: "0.637 to 1 s.f.", a: "0.6" },
        { q: "0.0284 to 1 s.f.", a: "0.03" },
        { q: "0.00519 to 1 s.f.", a: "0.005" },
        { q: "0.0071 to 1 s.f.", a: "0.007" },
        { q: "0.4862 to 2 s.f.", a: "0.49" },
        { q: "0.07315 to 2 s.f.", a: "0.073" },
        { q: "3.247 to 2 s.f.", a: "3.2" },
        { q: "18.73 to 2 s.f.", a: "19" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Number", "1 s.f.", "2 s.f.", "3 s.f."], rows: [
        { cells: ["0.05748", null, null, null], ans: [null, "0.06", "0.057", "0.0575"] },
        { cells: ["4.6382", null, null, null], ans: [null, "5", "4.6", "4.64"] },
        { cells: ["0.3096", null, null, null], ans: [null, "0.3", "0.31", "0.310"] },
        { cells: ["12.968", null, null, null], ans: [null, "10", "13", "13.0"] },
        { cells: ["0.009951", null, null, null], ans: [null, "0.01", "0.0099", "0.00995"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "A hair is 0.07834 mm wide. Round this to 2 significant figures.", a: "0.078 mm", w: ["The 2 s.f. are 7, 8. Next digit is 3, so it stays"] },
        { q: "A bag of sugar has a mass of 1.0472 kg. Round this to 3 significant figures.", a: "1.05 kg", w: ["The 3 s.f. are 1, 0, 4. Next digit is 7, so round up"] },
        { q: "π = 3.14159... Round π to 4 significant figures.", a: "3.142", w: ["The 4 s.f. are 3, 1, 4, 1. Next digit is 5, so round up"] },
        { q: "A raindrop has a mass of 0.004263 g. Round this to 1 significant figure.", a: "0.004 g", w: ["1st s.f. is 4. Next digit is 2, so it stays"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Round 0.04996 to 3 significant figures.", a: "0.0500", w: ["The 3 s.f. are 4, 9, 9. Next digit is 6, so 499 rounds up to 500", "Keep both zeros to show 3 s.f."] },
        { q: "Round 9.97 to 2 significant figures.", a: "10", w: ["99 rounds up to 100, so 9.9 becomes 10"] },
        { q: "Which of these round to 0.8 to 1 significant figure? ~0.749~, ~0.75~, ~0.849~, ~0.85~, ~0.08~", a: "0.75 and 0.849", w: ["0.749 rounds to 0.7", "0.85 rounds to 0.9", "0.08 rounds to 0.08"] },
        { q: "A number rounds to 0.36 to 2 significant figures. Write down the smallest number it could be.", a: "0.355", w: ["0.355 rounds up to 0.36. Anything smaller rounds to 0.35"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Round 0.006374 to 2 significant figures.", lines: ["The first two digits are 0 and 0", "So the answer is 0.0"], a: "0.0064", w: ["Zeros at the start are not significant", "The 2 s.f. are 6, 3. Next digit is 7, so round up to 64"] },
        { q: "Round 0.2996 to 2 significant figures.", lines: ["29 rounds up to 30", "0.2996 rounds to 0.3"], a: "0.30", w: ["The rounding is right, but the zero is missing", "0.30 shows the answer is correct to 2 s.f."] }
      ] }
    ],
    ext: { qs: [
      { q: "Work out 3.7² ÷ 0.62. Give your answer to 3 significant figures.", a: "22.1", w: ["3.7² = 13.69", "13.69 ÷ 0.62 = 22.0806...", "22.0806... rounds to 22.1"] },
      { q: "Find the area of this rectangle. Give your answer to 2 significant figures.", svg: rectDim({ w: 230, h: 70, top: "0.348 m", side: "0.0652 m" }, "A rectangle 0.348 m long and 0.0652 m wide."), a: "0.023 m²", w: ["0.348 × 0.0652 = 0.0226896", "The 2 s.f. are 2, 2. Next digit is 6, so round up to 23"] },
      { q: "Round 0.0995 to 1 significant figure and to 2 significant figures. Explain why the answers are written differently.", a: "0.1 and 0.10", w: ["1 s.f.: 9 rounds up to 10, giving 0.1", "2 s.f.: 99 rounds up to 100, giving 0.100, written 0.10", "The zero in 0.10 shows it is correct to 2 s.f."] },
      { q: "A number x rounds to 2.5 to 2 significant figures. Write the range of possible values of x as an inequality.", a: "2.45 ≤ x < 2.55", w: ["2.45 is the smallest number that rounds up to 2.5", "2.55 would round up to 2.6, so x is less than 2.55"] }
    ] }
  }
};

NOTES.M878 = {
  notes: [
    { h: "Estimating" },
    { p: "To **estimate** an answer, round every number to **1 significant figure**, then do the easier calculation. Use ≈ to mean 'is about equal to'." },
    { key: ["Round every number to 1 s.f.", "Work out the easier calculation."] },
    { h: "Adding and subtracting" },
    { ex: { q: "Estimate 487 + 312", w: ["≈ 500 + 300", "= **800**"] } },
    { ex: { q: "Estimate 8.73 − 2.41", w: ["≈ 9 − 2", "= **7**"] } },
    { h: "Multiplying" },
    { ex: { q: "Estimate 38 × 71", w: ["≈ 40 × 70", "= **2800**"] } },
    { ex: { q: "Estimate 6.8 × 413", w: ["≈ 7 × 400", "= **2800**"] } },
    { ex: { q: "Estimate 0.48 × 61", w: ["≈ 0.5 × 60", "= **30**"] } },
    { h: "Dividing" },
    { ex: { q: "Estimate 618 ÷ 29", w: ["≈ 600 ÷ 30", "= **20**"] } },
    { p: "Dividing by a decimal: think 'how many 0.2s go into 8?' There are 5 in every 1, so there are 40 in 8." },
    { ex: { q: "Estimate 7.9 ÷ 0.19", w: ["≈ 8 ÷ 0.2", "= **40**"] } },
    { h: "Money" },
    { ex: { q: "19 people each buy a ticket costing £4.85. Estimate the total cost.", w: ["≈ 20 × £5", "= **£100**"] } },
    { tip: "Use an estimate to check an answer. If you work out 38 × 71 = 698, the estimate of 2800 tells you something has gone wrong." }
  ],
  sheet: {
    title: "Estimating Calculations",
    intro: "Round every number to 1 significant figure, then work it out.",
    toolkit: ["Round every number to 1 significant figure", "≈ means 'is about equal to'", "Dividing by 0.5 is the same as multiplying by 2"],
    sections: [
      { name: "Section A – Fluency", note: "Estimate the answer to each calculation. Show the rounded numbers.", cols: true, qs: [
        { q: "286 + 517", a: "800", w: ["300 + 500"] },
        { q: "734 − 289", a: "400", w: ["700 − 300"] },
        { q: "42 × 69", a: "2800", w: ["40 × 70"] },
        { q: "87 × 21", a: "1800", w: ["90 × 20"] },
        { q: "783 ÷ 39", a: "20", w: ["800 ÷ 40"] },
        { q: "6.12 + 3.87", a: "10", w: ["6 + 4"] },
        { q: "9.6 − 4.28", a: "6", w: ["10 − 4"] },
        { q: "4123 ÷ 18", a: "200", w: ["4000 ÷ 20"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Rounded calculation", "Estimate"], rows: [
        { cells: ["5.7 × 318", null, null], ans: [null, "6 × 300", "1800"] },
        { cells: ["0.39 × 52", null, null], ans: [null, "0.4 × 50", "20"] },
        { cells: ["61.4 ÷ 0.29", null, null], ans: [null, "60 ÷ 0.3", "200"] },
        { cells: ["0.82 × 0.47", null, null], ans: [null, "0.8 × 0.5", "0.4"] },
        { cells: ["893 ÷ 0.31", null, null], ans: [null, "900 ÷ 0.3", "3000"] }
      ] } },
      { name: "Section C – Estimating with money", qs: [
        { q: "Pencils cost 38p each. Estimate the cost of 21 pencils.", a: "£8", w: ["40p × 20 = 800p"] },
        { q: "29 people go to the cinema. Each ticket costs £8.95. Estimate the total cost.", a: "£270", w: ["30 × £9"] },
        { q: "A prize of £4812 is shared equally between 19 people. Estimate how much each person gets.", a: "£250", w: ["5000 ÷ 20"] },
        { q: "Petrol costs £1.48 per litre. Estimate the cost of 41 litres.", a: "£60", w: ["1.5 × 40"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Estimate (48.3 + 21.6) ÷ 9.8", a: "7", w: ["(50 + 20) ÷ 10", "= 70 ÷ 10"] },
        { q: "Estimate (7.8 × 31) ÷ 0.52", a: "480", w: ["(8 × 30) ÷ 0.5", "= 240 ÷ 0.5"] },
        { q: "Estimate 3.9² × 51", a: "800", w: ["4² × 50", "= 16 × 50"] },
        { q: "Max works out 403 × 19 = 4657. Use an estimate to show he must be wrong.", a: "The answer should be about 8000", w: ["400 × 20 = 8000", "4657 is much too small"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct estimate.", qs: [
        { q: "Estimate 47 × 62", lines: ["≈ 47 × 60", "= 2820"], a: "3000", w: ["47 has not been rounded to 1 s.f.", "50 × 60 = 3000"] },
        { q: "Estimate 8.4 ÷ 0.21", lines: ["≈ 8 ÷ 0.2", "= 4"], a: "40", w: ["The rounding is right but 8 ÷ 0.2 is not 4", "There are 5 lots of 0.2 in 1, so 40 lots in 8"] }
      ] }
    ],
    ext: { qs: [
      { q: "Carpet costs £8.85 per m². Estimate the cost of carpet for this rectangular hall.", svg: rectDim({ w: 240, h: 150, top: "31.2 m", side: "19.6 m" }, "A rectangular hall 31.2 m by 19.6 m."), a: "£5400", w: ["Area ≈ 30 × 20 = 600 m²", "Cost ≈ 600 × £9"] },
      { q: "Estimate {6.12 × 39.8/0.21 × 9.7}", a: "120", w: ["≈ {6 × 40/0.2 × 10}", "= {240/2}"] },
      { q: "Lily estimates 2.6 × 3.7 ≈ 3 × 4 = 12. Is her estimate bigger or smaller than the exact answer? Explain how you know.", a: "Bigger", w: ["She rounded both numbers up", "So the estimate is bigger than the exact answer (9.62)"] },
      { q: "A school needs 288 exercise books. They come in packs of 48 and each pack costs £19.75. Estimate the total cost.", a: "About £120", w: ["Packs: 288 ÷ 48 ≈ 300 ÷ 50 = 6", "Cost: 6 × £20 = £120"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8F = { sfBoxes };
NOTES.M994.t = [
  ["Round 4685 to 1 significant figure.", 5000, "The 1st s.f. is 4 (thousands). Look at the next digit.", ["Next digit is 6, so round up to 5", "5000"]],
  ["Round 73 291 to 2 significant figures.", 73000, "The 2nd s.f. is 3 (thousands). Look at the next digit.", ["Next digit is 2, so it stays 73", "73 000"]],
  ["A stadium holds 48 756 people. Round this to 3 significant figures.", 48800, "The 3rd s.f. is 7 (hundreds).", ["Next digit is 5, so round up to 488", "48 800"], { u: "people" }],
  ["Round 86 247 to 1, 2 and 3 significant figures.", [["1 s.f.", 90000], ["2 s.f.", 86000], ["3 s.f.", 86200]], "Round from the original number each time.", ["1 s.f.: 90 000", "2 s.f.: 86 000", "3 s.f.: 86 200"]],
  ["Round 30 862 to 3 significant figures.", 30900, "The 3 s.f. are 3, 0, 8.", ["Next digit is 6, so round up to 309", "30 900"]],
  ["Round 69 512 to 2 significant figures.", 70000, "The 2 s.f. are 6, 9. The next digit is 5.", ["69 rounds up to 70", "70 000"]]
];
NOTES.M994.g = [["To round 3482 to 1 s.f., look at the [?second|2nd] digit.", "3482 to 1 s.f. is [?3000]."], null, "Fill the gaps with zeros."];
NOTES.M131.t = [
  ["Round 0.6381 to 1 significant figure.", "0.6", "The 1st s.f. is 6. Look at the next digit.", ["Next digit is 3, so it stays", "0.6"]],
  ["Round 0.2847 to 2 significant figures.", "0.28", "The 2 s.f. are 2, 8.", ["Next digit is 4, so it stays", "0.28"]],
  ["Round 5.4719 to 2 significant figures.", "5.5", "The 2 s.f. are 5, 4.", ["Next digit is 7, so round up", "5.5"]],
  ["Round 38.62 to 3 significant figures.", "38.6", "The 3 s.f. are 3, 8, 6.", ["Next digit is 2, so it stays", "38.6"]],
  ["Round 0.005286 to 3 significant figures.", "0.00529", "The zeros at the front are not significant. Start at the 5.", ["The 3 s.f. are 5, 2, 8. Next digit is 6, so round up", "0.00529"]],
  ["Round 0.7028 to 2 significant figures.", "0.70", "The 0 after the 7 is the 2nd significant figure, so keep it.", ["The 2 s.f. are 7, 0. Next digit is 2, so it stays", "0.70"]],
  ["Round 0.0396 to 2 significant figures.", "0.040", "39 rounds up to 40. Keep the zero to show 2 s.f.", ["The 2 s.f. are 3, 9. Next digit is 6, so 39 rounds up to 40", "0.040"]]
].map(([q, a, h, w]) => [q, a, h, w, { label: "Your answer (keep the zeros you need)", strict: "Nearly! That is the right value, but write it to the number of significant figures asked for: keep the zero." }]);
NOTES.M131.g = [["In 0.0042 the first significant figure is [?4].", "0.0042 to 1 s.f. is [?0.004]."], null, "Zeros at the front are not significant."];
NOTES.M878.t = [
  ["Estimate 621 + 289", 900, "Round each number to 1 s.f.", ["≈ 600 + 300", "= 900"]],
  ["Estimate 9.24 − 3.61", 5, "Round each number to 1 s.f.", ["≈ 9 − 4", "= 5"]],
  ["Estimate 52 × 29", 1500, "Round each number to 1 s.f.", ["≈ 50 × 30", "= 1500"]],
  ["Estimate 3.8 × 612", 2400, "Round each number to 1 s.f.", ["≈ 4 × 600", "= 2400"]],
  ["Estimate 0.31 × 79", 24, "0.31 rounds to 0.3.", ["≈ 0.3 × 80", "= 24"]],
  ["Estimate 783 ÷ 41", 20, "Round each number to 1 s.f.", ["≈ 800 ÷ 40", "= 20"]],
  ["Estimate 5.7 ÷ 0.29", 20, "0.29 rounds to 0.3.", ["≈ 6 ÷ 0.3", "= 20"]],
  ["31 children each pay £8.70 for a trip. Estimate the total cost.", 270, "Round 31 and £8.70 to 1 s.f.", ["≈ 30 × £9", "= £270"], { u: "£" }]
];
NOTES.M878.g = [["To estimate, round every number to [?1] significant figure.", "38 × 71 ≈ 40 × 70 = [?2800]"], null, "Then do the easier calculation."];
})();
