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


// Built to match the Sparx learning points for each code, in order.
const big = x => x.replace('class="dg"', 'class="dg big"');
// A frequency table drawn as a diagram: rows of [label, value, ...].
function ftable(rows, label, cw = 96) {
  const rh = 32; let s = "", y = 1;
  rows.forEach((r, i) => { let x = 1; r.forEach((c, j) => { const w = j === 0 ? 110 : cw; s += `<rect x="${x}" y="${y}" width="${w}" height="${rh}" fill="${i === 0 || j === 0 ? "rgba(29,78,216,0.10)" : "#fff"}" stroke="#000" stroke-width="1.2"/>` + t(x + w / 2, y + rh / 2, String(c), { size: 14, b: i === 0 || j === 0 }); x += w; }); y += rh; });
  const W = 110 + (rows[0].length - 1) * cw + 2;
  return svg(W, y + 1, s, label, W);
}
const SH = "rgba(29,78,216,0.35)";
const shaded = (n, k, label) => spinner(Array(n).fill(""), { fills: Array(n).fill(0).map((_, i) => i % Math.ceil(n / k) === 0 && i / Math.ceil(n / k) < k ? SH : "#fff"), label });
// Two diagrams side by side, labelled A and B.
function pair(a, b, label) {
  const dim = x => x.match(/viewBox="0 0 (\S+) (\S+)"/).slice(1).map(Number);
  const [w1, h1] = dim(a), [w2, h2] = dim(b), gap = 60, H = Math.max(h1, h2) + 30;
  const nest = (x, xo, w, h) => x.replace(/<svg class="dg"[^>]*?viewBox="([^"]+)"[^>]*>/, `<svg x="${xo}" y="28" width="${w}" height="${h}" viewBox="$1">`);
  const body = t(w1 / 2, 12, "Spinner A", { size: 15, b: true }) + nest(a, 0, w1, h1) + t(w1 + gap + w2 / 2, 12, "Spinner B", { size: 15, b: true }) + nest(b, w1 + gap, w2, h2);
  return svg(w1 + gap + w2, H, body, label, w1 + gap + w2);
}

