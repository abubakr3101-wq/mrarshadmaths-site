// Year 7 Autumn: Calculating with negative numbers. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { nline, thermo, machine } = window.Y7D;

// ---------- M106 Adding and subtracting with negative numbers ----------
NOTES.M106 = {
  notes: [
    { h: "Temperatures" },
    { p: "Colder means go **down** the thermometer (subtract). Warmer means go **up** (add)." },
    { ex: { q: "What temperature is 5°C colder than 2°C?", svg: thermo({ min: -5, max: 5, step: 5, reading: -3 }, "Thermometer from −5 to 5 showing −3."), w: ["2 − 5: go down 5 from 2", "**−3°C**"] } },
    { ex: { q: "What temperature is 7°C warmer than −3°C?", w: ["−3 + 7: go up 7 from −3", "**4°C**"] } },
    { h: "Using a number line" },
    { p: "Adding a positive number: move **right**. Subtracting a positive number: move **left**." },
    { ex: { q: "Work out −9 + 3.", svg: nline({ min: -10, max: 0, step: 1, labels: [-10, -9, -6, 0], jumps: [[-9, -6, "+3"]] }, "Number line from −10 to 0 with a jump of 3 to the right from −9 to −6."), w: ["Start at −9, move 3 right", "**−6**"] } },
    { ex: { q: "Work out −4 − 3.", svg: nline({ min: -8, max: 0, step: 1, labels: [-8, -7, -4, 0], jumps: [[-4, -7, "−3"]] }, "Number line from −8 to 0 with a jump of 3 to the left from −4 to −7."), w: ["Start at −4, move 3 left", "**−7**"] } },
    { h: "Subtracting a negative" },
    { p: "Subtracting a negative number is the same as adding the positive number: − (−3) = + 3." },
    { ex: { q: "Calculate −7 − (−3).", w: ["−7 − (−3) = −7 + 3", "**−4**"] } },
    { h: "Missing numbers" },
    { ex: { q: "Find the missing number: 9 + ? = 4", w: ["From 9 to 4 is 5 to the left", "**−5**"] } },
    { gaps: { gaps: [
      "Adding a positive number: move [?right] on the number line.",
      "Subtracting a positive number: move [?left] on the number line.",
      "Colder means the temperature goes [?down].",
      "−5 − (−2) is the same as −5 [?+|plus|add] 2, so the answer is [?−3]."
    ], bank: ["left", "right", "up", "down", "+"], hint: "Look at the number line examples above. The last one is like −7 − (−3)." } },
    { tip: "Two minus signs next to each other make a plus: 6 − (−2) = 6 + 2 = 8." }
  ],
  tries: [
    { q: "What temperature is 9°C colder than 4°C?", kind: "num", ans: -5, unit: "°C", hint: "Colder means subtract: start at 4 and go down 9.", w: ["4 − 9: go down 9 from 4", "**−5°C**"] },
    { q: "What temperature is 8°C warmer than −6°C?", kind: "num", ans: 2, neg: true, unit: "°C", hint: "Warmer means add: start at −6 and go up 8.", w: ["−6 + 8: go up 8 from −6", "**2°C**"] },
    { q: "Work out −7 + 4.", kind: "num", ans: -3, hint: "Start at −7 and move 4 to the right.", w: ["Start at −7, move 4 right", "**−3**"] },
    { q: "Work out −2 − 6.", kind: "num", ans: -8, hint: "Start at −2 and move 6 to the left.", w: ["Start at −2, move 6 left", "**−8**"] },
    { q: "Calculate −9 − (−5).", kind: "num", ans: -4, hint: "Subtracting −5 is the same as adding 5.", w: ["−9 − (−5) = −9 + 5", "**−4**"] },
    { q: "Find the missing number: 6 + ? = 1", kind: "num", ans: -5, hint: "On a number line, how far is it from 6 to 1, and which way?", w: ["From 6 to 1 is 5 to the left", "**−5**"] }
  ],
  sheet: {
    title: "Adding and Subtracting Negative Numbers",
    intro: "Use a number line or a thermometer to help.",
    toolkit: ["+ a positive: move right      − a positive: move left", "− (−3) is the same as + 3"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "−5 + 3", a: "−2" },
        { q: "−2 + 8", a: "6" },
        { q: "4 − 9", a: "−5" },
        { q: "−3 − 4", a: "−7" },
        { q: "−6 + 6", a: "0" },
        { q: "1 − 7", a: "−6" },
        { q: "−8 − (−2)", a: "−6" },
        { q: "−1 − (−5)", a: "4" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Start temperature", "Change", "New temperature"], rows: [
        { cells: ["4°C", "6 degrees colder", null], ans: [null, null, "−2°C"] },
        { cells: ["−5°C", "8 degrees warmer", null], ans: [null, null, "3°C"] },
        { cells: ["−1°C", "7 degrees colder", null], ans: [null, null, "−8°C"] },
        { cells: ["−9°C", "4 degrees warmer", null], ans: [null, null, "−5°C"] },
        { cells: ["0°C", "12 degrees colder", null], ans: [null, null, "−12°C"] }
      ] } },
      { name: "Section C – Number lines", note: "Use the number line to help you.", svg: nline({ min: -8, max: 4, step: 1 }, "Number line from −8 to 4."), cols: 2, qs: [
        { q: "−6 + 4", a: "−2" },
        { q: "−2 − 5", a: "−7" },
        { q: "−3 − (−6)", a: "3", w: ["−3 + 6"] },
        { q: "Find the difference between −4 and 3.", a: "7" }
      ] },
      { name: "Section D – Missing numbers", note: "Find the missing number.", cols: 2, qs: [
        { q: "~12 + □ = 7~", a: "−5" },
        { q: "~□ − 4 = −9~", a: "−5" },
        { q: "~−3 + □ = 2~", a: "5" },
        { q: "~6 − □ = 10~", a: "−4", w: ["6 − (−4) = 6 + 4"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out −4 − 3.", lines: ["−4 − 3 = −1"], a: "−7", w: ["Start at −4 and move 3 to the LEFT"] },
        { q: "Work out −5 − (−2).", lines: ["−5 − (−2) = −7"], a: "−3", w: ["Subtracting −2 is the same as adding 2: −5 + 2"] }
      ] }
    ],
    ext: { qs: [
      { q: "At midnight it is −6°C. By noon the temperature has risen 11 degrees. By evening it has fallen 3 degrees. What is the temperature in the evening?", a: "2°C", w: ["−6 + 11 = 5", "5 − 3"] },
      { q: "A lift is on floor −2. It goes up 5 floors, then down 7 floors. Which floor is it on now?", a: "Floor −4" },
      { q: "Two numbers add up to −3. Their difference is 7. Find the two numbers.", a: "2 and −5" },
      { q: "Show that −8 − (−8) = 0.", a: "−8 − (−8) = −8 + 8 = 0" }
    ] }
  }
};

