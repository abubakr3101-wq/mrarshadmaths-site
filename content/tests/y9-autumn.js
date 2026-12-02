// Year 9 Autumn: end of topic tests. Each test covers every Sparx learning point for every code in the lesson,
// with our own numbers, then a Stretch and challenge box built from the Sparx "deepen" ideas.
// Shapes are drawn to match their labels. Style guide: docs/worksheet-style.md
window.TESTS = window.TESTS || {};
(() => {
const TESTS = window.TESTS;
const { freqTree } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');
const { SF, cyl, netFig } = window.Y9C;
const { angBis, perpBis, perpFrom, perpAt } = window.Y9K;
const { ftable } = window.Y9P;
const { nl, blank, tri } = window.Y9IN;
const intro = "Answer every question. Show your working. The marks for each question are in brackets.";
const ansNote = "Marks are in brackets. Check each question you got wrong against the worksheet for that topic.";
const S = (title, sections, ext) => ({ title: title + " – End of Topic Test", intro, ansNote, sections, ext: { name: "Stretch and challenge", prefix: "S", qs: ext } });
const FT = (o, label) => big(freqTree(o, label));

// ---------- Fractions, decimals and percentages review: U888, U594, U881, U916, U554, U349 ----------
TESTS["y9-fdp-review"] = S("Fractions, Decimals and Percentages", [
  { name: "Section A – Converting", qs: [
    { q: "Write each as a fraction in its simplest form.", parts: ["0.35", "0.125", "64%", "2.5%"], cols: 4, m: 4, a: "(a) {7/20} (b) {1/8} (c) {16/25} (d) {1/40}", w: ["(a) ~{35/100}~", "(b) ~{125/1000}~", "(c) ~{64/100}~", "(d) ~{2.5/100} = {25/1000}~"] },
    { q: "Write each as a decimal.", parts: ["~{13/20}~", "~{7/25}~", "~{3/8}~"], cols: 3, m: 3, a: "(a) 0.65 (b) 0.28 (c) 0.375", w: ["(a) ~{65/100}~", "(b) ~{28/100}~", "(c) ~3 ÷ 8~"] },
    { q: "Write each as a percentage.", parts: ["0.06", "1.35", "0.045", "~{9/25}~"], cols: 4, m: 4, a: "(a) 6% (b) 135% (c) 4.5% (d) 36%" }
  ] },
  { name: "Section B – Ordering", qs: [
    { q: "Write these in order, smallest first.", line: "0.62   {3/5}   63%   {5/8}   0.065", m: 2, a: "0.065, {3/5}, 0.62, {5/8}, 63%", w: ["As decimals: 0.62, 0.6, 0.63, 0.625, 0.065"] },
    { q: "The probabilities of four events are shown.", line: "A: 0.35   B: {3/8}   C: 36%   D: {7/20}", parts: ["Which event is most likely?", "Which two events are equally likely?"], m: 2, a: "(a) B (b) A and D", w: ["As decimals: 0.35, 0.375, 0.36, 0.35"] },
    { q: "In class A, 18 out of 24 students passed a test. In class B, 72% passed. Which class had the higher pass rate? Show your working.", m: 2, a: "Class A", w: ["~{18/24} = 0.75 = 75%~", "75% > 72%"] }
  ] },
  { name: "Section C – Fractions of amounts", qs: [
    { q: "Work out", parts: ["~{1/6}~ of 54", "~{5/8}~ of 72", "~{4/9}~ of 63"], cols: 3, m: 3, a: "(a) 9 (b) 45 (c) 28", w: ["(b) ~72 ÷ 8 × 5~", "(c) ~63 ÷ 9 × 4~"] },
    { q: "Work out ~{3/8}~ of 19. Give your answer as a decimal.", m: 2, a: "7.125", w: ["~19 ÷ 8 = 2.375~", "~2.375 × 3~"] },
    { q: "Sam has £84. He spends ~{2/7}~ of it on a game. How much money does he have left?", m: 2, a: "£60", w: ["~84 ÷ 7 × 2 = 24~", "~84 − 24~"] },
    { q: "~{3/5}~ of a number is 48. What is the number?", m: 2, a: "80", w: ["~{1/5}~ is ~48 ÷ 3 = 16~", "~16 × 5~"] },
    { q: "You may use a calculator. Work out ~{7/12}~ of 356.4", m: 1, a: "207.9" }
  ] },
  { name: "Section D – Percentages of amounts", qs: [
    { q: "Work out without a calculator.", parts: ["10% of 340", "1% of 340", "35% of 340", "4% of 650", "125% of 48", "17.5% of 80"], cols: 3, m: 6, a: "(a) 34 (b) 3.4 (c) 119 (d) 26 (e) 60 (f) 14", w: ["(c) 30% = 102, 5% = 17", "(e) 100% + 25% = 48 + 12", "(f) 10% = 8, 5% = 4, 2.5% = 2"] },
    { q: "You may use a calculator. Work out", parts: ["6.5% of £248", "145% of 3.2 kg"], cols: 2, m: 2, a: "(a) £16.12 (b) 4.64 kg", w: ["(a) ~0.065 × 248~", "(b) ~1.45 × 3.2~"] },
    { q: "A school has 840 students. 45% walk to school and ~{1/3}~ come by bus. The rest come by car. How many students come by car?", m: 3, a: "182", w: ["Walk: ~0.45 × 840 = 378~", "Bus: ~840 ÷ 3 = 280~", "~840 − 378 − 280~"] },
    { q: "Spot the mistake. Ali writes:", lines: ["0.4 = 4%"], after: "Explain Ali's mistake, then write the correct answer.", m: 2, a: "40%", w: ["To change a decimal to a percentage, multiply by 100", "~0.4 × 100 = 40~"] }
  ] }
], [
  { q: "A box of buttons is 15% yellow, 50% purple and 35% orange. What is the smallest number of buttons the box could contain?", m: 2, a: "20", w: ["~15% = {3/20}~ and ~35% = {7/20}~", "So the total must be a multiple of 20"] },
  { q: "John spends ~{1/3}~ of his pocket money on the raffle. He then spends 45% of what is left on the lucky dip. What fraction of his total pocket money did he spend on the lucky dip?", m: 2, a: "{3/10}", w: ["Left: ~{2/3}~", "~0.45 × {2/3} = 0.3~"] },
  { q: "There are 35 vans, 63 motorbikes and 242 cars on a ferry. 60 more vehicles get on and none get off. Now 19% of the vehicles are motorbikes. How many of the 60 vehicles were motorbikes?", m: 3, a: "13", w: ["Total: ~35 + 63 + 242 + 60 = 400~", "~0.19 × 400 = 76~ motorbikes", "~76 − 63~"] },
  { q: "~{2/7}~ of a rectangle is shaded. The shaded area is 84 m². The rectangle is 12 m wide. Work out its length.", m: 3, a: "24.5 m", w: ["Whole area: ~84 ÷ 2 × 7 = 294~", "~294 ÷ 12~"] },
  { q: "A video gets ~4 × 10⁸~ views. 3% of the views are from Italy. How many views are from Italy? Give your answer in standard form.", m: 2, a: "1.2 × 10⁷", w: ["~0.03 × 4 × 10⁸ = 0.12 × 10⁸~"] },
  { q: "Use algebra to show that x% of y is equal to y% of x.", m: 2, a: "Both equal {xy/100}", w: ["x% of y ~= {x/100} × y = {xy/100}~", "y% of x ~= {y/100} × x = {xy/100}~"] }
]);

// ---------- Percentage change: U773, U671, U286, U278, U533 ----------
TESTS["y9-percentage-change"] = S("Percentage Change", [
  { name: "Section A – Increasing and decreasing", qs: [
    { q: "Work out", parts: ["Increase 80 by 10%", "Decrease 450 by 1%", "Increase 260 by 5%", "Decrease 75 by 20%"], cols: 2, m: 4, a: "(a) 88 (b) 445.5 (c) 273 (d) 60" },
    { q: "A coat costs £96. In a sale the price is reduced by 35%. Work out the sale price.", m: 2, a: "£62.40", w: ["~0.65 × 96~"] },
    { q: "Increase 40 kg by 150%.", m: 2, a: "100 kg", w: ["Multiplier ~1 + 1.5 = 2.5~", "~2.5 × 40~"] },
    { q: "You may use a calculator. Work out", parts: ["Decrease £850 by 7%", "Increase 62 m by 3.5%"], cols: 2, m: 4, a: "(a) £790.50 (b) 64.17 m", w: ["(a) ~0.93 × 850~", "(b) ~1.035 × 62 = 64.17~"] }
  ] },
  { name: "Section B – Finding the original amount", qs: [
    { q: "30% of a number is 42. Find the number.", m: 2, a: "140", w: ["~42 ÷ 0.3~"] },
    { q: "After a 15% increase, a price is £69. Work out the price before the increase.", m: 2, a: "£60", w: ["~69 ÷ 1.15~"] },
    { q: "A car has lost 15% of its value. It is now worth £10 200. What was it worth before?", m: 2, a: "£12 000", w: ["~10 200 ÷ 0.85~"] },
    { q: "A plant grew by 8% to 54 cm. How tall was it before?", m: 2, a: "50 cm", w: ["~54 ÷ 1.08~"] }
  ] },
  { name: "Section C – Percentage change", qs: [
    { q: "A price rises from £40 to £52. Work out the percentage increase.", m: 2, a: "30%", w: ["~{12/40} × 100~"] },
    { q: "The population of a town fell from 18 400 to 17 296. Work out the percentage decrease.", m: 2, a: "6%", w: ["Decrease: 1104", "~{1104/18 400} × 100~"] },
    { q: "A shop buys a lamp for £24 and sells it for £33. Work out the percentage profit.", m: 2, a: "37.5%", w: ["Profit £9", "~{9/24} × 100~"] }
  ] },
  { name: "Section D – Simple interest", qs: [
    { q: "£600 is invested at 4% simple interest per year for 5 years.", parts: ["How much interest is earned?", "What is the total in the account?"], m: 3, a: "(a) £120 (b) £720", w: ["One year: ~0.04 × 600 = 24~", "~24 × 5~"] },
    { q: "£2500 is invested at 2.5% simple interest per year. Work out the total after 3 years.", m: 2, a: "£2687.50", w: ["One year: £62.50", "~2500 + 3 × 62.50~"] },
    { q: "£800 grows to £920 at 3% simple interest per year. How many years did this take?", m: 2, a: "5 years", w: ["One year: £24", "~120 ÷ 24~"] },
    { q: "£1500 earns £270 simple interest in 4 years. Work out the rate of interest.", m: 2, a: "4.5%", w: ["One year: ~270 ÷ 4 = 67.50~", "~{67.5/1500} × 100~"] },
    { q: "Spot the mistake. Ella writes:", lines: ["Increase by 20%, then decrease by 20%, and you get back to the start"], after: "Explain Ella's mistake, then write the correct answer.", m: 2, a: "You end with 96% of the start, a 4% decrease", w: ["~1.2 × 0.8 = 0.96~", "The 20% decrease is 20% of a bigger amount"] }
  ] }
], [
  { q: "55% of a number is equal to 71% of 440. Work out the number.", m: 2, a: "568", w: ["~0.71 × 440 = 312.4~", "~312.4 ÷ 0.55~"] },
  { q: "A rectangle has length l and width w. A second rectangle is 22% shorter and 24% wider. Write an expression for the perimeter of the second rectangle.", m: 2, a: "1.56l + 2.48w", w: ["~2(0.78l + 1.24w)~"] },
  { q: "Elliott makes a 40% profit when he sells a plant for £8.40. What should he charge to make a 60% profit?", m: 3, a: "£9.60", w: ["Cost: ~8.40 ÷ 1.4 = £6~", "~1.6 × 6~"] },
  { q: "Renee borrows £6000. Each year she is charged simple interest of 3% of the original amount, and she pays back £680. After how many years has she paid off the loan?", m: 3, a: "12 years", w: ["Interest each year: £180", "The loan goes down by ~680 − 180 = £500~ a year", "~6000 ÷ 500~"] },
  { q: "A value x is increased by 10% and the result is then decreased by 10%. Use algebra to show the overall change is a decrease of 1%.", m: 2, a: "0.99x, a 1% decrease", w: ["~1.1x × 0.9 = 0.99x~"] },
  { q: "A number is decreased by 28%. By what percentage must the new value be increased to get back to the original? Give your answer to 1 decimal place.", m: 2, a: "38.9%", w: ["~0.72 × m = 1~", "~1 ÷ 0.72 = 1.3888…~"] },
  { q: "Priya's savings account pays 2% simple interest per year. After 7 years the account contains £741. How much did she put in?", m: 2, a: "£650", w: ["7 years adds 14%", "~741 ÷ 1.14~"] }
]);

// ---------- Theoretical and experimental probability: U166, U580, U280 ----------
const DOG = (filled) => FT({ total: 100, a: filled ? [45, 55] : ["", ""], aLab: ["Dog", "No dog"], b: filled ? [[30, 15], [20, 35]] : [["", ""], ["", ""]], bLab: ["Cat", "No cat"] }, filled ? "Frequency tree: 100 people. 45 own a dog: 30 own a cat, 15 do not. 55 do not own a dog: 20 own a cat, 35 do not." : "A blank frequency tree for 100 people: dog or no dog, then cat or no cat.");
TESTS["y9-probability"] = S("Theoretical and Experimental Probability", [
  { name: "Section A – Expected results", qs: [
    { q: "A fair dice is rolled 300 times. How many sixes would you expect?", m: 1, a: "50", w: ["~{1/6} × 300~"] },
    { q: "The probability that a spinner lands on red is ~{3/8}~. It is spun 200 times. How many times would you expect it to land on red?", m: 1, a: "75" },
    { q: "A bag holds 4 red, 5 blue and 3 green counters. A counter is taken and put back 180 times. How many times would you expect a blue counter?", m: 2, a: "75", w: ["~P(blue) = {5/12}~", "~{5/12} × 180~"] },
    { q: "The probability that a bulb is faulty is 2%. How many faulty bulbs would you expect in a batch of 1500?", m: 1, a: "30" },
    { q: "The probability of winning a game is 15%. How many games would you expect to play to win 45 times?", m: 2, a: "300", w: ["~45 ÷ 0.15~"] }
  ] },
  { name: "Section B – Relative frequency", qs: [
    { q: "A spinner is spun 50 times. The results are shown.", svg: big(ftable([["Colour", "Red", "Blue", "Green", "Yellow"], ["Frequency", 14, 11, 8, 17]], "Spinner results: red 14, blue 11, green 8, yellow 17.", 80)), parts: ["Work out the relative frequency of yellow.", "Estimate how many times it would land on green in 400 spins."], m: 3, a: "(a) 0.34 (b) 64", w: ["(a) ~{17/50}~", "(b) ~{8/50} × 400~"] },
    { q: "Three students tested the same coin.", line: ["Amy: 20 throws, 12 heads", "Ben: 50 throws, 27 heads", "Cal: 200 throws, 96 heads"], parts: ["Whose results give the best estimate of the probability of heads? Why?", "Use those results to estimate the probability of heads."], m: 3, a: "(a) Cal, because he did the most throws (b) 0.48", w: ["(b) ~{96/200}~"] },
    { q: "A dice is rolled 600 times. It lands on 6 a total of 180 times. Is the dice biased? Explain.", m: 2, a: "Probably biased", w: ["A fair dice would give about ~{1/6} × 600 = 100~ sixes", "180 is far more than 100 after many rolls"] }
  ] },
  { name: "Section C – Frequency trees", qs: [
    { q: "100 people were asked about pets. 45 own a dog. 30 of the dog owners also own a cat. 20 of the people without a dog own a cat.", svg: DOG(false), parts: ["Complete the frequency tree.", "One person is picked at random. Find the probability that they own a cat but not a dog.", "A dog owner is picked at random. Find the probability that they also own a cat."], m: 6, a: "(a) See the diagram (b) {20/100} = {1/5} (c) {30/45} = {2/3}", asvg: DOG(true) },
    { q: "80 students came to school by bus or on foot. The frequency tree shows how many were late.", svg: FT({ total: 80, a: [50, 30], aLab: ["Bus", "Walk"], b: [[12, 38], [4, 26]], bLab: ["Late", "On time"] }, "Frequency tree: 80 students. 50 came by bus: 12 late, 38 on time. 30 walked: 4 late, 26 on time."), parts: ["How many students were late?", "Find the probability that a student walked and was on time.", "A late student is picked at random. Find the probability that they came by bus."], m: 4, a: "(a) 16 (b) {26/80} = {13/40} (c) {12/16} = {3/4}" },
    { q: "50 students took two quizzes.", svg: FT({ total: 50, a: [30, 20], aLab: ["Pass 1st", "Fail 1st"], b: [[24, 6], [12, 8]], bLab: ["Pass 2nd", "Fail 2nd"] }, "Frequency tree: 50 students. 30 passed the first quiz: 24 passed the second, 6 failed it. 20 failed the first quiz: 12 passed the second, 8 failed it."), parts: ["Find the probability that a student passed exactly one quiz.", "Find the probability that a student passed at least one quiz."], m: 4, a: "(a) {18/50} = {9/25} (b) {42/50} = {21/25}", w: ["(a) ~6 + 12 = 18~", "(b) Everyone except the 8 who failed both"] },
    { q: "Spot the mistake. Zak flips a coin 10 times and gets 7 heads. He writes:", lines: ["P(heads) = 0.7, so the coin is biased"], after: "Explain Zak's mistake.", m: 2, a: "10 flips is too few to tell", w: ["0.7 is only an estimate", "He needs many more flips before deciding the coin is biased"] }
  ] }
], [
  { q: "A spinner has pink, grey and black sections. It is spun 100 times. It lands on grey 45 times. The ratio of pink to grey is 8 : 9. Estimate the probability of black.", m: 2, a: "0.15", w: ["Pink: ~45 ÷ 9 × 8 = 40~", "Black: ~100 − 45 − 40 = 15~"] },
  { q: "Lewis wants to raise £100 for charity. The prize in his competition is £10 and the probability of winning is ~{1/60}~. 1200 people enter. What is the least he should charge each person to expect to reach his target?", m: 3, a: "25p", w: ["Expected winners: ~1200 ÷ 60 = 20~, prizes £200", "He needs ~200 + 100 = £300~", "~300 ÷ 1200 = £0.25~"] },
  { q: "200 students spin a prize wheel once each. Zachary wants to expect 70 winners. The wheel has 40 equal sections. How many sections should say 'win'?", m: 2, a: "14", w: ["~P(win) = {70/200} = 0.35~", "~0.35 × 40~"] },
  { q: "Evie rolls a fair dice 60 times and gets 14 sixes. She expected 10. Explain why her results could still be correct.", m: 1, a: "Results vary: 10 is what you expect on average, not what always happens" },
  { q: "Design an experiment to estimate the probability that a drawing pin lands point up when it is dropped. Say what you would do in each trial, how many trials, how you would record the results and how you would work out the estimate.", m: 3, a: "e.g. Drop the pin from the same height 200 times, tally point up and point down, estimate = number point up ÷ 200" }
]);

// ---------- Calculations with standard form: U264, U290, U161 ----------
TESTS["y9-standard-form"] = S("Calculations with Standard Form", [
  { name: "Section A – Multiplying and dividing", note: "Give each answer in standard form.", qs: [
    { q: "Work out", parts: ["~(2 × 10⁴) × 3~", "~(3 × 10⁵) × (2 × 10³)~", "~(4 × 10⁶) × (5 × 10²)~", "~(8 × 10⁹) ÷ 2~", "~(9 × 10⁸) ÷ (3 × 10²)~", "~(6 × 10³) ÷ (2 × 10⁻⁴)~", "~(2 × 10⁵) ÷ (8 × 10²)~"], cols: 2, m: 7, a: "(a) 6 × 10⁴ (b) 6 × 10⁸ (c) 2 × 10⁹ (d) 4 × 10⁹ (e) 3 × 10⁶ (f) 3 × 10⁷ (g) 2.5 × 10²", w: ["(c) ~20 × 10⁸ = 2 × 10⁹~", "(f) ~6 ÷ 2 = 3~ and ~10³ ÷ 10⁻⁴ = 10⁷~", "(g) ~0.25 × 10³ = 2.5 × 10²~"] }
  ] },
  { name: "Section B – Adding and subtracting", note: "Give each answer in standard form.", qs: [
    { q: "Work out", parts: ["~(3.2 × 10⁵) + (4.1 × 10⁵)~", "~(6.4 × 10⁷) + (5.9 × 10⁷)~", "~(9.2 × 10⁴) − (8.7 × 10⁴)~", "~(4 × 10⁵) + (3 × 10⁴)~", "~(7.2 × 10⁶) − (5 × 10⁵)~", "~(3 × 10⁻³) + (4 × 10⁻⁴)~", "~(6 × 10⁻²) − (5 × 10⁻⁴)~"], cols: 2, m: 7, a: "(a) 7.3 × 10⁵ (b) 1.23 × 10⁸ (c) 5 × 10³ (d) 4.3 × 10⁵ (e) 6.7 × 10⁶ (f) 3.4 × 10⁻³ (g) 5.95 × 10⁻²", w: ["(b) ~12.3 × 10⁷~", "(c) ~0.5 × 10⁴~", "(d) ~400 000 + 30 000 = 430 000~", "(e) ~7 200 000 − 500 000~", "(f) ~0.003 + 0.0004~", "(g) ~0.06 − 0.0005 = 0.0595~"] }
  ] },
  { name: "Section C – Mixed problems", note: "You may use a calculator.", qs: [
    { q: "Work out. Give your answers in standard form.", parts: ["~(3.6 × 10⁵) × (4.2 × 10⁻²)~", "~(7.5 × 10⁸) ÷ (2.9 × 10³)~ to 3 significant figures"], m: 4, a: "(a) 1.512 × 10⁴ (b) 2.59 × 10⁵", w: ["(a) ~15.12 × 10³~", "(b) ~2.586… × 10⁵~"] },
    { q: "Work out ~{(4.5 × 10⁶) + (3 × 10⁵)/1.6 × 10⁻²}~. Give your answer in standard form.", m: 2, a: "3 × 10⁸", w: ["Top: ~4.8 × 10⁶~", "~4.8 × 10⁶ ÷ 0.016~"] },
    { q: "The Sun is about ~1.5 × 10⁸~ km from the Earth. Light travels at about ~3 × 10⁵~ km per second. How many seconds does light take to reach the Earth?", m: 2, a: "500 seconds", w: ["~(1.5 × 10⁸) ÷ (3 × 10⁵) = 0.5 × 10³~"] },
    { q: "Spot the mistake. Dev writes:", lines: ["(4 × 10³) × (3 × 10⁵) = 12 × 10¹⁵"], after: "Explain Dev's mistake, then write the correct answer.", m: 2, a: "1.2 × 10⁹", w: ["Add the powers: ~10³ × 10⁵ = 10⁸~", "~12 × 10⁸~ is not in standard form"] }
  ] }
], [
  { q: "Work out the range and the mean of these numbers. Give your answers in standard form.", line: "3.4 × 10⁵   2.8 × 10⁶   9.1 × 10⁴", m: 3, a: "Range 2.709 × 10⁶, mean 1.077 × 10⁶", w: ["Range: ~2 800 000 − 91 000~", "Mean: ~3 231 000 ÷ 3~"] },
  { q: "The population of a country was ~5.4 × 10⁷~ in 2000 and ~6.8 × 10⁷~ in 2020. Work out the percentage increase. Give your answer to 1 decimal place.", m: 2, a: "25.9%", w: ["~{1.4/5.4} × 100~"] },
  { q: "~(a × 10ᵇ) × (5.2 × 10⁷) = 4.264 × 10³~, where ~a × 10ᵇ~ is in standard form. Work out a and b.", m: 2, a: "a = 8.2, b = −5", w: ["~4.264 × 10³ ÷ (5.2 × 10⁷) = 0.82 × 10⁻⁴~"] },
  { q: "~g = 4.5 × 10⁸~ and ~h = 3.2 × 10⁵~. Work out ~{g²/h}~. Give your answer in standard form to 2 significant figures.", m: 2, a: "6.3 × 10¹¹", w: ["~g² = 2.025 × 10¹⁷~", "~÷ 3.2 × 10⁵ = 6.328… × 10¹¹~"] },
  { q: "A virus is ~3.12 × 10⁻⁸~ m long. A cell is ~6.24 × 10⁻⁴~ m long. Write the length of the virus to the length of the cell as a ratio in the form 1 : n.", m: 2, a: "1 : 20 000", w: ["~(6.24 × 10⁻⁴) ÷ (3.12 × 10⁻⁸) = 2 × 10⁴~"] },
  { q: "A planet has a mass of ~6 × 10²⁴~ kg and a volume of ~1.2 × 10²¹~ m³. Work out its density in kg/m³.", m: 2, a: "5 × 10³ kg/m³", w: ["Density = mass ÷ volume"] }
]);

// ---------- Linear inequalities: U738, U145, U337 ----------
TESTS["y9-inequalities"] = S("Linear Inequalities", [
  { name: "Section A – Unknowns on both sides", qs: [
    { q: "Solve", parts: ["~5x > 2x + 9~", "~4x ≥ 18 − 2x~", "~3x + 8 > 5x~", "~7x + 2 < 3x + 18~", "~6x − 5 ≥ 15 − 4x~", "~2x + 11 > 5x − 4~"], cols: 2, m: 6, a: "(a) x > 3 (b) x ≥ 3 (c) x < 4 (d) x < 4 (e) x ≥ 2 (f) x < 5", w: ["(c) ~8 > 2x~", "(e) ~10x ≥ 20~", "(f) ~15 > 3x~"] }
  ] },
  { name: "Section B – Double inequalities", qs: [
    { q: "Write down the inequality shown on the number line.", svg: nl(-3, 5, -1, true, 3, false, "Number line: open circle at −1, filled circle at 3, joined by a line."), m: 1, a: "−1 < x ≤ 3" },
    { q: "Write down the inequality shown on the number line.", svg: nl(-2, 4, -0.5, false, 2.5, true, "Number line: filled circle at −0.5, open circle at 2.5, joined by a line."), m: 1, a: "−0.5 ≤ x < 2.5" },
    { q: "Show ~−2 ≤ x < 3~ on the number line.", svg: blank(-4, 5), m: 2, a: "Filled circle at −2, open circle at 3, joined", asvg: nl(-4, 5, -2, false, 3, true, "Number line: filled circle at −2, open circle at 3, joined by a line.") },
    { q: "Solve", parts: ["~6 ≤ 3x < 15~", "~−4 < x − 3 < 2~", "~1 < 2x + 5 ≤ 13~ and list the integers that satisfy it"], m: 6, a: "(a) 2 ≤ x < 5 (b) −1 < x < 5 (c) −2 < x ≤ 4; −1, 0, 1, 2, 3, 4", w: ["(b) Add 3 to all three parts", "(c) ~−4 < 2x ≤ 8~"] },
    { q: "Solve ~3 < {2x + 1/3} < 7~", m: 2, a: "4 < x < 10", w: ["~9 < 2x + 1 < 21~", "~8 < 2x < 20~"] }
  ] },
  { name: "Section C – Forming inequalities", qs: [
    { q: "Tickets cost £8 each. Sara has £60. Write and solve an inequality for the number of tickets, t, she can buy. What is the greatest number she can buy?", m: 3, a: "8t ≤ 60, t ≤ 7.5, so 7 tickets" },
    { q: "The perimeter of this triangle is more than 40 cm. Find the possible values of x.", svg: tri(["(2x − 1) cm", "x cm", "(x + 3) cm"], "A triangle with sides 2x − 1, x and x + 3 centimetres."), m: 3, a: "x > 9.5", w: ["~4x + 2 > 40~", "~4x > 38~"] },
    { q: "Phone plan A costs £15 plus 5p per minute. Plan B costs £3 plus 9p per minute. Write and solve an inequality to find the least number of whole minutes for which plan A is cheaper.", m: 3, a: "301 minutes", w: ["In pence: ~1500 + 5m < 300 + 9m~", "~1200 < 4m~, so ~m > 300~"] },
    { q: "Spot the mistake. Leo solves ~3x + 4 > 5x − 6~:", lines: ["3x − 5x > −10", "−2x > −10", "x > 5"], after: "Explain Leo's mistake, then write the correct answer.", m: 2, a: "x < 5", w: ["Dividing by a negative number turns the sign round", "Or: ~10 > 2x~"] }
  ] }
], [
  { q: "Solve ~2(4p + 7) ≤ 6p + 36~", m: 2, a: "p ≤ 11", w: ["~8p + 14 ≤ 6p + 36~"] },
  { q: "Solve ~(x + 3)² > x² + 27~", m: 2, a: "x > 3", w: ["~x² + 6x + 9 > x² + 27~", "~6x > 18~"] },
  { q: "Solve ~20 ≤ 4(2x + 1) < 36~", m: 2, a: "2 ≤ x < 4", w: ["~5 ≤ 2x + 1 < 9~"] },
  { q: "Solve ~4 < 3x + 1 < 2x + 5~. Give your answer in the form ~a < x < b~.", m: 3, a: "1 < x < 4", w: ["~3x + 1 > 4~ gives ~x > 1~", "~3x + 1 < 2x + 5~ gives ~x < 4~"] },
  { q: "Solve ~10 < 22 − 4a < 14~", m: 2, a: "2 < a < 3", w: ["~−12 < −4a < −8~", "Divide by −4 and turn the signs round"] },
  { q: "Toby has w coins. Erin and Mark each have 6 more than Toby. Yara has 5 times as many as Toby. The mean number of coins is greater than the mode. Find the smallest number of coins Toby could have.", m: 3, a: "4", w: ["Mean ~= {8w + 12/4} = 2w + 3~, mode ~= w + 6~", "~2w + 3 > w + 6~, so ~w > 3~"] }
]);

// ---------- Factorising and solving quadratic equations: U178, U963, U228 ----------
TESTS["y9-quadratic-equations"] = S("Factorising and Solving Quadratics", [
  { name: "Section A – Factorising", qs: [
    { q: "Factorise", parts: ["~x² + 7x + 12~", "~x² + 13x + 36~", "~x² + 2x − 15~", "~x² − 3x − 28~", "~x² − 9x + 20~", "~x² + 10x + 25~"], cols: 2, m: 12, a: "(a) (x + 3)(x + 4) (b) (x + 4)(x + 9) (c) (x + 5)(x − 3) (d) (x − 7)(x + 4) (e) (x − 4)(x − 5) (f) (x + 5)²", w: ["Find two numbers that multiply to the number term and add to the x coefficient", "(b) 4 × 9 = 36, 4 + 9 = 13", "(d) −7 × 4 = −28, −7 + 4 = −3"] },
    { q: "Factorise", parts: ["~x² − 49~", "~4x² − 81~", "~9x² − y²~", "~25a² − 16b²~"], cols: 2, m: 8, a: "(a) (x + 7)(x − 7) (b) (2x + 9)(2x − 9) (c) (3x + y)(3x − y) (d) (5a + 4b)(5a − 4b)", w: ["The difference of two squares: ~a² − b² = (a + b)(a − b)~"] }
  ] },
  { name: "Section B – Solving", qs: [
    { q: "Solve ~(x − 4)(x + 6) = 0~", m: 2, a: "x = 4 or x = −6" },
    { q: "Solve ~x² − 8x = 0~", m: 2, a: "x = 0 or x = 8", w: ["~x(x − 8) = 0~"] },
    { q: "Solve", parts: ["~x² + 9x + 14 = 0~", "~x² + 3x − 18 = 0~", "~x² − 10x + 21 = 0~"], m: 6, a: "(a) x = −2 or x = −7 (b) x = 3 or x = −6 (c) x = 3 or x = 7", w: ["(a) ~(x + 2)(x + 7) = 0~", "(b) ~(x + 6)(x − 3) = 0~", "(c) ~(x − 3)(x − 7) = 0~"] },
    { q: "Solve ~x² + 5x = 24~", m: 3, a: "x = 3 or x = −8", w: ["~x² + 5x − 24 = 0~", "~(x + 8)(x − 3) = 0~"] },
    { q: "A rectangle is ~(x + 5)~ cm long and x cm wide. Its area is 36 cm².", parts: ["Show that ~x² + 5x − 36 = 0~", "Work out the width of the rectangle."], m: 4, a: "(a) x(x + 5) = 36 (b) 4 cm", w: ["(b) ~(x + 9)(x − 4) = 0~", "x = −9 is not possible for a length"] },
    { q: "Spot the mistake. Mo solves ~x² − 5x + 6 = 0~:", lines: ["(x − 2)(x − 3) = 0", "x = −2 or x = −3"], after: "Explain Mo's mistake, then write the correct answer.", m: 2, a: "x = 2 or x = 3", w: ["~x − 2 = 0~ gives ~x = 2~"] }
  ] }
], [
  { q: "Fully factorise ~12x − 28 + x²~", m: 2, a: "(x + 14)(x − 2)", w: ["Rearrange: ~x² + 12x − 28~"] },
  { q: "Fully factorise ~3y² − 6y − 24~", m: 2, a: "3(y − 4)(y + 2)", w: ["~3(y² − 2y − 8)~"] },
  { q: "Use the difference of two squares to simplify ~(x + 19)² − (x − 19)²~", m: 2, a: "76x", w: ["~[(x + 19) + (x − 19)][(x + 19) − (x − 19)] = 2x × 38~"] },
  { q: "Fully factorise", parts: ["~k⁴ − 9~", "~r⁴ + 2r² − 15~", "~v² − {25/49}~"], cols: 3, m: 3, a: "(a) (k² + 3)(k² − 3) (b) (r² + 5)(r² − 3) (c) (v + {5/7})(v − {5/7})" },
  { q: "Solve ~(b − 4)(b + 3) = 18~", m: 3, a: "b = 6 or b = −5", w: ["~b² − b − 12 = 18~", "~b² − b − 30 = 0~", "~(b − 6)(b + 5) = 0~"] },
  { q: "Solve ~d² = 4(3d + 7)~", m: 3, a: "d = 14 or d = −2", w: ["~d² − 12d − 28 = 0~", "~(d − 14)(d + 2) = 0~"] }
]);

// ---------- Rearranging formulae: U675, U181 ----------
TESTS["y9-rearranging-formulae"] = S("Rearranging Formulae", [
  { name: "Section A – One and two steps", note: "Make x the subject of each formula.", qs: [
    { q: "Make x the subject.", parts: ["~x + a = b~", "~x − 4 = y~", "~ax = b~", "~{x/c} = d~", "~x − ab = cd~", "~x² = a~", "~√x = n~"], cols: 3, m: 7, a: "(a) x = b − a (b) x = y + 4 (c) x = {b/a} (d) x = cd (e) x = cd + ab (f) x = ±√a (g) x = n²" },
    { q: "The area of a triangle is ~A = {1/2}bh~.", parts: ["Make h the subject.", "Find h when A = 30 and b = 12."], m: 3, a: "(a) h = {2A/b} (b) 5", w: ["(b) ~{60/12}~"] }
  ] },
  { name: "Section B – More steps", note: "Make x the subject of each formula.", qs: [
    { q: "Make x the subject.", parts: ["~y = 3x + 5~", "~p = {x/4} − 2~", "~a = b(x − c)~", "~a = {x + b/c}~", "~y = 2x²~", "~4x + 3y = z~"], cols: 2, m: 12, a: "(a) x = {y − 5/3} (b) x = 4(p + 2) (c) x = {a/b} + c (d) x = ac − b (e) x = ±√{y/2} (f) x = {z − 3y/4}", w: ["(c) ~{a/b} = x − c~", "(d) ~ac = x + b~", "(e) ~x² = {y/2}~"] },
    { q: "~v = u + at~", parts: ["Make t the subject.", "Find t when v = 30, u = 6 and a = 4."], m: 3, a: "(a) t = {v − u/a} (b) 6", w: ["(b) ~{30 − 6/4}~"] },
    { q: "Spot the mistake. Kim makes x the subject of ~y = 5x − 3~:", lines: ["x = {y/5} + 3"], after: "Explain Kim's mistake, then write the correct answer.", m: 2, a: "x = {y + 3/5}", w: ["Undo the − 3 first, then divide by 5", "Kim divided only y by 5, not the 3"] }
  ] }
], [
  { q: "A rectangle is x cm long and 3 cm wide. An equilateral triangle has sides of n cm. They have equal perimeters. Write a formula for x in terms of n.", m: 2, a: "x = {3n − 6/2}", w: ["~2x + 6 = 3n~"] },
  { q: "The area of a trapezium is ~A = {1/2}(a + b)h~. A trapezium has area 40 cm², height 5 cm and one parallel side of 6 cm. Use the formula to find the other parallel side.", m: 2, a: "10 cm", w: ["~a + b = {2A/h} = 16~"] },
  { q: "Esther and Rupert both make x the subject of ~n = y(x − 9)~.", lines: ["Esther: x = {n + 9y/y}", "Rupert: x = {n/y} + 9"], after: "Show that both answers are correct.", m: 2, a: "Esther: n = xy − 9y, so xy = n + 9y. Rupert: {n/y} = x − 9. Both are equal because {n + 9y/y} = {n/y} + 9" },
  { q: "Kinetic energy is ~E = {1/2}mv²~. Make v the subject.", m: 2, a: "v = √{2E/m}", w: ["~2E = mv²~", "~v² = {2E/m}~"] },
  { q: "~v² = u² + 2as~", parts: ["Make u the subject.", "Make s the subject."], cols: 2, m: 4, a: "(a) u = ±√(v² − 2as) (b) s = {v² − u²/2a}" },
  { q: "Make a the subject of ~{5a + hc/7} ≤ t~", m: 2, a: "a ≤ {7t − hc/5}", w: ["~5a + hc ≤ 7t~"] }
]);

// ---------- Constructing bisectors and perpendicular lines: U787, U245 ----------
const NOTE_K = "Use a ruler and a pair of compasses. Leave in all your construction arcs.";
TESTS["y9-constructions"] = S("Constructions", [
  { name: "Section A – Angle bisectors", note: NOTE_K, qs: [
    { q: "Construct the bisector of this acute angle.", svg: angBis(70, { H: 200 }), m: 2, a: "See the diagram", asvg: angBis(70, { H: 200, stage: 3 }) },
    { q: "Construct the bisector of this obtuse angle.", svg: angBis(130, { V: [120, 150], W: 260, H: 175, L: 120, rot: 25 }), m: 2, a: "See the diagram", asvg: angBis(130, { V: [120, 150], W: 260, H: 175, L: 120, rot: 25, stage: 3 }) },
    { q: "Construct the bisector of this reflex angle.", svg: angBis(240, { V: [150, 120], W: 300, H: 210, L: 120, rot: -30 }), m: 2, a: "See the diagram", asvg: angBis(240, { V: [150, 120], W: 300, H: 210, L: 120, rot: -30, stage: 3 }) }
  ] },
  { name: "Section B – Perpendicular lines", note: NOTE_K, qs: [
    { q: "Construct the perpendicular bisector of AB.", svg: perpBis([40, 95], [200, 95], { W: 240 }), m: 2, a: "See the diagram", asvg: perpBis([40, 95], [200, 95], { W: 240, stage: 3 }) },
    { q: "Construct the perpendicular bisector of AB.", svg: perpBis([50, 150], [190, 50], { W: 240, H: 200 }), m: 2, a: "See the diagram", asvg: perpBis([50, 150], [190, 50], { W: 240, H: 200, stage: 3 }) },
    { q: "Construct the line through P that is perpendicular to the line.", svg: perpAt([140, 115], { W: 280, H: 140 }), m: 2, a: "See the diagram", asvg: perpAt([140, 115], { W: 280, H: 140, stage: 3 }) },
    { q: "Construct the perpendicular from P to the line.", svg: perpFrom([140, 40], 105, { W: 280, H: 185 }), m: 2, a: "See the diagram", asvg: perpFrom([140, 40], 105, { W: 280, H: 185, stage: 3 }) },
    { q: "When you construct the perpendicular bisector of AB, why must the compasses be opened to more than half the length of AB?", m: 1, a: "Otherwise the arcs from A and B do not meet" },
    { q: "Spot the mistake. Cameron bisects an angle. He writes:", lines: ["I drew an arc from each arm, using a different radius for each one"], after: "Explain Cameron's mistake.", m: 2, a: "The arcs from the two arms must use the same radius", w: ["With different radii, the crossing point is not the same distance from both arms, so the line does not cut the angle in half"] }
  ] }
], [
  { q: "Construct an angle of 90° at P.", svg: perpAt([140, 115], { W: 280, H: 140 }), m: 2, a: "Construct the perpendicular at P", asvg: perpAt([140, 115], { W: 280, H: 140, stage: 3 }) },
  { q: "Use your answer to S1 to construct an angle of 45°.", m: 2, a: "Bisect the 90° angle" },
  { q: "Construct a line through P that is parallel to the line.", svg: perpFrom([140, 40], 105, { W: 280, H: 185 }), m: 3, a: "Construct the perpendicular from P to the line, then construct a perpendicular to that line at P", w: ["Two lines that are both perpendicular to the same line are parallel"] },
  { q: "Draw a circle with radius 5 cm and draw any two chords. Construct the perpendicular bisector of each chord. What do you notice?", m: 2, a: "They meet at the centre of the circle" },
  { q: "To bisect a reflex angle, Jordan bisects the obtuse angle on the other side, then extends the line backwards through the vertex. Is Jordan's method correct? Explain.", m: 2, a: "Yes", w: ["The two halves of the reflex angle are each 180° minus half the obtuse angle, so they are equal"] }
]);

// ---------- Circles and cylinders: U221, U373, U464, U915 ----------
TESTS["y9-circles-cylinders"] = S("Circles and Cylinders", [
  { name: "Section A – Arc length", note: "You may use a calculator. Give answers to 1 decimal place unless told otherwise.", qs: [
    { q: "A circle has a radius of 6 cm.", parts: ["Work out its circumference.", "Work out the arc length of a sector with angle 60°."], m: 3, a: "(a) 37.7 cm (b) 6.3 cm", w: ["(a) ~2 × π × 6 = 12π~", "(b) ~{60/360} × 12π = 2π~"] },
    { q: "Work out the arc length of this sector.", svg: SF({ ang: 45, rLab: "8 cm", aLab: "45°", start: 30, r: 110 }, "A sector with radius 8 cm and angle 45°."), m: 2, a: "6.3 cm", w: ["~{45/360} × 2 × π × 8 = 2π~"] },
    { q: "A circle has radius 9 cm. A minor sector has an angle of 80°. Work out the arc length of the major sector. Give your answer in terms of π.", m: 2, a: "14π cm", w: ["Major angle: ~360 − 80 = 280°~", "~{280/360} × 18π~"] },
    { q: "A circle has radius 5 cm. A minor sector has an angle of 100°. Work out the perimeter of the major sector.", m: 3, a: "32.7 cm", w: ["Arc: ~{260/360} × 10π = 22.69…~", "Add two radii: ~+ 10~"] },
    { q: "A sector has an angle of 72° and an arc length of 11 cm. Work out the radius.", m: 3, a: "8.8 cm", w: ["~{72/360} × 2πr = 11~", "~0.4πr = 11~, ~r = 8.75…~"] }
  ] },
  { name: "Section B – Area of a sector", note: "Give answers to 1 decimal place unless told otherwise.", qs: [
    { q: "Work out the area of this sector.", svg: SF({ ang: 150, rLab: "12 cm", aLab: "150°", start: 15, r: 100 }, "A sector with radius 12 cm and angle 150°."), m: 2, a: "188.5 cm²", w: ["~{150/360} × π × 12² = 60π~"] },
    { q: "Work out the area of a sector with radius 6 cm and angle 40°. Give your answer in terms of π.", m: 2, a: "4π cm²", w: ["~{40/360} × 36π~"] },
    { q: "A sector has an area of 50 cm² and a radius of 8 cm. Work out the angle of the sector.", m: 3, a: "89.5°", w: ["~{θ/360} × 64π = 50~", "~θ = {50 × 360/64π}~"] }
  ] },
  { name: "Section C – Cylinders", note: "Give answers to 1 decimal place unless told otherwise.", qs: [
    { q: "Here is the net of a cylinder. Work out its surface area.", svg: netFig("3 cm", "10 cm", "Net of a cylinder: two circles of radius 3 cm and a rectangle 10 cm high."), m: 3, a: "245.0 cm²", w: ["Circles: ~2 × π × 3² = 18π~", "Curved: ~2 × π × 3 × 10 = 60π~", "~78π~"] },
    { q: "A cylinder has a diameter of 8 cm and a height of 5 cm. Work out its surface area.", m: 3, a: "226.2 cm²", w: ["~r = 4~", "~2 × π × 16 + 2 × π × 4 × 5 = 72π~"] },
    { q: "Work out the volume of this cylinder. Give your answer in terms of π.", svg: big(cyl("4 cm", "10 cm")), m: 2, a: "160π cm³", w: ["~π × 4² × 10~"] },
    { q: "A cylinder has a cross-sectional area of 28 cm² and a length of 15 cm. Work out its volume.", m: 1, a: "420 cm³" },
    { q: "A cylinder has a volume of 500 cm³ and a radius of 5 cm. Work out its height.", m: 3, a: "6.4 cm", w: ["~25πh = 500~", "~h = 6.366…~"] },
    { q: "Spot the mistake. Jess finds the arc length of a 90° sector with radius 4 cm:", lines: ["{90/360} × π × 4² = 4π cm"], after: "Explain Jess's mistake, then write the correct answer.", m: 2, a: "2π cm", w: ["Jess used the area formula", "~{90/360} × 2 × π × 4 = 2π~"] }
  ] }
], [
  { q: "A slice of cake is a prism. Its cross-section is a sector with radius 10 cm and angle 40°. The cake is 6 cm high. Work out the volume of the slice.", m: 3, a: "209.4 cm³", w: ["Sector: ~{40/360} × 100π = 34.9…~", "~× 6~"] },
  { q: "A sector has an angle of 157° and an area of 13.6 cm². Work out the radius.", m: 3, a: "3.2 cm", w: ["~{157/360} × πr² = 13.6~", "~r² = 9.93…~"] },
  { q: "A cylinder has a total surface area of 480π cm² and a radius of 10 cm. Work out its height.", m: 3, a: "14 cm", w: ["~2π × 100 + 2π × 10 × h = 480π~", "~200 + 20h = 480~"] },
  { q: "A cylinder has a volume of 6000 m³ and a length of 25 m. Work out the circumference of one of its circular faces.", m: 3, a: "54.9 m", w: ["~πr² = 240~, ~r = 8.74…~", "~2πr~"] },
  { q: "2 litres of juice are shared equally among 12 glasses. Each glass is a cylinder with radius 3 cm and height 10 cm. What percentage of each glass is full? (1 litre = 1000 cm³)", m: 3, a: "59.0%", w: ["Each gets ~2000 ÷ 12 = 166.7 cm³~", "Glass: ~90π = 282.7 cm³~"] },
  { q: "Cog A has a radius of 15 cm. Each time cog A turns once, cog B turns through 34°. The edges move the same distance. Work out the radius of cog B.", m: 3, a: "158.8 cm", w: ["~2π × 15 = {34/360} × 2πr~", "~r = 15 × {360/34}~"] },
  { q: "A cylinder has radius r and length l. Its curved surface area is 75% of its total surface area. Write l in terms of r.", m: 3, a: "l = 3r", w: ["~2πrl = 0.75(2πrl + 2πr²)~", "~0.5πrl = 1.5πr²~"] }
]);
})();
