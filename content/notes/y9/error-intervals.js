// Year 9 Spring: Error intervals and truncation. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { numberLine, rectDim, cards } = window.D;
// Number line from min to max with the interval lo ≤ x < hi shown (filled circle at lo, open at hi).
const iv = (min, max, step, lo, hi, label) => numberLine({ min, max, step, u: 400 / (max - min),
  pts: lo == null ? [] : [{ v: lo }, { v: hi, open: true }], range: lo == null ? undefined : [lo, hi] },
  label || (lo == null ? `Blank number line from ${min} to ${max}` : `Number line from ${min} to ${max} showing ${lo} ≤ x < ${hi}: filled circle at ${lo}, open circle at ${hi}.`));

NOTES.U657 = {
  notes: [
    { h: "What an error interval is" },
    { p: "When a number has been rounded, you don't know its exact value. The **error interval** gives every value it could have been." },
    { p: "Go **half a unit** down and half a unit up. If you round to 1 decimal place, the unit is 0.1, so go 0.05 each way." },
    { svg: iv(8.5, 8.7, 0.05, 8.55, 8.65, "Number line from 8.5 to 8.7. The error interval for 8.6 runs from a filled circle at 8.55 to an open circle at 8.65."), cap: "8.6 to 1 d.p.: anything from 8.55 up to (but not including) 8.65 rounds to 8.6." },
    { key: ["lower bound ≤ x < upper bound", "≤ at the bottom because the lower bound rounds up to the value. < at the top because the upper bound rounds up to the next value."] },
    { ex: { q: "A length is 8.6 cm, correct to 1 decimal place. Write its error interval.", w: ["Half of 0.1 is 0.05", "8.6 − 0.05 = 8.55 and 8.6 + 0.05 = 8.65", "**8.55 ≤ l < 8.65**"] } },
    { ex: { q: "A crowd is 3400, to the nearest 100. Write the error interval.", w: ["Half of 100 is 50", "**3350 ≤ n < 3450**"] } },
    { ex: { q: "x = 2.40, correct to 2 decimal places. Write the error interval.", w: ["Half of 0.01 is 0.005", "**2.395 ≤ x < 2.405**"] } },
    { ex: { q: "A number n rounded to the nearest 10 is 70. Complete: ☐ ≤ n < ☐", w: ["Half of 10 is 5", "**65** ≤ n < **75**"] } },
    { ex: { q: "y = 0.6, correct to 1 significant figure. Write the error interval.", w: ["The first significant figure is in the tenths, so the unit is 0.1", "Half of 0.1 is 0.05: **0.55 ≤ y < 0.65**"] } },
    { ex: { q: "t = 480, correct to 2 significant figures. Write the error interval.", w: ["The second significant figure is in the tens, so the unit is 10", "Half of 10 is 5: **475 ≤ t < 485**"] } },
    { tip: "Don't add and subtract a whole unit. 4.6 to 1 d.p. is 4.55 ≤ x < 4.65, not 4.5 ≤ x < 4.7." }
  ],
  sheet: {
    title: "Error Intervals",
    intro: "Write each answer as an inequality.",
    toolkit: ["Go half a unit down and half a unit up", "lower bound ≤ x < upper bound"],
    sections: [
      { name: "Section A – Fluency", note: "Write the error interval for x.", cols: true, qs: [
        { q: "x = 6, to the nearest whole number", a: "5.5 ≤ x < 6.5" }, { q: "x = 40, to the nearest 10", a: "35 ≤ x < 45" }, { q: "x = 7.3, to 1 d.p.", a: "7.25 ≤ x < 7.35" },
        { q: "x = 500, to the nearest 100", a: "450 ≤ x < 550" }, { q: "x = 0.8, to 1 d.p.", a: "0.75 ≤ x < 0.85" }, { q: "x = 4.27, to 2 d.p.", a: "4.265 ≤ x < 4.275" },
        { q: "x = 0.7, to 1 s.f.", a: "0.65 ≤ x < 0.75" }, { q: "x = 0.03, to 1 s.f.", a: "0.025 ≤ x < 0.035" }, { q: "x = 380, to 2 s.f.", a: "375 ≤ x < 385" },
        { q: "x = 6400, to 2 s.f.", a: "6350 ≤ x < 6450" }, { q: "x = 3.0, to 1 d.p.", a: "2.95 ≤ x < 3.05" }, { q: "x = 15.36, to 2 d.p.", a: "15.355 ≤ x < 15.365" }
      ] },
      { name: "Section B – Complete the table", note: "Fill in the lower and upper bounds.", table: { head: ["Measurement", "Rounded to", "Lower bound", "Upper bound"], rows: [
        { cells: ["12 cm", "nearest cm", null, null], ans: [null, null, "11.5 cm", "12.5 cm"] },
        { cells: ["250 g", "nearest 10 g", null, null], ans: [null, null, "245 g", "255 g"] },
        { cells: ["9.4 s", "1 d.p.", null, null], ans: [null, null, "9.35 s", "9.45 s"] },
        { cells: ["60 kg", "1 s.f.", null, null], ans: [null, null, "55 kg", "65 kg"] },
        { cells: ["£5.80", "nearest penny", null, null], ans: [null, null, "£5.795", "£5.805"] }
      ] } },
      { name: "Section C – Number lines", note: "Show the error interval on the number line. Use ● and ○.", qs: [
        { q: "x = 2.4, to 1 d.p.", svg: iv(2.3, 2.5, 0.05), a: "2.35 ≤ x < 2.45", asvg: iv(2.3, 2.5, 0.05, 2.35, 2.45) },
        { q: "x = 70, to the nearest 10", svg: iv(60, 80, 5), a: "65 ≤ x < 75", asvg: iv(60, 80, 5, 65, 75) }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "A plank is 2.6 m long, to 1 decimal place. What is the shortest it could be?", a: "2.55 m" },
        { q: "Kai is 162 cm tall, to the nearest cm. Write the error interval for his height, h.", a: "161.5 ≤ h < 162.5" },
        { q: "Which of these numbers round to 7.4 to 1 d.p.?   7.35   7.449   7.45   7.3", a: "7.35 and 7.449", w: ["7.35 ≤ x < 7.45"] },
        { q: "A lift's load is 600 kg, to the nearest 10 kg. Is it certain that the load is at least 598 kg? Explain.", a: "No", w: ["The load could be as low as 595 kg"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "x = 4.6, to 1 d.p. Write the error interval.", lines: ["4.5 ≤ x < 4.7"], a: "4.55 ≤ x < 4.65", w: ["Go half of 0.1 each way, not a whole 0.1"] },
        { q: "x = 300, to the nearest 100. Write the error interval.", lines: ["250 < x ≤ 350"], a: "250 ≤ x < 350", w: ["250 rounds up to 300, so it is included. 350 rounds up to 400, so it is not"] }
      ] }
    ],
    ext: { qs: [
      { q: "The sides of this rectangle are given to the nearest cm. Find the smallest possible perimeter and the smallest possible area.", svg: rectDim({ w: 240, h: 90, top: "8 cm", side: "3 cm" }, "A rectangle 8 cm by 3 cm, each measured to the nearest cm."), a: "Perimeter 20 cm, area 18.75 cm²", w: ["7.5 ≤ length < 8.5 and 2.5 ≤ width < 3.5", "2 × (7.5 + 2.5) = 20", "7.5 × 2.5 = 18.75"] },
      { q: "This square has sides of 5 cm, to the nearest cm. Write the error interval for its perimeter, P.", svg: rectDim({ w: 120, h: 120, top: "5 cm", side: "5 cm" }, "A square with sides 5 cm, to the nearest cm."), a: "18 ≤ P < 22", w: ["4.5 ≤ side < 5.5", "× 4"] },
      { q: "x = 0.47, correct to 2 significant figures. Write the error interval.", a: "0.465 ≤ x < 0.475", w: ["The second significant figure is in the hundredths"] }
    ] }
  }
};

