// IAL Pure 2, Chapter 1: Algebraic methods. Mr Arshad's own notes and examples, in the order of the Pure 2 book.
(() => {
const { chapter, sketch } = window.IALD;
// "Nearly!" when an answer still has x² in it, so the fraction has not been cancelled.
const cancelled = (n, raw) => /\^|²/.test(raw) ? "Nearly! That's equal, but cancel the common factor so no x² is left." : null;
const quotient = (n, raw) => /\//.test(raw) ? "Nearly! Do the division and type the quotient, with no fraction line." : null;

// y = 2x³ + x² − 13x + 6 = (x + 3)(2x − 1)(x − 2): crosses the x-axis at −3, ½ and 2.
const cubic = sketch({ x: [-4, 3.2], y: [-9, 25], W: 320, H: 250,
  curves: [{ f: x => 2 * x ** 3 + x * x - 13 * x + 6, a: -3.6, b: 2.75, lab: [1.6, 20, "y = f(x)", { a: "end" }] }],
  xt: [[-3, "−3"], [2, "2"]], yt: [[6, "6"]], pts: [[-3, 0, "", 0, 0], [0.5, 0, "½", 2, 16], [2, 0, "", 0, 0]] },
  "The graph of y = 2x³ + x² − 13x + 6. It crosses the x-axis at x = −3, x = ½ and x = 2, so (x + 3), (2x − 1) and (x − 2) are its factors.");

chapter("p2", { n: 1, title: "Algebraic methods", secs: [
{ id: "1.1", title: "Algebraic fractions", keys: "simplify algebraic fractions cancel factorise divide fractions", tries: [
  { q: "Simplify ~{x² − 16/x² − x − 12}~", kind: "fx", ans: "(x+4)/(x+3)", show: "{x + 4/x + 3}", test: cancelled, hint: "~x² − 16 = (x + 4)(x − 4)~. Now factorise the bottom.", w: ["~{(x + 4)(x − 4)/(x − 4)(x + 3)}~", "= **{x + 4/x + 3}**"] },
  { q: "Simplify ~{3x² + 5x − 2/9x² − 1}~", kind: "fx", ans: "(x+2)/(3x+1)", show: "{x + 2/3x + 1}", test: cancelled, hint: "The bottom is a difference of two squares. One of its factors is also a factor of the top.", w: ["~{(3x − 1)(x + 2)/(3x − 1)(3x + 1)}~", "= **{x + 2/3x + 1}**"] },
  { q: "Simplify ~{x + 5/2x} ÷ {x² + 3x − 10/6x²}~", kind: "fx", ans: "3x/(x-2)", show: "{3x/x − 2}", test: cancelled, hint: "Flip the second fraction and multiply. ~x² + 3x − 10 = (x + 5)(x − 2)~.", w: ["~{x + 5/2x} × {6x²/(x + 5)(x − 2)}~", "Cancel ~(x + 5)~ and ~2x~", "= **{3x/x − 2}**"] }
], notes: [
  { p: "An algebraic fraction is simplified when the top and bottom have no common factor." },
  { key: "To simplify an algebraic fraction, **factorise** the numerator and denominator fully, then **cancel** common factors." },
  { ex: { q: "Simplify ~{x² − 9/x² + 5x + 6}~", w: ["~{(x + 3)(x − 3)/(x + 3)(x + 2)}~", "Cancel ~(x + 3)~", "= **{x − 3/x + 2}**"] } },
  { ex: { q: "Simplify ~{2x² + 7x − 4/4x² − 1}~", w: ["~{(2x − 1)(x + 4)/(2x − 1)(2x + 1)}~", "= **{x + 4/2x + 1}**"] } },
  { h: "Multiplying and dividing" },
  { p: "To multiply, factorise everything and cancel before you multiply. To divide, flip the second fraction and multiply." },
  { ex: { q: "Simplify ~{x² − 4/3x} ÷ {x + 2/6x²}~", w: ["~{(x + 2)(x − 2)/3x} × {6x²/x + 2}~", "Cancel ~(x + 2)~, and ~{6x²/3x} = 2x~", "= **2x(x − 2)**"] } },
  { tip: "You can only cancel **factors**, never single terms. In ~{x + 3/x + 2}~ nothing cancels: the ~x~'s are terms, not factors." }
] },

{ id: "1.2", title: "Dividing polynomials", keys: "polynomial long division quotient divide cubic by linear", tries: [
  { q: "Divide ~x³ + 2x² − 5x − 6~ by ~(x − 2)~. Type the quotient.", kind: "fx", ans: "x^2 + 4x + 3", show: "x² + 4x + 3", test: quotient, hint: "~x³ ÷ x = x²~. Then ~x²(x − 2) = x³ − 2x²~, and subtract.", w: ["~x²(x − 2) = x³ − 2x²~, leaves ~4x² − 5x~", "~4x(x − 2) = 4x² − 8x~, leaves ~3x − 6~", "~3(x − 2) = 3x − 6~, leaves 0", "Quotient **x² + 4x + 3**"] },
  { q: "Divide ~3x³ − 10x² + 4~ by ~(x − 3)~. Type the quotient (there is a remainder too).", kind: "fx", ans: "3x^2 - x - 3", show: "3x² − x − 3", test: quotient, hint: "Write the missing term as ~0x~ to keep the columns in line.", w: ["~3x²(x − 3) = 3x³ − 9x²~, leaves ~−x² + 0x~", "~−x(x − 3) = −x² + 3x~, leaves ~−3x + 4~", "~−3(x − 3) = −3x + 9~, leaves ~−5~", "Quotient **3x² − x − 3**, remainder ~−5~"] },
  { q: "Divide ~4x³ + 4x² − 7x + 2~ by ~(2x − 1)~. Type the quotient.", kind: "fx", ans: "2x^2 + 3x - 2", show: "2x² + 3x − 2", test: quotient, hint: "~4x³ ÷ 2x = 2x²~. Multiply ~(2x − 1)~ by ~2x²~ and subtract.", w: ["~2x²(2x − 1) = 4x³ − 2x²~, leaves ~6x² − 7x~", "~3x(2x − 1) = 6x² − 3x~, leaves ~−4x + 2~", "~−2(2x − 1) = −4x + 2~, leaves 0", "Quotient **2x² + 3x − 2**"] }
], notes: [
  { p: "A **polynomial** is a sum of terms ~axⁿ~ where ~n~ is a whole number, like ~x³ + 4x² − 7x − 10~." },
  { p: "You can divide a polynomial by ~(x ± p)~ using **long division**, just like dividing numbers. The answer is called the **quotient**." },
  { steps: ["Divide the first term by ~x~.", "Multiply the whole of ~(x ± p)~ by this, and subtract.", "Bring down the next term and repeat.", "Stop when nothing is left (or only a number, the remainder)."] },
  { ex: { q: "Divide ~x³ + 4x² − 7x − 10~ by ~(x + 5)~.", w: ["~x³ ÷ x = x²~:  ~x²(x + 5) = x³ + 5x²~, subtract: ~−x² − 7x~", "~−x² ÷ x = −x~:  ~−x(x + 5) = −x² − 5x~, subtract: ~−2x − 10~", "~−2x ÷ x = −2~:  ~−2(x + 5) = −2x − 10~, subtract: ~0~", "So ~x³ + 4x² − 7x − 10~ ~= (x + 5)(x² − x − 2)~", "Quotient **x² − x − 2**"] } },
  { ex: { q: "Divide ~2x³ − 13x + 15~ by ~(x + 3)~.", w: ["There is no ~x²~ term: write ~2x³ + 0x² − 13x + 15~", "~2x²(x + 3) = 2x³ + 6x²~, subtract: ~−6x² − 13x~", "~−6x(x + 3) = −6x² − 18x~, subtract: ~5x + 15~", "~5(x + 3) = 5x + 15~, subtract: ~0~", "Quotient **2x² − 6x + 5**"] } },
  { ex: { q: "Divide ~6x³ + 7x² − 9x + 2~ by ~(2x − 1)~.", w: ["~6x³ ÷ 2x = 3x²~: ~3x²(2x − 1) = 6x³ − 3x²~, subtract: ~10x² − 9x~", "~10x² ÷ 2x = 5x~: ~5x(2x − 1) = 10x² − 5x~, subtract: ~−4x + 2~", "~−4x ÷ 2x = −2~: ~−2(2x − 1) = −4x + 2~, subtract: ~0~", "So ~6x³ + 7x² − 9x + 2~ ~= (2x − 1)(3x² + 5x − 2)~"] } },
  { tip: "If a power of ~x~ is missing, put it in with a 0, like ~0x²~. Otherwise the columns get mixed up." }
] },

{ id: "1.3", title: "The factor theorem", keys: "factor theorem f(p) = 0 factorise cubic", tries: [
  { q: "~f(x) = x³ − 3x² − 10x + 24~. ~f(2) = 0~. Factorise ~f(x)~ fully.", kind: "fx", ans: "(x-2)(x-4)(x+3)", show: "(x − 2)(x − 4)(x + 3)", test: window.YT.T.brackets(3), hint: "~f(2) = 0~, so ~(x − 2)~ is a factor. Divide by it to get a quadratic, then factorise that.", w: ["~f(x) = (x − 2)(x² − x − 12)~", "= **(x − 2)(x − 4)(x + 3)**"] },
  { q: "Fully factorise ~2x³ − 3x² − 11x + 6~.", kind: "fx", ans: "(x-3)(2x-1)(x+2)", show: "(x − 3)(2x − 1)(x + 2)", test: window.YT.T.brackets(3), hint: "Try ~f(3)~: ~54 − 27 − 33 + 6~.", w: ["~f(3) = 54 − 27 − 33 + 6 = 0~, so ~(x − 3)~ is a factor", "~f(x) = (x − 3)(2x² + 3x − 2)~", "= **(x − 3)(2x − 1)(x + 2)**"] },
  { q: "~(x − 3)~ is a factor of ~x³ − 4x² + px + 6~. Find ~p~.", kind: "num", neg: true, ans: 1, hint: "Put ~x = 3~ in and set it equal to 0.", w: ["~27 − 36 + 3p + 6 = 0~", "~3p − 3 = 0~", "**p = 1**"] }
], notes: [
  { key: ["**The factor theorem:** if ~f(p) = 0~, then ~(x − p)~ is a factor of ~f(x)~.", "If ~(x − p)~ is a factor of ~f(x)~, then ~f(p) = 0~."] },
  { p: "More generally, if ~f({b/a}) = 0~ then ~(ax − b)~ is a factor of ~f(x)~." },
  { svg: cubic, cap: "Each place the graph crosses the ~x~-axis gives a factor." },
  { ex: { q: "Show that ~(x − 2)~ is a factor of ~x³ + x² − 4x − 4~.", w: ["~f(2) = 8 + 4 − 8 − 4 = 0~", "So, by the factor theorem, ~(x − 2)~ **is a factor**."] } },
  { h: "Factorising a cubic" },
  { steps: ["Try small values (~±1, ±2, ±3~ …) until ~f(p) = 0~.", "Divide ~f(x)~ by ~(x − p)~ to get a quadratic.", "Factorise the quadratic."] },
  { ex: { q: "Fully factorise ~2x³ + x² − 13x + 6~.", w: ["~f(1) = 2 + 1 − 13 + 6 = −4~", "~f(2) = 16 + 4 − 26 + 6 = 0~, so ~(x − 2)~ is a factor", "~2x³ + x² − 13x + 6~ ~= (x − 2)(2x² + 5x − 3)~", "= **(x − 2)(2x − 1)(x + 3)**"] } },
  { h: "Finding unknowns" },
  { ex: { q: "~(x − 1)~ and ~(x + 2)~ are factors of ~x³ + ax² + bx − 6~. Find ~a~ and ~b~.", w: ["~f(1) = 0~: ~1 + a + b − 6 = 0~, so ~a + b = 5~", "~f(−2) = 0~: ~−8 + 4a − 2b − 6 = 0~, so ~2a − b = 7~", "Add: ~3a = 12~", "**a = 4**, **b = 1**"] } },
  { tip: "Only try values of ~p~ that divide the constant term. For ~… + 6~ try ~±1, ±2, ±3, ±6~." }
] },

{ id: "1.4", title: "The remainder theorem", keys: "remainder theorem remainder when divided f(b/a)", tries: [
  { q: "Find the remainder when ~3x³ + x² − 8~ is divided by ~(x + 2)~.", kind: "num", neg: true, ans: -28, hint: "Work out ~f(−2)~.", w: ["~f(−2) = 3(−8) + 4 − 8~", "= **−28**"] },
  { q: "Find the remainder when ~8x³ − 4x² + x − 1~ is divided by ~(2x − 1)~.", kind: "num", neg: true, ans: -0.5, hint: "~2x − 1 = 0~ when ~x = {1/2}~. Work out ~f({1/2})~.", w: ["~f({1/2}) = 8({1/8}) − 4({1/4}) + {1/2} − 1~", "~= 1 − 1 + {1/2} − 1~", "= **−{1/2}**"] },
  { q: "When ~x³ + ax² − 4x + 1~ is divided by ~(x + 3)~ the remainder is 4. Find ~a~.", kind: "num", neg: true, ans: 2, hint: "~f(−3) = 4~", w: ["~−27 + 9a + 12 + 1 = 4~", "~9a − 14 = 4~", "**a = 2**"] }
], notes: [
  { p: "When you divide a polynomial and it does not go exactly, something is left over: the **remainder**." },
  { key: ["**The remainder theorem:** when ~f(x)~ is divided by ~(x − p)~, the remainder is ~f(p)~.", "When ~f(x)~ is divided by ~(ax − b)~, the remainder is ~f({b/a})~."] },
  { p: "This saves doing the long division. The factor theorem is the special case where the remainder is 0." },
  { ex: { q: "Find the remainder when ~x³ − 5x² + 2x + 7~ is divided by ~(x − 3)~.", w: ["~f(3) = 27 − 45 + 6 + 7~", "Remainder **−5**"] } },
  { ex: { q: "Find the remainder when ~4x³ − 2x + 5~ is divided by ~(2x + 1)~.", w: ["~2x + 1 = 0~ when ~x = −{1/2}~", "~f(−{1/2}) = 4(−{1/8}) + 1 + 5 = −{1/2} + 6~", "Remainder **{11/2}**"] } },
  { ex: { q: "When ~2x³ + kx² − x + 4~ is divided by ~(x − 2)~ the remainder is 10. Find ~k~.", w: ["~f(2) = 10~", "~16 + 4k − 2 + 4 = 10~", "~4k + 18 = 10~", "**k = −2**"] } },
  { tip: "Dividing by ~(x + 2)~ means you substitute ~x = −2~, not ~x = 2~. Ask: what value of ~x~ makes the bracket 0?" }
] },

{ id: "1.5", title: "Mathematical proof", keys: "proof by deduction identity prove show that", tries: [
  { q: "Prove that ~(n + 5)² − (n + 1)²~ is a multiple of 8 for every integer ~n~.", parts: [{ label: "Expand and simplify ~(n + 5)² − (n + 1)²~", kind: "fx", v: "n", ans: "8n + 24" }, { label: "So it equals ~8 × (…)~. What goes in the bracket?", kind: "fx", v: "n", ans: "n + 3" }],
    hint: "~(n + 5)² = n² + 10n + 25~ and ~(n + 1)² = n² + 2n + 1~.", w: ["~n² + 10n + 25 − n² − 2n − 1~ ~= 8n + 24~", "~= 8(n + 3)~", "~n + 3~ is an integer, so the expression is a multiple of 8."] },
  { q: "Prove that ~(2x − 1)² + (x + 2)² ≡ 5(x² + 1)~. Expand and simplify the left-hand side.", kind: "fx", ans: "5x^2 + 5", show: "5x² + 5", test: window.YT.T.expanded, hint: "~(2x − 1)² = 4x² − 4x + 1~ and ~(x + 2)² = x² + 4x + 4~.", w: ["LHS ~= 4x² − 4x + 1 + x² + 4x + 4~", "~= 5x² + 5 = 5(x² + 1) =~ RHS"] },
  { q: "Prove that ~x² + 8x + 20 > 0~ for all real ~x~. Write ~x² + 8x + 20~ as ~(x + p)² + q~.", parts: [{ label: "~p =~", kind: "num", ans: 4 }, { label: "~q =~", kind: "num", ans: 4 }],
    hint: "Halve the 8 to get ~p~. Then ~q = 20 − p²~.", w: ["~x² + 8x + 20~ ~= (x + 4)² − 16 + 20~ ~= (x + 4)² + 4~", "~(x + 4)² ≥ 0~, so ~(x + 4)² + 4 ≥ 4 > 0~"] }
], notes: [
  { p: "A **proof** is a logical argument that shows a statement is always true." },
  { key: ["**Proof by deduction:** start from known facts or definitions and use logical steps to reach the conclusion.", "In a proof: state what you are assuming, show every step, and make sure each step follows from the one before. Finish with a conclusion."] },
  { p: "Useful facts: an even number is ~2n~, an odd number is ~2n + 1~, consecutive integers are ~n~ and ~n + 1~ (for an integer ~n~)." },
  { ex: { q: "Prove that the sum of two consecutive odd numbers is a multiple of 4.", w: ["Let the odd numbers be ~2n + 1~ and ~2n + 3~, where ~n~ is an integer.", "~(2n + 1) + (2n + 3)~ ~= 4n + 4~ ~= 4(n + 1)~", "~n + 1~ is an integer, so the sum **is a multiple of 4**."] } },
  { h: "Proving an identity" },
  { p: "The symbol ~≡~ means **identically equal**: true for every value of ~x~. To prove an identity, start with one side and work until you get the other side. Don't start with the whole identity and move things across." },
  { ex: { q: "Prove that ~(x + 3)² − (x − 3)² ≡ 12x~.", w: ["LHS ~= (x² + 6x + 9) − (x² − 6x + 9)~", "~= x² + 6x + 9 − x² + 6x − 9~", "~= 12x =~ RHS, as required."] } },
  { ex: { q: "Prove that ~x² − 6x + 10 > 0~ for all real values of ~x~.", w: ["Complete the square: ~x² − 6x + 10 = (x − 3)² + 1~", "~(x − 3)² ≥ 0~ for all ~x~, so ~(x − 3)² + 1 ≥ 1~", "So ~x² − 6x + 10 > 0~ **for all real x**."] } },
  { tip: "Checking a few numbers is **not** a proof. You need algebra that works for every value." }
] },

{ id: "1.6", title: "Methods of proof", keys: "proof by exhaustion counter-example disproof", tries: [
  { q: "Prove by exhaustion that a square number leaves remainder 0 or 1 when divided by 3. Find the remainder of ~n²~ ÷ 3 in each case.", parts: [{ label: "~n = 3k~:  ~n² = 9k²~, remainder", kind: "num", ans: 0 }, { label: "~n = 3k + 1~:  ~n² = 9k² + 6k + 1~, remainder", kind: "num", ans: 1 }, { label: "~n = 3k + 2~:  ~n² = 9k² + 12k + 4~, remainder", kind: "num", ans: 1 }],
    hint: "Anything with a factor 3 leaves 0. Look at what is left over. ~4 = 3 + 1~.", w: ["~9k² = 3(3k²)~: remainder **0**", "~3(3k² + 2k) + 1~: remainder **1**", "~3(3k² + 4k + 1) + 1~: remainder **1**", "Every integer is one of these, so the remainder is always 0 or 1."] },
  { q: "Prove by exhaustion that the last digit of ~n⁴~ is always one of a few digits. Which ones?", kind: "pick", opts: ["0, 1, 5 or 6", "0, 1, 4 or 9", "Any digit 0 to 9", "1 or 6 only"], ans: 0, hint: "~n⁴ = (n²)²~. The last digit of ~n²~ is 0, 1, 4, 5, 6 or 9. Square each of those.", w: ["Last digit of ~n~: 0, 1, 2, …, 9", "Last digit of ~n⁴~: 0, 1, 6, 1, 6, 5, 6, 1, 6, 1", "So the last digit is always **0, 1, 5 or 6**"] },
  { q: "Which value of ~n~ is a counter-example to: “~n² − n + 11~ is prime for every positive integer ~n~”?", kind: "pick", opts: ["~n = 2~", "~n = 3~", "~n = 5~", "~n = 11~"], ans: 3, hint: "Work out ~n² − n + 11~ for each one. Is the answer prime?", w: ["~n = 2~: 13, ~n = 3~: 17, ~n = 5~: 31, all prime", "~n = 11~: ~121 − 11 + 11 = 121 = 11 × 11~, not prime", "So **n = 11** is a counter-example."] },
  { q: "Which is a counter-example to: “if ~x² > 4~ then ~x > 2~”?", kind: "pick", opts: ["~x = 3~", "~x = −3~", "~x = 2~", "~x = 1~"], ans: 1, hint: "You need a value where ~x² > 4~ is true but ~x > 2~ is false.", w: ["~x = −3~: ~x² = 9 > 4~, but ~−3~ is not greater than 2", "So **x = −3** makes the statement false."] }
], notes: [
  { key: "**Proof by exhaustion:** split the statement into a small number of cases that cover everything, and prove each case." },
  { ex: { q: "Prove that ~n² + n~ is even for every integer ~n~.", w: ["Every integer is even or odd.", "~n~ even, ~n = 2k~: ~4k² + 2k = 2(2k² + k)~, even", "~n~ odd, ~n = 2k + 1~: ~(2k + 1)(2k + 2)~ ~= 2(2k + 1)(k + 1)~, even", "Both cases give an even number, so ~n² + n~ **is always even**."] } },
  { ex: { q: "Prove that no square number ends in a 7.", w: ["The last digit of ~n²~ only depends on the last digit of ~n~.", "Last digits 0 to 9 give ~n²~ ending in 0, 1, 4, 9, 6, 5, 6, 9, 4, 1", "None of these is 7, so **no square number ends in 7**."] } },
  { h: "Disproof by counter-example" },
  { key: "To show a statement is **not** true, give one **counter-example**: one case where it fails. One is enough." },
  { ex: { q: "Prove that “~2ⁿ − 1~ is prime for every positive integer ~n~” is false.", w: ["Try ~n = 4~: ~2⁴ − 1 = 15 = 3 × 5~", "15 is not prime, so the statement **is false**."] } },
  { ex: { q: "Show that “~x² > x~ for all real ~x~” is not true.", w: ["Try ~x = {1/2}~: ~x² = {1/4}~", "~{1/4} < {1/2}~, so ~x² > x~ is false for ~x = {1/2}~."] } },
  { tip: "When you give a counter-example, show the working and say clearly that it makes the statement false." }
] }
] });
})();