// ---------- M288 Multiplying and dividing with negative numbers ----------
NOTES.M288 = {
  notes: [
    { h: "The sign rules" },
    { table: { head: ["Signs", "Answer", "Example"], rows: [["+ × +", "+", "3 × 4 = 12"], ["− × −", "+", "−3 × −4 = 12"], ["− × +", "−", "−3 × 4 = −12"], ["+ × −", "−", "3 × −4 = −12"]] } },
    { key: ["Same signs: the answer is positive", "Different signs: the answer is negative"] },
    { try: { q: "Work out:", hint: "First do 6 × 7 = 42. Then use the signs: same signs positive, different signs negative.", w: ["6 × 7 = 42", "a) both positive: **42**", "b) same signs: **42**", "c) different signs: **−42**", "d) different signs: **−42**"], parts: [
      { label: "a) ~6 × 7~", kind: "num", ans: 42, neg: true },
      { label: "b) ~−6 × −7~", kind: "num", ans: 42, neg: true },
      { label: "c) ~−6 × 7~", kind: "num", ans: -42 },
      { label: "d) ~6 × −7~", kind: "num", ans: -42 }
    ] } },
    { h: "Dividing" },
    { p: "The same rules work for division." },
    { ex: { q: "Calculate 24 ÷ −3,  −24 ÷ −3  and  −24 ÷ 3.", w: ["Different signs: 24 ÷ −3 = **−8**", "Same signs: −24 ÷ −3 = **8**", "Different signs: −24 ÷ 3 = **−8**"] } },
    { h: "Squaring a negative number" },
    { ex: { q: "Calculate (−4)².", w: ["(−4)² = −4 × −4", "Same signs: **16**"] } },
    { h: "Function machines" },
    { ex: { q: "Find the output when the input is 18.", svg: machine(["÷ −3", "+ 2"], "18", "?", "Function machine: input 18, divide by −3, add 2, output unknown."), w: ["18 ÷ −3 = −6", "−6 + 2 = **−4**"] } },
    { gaps: { gaps: [
      "Same signs: the answer is [?positive].",
      "Different signs: the answer is [?negative].",
      "~−8 × −3 =~ [?24]",
      "~−20 ÷ 4 =~ [?−5]",
      "~(−6)² =~ [?36]"
    ], bank: ["positive", "negative"], hint: "Look at the sign rules table at the top. (−6)² means −6 × −6." } },
    { tip: "A square is never negative: (−4)² = 16, not −16." }
  ],
  tries: [
    { q: "Calculate:", hint: "35 ÷ 5 = 7. Then use the signs.", w: ["35 ÷ 5 = 7", "Different signs: 35 ÷ −5 = **−7**", "Same signs: −35 ÷ −5 = **7**", "Different signs: −35 ÷ 5 = **−7**"], parts: [
      { label: "a) ~35 ÷ −5~", kind: "num", ans: -7 },
      { label: "b) ~−35 ÷ −5~", kind: "num", ans: 7, neg: true },
      { label: "c) ~−35 ÷ 5~", kind: "num", ans: -7 }
    ] },
    { q: "Calculate (−7)².", kind: "num", ans: 49, neg: true, hint: "(−7)² means −7 × −7. Same signs give a positive answer.", w: ["(−7)² = −7 × −7", "Same signs: **49**"] },
    { q: "Find the output when the input is 30.", svg: machine(["÷ −5", "− 1"], "30", "?", "Function machine: input 30, divide by −5, subtract 1, output unknown."), kind: "num", ans: -7, hint: "Do the first step: 30 ÷ −5. Then subtract 1 from your answer.", w: ["30 ÷ −5 = −6", "−6 − 1 = **−7**"] }
  ],
  sheet: {
    title: "Multiplying and Dividing Negative Numbers",
    intro: "Work out the number, then decide the sign.",
    toolkit: ["Same signs: positive      Different signs: negative", "(−5)² = −5 × −5 = 25"],
    sections: [
      { name: "Section A – Fluency", note: "Work out:", cols: true, qs: [
        { q: "6 × −3", a: "−18" },
        { q: "−7 × 5", a: "−35" },
        { q: "−4 × −8", a: "32" },
        { q: "−9 × −2", a: "18" },
        { q: "20 ÷ −5", a: "−4" },
        { q: "−36 ÷ 4", a: "−9" },
        { q: "−42 ÷ −6", a: "7" },
        { q: "−50 ÷ 10", a: "−5" }
      ] },
      { name: "Section B – Complete the grid", table: { head: ["×", "4", "−3", "−5"], rows: [
        { cells: ["2", null, null, null], ans: [null, "8", "−6", "−10"] },
        { cells: ["−6", null, null, null], ans: [null, "−24", "18", "30"] },
        { cells: ["−1", null, null, null], ans: [null, "−4", "3", "5"] }
      ] } },
      { name: "Section C – Squaring", note: "Work out:", cols: 2, qs: [
        { q: "(−5)²", a: "25" },
        { q: "(−9)²", a: "81" },
        { q: "(−10)²", a: "100" },
        { q: "−3 × −3 × −3", a: "−27", w: ["−3 × −3 = 9", "9 × −3"] }
      ] },
      { name: "Section D – Function machines", qs: [
        { q: "Find the output.", svg: machine(["× −4", "− 7"], "−5", "?", "Function machine: input −5, multiply by −4, subtract 7."), a: "13", w: ["−5 × −4 = 20", "20 − 7"] },
        { q: "Find the output.", svg: machine(["÷ −6", "+ 8"], "30", "?", "Function machine: input 30, divide by −6, add 8."), a: "3", w: ["30 ÷ −6 = −5", "−5 + 8"] },
        { q: "Find the missing number: ~□ × −7 = 56~", a: "−8" },
        { q: "Find the missing number: ~−48 ÷ □ = 6~", a: "−8" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out −3 × −5.", lines: ["−3 × −5 = −15"], a: "15", w: ["Same signs give a positive answer"] },
        { q: "Work out (−6)².", lines: ["(−6)² = −36"], a: "36", w: ["(−6)² = −6 × −6, and negative × negative is positive"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find two numbers that multiply to make −12 and add to make 1.", a: "4 and −3" },
      { q: "Work out (−2) × (−3) × (−4).", a: "−24", w: ["(−2) × (−3) = 6", "6 × (−4)"] },
      { q: "The output of this machine is 20. Find the input.", svg: machine(["× −5", "− 10"], "?", "20", "Function machine: unknown input, multiply by −5, subtract 10, output 20."), a: "−6", w: ["Work backwards: 20 + 10 = 30", "30 ÷ −5 = −6"] },
      { q: "Explain why (−7)² is positive.", a: "(−7)² = −7 × −7. Both numbers have the same sign, so the answer is positive: 49" }
    ] }
  }
};
})();
