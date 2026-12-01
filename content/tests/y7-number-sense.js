// Year 7 Autumn: Number sense, end of topic test.
// Covers every Sparx learning point for M763, M704, M522, M527, M111 and M431, with our own numbers,
// then a Stretch and challenge box built from the Sparx "deepen" ideas for this lesson.
// m = marks for the question. Style guide: docs/worksheet-style.md
window.TESTS = window.TESTS || {};
(() => {
const { nline, thermo, side } = window.Y7D;
const { svg, t, cards, INK } = window.D;

// Digit cards in a row, e.g. digits(["3", "8", "1", "6"]).
function digits(list, label) {
  const w = 46, h = 56, gap = 14;
  let s = "";
  list.forEach((d, i) => { const x = 2 + i * (w + gap); s += `<rect x="${x}" y="2" width="${w}" height="${h}" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>` + t(x + w / 2, 2 + h / 2, d, { size: 26, b: true }); });
  const W = list.length * (w + gap) - gap + 4;
  return svg(W, h + 4, s, label, W);
}
// Empty answer boxes with a decimal point, e.g. slots("□□.□□").
function slots(pattern, label) {
  const w = 42, h = 50; let x = 2, s = "";
  for (const c of pattern) {
    if (c === ".") { s += `<circle cx="${x + 8}" cy="${h - 4}" r="4" fill="${INK}"/>`; x += 18; }
    else { s += `<rect x="${x}" y="2" width="${w}" height="${h}" fill="#fff" stroke="${INK}" stroke-width="2"/>`; x += w + 8; }
  }
  return svg(x, h + 4, s, label, x);
}

window.TESTS["y7-number-sense"] = {
  title: "Number Sense – End of Topic Test",
  intro: "Answer every question. Show your working. The marks for each question are in brackets.",
  ansNote: "Marks are in brackets. Check each question you got wrong against the worksheet for that topic.",
  sections: [
    { name: "Section A – Number lines and place value", qs: [
      { q: "What number goes in the box?", svg: nline({ min: 200, max: 300, step: 20, labels: [200, 220], box: 260 }, "Number line from 200 to 300 with 5 equal gaps. 200 and 220 are labelled. There is a box at the 3rd mark."), m: 1,
        a: "260", w: ["Each gap: 220 − 200 = 20", "Count on: 220, 240, 260"] },
      { q: "What number goes in the box?", svg: nline({ min: 5, max: 6, step: 0.1, labels: [5, 6], box: 5.7 }, "Number line from 5 to 6 with 10 equal gaps. There is a box at the 7th mark."), m: 1,
        a: "5.7", w: ["10 gaps from 5 to 6, so each gap is 1 ÷ 10 = 0.1"] },
      { q: "Use the number line to work out ~2.8 + 0.6~", svg: nline({ min: 2.5, max: 3.5, step: 0.1, labels: [2.5, 3, 3.5] }, "Number line from 2.5 to 3.5 in steps of 0.1."), m: 1,
        a: "3.4", w: ["Jump to the next whole number: ~2.8 + 0.2 = 3~", "Then jump the rest: ~3 + 0.4 = 3.4~"] },
      { q: "The arrow points to the number halfway between 15 and 16. What is the number?", svg: nline({ min: 15, max: 16, step: 0.5, u: 160, arrow: 15.5, labels: [15, 16] }, "Number line from 15 to 16 with an arrow halfway between them."), m: 1,
        a: "15.5" },
      { q: "Put these numbers in order, starting with the smallest.", line: "746   674   764   647", m: 1,
        a: "647, 674, 746, 764", w: ["Compare the hundreds, then the tens"] },
      { q: "Write down the number that goes in the gap: ~649 = 600 + □ + 9~", m: 1,
        a: "40", w: ["649 is 6 hundreds, 4 tens and 9 ones"] },
      { q: "Write in figures.", parts: ["seven hundred and nine", "three million, forty thousand and six"], m: 2,
        a: "(a) 709 (b) 3 040 006", w: ["(a) 7 hundreds, 0 tens, 9 ones", "(b) 3 | 040 | 006: three million, then 040 in the thousands block, then 006"] },
      { q: "Write in figures.", parts: ["the number that has only five ones and three tenths", "the decimal which has 2 tenths, 6 hundreds and 4 ones"], m: 2,
        a: "(a) 5.3 (b) 604.2", w: ["(b) 6 hundreds, 0 tens, 4 ones, 2 tenths"] },
      { q: "Write these numbers in ascending order.", parts: ["~2.6   2.1   2.9   2.4~", "~4.7   4.07   4.75   4.5   4.57~"], m: 2,
        a: "(a) 2.1, 2.4, 2.6, 2.9 (b) 4.07, 4.5, 4.57, 4.7, 4.75", w: ["(b) Write each with 2 decimal places: 4.70, 4.07, 4.75, 4.50, 4.57"] }
    ] },
    { name: "Section B – Negative numbers", qs: [
      { q: "Look at the two thermometers.", parts: ["Write down the temperature on each thermometer.", "Which temperature is lower?"], svg: side([thermo({ min: -10, max: 10, step: 5, u: 8, reading: -2 }, "Thermometer A"), thermo({ min: -10, max: 10, step: 5, u: 8, reading: -6 }, "Thermometer B")], ["A", "B"], "Two thermometers from −10 to 10 degrees Celsius. A shows −2. B shows −6."), m: 2,
        a: "(a) A: −2°C, B: −6°C (b) −6°C", w: ["−6 is further below zero than −2"] },
      { q: "What number is the arrow pointing to?", svg: nline({ min: -8, max: 2, step: 1, labels: [0, 2], arrow: -5 }, "Number line from −8 to 2 in steps of 1. Only 0 and 2 are labelled. The arrow points 5 marks to the left of 0."), m: 1,
        a: "−5", w: ["Each gap is 1. Count back 5 from 0"] },
      { q: "Write < or > in each box.", cols: 3, parts: ["~−4 □ −9~", "~−12 □ 3~", "~−0.5 □ −0.2~"], m: 3,
        a: "(a) −4 > −9 (b) −12 < 3 (c) −0.5 < −0.2", w: ["The number further to the right on a number line is bigger"] },
      { q: "Write these numbers in ascending order.", line: "58   −85   −8   508   −580   5", m: 1,
        a: "−580, −85, −8, 5, 58, 508" },
      { q: "Write these numbers in ascending order.", line: "−3.4   3.1   −3.9   −3   0.5   −0.9", m: 1,
        a: "−3.9, −3.4, −3, −0.9, 0.5, 3.1", w: ["−3.9 is further below zero than −3.4"] }
    ] },
    { name: "Section C – Rounding", qs: [
      { q: "Round", cols: 2, parts: ["67 to the nearest 10", "450 to the nearest 100", "4962 to the nearest 100", "39 970 to the nearest 100"], m: 4,
        a: "(a) 70 (b) 500 (c) 5000 (d) 40 000", w: ["(b) The tens digit is 5, so round up", "(c) 4962 is between 4900 and 5000, and the tens digit is 6", "(d) 39 970 is between 39 900 and 40 000, and the tens digit is 7"] },
      { q: "Round", parts: ["8.6 to the nearest whole number", "14.49 to the nearest whole number", "36.84 to 1 decimal place", "5.276 to 2 decimal places"], m: 4,
        a: "(a) 9 (b) 14 (c) 36.8 (d) 5.28", w: ["(b) The tenths digit is 4, so round down", "(c) The hundredths digit is 4, so round down", "(d) The thousandths digit is 6, so round up"] },
      { q: "Round 6.385 to", cols: 2, parts: ["2 decimal places", "1 decimal place"], m: 2,
        a: "(a) 6.39 (b) 6.4", w: ["(a) The thousandths digit is 5, so round up", "(b) Round the original number 6.385: the hundredths digit is 8, so round up"] },
      { q: "Round 13.97 to 1 decimal place.", m: 1,
        a: "14.0", w: ["The hundredths digit is 7, so 9 tenths rounds up to 10 tenths", "13.9 becomes 14.0 (keep the 0 to show 1 decimal place)"] },
      { q: "When rounded to the nearest 1000, which two of these numbers round to 8000?", line: "7438   7562   8499   8501   6990", m: 2,
        a: "7562 and 8499", w: ["Numbers from 7500 up to 8499 round to 8000"] }
    ] },
    { name: "Section D – Problem solving", qs: [
      { q: "Five runners ran a race. Their times are shown below.", parts: ["Who won the race?", "Write the runners in order, fastest first."], svg: cards([{ title: "Ali", lines: ["12.48 s"] }, { title: "Ben", lines: ["12.4 s"] }, { title: "Cara", lines: ["12.09 s"] }, { title: "Dev", lines: ["12.5 s"] }, { title: "Ella", lines: ["12.39 s"] }], { bw: 96 }, "Race times: Ali 12.48 seconds, Ben 12.4 seconds, Cara 12.09 seconds, Dev 12.5 seconds, Ella 12.39 seconds."), m: 2,
        a: "(a) Cara (b) Cara, Ella, Ben, Ali, Dev", w: ["The fastest runner has the smallest time", "12.09 < 12.39 < 12.40 < 12.48 < 12.50"] },
      { q: "The midday temperatures in five cities are shown.", parts: ["Which city was the coldest?", "Write the cities in order, coldest first."], svg: cards([{ title: "Oslo", lines: ["−6°C"] }, { title: "Cairo", lines: ["24°C"] }, { title: "Moscow", lines: ["−11°C"] }, { title: "London", lines: ["3°C"] }, { title: "Toronto", lines: ["−9°C"] }], { bw: 96 }, "Oslo −6 degrees, Cairo 24 degrees, Moscow −11 degrees, London 3 degrees, Toronto −9 degrees."), m: 2,
        a: "(a) Moscow (b) Moscow, Toronto, Oslo, London, Cairo", w: ["−11 < −9 < −6 < 3 < 24"] },
      { q: "What number goes in the box?", svg: nline({ min: 0, max: 2, step: 0.4, u: 70, labels: [0, 2], box: 1.2 }, "Number line from 0 to 2 with 5 equal gaps. There is a box at the 3rd mark."), m: 2,
        a: "1.2", w: ["5 gaps from 0 to 2", "Each gap: 2 ÷ 5 = 0.4", "Count on: 0.4, 0.8, 1.2"] },
      { q: "A school raised £2846 for charity. The local newspaper said the school raised £2800. What has the newspaper rounded the amount to? Choose from: the nearest ten pounds, the nearest hundred pounds, the nearest thousand pounds.", m: 1,
        a: "The nearest hundred pounds", w: ["To the nearest ten pounds it would be £2850", "To the nearest thousand pounds it would be £3000"] },
      { q: "Spot the mistake. Amir writes:", lines: ["3.45 is bigger than 3.6", "because 45 is bigger than 6."], after: "Explain Amir's mistake. Which number is bigger?", m: 2,
        a: "3.6 is bigger", w: ["Amir compared 45 and 6 as whole numbers. Compare the tenths first.", "3.45 has 4 tenths and 3.6 has 6 tenths (3.6 = 3.60)", "So 3.45 < 3.6"] },
      { q: "Spot the mistake. Zara writes:", lines: ["Round 2.96 to 1 decimal place.", "The 6 rounds the 9 up to 10, so the answer is 2.10"], after: "Explain Zara's mistake, then write the correct answer.", m: 2,
        a: "3.0", w: ["9 tenths + 1 tenth = 10 tenths, which is 1 whole, so the ones digit goes up", "2.9 becomes 3.0 (keep the 0 to show 1 decimal place)"] }
    ] }
  ],
  ext: { name: "Stretch and challenge", prefix: "S", qs: [
    { q: "What number is halfway between 4.6 and 4.61?", m: 2,
      a: "4.605", w: ["4.6 = 4.600 and 4.61 = 4.610", "Halfway between 600 and 610 is 605"] },
    { q: "What number is the arrow pointing to?", svg: nline({ min: -1, max: 1, step: 0.25, u: 56, labels: [-1, 1], arrow: -0.75 }, "Number line from −1 to 1 with 8 equal gaps. The arrow points to the 1st mark after −1."), m: 2,
      a: "−0.75", w: ["8 gaps from −1 to 1, which is a distance of 2", "Each gap: 2 ÷ 8 = 0.25", "−1 + 0.25 = −0.75"] },
    { q: "Use each card once to make the largest 4-digit number that rounds to 6000 when rounded to the nearest 1000.", svg: digits(["3", "8", "1", "6"], "Digit cards 3, 8, 1 and 6."), m: 2,
      a: "6381", w: ["It must be from 5500 up to 6499", "So it starts with 6, and the hundreds digit must be 4 or less: use 3", "Then the largest digits left: 8 then 1"] },
    { q: "Put the four cards in the boxes to make the smallest number greater than 50.", svg: digits(["4", "1", "7", "9"], "Digit cards 4, 1, 7 and 9.") + slots("□□.□□", "Four empty boxes with a decimal point after the second box."), m: 2,
      a: "71.49", w: ["The tens digit must be 5 or more, so use the smallest of 7 and 9: 7", "Then put the cards left in order, smallest first: 1, 4, 9"] },
    { q: "Sam thinks of a whole number. Rounded to the nearest 10, it is 350. Rounded to the nearest 100, it is 300. The number is even. Find all the numbers it could be.", m: 2,
      a: "346 and 348", w: ["Nearest 10 is 350: the number is from 345 to 354", "Nearest 100 is 300: the number is less than 350", "So 345, 346, 347, 348 or 349. The even ones are 346 and 348"] },
    { q: "A piece of string is 24 cm long, to the nearest centimetre. What is the shortest it could be?", m: 1,
      a: "23.5 cm", w: ["Anything from 23.5 cm up to (but not including) 24.5 cm rounds to 24 cm"] },
    { q: "Round 1482 to", cols: 2, parts: ["the nearest 5", "the nearest 50"], m: 2,
      a: "(a) 1480 (b) 1500", w: ["(a) 1482 is between 1480 and 1485, and closer to 1480", "(b) 1482 is between 1450 and 1500, and closer to 1500 (18 away, not 32)"] }
  ] }
};
})();