NOTES.U166 = {
  notes: [
    { h: "Expected results" },
    { p: "If you repeat an experiment many times, you can **expect** an outcome to happen about probability × number of trials times." },
    { key: ["Expected number = probability × number of trials"] },
    { ex: { q: "The probability that it rains on a day in April is {3/8}. On how many of 40 days would you expect rain?", w: ["{3/8} × 40 = 40 ÷ 8 × 3", "**15 days**"] } },
    { ex: { q: "A fair spinner has 10 equal sections and 3 are shaded. (a) What is the probability of landing on a shaded section? (b) How many times would you expect a shaded section in 60 spins?", svg: shaded(10, 3, "A spinner with 10 equal sections, 3 of them shaded."), w: ["(a) **{3/10}**", "(b) {3/10} × 60 = **18**"] } },
    { ex: { q: "The probability that a light bulb is faulty is 6%. A factory makes 450 bulbs. How many would you expect to be faulty?", w: ["6% = 0.06", "0.06 × 450 = **27**"] } },
    { ex: { q: "The probability of winning on a game is 15%. How many games must be played to expect 24 wins?", w: ["15% of the games = 24", "1% = 1.6, so 100% = **160 games**"] } },
    { tip: "The expected number is what happens on average. Real results will usually be close to it, but not exactly the same." }
  ],
  sheet: {
    title: "Expected Results",
    intro: "Expected number = probability × number of trials.",
    toolkit: ["Expected number = probability × trials", "Trials = expected number ÷ probability"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the expected number.", cols: true, qs: [
        { q: "P = {1/4}, 60 trials", a: "15" },
        { q: "P = {2/5}, 35 trials", a: "14" },
        { q: "P = {3/8}, 64 trials", a: "24" },
        { q: "P = {5/6}, 54 trials", a: "45" },
        { q: "P = 0.3, 120 trials", a: "36" },
        { q: "P = 0.15, 200 trials", a: "30" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Probability", "Number of trials", "Expected number"], rows: [
        { cells: ["{1/5}", "150", null], ans: [null, null, "30"] },
        { cells: ["{7/10}", "90", null], ans: [null, null, "63"] },
        { cells: ["0.45", "300", null], ans: [null, null, "135"] },
        { cells: ["8%", "250", null], ans: [null, null, "20"] },
        { cells: ["35%", "80", null], ans: [null, null, "28"] },
        { cells: ["12%", null, "18"], ans: [null, "150", null] }
      ] } },
      { name: "Section C – Find the probability first", qs: [
        { q: "Ivy spins this fair spinner. (a) What is the probability that it lands on a shaded section? (b) How many times would you expect it to land on a shaded section in 56 spins?", svg: shaded(8, 3, "A spinner with 8 equal sections, 3 of them shaded."), a: "(a) {3/8} (b) 21", w: ["{3/8} × 56"] },
        { q: "A fair six-sided dice is rolled 90 times. How many times would you expect a number greater than 4?", a: "30", w: ["P = {2/6} = {1/3}", "{1/3} × 90"] },
        { q: "A bag has 4 red, 6 blue and 2 green counters. A counter is taken and replaced 60 times. How many times would you expect green?", a: "10", w: ["P = {2/12} = {1/6}", "{1/6} × 60"] },
        { q: "A factory makes 600 pens a day. The probability that a pen is faulty is 4%. How many faulty pens would you expect in a day?", a: "24", w: ["0.04 × 600"] },
        { q: "The probability that a train is late is 15%. How many late trains would you expect in 220 days?", a: "33", w: ["0.15 × 220"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "The probability of winning a prize from a claw machine is 12%. How many times must it be played for the expected number of wins to be 30?", a: "250", w: ["12% of the plays = 30", "1% = 2.5, so 100% = 250"] },
        { q: "The probability that a raffle ticket wins is 0.08. How many tickets must be sold for the expected number of winners to be 14?", a: "175", w: ["14 ÷ 0.08"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "P = {2/5}. How many would you expect in 45 trials?", lines: ["45 ÷ 2 × 5 = 112.5"], a: "18", w: ["Divide by the bottom (5), multiply by the top (2)"] },
        { q: "P(win) = 20%. How many games must be played to expect 15 wins?", lines: ["20% of 15 = 3 games"], a: "75 games", w: ["20% of the games is 15", "15 ÷ 0.2"] }
      ] }
    ],
    ext: { qs: [
      { q: "The table shows the probabilities for a biased spinner. Green is twice as likely as yellow. The spinner is spun 160 times. How many times would you expect it to land on green?", svg: ftable([["Colour", "Red", "Blue", "Green", "Yellow"], ["Probability", "0.35", "0.2", "2x", "x"]], "Red 0.35, blue 0.2, green 2x, yellow x.", 80), a: "48", w: ["0.35 + 0.2 = 0.55, so 3x = 0.45", "x = 0.15, so P(green) = 0.3", "0.3 × 160"] },
      { q: "Spinner A and spinner B are each spun 120 times. Which spinner would you expect to land on a shaded section more often? By how many?", svg: pair(shaded(8, 3, "A"), shaded(5, 2, "B"), "Spinner A has 8 equal sections with 3 shaded. Spinner B has 5 equal sections with 2 shaded."), a: "Spinner B, by 3", w: ["A: {3/8} × 120 = 45", "B: {2/5} × 120 = 48"] },
      { q: "An outcome is expected to happen 42 times in 120 trials. Find its probability.", a: "0.35", w: ["42 ÷ 120"] }
    ] }
  }
};

