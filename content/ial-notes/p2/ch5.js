// IAL Pure 2, Chapter 5: Sequences and series. Mr Arshad's own notes and examples, in the order of the Pure 2 book.
(() => {
const { chapter, svg, t, poly, sketch, PEN, FILL } = window.IALD;

// A unit square cut into ½, ¼, ⅛, … : the pieces add up to 1.
let sq = "", x = 20, y = 20, w = 240, h = 240;
const labs = ["½", "¼", "⅛", "1/16", "", "", "", ""];
for (let i = 0; i < 8; i++) {
  let R;
  if (i % 2 === 0) { R = [[x, y], [x + w / 2, y], [x + w / 2, y + h], [x, y + h]]; sq += poly(R, { fill: i % 4 === 0 ? FILL : "rgba(29,78,216,0.05)", w: 1.6 }); if (labs[i]) sq += t(x + w / 4, y + h / 2 + 5, labs[i], { size: i < 2 ? 22 : 17 }); x += w / 2; w /= 2; }
  else { R = [[x, y], [x + w, y], [x + w, y + h / 2], [x, y + h / 2]]; sq += poly(R, { fill: i % 4 === 1 ? "rgba(29,78,216,0.05)" : FILL, w: 1.6 }); if (labs[i]) sq += t(x + w / 2, y + h / 4 + 5, labs[i], { size: i < 2 ? 22 : 13 }); y += h / 2; h /= 2; }
}
const halves = svg(280, 280, sq + poly([[20, 20], [260, 20], [260, 260], [20, 260]], { fill: "none", w: 2.4 }), "A square of area 1 cut into a half, a quarter, an eighth, a sixteenth and so on. The pieces fill the whole square, so ½ + ¼ + ⅛ + … = 1.", 280);
// Sums Sₙ of ½ + ¼ + … getting closer to 1.
const partial = sketch({ x: [0, 9], y: [0, 1.2], W: 320, H: 220, xt: [[2, "2"], [4, "4"], [6, "6"], [8, "8"]], yt: [[1, "1"]], xl: "n", yl: "Sₙ", origin: false,
  lines: [[0, 1, 9, 1, { dash: "6 5", w: 1.4 }]], pts: [1, 2, 3, 4, 5, 6, 7, 8].map(n => [n, 1 - 0.5 ** n, ""]) },
  "The sums S₁, S₂, S₃, … of ½ + ¼ + ⅛ + … plotted against n. They get closer and closer to 1 but never go past it.");

chapter("p2", { n: 5, title: "Sequences and series", secs: [
{ id: "5.1", title: "Arithmetic sequences", keys: "arithmetic sequence common difference nth term", tries: [
  { q: "Find the 20th term of the arithmetic sequence ~50, 46, 42, …~", kind: "num", neg: true, ans: -26, hint: "~a = 50~, ~d = −4~. Use ~a + (n − 1)d~.", w: ["~50 + 19(−4) = 50 − 76~", "= **−26**"] },
  { q: "The 5th term of an arithmetic sequence is 19 and the 12th term is 47.", parts: [{ label: "~d =~", kind: "num", ans: 4 }, { label: "~a =~", kind: "num", ans: 3 }],
    hint: "~a + 4d = 19~ and ~a + 11d = 47~. Subtract.", w: ["~7d = 28~, so **d = 4**", "~a + 16 = 19~, so **a = 3**"] },
  { q: "~x + 1~, ~3x~ and ~4x + 2~ are consecutive terms of an arithmetic sequence. Find ~x~.", kind: "num", ans: 3, hint: "The differences are equal: ~3x − (x + 1) = (4x + 2) − 3x~.", w: ["~2x − 1 = x + 2~", "**x = 3** (terms 4, 9, 14)"] }
], notes: [
  { p: "In an **arithmetic sequence** you add the same amount each time. This is the **common difference**, ~d~." },
  { key: "The ~n~th term of an arithmetic sequence is ~uₙ = a + (n − 1)d~, where ~a~ is the first term and ~d~ is the common difference." },
  { ex: { q: "Find the ~n~th term of ~5, 9, 13, 17, …~, and find which term is 101.", w: ["~a = 5~, ~d = 4~", "~uₙ = 5 + 4(n − 1) = 4n + 1~", "~4n + 1 = 101~", "**n = 25**: 101 is the 25th term"] } },
  { ex: { q: "The 3rd term of an arithmetic sequence is 11 and the 8th term is 31. Find ~a~ and ~d~.", w: ["~a + 2d = 11~", "~a + 7d = 31~", "Subtract: ~5d = 20~, so **d = 4**", "~a + 8 = 11~, so **a = 3**"] } },
  { ex: { q: "~x~, ~2x + 1~ and ~5x − 4~ are consecutive terms of an arithmetic sequence. Find ~x~.", w: ["The two differences are equal:", "~(2x + 1) − x = (5x − 4) − (2x + 1)~", "~x + 1 = 3x − 5~", "**x = 3** (the terms are 3, 7, 11)"] } },
  { tip: "It is ~(n − 1)d~, not ~nd~: to get to the 5th term you only add ~d~ four times." }
] },

{ id: "5.2", title: "Arithmetic series", keys: "arithmetic series sum S_n formula", tries: [
  { q: "Find the sum of the first 25 terms of ~12 + 15 + 18 + …~", kind: "num", ans: 1200, hint: "~Sₙ = {n/2}(2a + (n − 1)d)~ with ~a = 12~, ~d = 3~, ~n = 25~.", w: ["~{25/2}(24 + 24 × 3) = {25/2} × 96~", "= **1200**"] },
  { q: "Find the sum ~2 + 9 + 16 + … + 128~.", parts: [{ label: "Number of terms", kind: "num", ans: 19 }, { label: "Sum", kind: "num", ans: 1235 }],
    hint: "~2 + 7(n − 1) = 128~ gives ~n~. Then use ~{n/2}(a + l)~.", w: ["~7(n − 1) = 126~, so **n = 19**", "~S = {19/2}(2 + 128) =~ **1235**"] },
  { q: "The first term of an arithmetic series is 1 and the sum of the first 10 terms is 145. Find ~d~.", kind: "num", ans: 3, hint: "~{10/2}(2 + 9d) = 145~", w: ["~5(2 + 9d) = 145~", "~2 + 9d = 29~", "**d = 3**"] }
], notes: [
  { p: "A **series** is what you get when you add up the terms of a sequence." },
  { key: ["~Sₙ = {n/2}(2a + (n − 1)d)~", "~Sₙ = {n/2}(a + l)~, where ~l~ is the last term"] },
  { p: "**Proof:** write the sum forwards and backwards, and add.", },
  { table: { rows: [["~Sₙ =~", "~a~", "~+ (a + d)~", "~+ …~", "~+ (l − d)~", "~+ l~"], ["~Sₙ =~", "~l~", "~+ (l − d)~", "~+ …~", "~+ (a + d)~", "~+ a~"], ["~2Sₙ =~", "~(a + l)~", "~+ (a + l)~", "~+ …~", "~+ (a + l)~", "~+ (a + l)~"]] } },
  { p: "So ~2Sₙ = n(a + l)~ and ~Sₙ = {n/2}(a + l)~. Putting ~l = a + (n − 1)d~ gives the first formula." },
  { ex: { q: "Find the sum of the first 30 terms of ~4 + 7 + 10 + …~", w: ["~a = 4~, ~d = 3~, ~n = 30~", "~S₃₀ = 15(8 + 29 × 3) = 15 × 95~", "= **1425**"] } },
  { ex: { q: "Find the sum of the odd numbers from 1 to 99.", w: ["There are 50 odd numbers from 1 to 99.", "~S = {50/2}(1 + 99) = 25 × 100~", "= **2500**"] } },
  { ex: { q: "How many terms of ~3 + 7 + 11 + …~ are needed for the sum to be more than 500?", w: ["~Sₙ = {n/2}(6 + 4(n − 1)) = n(2n + 1)~", "~n(2n + 1) > 500~", "~S₁₅ = 15 × 31 = 465~, ~S₁₆ = 16 × 33 = 528~", "**16 terms**"] } },
  { tip: "~n~ is the **number of terms**, which is not always the last number. In ~2 + 9 + … + 128~, work out ~n~ first." }
] },

{ id: "5.3", title: "Geometric sequences", keys: "geometric sequence common ratio nth term", tries: [
  { q: "Find the 10th term of ~2, −6, 18, …~", kind: "num", neg: true, ans: -39366, hint: "~a = 2~, ~r = −3~. Use ~arⁿ⁻¹~.", w: ["~2 × (−3)⁹ = 2 × (−19683)~", "= **−39366**"] },
  { q: "The 3rd term of a geometric sequence is 20 and the 6th term is ~−160~.", parts: [{ label: "~r =~", kind: "num", neg: true, ans: -2 }, { label: "~a =~", kind: "num", ans: 5 }],
    hint: "~ar² = 20~ and ~ar⁵ = −160~. Divide.", w: ["~r³ = −8~, so **r = −2**", "~4a = 20~, so **a = 5**"] },
  { q: "~3, 4.5, 6.75, …~ is a geometric sequence. Which is the first term greater than 500?", kind: "num", ans: 14, show: "the 14th term", hint: "~3 × 1.5ⁿ⁻¹ > 500~. Take logs.", w: ["~1.5ⁿ⁻¹ > 166.6…~", "~n − 1 > {log 166.6…/log 1.5} = 12.6…~", "~n > 13.6…~, so the **14th term**"] }
], notes: [
  { p: "In a **geometric sequence** you multiply by the same amount each time. This is the **common ratio**, ~r~." },
  { key: "The ~n~th term of a geometric sequence is ~uₙ = arⁿ⁻¹~, where ~a~ is the first term and ~r~ is the common ratio." },
  { ex: { q: "Find the 8th term of ~3, 6, 12, …~", w: ["~a = 3~, ~r = 2~", "~u₈ = 3 × 2⁷~", "= **384**"] } },
  { ex: { q: "The 2nd term of a geometric sequence is 6 and the 5th term is 162. Find ~a~ and ~r~.", w: ["~ar = 6~ and ~ar⁴ = 162~", "Divide: ~r³ = 27~, so **r = 3**", "~3a = 6~, so **a = 2**"] } },
  { ex: { q: "Which is the first term of ~5, 10, 20, …~ that is greater than 1000?", w: ["~5 × 2ⁿ⁻¹ > 1000~, so ~2ⁿ⁻¹ > 200~", "~(n − 1) log 2 > log 200~", "~n − 1 > 7.64…~, so ~n > 8.64…~", "The **9th term** (which is 1280)"] } },
  { tip: "Find ~r~ by dividing a term by the one before: ~r = {u₂/u₁}~. A negative ~r~ makes the signs alternate." }
] },

{ id: "5.4", title: "Geometric series", keys: "geometric series sum formula S_n", tries: [
  { q: "Find the sum of the first 8 terms of ~5 + 15 + 45 + …~", kind: "num", ans: 16400, hint: "~Sₙ = {a(rⁿ − 1)/r − 1}~ with ~a = 5~, ~r = 3~.", w: ["~{5(3⁸ − 1)/2} = {5 × 6560/2}~", "= **16400**"] },
  { q: "Find the sum of the first 6 terms of ~64 + 32 + 16 + …~", kind: "num", ans: 126, hint: "~r = {1/2}~. Use ~Sₙ = {a(1 − rⁿ)/1 − r}~.", w: ["~{64(1 − {1/64})/{1/2}} = 128 × {63/64}~", "= **126**"] },
  { q: "Find the smallest ~n~ so that the sum of the first ~n~ terms of ~4 + 8 + 16 + …~ is more than 4000.", kind: "num", ans: 10, hint: "~Sₙ = 4(2ⁿ − 1) > 4000~, so ~2ⁿ > 1001~.", w: ["~2ⁿ > 1001~", "~2⁹ = 512~, ~2¹⁰ = 1024~", "**n = 10**"] }
], notes: [
  { key: ["~Sₙ = {a(1 − rⁿ)/1 − r}~  or  ~Sₙ = {a(rⁿ − 1)/r − 1}~,  ~r ≠ 1~"] },
  { p: "**Proof:** multiply the sum by ~r~ and subtract. Almost everything cancels." },
  { table: { rows: [["~Sₙ =~", "~a + ar + ar² + … + arⁿ⁻¹~"], ["~rSₙ =~", "~ar + ar² + … + arⁿ⁻¹ + arⁿ~"], ["~Sₙ − rSₙ =~", "~a − arⁿ~"]] } },
  { p: "So ~Sₙ(1 − r) = a(1 − rⁿ)~. Use the first formula when ~r < 1~ and the second when ~r > 1~, to avoid negatives." },
  { ex: { q: "Find the sum of the first 10 terms of ~3 + 6 + 12 + …~", w: ["~a = 3~, ~r = 2~", "~S₁₀ = {3(2¹⁰ − 1)/2 − 1} = 3 × 1023~", "= **3069**"] } },
  { ex: { q: "Find the sum of the first 5 terms of ~81 − 27 + 9 − …~", w: ["~a = 81~, ~r = −{1/3}~", "~S₅~ ~= {81(1 − (−{1/3})⁵)/1 + {1/3}}~ ~= {81 × {244/243}/{4/3}}~", "= **61**"] } },
  { ex: { q: "Find the least number of terms of ~1 + 2 + 4 + …~ needed for the sum to be more than one million.", w: ["~Sₙ = 2ⁿ − 1 > 1 000 000~", "~n log 2 > log 1 000 001~", "~n > 19.93…~", "**n = 20**"] } },
  { tip: "When an inequality has ~rⁿ~ with ~0 < r < 1~, dividing by ~log r~ (which is negative) flips the inequality sign." }
] },

{ id: "5.5", title: "Sum to infinity", keys: "sum to infinity convergent geometric series |r| < 1", tries: [
  { q: "Find the sum to infinity of ~18 − 6 + 2 − …~", kind: "num", ans: 13.5, hint: "~r = −{1/3}~. ~S_{∞} = {a/1 − r}~.", w: ["~{18/1 + {1/3}} = {18/{4/3}}~", "= **13.5**"] },
  { q: "A geometric series has common ratio ~0.25~ and sum to infinity 60. Find the first term.", kind: "num", ans: 45, hint: "~{a/1 − 0.25} = 60~", w: ["~a = 60 × 0.75~", "= **45**"] },
  { q: "Write ~0.272727…~ as a fraction in its simplest form.", kind: "exact", ans: "3/11", test: (n, raw) => /^\s*27\s*\/\s*99\s*$/.test(raw) ? "Nearly! Simplify the fraction." : null, hint: "~0.27 + 0.0027 + …~ has ~a = 0.27~, ~r = 0.01~.", w: ["~{0.27/1 − 0.01} = {0.27/0.99} = {27/99}~", "= **{3/11}**"] }
], notes: [
  { svg: halves },
  { p: "~{1/2} + {1/4} + {1/8} + …~ never goes past 1, but gets as close as you like. We say the series **converges** to 1." },
  { svg: partial },
  { key: ["A geometric series is **convergent** when ~|r| < 1~. Then ~rⁿ → 0~ as ~n → ∞~.", "The sum to infinity is ~S_{∞} = {a/1 − r}~, for ~|r| < 1~."] },
  { ex: { q: "Find the sum to infinity of ~12 + 6 + 3 + …~", w: ["~a = 12~, ~r = {1/2}~", "~S_{∞} = {12/1 − {1/2}}~", "= **24**"] } },
  { ex: { q: "A geometric series has first term 10 and sum to infinity 40. Find the common ratio.", w: ["~{10/1 − r} = 40~", "~1 − r = {1/4}~", "**r = {3/4}**"] } },
  { ex: { q: "Write ~0.454545…~ as a fraction.", w: ["~0.45 + 0.0045 + 0.000045 + …~: ~a = 0.45~, ~r = 0.01~", "~S_{∞} = {0.45/0.99} = {45/99}~", "= **{5/11}**"] } },
  { tip: "If ~|r| ≥ 1~ the terms don't get smaller, so there is no sum to infinity. Always check ~|r| < 1~." }
] },

{ id: "5.6", title: "Sigma notation", keys: "sigma notation sum from r = 1 to n", tries: [
  { q: "Work out ~Σ_{r = 1}^{30} (4r − 1)~", kind: "num", ans: 1830, hint: "This is arithmetic: first term ~4(1) − 1 = 3~, last term ~4(30) − 1 = 119~, 30 terms.", w: ["~{30/2}(3 + 119) = 15 × 122~", "= **1830**"] },
  { q: "Work out ~Σ_{r = 1}^{6} 3ʳ~", kind: "num", ans: 1092, hint: "~3 + 9 + 27 + …~: geometric with ~a = 3~, ~r = 3~, 6 terms.", w: ["~{3(3⁶ − 1)/3 − 1} = {3 × 728/2}~", "= **1092**"] },
  { q: "Work out ~Σ_{r = 11}^{20} r~", kind: "num", ans: 155, hint: "~11 + 12 + … + 20~: 10 terms.", w: ["~{10/2}(11 + 20)~", "= **155**"] }
], notes: [
  { p: "~Σ~ is the Greek capital letter sigma. It means “add up”." },
  { key: "~Σ_{r = 1}^{n} f(r)~ ~= f(1) + f(2) + f(3) + … + f(n)~" },
  { p: "Write out the first few terms to see if the series is arithmetic or geometric, then use the right formula." },
  { ex: { q: "Work out ~Σ_{r = 1}^{20} (3r + 2)~", w: ["~5 + 8 + 11 + … + 62~: arithmetic, 20 terms", "~{20/2}(5 + 62) = 10 × 67~", "= **670**"] } },
  { ex: { q: "Work out ~Σ_{r = 1}^{8} 2ʳ~", w: ["~2 + 4 + 8 + … + 256~: geometric, ~a = 2~, ~r = 2~, 8 terms", "~{2(2⁸ − 1)/2 − 1} = 2 × 255~", "= **510**"] } },
  { ex: { q: "Work out ~Σ_{r = 5}^{15} (2r − 1)~", w: ["~Σ_{r = 5}^{15} = Σ_{r = 1}^{15} − Σ_{r = 1}^{4}~", "~Σ_{r = 1}^{15} (2r − 1)~ ~= 1 + 3 + … + 29~ ~= 225~", "~Σ_{r = 1}^{4} (2r − 1) = 1 + 3 + 5 + 7 = 16~", "~225 − 16 =~ **209**"] } },
  { tip: "From ~r = 5~ to ~r = 15~ is **11** terms, not 10. Count both ends." }
] },

{ id: "5.7", title: "Recurrence relations", keys: "recurrence relation u_(n+1) increasing decreasing periodic sequence order", tries: [
  { q: "~u₁ = 5~ and ~u_{n + 1} = 3uₙ − 4~. Find ~u₄~.", kind: "num", ans: 83, hint: "~u₂ = 3(5) − 4 = 11~. Keep going.", w: ["~u₂ = 11~, ~u₃ = 29~", "~u₄ = 3(29) − 4 =~ **83**"] },
  { q: "~u₁ = 1~, ~u_{n + 1} = kuₙ − 1~ and ~u₃ = 5~. Find the possible values of ~k~.", kind: "sols", v: "k", ans: [3, -2], hint: "~u₂ = k − 1~, so ~u₃ = k(k − 1) − 1~.", w: ["~k² − k − 1 = 5~", "~k² − k − 6 = 0~, ~(k − 3)(k + 2) = 0~", "**k = 3** or **k = −2**"] },
  { q: "~u₁ = 2~ and ~u_{n + 1} = {1/1 − uₙ}~.", parts: [{ label: "The sequence is periodic. What is its order?", kind: "num", ans: 3 }, { label: "~Σ_{r = 1}^{30} u_{r} =~", kind: "num", ans: 15 }],
    hint: "~u₂ = {1/1 − 2} = −1~. Find ~u₃~ and ~u₄~.", w: ["~2, −1, {1/2}, 2, …~: order **3**", "Each cycle adds to ~2 − 1 + {1/2} = 1.5~", "30 terms is 10 cycles: ~10 × 1.5 =~ **15**"] }
], notes: [
  { key: "A **recurrence relation** ~u_{n + 1} = f(uₙ)~ gives each term from the term before. You also need a starting term, like ~u₁~." },
  { ex: { q: "~u₁ = 4~ and ~u_{n + 1} = 2uₙ + 3~. Find the first four terms.", w: ["~u₂ = 2(4) + 3 = 11~", "~u₃ = 2(11) + 3 = 25~", "~u₄ = 2(25) + 3 = 53~", "**4, 11, 25, 53**"] } },
  { ex: { q: "~u₁ = 2~, ~u_{n + 1} = kuₙ + 2~ and ~u₃ = 26~. Find the possible values of ~k~.", w: ["~u₂ = 2k + 2~", "~u₃ = k(2k + 2) + 2 = 2k² + 2k + 2~", "~2k² + 2k + 2 = 26~, so ~k² + k − 12 = 0~", "~(k + 4)(k − 3) = 0~: **k = 3** or **k = −4**"] } },
  { h: "Increasing, decreasing and periodic" },
  { key: ["**Increasing:** ~u_{n + 1} > uₙ~ for all ~n~. **Decreasing:** ~u_{n + 1} < uₙ~ for all ~n~.", "**Periodic:** the terms repeat in a cycle. If ~u_{n + k} = uₙ~ for all ~n~, the smallest such ~k~ is the **order** (or period)."] },
  { table: { head: ["Sequence", "Type"], rows: [["~3, 7, 11, 15, …~", "increasing"], ["~40, 20, 10, 5, …~", "decreasing"], ["~1, 4, 1, 4, …~", "periodic, order 2"], ["~1, −2, 3, −4, …~", "none of these"]] } },
  { ex: { q: "~u₁ = 1~ and ~u_{n + 1} = {4/uₙ}~. Show that the sequence is periodic, and find ~Σ_{r = 1}^{25} u_{r}~.", w: ["~u₂ = 4~, ~u₃ = 1~, ~u₄ = 4~, …: periodic with order 2", "12 pairs of ~(1 + 4)~ is 60, then ~u₂₅ = 1~", "~Σ =~ **61**"] } },
  { tip: "For a periodic sequence, add up one full cycle, then count how many full cycles there are and what is left over." }
] },

{ id: "5.8", title: "Modelling with series", keys: "modelling real life arithmetic geometric series salary growth interest", tries: [
  { q: "A car costs £18 000 and loses 15% of its value each year. Find its value after 5 years, to the nearest pound.", kind: "num", ans: 7987, tol: 1, hint: "Each year multiply by 0.85.", w: ["~18 000 × 0.85⁵~", "~= 7986.69…~", "**£7987**"] },
  { q: "Sara runs 3 km on day 1, and each day runs 0.5 km more than the day before. How far does she run in total over 20 days?", kind: "num", ans: 155, hint: "Arithmetic series: ~a = 3~, ~d = 0.5~, ~n = 20~.", w: ["~{20/2}(6 + 19 × 0.5) = 10 × 15.5~", "= **155 km**"] },
  { q: "A firm sells 2000 units in year 1. Sales rise by 5% each year. Find the total sold over the first 10 years, to the nearest unit.", kind: "num", ans: 25156, tol: 1, hint: "Geometric series: ~a = 2000~, ~r = 1.05~, ~n = 10~.", w: ["~{2000(1.05¹⁰ − 1)/0.05}~", "~= 25 155.78…~", "**25 156 units**"] }
], notes: [
  { p: "Many real situations grow by the same **amount** each time (arithmetic) or by the same **percentage** each time (geometric)." },
  { key: ["Increase by a fixed amount: arithmetic, ~d~ = the amount.", "Increase by ~p%~: geometric, ~r = 1 + {p/100}~. Decrease by ~p%~: ~r = 1 − {p/100}~."] },
  { ex: { q: "Ali's salary is £20 000 in year 1 and rises by £1500 each year. How much does he earn in total over 10 years?", w: ["Arithmetic: ~a = 20 000~, ~d = 1500~, ~n = 10~", "~S₁₀~ ~= 5(40 000 + 9 × 1500)~ ~= 5 × 53 500~", "**£267 500**"] } },
  { ex: { q: "A town has 5000 people. The population grows by 4% each year. After how many whole years will it first be over 8000?", w: ["After ~n~ years: ~5000 × 1.04ⁿ~", "~1.04ⁿ > 1.6~", "~n > {log 1.6/log 1.04} = 11.98…~", "After **12 years**"] } },
  { ex: { q: "Maya saves £50 in month 1 and £5 more each month after that. How many months until her total savings first reach £3000?", w: ["~{n/2}(100 + 5(n − 1)) ≥ 3000~", "~5n² + 95n − 6000 ≥ 0~, so ~n² + 19n − 1200 ≥ 0~", "~n ≥ {−19 + √(5161)/2} = 26.4…~", "Check: ~S₂₆ = £2925~, ~S₂₇ = £3105~", "**27 months**"] } },
  { tip: "Be careful which term you need. If the population is 5000 **now**, after ~n~ years it is ~5000 × 1.04ⁿ~, not ~1.04ⁿ⁻¹~." }
] }
] });
})();
