// IAL Pure 2, Chapter 4: The binomial expansion. Mr Arshad's own notes and examples, in the order of the Pure 2 book.
(() => {
const { chapter, svg, t, PEN } = window.IALD;
const expanded = window.YT.T.expanded;

// Pascal's triangle, rows 0 to 6.
const C = (n, r) => { let v = 1; for (let i = 0; i < r; i++) v = v * (n - i) / (i + 1); return v; };
let pas = "";
for (let n = 0; n <= 6; n++) {
  pas += t(34, 30 + n * 32, "n = " + n, { size: 12, a: "start", c: "#64748b" });
  for (let r = 0; r <= n; r++) pas += t(210 + (r - n / 2) * 40, 30 + n * 32, String(C(n, r)), { size: 16, c: n === 4 ? PEN : undefined, b: n === 4 });
}
const pascal = svg(380, 236, pas, "Pascal's triangle, rows n = 0 to n = 6. Each number is the sum of the two above it. Row 4 is 1, 4, 6, 4, 1.", 380);

chapter("p2", { n: 4, title: "The binomial expansion", secs: [
{ id: "4.1", title: "Pascal's triangle", keys: "pascal's triangle expand brackets coefficients", tries: [
  { q: "Expand ~(1 + 3x)³~.", kind: "fx", ans: "1 + 9x + 27x^2 + 27x^3", show: "1 + 9x + 27x² + 27x³", test: expanded, hint: "Row 3 is 1, 3, 3, 1. The terms are ~1³~, ~3(1)²(3x)~, ~3(1)(3x)²~, ~(3x)³~.", w: ["~1 + 3(3x) + 3(9x²) + 27x³~", "= **1 + 9x + 27x² + 27x³**"] },
  { q: "Find the coefficient of ~x³~ in the expansion of ~(2 − x)⁵~.", kind: "num", neg: true, ans: -40, hint: "Row 5 is 1, 5, 10, 10, 5, 1. The ~x³~ term is ~10 × 2² × (−x)³~.", w: ["~10 × 4 × (−x³) = −40x³~", "Coefficient **−40**"] },
  { q: "The coefficient of ~x²~ in ~(1 + kx)⁴~ is 24. Find the possible values of ~k~.", kind: "sols", v: "k", ans: [2, -2], hint: "Row 4 is 1, 4, 6, 4, 1. The ~x²~ term is ~6(kx)²~.", w: ["~6k² = 24~", "~k² = 4~", "**k = 2** or **k = −2**"] }
], notes: [
  { p: "Look at the coefficients when you expand ~(a + b)ⁿ~:" },
  { table: { head: ["", "Expansion"], rows: [["~(a + b)¹~", "~a + b~"], ["~(a + b)²~", "~a² + 2ab + b²~"], ["~(a + b)³~", "~a³ + 3a²b + 3ab² + b³~"], ["~(a + b)⁴~", "~a⁴ + 4a³b + 6a²b² + 4ab³ + b⁴~"]] } },
  { p: "The coefficients make **Pascal's triangle**. Each number is the sum of the two numbers above it." },
  { svg: pascal },
  { key: ["The coefficients of ~(a + b)ⁿ~ are row ~n~ of Pascal's triangle (the top row is row 0).", "The powers of ~a~ go down from ~n~ to 0 while the powers of ~b~ go up from 0 to ~n~."] },
  { ex: { q: "Expand ~(x + 2)⁴~.", w: ["Row 4: 1, 4, 6, 4, 1", "~x⁴ + 4x³(2) + 6x²(2²) + 4x(2³) + 2⁴~", "**= x⁴ + 8x³ + 24x² + 32x + 16**"] } },
  { ex: { q: "Find the coefficient of ~x²~ in ~(3 − x)⁵~.", w: ["Row 5: 1, 5, 10, 10, 5, 1", "The ~x²~ term: ~10 × 3³ × (−x)² = 10 × 27 × x²~", "Coefficient **270**"] } },
  { ex: { q: "The coefficient of ~x²~ in ~(2 + kx)³~ is 54. Find ~k~.", w: ["Row 3: 1, 3, 3, 1", "The ~x²~ term: ~3 × 2 × (kx)² = 6k²x²~", "~6k² = 54~, so ~k² = 9~", "**k = 3** or **k = −3**"] } },
  { tip: "Put brackets round each part before you raise it to a power: ~(−x)² = x²~ but ~(−x)³ = −x³~, and ~(3x)² = 9x²~, not ~3x²~." }
] },

{ id: "4.2", title: "Factorial notation", keys: "factorial n! nCr choose combinations", tries: [
  { q: "Work out ~⁹C_{4}~.", kind: "num", ans: 126, hint: "~⁹C_{4} = {9!/4! 5!} = {9 × 8 × 7 × 6/4 × 3 × 2 × 1}~", w: ["~{3024/24}~", "= **126**"] },
  { q: "Work out ~{10!/8!}~ without a calculator.", kind: "num", ans: 90, hint: "~10! = 10 × 9 × 8!~", w: ["~{10 × 9 × 8!/8!} = 10 × 9~", "= **90**"] },
  { q: "~ⁿC_{2} = 45~. Find ~n~.", kind: "num", ans: 10, hint: "~ⁿC_{2} = {n(n − 1)/2}~. So ~n(n − 1) = 90~.", w: ["~n(n − 1) = 90~", "~10 × 9 = 90~", "**n = 10**"] }
], notes: [
  { key: "~n!~ ~= n × (n − 1) × (n − 2) × … × 3 × 2 × 1~, said “~n~ factorial”. Also ~0! = 1~." },
  { ex: { q: "Work out ~5!~ and ~{7!/5!}~.", w: ["~5! = 5 × 4 × 3 × 2 × 1 =~ **120**", "~{7!/5!} = {7 × 6 × 5!/5!} = 7 × 6 =~ **42**"] } },
  { key: ["~ⁿC_{r} = {{n,r}} = {n!/r!(n − r)!}~", "~ⁿC_{r}~ is the number in row ~n~ of Pascal's triangle, position ~r~ (counting from 0)."] },
  { ex: { q: "Work out ~⁷C_{3}~.", w: ["~{7!/3! 4!} = {7 × 6 × 5/3 × 2 × 1}~", "= **35**"] } },
  { ex: { q: "Find the coefficient of ~x³~ in ~(1 + x)⁸~.", w: ["It is ~⁸C_{3}~", "~{8 × 7 × 6/3 × 2 × 1} =~ **56**"] } },
  { p: "Pascal's triangle is symmetrical, so ~ⁿC_{r} = ⁿC_{n − r}~. For example ~⁸C_{3} = ⁸C_{5} = 56~." },
  { tip: "Use the ~nCr~ button on your calculator to check, but learn to work out small ones by hand: cancel the factorials first." }
] },

{ id: "4.3", title: "The binomial expansion", keys: "binomial expansion formula (a + b)^n first terms ascending powers", tries: [
  { q: "Find the first three terms, in ascending powers of ~x~, of ~(1 − 3x)⁷~.", kind: "fx", ans: "1 - 21x + 189x^2", show: "1 − 21x + 189x²", hint: "~1 + 7(−3x) + {7 × 6/2}(−3x)²~", w: ["~1 + 7(−3x) + 21(9x²)~", "= **1 − 21x + 189x²**"] },
  { q: "Find the first three terms, in ascending powers of ~x~, of ~(2 + x)⁹~.", kind: "fx", ans: "512 + 2304x + 4608x^2", show: "512 + 2304x + 4608x²", hint: "~2⁹ + ⁹C_{1} 2⁸x + ⁹C_{2} 2⁷x²~", w: ["~512 + 9(256)x + 36(128)x²~", "= **512 + 2304x + 4608x²**"] }
], notes: [
  { key: "~(a + b)ⁿ = aⁿ + ⁿC_{1} aⁿ⁻¹b~ ~+ ⁿC_{2} aⁿ⁻²b²~ ~+ … + ⁿC_{r} a^{n − r}b^{r}~ ~+ … + bⁿ~, for positive whole numbers ~n~" },
  { p: "A useful special case, when ~a = 1~:" },
  { key: "~(1 + x)ⁿ = 1 + nx~ ~+ {n(n − 1)/2!}x²~ ~+ {n(n − 1)(n − 2)/3!}x³ + …~" },
  { ex: { q: "Find the first four terms, in ascending powers of ~x~, of ~(1 + 2x)⁸~.", w: ["~1 + 8(2x) + {8 × 7/2}(2x)² + {8 × 7 × 6/6}(2x)³~", "~= 1 + 16x + 28(4x²) + 56(8x³)~", "**= 1 + 16x + 112x² + 448x³**"] } },
  { ex: { q: "Find the first three terms, in ascending powers of ~x~, of ~(3 − {x/2})⁶~.", w: ["~3⁶ + ⁶C_{1} 3⁵(−{x/2}) + ⁶C_{2} 3⁴(−{x/2})²~", "~= 729 + 6(243)(−{x/2}) + 15(81)({x²/4})~", "**= 729 − 729x + {1215/4}x²**"] } },
  { tip: "“Ascending powers of ~x~” means start with the number, then ~x~, then ~x²~, and so on." }
] },

{ id: "4.4", title: "Solving binomial problems", keys: "coefficient of term find unknown binomial product expansion", tries: [
  { q: "Find the coefficient of ~x³~ in the expansion of ~(3x + 2)⁵~.", kind: "num", ans: 1080, hint: "The ~x³~ term is ~⁵C_{3}(3x)³(2)²~ (or ~⁵C_{2}~: same number).", w: ["~10 × 27x³ × 4~", "Coefficient **1080**"] },
  { q: "In the expansion of ~(1 + px)⁸~, the coefficient of ~x²~ is 7 times the coefficient of ~x~. Find ~p~ (~p ≠ 0~).", kind: "num", ans: 2, hint: "Coefficient of ~x~ is ~8p~. Coefficient of ~x²~ is ~28p²~.", w: ["~28p² = 7 × 8p = 56p~", "~28p² − 56p = 0~, ~28p(p − 2) = 0~", "**p = 2**"] },
  { q: "Find the first three terms, in ascending powers of ~x~, of ~(2 − x)(1 + 3x)⁶~.", kind: "fx", ans: "2 + 35x + 252x^2", show: "2 + 35x + 252x²", hint: "~(1 + 3x)⁶ = 1 + 18x + 135x² + …~ Multiply by ~(2 − x)~ and stop at ~x²~.", w: ["~(2 − x)(1 + 18x + 135x²)~", "~= 2 + 36x + 270x² − x − 18x² + …~", "**= 2 + 35x + 252x²**"] }
], notes: [
  { p: "You don't need to write out the whole expansion to find one term." },
  { key: "The term in ~b^{r}~ in the expansion of ~(a + b)ⁿ~ is ~ⁿC_{r} a^{n − r}b^{r}~" },
  { ex: { q: "Find the coefficient of ~x⁴~ in ~(2x − 3)⁶~.", w: ["The ~x⁴~ term: ~⁶C_{4}(2x)⁴(−3)²~", "~= 15 × 16x⁴ × 9~", "Coefficient **2160**"] } },
  { ex: { q: "In the expansion of ~(1 + ax)⁷~, the coefficient of ~x²~ is 4 times the coefficient of ~x~. Find ~a~ (~a ≠ 0~).", w: ["Coefficient of ~x~: ~7a~. Coefficient of ~x²~: ~21a²~", "~21a² = 28a~", "~a(21a − 28) = 0~", "**a = {4/3}**"] } },
  { ex: { q: "Find the first three terms, in ascending powers of ~x~, of ~(1 + x)(1 − 2x)⁵~.", w: ["~(1 − 2x)⁵ = 1 − 10x + 40x² + …~", "~(1 + x)(1 − 10x + 40x²)~ ~= 1 − 10x + 40x² + x − 10x² + …~", "**= 1 − 9x + 30x² + …**"] } },
  { tip: "When multiplying by a bracket, you only need the terms up to the power asked for. Ignore anything with a higher power." }
] },

{ id: "4.5", title: "Binomial estimation", keys: "binomial estimation approximation small x", tries: [
  { q: "~(1 + 2x)⁸ ≈ 1 + 16x + 112x²~. Use ~x = 0.01~ to estimate ~1.02⁸~.", kind: "num", ans: 1.1712, tol: 0.00005, hint: "Put ~x = 0.01~ in: ~16x = 0.16~ and ~112x² = 0.0112~.", w: ["~1 + 0.16 + 0.0112~", "~≈~ **1.1712**"] },
  { q: "~(3 + x)⁵ ≈ 243 + 405x + 270x²~. What value of ~x~ do you need to estimate ~2.98⁵~, and what is the estimate?", parts: [{ label: "~x =~", kind: "num", neg: true, ans: -0.02 }, { label: "Estimate of ~2.98⁵~", kind: "num", ans: 235.008, tol: 0.0005 }],
    hint: "~3 + x = 2.98~", w: ["~x = −0.02~", "~243 + 405(−0.02) + 270(0.0004)~", "~= 243 − 8.1 + 0.108 =~ **235.008**"] }
], notes: [
  { p: "When ~x~ is small (close to 0), ~x²~, ~x³~, … are very small. So the first few terms of an expansion give a good estimate." },
  { key: "If ~x~ is small, ~(1 + x)ⁿ ≈ 1 + nx + {n(n − 1)/2}x²~" },
  { ex: { q: "Find the first three terms of ~(1 + {x/4})¹⁰~ and use them to estimate ~1.025¹⁰~.", w: ["~1 + 10({x/4}) + 45({x/4})²~ ~= 1 + 2.5x + {45/16}x²~", "~1 + {x/4} = 1.025~ when ~x = 0.1~", "~1 + 0.25 + {45/16}(0.01) = 1.278125~", "**≈ 1.278** (the true value is 1.2800…)"] } },
  { ex: { q: "~(2 − x)⁷ ≈ 128 − 448x + 672x²~. Estimate ~1.99⁷~.", w: ["~2 − x = 1.99~, so ~x = 0.01~", "~128 − 4.48 + 0.0672~", "**≈ 123.5872** (the true value is 123.5866…)"] } },
  { tip: "Choose ~x~ by matching the bracket to the number: ~2 − x = 1.99~ gives ~x = 0.01~. The smaller ~x~ is, the better the estimate." }
] }
] });
})();
