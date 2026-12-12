// Year 7 Summer: Fractions, decimals and percentages. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const tb = window.D.tbl;

// ---------- M958 Fractions and decimals ----------
NOTES.M958 = {
  notes: [
    { h: "Tenths and hundredths" },
    { table: { head: ["Decimal", "Fraction"], rows: [["0.3", "{3/10}"], ["0.9", "{9/10}"], ["0.59", "{59/100}"], ["0.03", "{3/100}"], ["0.47", "{47/100}"], ["0.09", "{9/100}"]] } },
    { p: "One decimal place means tenths. Two decimal places means hundredths." },
    { h: "Simplifying" },
    { ex: { q: "Write as fractions in their simplest form: a) 0.8 b) 0.05 c) 0.44", w: ["a) ~{8/10} = **{4/5}**~", "b) ~{5/100} = **{1/20}**~", "c) ~{44/100} = **{11/25}**~"] } },
    { h: "Fractions to decimals" },
    { p: "Find an equivalent fraction with a denominator of 10 or 100." },
    { ex: { q: "Write as decimals: a) {3/5} b) {1/20} c) {12/25}", w: ["a) ~{3/5} = {6/10}~ = **0.6**", "b) ~{1/20} = {5/100}~ = **0.05**", "c) ~{12/25} = {48/100}~ = **0.48**"] } },
    { tip: "0.07 is seven hundredths, not seven tenths. Look at which column the digit is in." }
  ],
  sheet: {
    title: "Fractions and Decimals",
    toolkit: ["0.1 = {1/10}, 0.01 = {1/100}", "Simplify by dividing top and bottom by the same number", "Fraction to decimal: make the denominator 10 or 100"],
    sections: [
      { name: "Section A – Fluency", note: "Convert.", cols: true, qs: [
        { q: "0.7 as a fraction", a: "{7/10}" },
        { q: "{3/10} as a decimal", a: "0.3" },
        { q: "0.23 as a fraction", a: "{23/100}" },
        { q: "0.09 as a fraction", a: "{9/100}" },
        { q: "{61/100} as a decimal", a: "0.61" },
        { q: "{7/100} as a decimal", a: "0.07" }
      ] },
      { name: "Section B – Complete the table", note: "Give each fraction in its simplest form.", table: { head: ["Decimal", "Fraction"], rows: [
        { cells: ["0.4", null], ans: [null, "{2/5}"] },
        { cells: ["0.25", null], ans: [null, "{1/4}"] },
        { cells: ["0.06", null], ans: [null, "{3/50}"] },
        { cells: ["0.65", null], ans: [null, "{13/20}"] },
        { cells: ["0.36", null], ans: [null, "{9/25}"] },
        { cells: ["0.5", null], ans: [null, "{1/2}"] }
      ] } },
      { name: "Section C – Fractions to decimals", note: "Write as a decimal.", cols: true, qs: [
        { q: "{2/5}", a: "0.4", w: ["{4/10}"] },
        { q: "{3/4}", a: "0.75", w: ["{75/100}"] },
        { q: "{7/20}", a: "0.35", w: ["{35/100}"] },
        { q: "{9/50}", a: "0.18", w: ["{18/100}"] },
        { q: "{11/25}", a: "0.44", w: ["{44/100}"] },
        { q: "{3/20}", a: "0.15", w: ["{15/100}"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Write 0.125 as a fraction in its simplest form.", a: "{1/8}", w: ["{125/1000}"] },
        { q: "Write 1{3/5} as a decimal.", a: "1.6" },
        { q: "Write 2.35 as a mixed number in its simplest form.", a: "2{7/20}", w: ["~0.35 = {35/100} = {7/20}~"] },
        { q: "Which is bigger, 0.3 or {1/4}? Explain.", a: "0.3", w: ["{1/4} = 0.25"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 0.7 as a fraction.", lines: ["0.7 = {1/7}"], a: "{7/10}", w: ["The 7 is in the tenths column"] },
        { q: "Write {3/5} as a decimal.", lines: ["{3/5} = 0.35"], a: "0.6", w: ["Make the denominator 10: ~{3/5} = {6/10}~"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write {3/8} as a decimal.", a: "0.375", w: ["{1/8} = 0.125", "3 × 0.125"] },
      { q: "Write a decimal that is between {1/5} and {1/4}.", a: "Any decimal between 0.2 and 0.25, e.g. 0.22" },
      { q: "Work out ~0.2 + {1/4} + {3/20}~. Give the answer as a fraction in its simplest form.", a: "{3/5}", w: ["0.2 + 0.25 + 0.15 = 0.6"] },
      { q: "Write {17/200} as a decimal.", a: "0.085", w: ["{8.5/100}"] }
    ] }
  }
};

// ---------- M264 Fractions, decimals and percentages ----------
NOTES.M264 = {
  notes: [
    { h: "Per cent means out of 100" },
    { ex: { q: "Write a) 37% as a fraction b) {61/100} as a percentage", w: ["a) **{37/100}**", "b) **61%**"] } },
    { ex: { q: "Write 45% as a fraction in its simplest form.", w: ["~{45/100} = **{9/20}**~"] } },
    { h: "Fractions to percentages" },
    { p: "Make the denominator 100." },
    { ex: { q: "Write as percentages: a) {3/10} b) {7/50} c) {3/5} d) {9/20} e) {6/25}", w: ["a) {30/100} = **30%**", "b) {14/100} = **14%**", "c) {60/100} = **60%**", "d) {45/100} = **45%**", "e) {24/100} = **24%**"] } },
    { h: "Decimals and percentages" },
    { key: ["Decimal to percentage: × 100", "Percentage to decimal: ÷ 100"] },
    { ex: { q: "Write a) 0.62 as a percentage b) 0.4 as a percentage c) 7% as a decimal", w: ["a) **62%**", "b) 0.40 = **40%**", "c) 7 ÷ 100 = **0.07**"] } },
    { table: { head: ["Fraction", "Decimal", "Percentage"], rows: [["{1/2}", "0.5", "50%"], ["{1/4}", "0.25", "25%"], ["{3/4}", "0.75", "75%"], ["{1/5}", "0.2", "20%"], ["{1/10}", "0.1", "10%"], ["{1/100}", "0.01", "1%"]] } },
    { tip: "Learn the table above. These come up all the time." }
  ],
  sheet: {
    title: "Fractions, Decimals and Percentages",
    toolkit: ["Per cent = out of 100", "Decimal × 100 = percentage", "Percentage ÷ 100 = decimal"],
    sections: [
      { name: "Section A – Fluency", note: "Convert.", cols: true, qs: [
        { q: "23% as a fraction", a: "{23/100}" },
        { q: "{71/100} as a percentage", a: "71%" },
        { q: "0.58 as a percentage", a: "58%" },
        { q: "0.3 as a percentage", a: "30%" },
        { q: "9% as a decimal", a: "0.09" },
        { q: "85% as a decimal", a: "0.85" }
      ] },
      { name: "Section B – Complete the table", note: "Give fractions in their simplest form.", table: { head: ["Fraction", "Decimal", "Percentage"], rows: [
        { cells: ["{1/2}", null, null], ans: [null, "0.5", "50%"] },
        { cells: [null, "0.25", null], ans: ["{1/4}", null, "25%"] },
        { cells: [null, null, "40%"], ans: ["{2/5}", "0.4", null] },
        { cells: ["{7/10}", null, null], ans: [null, "0.7", "70%"] },
        { cells: [null, "0.06", null], ans: ["{3/50}", null, "6%"] },
        { cells: ["{13/20}", null, null], ans: [null, "0.65", "65%"] }
      ] } },
      { name: "Section C – Applied", note: "Write percentages as fractions in their simplest form, and fractions as percentages.", cols: 2, qs: [
        { q: "20%", a: "{1/5}" },
        { q: "75%", a: "{3/4}" },
        { q: "35%", a: "{7/20}" },
        { q: "8%", a: "{2/25}" },
        { q: "{9/10}", a: "90%" },
        { q: "{17/50}", a: "34%" },
        { q: "{11/20}", a: "55%" },
        { q: "{7/25}", a: "28%" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Mia got {3/4} of the questions in a test right. What percentage is that?", a: "75%" },
        { q: "Write {1/8} as a percentage.", a: "12.5%", w: ["{1/8} = 0.125"] },
        { q: "Write 0.045 as a percentage.", a: "4.5%" },
        { q: "Sam says 0.5% is the same as {1/2}. Is he right? Explain.", a: "No. {1/2} = 50%. 0.5% = {1/200}" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 0.4 as a percentage.", lines: ["0.4 = 4%"], a: "40%", w: ["Multiply by 100: 0.4 × 100 = 40"] },
        { q: "Write {3/20} as a percentage.", lines: ["{3/20} = 3%"], a: "15%", w: ["The denominator must be 100 first: ~{3/20} = {15/100}~"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write 2.5 as a percentage.", a: "250%" },
      { q: "Write {1/3} as a percentage to 1 decimal place.", a: "33.3%" },
      { q: "Write 150% as a mixed number.", a: "1{1/2}" },
      { q: "Write 12.5% as a fraction in its simplest form.", a: "{1/8}", w: ["{12.5/100} = {125/1000}"] }
    ] }
  }
};

// ---------- M553 Ordering fractions, decimals and percentages ----------
NOTES.M553 = {
  notes: [
    { h: "Make them all the same type" },
    { p: "To compare values, change them all to decimals or all to percentages." },
    { ex: { q: "Order from smallest: 63%, 36%, 6%, 60%", w: ["**6%, 36%, 60%, 63%**"] } },
    { ex: { q: "Order from smallest: 0.4, 0.38, 0.415, 0.04", w: ["Line up the decimal points. Add zeros: 0.400, 0.380, 0.415, 0.040", "**0.04, 0.38, 0.4, 0.415**"] } },
    { ex: { q: "Order from smallest: {3/5}, {13/20}, {16/25}", w: ["Out of 100: 60, 65, 64", "**{3/5}, {16/25}, {13/20}**"] } },
    { ex: { q: "Order from smallest: {37/100}, 0.4, 35%", w: ["As percentages: 37%, 40%, 35%", "**35%, {37/100}, 0.4**"] } },
    { ex: { q: "Order from smallest: {3/4}, 0.7, 72%, 0.07, {2/5}", w: ["As percentages: 75%, 70%, 72%, 7%, 40%", "**0.07, {2/5}, 0.7, 72%, {3/4}**"] } },
    { tip: "Write the original values in your final answer, not the converted ones." }
  ],
  sheet: {
    title: "Ordering Fractions, Decimals and Percentages",
    toolkit: ["Change everything to percentages (or decimals)", "Decimals: line up the points and fill with zeros", "Answer with the original values"],
    sections: [
      { name: "Section A – Fluency", note: "Write in order, smallest first.", cols: 2, qs: [
        { q: "45%, 54%, 5%, 40%", a: "5%, 40%, 45%, 54%" },
        { q: "8%, 80%, 18%, 81%", a: "8%, 18%, 80%, 81%" },
        { q: "0.6, 0.06, 0.65, 0.605", a: "0.06, 0.6, 0.605, 0.65" },
        { q: "0.3, 0.29, 0.31, 0.209", a: "0.209, 0.29, 0.3, 0.31" },
        { q: "{7/10}, {3/4}, {13/20}", a: "{13/20}, {7/10}, {3/4}", w: ["70%, 75%, 65%"] },
        { q: "{2/5}, {9/25}, {21/50}", a: "{9/25}, {2/5}, {21/50}", w: ["40%, 36%, 42%"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Value", "Decimal", "Percentage"], rows: [
        { cells: ["{3/5}", null, null], ans: [null, "0.6", "60%"] },
        { cells: ["0.58", "0.58", null], ans: [null, null, "58%"] },
        { cells: ["62%", null, "62%"], ans: [null, "0.62", null] },
        { cells: ["{11/20}", null, null], ans: [null, "0.55", "55%"] },
        { cells: ["{3/50}", null, null], ans: [null, "0.06", "6%"] }
      ] } },
      { name: "Section C – Mixed lists", note: "Write in order, smallest first.", cols: 2, qs: [
        { q: "{43/100}, 0.4, 45%", a: "0.4, {43/100}, 45%" },
        { q: "0.7, {3/4}, 72%", a: "0.7, 72%, {3/4}" },
        { q: "{1/4}, 0.2, 22%", a: "0.2, 22%, {1/4}" },
        { q: "{9/20}, 0.5, 48%", a: "{9/20}, 48%, 0.5" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Use your table from Section B. Write the five values in order, smallest first.", a: "{3/50}, {11/20}, 0.58, {3/5}, 62%" },
        { q: "Write in order, smallest first: 0.35, {1/4}, 32%, 0.03, {3/10}", a: "0.03, {1/4}, {3/10}, 32%, 0.35", w: ["35%, 25%, 32%, 3%, 30%"] },
        { q: "Write in order, largest first: {2/5}, 0.42, 4%, 0.044, 39%", a: "0.42, {2/5}, 39%, 0.044, 4%", w: ["40%, 42%, 4%, 4.4%, 39%"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct order.", qs: [
        { q: "Order from smallest: 0.5, 0.45, 0.405", lines: ["0.5, 0.405, 0.45 because more digits means bigger"], a: "0.405, 0.45, 0.5", w: ["Compare 0.500, 0.450, 0.405"] },
        { q: "Order from smallest: {1/4}, 0.3, 20%", lines: ["{1/4}, 20%, 0.3 because {1/4} has the smallest numbers"], a: "20%, {1/4}, 0.3", w: ["25%, 30%, 20%"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write a fraction, a decimal and a percentage that are all between 0.6 and {2/3}.", a: "For example {13/20}, 0.62, 64%" },
      { q: "Which is closest to {1/2}: 0.48, 53% or {11/20}?", a: "0.48", w: ["2% away, 3% away, 5% away"] },
      { q: "Team A won {7/20} of their games. Team B won 0.36 of theirs. Team C won 34%. Which team did best?", a: "Team B", w: ["35%, 36%, 34%"] },
      { q: "Put these in order, smallest first: 1.2, 115%, 1{1/4}, {6/5}", a: "115%, 1.2 and {6/5} (equal), 1{1/4}", w: ["115%, 120%, 125%, 120%"] }
    ] }
  }
};

// ---------- M235 Writing one number as a percentage of another ----------
const TRAVEL = tb([["", "Walk", "Bus", "Car", "Total"], ["Boys", "14", "9", "7", "30"], ["Girls", "10", "6", "4", "20"], ["Total", "24", "15", "11", "50"]], "Two-way table of how pupils travel to school.", 70);
NOTES.M235 = {
  notes: [
    { h: "Make a fraction, then a percentage" },
    { key: ["Write the part as a fraction of the whole", "Change it to a percentage: make the denominator 100, or divide and × 100"] },
    { ex: { q: "Ali scored 7 out of 10. What percentage is that?", w: ["~{7/10} = {70/100}~", "**70%**"] } },
    { ex: { q: "27 of the 60 pupils in a year have a pet. What percentage is that?", w: ["~{27/60}~ = 27 ÷ 60 = 0.45", "0.45 × 100 = **45%**"] } },
    { ex: { q: "A £48 jumper is reduced by £3.60. What percentage is the reduction?", w: ["3.60 ÷ 48 = 0.075", "**7.5%**"] } },
    { ex: { q: "17 out of 23 seeds grew. What percentage is that? Give your answer to 1 decimal place.", w: ["17 ÷ 23 = 0.73913...", "× 100 = 73.913...", "**73.9%**"] } },
    { tip: "Always put the part on top and the whole underneath." }
  ],
  sheet: {
    title: "Percentages of Amounts",
    toolkit: ["Percentage = part ÷ whole × 100", "Out of 10, 20, 25 or 50: make it out of 100"],
    sections: [
      { name: "Section A – Fluency", note: "Write each score as a percentage.", cols: true, qs: [
        { q: "7 out of 10", a: "70%" },
        { q: "9 out of 20", a: "45%" },
        { q: "13 out of 25", a: "52%" },
        { q: "31 out of 50", a: "62%" },
        { q: "6 out of 8", a: "75%" },
        { q: "12 out of 40", a: "30%" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Score", "Out of", "Percentage"], rows: [
        { cells: ["18", "20", null], ans: [null, null, "90%"] },
        { cells: ["21", "25", null], ans: [null, null, "84%"] },
        { cells: ["33", "60", null], ans: [null, null, "55%"] },
        { cells: ["54", "80", null], ans: [null, null, "67.5%"] },
        { cells: ["45", "120", null], ans: [null, null, "37.5%"] }
      ] } },
      { name: "Section C – Applied", note: "Give answers to 1 decimal place where needed.", qs: [
        { q: "A £84 coat is reduced by £12.60. What percentage is the reduction?", a: "15%", w: ["12.6 ÷ 84 = 0.15"] },
        { q: "A £120 bike has a £9 discount. What percentage is the discount?", a: "7.5%", w: ["9 ÷ 120 = 0.075"] },
        { q: "5 out of 7 days were sunny. What percentage is that?", a: "71.4%", w: ["5 ÷ 7 × 100 = 71.428..."] },
        { q: "29 out of 37 pupils passed a test. What percentage passed?", a: "78.4%", w: ["29 ÷ 37 × 100 = 78.378..."] }
      ] },
      { name: "Section D – Using a table", note: "The table shows how 50 pupils travel to school.", svg: TRAVEL, qs: [
        { q: "What percentage of the girls walk?", a: "50%", w: ["{10/20}"] },
        { q: "What percentage of all the pupils come by car?", a: "22%", w: ["{11/50} = {22/100}"] },
        { q: "What percentage of the bus users are boys?", a: "60%", w: ["{9/15} = 0.6"] },
        { q: "What percentage of the boys do not walk?", a: "53.3%", w: ["16 ÷ 30 × 100 = 53.33..."] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 7 out of 20 as a percentage.", lines: ["7 out of 20 = 7%"], a: "35%", w: ["7% means 7 out of 100", "~{7/20} = {35/100}~"] },
        { q: "What percentage of £24 is £6?", lines: ["24 ÷ 6 = 4, so 4%"], a: "25%", w: ["The part goes on top: 6 ÷ 24 = 0.25"] }
      ] }
    ],
    ext: { qs: [
      { q: "Amy scored 42 out of 60. Ben scored 34 out of 50. Who did better?", a: "Amy (70% compared with 68%)" },
      { q: "In a class, 12 pupils are boys and 18 are girls. What percentage are boys?", a: "40%", w: ["Total 30", "12 ÷ 30"] },
      { q: "A plant grew from 20 cm to 23 cm. What percentage of its old height did it grow?", a: "15%", w: ["3 ÷ 20"] },
      { q: "What percentage of an hour is 18 minutes?", a: "30%", w: ["18 ÷ 60"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M958.t = [
  ["Write as fractions in their simplest form:", [["a) 0.6", "3/5"], ["b) 0.04", "1/25"], ["c) 0.35", "7/20"]], "0.6 is 6 tenths. 0.04 is 4 hundredths. 0.35 is 35 hundredths.", ["a) {6/10} = **{3/5}**", "b) {4/100} = **{1/25}**", "c) {35/100} = **{7/20}**"]],
  ["Write as decimals:", [["a) {4/5}", 0.8], ["b) {3/20}", 0.15], ["c) {7/25}", 0.28]], "Make the denominator 10 or 100.", ["a) {8/10} = **0.8**", "b) {15/100} = **0.15**", "c) {28/100} = **0.28**"]]
];
NOTES.M958.g = [["0.3 = {3/[?10]}", "0.07 = {7/[?100]}", "{1/4} = [?0.25]"], ["10", "100", "0.25"]];
NOTES.M264.t = [
  ["Write:", [["a) 43% as a fraction", "43/100"], ["b) {29/100} as a percentage", "29%|29"]], "Per cent means out of 100.", ["a) **{43/100}**", "b) **29%**"]],
  ["Write 35% as a fraction in its simplest form.", "7/20", "{35/100}, then divide by 5.", ["{35/100} = {7/20}"]],
  ["Write as percentages:", [["a) {7/10}", "70%|70"], ["b) {9/50}", "18%|18"], ["c) {4/5}", "80%|80"], ["d) {11/20}", "55%|55"], ["e) {8/25}", "32%|32"]], "Make each denominator 100.", ["a) **70%**", "b) {18/100} = **18%**", "c) {80/100} = **80%**", "d) {55/100} = **55%**", "e) {32/100} = **32%**"]],
  ["Write:", [["a) 0.47 as a percentage", "47%|47"], ["b) 0.9 as a percentage", "90%|90"], ["c) 3% as a decimal", 0.03]], "Decimal to percentage: × 100. Percentage to decimal: ÷ 100.", ["a) **47%**", "b) 0.90 = **90%**", "c) 3 ÷ 100 = **0.03**"]]
];
NOTES.M264.g = [["Per cent means out of [?100].", "{1/2} = 0.5 = [?50]%", "To change a decimal to a percentage, multiply by [?100]."], ["10", "100", "50"]];
NOTES.M553.t = [
  ["Order from smallest: 54%, 45%, 5%, 50%", "5%, 45%, 50%, 54%", "Compare the percentages. Type them with commas.", ["5%, 45%, 50%, 54%"]],
  ["Order from smallest: 0.6, 0.58, 0.605, 0.06", "0.06, 0.58, 0.6, 0.605", "Give them all 3 decimal places: 0.600, 0.580, 0.605, 0.060", ["0.06, 0.58, 0.6, 0.605"]],
  ["Order from smallest: {2/5}, {9/20}, {11/25}", "2/5, 11/25, 9/20", "Write each one out of 100: 40, 45, 44.", ["Out of 100: 40, 45, 44", "{2/5}, {11/25}, {9/20}"]],
  ["Order from smallest: 0.3, {27/100}, 32%", "27/100, 0.3, 32%", "Write them all as percentages.", ["27%, 30%, 32%", "{27/100}, 0.3, 32%"]],
  ["Order from smallest: {1/4}, 0.2, 22%, 0.02, {3/10}", "0.02, 0.2, 22%, 1/4, 3/10", "As percentages: 25%, 20%, 22%, 2%, 30%.", ["As percentages: 25%, 20%, 22%, 2%, 30%", "0.02, 0.2, 22%, {1/4}, {3/10}"]]
];
NOTES.M553.g = [["To compare fractions, decimals and percentages, change them all into the [?same] form.", "0.4 is [?bigger|larger|greater] than 0.38."], ["same", "bigger", "smaller"]];
NOTES.M235.t = [
  ["Zoe scored 9 out of 10. What percentage is that?", 90, "{9/10} = {90/100}.", ["{9/10} = {90/100}", "90%"], { u: "%" }],
  ["18 of the 40 pupils in a class walk to school. What percentage is that?", 45, "18 ÷ 40, then × 100.", ["18 ÷ 40 = 0.45", "0.45 × 100 = 45%"], { u: "%" }],
  ["A £64 coat is reduced by £4.80. What percentage is the reduction?", 7.5, "4.80 ÷ 64, then × 100.", ["4.80 ÷ 64 = 0.075", "7.5%"], { u: "%" }],
  ["19 out of 27 bulbs flowered. What percentage is that? Give your answer to 1 decimal place.", { kind: "num", ans: 70.4, tol: 0.05 }, "19 ÷ 27 × 100, then round.", ["19 ÷ 27 = 0.70370...", "× 100 = 70.370...", "70.4%"], { u: "%" }]
];
NOTES.M235.g = [["To find a percentage, put the [?part] on top and the whole underneath.", "15 out of 50 is [?30]%."], ["part", "whole", "30"]];
})();
