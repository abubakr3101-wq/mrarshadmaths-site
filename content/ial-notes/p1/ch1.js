// IAL Pure 1, Chapter 1: Algebraic expressions. Mr Arshad's own notes and examples, in the order of the Pure 1 book.
// Blocks as in the KS3 notes: h, p, key, list, steps, svg + cap, table, ex, tip. ~...~ keeps maths on one line.
(() => {
const { chapter, sketch } = window.IALD;

chapter("p1", { n: 1, title: "Algebraic expressions", secs: [
{ id: "1.1", title: "Index laws", keys: "indices powers simplify", tries: [
  { q: "Simplify ~4x³ × 6x⁵~", kind: "fx", ans: "24x^8", hint: "Multiply the numbers, then add the powers of x.", w: ["~4 × 6 = 24~", "~x³ × x⁵ = x⁸~", "= **24x⁸**"] },
  { q: "Simplify ~{15a⁶b⁴/5a²b}~", kind: "fx", v: "ab", ans: "3a^4b^3", hint: "Divide the numbers, then subtract the powers of a and of b.", w: ["~15 ÷ 5 = 3~", "~a⁶ ÷ a² = a⁴~ and ~b⁴ ÷ b = b³~", "= **3a⁴b³**"] },
  { q: "Simplify ~(3y⁴)³~", kind: "fx", v: "y", ans: "27y^12", hint: "Cube the 3, and multiply the powers: ~(y⁴)³ = y^{4 × 3}~.", w: ["~3³ × (y⁴)³~", "= **27y¹²**"] },
  { q: "Expand and simplify ~2x(4x + 3) − x(5 − 2x)~", kind: "fx", ans: "10x^2 + x", test: YT.T.expanded, hint: "~−x × (−2x) = +2x²~", w: ["~8x² + 6x − 5x + 2x²~", "= **10x² + x**"] },
  { q: "Simplify ~{12x⁶ − 9x⁴/3x²}~", kind: "fx", ans: "4x^4 - 3x^2", hint: "Divide each term on the top by ~3x²~.", w: ["~{12x⁶/3x²} − {9x⁴/3x²}~", "= **4x⁴ − 3x²**"] }
], notes: [
  { p: "In ~aⁿ~, ~a~ is the **base** and ~n~ is the **index** (power or exponent). The index laws only work when the bases are the same." },
  { key: ["~aᵐ × aⁿ = aᵐ⁺ⁿ~", "~aᵐ ÷ aⁿ = aᵐ⁻ⁿ~", "~(aᵐ)ⁿ = a^{mn}~", "~(ab)ⁿ = aⁿbⁿ~"] },
  { h: "Simplifying" },
  { p: "Deal with the numbers and the letters separately: multiply or divide the numbers, then use the index laws on each letter." },
  { ex: { q: "Simplify ~3x⁴ × 5x²~", w: ["~3 × 5 = 15~", "~x⁴ × x² = x⁶~", "= **15x⁶**"] } },
  { ex: { q: "Simplify ~{12a⁷b³/4a²b}~", w: ["~12 ÷ 4 = 3~", "~a⁷ ÷ a² = a⁵~ and ~b³ ÷ b = b²~", "= **3a⁵b²**"] } },
  { ex: { q: "Simplify ~(2y³)⁴~", w: ["Raise every factor inside the bracket to the power 4.", "~2⁴ × (y³)⁴ = 16 × y¹²~", "= **16y¹²**"] } },
  { h: "Expanding a single bracket" },
  { p: "Multiply every term inside the bracket by the term outside, using the index laws." },
  { ex: { q: "Expand and simplify ~3x(2x − 5) − x(4 − x)~", w: ["~6x² − 15x − 4x + x²~", "= **7x² − 19x**"] } },
  { h: "Dividing by a single term" },
  { p: "Divide **each** term of the numerator by the denominator." },
  { ex: { q: "Simplify ~{8x⁵ + 6x³/2x²}~", w: ["~{8x⁵/2x²} + {6x³/2x²}~", "= **4x³ + 3x**"] } },
  { tip: "A minus sign outside a bracket changes the sign of every term inside. ~−x(4 − x) = −4x + x²~." }
] },

{ id: "1.2", title: "Expanding brackets", keys: "expand multiply out double triple brackets", tries: [
  { q: "Expand ~(x − 6)(x + 2)~", kind: "fx", ans: "x^2 - 4x - 12", test: YT.T.expanded, hint: "Multiply each term in the first bracket by each term in the second.", w: ["~x² + 2x − 6x − 12~", "= **x² − 4x − 12**"] },
  { q: "Expand ~(3x + 2y)²~", kind: "fx", v: "xy", ans: "9x^2 + 12xy + 4y^2", test: YT.T.expanded, hint: "Write it as ~(3x + 2y)(3x + 2y)~.", w: ["~9x² + 6xy + 6xy + 4y²~", "= **9x² + 12xy + 4y²**"] },
  { q: "Expand and simplify ~(x − 3)(2x + y − 4)~", kind: "fx", v: "xy", ans: "2x^2 + xy - 10x - 3y + 12", test: YT.T.expanded, hint: "~x(2x + y − 4) − 3(2x + y − 4)~", w: ["~2x² + xy − 4x − 6x − 3y + 12~", "= **2x² + xy − 10x − 3y + 12**"] },
  { q: "Expand ~(x + 2)(x − 1)(x + 4)~", kind: "fx", ans: "x^3 + 5x^2 + 2x - 8", test: YT.T.expanded, hint: "First ~(x + 2)(x − 1) = x² + x − 2~. Then multiply by ~(x + 4)~.", w: ["~(x² + x − 2)(x + 4)~", "~x³ + 4x² + x² + 4x − 2x − 8~", "= **x³ + 5x² + 2x − 8**"] }
], notes: [
  { p: "To multiply two expressions, multiply **each** term in the first by **each** term in the second, then collect like terms." },
  { key: "2 terms × 3 terms gives 2 × 3 = 6 terms before you collect like terms." },
  { ex: { q: "Expand ~(x + 4)(x − 7)~", w: ["~x² − 7x + 4x − 28~", "= **x² − 3x − 28**"] } },
  { ex: { q: "Expand ~(2x − 3y)²~", w: ["~(2x − 3y)(2x − 3y)~", "~4x² − 6xy − 6xy + 9y²~", "= **4x² − 12xy + 9y²**"] } },
  { ex: { q: "Expand ~(x + 2)(3x − y + 5)~", w: ["~x(3x − y + 5) + 2(3x − y + 5)~", "~3x² − xy + 5x + 6x − 2y + 10~", "= **3x² − xy + 11x − 2y + 10**"] } },
  { h: "Three brackets" },
  { steps: ["Expand any two of the brackets.", "Multiply the answer by the third bracket.", "Collect like terms."] },
  { ex: { q: "Expand ~(x − 1)(x + 3)(2x + 1)~", w: ["~(x − 1)(x + 3) = x² + 2x − 3~", "~(x² + 2x − 3)(2x + 1)~", "~2x³ + x² + 4x² + 2x − 6x − 3~", "= **2x³ + 5x² − 4x − 3**"] } },
  { p: "Multiplying three linear brackets always gives an ~x³~ term: the answer is a **cubic**." },
  { tip: "~(x + 3)² ≠ x² + 9~. Always write the bracket out twice: ~(x + 3)(x + 3) = x² + 6x + 9~." }
] },

{ id: "1.3", title: "Factorising", keys: "factorise quadratic difference of two squares common factor", tries: [
  { q: "Factorise ~8a²b + 12ab²~", kind: "fx", v: "ab", ans: "4ab(2a + 3b)", test: YT.T.brackets(1), hint: "The highest common factor is ~4ab~.", w: ["HCF = ~4ab~", "= **4ab(2a + 3b)**"] },
  { q: "Factorise ~x² + 3x − 28~", kind: "fx", ans: "(x + 7)(x - 4)", test: YT.T.brackets(2), hint: "Two numbers that multiply to ~−28~ and add to ~3~.", w: ["~7 × (−4) = −28~ and ~7 + (−4) = 3~", "= **(x + 7)(x − 4)**"] },
  { q: "Factorise ~2x² − 7x − 15~", kind: "fx", ans: "(2x + 3)(x - 5)", test: YT.T.brackets(2), hint: "~ac = −30~. Find two numbers that multiply to ~−30~ and add to ~−7~.", w: ["~−10~ and ~3~", "~2x² − 10x + 3x − 15~", "~2x(x − 5) + 3(x − 5)~", "= **(2x + 3)(x − 5)**"] },
  { q: "Factorise ~49x² − 4y²~", kind: "fx", v: "xy", ans: "(7x + 2y)(7x - 2y)", test: YT.T.brackets(2), hint: "~49x² = (7x)²~ and ~4y² = (2y)²~.", w: ["~(7x)² − (2y)²~", "= **(7x + 2y)(7x − 2y)**"] },
  { q: "Factorise completely ~3x³ − 12x~", kind: "fx", ans: "3x(x + 2)(x - 2)", test: YT.T.brackets(2), hint: "Take out ~3x~ first, then look for a difference of two squares.", w: ["~3x(x² − 4)~", "= **3x(x + 2)(x − 2)**"] },
  { q: "Factorise completely ~x⁴ − 13x² + 36~", kind: "fx", ans: "(x + 2)(x - 2)(x + 3)(x - 3)", test: YT.T.brackets(4), hint: "Treat it as a quadratic in ~x²~: ~(x² − 4)(x² − 9)~. Can each bracket factorise again?", w: ["~(x² − 4)(x² − 9)~", "= **(x + 2)(x − 2)(x + 3)(x − 3)**"] }
], notes: [
  { p: "Factorising is the opposite of expanding: you write an expression as a product of its factors." },
  { h: "Common factors" },
  { ex: { q: "Factorise ~6x²y − 9xy²~", w: ["The highest common factor is ~3xy~", "= **3xy(2x − 3y)**"] } },
  { h: "Quadratics" },
  { p: "A quadratic expression has the form ~ax² + bx + c~, where ~a~, ~b~ and ~c~ are real numbers and ~a ≠ 0~." },
  { steps: ["Find two numbers that multiply to give ~ac~ and add to give ~b~.", "Use them to split the ~bx~ term into two terms.", "Factorise the first two terms and the last two terms.", "Take out the common bracket."] },
  { ex: { q: "Factorise ~x² − 2x − 15~", w: ["~ac = −15~, ~b = −2~: the numbers are ~−5~ and ~3~", "= **(x − 5)(x + 3)**"] } },
  { ex: { q: "Factorise ~3x² + 7x − 6~", w: ["~ac = −18~, ~b = 7~: the numbers are ~9~ and ~−2~", "~3x² + 9x − 2x − 6~", "~3x(x + 3) − 2(x + 3)~", "= **(3x − 2)(x + 3)**"] } },
  { h: "Difference of two squares" },
  { key: "~x² − y² = (x + y)(x − y)~" },
  { ex: { q: "Factorise ~16x² − 25y²~", w: ["~(4x)² − (5y)²~", "= **(4x + 5y)(4x − 5y)**"] } },
  { h: "Factorising completely" },
  { p: "Always take out a common factor first, then check whether the bracket left over factorises again." },
  { ex: { q: "Factorise completely ~2x³ − 18x~", w: ["~2x(x² − 9)~", "= **2x(x + 3)(x − 3)**"] } },
  { ex: { q: "Factorise completely ~x⁴ − 5x² + 4~", w: ["This is a quadratic in ~x²~: ~(x²)² − 5(x²) + 4~", "~(x² − 1)(x² − 4)~", "= **(x + 1)(x − 1)(x + 2)(x − 2)**"] } },
  { tip: "\"Factorise completely\" means no bracket in your answer can be factorised any further." }
] },

{ id: "1.4", title: "Negative and fractional indices", keys: "negative powers fractional powers roots reciprocal", tries: [
  { q: "Evaluate ~16^{−3/4}~", kind: "exact", ans: "1/8", hint: "Fourth root of 16 is 2. Then cube it, then take the reciprocal.", w: ["~16^{1/4} = 2~, so ~16^{3/4} = 2³ = 8~", "~16^{−3/4} = {1/8}~", "= **{1/8}**"] },
  { q: "Evaluate ~({27/8})^{2/3}~", kind: "exact", ans: "9/4", hint: "Cube root of top and bottom first, then square.", w: ["Cube root: ~{3/2}~", "Squared: **{9/4}**"] },
  { q: "Simplify ~x^{2/3} × x^{4/3}~", kind: "fx", ans: "x^2", hint: "Add the powers: ~{2/3} + {4/3}~.", w: ["~x^{2/3 + 4/3} = x^{6/3}~", "= **x²**"] },
  { q: "Write ~{6 + 5x/√x}~ as a sum of powers of ~x~. (Type a power like ~x^(1/2)~, or use the ~□ⁿ~ button.)", kind: "fx", ans: "6x^(-1/2) + 5x^(1/2)", test: YT.T.powers, hint: "~√x = x^{1/2}~. Split the fraction into ~{6/x^{1/2}} + {5x/x^{1/2}}~.", w: ["~{6/x^{1/2}} + {5x/x^{1/2}}~", "= **6x^{−1/2} + 5x^{1/2}**"] },
  { q: "Given that ~y = 4x²~, express ~y^{−1/2}~ in terms of ~x~.", kind: "fx", ans: "1/(2x)", show: "{1/2x}", hint: "First find ~y^{1/2}~: the square root of ~4x²~.", w: ["~y^{1/2} = (4x²)^{1/2} = 2x~", "~y^{−1/2} = {1/2x}~", "= **{1/2x}**, which is ~{1/2}x⁻¹~"] }
], notes: [
  { p: "The index laws work for any rational power, so they also tell you what zero, negative and fractional powers mean." },
  { key: ["~a⁰ = 1~", "~a⁻ⁿ = {1/aⁿ}~", "~a^{1/n} = ⁿ√a~ (the nth root of ~a~)", "~a^{m/n} = (ⁿ√a)ᵐ~"] },
  { table: { head: ["Power", "Meaning", "Example"], rows: [["~a⁻¹~", "~{1/a}~", "~5⁻¹ = {1/5}~"], ["~a^{1/2}~", "~√a~", "~49^{1/2} = 7~"], ["~a^{1/3}~", "cube root of ~a~", "~64^{1/3} = 4~"], ["~a^{3/2}~", "~(√a)³~", "~4^{3/2} = 2³ = 8~"]] } },
  { h: "Evaluating" },
  { p: "Deal with the minus sign (take the reciprocal), then the root (the bottom of the fraction), then the power (the top)." },
  { ex: { q: "Evaluate ~27^{−2/3}~", w: ["~27^{−2/3} = {1/27^{2/3}}~", "~27^{1/3} = 3~, so ~27^{2/3} = 3² = 9~", "= **{1/9}**"] } },
  { ex: { q: "Evaluate ~({16/81})^{3/4}~", w: ["Fourth root: ~{2/3}~", "Cubed: ~{8/27}~", "= **{8/27}**"] } },
  { h: "Simplifying" },
  { ex: { q: "Simplify ~x^{1/2} × x^{3/2}~", w: ["~x^{1/2 + 3/2} = x²~", "= **x²**"] } },
  { ex: { q: "Write ~{4 − 3x/√x}~ as a sum of powers of ~x~", w: ["~√x = x^{1/2}~", "~{4/x^{1/2}} − {3x/x^{1/2}}~", "= **4x^{−1/2} − 3x^{1/2}**"] } },
  { ex: { q: "Given that ~y = {1/8}x³~, express ~2y^{−1/3}~ in terms of ~x~", w: ["~y^{1/3} = ({1/8})^{1/3}(x³)^{1/3} = {1/2}x~", "~y^{−1/3} = {2/x}~", "~2y^{−1/3} =~ **{4/x}**, which is ~4x⁻¹~"] } },
  { tip: "A negative power does **not** make the answer negative. ~2⁻³ = {1/8}~, not ~−8~." }
] },

{ id: "1.5", title: "Surds", keys: "surds simplify roots irrational exact", tries: [
  { q: "Simplify ~√48~", kind: "exact", ans: "4√3", test: YT.T.surd, hint: "The largest square factor of 48 is 16.", w: ["~48 = 16 × 3~", "~√16 × √3~", "= **4√3**"] },
  { q: "Simplify ~√75 − √27 + √12~", kind: "exact", ans: "4√3", test: YT.T.surd, hint: "Write each one as a number times ~√3~.", w: ["~√75 = 5√3~, ~√27 = 3√3~, ~√12 = 2√3~", "~5√3 − 3√3 + 2√3~", "= **4√3**"] },
  { q: "Expand and simplify ~(4 − √3)(2 + √3)~", kind: "exact", ans: "5 + 2√3", test: YT.T.expanded, hint: "~√3 × √3 = 3~", w: ["~8 + 4√3 − 2√3 − 3~", "= **5 + 2√3**"] },
  { q: "Expand ~(3√2 + 1)²~", kind: "exact", ans: "19 + 6√2", test: YT.T.expanded, hint: "~(3√2)² = 9 × 2 = 18~", w: ["~(3√2)² + 2(3√2) + 1~", "~18 + 6√2 + 1~", "= **19 + 6√2**"] }
], notes: [
  { p: "If ~n~ is a positive integer that is not a square number, then ~√n~ is a **surd**. Surds are irrational: their decimals never end and never repeat. Leaving answers as surds keeps them **exact**." },
  { key: ["~√(ab) = √a × √b~", "~√{a/b} = {√a/√b}~", "~√a × √a = a~"] },
  { h: "Simplifying a surd" },
  { p: "Look for the largest square number that is a factor of the number under the root." },
  { ex: { q: "Simplify ~√72~", w: ["~72 = 36 × 2~", "~√36 × √2~", "= **6√2**"] } },
  { ex: { q: "Simplify ~√50 − √18 + 2√8~", w: ["~√50 = 5√2~, ~√18 = 3√2~, ~√8 = 2√2~", "~5√2 − 3√2 + 4√2~", "= **6√2**"] } },
  { h: "Expanding brackets with surds" },
  { p: "Expand exactly as you would with letters, then simplify any roots." },
  { ex: { q: "Expand and simplify ~(3 + √5)(2 − √5)~", w: ["~6 − 3√5 + 2√5 − √5 × √5~", "~6 − √5 − 5~", "= **1 − √5**"] } },
  { ex: { q: "Expand ~(2√3 − 1)²~", w: ["~(2√3)² − 2(2√3) + 1~", "~12 − 4√3 + 1~", "= **13 − 4√3**"] } },
  { tip: "~√a + √b ≠ √(a + b)~. For example ~√9 + √16 = 7~, but ~√25 = 5~. You can only add surds with the same root, like ~3√2 + 4√2 = 7√2~." }
] },

{ id: "1.6", title: "Rationalising denominators", keys: "rationalise denominator surd conjugate", tries: [
  { q: "Rationalise ~{12/√3}~", kind: "exact", ans: "4√3", test: YT.T.rational, hint: "Multiply the top and bottom by ~√3~.", w: ["~{12√3/3}~", "= **4√3**"] },
  { q: "Rationalise ~{6/4 − √10}~", kind: "exact", ans: "4 + √10", test: YT.T.rational, hint: "Multiply the top and bottom by ~4 + √10~. The bottom becomes ~16 − 10~.", w: ["~{6(4 + √10)/16 − 10} = {6(4 + √10)/6}~", "= **4 + √10**"] },
  { q: "Write ~{√5 + 2/√5 − 2}~ in the form ~a + b√5~", kind: "exact", ans: "9 + 4√5", test: YT.T.all(YT.T.rational, YT.T.expanded), hint: "Multiply the top and bottom by ~√5 + 2~. The bottom becomes ~5 − 4 = 1~.", w: ["Top: ~(√5 + 2)² = 5 + 4√5 + 4 = 9 + 4√5~", "Bottom: ~5 − 4 = 1~", "= **9 + 4√5**"] }
], notes: [
  { p: "When a fraction has a surd in the denominator, you can rearrange it so the denominator is a whole number. This is called **rationalising the denominator**." },
  { key: ["For ~{1/√a}~, multiply top and bottom by ~√a~.", "For ~{1/a + √b}~, multiply top and bottom by ~a − √b~.", "For ~{1/a − √b}~, multiply top and bottom by ~a + √b~."] },
  { p: "The second and third rules use the difference of two squares: ~(a + √b)(a − √b) = a² − b~, which has no surd." },
  { ex: { q: "Rationalise ~{10/√5}~", w: ["~{10 × √5/√5 × √5} = {10√5/5}~", "= **2√5**"] } },
  { ex: { q: "Rationalise ~{4/3 − √5}~", w: ["Multiply top and bottom by ~3 + √5~", "~{4(3 + √5)/(3 − √5)(3 + √5)} = {4(3 + √5)/9 − 5}~", "~{4(3 + √5)/4}~", "= **3 + √5**"] } },
  { ex: { q: "Write ~{√3 + 1/√3 − 1}~ in the form ~a + b√3~", w: ["Multiply top and bottom by ~√3 + 1~", "Top: ~(√3 + 1)² = 3 + 2√3 + 1 = 4 + 2√3~", "Bottom: ~3 − 1 = 2~", "~{4 + 2√3/2}~ = **2 + √3**"] } },
  { tip: "Multiply the whole numerator by the same bracket. Put brackets round it so you don't forget to multiply every term." }
] }
] });
})();
