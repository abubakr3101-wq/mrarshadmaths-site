// Year 7 Summer: Theoretical probability. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { spinner, svg, t, ln, dot, tbl } = window.D;
const { side } = window.Y7D;
const big = x => x.replace('class="dg"', 'class="dg big"');

// Probability scale from 0 to 1. words: show the five phrases (false hides "unlikely" and "likely" as blank boxes).
// marks: [[value, letter]] arrows above the line.
function scale(o = {}, label = "A probability scale from 0 to 1.") {
  const W = 520, x0 = 40, x1 = 480, y = 58, X = p => x0 + p * (x1 - x0);
  let s = ln(x0, y, x1, y, { w: 2.2 });
  (o.ticks || [0, 0.5, 1]).forEach(p => { s += ln(X(p), y - 8, X(p), y + 8, { w: 2 }) + t(X(p), y + 24, String(p), { size: 14 }); });
  const words = [[0, "Impossible"], [0.25, "Unlikely"], [0.5, "Even chance"], [0.75, "Likely"], [1, "Certain"]];
  words.forEach(([p, w]) => { const hide = o.words === false && (p === 0.25 || p === 0.75); s += hide ? `<rect x="${X(p) - 40}" y="${y + 36}" width="80" height="22" fill="#fff" stroke="#17223b" stroke-width="1.4"/>` : t(X(p), y + 47, w, { size: 13, b: true }); });
  (o.marks || []).forEach(([p, l]) => { s += ln(X(p), y - 30, X(p), y - 4, { w: 1.6, arrow: true }) + t(X(p), y - 40, l, { size: 15, b: true }); });
  return big(svg(W, y + 66, s, label, W));
}
const sp = (labs, label) => big(spinner(labs, { r: 62, label }));

