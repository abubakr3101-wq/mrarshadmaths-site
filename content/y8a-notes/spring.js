// Year 8 Accelerated notes, Spring term. One set of notes per subtopic, in Mr Arshad's order.
// Y8ANOTES[topic id][section letter] = blocks (same blocks as the KS3 notes).
window.Y8ANOTES = window.Y8ANOTES || {};
(() => {
const N = window.Y8ANOTES;
const { svg, t, ln, dot, path, tbl, rightAngle, INK, PEN } = window.D;
const { shape, triSSS, triSAS } = window.SD;
const { venn2 } = window.Y8V;
const big = s => s.replace('class="dg"', 'class="dg big"');
const rad = d => d * Math.PI / 180;

/* ======================= SOLVING EQUATIONS ======================= */
const angTri = shape(triSSS(7, 7 * Math.sin(rad(55)) / Math.sin(rad(100)), 7 * Math.sin(rad(25)) / Math.sin(rad(100))), { angles: { 0: "4x", 1: "x", 2: "2x + 30" }, scale: 30, arcR: 22 },
  "A triangle with angles x, 4x and 2x + 30, in degrees.");
N["solving-equations"] = {
  a: [
    { h: "What solving means" },
    { p: "Solving an equation means finding the value of the letter that makes both sides equal. Whatever you do to one side, do to the other, so it stays balanced." },
    { h: "Way 1: balancing" },
    { ex: { q: "Solve ~5x − 7 = 18~", w: ["Add 7 to both sides: ~5x = 25~", "Divide both sides by 5: **x = 5**"] } },
    { h: "Way 2: undoing (inverse operations)" },
    { p: "Think of what happened to x, then undo it in reverse order." },
    { ex: { q: "Solve ~3x + 4 = 19~", w: ["x was multiplied by 3, then 4 was added", "Undo: 19 − 4 = 15, then 15 ÷ 3 = 5", "**x = 5**"] } },
    { h: "Brackets: two ways" },
    { ex: { q: "Solve ~4(2x − 3) = 28~", w: ["Expand first: ~8x − 12 = 28~, ~8x = 40~, **x = 5**", "Or divide by 4 first: ~2x − 3 = 7~, ~2x = 10~, **x = 5**"] } },
    { h: "Negative x terms" },
    { ex: { q: "Solve ~7 − 3x = 19~", w: ["Subtract 7: ~−3x = 12~", "Divide by −3: **x = −4**"] } },
    { h: "Forming an equation" },
    { ex: { q: "Find x.", svg: angTri, w: ["Angles in a triangle add up to 180°", "~x + 4x + 2x + 30 = 180~", "~7x + 30 = 180~, ~7x = 150~", "**x = 21.4…°** (or {150/7})"] } },
    { ex: { q: "Tin A has x buttons. Tin B has 4 times as many as tin A. Tin C has 7 fewer than tin A. There are 137 buttons altogether. How many are in tin C?", w: ["~x + 4x + (x − 7) = 137~", "~6x − 7 = 137~, ~6x = 144~, x = 24", "Tin C: 24 − 7 = **17 buttons**"] } },
    { tip: "Check by putting your answer back into the **original** equation. Answer the question that was asked: here it was tin C, not x." }
  ],
  b: [
    { h: "Unknowns on both sides" },
    { steps: ["Expand any brackets.", "Move the **smaller** x term to the other side, so the x term left over is positive.", "Solve as normal."] },
    { ex: { q: "Solve ~7x − 4 = 3x + 18~", w: ["Subtract 3x: ~4x − 4 = 18~", "Add 4: ~4x = 22~", "**x = 5.5**"] } },
    { ex: { q: "Solve ~3(x − 2) = 5(x − 6)~", w: ["~3x − 6 = 5x − 30~", "Subtract 3x: ~−6 = 2x − 30~", "Add 30: ~24 = 2x~", "**x = 12**"] } },
    { ex: { q: "Solve ~2 − 5x = 3x − 14~", w: ["Add 5x: ~2 = 8x − 14~", "~16 = 8x~", "**x = 2**"] } },
    { h: "In context" },
    { ex: { q: "Gym A charges £13 to join, then £6 per visit. Gym B charges £43 to join, then £4 per visit. After how many visits do they cost the same?", w: ["~13 + 6v = 43 + 4v~", "~2v = 30~", "**15 visits**"] } },
    { ex: { q: "A square has sides (2x + 1) cm. An equilateral triangle has sides (3x − 2) cm. Their perimeters are equal. Find the side of the square.", w: ["~4(2x + 1) = 3(3x − 2)~", "~8x + 4 = 9x − 6~", "~10 = x~", "Side = 2 × 10 + 1 = **21 cm**"] } },
    { tip: "When you move a term across, it changes sign: + 3x on one side becomes − 3x when you take it from both sides." }
  ],
  c: [
    { h: "Clear the fractions first" },
    { p: "Multiply **every term** on both sides by the number on the bottom (or the lowest common multiple of all the bottoms). This is the key idea for algebraic fractions next." },
    { ex: { q: "Solve ~{x + 4/3} = 7~", w: ["Multiply by 3: ~x + 4 = 21~", "**x = 17**"] } },
    { ex: { q: "Solve ~{2x − 1/5} = {x + 4/3}~", w: ["Multiply both sides by 15 (or cross-multiply): ~3(2x − 1) = 5(x + 4)~", "~6x − 3 = 5x + 20~", "**x = 23**"] } },
    { ex: { q: "Solve ~{x/3} + {x/5} = 8~", w: ["Multiply every term by 15: ~5x + 3x = 120~", "~8x = 120~", "**x = 15**"] } },
    { ex: { q: "Solve ~{x + 2/4} − {x − 1/3} = 1~", w: ["Multiply every term by 12: ~3(x + 2) − 4(x − 1) = 12~", "~3x + 6 − 4x + 4 = 12~", "~−x + 10 = 12~", "**x = −2**"] } },
    { h: "When x is on the bottom" },
    { ex: { q: "Solve ~{20/x − 1} = 4~", w: ["Multiply both sides by (x − 1): ~20 = 4(x − 1)~", "~20 = 4x − 4~, ~24 = 4x~", "**x = 6**"] } },
    { tip: "Keep the top of each fraction in a **bracket** when you multiply. In ~− 4(x − 1)~ the minus sign changes both signs: −4x **+ 4**." }
  ]
};

/* ======================= ALGEBRAIC FRACTIONS ======================= */
N["algebraic-fractions"] = {
  a: [
    { h: "Simplifying" },
    { p: "An algebraic fraction simplifies just like a number fraction: divide the top and bottom by a **common factor**." },
    { ex: { q: "Simplify ~{6x²/9x}~", w: ["Numbers: 6 and 9 both divide by 3", "Letters: ~{x²/x} = x~", "= **{2x/3}**"] } },
    { ex: { q: "Simplify ~{10x⁴y/15x²y³}~", w: ["~{10/15} = {2/3}~, ~{x⁴/x²} = x²~, ~{y/y³} = {1/y²}~", "= **{2x²/3y²}**"] } },
    { h: "Cancelling whole brackets" },
    { p: "A bracket is one factor. You can cancel a bracket that appears on the top and the bottom." },
    { ex: { q: "Simplify ~{(x + 3)²/x + 3}~", w: ["~{(x + 3)(x + 3)/(x + 3)}~", "= **x + 3**"] } },
    { ex: { q: "Simplify ~{5(x − 2)/(x − 2)³}~", w: ["Cancel one (x − 2)", "= **{5/(x − 2)²}**"] } },
    { tip: "You can only cancel things that are **multiplied**. In ~{x + 6/x + 3}~ nothing cancels: the x's are added, not multiplied." }
  ],
  b: [
    { h: "Factorise first, then cancel" },
    { steps: ["Factorise the top and the bottom fully.", "Cancel any bracket (or number) that is on both.", "Write what is left."] },
    { ex: { q: "Simplify ~{4x + 8/4}~", w: ["~{4(x + 2)/4}~", "= **x + 2**"] } },
    { ex: { q: "Simplify ~{x² − 9/x + 3}~", w: ["Difference of two squares: ~{(x + 3)(x − 3)/x + 3}~", "= **x − 3**"] } },
    { ex: { q: "Simplify ~{x² + 5x + 6/x² − 4}~", w: ["~{(x + 2)(x + 3)/(x + 2)(x − 2)}~", "= **{x + 3/x − 2}**"] } },
    { ex: { q: "Simplify ~{2x² + 5x − 3/4x² − 1}~", w: ["Top: ~(2x − 1)(x + 3)~. Bottom: ~(2x + 1)(2x − 1)~", "= **{x + 3/2x + 1}**"] } },
    { h: "A bracket the wrong way round" },
    { ex: { q: "Simplify ~{5x − 10/2 − x}~", w: ["~5x − 10 = 5(x − 2)~ and ~2 − x = −(x − 2)~", "= **−5**"] } },
    { tip: "Look for all the types of factorising: a common factor, the difference of two squares, and quadratics (with a = 1 and a > 1)." }
  ],
  c: [
    { h: "Adding and subtracting" },
    { p: "Just like number fractions, you need a **common denominator**. Multiply each top by what its bottom was multiplied by." },
    { ex: { q: "Write ~{x/3} + {x/4}~ as a single fraction.", w: ["Common denominator 12", "~{4x/12} + {3x/12}~", "= **{7x/12}**"] } },
    { ex: { q: "Write ~{2/x} + {3/x + 1}~ as a single fraction.", w: ["Common denominator ~x(x + 1)~", "~{2(x + 1) + 3x/x(x + 1)}~", "= **{5x + 2/x(x + 1)}**"] } },
    { ex: { q: "Write ~{4/x − 2} − {3/x + 1}~ as a single fraction.", w: ["~{4(x + 1) − 3(x − 2)/(x − 2)(x + 1)}~", "Top: ~4x + 4 − 3x + 6 = x + 10~", "= **{x + 10/(x − 2)(x + 1)}**"] } },
    { h: "Factorise the bottoms first" },
    { ex: { q: "Write ~{1/x² − 4} + {2/x + 2}~ as a single fraction.", w: ["~x² − 4 = (x + 2)(x − 2)~, so this is the common denominator", "~{1 + 2(x − 2)/(x + 2)(x − 2)}~", "= **{2x − 3/(x + 2)(x − 2)}**"] } },
    { tip: "Never add the bottoms: ~{1/x} + {1/y}~ is ~{x + y/xy}~, not ~{2/x + y}~. Check if the final answer can be simplified." }
  ],
  d: [
    { h: "Multiplying" },
    { p: "Multiply the tops and multiply the bottoms. It is easier to **factorise and cancel first**." },
    { ex: { q: "Simplify ~{2/x} × {x²/6}~", w: ["~{2x²/6x}~", "= **{x/3}**"] } },
    { ex: { q: "Simplify ~{x² − 1/x + 2} × {3x + 6/x − 1}~", w: ["~{(x + 1)(x − 1)/x + 2} × {3(x + 2)/x − 1}~", "Cancel (x − 1) and (x + 2)", "= **3(x + 1)**"] } },
    { ex: { q: "Simplify ~{x² + 5x + 6/2x} × {4x²/x + 3}~", w: ["~{(x + 2)(x + 3)/2x} × {4x²/x + 3}~", "Cancel (x + 3), and ~{4x²/2x} = 2x~", "= **2x(x + 2)**"] } },
    { tip: "You can cancel a factor on the top of one fraction with the same factor on the bottom of the other." }
  ],
  e: [
    { h: "Dividing" },
    { key: "Keep the first fraction, flip the second, then multiply" },
    { ex: { q: "Simplify ~{3/x} ÷ {6/x²}~", w: ["~{3/x} × {x²/6} = {3x²/6x}~", "= **{x/2}**"] } },
    { ex: { q: "Simplify ~{x² + x/4} ÷ {x + 1/8}~", w: ["~{x(x + 1)/4} × {8/x + 1}~", "Cancel (x + 1): ~{8x/4}~", "= **2x**"] } },
    { ex: { q: "Simplify ~{x² − 16/3x} ÷ {x + 4/6x²}~", w: ["~{(x + 4)(x − 4)/3x} × {6x²/x + 4}~", "Cancel (x + 4), and ~{6x²/3x} = 2x~", "= **2x(x − 4)**"] } },
    { tip: "Flip the **second** fraction only, and only after you have changed ÷ to ×." }
  ],
  f: [
    { h: "Brackets on the top" },
    { p: "When a fraction has more than one term on top, treat the top as a **bracket**. This matters most when you subtract." },
    { ex: { q: "Write ~{x + 1/2} + {x − 3/5}~ as a single fraction.", w: ["~{5(x + 1) + 2(x − 3)/10}~", "~{5x + 5 + 2x − 6/10}~", "= **{7x − 1/10}**"] } },
    { ex: { q: "Write ~{2x + 1/3} − {x − 2/4}~ as a single fraction.", w: ["~{4(2x + 1) − 3(x − 2)/12}~", "~{8x + 4 − 3x + 6/12}~ (− 3 × − 2 = + 6)", "= **{5x + 10/12}** = {5(x + 2)/12}"] } },
    { h: "Working out a bracket first" },
    { ex: { q: "Simplify ~({4/x − 1} − {2/x + 1}) × {x² − 1/2}~", w: ["Bracket first: ~{4(x + 1) − 2(x − 1)/(x − 1)(x + 1)} = {2x + 6/(x − 1)(x + 1)} = {2(x + 3)/(x − 1)(x + 1)}~", "~x² − 1 = (x − 1)(x + 1)~, so everything except (x + 3) cancels", "= **x + 3**"] } },
    { tip: "Write the bracket in before you expand. The most common mistake is − 3(x − 2) becoming − 3x − 6 instead of − 3x + 6." }
  ],
  g: [
    { h: "Solving equations with algebraic fractions" },
    { steps: ["Multiply every term by the common denominator to clear the fractions.", "Expand and simplify. You may get a quadratic.", "Solve, then check no answer makes a bottom equal to 0."] },
    { ex: { q: "Solve ~{5/x} + {3/2x} = 1~", w: ["Common denominator 2x: ~{10/2x} + {3/2x} = {13/2x}~", "~{13/2x} = 1~, so ~2x = 13~", "**x = 6.5**"] } },
    { ex: { q: "Solve ~{3/x + 1} + {2/x − 1} = 1~", w: ["Multiply by ~(x + 1)(x − 1)~: ~3(x − 1) + 2(x + 1) = (x + 1)(x − 1)~", "~5x − 1 = x² − 1~", "~x² − 5x = 0~, ~x(x − 5) = 0~", "**x = 0 or x = 5**"] } },
    { ex: { q: "Solve ~{x/x + 2} = {3/x − 2}~", w: ["Cross-multiply: ~x(x − 2) = 3(x + 2)~", "~x² − 2x = 3x + 6~", "~x² − 5x − 6 = 0~, ~(x − 6)(x + 1) = 0~", "**x = 6 or x = −1**"] } },
    { tip: "Multiply **every** term, including the one on its own, e.g. the 1 becomes ~(x + 1)(x − 1)~." }
  ]
};

/* ======================= PROBABILITY ======================= */
// Probability tree: first = [[p, outcome], [p, outcome]], second = [[p, p], [p, p]] (after each first outcome), outs = second outcomes.
function ptree(first, second, outs, label, ends) {
  const x0 = 14, y0 = 130, x1 = 150, x2 = 300; let s = "";
  first.forEach(([p, o], i) => {
    const y1 = i ? 195 : 65;
    s += ln(x0, y0, x1, y1) + t(x0 + 64, (y0 + y1) / 2 + (i ? 16 : -16), p, { size: 14, c: PEN, b: true }) + t(x1 + 12, y1, o, { size: 15, b: true, a: "start" });
    outs.forEach((o2, j) => {
      const y2 = y1 + (j ? 32 : -32);
      s += ln(x1 + 30, y1, x2, y2) + t(x2 + 10, y2, o2, { size: 15, b: true, a: "start" }) + t((x1 + 30 + x2) / 2, (y1 + y2) / 2 + (j ? 15 : -15), second[i][j], { size: 14, c: PEN, b: true });
      if (ends) s += t(x2 + 36, y2, ends[i][j], { size: 14, a: "start" });
    });
  });
  return big(svg(ends ? 470 : 340, 260, s, label, ends ? 470 : 340));
}
const bagTree = ptree([["4/10", "G"], ["6/10", "Y"]], [["3/9", "6/9"], ["4/9", "5/9"]], ["G", "Y"], "Tree diagram for two counters taken without replacement from 4 green and 6 yellow. First: G 4/10, Y 6/10. After G: G 3/9, Y 6/9. After Y: G 4/9, Y 5/9.",
  [["GG: 12/90", "GY: 24/90"], ["YG: 24/90", "YY: 30/90"]]);
const rainTree = ptree([["0.3", "R"], ["0.7", "N"]], [["0.3", "0.7"], ["0.3", "0.7"]], ["R", "N"], "Tree diagram for rain (R) or no rain (N) on two days, probability of rain 0.3 each day.");
const fruitVenn = venn2({ a: "14", ab: "9", b: "17", out: "10" }, ["Apples", "Bananas"], "Venn diagram: 14 like apples only, 9 like both, 17 like bananas only, 10 like neither.");
const diceTbl = tbl([["+", "1", "2", "3", "4", "5", "6"], ...[1, 2, 3, 4, 5, 6].map(a => [String(a), ...[1, 2, 3, 4, 5, 6].map(b => String(a + b))])], "Sample space diagram for the total of two dice. Rows and columns 1 to 6; each cell is the sum.", 46);
N.probability = {
  a: [
    { h: "Probability" },
    { key: "P(event) = {number of ways it can happen/total number of outcomes}" },
    { p: "Probabilities go from 0 (impossible) to 1 (certain). Write them as fractions, decimals or percentages, never as \"1 in 4\"." },
    { ex: { q: "A bag has 3 red, 5 blue and 2 green counters. One is taken at random. Find P(blue) and P(not green).", w: ["10 counters altogether", "P(blue) = **{5/10} = {1/2}**", "P(not green) = 1 − {2/10} = **{4/5}**"] } },
    { key: "P(not A) = 1 − P(A)    The probabilities of all the outcomes add up to 1" },
    { h: "Missing probabilities" },
    { ex: { q: "A spinner lands on red, blue, green or yellow. P(red) = 0.2, P(blue) = 0.35. It is twice as likely to land on yellow as on green. Find P(yellow).", table: { head: ["Red", "Blue", "Green", "Yellow"], rows: [["0.2", "0.35", "x", "2x"]] }, w: ["~0.2 + 0.35 + x + 2x = 1~", "~3x = 0.45~, x = 0.15", "P(yellow) = **0.3**"] } },
    { h: "Expected outcomes" },
    { key: "Expected number = probability × number of trials" },
    { ex: { q: "P(red) = 0.2. The spinner is spun 300 times. How many times would you expect red?", w: ["0.2 × 300 = **60 times**"] } },
    { tip: "Check that all the probabilities in a table add up to exactly 1." }
  ],
  b: [
    { h: "Probability from a Venn diagram" },
    { svg: fruitVenn, cap: "50 people were asked if they like apples and bananas." },
    { list: ["Add up **every** number, including the one outside, to get the total: 14 + 9 + 17 + 10 = 50.", "**Apples** means the whole circle: 14 + 9 = 23.", "**Apples and bananas** (the overlap): 9.", "**Apples or bananas** (either circle, or both): 14 + 9 + 17 = 40."] },
    { ex: { q: "One person is chosen at random. Find P(likes apples), P(likes both) and P(likes bananas but not apples).", w: ["P(apples) = **{23/50}**", "P(both) = **{9/50}**", "P(bananas only) = **{17/50}**"] } },
    { h: "Given that…" },
    { p: "\"Given that\" means you only look at part of the diagram. The total on the bottom changes." },
    { ex: { q: "A person who likes apples is chosen. What is the probability they also like bananas?", w: ["Only look inside the apples circle: 23 people", "9 of them like bananas too", "= **{9/23}**"] } },
    { h: "Building the diagram" },
    { ex: { q: "60 students: 32 play football, 25 play tennis, 12 play both. Find the probability a student chosen at random plays neither.", w: ["Football only: 32 − 12 = 20. Tennis only: 25 − 12 = 13", "Neither: 60 − 20 − 12 − 13 = 15", "= **{15/60} = {1/4}**"] } },
    { tip: "Fill in the overlap first. \"32 play football\" includes the 12 who play both." }
  ],
  c: [
    { h: "Sample space diagrams" },
    { p: "A **sample space diagram** lists every possible outcome of two events, so you can count them." },
    { svg: diceTbl, cap: "The totals when two dice are rolled: 36 outcomes, all equally likely." },
    { ex: { q: "Two dice are rolled and the scores added. Find P(total of 7) and P(total greater than 9).", w: ["7 appears 6 times: P = **{6/36} = {1/6}**", "10, 11, 12 appear 3 + 2 + 1 = 6 times: P = **{6/36} = {1/6}**"] } },
    { h: "Listing outcomes" },
    { ex: { q: "A coin is flipped and a spinner numbered 1, 2, 3 is spun. List all the outcomes and find P(heads and an odd number).", w: ["H1, H2, H3, T1, T2, T3: 6 outcomes", "Heads and odd: H1, H3", "= **{2/6} = {1/3}**"] } },
    { ex: { q: "Two dice are rolled. How many outcomes give a total of 7 or more? Use the diagram.", w: ["Count the cells from 7 upwards: 6 + 5 + 4 + 3 + 2 + 1 = 21", "P = **{21/36} = {7/12}**"] } },
    { tip: "Number of outcomes = (outcomes of the first) × (outcomes of the second). Two dice: 6 × 6 = 36." }
  ],
  d: [
    { h: "The OR rule" },
    { key: "If A and B cannot both happen (mutually exclusive): P(A or B) = P(A) + P(B)" },
    { ex: { q: "P(red) = 0.3 and P(blue) = 0.25 for one counter. Find P(red or blue).", w: ["A counter cannot be both colours", "0.3 + 0.25 = **0.55**"] } },
    { h: "The AND rule" },
    { key: "If A and B are independent (one does not affect the other): P(A and B) = P(A) × P(B)" },
    { ex: { q: "A dice is rolled and a coin is flipped. Find P(6 and heads).", w: ["~{1/6} × {1/2}~ = **{1/12}**"] } },
    { h: "Using both" },
    { ex: { q: "P(rain) = 0.3 each day, independently. Find P(rain on both days), P(rain on exactly one day) and P(rain on at least one day).", w: ["Both: 0.3 × 0.3 = **0.09**", "Exactly one: rain then dry, **or** dry then rain: 0.3 × 0.7 + 0.7 × 0.3 = **0.42**", "At least one = 1 − P(no rain) = 1 − 0.7 × 0.7 = **0.51**"] } },
    { tip: "AND means multiply, OR means add. \"At least one\" is quickest as 1 − P(none)." }
  ],
  e: [
    { h: "Tree diagrams" },
    { p: "A tree shows two (or more) events one after the other. Each set of branches adds up to 1." },
    { list: ["**Multiply along** the branches for one path (AND).", "**Add** the answers for different paths (OR)."] },
    { h: "Without replacement" },
    { p: "If the first item is not put back, there is one fewer item for the second pick, so the second fractions change." },
    { svg: bagTree, cap: "A bag has 4 green and 6 yellow counters. Two are taken without replacement." },
    { ex: { q: "Find P(both green) and P(the same colour).", w: ["P(GG) = ~{4/10} × {3/9} = {12/90}~ = **{2/15}**", "P(same) = P(GG) + P(YY) = ~{12/90} + {30/90} = {42/90}~ = **{7/15}**"] } },
    { ex: { q: "Find P(one of each colour).", w: ["P(GY) + P(YG) = ~{24/90} + {24/90} = {48/90}~ = **{8/15}**", "Or: 1 − P(same) = 1 − {7/15} = {8/15}"] } },
    { h: "With replacement" },
    { svg: rainTree, cap: "With replacement (or independent events) the second branches are the same as the first." },
    { tip: "Without replacement, take 1 off the bottom **and** take 1 off the top of the colour you just picked." }
  ],
  f: [
    { h: "Difficult tree diagrams" },
    { p: "The last questions on an IGCSE paper often hide a value. Put a letter on the tree, write the probability as an expression, and form an equation." },
    { h: "Finding an unknown number of items" },
    { ex: { q: "A bag has n sweets. 6 are orange. Two are taken without replacement. P(both orange) = {1/3}. Show that ~n² − n − 90 = 0~ and find n.", w: ["~{6/n} × {5/n − 1} = {1/3}~", "~{30/n(n − 1)} = {1/3}~", "~90 = n(n − 1)~, so ~n² − n − 90 = 0~", "~(n − 10)(n + 9) = 0~, **n = 10**"] } },
    { h: "Working backwards from a probability" },
    { ex: { q: "A counter is taken, its colour noted and it is put back. This is done twice. P(both red) = 0.36. Find P(exactly one red).", w: ["P(red)² = 0.36, so P(red) = 0.6 and P(not red) = 0.4", "Exactly one: 0.6 × 0.4 + 0.4 × 0.6 = **0.48**"] } },
    { h: "Given that… on a tree" },
    { key: "P(A given B) = {P(A and B)/P(B)}" },
    { ex: { q: "Use the tree of 4 green and 6 yellow counters taken without replacement. Given that both counters are the same colour, find the probability that both are green.", svg: bagTree, w: ["P(same) = {42/90}, P(both green) = {12/90}", "~{12/90} ÷ {42/90} = {12/42}~ = **{2/7}**"] } },
    { h: "Three picks" },
    { ex: { q: "Three counters are taken without replacement from 4 green and 6 yellow. Find P(at least one green).", w: ["P(no green) = ~{6/10} × {5/9} × {4/8} = {120/720} = {1/6}~", "P(at least one green) = 1 − {1/6} = **{5/6}**"] } },
    { tip: "If n is the total, the second pick is out of (n − 1). Always check your value of n makes sense (a positive whole number)." }
  ]
};

/* ======================= PYTHAGORAS ======================= */
// Right-angled triangle, right angle at the bottom right. lab: [bottom, right side, hypotenuse, angle at bottom left]
const rt = (a, L, lab, label, scale = 20) => {
  const w = L * Math.cos(rad(a)), h = L * Math.sin(rad(a));
  return shape([[0, 0], [w, 0], [w, h]], { sides: [lab[0], lab[1], lab[2]], right: [1], angles: lab[3] ? { 0: lab[3] } : {}, scale, maxw: 300 }, label);
};
const deg = (o, a) => Math.atan2(o, a) * 180 / Math.PI;
const P1 = rt(deg(12, 9), 15, ["9 cm", "12 cm", "x", ""], "Right-angled triangle with shorter sides 9 cm and 12 cm and hypotenuse x.", 13);
const P2 = rt(deg(8, 15), 17, ["x", "8 cm", "17 cm", ""], "Right-angled triangle with hypotenuse 17 cm, one side 8 cm and the other side x.", 11);
const isoP = shape([[0, 0], [12, 0], [6, 8]], { sides: ["12 cm", "10 cm", "10 cm"], scale: 16, extra: (X, Y) => "" }, "Isosceles triangle with sides 10 cm, 10 cm and base 12 cm.");
// Oblique cuboid. l, w, h in units; labels; diag: draw the space diagonal.
function cuboid(l, w, h, labs, label, o = {}) {
  const k = o.k || 22, dx = w * k * 0.6, dy = w * k * 0.45, x0 = 20, y0 = 20 + dy + h * k;
  const A = [x0, y0], B = [x0 + l * k, y0], C = [B[0] + dx, y0 - dy], D = [x0 + dx, y0 - dy];
  const up = p => [p[0], p[1] - h * k];
  const [E, F, G, H] = [A, B, C, D].map(up);
  let s = ln(...A, ...B) + ln(...B, ...C) + ln(...D, ...A, { dash: "5 4", w: 1.4 }) + ln(...C, ...D, { dash: "5 4", w: 1.4 }) + ln(...D, ...H, { dash: "5 4", w: 1.4 });
  s += ln(...A, ...E) + ln(...B, ...F) + ln(...C, ...G) + ln(...E, ...F) + ln(...F, ...G) + ln(...G, ...H) + ln(...H, ...E);
  if (o.diag) s += ln(...A, ...G, { c: PEN, w: 2.6 }) + ln(...A, ...C, { c: PEN, w: 1.8, dash: "6 4" });
  s += t((A[0] + B[0]) / 2, y0 + 16, labs[0], { size: 14 }) + t((B[0] + C[0]) / 2 + 14, (B[1] + C[1]) / 2 + 6, labs[1], { size: 14, a: "start" }) + t(A[0] - 8, (A[1] + E[1]) / 2, labs[2], { size: 14, a: "end" });
  if (o.verts) [["A", A, 0, 14], ["C", C, 10, 0], ["G", G, 10, -6]].forEach(([n, p, ddx, ddy]) => { s += t(p[0] + ddx, p[1] + ddy, n, { size: 14, b: true, a: "start" }); });
  return big(svg(C[0] + 60, y0 + 30, s, label, 360));
}
const cub = cuboid(6, 4, 3, ["6 cm", "4 cm", "3 cm"], "A cuboid 6 cm long, 4 cm wide and 3 cm high, with the diagonal from bottom corner A to opposite top corner G drawn, and the base diagonal AC dashed.", { diag: true, verts: true });
N.pythagoras = {
  a: [
    { h: "Pythagoras' theorem" },
    { p: "In a right-angled triangle, the longest side is the **hypotenuse**. It is always opposite the right angle." },
    { key: "a² + b² = c²   (c is the hypotenuse)" },
    { h: "Finding the longest side: add" },
    { steps: ["Square the two shorter sides.", "**Add** them.", "Square root."] },
    { ex: { q: "Find x.", svg: P1, w: ["~x² = 9² + 12² = 81 + 144 = 225~", "~x = √225~ = **15 cm**"] } },
    { ex: { q: "A rectangle is 8.5 cm by 5.6 cm. Find the length of its diagonal.", w: ["~d² = 8.5² + 5.6² = 72.25 + 31.36 = 103.61~", "~d = √103.61 = 10.178…~", "**10.2 cm** (1 d.p.)"] } },
    { ex: { q: "The shorter sides are 4 cm and 7 cm. Find the hypotenuse exactly.", w: ["~c² = 16 + 49 = 65~", "**c = √65 cm**"] } },
    { tip: "Check: the hypotenuse must be longer than both other sides." }
  ],
  b: [
    { h: "Finding a shorter side: subtract" },
    { steps: ["Square the hypotenuse and the side you know.", "**Subtract**: hypotenuse² − other side².", "Square root."] },
    { ex: { q: "Find x.", svg: P2, w: ["~x² = 17² − 8² = 289 − 64 = 225~", "~x = √225~ = **15 cm**"] } },
    { ex: { q: "A right-angled triangle has hypotenuse 52 cm and one side 30 cm. Find the other side.", w: ["~h² = 52² − 30² = 2704 − 900 = 1804~", "~h = 42.47…~ = **42.5 cm**"] } },
    { h: "Isosceles triangles" },
    { p: "The height of an isosceles triangle cuts the base in half and makes two right-angled triangles." },
    { ex: { q: "Find the height and area of this triangle.", svg: isoP, w: ["Half the base: 6 cm", "~h² = 10² − 6² = 64~, h = 8 cm", "Area = {1/2} × 12 × 8 = **48 cm²**"] } },
    { tip: "If you are finding a shorter side and your answer is longer than the hypotenuse, you added instead of subtracting." }
  ],
  c: [
    { h: "Spotting the right angle" },
    { p: "In real-life problems, look for right angles: walls and floors, north and east, the sides of a rectangle, a height and a base. Sketch the triangle and label it." },
    { ex: { q: "A 6 m ladder leans against a wall. Its foot is 1.5 m from the wall. How high up the wall does it reach?", w: ["The ladder is the hypotenuse", "~h² = 6² − 1.5² = 36 − 2.25 = 33.75~", "~h = 5.809…~ = **5.81 m**"] } },
    { ex: { q: "A ship sails 12 km north, then 9 km east. How far is it from its start?", w: ["~d² = 12² + 9² = 225~", "**d = 15 km**"] } },
    { ex: { q: "A field is 80 m by 60 m. How much shorter is it to walk diagonally across than along two edges?", w: ["Along the edges: 80 + 60 = 140 m", "Across: ~√(80² + 60²) = √10000 = 100 m~", "**40 m shorter**"] } },
    { h: "Coordinates" },
    { ex: { q: "Find the distance between (−2, 3) and (6, −3).", w: ["Across: 6 − (−2) = 8. Down: 3 − (−3) = 6", "~d = √(8² + 6²) = √100~ = **10 units**"] } },
    { h: "Is it right-angled?" },
    { ex: { q: "Is a triangle with sides 20 cm, 21 cm and 29 cm right-angled?", w: ["~20² + 21² = 400 + 441 = 841~", "~29² = 841~", "They are equal, so **yes**"] } },
    { tip: "Draw a sketch every time and mark the hypotenuse before you choose to add or subtract." }
  ],
  d: [
    { h: "Pythagoras in 3D" },
    { p: "Find a right-angled triangle inside the solid. Often you need Pythagoras **twice**: once on the base, then once going up." },
    { svg: cub },
    { ex: { q: "Find the length of the diagonal AG of a cuboid 6 cm by 4 cm by 3 cm.", w: ["Base diagonal: ~AC² = 6² + 4² = 52~", "Then ~AG² = AC² + 3² = 52 + 9 = 61~", "~AG = √61 = 7.810…~ = **7.81 cm**"] } },
    { key: "Diagonal of a cuboid: d² = a² + b² + c²" },
    { ex: { q: "A square-based pyramid has base sides 8 cm. Each sloping edge is 9 cm. Find its vertical height.", w: ["Half the base diagonal: ~{1/2}√(8² + 8²) = {1/2}√128 = √32~", "~h² = 9² − (√32)² = 81 − 32 = 49~", "**h = 7 cm**"] } },
    { ex: { q: "What is the longest stick that fits in a cylinder of radius 3 cm and height 8 cm?", w: ["It goes from one edge of the base, across the diameter (6 cm), to the opposite edge of the top", "~√(6² + 8²) = √100~ = **10 cm**"] } },
    { tip: "Keep exact values (like √52) or the full calculator value for the first step, so you don't round twice." }
  ]
};

/* ======================= RIGHT-ANGLED TRIGONOMETRY ======================= */
const labT = shape([[0, 0], [8, 0], [8, 5]], { sides: ["adjacent", "opposite", "hypotenuse"], right: [1], angles: { 0: "θ" }, scale: 26, maxw: 320 }, "Right-angled triangle. Angle θ at the bottom left. The side next to θ is the adjacent, the side across from θ is the opposite, and the longest side is the hypotenuse.");
const T1 = rt(35, 12, ["", "x", "12 cm", "35°"], "Right-angled triangle with hypotenuse 12 cm, an angle of 35°, and x opposite the angle.", 15);
const T2 = rt(52, 7 / Math.cos(rad(52)), ["7 cm", "x", "", "52°"], "Right-angled triangle with an angle of 52°, the adjacent side 7 cm and x opposite.", 14);
const T3 = rt(40, 8 / Math.sin(rad(40)), ["", "8 cm", "x", "40°"], "Right-angled triangle with an angle of 40°, the opposite side 8 cm and hypotenuse x.", 14);
const T4 = rt(deg(5, Math.sqrt(96)), 11, ["", "5 cm", "11 cm", "x"], "Right-angled triangle with hypotenuse 11 cm; the side opposite angle x is 5 cm.", 16);
const T5 = rt(deg(6, 8), 10, ["8 cm", "6 cm", "", "x"], "Right-angled triangle; the side adjacent to angle x is 8 cm and the side opposite is 6 cm.", 18);
const elev = (() => {
  let s = ln(20, 170, 330, 170) + ln(300, 170, 300, 30, { w: 3 }) + ln(40, 170, 300, 30, { c: PEN, w: 2 }) + rightAngle(300, 170, [-1, 0], [0, -1], 11);
  s += window.D.arc(40, 170, 40, 0, 28, { w: 1.5 }) + t(92, 158, "28°", { size: 14 }) + t(170, 186, "40 m", { size: 14 }) + t(310, 100, "h", { size: 15, a: "start" });
  return big(svg(350, 200, s, "From a point 40 m from the foot of a tower, the angle of elevation of the top is 28°. h is the height of the tower.", 350));
})();
const depr = (() => {
  let s = ln(40, 30, 40, 170, { w: 3 }) + ln(20, 170, 330, 170) + ln(40, 30, 300, 30, { dash: "6 4", w: 1.4 }) + ln(40, 30, 300, 170, { c: PEN, w: 2 }) + dot(300, 170);
  s += window.D.arc(40, 30, 60, -28.3, 0, { w: 1.5 }) + t(112, 46, "18°", { size: 14 }) + t(30, 100, "68 m", { size: 14, a: "end" }) + t(170, 186, "d", { size: 15 }) + t(310, 160, "boat", { size: 13, a: "start" });
  return big(svg(360, 200, s, "From the top of a 68 m cliff, the angle of depression of a boat is 18°. d is the distance from the foot of the cliff to the boat.", 360));
})();
const cubT = cuboid(6, 4, 3, ["6 cm", "4 cm", "3 cm"], "The same 6 by 4 by 3 cuboid, with diagonal AG and its shadow AC on the base. The angle between AG and the base is at A.", { diag: true, verts: true });
N.trigonometry = {
  a: [
    { h: "Labelling the sides" },
    { svg: labT },
    { list: ["**Hypotenuse**: the longest side, opposite the right angle.", "**Opposite**: across from the angle θ.", "**Adjacent**: next to θ (but not the hypotenuse)."] },
    { key: ["SOH: sin θ = {opposite/hypotenuse}    CAH: cos θ = {adjacent/hypotenuse}    TOA: tan θ = {opposite/adjacent}"] },
    { steps: ["Label the sides from the angle.", "Tick the two sides you know or want, and choose SOH, CAH or TOA.", "Write the equation, then rearrange to find x."] },
    { ex: { q: "Find x.", svg: T1, w: ["Hypotenuse and opposite: SOH", "~sin 35° = {x/12}~", "~x = 12 × sin 35° = 6.882…~", "**6.88 cm**"] } },
    { ex: { q: "Find x.", svg: T2, w: ["Adjacent and opposite: TOA", "~tan 52° = {x/7}~", "~x = 7 × tan 52° = 8.959…~", "**8.96 cm**"] } },
    { h: "When x is on the bottom" },
    { ex: { q: "Find x.", svg: T3, w: ["Opposite and hypotenuse: SOH", "~sin 40° = {8/x}~", "~x = {8/sin 40°} = 12.44…~", "**12.4 cm**"] } },
    { tip: "Make sure your calculator is in **degrees** (a small D on the screen). If x is the hypotenuse, your answer must be the longest side." }
  ],
  b: [
    { h: "Finding a missing angle" },
    { p: "Use the inverse functions: ~sin⁻¹~, ~cos⁻¹~ and ~tan⁻¹~ (SHIFT then sin, cos or tan)." },
    { ex: { q: "Find x.", svg: T4, w: ["Opposite and hypotenuse: SOH", "~sin x = {5/11}~", "~x = sin⁻¹({5/11}) = 27.03…~", "**27.0°**"] } },
    { ex: { q: "Find x.", svg: T5, w: ["Opposite and adjacent: TOA", "~tan x = {6/8}~", "~x = tan⁻¹(0.75) = 36.86…~", "**36.9°**"] } },
    { ex: { q: "A right-angled triangle has hypotenuse 14 cm. The side next to angle x is 9 cm. Find x.", w: ["Adjacent and hypotenuse: CAH", "~cos x = {9/14}~", "~x = cos⁻¹({9/14}) = 50.0°~"] } },
    { h: "Isosceles triangles" },
    { ex: { q: "An isosceles triangle has sides 10 cm, 10 cm and 12 cm. Find the base angles.", w: ["Split it down the middle: adjacent 6 cm, hypotenuse 10 cm", "~cos x = {6/10}~", "~x = 53.13…°~ = **53.1°**"] } },
    { tip: "Write the fraction the right way up: tan = opposite **over** adjacent. An angle in a right-angled triangle must be less than 90°." }
  ],
  c: [
    { h: "Angles of elevation and depression" },
    { list: ["**Elevation**: looking **up** from the horizontal.", "**Depression**: looking **down** from the horizontal."] },
    { ex: { q: "From a point 40 m from the foot of a tower, the angle of elevation of the top is 28°. Find the height of the tower.", svg: elev, w: ["~tan 28° = {h/40}~", "~h = 40 × tan 28° = 21.26…~", "**21.3 m**"] } },
    { ex: { q: "From the top of a 68 m cliff, the angle of depression of a boat is 18°. How far is the boat from the foot of the cliff?", svg: depr, w: ["The angle of depression equals the angle of elevation from the boat (alternate angles): 18°", "~tan 18° = {68/d}~", "~d = {68/tan 18°} = 209.2…~", "**209 m**"] } },
    { h: "Other real-life problems" },
    { ex: { q: "A 6 m ladder makes an angle of 72° with the ground. How high up the wall does it reach?", w: ["~sin 72° = {h/6}~", "~h = 6 × sin 72° = 5.706…~ = **5.71 m**"] } },
    { ex: { q: "A ship sails 12 km north, then 9 km east. On what bearing is it from its start?", w: ["~tan θ = {9/12}~, θ = 36.86…°", "Bearings are measured clockwise from north: **037°**"] } },
    { h: "Two triangles" },
    { ex: { q: "AB = 7 cm is vertical, with a right angle at B. D and C are on the horizontal line through B, with angle ADB = 50° and angle ACB = 30°. Find DC.", w: ["~BD = {7/tan 50°} = 5.873…~", "~BC = {7/tan 30°} = 12.12…~", "~DC = 12.12… − 5.873…~ = **6.25 cm**"] } },
    { tip: "Draw a sketch and mark the right angle. Keep the full calculator value between steps." }
  ],
  d: [
    { h: "Trigonometry in 3D" },
    { p: "To find the angle between a line and a plane (like the base), drop a line straight down to make a right-angled triangle. The angle is between the line and its **shadow** on the plane." },
    { svg: cubT },
    { ex: { q: "Find the angle between the diagonal AG and the base of a cuboid 6 cm by 4 cm by 3 cm.", w: ["The shadow of AG on the base is AC. ~AC = √(6² + 4²) = √52~", "Triangle ACG has a right angle at C, with CG = 3 cm", "~tan θ = {3/√52}~, ~θ = 22.58…~", "**22.6°**"] } },
    { ex: { q: "A square-based pyramid has base sides 8 cm and vertical height 7 cm. Find the angle between a sloping edge and the base.", w: ["The shadow of the edge goes from a corner to the centre: half the diagonal, ~√32 = 5.656…~", "~tan θ = {7/√32}~, ~θ = 51.05…~", "**51.1°**"] } },
    { ex: { q: "A cone has radius 5 cm and vertical height 12 cm. Find the angle between its slant edge and its base.", w: ["~tan θ = {12/5}~", "~θ = 67.38…~ = **67.4°**"] } },
    { tip: "Draw the right-angled triangle on its own, flat, before you use SOH CAH TOA." }
  ]
};

/* ======================= SINE RULE ======================= */
const tri = (pts, sides, angles, label, scale = 18) => shape(pts, { sides, angles, scale, maxw: 320 }, label);
const labS = tri(triSSS(8, 7, 6), ["c", "a", "b"], { 0: "A", 1: "B", 2: "C" }, "A triangle with angles A, B and C. Side a is opposite A, side b is opposite B, side c is opposite C.", 26);
const S1 = tri(triSSS(8, 8 * Math.sin(rad(65)) / Math.sin(rad(40)), 8 * Math.sin(rad(75)) / Math.sin(rad(40))), ["", "8 cm", "x"], { 0: "40°", 1: "65°" }, "Triangle with angles 40° and 65°. The side opposite 40° is 8 cm; x is opposite 65°.");
const S2 = tri(triSSS(12, 9, 12 * Math.sin(rad(180 - 70 - 44.81)) / Math.sin(rad(70))), ["", "12 cm", "9 cm"], { 0: "70°", 1: "x" }, "Triangle: 12 cm is opposite the 70° angle and 9 cm is opposite angle x.", 15);
N["sine-rule"] = {
  a: [
    { h: "Labelling any triangle" },
    { p: "The sine rule works in **any** triangle, not just right-angled ones. Label each side with the small letter of the angle **opposite** it." },
    { svg: labS },
    { key: "{a/sin A} = {b/sin B} = {c/sin C}" },
    { p: "Use it when you know **a side and its opposite angle**, plus one more side or angle." },
    { ex: { q: "Find x.", svg: S1, w: ["8 cm is opposite 40°, and x is opposite 65°", "~{x/sin 65°} = {8/sin 40°}~", "~x = {8 × sin 65°/sin 40°} = 11.27…~", "**11.3 cm**"] } },
    { ex: { q: "A triangle has angles 50°, 60° and 70°. The side opposite 60° is 10 cm. Find the side opposite 50°.", w: ["~{x/sin 50°} = {10/sin 60°}~", "~x = {10 × sin 50°/sin 60°} = 8.845…~", "**8.85 cm**"] } },
    { h: "In context" },
    { ex: { q: "A and B are 100 m apart on level ground. From A, the angle of elevation of a balloon P is 35°. From B, further on, it is 50°. Find BP.", w: ["Angle ABP = 180° − 50° = 130°, so angle APB = 180° − 35° − 130° = 15°", "~{BP/sin 35°} = {100/sin 15°}~", "~BP = 221.6…~ = **222 m**"] } },
    { tip: "If you are only given two angles, find the third first (angles add to 180°). Always pair each side with its **opposite** angle." }
  ],
  b: [
    { h: "Finding a missing angle" },
    { p: "Flip the rule upside down, so the angle you want is on top." },
    { key: "{sin A/a} = {sin B/b}" },
    { ex: { q: "Find x.", svg: S2, w: ["~{sin x/9} = {sin 70°/12}~", "~sin x = {9 × sin 70°/12} = 0.7047…~", "~x = sin⁻¹(0.7047…) = 44.81…~", "**44.8°**"] } },
    { ex: { q: "In triangle PQR, PQ = 10.7 cm, PR = 8 cm and angle Q = 39°. Find angle R.", w: ["PQ is opposite R, and PR is opposite Q", "~{sin R/10.7} = {sin 39°/8}~", "~sin R = 0.8417…~", "~R = 57.33…~ = **57.3°** (or 122.7° if R is obtuse)"] } },
    { h: "Two possible answers" },
    { p: "~sin x = sin(180° − x)~, so a sine equation can have two answers: an acute one and an obtuse one. Both are possible if the angles still add up to less than 180°." },
    { ex: { q: "In triangle ABC, AB = 10 cm, BC = 7 cm and angle A = 40°. Find the two possible sizes of angle C.", w: ["~{sin C/10} = {sin 40°/7}~, so ~sin C = 0.9182…~", "~C = 66.67…°~ or ~180° − 66.67…° = 113.33…°~", "**66.7° or 113.3°**"] } },
    { tip: "The largest angle is opposite the longest side. Use this to check your answer." }
  ]
};

/* ======================= COSINE RULE ======================= */
const C1 = tri(triSAS(7, 50, 9), ["7 cm", "9 cm", "x"], { 1: "50°" }, "Triangle with sides 7 cm and 9 cm and an angle of 50° between them; x is the third side.", 20);
const C2 = tri(triSAS(5, 110, 8), ["5 cm", "8 cm", "x"], { 1: "110°" }, "Triangle with sides 5 cm and 8 cm and an angle of 110° between them; x is the third side.", 16);
const C3 = tri(triSSS(7, 5, 8), ["8 cm", "7 cm", "5 cm"], { 0: "x" }, "Triangle with sides 5 cm, 7 cm and 8 cm. x is the angle opposite the 7 cm side.", 22);
const M1 = tri(triSAS(8, 50, 11), ["8 cm", "11 cm", "x"], { 1: "50°" }, "Triangle with sides 8 cm and 11 cm and an angle of 50° between them.", 18);
N["cosine-rule"] = {
  a: [
    { h: "The cosine rule for a side" },
    { p: "Use it when you know **two sides and the angle between them**, and you want the third side." },
    { key: "a² = b² + c² − 2bc cos A" },
    { ex: { q: "Find x.", svg: C1, w: ["~x² = 7² + 9² − 2 × 7 × 9 × cos 50°~", "~= 130 − 80.99… = 49.00…~", "~x = 7.000…~ = **7.00 cm**"] } },
    { ex: { q: "Find x.", svg: C2, w: ["~x² = 5² + 8² − 2 × 5 × 8 × cos 110°~", "cos 110° is negative, so this **adds**: ~89 + 27.36… = 116.36…~", "~x = 10.78…~ = **10.8 cm**"] } },
    { h: "In context" },
    { ex: { q: "A ship sails 12 km on a bearing of 060°, then 9 km on a bearing of 120°. How far is it from its start?", w: ["The angle at the turn is 180° − (120° − 60°) = 120°", "~d² = 12² + 9² − 2 × 12 × 9 × cos 120° = 225 + 108 = 333~", "~d = 18.24…~ = **18.2 km**"] } },
    { tip: "Type it into the calculator in one go, or work out ~2bc cos A~ first and then subtract. Don't do (b² + c² − 2bc) × cos A." }
  ],
  b: [
    { h: "The cosine rule for an angle" },
    { p: "Use it when you know **all three sides**." },
    { key: "cos A = {b² + c² − a²/2bc}" },
    { ex: { q: "Find x.", svg: C3, w: ["x is opposite the 7 cm side", "~cos x = {5² + 8² − 7²/2 × 5 × 8} = {40/80} = 0.5~", "**x = 60°**"] } },
    { ex: { q: "A triangular field has sides 40 m, 55 m and 70 m. Find its largest angle.", w: ["The largest angle is opposite the longest side, 70 m", "~cos θ = {40² + 55² − 70²/2 × 40 × 55} = {−275/4400} = −0.0625~", "~θ = 93.58…~ = **93.6°**"] } },
    { ex: { q: "Show that a triangle with sides 3 cm, 5 cm and 7 cm has an angle of 120°.", w: ["~cos θ = {9 + 25 − 49/2 × 3 × 5} = {−15/30} = −0.5~", "**θ = 120°**"] } },
    { tip: "The side on its own (a² with a minus sign in front) is the one **opposite** the angle you want. A negative cosine means the angle is obtuse." }
  ],
  c: [
    { h: "Which method?" },
    { table: { head: ["What you have", "Use"], rows: [["A right angle", "Pythagoras (sides only) or SOH CAH TOA (sides and angles)"], ["No right angle, and a side with its opposite angle", "Sine rule"], ["No right angle, two sides and the angle between them", "Cosine rule for the third side"], ["No right angle, all three sides", "Cosine rule for an angle"]] } },
    { p: "Look for a right angle first: if there is one, SOH CAH TOA is quicker than the sine rule. In harder questions you need two methods, one after the other." },
    { ex: { q: "In triangle ABC, angle B = 90°, angle A = 35° and AC = 12 cm. Find BC.", w: ["There is a right angle, so use SOH CAH TOA (not the sine rule)", "BC is opposite 35°, AC is the hypotenuse: ~BC = 12 × sin 35°~ = **6.88 cm**"] } },
    { ex: { q: "Find x, then the perpendicular height from the top vertex to the 11 cm side.", svg: M1, w: ["Two sides and the angle between them: cosine rule", "~x² = 8² + 11² − 2 × 8 × 11 × cos 50° = 71.86…~, **x = 8.48 cm**", "The height makes a right-angled triangle with hypotenuse 8 cm: ~h = 8 × sin 50°~ = **6.13 cm**"] } },
    { ex: { q: "ABCD is a quadrilateral. Angle ABC = 90°, AB = 6 cm and BC = 8 cm. Angle CAD = 40° and angle ADC = 75°. Find CD.", w: ["Triangle ABC is right-angled: ~AC = √(6² + 8²) = 10 cm~", "Triangle ACD: CD is opposite 40°, AC is opposite 75°. Sine rule:", "~{CD/sin 40°} = {10/sin 75°}~", "~CD = 6.654…~ = **6.65 cm**"] } },
    { tip: "Split a complicated shape into triangles. Decide for each one: right angle (SOH CAH TOA) or not (sine or cosine rule). Keep full calculator values between steps." }
  ]
};
})();