const spinT = ftable([["Colour", "Red", "Blue", "Green", "Yellow"], ["Frequency", 14, 11, 8, 17]], "Spinner results: red 14, blue 11, green 8, yellow 17.", 80);
const buttons = ftable([["Colour", "White", "Black", "Navy", "Green"], ["Frequency", 8, 3, 9, 5]], "Buttons chosen: white 8, black 3, navy 9, green 5.", 80);
NOTES.U580 = {
  notes: [
    { h: "Relative frequency" },
    { p: "When you can't work out a probability exactly, you can do an experiment. The **relative frequency** (experimental probability) is how often something happened, out of the number of trials." },
    { key: ["Relative frequency = number of times it happened ÷ total number of trials"] },
    { ex: { q: "A spinner is spun several times. (a) How many spins were there? (b) What is the relative frequency of blue?", svg: ftable([["Colour", "Red", "Blue", "Green", "Yellow"], ["Frequency", 12, 9, 15, 14]], "Spinner results: red 12, blue 9, green 15, yellow 14.", 80), w: ["(a) 12 + 9 + 15 + 14 = **50**", "(b) **{9/50}** (= 0.18)"] } },
    { h: "Which estimate is best?" },
    { ex: { q: "Dylan picks a card 20 times and gets a heart 6 times. Chloe picks 50 times and gets a heart 11 times. Whose results give the better estimate?", w: ["**Chloe's**: she did more trials", "Best estimate: **{11/50}**"] } },
    { key: ["More trials give a better estimate"] },
    { h: "Is it biased?" },
    { ex: { q: "A dice is rolled 30 times and lands on 6 a total of 14 times. Is the dice biased?", w: ["Theoretical probability of a 6: {1/6} ≈ 0.17", "Experimental probability: {14/30} ≈ 0.47", "This is much bigger, so **the dice may be biased**"] } },
    { tip: "A few trials can give odd results by chance. Only say something is biased when the difference is large and there are plenty of trials." }
  ],
  sheet: {
    title: "Experimental Probability",
    intro: "Relative frequency = how many times ÷ total trials.",
    toolkit: ["Relative frequency = frequency ÷ total trials", "More trials give a better estimate", "Fair: experimental ≈ theoretical"],
    sections: [
      { name: "Section A – Fluency", qs: [
        { q: "Amelia spun a spinner. The table shows her results. (a) How many spins were there in total? (b) What is the relative frequency of yellow? (c) What is the relative frequency of green, as a decimal?", svg: spinT, a: "(a) 50 (b) {17/50} (c) 0.16", w: ["8 ÷ 50"] },
        { q: "A coin is flipped 40 times and lands on heads 23 times. What is the relative frequency of heads, as a decimal?", a: "0.575", w: ["23 ÷ 40"] }
      ] },
      { name: "Section B – Complete the table", note: "A bead is chosen and replaced 40 times.", table: { head: ["Colour", "Frequency", "Relative frequency"], rows: [
        { cells: ["Green", "6", null], ans: [null, null, "0.15"] },
        { cells: ["Purple", "10", null], ans: [null, null, "0.25"] },
        { cells: ["Black", "14", null], ans: [null, null, "0.35"] },
        { cells: ["Yellow", "10", null], ans: [null, null, "0.25"] },
        { cells: ["Total", "40", null], ans: [null, null, "1"] }
      ] } },
      { name: "Section C – The best estimate", qs: [
        { q: "Dylan and Chloe use the same pack of cards. They each pick a card, record it and put it back. Dylan does this 20 times and gets a heart 6 times. Chloe does it 50 times and gets a heart 11 times. (a) Whose results give the best estimate of the probability of a heart? (b) Write down that estimate. (c) Explain why it is the best estimate.", a: "(a) Chloe's (b) {11/50} (c) it uses more trials" },
        { q: "A button is chosen at random from a bin and replaced, 25 times. (a) Work out the experimental probability of navy as a decimal. (b) How could the estimate be improved?", svg: buttons, a: "(a) 0.36 (b) do more trials", w: ["9 ÷ 25"] }
      ] },
      { name: "Section D – Is it biased?", qs: [
        { q: "A six-sided dice is rolled 30 times. It lands on 6 a total of 14 times. (a) What is the theoretical probability of a 6? (b) What is the experimental probability of a 6? (c) Is the dice biased? Explain.", a: "(a) {1/6} (b) {14/30} = {7/15} (c) probably biased: {7/15} ≈ 0.47 is much more than {1/6} ≈ 0.17" },
        { q: "A six-sided dice is rolled 60 times. It lands on a number less than 3 a total of 21 times. (a) Theoretical probability of a number less than 3? (b) Experimental probability? (c) Is the dice biased? Explain.", a: "(a) {1/3} (b) {21/60} = 0.35 (c) probably fair: 0.35 is close to 0.33" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A coin is flipped 10 times and lands on heads 7 times. Is it biased?", lines: ["7 out of 10 is not 0.5, so the coin is biased."], a: "You cannot tell from 10 flips", w: ["Small numbers of trials vary a lot by chance. Do many more flips"] },
        { q: "A spinner lands on blue 9 times in 60 spins. What is the relative frequency of blue?", lines: ["{9/60} = 0.9"], a: "0.15", w: ["9 ÷ 60 = 0.15"] }
      ] }
    ],
    ext: { qs: [
      { q: "Combine Dylan's and Chloe's results from question 8 to make an even better estimate.", a: "{17/70} ≈ 0.243", w: ["6 + 11 = 17 hearts in 20 + 50 = 70 picks"] },
      { q: "A spinner has 4 equal sections. It is spun 200 times, with the results below. Is it biased? Explain. Then use the results to estimate how many reds there would be in 500 spins.", svg: ftable([["Colour", "Red", "Blue", "Green", "Yellow"], ["Frequency", 74, 41, 38, 47]], "Red 74, blue 41, green 38, yellow 47.", 80), a: "Probably biased, and about 185 reds", w: ["A fair spinner would give about 50 of each colour", "74 reds is a lot more, over many spins", "{74/200} × 500 = 185"] },
      { q: "The relative frequency of rain in a 30-day month was 0.4. On how many days did it rain?", a: "12", w: ["0.4 × 30"] }
    ] }
  }
};

const gamesTree = freqTree({ total: 40, a: [23, 17], aLab: ["Card", "Dice"], b: [[9, 14], [11, 6]], bLab: ["2-player", "4-player"] }, "Frequency tree: 40 games. 23 card games: 9 two-player, 14 four-player. 17 dice games: 11 two-player, 6 four-player.");
const photoTree = freqTree({ total: 80, a: [50, 30], aLab: ["Colour", "B & W"], b: [[32, 18], [11, 19]], bLab: ["Nature", "People"] }, "Frequency tree: 80 photos. 50 colour: 32 nature, 18 people. 30 black and white: 11 nature, 19 people.");
const testTree = freqTree({ total: 60, a: [38, 22], aLab: ["Pass maths", "Fail maths"], b: [[25, 13], [9, 13]], bLab: ["Pass sci.", "Fail sci."] }, "Frequency tree: 60 students. 38 passed maths: 25 passed science, 13 failed. 22 failed maths: 9 passed science, 13 failed.");
NOTES.U280 = {
  notes: [
    { h: "Frequency trees" },
    { p: "A **frequency tree** sorts a group into categories, then sorts each category again. The numbers on each pair of branches add up to the number they came from." },
    { svg: big(gamesTree), cap: "40 games: 23 card games (9 two-player, 14 four-player) and 17 dice games." },
    { ex: { q: "Use the tree above. How many games are 2-player? What is the probability that a game chosen at random is a 4-player card game?", w: ["2-player: 9 + 11 = **20**", "4-player card games: 14 out of 40: **{14/40} = {7/20}**"] } },
    { h: "Completing a tree" },
    { ex: { q: "60 people visited a park. 35 saw ducks. Of those who did not see ducks, 10 saw squirrels. 22 people saw both ducks and squirrels. Complete the tree.", svg: big(freqTree({ total: 60, a: [35, 25], aLab: ["Ducks", "No ducks"], b: [[22, 13], [10, 15]], bLab: ["Squirrels", "None"] }, "Completed tree: 60 people. 35 saw ducks: 22 squirrels, 13 not. 25 did not see ducks: 10 squirrels, 15 not.")), w: ["No ducks: 60 − 35 = 25", "Ducks, no squirrels: 35 − 22 = 13", "No ducks, no squirrels: 25 − 10 = 15"] } },
    { h: "Exactly once and at least once" },
    { ex: { q: "Use this tree. A student is picked at random. Find P(passed exactly one test) and P(passed at least one test).", svg: big(testTree), w: ["Exactly one: pass maths fail science (13) + fail maths pass science (9) = 22", "P(exactly one) = **{22/60} = {11/30}**", "At least one: everyone except fail both: 60 − 13 = 47", "P(at least one) = **{47/60}**"] } },
    { tip: "Use the right total. 'A poem picked at random' means divide by the number of poems, not by all the entries." }
  ],
  sheet: {
    title: "Frequency Trees",
    intro: "Each pair of branches adds up to the number it came from.",
    toolkit: ["Probability = number in that group ÷ total of the group you pick from"],
    sections: [
      { name: "Section A – Fluency", qs: [
        { q: "The tree shows the games in a toy shop. (a) How many are 4-player card games? (b) How many are dice games? (c) How many are 2-player games?", svg: big(gamesTree), a: "(a) 14 (b) 17 (c) 20", w: ["9 + 11 = 20"] }
      ] },
      { name: "Section B – Complete the tree", qs: [
        { q: "50 people visited a zoo. 18 did not see the tigers. Of those who saw the tigers, 9 did not see the otters. 7 people saw neither. Fill in the tree.", svg: big(freqTree({ total: 50, a: ["", 18], aLab: ["Tigers", "No tigers"], b: [["", 9], ["", 7]], bLab: ["Otters", "No otters"] }, "Tree to complete: 50 people, 18 no tigers, 9 tigers but no otters, 7 neither.")), a: "Tigers 32: otters 23, no otters 9. No tigers 18: otters 11, no otters 7", asvg: big(freqTree({ total: 50, a: [32, 18], aLab: ["Tigers", "No tigers"], b: [[23, 9], [11, 7]], bLab: ["Otters", "No otters"] }, "Completed tree.")) },
        { q: "120 students chose a club. 70 are girls. 45 of the girls chose art. 28 boys chose sport and the rest of the boys chose art. Fill in the tree.", svg: big(freqTree({ total: 120, a: ["", ""], aLab: ["Girls", "Boys"], b: [["", ""], ["", ""]], bLab: ["Art", "Sport"] }, "Blank tree: students split into girls and boys, then art and sport.")), a: "Girls 70: art 45, sport 25. Boys 50: art 22, sport 28", asvg: big(freqTree({ total: 120, a: [70, 50], aLab: ["Girls", "Boys"], b: [[45, 25], [22, 28]], bLab: ["Art", "Sport"] }, "Completed tree.")) }
      ] },
      { name: "Section C – Probabilities from a tree", qs: [
        { q: "The tree shows photos in a gallery. One is picked at random. (a) Find P(colour and nature). (b) Find P(people).", svg: big(photoTree), a: "(a) {32/80} = {2/5} (b) {37/80}", w: ["People: 18 + 19 = 37"] },
        { q: "The tree shows results in a maths test and a science test. A student is chosen at random. (a) Find P(passed exactly one test). (b) Find P(passed at least one test).", svg: big(testTree), a: "(a) {22/60} = {11/30} (b) {47/60}", w: ["Exactly one: 13 + 9", "At least one: 60 − 13"] }
      ] },
      { name: "Section D – Draw your own", qs: [
        { q: "A writing competition got 240 entries: 150 stories and the rest poems. {1/5} of the stories and {1/3} of the poems won a prize. (a) Draw a frequency tree. (b) A winning entry is picked at random. Find P(it is a poem).", svg: big(freqTree({ total: "", a: ["", ""], aLab: ["", ""], b: [["", ""], ["", ""]], bLab: ["", ""] }, "A blank frequency tree.")), a: "(b) {30/60} = {1/2}", w: ["Stories 150: 30 win, 120 do not", "Poems 90: 30 win, 60 do not", "60 winners, 30 of them poems"], asvg: big(freqTree({ total: 240, a: [150, 90], aLab: ["Story", "Poem"], b: [[30, 120], [30, 60]], bLab: ["Prize", "No prize"] }, "Completed tree.")) },
        { q: "A charity shop got 400 donations: 160 books and the rest clothes. {3/4} of the books and {2/5} of the clothes were sold. (a) Draw a frequency tree. (b) A sold item is picked at random. Find P(it is a book).", svg: big(freqTree({ total: "", a: ["", ""], aLab: ["", ""], b: [["", ""], ["", ""]], bLab: ["", ""] }, "A blank frequency tree.")), a: "(b) {120/216} = {5/9}", w: ["Books 160: 120 sold, 40 not", "Clothes 240: 96 sold, 144 not", "216 sold, 120 of them books"], asvg: big(freqTree({ total: 400, a: [160, 240], aLab: ["Books", "Clothes"], b: [[120, 40], [96, 144]], bLab: ["Sold", "Not sold"] }, "Completed tree.")) }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Use the photo tree from question 4. Find P(black and white).", lines: ["{30/50}"], a: "{30/80} = {3/8}", w: ["Divide by all 80 photos"] },
        { q: "Use the test tree from question 5. Find P(passed at least one test).", lines: ["(25 + 13) ÷ 60 = {38/60}"], a: "{47/60}", w: ["The 9 who passed only science also count", "60 − 13 = 47"] }
      ] }
    ],
    ext: { qs: [
      { q: "Use the frequency tree. A student who passed science is picked at random. Find the probability that they also passed maths.", svg: big(testTree), a: "{25/34}", w: ["25 + 9 = 34 passed science", "25 of them passed maths"] },
      { q: "200 people are surveyed. {3/8} wear glasses. 40% of the glasses wearers are under 30. 56 of the others are under 30. Draw a frequency tree and find P(a person is under 30).", svg: big(freqTree({ total: "", a: ["", ""], aLab: ["", ""], b: [["", ""], ["", ""]], bLab: ["", ""] }, "A blank frequency tree.")), a: "{86/200} = {43/100}", w: ["Glasses 75: 30 under 30, 45 not", "No glasses 125: 56 under 30, 69 not"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9P = { ftable, probScale };
NOTES.U166.t = [
  ["The probability that a bus is late is {2/9}. On how many of 45 days would you expect it to be late?", 10, "{2/9} × 45.", ["{2/9} × 45 = 45 ÷ 9 × 2", "10 days"], { u: "days" }],
  ["A fair spinner has 12 equal sections and 5 are shaded. (a) What is the probability of landing on a shaded section? (b) How many times would you expect a shaded section in 48 spins?", [["(a)", "5/12"], ["(b)", 20]], "(b) Probability × number of spins.", ["(a) {5/12}", "(b) {5/12} × 48 = 20"], { svg: shaded(12, 5, "A spinner with 12 equal sections, 5 of them shaded.") }],
  ["The probability that an egg is cracked is 4%. A farm packs 650 eggs. How many would you expect to be cracked?", 26, "4% = 0.04.", ["0.04 × 650 = 26"], { u: "eggs" }],
  ["The probability of scoring a goal from a penalty is 75%. How many penalties must be taken to expect 36 goals?", 48, "75% of the penalties = 36.", ["75% = 36, so 25% = 12", "100% = 48 penalties"], { u: "penalties" }]
];
NOTES.U166.g = [["Expected number = probability × number of [?trials]."], ["trials", "outcomes"]];
NOTES.U580.t = [
  ["A coin is spun several times. (a) How many spins were there? (b) What is the relative frequency of green?", [["(a) Spins", 40], ["(b) Relative frequency of green", "7/40"]], "Add all the frequencies.", ["(a) 11 + 9 + 7 + 13 = 40", "(b) {7/40}"], { svg: ftable([["Colour", "Red", "Blue", "Green", "Yellow"], ["Frequency", 11, 9, 7, 13]], "Spinner results: red 11, blue 9, green 7, yellow 13.", 80) }],
  ["Omar rolls a dice 30 times and gets a 4 five times. Priya rolls it 120 times and gets a 4 eighteen times. Whose results give the better estimate, and what is that estimate?", [["Whose results?", "Priya|Priya's"], ["Best estimate", "3/20"]], "More trials give a better estimate.", ["Priya's: she did more trials", "Best estimate: {18/120} = {3/20}"]],
  ["A coin is flipped 40 times and lands on heads 31 times. Is the coin likely to be biased?", { pick: ["Yes, it may be biased", "No, it is fair"], i: 0 }, "Compare {31/40} with {1/2}.", ["Theoretical probability of heads: 0.5", "Experimental probability: {31/40} ≈ 0.78", "Much bigger, so the coin may be biased"]]
];
NOTES.U580.t[0][0] = "A spinner is spun several times. (a) How many spins were there? (b) What is the relative frequency of green?";
NOTES.U580.g = [["Relative frequency = number of times it happened ÷ total number of [?trials].", "[?More] trials give a better estimate."], ["trials", "More", "Fewer"]];
const engTree = freqTree({ total: 50, a: [30, 20], aLab: ["Pass Eng.", "Fail Eng."], b: [[18, 12], [7, 13]], bLab: ["Pass sci.", "Fail sci."] }, "Frequency tree: 50 students. 30 passed English: 18 passed science, 12 failed. 20 failed English: 7 passed science, 13 failed.");
NOTES.U280.t = [
  ["The tree shows 80 photos. How many are nature photos? What is the probability that a photo chosen at random is a black and white photo of people?", [["Nature photos", 43], ["P(black and white, people)", "19/80"]], "Nature: add both nature branches.", ["Nature: 32 + 11 = 43", "B & W people: 19 out of 80: {19/80}"], { svg: big(photoTree) }],
  ["50 pupils were asked about pets and siblings. 28 have a pet. Of those with no pet, 9 have a sibling. 17 have a pet and a sibling. Find the missing numbers.", [["No pet", 22], ["Pet, no sibling", 11], ["No pet, no sibling", 13]], "No pet = 50 − 28.", ["No pet: 50 − 28 = 22", "Pet, no sibling: 28 − 17 = 11", "No pet, no sibling: 22 − 9 = 13"]],
  ["Use this tree. A student is picked at random. Find P(passed exactly one test) and P(passed at least one test).", [["P(exactly one)", "19/50"], ["P(at least one)", "37/50"]], "Exactly one: pass English fail science, or fail English pass science.", ["Exactly one: 12 + 7 = 19, so {19/50}", "At least one: 50 − 13 = 37, so {37/50}"], { svg: big(engTree) }]
];
NOTES.U280.g = [["In a frequency tree, the numbers on the branches from one point add up to the number at that [?point|start]."], null, "28 = 17 + 11."];
})();