NOTES.U108 = {
  notes: [
    { h: "Truncating means chopping" },
    { p: "To **truncate** a number, cut it off after a certain digit and throw the rest away. You never round up, so truncating always gives a number that is the same or smaller." },
    { table: { head: ["", "Rounded to 2 d.p.", "Truncated to 2 d.p."], rows: [["12.9876", "12.99", "12.98"], ["5.6512", "5.65", "5.65"], ["0.4999", "0.50", "0.49"]] } },
    { ex: { q: "Truncate 12.9876 to 2 decimal places.", w: ["Keep the first 2 decimal places: 12.98|76", "Throw away the rest: **12.98**"] } },
    { ex: { q: "Truncate 8.99 to a whole number.", w: ["Keep up to the units: 8|.99", "**8**"] } },
    { ex: { q: "Use a calculator to find √50, then truncate your answer to 1 decimal place.", w: ["√50 = 7.0710678…", "Keep 1 decimal place: **7.0**", "(Rounded to 1 d.p. it would be 7.1)"] } },
    { tip: "Keep a 0 if it is in the place you were asked for: 27.0391 truncated to 1 d.p. is 27.0, not 27." }
  ],
  sheet: {
    title: "Truncating Decimals",
    intro: "Truncate means cut off. Never round up.",
    toolkit: ["Keep the digits you need, throw away the rest", "Truncated value ≤ the original number"],
    sections: [
      { name: "Section A – Fluency", note: "Truncate:", cols: true, qs: [
        { q: "5.68 to 1 d.p.", a: "5.6" }, { q: "12.9876 to 2 d.p.", a: "12.98" }, { q: "3.14159 to 1 d.p.", a: "3.1" },
        { q: "6.47 to 1 d.p.", a: "6.4" }, { q: "0.4567 to 2 d.p.", a: "0.45" }, { q: "27.0391 to 1 d.p.", a: "27.0" },
        { q: "6.6666 to 2 d.p.", a: "6.66" }, { q: "99.95 to 1 d.p.", a: "99.9" }, { q: "0.0789 to 2 d.p.", a: "0.07" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Number", "Rounded to 1 d.p.", "Truncated to 1 d.p."], rows: [
        { cells: ["4.68", null, null], ans: [null, "4.7", "4.6"] },
        { cells: ["9.32", null, null], ans: [null, "9.3", "9.3"] },
        { cells: ["2.95", null, null], ans: [null, "3.0", "2.9"] },
        { cells: ["15.06", null, null], ans: [null, "15.1", "15.0"] },
        { cells: ["7.99", null, null], ans: [null, "8.0", "7.9"] }
      ] } },
      { name: "Section C – Calculator", note: "Work out each one, then truncate your answer to 2 d.p.", cols: true, qs: [
        { q: "√20", a: "4.47", w: ["4.4721…"] }, { q: "22 ÷ 7", a: "3.14", w: ["3.1428…"] }, { q: "π²", a: "9.86", w: ["9.8696…"] },
        { q: "5 ÷ 6", a: "0.83", w: ["0.8333…"] }, { q: "1.7³", a: "4.91", w: ["4.913"] }, { q: "√2 × √3", a: "2.44", w: ["2.4494…"] }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "A bank truncates interest to whole pence. The interest worked out as £12.4875. How much is paid?", a: "£12.48" },
        { q: "An engineer works out that a shelf can hold a maximum of 32.8 kg. The warning label only has room for a whole number of kilograms. What should the label say? Explain why it is truncated, not rounded.", a: "32 kg", w: ["Rounding gives 33 kg, which is more than the shelf can hold", "Truncating keeps the label safe"] },
        { q: "Which of these truncate to 4.3 to 1 d.p.?   4.29   4.3   4.35   4.399   4.4", a: "4.3, 4.35 and 4.399" },
        { q: "When does rounding to 1 d.p. give the same answer as truncating to 1 d.p.?", a: "When the second decimal digit is 0, 1, 2, 3 or 4", w: ["Then rounding goes down, which is the same as chopping"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Truncate 6.78 to 1 decimal place.", lines: ["6.8"], a: "6.7", w: ["That is rounding. Truncating just chops off the 8"] },
        { q: "Truncate 14.096 to 2 decimal places.", lines: ["14.1"], a: "14.09", w: ["Keep two decimal places and don't round up"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write {2/3} as a decimal. Truncate it to 4 d.p., then round it to 4 d.p.", a: "0.6666 and 0.6667", w: ["{2/3} = 0.666666…"] },
      { q: "A number truncated to 1 d.p. is 5.2. Rounded to 1 d.p. it is 5.3. Give a possible value of the number. What are all the values it could be?", a: "e.g. 5.27. Any x with 5.25 ≤ x < 5.3", w: ["Truncating: 5.2 ≤ x < 5.3", "Rounding: 5.25 ≤ x < 5.35"] },
      { q: "A lift can safely carry 1247.86 kg. The sign shows the maximum load to the nearest 10 kg below the safe limit. Each person is counted as 75 kg. What does the sign say, and how many people can travel at once?", svg: cards([{ title: "LIFT", lines: ["Max load: ? kg", "Max people: ?"] }], { bw: 200 }, "A lift sign with the maximum load and maximum number of people missing."), a: "1240 kg, 16 people", w: ["Truncate to the 10 below: 1240 kg", "1240 ÷ 75 = 16.53…, truncate to 16"] }
    ] }
  }
};

NOTES.U301 = {
  notes: [
    { h: "Error intervals after truncating" },
    { p: "If a number has been **truncated**, the real value could be anything from the number itself up to (but not including) the next value." },
    { svg: iv(3.5, 3.8, 0.05, 3.6, 3.7, "Number line from 3.5 to 3.8. The error interval for 3.6 truncated runs from a filled circle at 3.6 to an open circle at 3.7."), cap: "x truncated to 1 d.p. is 3.6, so 3.6 ≤ x < 3.7. Anything from 3.6 to 3.6999… chops down to 3.6." },
    { svg: iv(3.5, 3.8, 0.05, 3.55, 3.65, "Number line from 3.5 to 3.8. The error interval for 3.6 rounded runs from a filled circle at 3.55 to an open circle at 3.65."), cap: "Compare: x rounded to 1 d.p. is 3.6, so 3.55 ≤ x < 3.65." },
    { key: ["Truncated: value ≤ x < value + one unit", "Rounded: value − half a unit ≤ x < value + half a unit"] },
    { ex: { q: "x truncated to a whole number is 17. Write the error interval.", w: ["The unit is 1", "**17 ≤ x < 18**"] } },
    { ex: { q: "b truncated to 1 d.p. is 3.4. Complete: 3.4 ≤ b < ☐", w: ["Anything from 3.4 to 3.4999… truncates to 3.4", "3.4 ≤ b < **3.5**"] } },
    { ex: { q: "y truncated to 2 d.p. is 4.21. Write the error interval.", w: ["The unit is 0.01", "**4.21 ≤ y < 4.22**"] } },
    { ex: { q: "x truncated to 2 d.p. is 7.39. Write the error interval.", w: ["7.39 + 0.01 = 7.40", "**7.39 ≤ x < 7.4**"] } },
    { tip: "Read the question carefully: rounded and truncated give different intervals for the same number." }
  ],
  sheet: {
    title: "Error Intervals for Truncated Numbers",
    intro: "Write each answer as an inequality.",
    toolkit: ["Truncated: value ≤ x < value + one unit", "Rounded: go half a unit each way"],
    sections: [
      { name: "Section A – Fluency", note: "x has been truncated. Write the error interval.", cols: true, qs: [
        { q: "x = 56.1, to 1 d.p.", a: "56.1 ≤ x < 56.2" }, { q: "x = 4.3, to 1 d.p.", a: "4.3 ≤ x < 4.4" }, { q: "x = 7.25, to 2 d.p.", a: "7.25 ≤ x < 7.26" },
        { q: "x = 0.6, to 1 d.p.", a: "0.6 ≤ x < 0.7" }, { q: "x = 5.29, to 2 d.p.", a: "5.29 ≤ x < 5.3" }, { q: "x = 12.09, to 2 d.p.", a: "12.09 ≤ x < 12.1" },
        { q: "Complete: 2.8 ≤ x < ☐ (x truncated to 1 d.p. is 2.8)", a: "2.9" }, { q: "Complete: ☐ ≤ x < ☐ (x truncated to 1 d.p. is 0.4)", a: "0.4 ≤ x < 0.5" }, { q: "x = 9.99, to 2 d.p.", a: "9.99 ≤ x < 10" }
      ] },
      { name: "Section B – Rounded or truncated?", table: { head: ["Value", "How it was found", "Error interval"], rows: [
        { cells: ["5.4", "rounded to 1 d.p.", null], ans: [null, null, "5.35 ≤ x < 5.45"] },
        { cells: ["5.4", "truncated to 1 d.p.", null], ans: [null, null, "5.4 ≤ x < 5.5"] },
        { cells: ["23", "rounded to the nearest whole number", null], ans: [null, null, "22.5 ≤ x < 23.5"] },
        { cells: ["23", "truncated to a whole number", null], ans: [null, null, "23 ≤ x < 24"] },
        { cells: ["6.82", "rounded to 2 d.p.", null], ans: [null, null, "6.815 ≤ x < 6.825"] },
        { cells: ["6.82", "truncated to 2 d.p.", null], ans: [null, null, "6.82 ≤ x < 6.83"] }
      ] } },
      { name: "Section C – Number lines", note: "Show the error interval on the number line. Use ● and ○.", qs: [
        { q: "x truncated to 1 d.p. is 2.4", svg: iv(2.3, 2.6, 0.05), a: "2.4 ≤ x < 2.5", asvg: iv(2.3, 2.6, 0.05, 2.4, 2.5) },
        { q: "x rounded to 1 d.p. is 2.4", svg: iv(2.3, 2.6, 0.05), a: "2.35 ≤ x < 2.45", asvg: iv(2.3, 2.6, 0.05, 2.35, 2.45) }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "Ages are truncated: Mia says she is 13. Write the error interval for her exact age, a years.", a: "13 ≤ a < 14" },
        { q: "A scale truncates to 1 d.p. It shows 8.7 kg. Could the real mass be 8.75 kg? Could it be 8.65 kg?", a: "8.75 kg: yes. 8.65 kg: no", w: ["8.7 ≤ m < 8.8"] },
        { q: "Ali's stopwatch truncates to whole seconds and shows 45 s. Ben's time is 45 s to the nearest second. Could Ben have been faster than Ali? Explain.", a: "Yes", w: ["Ali: 45 ≤ t < 46", "Ben: 44.5 ≤ t < 45.5, so Ben could have taken 44.8 s"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "x truncated to 1 d.p. is 6.2. Write the error interval.", lines: ["6.15 ≤ x < 6.25"], a: "6.2 ≤ x < 6.3", w: ["That is the interval for rounding, not truncating"] },
        { q: "x truncated to a whole number is 8. Write the error interval.", lines: ["8 ≤ x ≤ 9"], a: "8 ≤ x < 9", w: ["9 truncates to 9, so 9 is not included"] }
      ] }
    ],
    ext: { qs: [
      { q: "x truncated to 1 d.p. is 2.7. y rounded to 1 d.p. is 2.7. Show both error intervals on the number line. Which values could be both x and y?", svg: iv(2.6, 2.85, 0.05), a: "2.7 ≤ value < 2.75", w: ["x: 2.7 ≤ x < 2.8", "y: 2.65 ≤ y < 2.75"] },
      { q: "a truncated to a whole number is 5 and b truncated to a whole number is 3. Write the error interval for a + b.", a: "8 ≤ a + b < 10", w: ["5 ≤ a < 6 and 3 ≤ b < 4"] },
      { q: "The side of this square is measured and truncated to 1 d.p. It shows 4.2 cm. Write the error interval for the perimeter, P.", svg: rectDim({ w: 120, h: 120, top: "4.2 cm", side: "4.2 cm" }, "A square with sides 4.2 cm, truncated to 1 decimal place."), a: "16.8 ≤ P < 17.2", w: ["4.2 ≤ side < 4.3", "× 4"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9EI = { iv };
const EI = (a, v = "x") => ({ kind: "ineq", ans: a, label: `Error interval (like 2.5 ≤ ${v} < 3.5)`, keys: ["≤"] });
NOTES.U657.t = [
  ["A mass is 4.3 kg, correct to 1 decimal place. Write its error interval, using m.", EI("4.25 ≤ m < 4.35", "m"), "Half of 0.1 is 0.05.", ["4.3 − 0.05 = 4.25 and 4.3 + 0.05 = 4.35", "4.25 ≤ m < 4.35"]],
  ["A school has 1200 pupils, to the nearest 100. Write the error interval, using n.", EI("1150 ≤ n < 1250", "n"), "Half of 100 is 50.", ["1150 ≤ n < 1250"]],
  ["x = 5.70, correct to 2 decimal places. Write the error interval.", EI("5.695 ≤ x < 5.705"), "Half of 0.01 is 0.005.", ["5.695 ≤ x < 5.705"]],
  ["A number n rounded to the nearest 10 is 140. Complete: □ ≤ n < □", [["Lower bound", 135], ["Upper bound", 145]], "Half of 10 is 5.", ["135 ≤ n < 145"]],
  ["y = 0.08, correct to 1 significant figure. Write the error interval.", EI("0.075 ≤ y < 0.085", "y"), "The first significant figure is in the hundredths.", ["The unit is 0.01, half is 0.005", "0.075 ≤ y < 0.085"]],
  ["t = 6300, correct to 2 significant figures. Write the error interval.", EI("6250 ≤ t < 6350", "t"), "The second significant figure is in the hundreds.", ["The unit is 100, half is 50", "6250 ≤ t < 6350"]]
];
NOTES.U657.g = [["For a number rounded to the nearest 10, the bounds are [?5] below and 5 above.", "The lower bound uses [?≤|<=] and the upper bound uses <."], ["5", "10", "≤", "<"]];
const TRS = { strict: "Nearly! Keep the digits you were asked for, even a 0 at the end.", label: "Your answer" };
NOTES.U108.t = [
  ["Truncate 7.4592 to 2 decimal places.", "7.45", "Keep the first 2 decimal places, throw away the rest.", ["7.45|92", "7.45"], TRS],
  ["Truncate 15.97 to a whole number.", "15", "Keep up to the units.", ["15|.97", "15"], TRS],
  ["Use a calculator to find √90, then truncate your answer to 1 decimal place.", "9.4", "√90 = 9.4868…", ["√90 = 9.4868…", "Keep 1 decimal place: 9.4", "(Rounded to 1 d.p. it would be 9.5)"], TRS]
];
NOTES.U108.g = [["Truncating means you just [?cut off|chop off] the digits, without rounding.", "5.68 truncated to 1 d.p. is [?5.6], but rounded it is 5.7."], null, "Never round up when you truncate."];
NOTES.U301.t = [
  ["x truncated to a whole number is 23. Write the error interval.", EI("23 ≤ x < 24"), "The unit is 1.", ["23 ≤ x < 24"]],
  ["b truncated to 1 d.p. is 6.8. Complete: 6.8 ≤ b < □", 6.9, "Anything from 6.8 to 6.8999… truncates to 6.8.", ["6.8 ≤ b < 6.9"]],
  ["y truncated to 2 d.p. is 1.57. Write the error interval.", EI("1.57 ≤ y < 1.58", "y"), "The unit is 0.01.", ["1.57 ≤ y < 1.58"]],
  ["x truncated to 2 d.p. is 2.49. Write the error interval.", EI("2.49 ≤ x < 2.5"), "2.49 + 0.01 = 2.50.", ["2.49 + 0.01 = 2.50", "2.49 ≤ x < 2.5"]]
];
NOTES.U301.g = [["For a truncated number, the interval starts at the [?value] and goes up by one unit."], ["value", "half"]];
})();
