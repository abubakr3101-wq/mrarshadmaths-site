// Year 9 Autumn: Theoretical and experimental probability. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { freqTree, spinner, svg, t, ln, dot, PEN } = window.D;

// Probability scale 0 to 1 with labelled points.
function probScale(pts, label) {
  const W = 500, x0 = 30, x1 = 470, y = 50, X = p => x0 + p * (x1 - x0);
  let s = ln(x0, y, x1, y, {});
  [[0, "0"], [0.5, "0.5"], [1, "1"]].forEach(([p, l]) => { s += ln(X(p), y - 8, X(p), y + 8, {}) + t(X(p), y + 22, l, { size: 13 }); });
  s += t(X(0), y + 40, "impossible", { size: 12 }) + t(X(0.5), y + 40, "even chance", { size: 12 }) + t(X(1), y + 40, "certain", { size: 12 });
  pts.forEach((p, i) => { const up = i % 2 ? 36 : 18; s += ln(X(p.v), y - up + 4, X(p.v), y, { c: PEN, w: 1.3 }) + dot(X(p.v), y, { c: PEN }) + t(X(p.v), y - up - 4, p.lab, { size: 12, c: PEN, b: true }); });
  return svg(W, 104, s, label, W);
}

NOTES.U166 = {
  notes: [
    { h: "Probability from 0 to 1" },
    { p: "Probability measures how likely something is. It is written as a fraction, decimal or percentage between 0 (impossible) and 1 (certain)." },
    { svg: probScale([{ v: 1 / 6, lab: "roll a 6" }, { v: 0.5, lab: "heads" }, { v: 0.9, lab: "not a 6 on a 10-sided dice" }], "Probability scale from 0 impossible to 1 certain, showing roll a 6 at one sixth and heads at one half."), cap: "The probability scale" },
    { key: ["P(event) = {number of ways it can happen/total number of equally likely outcomes}", "The probabilities of all the possible outcomes add up to 1"] },
    { h: "Expected results" },
    { p: "If you repeat an experiment many times, you can predict roughly how often an outcome will happen." },
    { key: ["Expected number = probability × number of trials"] },
    { ex: { q: "A fair dice is rolled 120 times. How many sixes would you expect?", w: ["P(6) = {1/6}", "{1/6} × 120 = **20 sixes**"] } },
    { ex: { q: "This spinner is spun 200 times. How many times would you expect it to land on B?", svg: spinner(["A", "B", "A", "C", "B"], { r: 60 }),
      w: ["2 of the 5 equal sections are B, so P(B) = {2/5}", "{2/5} × 200 = **80 times**"] } },
    { ex: { q: "The probability a biased coin lands on heads is 0.35. It is flipped 60 times. How many tails would you expect?", w: ["P(tails) = 1 − 0.35 = 0.65", "0.65 × 60 = **39 tails**"] } },
    { tip: "Expected does not mean guaranteed. If you roll a dice 120 times you might get 17 or 23 sixes, but about 20 is the best prediction." }
  ],
  sheet: {
    title: "Expected Outcomes",
    intro: "Show your working.",
    toolkit: ["P(event) = ways it can happen ÷ total outcomes", "Expected number = probability × number of trials", "P(not A) = 1 − P(A)"],
    sections: [
      { name: "Section A – Fluency", note: "How many times would you expect…", cols: true, qs: [
        { q: "heads, if a fair coin is flipped 50 times?", a: "25" },
        { q: "a 3, if a fair dice is rolled 60 times?", a: "10" },
        { q: "an even number, if a fair dice is rolled 300 times?", a: "150" },
        { q: "red, if P(red) = 0.2 and there are 80 trials?", a: "16" },
        { q: "a win, if P(win) = {3/8} and there are 400 games?", a: "150" },
        { q: "rain, if P(rain) = 15% over 60 days?", a: "9 days" }
      ] },
      { name: "Section B – Complete the table", note: "A biased spinner is spun 250 times.", table: {
        head: ["Colour", "Red", "Blue", "Green", "Yellow"],
        rows: [
          { cells: ["Probability", "0.3", "0.25", null, "0.1"], ans: [null, null, null, "0.35", null] },
          { cells: ["Expected number", null, null, null, null], ans: [null, "75", "62.5", "87.5", "25"] }
        ] } },
      { name: "Section C – Spinners and bags", qs: [
        { q: "This spinner is spun 120 times. How many times would you expect it to land on 2?", svg: spinner(["1", "2", "3", "2", "1", "2"], { r: 60 }), a: "60", w: ["P(2) = {3/6} = {1/2}", "{1/2} × 120"] },
        { q: "A bag has 3 red, 5 blue and 2 green counters. A counter is taken and replaced 150 times. How many times would you expect red?", a: "45", w: ["P(red) = {3/10}", "{3/10} × 150"] },
        { q: "This spinner is spun 90 times. How many times would you expect it NOT to land on C?", svg: spinner(["A", "B", "C", "A", "B", "C", "A", "B", "D"], { r: 62 }), a: "70", w: ["P(C) = {2/9}, so P(not C) = {7/9}", "{7/9} × 90"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "A coin is flipped and 40 heads are expected. How many times was it flipped?", a: "80", w: ["40 ÷ {1/2}"] },
        { q: "P(winning a game) = 0.15. Sam expects to win 12 times. How many games does he play?", a: "80", w: ["12 ÷ 0.15"] },
        { q: "A bag has red and blue balls only. In 200 picks (with replacement) you expect 120 red. There are 10 balls. How many are blue?", a: "4", w: ["P(red) = 120 ÷ 200 = 0.6", "0.6 × 10 = 6 red, so 4 blue"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A fair dice is rolled 60 times. How many fives are expected?", lines: ["P(5) = {1/5}", "{1/5} × 60 = 12"], a: "10", w: ["A dice has 6 sides, so P(5) = {1/6}. {1/6} × 60 = 10"] },
        { q: "P(red) = 0.3. In 50 spins, how many are expected NOT to be red?", lines: ["0.3 × 50 = 15"], a: "35", w: ["15 is the number of reds. P(not red) = 0.7, 0.7 × 50 = 35"] }
      ] }
    ],
    ext: { qs: [
      { q: "A fair dice is rolled 240 times. How many times would you expect a number greater than 4?", a: "80", w: ["P(5 or 6) = {2/6} = {1/3}"] },
      { q: "Two fair coins are flipped together 100 times. Show that you would expect two heads about 25 times.", a: "~{1/4} × 100 = 25~", w: ["Outcomes: HH, HT, TH, TT, so P(HH) = {1/4}"] },
      { q: "In a raffle, 500 tickets are sold and 20 win a prize. Ella buys 15 tickets. How many prizes should she expect to win?", a: "0.6, so probably 0 or 1", w: ["P(win) = {20/500} = 0.04", "0.04 × 15 = 0.6"] }
    ] }
  }
};

NOTES.U580 = {
  notes: [
    { h: "Theory or experiment?" },
    { p: "**Theoretical probability** uses equally likely outcomes, like a fair dice. When things are not equally likely (a biased coin, a drawing pin), you estimate the probability from an experiment instead." },
    { key: ["Relative frequency = {number of times it happened/total number of trials}"] },
    { p: "Relative frequency is also called **experimental probability**." },
    { table: { head: ["Outcome", "Lands point up", "Lands point down"], rows: [["Frequency", "32", "48"]] } },
    { ex: { q: "A drawing pin is dropped 80 times (results above). Estimate the probability it lands point up.", w: ["Total = 32 + 48 = 80", "{32/80} = **0.4**"] } },
    { h: "More trials, better estimate" },
    { p: "The more times you repeat an experiment, the closer the relative frequency usually gets to the true probability. So the estimate from 500 trials is more reliable than one from 20." },
    { ex: { q: "A dice is rolled 300 times and lands on 6 a total of 90 times. Is it fair?", w: ["Relative frequency = {90/300} = 0.3", "A fair dice gives {1/6} ≈ 0.17, and you'd expect about 50 sixes", "90 is much more than 50, so **it is probably biased** towards 6"] } },
    { tip: "Use the total number of trials as the denominator, not the number of other outcomes." }
  ],
  sheet: {
    title: "Experimental Probability",
    intro: "Give probabilities as fractions or decimals.",
    toolkit: ["Relative frequency = times it happened ÷ total trials", "More trials → a more reliable estimate", "Expected number = probability × trials"],
    sections: [
      { name: "Section A – Fluency", note: "Find the relative frequency.", cols: true, qs: [
        { q: "12 heads in 40 flips", a: "0.3" }, { q: "9 sixes in 50 rolls", a: "0.18" }, { q: "45 reds in 60 spins", a: "0.75" },
        { q: "7 wins in 20 games", a: "0.35" }, { q: "33 late buses out of 150", a: "0.22" }, { q: "126 heads in 200 flips", a: "0.63" }
      ] },
      { name: "Section B – Complete the table", note: "A spinner is spun 200 times.", table: {
        head: ["Colour", "Red", "Blue", "Green", "Total"],
        rows: [
          { cells: ["Frequency", "64", "86", null, "200"], ans: [null, null, null, "50", null] },
          { cells: ["Relative frequency", null, null, null, "1"], ans: [null, "0.32", "0.43", "0.25", null] }
        ] } },
      { name: "Section C – Interpreting results", qs: [
        { q: "Amy flips a coin 10 times and gets 7 heads. Ben flips it 500 times and gets 262 heads. Whose results give the better estimate of P(heads)? Why?", a: "Ben's, because he did more trials", w: ["Ben: 262 ÷ 500 = 0.524"] },
        { q: "A dice is rolled 300 times. It lands on 6 a total of 90 times. Do you think the dice is fair? Explain.", a: "Probably biased", w: ["Fair: expect {1/6} × 300 = 50 sixes", "90 is far more than 50"] },
        { q: "From an experiment, P(a drawing pin lands point up) = 0.4. It is dropped 250 more times. Estimate how many times it lands point up.", a: "100", w: ["0.4 × 250"] }
      ] },
      { name: "Section D – Harder problems", qs: [
        { q: "A spinner has 4 colours. In 120 spins: red 31, blue 28, green 33, yellow ?. Find the relative frequency of yellow.", a: "0.2333… ({7/30})", w: ["Yellow = 120 − 92 = 28", "28 ÷ 120"] },
        { q: "The relative frequency of a bus being late is 0.15. In a month, 6 buses were late. How many buses were there?", a: "40", w: ["6 ÷ 0.15"] },
        { q: "Sian rolled a dice 60 times and got a 4 twelve times. She says P(4) = {12/48}. Explain her mistake.", a: "P(4) = {12/60} = 0.2", w: ["She used the number of 'not 4' rolls as the denominator. Use the total, 60"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A coin landed on heads 3 times in 4 flips.", lines: ["P(heads) is definitely 0.75, so the coin is biased"], a: "The estimate is not reliable", w: ["4 trials is far too few. Flip it many more times before deciding"] },
        { q: "In 50 trials, a red counter was picked 20 times.", lines: ["Relative frequency = {20/30}"], a: "{20/50} = 0.4", w: ["Divide by the total number of trials, 50"] }
      ] }
    ],
    ext: { qs: [
      { q: "Results of rolling a dice 120 times: 1 → 18, 2 → 21, 3 → 19, 4 → 20, 5 → 22, 6 → 20. Is the dice fair? Explain using relative frequencies.", a: "Probably fair", w: ["Each relative frequency is between 0.15 and 0.19", "All are close to {1/6} ≈ 0.167"] },
      { q: "Show that if relative frequency of heads is 0.48 after 250 flips, there were 120 heads.", a: "~0.48 × 250 = 120~" },
      { q: "A bag has 20 counters, some blue. In 80 picks with replacement, blue came up 28 times. Estimate how many counters are blue.", a: "7", w: ["28 ÷ 80 = 0.35", "0.35 × 20"] }
    ] }
  }
};

NOTES.U280 = {
  notes: [
    { h: "What is a frequency tree?" },
    { p: "A frequency tree sorts a group of things in two stages. Each box splits into two, and the two branches must **add up** to the box they came from." },
    { svg: freqTree({ total: 60, a: [36, 24], aLab: ["Boys", "Girls"], b: [[20, 16], [9, 15]], bLab: ["Cat", "No cat"] }, "Frequency tree: 60 students split into 36 boys and 24 girls. Boys: 20 have a cat, 16 do not. Girls: 9 have a cat, 15 do not."), cap: "60 students: 36 boys (20 have a cat) and 24 girls (9 have a cat)." },
    { key: ["The two numbers on the branches from a box add up to the number in that box"] },
    { ex: { q: "Using the tree above, how many students have a cat?", w: ["Boys with a cat + girls with a cat", "20 + 9 = **29**"] } },
    { ex: { q: "A student is picked at random. Find the probability they are a girl with no cat.", w: ["15 girls have no cat out of 60 students", "{15/60} = **{1/4}**"] } },
    { h: "Filling in a tree from the facts" },
    { ex: { q: "80 people took a driving test. 45 passed. 30 of those who passed had lessons with Mr Shah. 20 of those who failed had lessons with Mr Shah. Draw a frequency tree.",
      svg: freqTree({ total: 80, a: [45, 35], aLab: ["Pass", "Fail"], b: [[30, 15], [20, 15]], bLab: ["Shah", "Other"] }, "Frequency tree: 80 people, 45 pass and 35 fail. Of those who passed, 30 had Mr Shah and 15 another teacher. Of those who failed, 20 had Mr Shah and 15 another."),
      w: ["Failed = 80 − 45 = 35", "Passed, other teacher = 45 − 30 = 15", "Failed, other teacher = 35 − 20 = 15"] } },
    { tip: "The total for a probability is the number at the start of the tree, unless the question says 'of the girls…', when it is the girls' box." }
  ],
  sheet: {
    title: "Frequency Trees",
    intro: "Show your working.",
    toolkit: ["The branches from a box add up to that box", "Probability = number in the group ÷ total", "Read carefully: 'of the girls' means divide by the girls' total"],
    sections: [
      { name: "Section A – Fluency", note: "Fill in the missing numbers.", qs: [
        { svg: freqTree({ total: 50, a: [30, "?"], aLab: ["Yes", "No"], b: [[12, "?"], ["?", 5]], bLab: ["Y", "N"] }), a: "No = 20; Yes, N = 18; No, Y = 15", w: ["50 − 30 = 20", "30 − 12 = 18", "20 − 5 = 15"] },
        { svg: freqTree({ total: "?", a: [42, 38], aLab: ["Boy", "Girl"], b: [["?", 17], [24, "?"]], bLab: ["Bus", "Walk"] }), a: "Total = 80; Boy, Bus = 25; Girl, Walk = 14", w: ["42 + 38 = 80", "42 − 17 = 25", "38 − 24 = 14"] }
      ] },
      { name: "Section B – Complete the tree", note: "Use the information to fill in the tree.", qs: [
        { q: "100 students chose French or Spanish. 58 chose French. 26 of those who chose French were boys. 30 of those who chose Spanish were boys.", svg: freqTree({ total: 100, a: ["", ""], aLab: ["French", "Spanish"], b: [["", ""], ["", ""]], bLab: ["Boy", "Girl"] }),
          a: "French 58 (Boy 26, Girl 32); Spanish 42 (Boy 30, Girl 12)", w: ["Spanish = 100 − 58 = 42", "French girls = 58 − 26 = 32", "Spanish girls = 42 − 30 = 12"] },
        { q: "A café served 120 drinks. 75 were hot. 45 of the hot drinks had sugar. 12 of the cold drinks had sugar.", svg: freqTree({ total: 120, a: ["", ""], aLab: ["Hot", "Cold"], b: [["", ""], ["", ""]], bLab: ["Sugar", "No sugar"] }),
          a: "Hot 75 (Sugar 45, No 30); Cold 45 (Sugar 12, No 33)", w: ["Cold = 120 − 75 = 45", "75 − 45 = 30", "45 − 12 = 33"] }
      ] },
      { name: "Section C – Probability from a tree", note: "Use the café tree from question 4.", cols: true, qs: [
        { q: "P(hot drink)", a: "{75/120} = {5/8}" },
        { q: "P(cold, no sugar)", a: "{33/120} = {11/40}" },
        { q: "P(sugar)", a: "{57/120} = {19/40}", w: ["45 + 12 = 57"] },
        { q: "A cold drink is chosen. P(it has sugar)", a: "{12/45} = {4/15}" }
      ] },
      { name: "Section D – Harder problems", qs: [
        { q: "200 people were asked if they own a car. 3 out of every 5 own a car. Of the car owners, 45 also own a bike. 50 people own neither. How many own a bike but no car?", a: "30", w: ["Car owners = {3/5} × 200 = 120", "No car = 80", "No car, no bike = 50, so no car, bike = 30"] },
        { q: "In a frequency tree for 90 people, the number who passed is twice the number who failed. How many passed?", a: "60", w: ["Pass : fail = 2 : 1", "90 ÷ 3 × 2"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "60 students: 36 boys, 24 girls. 9 girls have a cat. Find the probability that a girl chosen at random has a cat.", lines: ["P = {9/60} = {3/20}"], a: "{9/24} = {3/8}", w: ["'A girl chosen' means only the 24 girls count"] },
        { q: "40 people: 25 adults. 10 adults wear glasses. How many adults do NOT wear glasses?", lines: ["40 − 10 = 30"], a: "15", w: ["Subtract from the adults' box, not the total: 25 − 10"] }
      ] }
    ],
    ext: { qs: [
      { q: "150 students sat a test. {2/5} were in Year 9. 70% of Year 9 students passed. 54 students from other years passed. Draw a frequency tree and find the probability that a student chosen at random failed.", a: "{54/150} = {9/25}", w: ["Y9 = 60, other = 90", "Y9 pass = 42, Y9 fail = 18", "Other fail = 90 − 54 = 36", "Fail = 18 + 36 = 54"] },
      { q: "Show that in question 9 the probability a car owner owns a bike is {3/8}.", a: "~{45/120} = {3/8}~" },
      { q: "In a tree, the four end boxes are x, 2x, 3x and 4x. The total is 150. Find x.", a: "x = 15", w: ["10x = 150"] }
    ] }
  }
};
})();