// ---------- M655 Probability phrases ----------
const SPINS = side([sp(["B", "B", "B", "B"]), sp(["B", "R", "B", "R"]), sp(["B", "R", "R", "R"]), sp(["B", "B", "B", "R"]), sp(["R", "R", "R", "R"])], ["A", "B", "C", "D", "E"], "Five spinners with four equal sections. A: all blue. B: two blue, two red. C: one blue, three red. D: three blue, one red. E: all red.", 24);
NOTES.M655 = {
  notes: [
    { h: "The probability scale" },
    { p: "**Probability** is how likely something is to happen. We can describe it with words, or with a number from 0 to 1." },
    { ex: { q: "", svg: scale({}, "Probability scale from 0 (impossible) to 1 (certain), with unlikely, even chance and likely in between."), w: ["Impossible means it can never happen. Certain means it must happen"] } },
    { h: "Choosing the right word" },
    { ex: { q: "A bag has 4 white marbles and 1 black marble. One is taken at random. Describe the chance of taking a) a white marble b) a green marble c) a black marble", w: ["a) Most of the marbles are white: **likely**", "b) There are no green marbles: **impossible**", "c) Only 1 out of 5: **unlikely**"] } },
    { ex: { q: "A fair six-sided dice is rolled. Describe the chance of getting a) a number less than 7 b) an odd number c) a number greater than 1", w: ["a) Every number is less than 7: **certain**", "b) 3 odd, 3 even: **even chance**", "c) 5 of the 6 numbers: **likely**"] } },
    { ex: { q: "Which spinner gives an even chance of landing on blue? (B = blue, R = red)", svg: side([sp(["B", "R", "R", "R"]), sp(["B", "R", "B", "R"])], ["P", "Q"], "Spinner P: one blue, three red. Spinner Q: two blue, two red."), w: ["Q has half blue and half red: **Q**"] } },
    { tip: "'Fair' means every outcome has the same chance." }
  ],
  sheet: {
    title: "Probability Words",
    toolkit: ["Impossible, unlikely, even chance, likely, certain", "Impossible = 0, even chance = 0.5, certain = 1"],
    sections: [
      { name: "Section A – Fluency", note: "Choose a word from the toolkit for each event.", cols: 2, qs: [
        { q: "A Monday comes after a Sunday.", a: "Certain" },
        { q: "Rolling a 7 on a normal dice.", a: "Impossible" },
        { q: "Flipping a fair coin and getting heads.", a: "Even chance" },
        { q: "Taking a red sweet from a bag of 9 red and 1 green.", a: "Likely" },
        { q: "Rolling a 6 on a normal dice.", a: "Unlikely" },
        { q: "Taking a blue sweet from a bag of 9 red and 1 green.", a: "Impossible" }
      ] },
      { name: "Section B – Complete the table", note: "A fair six-sided dice is rolled.", table: { head: ["Event", "Probability word"], rows: [
        { cells: ["A number less than 7", null], ans: [null, "Certain"] },
        { cells: ["An even number", null], ans: [null, "Even chance"] },
        { cells: ["A 2", null], ans: [null, "Unlikely"] },
        { cells: ["A number greater than 6", null], ans: [null, "Impossible"] },
        { cells: ["A number greater than 2", null], ans: [null, "Likely"] },
        { cells: ["A 3 or a 4", null], ans: [null, "Unlikely"] }
      ] } },
      { name: "Section C – Spinners", note: "Each spinner is fair. B = blue, R = red.", svg: SPINS, cols: 2, qs: [
        { q: "On which spinner is blue certain?", a: "A" },
        { q: "On which spinner is blue impossible?", a: "E" },
        { q: "On which spinner is blue an even chance?", a: "B" },
        { q: "On which spinner is blue unlikely?", a: "C" },
        { q: "On which spinner is blue likely?", a: "D" },
        { q: "On spinner C, describe the chance of landing on red.", a: "Likely" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Write the two missing words on the probability scale.", svg: scale({ words: false }, "Probability scale with the words at one quarter and three quarters missing."), a: "Unlikely (at 0.25), likely (at 0.75)" },
        { q: "A bag has 10 counters. Some are red and the rest are blue. Taking a red counter is likely, but not certain. How many red counters could there be?", a: "6, 7, 8 or 9", w: ["More than half, but not all 10"] },
        { q: "Draw a spinner with 6 equal sections where landing on green is unlikely but possible.", a: "1 or 2 green sections out of 6" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct word.", qs: [
        { q: "Describe the chance of rolling a 6 on a fair dice.", lines: ["Impossible, because 6 is the hardest number to get"], a: "Unlikely", w: ["Every number has the same chance, 1 out of 6. It can happen"] },
        { q: "Describe the chance of a fair coin landing on heads.", lines: ["Likely, because there are only two sides"], a: "Even chance", w: ["Heads and tails are equally likely"] }
      ] }
    ],
    ext: { qs: [
      { q: "A bag has 3 red, 3 blue and 3 green counters. Describe the chance of taking a counter that is not red.", a: "Likely", w: ["6 out of 9 are not red"] },
      { q: "Write an event that is certain and one that is impossible for spinning a spinner numbered 1 to 8.", a: "For example: certain, a number less than 9; impossible, a 10" },
      { q: "Explain why 'very likely' would go between 0.75 and 1 on the scale.", a: "It is more likely than likely, but not quite certain" },
      { q: "Design a bag of 12 sweets where red is an even chance and green is unlikely.", a: "For example 6 red, 2 green and 4 yellow" }
    ] }
  }
};

// ---------- M941 Probabilities as fractions ----------
const NUMSP = big(spinner(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], { r: 70, label: "A fair spinner with 10 equal sections numbered 1 to 10." }));
NOTES.M941 = {
  notes: [
    { h: "Probability as a fraction" },
    { key: ["~P(event) = {number of ways it can happen/total number of outcomes}~", "Every outcome must be equally likely"] },
    { ex: { q: "Kayla has 11 pieces of fruit: 2 apples, 3 bananas and 6 oranges. She picks one at random. a) What is the probability she picks an orange? b) Which fruit has a probability of {3/11}?", w: ["a) **{6/11}**", "b) There are 3 bananas: **banana**"] } },
    { ex: { q: "A bag has 3 red, 5 blue and 9 yellow sweets. What is the probability of picking yellow?", w: ["Total: 3 + 5 + 9 = 17", "**{9/17}**"] } },
    { ex: { q: "There are 23 pens. 5 are green, 4 are purple, 6 are yellow and the rest are pink. What is the probability a pen picked at random is pink?", w: ["Pink: 23 − 5 − 4 − 6 = 8", "**{8/23}**"] } },
    { h: "Chances and the scale" },
    { p: "A probability of {2/5} can also be said as a **2 in 5 chance**." },
    { ex: { q: "The fair spinner is spun once. Find the probability of a number greater than 6, and mark it on the scale.", svg: NUMSP, w: ["Greater than 6: 7, 8, 9, 10, so 4 ways", "~{4/10} = {2/5}~", "On the scale it goes at 0.4, a bit before even chance"] } },
    { tip: "Check: the probabilities of all the different outcomes add up to 1." }
  ],
  sheet: {
    title: "Probabilities as Fractions",
    toolkit: ["~P = {ways it can happen/total outcomes}~", "Simplify fractions where you can", "{2/5} is a 2 in 5 chance"],
    sections: [
      { name: "Section A – Fluency", note: "A bag has 4 red, 3 blue and 1 green counter. One counter is taken at random. Find the probability of each.", cols: 2, qs: [
        { q: "Red", a: "{4/8} = {1/2}" },
        { q: "Blue", a: "{3/8}" },
        { q: "Green", a: "{1/8}" },
        { q: "Yellow", a: "0" },
        { q: "Rolling a 5 on a fair dice", a: "{1/6}" },
        { q: "Rolling an even number on a fair dice", a: "{3/6} = {1/2}" }
      ] },
      { name: "Section B – Complete the table", note: "One counter is taken at random from each bag.", table: { head: ["Bag contains", "Total counters", "P(red)"], rows: [
        { cells: ["2 red, 3 blue", null, null], ans: [null, "5", "{2/5}"] },
        { cells: ["5 red, 5 blue, 2 green", null, null], ans: [null, "12", "{5/12}"] },
        { cells: ["1 red, 6 blue", null, null], ans: [null, "7", "{1/7}"] },
        { cells: ["4 red, 4 blue, 4 green, 4 yellow", null, null], ans: [null, "16", "{4/16} = {1/4}"] },
        { cells: ["7 red, 13 blue", null, null], ans: [null, "20", "{7/20}"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "There are 19 pens in a pot. 3 are green, 4 are purple, 5 are yellow and the rest are black. A pen is taken at random. Find the probability that it is black.", a: "{7/19}", w: ["19 − 3 − 4 − 5 = 7"] },
        { q: "The table shows the fruit in a bowl. One piece is picked at random. Find the probability that it is a plum.", svg: tbl([["Fruit", "Apple", "Plum", "Pear", "Peach"], ["Frequency", "4", "3", "2", "4"]], "Apple 4, plum 3, pear 2, peach 4.", 70), a: "{3/13}", w: ["Total: 4 + 3 + 2 + 4 = 13"] },
        { q: "The fair spinner numbered 1 to 10 is spun. Find the probability of a number less than 4. Write it as an 'x in y' chance.", svg: NUMSP, a: "{3/10}, a 3 in 10 chance" },
        { q: "Mark your answer to the question above on the probability scale with an arrow.", svg: scale({}, "A probability scale from 0 to 1."), a: "At 0.3", asvg: scale({ marks: [[0.3, "0.3"]] }, "Probability scale with an arrow at 0.3.") }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "A letter is picked at random from the word PROBABILITY. Find the probability that it is a) B b) a vowel.", a: "a) {2/11} b) {4/11}", w: ["11 letters", "Vowels: O, A, I, I"] },
        { q: "A bag has red and blue counters. The probability of red is {3/8}. There are 15 blue counters. How many red counters are there?", a: "9", w: ["Blue is {5/8} of the bag", "{1/8} is 15 ÷ 5 = 3", "Red: 3 × 3"] },
        { q: "A bag has 5 green counters and some yellow ones. The probability of green is {1/4}. How many yellow counters are there?", a: "15", w: ["5 is {1/4} of the bag, so there are 20 counters", "20 − 5"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A bag has 3 red and 5 blue counters. Find P(red).", lines: ["P(red) = {3/5}"], a: "{3/8}", w: ["The bottom must be the total number of counters, 3 + 5 = 8"] },
        { q: "There is a 4 in 10 chance of rain. Write this as a fraction.", lines: ["{10/4}"], a: "{4/10} = {2/5}", w: ["A probability is never more than 1. The 4 goes on top"] }
      ] }
    ],
    ext: { qs: [
      { q: "A bag has 6 red, 4 blue and some green counters. P(green) = {1/3}. How many green counters are there?", a: "5", w: ["Red and blue are {2/3} of the bag: 10 counters", "{1/3} is 5"] },
      { q: "A fair dice is rolled. Find the probability of a prime number.", a: "{1/2}", w: ["2, 3, 5"] },
      { q: "A card is picked from cards numbered 1 to 20. Find the probability that it is a multiple of 3.", a: "{6/20} = {3/10}", w: ["3, 6, 9, 12, 15, 18"] },
      { q: "Ali says: 'Either my team wins or it doesn't, so the chance of winning is {1/2}.' Explain why he is wrong.", a: "Win, lose and draw are not equally likely, so you cannot just count outcomes" }
    ] }
  }
};

// ---------- M938 Probabilities as fractions, decimals and percentages ----------
NOTES.M938 = {
  notes: [
    { h: "Three ways to write a probability" },
    { ex: { q: "10 people are playing football. 7 have blonde hair. One is picked at random. Write the probability that they have blonde hair as a) a fraction b) a decimal.", w: ["a) **{7/10}**", "b) **0.7**"] } },
    { ex: { q: "A box has 81 orange beads and 19 yellow beads. Write the probability of picking orange as a) a decimal b) a percentage.", w: ["Total 100, so P = {81/100}", "a) **0.81**", "b) **81%**"] } },
    { ex: { q: "A bag has 2 red and 3 blue counters. Write P(red) as a fraction, a decimal and a percentage.", w: ["~{2/5} = {4/10} = {40/100}~", "**{2/5}, 0.4, 40%**"] } },
    { ex: { q: "In a group of 50, 13 are left-handed. Write the probability of picking a left-handed person as a decimal and a percentage.", w: ["~{13/50} = {26/100}~", "**0.26, 26%**"] } },
    { h: "Comparing" },
    { ex: { q: "Which is most likely: an event with probability 0.3, {2/5} or 35%?", w: ["As percentages: 30%, 40%, 35%", "**{2/5}**"] } },
    { tip: "Change to percentages to compare probabilities quickly." }
  ],
  sheet: {
    title: "Probabilities as Fractions, Decimals and Percentages",
    toolkit: ["Out of 10: {3/10} = 0.3 = 30%", "Out of 100: {47/100} = 0.47 = 47%", "Make the denominator 10 or 100 first"],
    sections: [
      { name: "Section A – Fluency", note: "Write each probability as a decimal.", cols: true, qs: [
        { q: "{3/10}", a: "0.3" },
        { q: "{9/10}", a: "0.9" },
        { q: "{47/100}", a: "0.47" },
        { q: "{3/100}", a: "0.03" },
        { q: "{4/5}", a: "0.8" },
        { q: "{11/50}", a: "0.22" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Event", "Fraction", "Decimal", "Percentage"], rows: [
        { cells: ["6 of 10 cards are red. Pick red", null, null, null], ans: [null, "{6/10} = {3/5}", "0.6", "60%"] },
        { cells: ["63 of 100 beads are orange. Pick orange", null, null, null], ans: [null, "{63/100}", "0.63", "63%"] },
        { cells: ["1 of 5 sweets is green. Pick green", null, null, null], ans: [null, "{1/5}", "0.2", "20%"] },
        { cells: ["17 of 50 pupils wear glasses. Pick one who does", null, null, null], ans: [null, "{17/50}", "0.34", "34%"] },
        { cells: ["9 of 20 counters are blue. Pick blue", null, null, null], ans: [null, "{9/20}", "0.45", "45%"] }
      ] } },
      { name: "Section C – Comparing", note: "Which probability shows the event that is most likely?", cols: 2, qs: [
        { q: "0.3, {2/5}, 35%", a: "{2/5}" },
        { q: "65%, 0.6, {7/10}", a: "{7/10}" },
        { q: "{1/4}, 0.2, 22%", a: "{1/4}" },
        { q: "0.09, 10%, {1/20}", a: "10%" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Spinner A lands on red with probability {3/5}. Spinner B lands on red with probability 0.55. Spinner C: 58%. Which spinner is best for landing on red?", a: "Spinner A", w: ["60%, 55%, 58%"] },
        { q: "A bag has 25 counters. 8 are yellow. Write the probability of picking yellow as a percentage.", a: "32%", w: ["{8/25} = {32/100}"] },
        { q: "The probability of rain is 0.15. Write it as a fraction in its simplest form.", a: "{3/20}", w: ["{15/100}"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "3 out of 5 sweets are red. Write P(red) as a decimal.", lines: ["P(red) = 0.35"], a: "0.6", w: ["~{3/5} = {6/10}~"] },
        { q: "Which is more likely: 0.7 or 8%?", lines: ["8% because 8 is bigger than 7"], a: "0.7", w: ["0.7 = 70%, which is bigger than 8%"] }
      ] }
    ],
    ext: { qs: [
      { q: "Put these in order, least likely first: 0.42, {2/5}, 45%, {9/20}", a: "{2/5}, 0.42, 45% and {9/20} (equal)" },
      { q: "A bag has 40 counters. P(blue) = 0.35. How many blue counters are there?", a: "14", w: ["0.35 × 40"] },
      { q: "A dice is biased. P(6) = 25%. Is this more or less likely than for a fair dice?", a: "More likely", w: ["Fair: {1/6} ≈ 16.7%"] },
      { q: "Write {1/8} as a percentage.", a: "12.5%" }
    ] }
  }
};

// ---------- M755 Mutually exclusive events ----------
NOTES.M755 = {
  notes: [
    { h: "Mutually exclusive events" },
    { p: "Two events are **mutually exclusive** if they cannot happen at the same time." },
    { ex: { q: "A dice is rolled. Are these mutually exclusive? a) rolling a 2, rolling a 5 b) rolling an even number, rolling a 4", w: ["a) You cannot get 2 and 5 at once: **yes**", "b) 4 is even, so both can happen: **no**"] } },
    { h: "An event not happening" },
    { key: ["P(not A) = 1 − P(A)"] },
    { ex: { q: "a) P(win) = {3/7}. Find P(not win). b) P(rain) = 0.35. Find P(no rain). c) P(late) = 18%. Find P(not late).", w: ["a) 1 − {3/7} = **{4/7}**", "b) 1 − 0.35 = **0.65**", "c) 100% − 18% = **82%**"] } },
    { h: "One event or another" },
    { p: "For mutually exclusive events, P(A or B) = P(A) + P(B)." },
    { ex: { q: "A spinner can land on red, blue, green or yellow. Find P(green) and P(red or green).", table: { head: ["Colour", "Red", "Blue", "Green", "Yellow"], rows: [["Probability", "0.2", "0.35", "□", "15%"]] }, w: ["All probabilities add to 1. 15% = 0.15", "P(green) = 1 − 0.2 − 0.35 − 0.15 = **0.3**", "P(red or green) = 0.2 + 0.3 = **0.5**"] } },
    { ex: { q: "Using the same spinner, find the probability of landing on neither red nor blue.", w: ["P(red or blue) = 0.55", "1 − 0.55 = **0.45**"] } },
    { tip: "Change everything to the same form (all decimals or all percentages) before adding." }
  ],
  sheet: {
    title: "Mutually Exclusive Events",
    toolkit: ["Mutually exclusive: cannot happen together", "P(not A) = 1 − P(A)", "P(A or B) = P(A) + P(B)", "All the probabilities add up to 1"],
    sections: [
      { name: "Section A – Fluency", note: "Are the two events mutually exclusive? Write yes or no.", cols: 2, qs: [
        { q: "Dice: rolling a 3, rolling a 5", a: "Yes" },
        { q: "Dice: an even number, a 4", a: "No" },
        { q: "Card: a red card, a black card", a: "Yes" },
        { q: "Card: a heart, a king", a: "No (the king of hearts)" },
        { q: "Coin: heads, tails", a: "Yes" },
        { q: "Dice: less than 3, an odd number", a: "No (1)" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["P(event happens)", "P(event does not happen)"], rows: [
        { cells: ["{2/9}", null], ans: [null, "{7/9}"] },
        { cells: ["0.6", null], ans: [null, "0.4"] },
        { cells: ["0.15", null], ans: [null, "0.85"] },
        { cells: ["37%", null], ans: [null, "63%"] },
        { cells: ["{5/12}", null], ans: [null, "{7/12}"] },
        { cells: [null, "0.92"], ans: ["0.08", null] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A bag has 5 red, 3 blue and 2 green counters. Find P(red or blue).", a: "{8/10} = {4/5}" },
        { q: "Using the same bag, find P(blue or green).", a: "{5/10} = {1/2}" },
        { q: "The table shows the probabilities for a spinner. Find P(green).", svg: tbl([["Colour", "Red", "Blue", "Green", "Yellow"], ["Probability", "0.3", "0.25", "?", "0.1"]], "Red 0.3, blue 0.25, green missing, yellow 0.1.", 70), a: "0.35", w: ["1 − 0.3 − 0.25 − 0.1"] },
        { q: "Using the same spinner, find P(red or green).", a: "0.65", w: ["0.3 + 0.35"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "A spinner lands on A, B or C. P(A) = {1/4} and P(B) = 0.4. Find P(C) as a percentage.", a: "35%", w: ["25% + 40% = 65%", "100% − 65%"] },
        { q: "Using the same spinner, find the probability of landing on neither A nor B.", a: "0.35", w: ["This is the same as landing on C"] },
        { q: "The probability a train is on time is 72%. The probability it is late is 0.2. The only other outcome is that it is cancelled. Find P(cancelled) as a fraction.", a: "{2/25}", w: ["0.72 + 0.2 = 0.92", "1 − 0.92 = 0.08 = {8/100}"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "P(rain) = 0.3. Find P(no rain).", lines: ["P(no rain) = 0.3 too"], a: "0.7", w: ["1 − 0.3"] },
        { q: "P(red) = 0.2 and P(blue) = 0.3 on a spinner. Find P(red or blue).", lines: ["0.2 × 0.3 = 0.06"], a: "0.5", w: ["For one event or another, add the probabilities"] }
      ] }
    ],
    ext: { qs: [
      { q: "P(A) = 0.45. Is it possible for P(not A) to be 0.65? Explain.", a: "No. P(not A) must be 1 − 0.45 = 0.55" },
      { q: "A spinner has 4 colours. Red and blue are equally likely. P(green) = 0.3 and P(yellow) = 0.1. Find P(red).", a: "0.3", w: ["1 − 0.4 = 0.6", "0.6 ÷ 2"] },
      { q: "A bag has red, blue and green sweets. P(red) = {1/3}, P(blue) = {1/4}. There are 60 sweets. How many are green?", a: "25", w: ["P(green) = 1 − {1/3} − {1/4} = {5/12}", "{5/12} × 60"] },
      { q: "Give an example of two events that are not mutually exclusive when a card is picked from a normal pack.", a: "For example: a queen and a club (the queen of clubs)" }
    ] }
  }
};

// ---------- M718 Sample space diagrams ----------
const DICE2 = tbl([["+", "1", "2", "3", "4", "5", "6"], ...[1, 2, 3, 4, 5, 6].map(a => [String(a), ...[1, 2, 3, 4, 5, 6].map(b => String(a + b))])], "Sample space diagram for the total of two dice.", 48);
NOTES.M718 = {
  notes: [
    { h: "Listing every outcome" },
    { p: "A **sample space diagram** is a table showing every possible outcome when two things happen." },
    { ex: { q: "A coin is flipped and a fair dice is rolled. Show all the outcomes. Find P(heads and an even number).", table: { head: ["", "1", "2", "3", "4", "5", "6"], rows: [["H", "H1", "H2", "H3", "H4", "H5", "H6"], ["T", "T1", "T2", "T3", "T4", "T5", "T6"]] }, w: ["2 × 6 = 12 outcomes", "Heads and even: H2, H4, H6", "P = {3/12} = **{1/4}**"] } },
    { h: "Totals" },
    { ex: { q: "Two fair spinners are spun. One is numbered 1 to 3, the other 1 to 4. The scores are added. Find P(total of 5).", table: { head: ["+", "1", "2", "3", "4"], rows: [["1", "2", "3", "4", "5"], ["2", "3", "4", "5", "6"], ["3", "4", "5", "6", "7"]] }, w: ["12 outcomes", "Total of 5 appears 3 times", "P = {3/12} = **{1/4}**"] } },
    { ex: { q: "Two fair dice are rolled and the scores added. Find P(total of 7).", svg: DICE2, w: ["6 × 6 = 36 outcomes", "7 appears 6 times (on a diagonal)", "P = {6/36} = **{1/6}**"] } },
    { tip: "Count the outcomes in the table. Do not just count the different totals." }
  ],
  sheet: {
    title: "Sample Space Diagrams",
    toolkit: ["Outcomes = rows × columns", "~P = {number of matching cells/total number of cells}~"],
    sections: [
      { name: "Section A – Coin and spinner", note: "A coin is flipped and a spinner with sections A, B and C is spun. Complete the sample space diagram.", table: { head: ["", "A", "B", "C"], rows: [
        { cells: ["Heads", null, null, null], ans: [null, "HA", "HB", "HC"] },
        { cells: ["Tails", null, null, null], ans: [null, "TA", "TB", "TC"] }
      ] } },
      { name: "Section B – Totals", note: "A spinner numbered 1 to 3 and a spinner numbered 1 to 4 are spun. Complete the table of totals.", table: { head: ["+", "1", "2", "3", "4"], rows: [
        { cells: ["1", null, null, null, null], ans: [null, "2", "3", "4", "5"] },
        { cells: ["2", null, null, null, null], ans: [null, "3", "4", "5", "6"] },
        { cells: ["3", null, null, null, null], ans: [null, "4", "5", "6", "7"] }
      ] } },
      { name: "Section C – Applied", note: "Use your tables from Sections A and B.", cols: 2, qs: [
        { q: "How many outcomes are there in Section A?", a: "6" },
        { q: "Find P(tails and B).", a: "{1/6}" },
        { q: "Section B: find P(total of 5).", a: "{3/12} = {1/4}" },
        { q: "Section B: find P(total of 7).", a: "{1/12}" },
        { q: "Section B: find P(even total).", a: "{6/12} = {1/2}" },
        { q: "Section B: find P(total more than 5).", a: "{3/12} = {1/4}" }
      ] },
      { name: "Section D – Two dice", note: "Two fair dice are rolled and the scores are added.", svg: DICE2, cols: 2, qs: [
        { q: "Find P(total of 7).", a: "{6/36} = {1/6}" },
        { q: "Find P(total of 12).", a: "{1/36}" },
        { q: "Which total is most likely?", a: "7" },
        { q: "Find P(total of 10 or more).", a: "{6/36} = {1/6}", w: ["10: 3 ways, 11: 2 ways, 12: 1 way"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A coin is flipped and a dice is rolled. How many outcomes are there?", lines: ["2 + 6 = 8 outcomes"], a: "12", w: ["Each coin result goes with each dice result: 2 × 6"] },
        { q: "Two dice are rolled. Find P(total of 4).", lines: ["Only 2 + 2 makes 4, so P = {1/36}"], a: "{3/36} = {1/12}", w: ["1 + 3, 2 + 2 and 3 + 1 all make 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "Two dice are rolled. Find the probability of rolling a double.", a: "{6/36} = {1/6}" },
      { q: "Two dice are rolled and the scores are multiplied. Find P(product of 12).", a: "{4/36} = {1/9}", w: ["2 × 6, 3 × 4, 4 × 3, 6 × 2"] },
      { q: "Two coins are flipped. List all the outcomes and find P(one head and one tail).", a: "HH, HT, TH, TT. P = {2/4} = {1/2}" },
      { q: "Two spinners numbered 1 to 5 are spun and the scores added. Which total is most likely? What is its probability?", a: "6, with probability {5/25} = {1/5}" }
    ] }
  }
};

// ---------- M817 Systematic listing ----------
NOTES.M817 = {
  notes: [
    { h: "Combinations from two lists" },
    { ex: { q: "A café has 2 starters (soup, salad) and 3 mains (pizza, pasta, curry). List every meal of one starter and one main.", w: ["Fix the starter, then go through the mains:", "Soup–pizza, soup–pasta, soup–curry", "Salad–pizza, salad–pasta, salad–curry", "**6 meals** (2 × 3)"] } },
    { h: "Pairs from one list" },
    { ex: { q: "Two of A, B, C and D are chosen for a team. List the possible pairs.", w: ["AB, AC, AD", "BC, BD", "CD", "**6 pairs**. BA is the same pair as AB, so it is not listed again"] } },
    { h: "When order matters" },
    { ex: { q: "Two-digit numbers are made from the digits 1, 2 and 3. Each digit is used at most once. List them.", w: ["12, 13, 21, 23, 31, 32", "**6 numbers**. Here 12 and 21 are different"] } },
    { ex: { q: "List all the ways to arrange the letters A, B and C.", w: ["ABC, ACB, BAC, BCA, CAB, CBA", "**6 ways**"] } },
    { tip: "Work in order: keep the first item the same while you change the others. Then you will not miss any." }
  ],
  sheet: {
    title: "Systematic Listing",
    toolkit: ["Keep one item fixed, change the others", "Two lists: number of combinations = list 1 × list 2", "Decide: does order matter?"],
    sections: [
      { name: "Section A – Fluency", note: "List all the possibilities. Then say how many there are.", qs: [
        { q: "Shirts: red or blue. Trousers: black, grey or white. List every outfit.", a: "6", w: ["Red–black, red–grey, red–white, blue–black, blue–grey, blue–white"] },
        { q: "Ice cream: vanilla, chocolate or strawberry, in a cone or a tub.", a: "6", w: ["V–cone, V–tub, C–cone, C–tub, S–cone, S–tub"] },
        { q: "Choose 2 fruits from apple, banana, cherry and date.", a: "6", w: ["AB, AC, AD, BC, BD, CD"] },
        { q: "Two-digit numbers using 4, 5 and 6, with no repeated digit.", a: "6", w: ["45, 46, 54, 56, 64, 65"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Items in list 1", "Items in list 2", "Combinations"], rows: [
        { cells: ["2", "3", null], ans: [null, null, "6"] },
        { cells: ["3", "4", null], ans: [null, null, "12"] },
        { cells: ["4", "5", null], ans: [null, null, "20"] },
        { cells: ["5", null, "10"], ans: [null, "2", null] },
        { cells: [null, "6", "18"], ans: ["3", null, null] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "List all the ways to arrange the letters of CAT.", a: "6", w: ["CAT, CTA, ACT, ATC, TCA, TAC"] },
        { q: "Two of Ali, Ben, Cat, Dan and Eve are picked to be captains. How many different pairs are there?", a: "10", w: ["AB, AC, AD, AE, BC, BD, BE, CD, CE, DE"] },
        { q: "Three-digit numbers are made using the digits 1, 2 and 3 once each. List them. How many are even?", a: "6 numbers, 2 even", w: ["123, 132, 213, 231, 312, 321", "Even: 132, 312"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "How many ways can the letters A, B, C and D be arranged?", a: "24", w: ["6 ways start with A, and the same for B, C and D", "6 × 4"] },
        { q: "A code has a letter (A or B) followed by a digit (1 to 5). How many codes are there?", a: "10", w: ["2 × 5"] },
        { q: "Four friends each shake hands once with each other. How many handshakes are there?", a: "6", w: ["Like choosing pairs from 4 people"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Choose 2 letters from A, B and C to make a pair.", lines: ["AB, AC, BA, BC, CA, CB, so 6 pairs"], a: "3", w: ["For pairs, AB and BA are the same", "AB, AC, BC"] },
        { q: "2 shirts and 3 pairs of trousers. How many outfits?", lines: ["2 + 3 = 5 outfits"], a: "6", w: ["Each shirt goes with each pair of trousers: 2 × 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "A menu has 3 starters, 4 mains and 2 desserts. How many 3-course meals are there?", a: "24", w: ["3 × 4 × 2"] },
      { q: "How many two-digit numbers can be made from 1, 2, 3 and 4 if digits can be repeated?", a: "16", w: ["4 × 4"] },
      { q: "Five teams play each other once. How many matches are there?", a: "10" },
      { q: "Explain why there are more ways to arrange 4 books on a shelf than to choose 2 of them.", a: "Arranging uses all 4 and order matters (24 ways). Choosing 2 ignores order (6 ways)" }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y7P = { scale };

// ---------- Your turn and Fill in the gaps ----------
const CH = ["impossible", "unlikely", "even chance", "likely", "certain"];
const ch = i => ({ pick: CH, i });
NOTES.M655.t = [
  null,
  ["A bag has 1 red and 7 yellow sweets. One is taken at random. Describe the chance of taking", [["a) a yellow sweet", ch(3)], ["b) a red sweet", ch(1)], ["c) a blue sweet", ch(0)]], "Most of the sweets are yellow. There are no blue ones.", ["a) **likely**", "b) **unlikely**", "c) **impossible**"]],
  ["A fair six-sided dice is rolled. Describe the chance of getting", [["a) a number greater than 6", ch(0)], ["b) a number less than 4", ch(2)], ["c) a number from 1 to 6", ch(4)]], "Count how many of the 6 numbers work each time.", ["a) None: **impossible**", "b) 1, 2, 3: 3 out of 6: **even chance**", "c) All of them: **certain**"]],
  ["Use the spinners above (B = blue, R = red). Which spinner makes landing on red likely?", { pick: ["A", "B", "C", "D", "E"], i: 2 }, "Red should be more than half of the spinner, but not all of it.", ["Spinner C has 3 red parts out of 4: likely"]]
];
NOTES.M655.g = [["An event that can never happen is [?impossible].", "An event that must happen is [?certain].", "Getting heads when you flip a coin is an [?even chance]."], ["impossible", "certain", "even chance", "likely"]];
NOTES.M941.t = [
  ["A box has 2 pears, 5 plums and 8 kiwis. One is picked at random.", [["a) P(plum)", "5/15|1/3", { nosimp: true }], ["b) Which fruit has a probability of {8/15}?", { pick: ["pear", "plum", "kiwi"], i: 2 }]], "There are 2 + 5 + 8 = 15 fruits.", ["a) {5/15} = **{1/3}**", "b) **kiwi**"]],
  ["A bag has 4 red, 7 blue and 2 green counters. What is the probability of picking blue?", "7/13", "Total: 4 + 7 + 2.", ["Total: 13", "{7/13}"]],
  ["There are 25 cards. 6 are red, 8 are blue, 4 are green and the rest are white. What is the probability a card picked at random is white?", "7/25", "White: 25 − 6 − 8 − 4.", ["White: 7", "{7/25}"]],
  ["The fair spinner above is spun once. What is the probability of getting a number less than 4?", "3/10", "Less than 4: 1, 2, 3.", ["3 ways out of 10", "{3/10}"]]
];
NOTES.M941.g = [["P(event) = number of ways it can happen ÷ total number of [?outcomes].", "The probabilities of all the outcomes add up to [?1]."], ["outcomes", "1", "100"]];
NOTES.M938.t = [
  ["20 pupils are in a class. 9 wear glasses. One is picked at random. Write the probability they wear glasses as", [["a) a fraction", "9/20"], ["b) a decimal", 0.45]], "{9/20} = {45/100}.", ["a) **{9/20}**", "b) **0.45**"]],
  ["A jar has 63 red and 37 green marbles. Write the probability of picking red as", [["a) a decimal", 0.63], ["b) a percentage", "63%|63"]], "Total 100, so P = {63/100}.", ["a) **0.63**", "b) **63%**"]],
  ["A bag has 3 white and 1 black counter. Write P(white) as", [["a fraction", "3/4"], ["a decimal", 0.75], ["a percentage", "75%|75"]], "{3/4} = {75/100}.", ["**{3/4}, 0.75, 75%**"]],
  ["In a group of 25, 8 are left-handed. Write the probability of picking a left-handed person as", [["a decimal", 0.32], ["a percentage", "32%|32"]], "{8/25} = {32/100}.", ["{8/25} = {32/100}", "**0.32, 32%**"]],
  ["Which is most likely: an event with probability 0.45, {2/5} or 48%?", { pick: ["0.45", "{2/5}", "48%"], i: 2 }, "Change them all to percentages.", ["45%, 40%, 48%", "48%"]]
];
NOTES.M938.g = [["A probability of {1/2} is the same as 0.5 or [?50]%.", "A probability of 0.9 is very [?likely]."], ["50", "likely", "unlikely"]];
NOTES.M755.t = [
  ["A dice is rolled. Are these mutually exclusive?", [["a) rolling a 1, rolling a 6", { pick: ["Yes", "No"], i: 0 }], ["b) rolling an odd number, rolling a 3", { pick: ["Yes", "No"], i: 1 }]], "Mutually exclusive means they can't both happen at once.", ["a) **yes**", "b) 3 is odd: **no**"]],
  ["Find:", [["a) P(not win) when P(win) = {2/9}", "7/9"], ["b) P(no snow) when P(snow) = 0.15", 0.85], ["c) P(not late) when P(late) = 27%", "73%|73"]], "P(not A) = 1 − P(A).", ["a) 1 − {2/9} = **{7/9}**", "b) 1 − 0.15 = **0.85**", "c) 100% − 27% = **73%**"]],
  ["A spinner lands on red with probability 0.1, blue 0.45 and yellow 25%. The only other colour is green. Find:", [["P(green)", 0.2], ["P(red or green)", 0.3]], "All the probabilities add up to 1. 25% = 0.25.", ["P(green) = 1 − 0.1 − 0.45 − 0.25 = **0.2**", "P(red or green) = 0.1 + 0.2 = **0.3**"]],
  ["Using the same spinner, find the probability of landing on neither blue nor yellow.", 0.3, "P(blue or yellow) = 0.45 + 0.25.", ["P(blue or yellow) = 0.7", "1 − 0.7 = 0.3"]]
];
NOTES.M755.g = [["P(not A) = [?1] − P(A).", "If P(rain) = 0.4, then P(no rain) = [?0.6]."], ["1", "0", "0.6"]];
NOTES.M718.t = [
  ["A coin is flipped and a fair dice is rolled. Find P(tails and a number less than 3).", "1/6", "12 outcomes. Tails and less than 3: T1, T2.", ["2 × 6 = 12 outcomes", "T1, T2: 2 outcomes", "{2/12} = {1/6}"]],
  ["Two fair spinners are spun. One is numbered 1 to 3, the other 1 to 4. The scores are added. Find P(total of 4).", "1/4", "12 outcomes. Total 4: 1 + 3, 2 + 2, 3 + 1.", ["12 outcomes", "Total of 4 appears 3 times", "{3/12} = {1/4}"]],
  ["Use the sample space diagram above. Two fair dice are rolled and the scores added. Find P(total of 10).", "1/12", "Count the 10s in the diagram: 4 + 6, 5 + 5, 6 + 4.", ["36 outcomes", "10 appears 3 times", "{3/36} = {1/12}"]]
];
NOTES.M718.g = [["A coin and a dice give 2 × 6 = [?12] outcomes.", "Two dice give [?36] outcomes."], ["12", "36", "8"]];
NOTES.M817.t = [
  ["A shop has 3 ice cream flavours (vanilla, chocolate, mint) and 2 toppings (sprinkles, sauce). How many different ice creams with one flavour and one topping are there?", 6, "Fix the flavour, then go through the toppings.", ["Vanilla–sprinkles, vanilla–sauce, chocolate–sprinkles, chocolate–sauce, mint–sprinkles, mint–sauce", "3 × 2 = 6"]],
  ["Two of P, Q, R, S and T are chosen. How many different pairs are there?", 10, "PQ, PR, PS, PT, then QR, ... QP is the same as PQ.", ["PQ, PR, PS, PT", "QR, QS, QT", "RS, RT", "ST", "10 pairs"]],
  ["Two-digit numbers are made from the digits 4, 5, 6 and 7. Each digit is used at most once. How many numbers can be made?", 12, "45, 46, 47, then 54, ... Here 45 and 54 are different.", ["4 choices for the first digit, then 3 for the second", "4 × 3 = 12"]],
  ["How many ways are there to arrange the letters X, Y and Z?", 6, "XYZ, XZY, then start with Y, then Z.", ["XYZ, XZY, YXZ, YZX, ZXY, ZYX", "6 ways"]]
];
NOTES.M817.g = [["List outcomes in [?order] so you don't miss any.", "With 3 starters and 4 mains, there are [?12] possible meals."], ["order", "12", "7"]];
})();
