// IGCSE grade practice: Sequences and arithmetic series. Original questions in the style of Edexcel 4MA1 Higher.
// Format: see content/igcse/practice.js.
(() => {
  const { ri, pick, show, alg } = window.PR;
  const nz = (lo, hi) => { let v; do v = ri(lo, hi); while (!v); return v; };
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const X = window.IGX;
  const lin = (a, b) => alg([[a, "n"], [b, ""]]);
  const quadN = (a, b, c) => alg([[a, "n²"], [b, "n"], [c, ""]]);
  const asc = (...t) => t.join("").replace(/\+-/g, "-");
  const list = (f, k = 5) => Array.from({ length: k }, (_, i) => show(f(i + 1))).join(",  ");
  const typedIs = (t, v) => { const g = X.num(String(t || "")); return g && Math.abs(g.v - v) < 1e-9; };
  const S = (a, d, n) => n * (2 * a + (n - 1) * d) / 2;
  const ord = n => n + ([11, 12, 13].includes(n % 100) ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
  const half = v => Number.isInteger(v) ? show(v) : `{${v * 2}/2}`;

  const G = {};

  /* ---------- Grade 5 ---------- */
  G[5] = [
    // nth term of a linear sequence, then a term.
    () => tryQ(() => {
      const d = nz(-7, 9), a = ri(-10, 20), k = ri(20, 100), b = a - d;
      if (Math.abs(d) < 2) return null;
      return {
        q: `Here are the first five terms of an arithmetic sequence.`, line: list(n => d * n + b),
        parts: [
          { label: "(a)", q: "Find an expression, in terms of n, for the nth term of the sequence.", steps: [{ ask: "", kind: "expr", ans: asc(`${d}n+`, b), show: lin(d, b),
            marks: [["M1", `for ${show(d)}n + k (k any number)`], ["A1", `for ${lin(d, b)}`]],
            hint: `The terms go up by ${show(d)} each time, so the nth term starts ${show(d)}n.` }] },
          { label: "(b)", q: `Work out the ${ord(k)} term of the sequence.`, steps: [{ ask: "", kind: "num", neg: true, ans: d * k + b, show: show(d * k + b),
            marks: [["B1", `for ${show(d * k + b)} (follow through from their nth term)`]],
            hint: `Put n = ${k} into your answer to (a).` }] }
        ],
        w: [`(a) The difference is ${show(d)}. ~${show(d)} × 1 = ${show(d)}~, and the first term is ${show(a)}, so add ${show(b)}.`, `**${lin(d, b)}**`, `(b) ~${show(d)} × ${k} ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${show(d * k + b)}~  **${show(d * k + b)}**`]
      };
    }),
    // First term greater than a value.
    () => tryQ(() => {
      const d = ri(3, 9), b = ri(-9, 9), N = ri(150, 600), n = Math.floor((N - b) / d) + 1;
      if ((N - b) % d === 0) return null;
      return {
        q: `The nth term of a sequence is  ~${lin(d, b)}~`,
        parts: [{ label: "", q: `Find the first term of the sequence that is greater than ${N}.`, steps: [{ ask: "", kind: "num", ans: d * n + b, show: show(d * n + b),
          marks: [["M1", `for ${lin(d, b)} > ${N}, or for n > ${show(Math.round((N - b) / d * 100) / 100)}`], ["A1", `for ${d * n + b}`]],
          hint: `Solve ${lin(d, b)} > ${N} to find n. Then work out that term.`,
          award: t => typedIs(t[0], n) ? 1 : 0 }] }],
        w: [`~${lin(d, b)} > ${N}~`, `~n > ${show(Math.round((N - b) / d * 1000) / 1000)}~…, so n = ${n}`, `~${d} × ${n} ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${d * n + b}~`, `**${d * n + b}**`]
      };
    }),
    // Term-to-term rule.
    () => tryQ(() => {
      const m = pick([2, 3, -2]), c = nz(-7, 7), u1 = nz(-4, 6);
      const u = [u1]; for (let i = 0; i < 3; i++) u.push(m * u[i] + c);
      if (Math.abs(u[3]) > 400) return null;
      return {
        q: `A sequence is formed using the rule  ~u_{n+1} = ${m}uₙ ${c < 0 ? "−" : "+"} ${Math.abs(c)}~   The first term, u₁, is ${show(u1)}.`.replace("u_{n+1}", "uₙ₊₁"),
        parts: [{ label: "", q: "Work out the value of u₄", steps: [{ ask: "", kind: "num", neg: true, label: "u₄ =", ans: u[3], show: show(u[3]),
          marks: [["M1", `for u₂ = ${show(u[1])} or u₃ = ${show(u[2])}`], ["A1", `for ${show(u[3])}`]],
          hint: "Use the rule on u₁ to get u₂, then on u₂ to get u₃, and so on.",
          award: t => typedIs(t[0], u[2]) ? 1 : 0 }] }],
        w: [`~u₂ = ${m} × ${u[0] < 0 ? `(${show(u[0])})` : u[0]} ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${show(u[1])}~`, `~u₃ = ${show(u[2])}~`, `~u₄ = ${show(u[3])}~`, `**${show(u[3])}**`]
      };
    })
  ];

  /* ---------- Grade 6 ---------- */
  G[6] = [
    // Two terms of an arithmetic sequence -> a and d.
    () => tryQ(() => {
      const a = ri(-15, 25), d = nz(-6, 8), p = ri(2, 6), q = p + ri(3, 9);
      const tp = a + (p - 1) * d, tq = a + (q - 1) * d;
      return {
        q: `The ${ord(p)} term of an arithmetic sequence is ${show(tp)}. The ${ord(q)} term of the sequence is ${show(tq)}.`,
        parts: [{ label: "", q: "Find the first term and the common difference of the sequence.", steps: [{ ask: "",
          fields: [{ label: "First term", kind: "num", neg: true, ans: a }, { label: "Common difference", kind: "num", neg: true, ans: d }], show: `first term ${show(a)}, common difference ${show(d)}`,
          marks: [["M1", `for a + ${p - 1}d = ${show(tp)} and a + ${q - 1}d = ${show(tq)}, or ${q - p}d = ${show(tq - tp)}`], ["M1", `for d = ${show(d)}`], ["A1", `for a = ${show(a)} and d = ${show(d)}`]],
          hint: `From the ${ord(p)} term to the ${ord(q)} term, you add the common difference ${q - p} times.`,
          award: t => typedIs(t[1], d) ? 2 : 0 }] }],
        w: [`~${q - p}d = ${show(tq)} − ${tp < 0 ? `(${show(tp)})` : tp} = ${show(tq - tp)}~, so ~d = ${show(d)}~`, `~a + ${p - 1} × ${d < 0 ? `(${show(d)})` : d} = ${show(tp)}~, so ~a = ${show(a)}~`, `**First term ${show(a)}, common difference ${show(d)}**`]
      };
    }),
    // Sum of the first n terms.
    () => tryQ(() => {
      const a = ri(-10, 20), d = nz(-5, 9), n = ri(12, 40), Sn = S(a, d, n);
      return {
        q: `The first term of an arithmetic series is ${show(a)}. The common difference is ${show(d)}.`,
        parts: [{ label: "", q: `Find the sum of the first ${n} terms of the series.`, steps: [{ ask: "", kind: "num", neg: true, ans: Sn, show: show(Sn),
          marks: [["M1", `for {${n}/2}(2 × ${show(a)} + ${n - 1} × ${d < 0 ? `(${show(d)})` : d})`], ["A1", `for ${show(Sn)}`]],
          hint: "Use Sₙ = {n/2}(2a + (n − 1)d)." }] }],
        w: [`~S = {${n}/2}(2 × ${a < 0 ? `(${show(a)})` : a} + ${n - 1} × ${d < 0 ? `(${show(d)})` : d})~`, `~= ${n / 2} × ${show(2 * a + (n - 1) * d)}~`, `**${show(Sn)}**`]
      };
    }),
    // Sum of a series given first and last terms.
    () => tryQ(() => {
      const a = ri(1, 15), d = ri(2, 9), n = ri(15, 60), L = a + (n - 1) * d, Sn = S(a, d, n);
      return {
        parts: [{ label: "", q: "Work out the sum of this arithmetic series.", line: `${a} + ${a + d} + ${a + 2 * d} + ${a + 3 * d} + … + ${L}`, steps: [{ ask: "", kind: "num", ans: Sn, show: show(Sn),
          marks: [["M1", `for the number of terms: (${L} − ${a}) ÷ ${d} + 1 = ${n}`], ["M1", `for {${n}/2}(${a} + ${L}) or {${n}/2}(2 × ${a} + ${n - 1} × ${d})`], ["A1", `for ${Sn}`]],
          hint: `First find how many terms there are. Then use Sₙ = {n/2}(first term + last term).`,
          award: t => typedIs(t[0], n) ? 1 : 0 }] }],
        w: [`Number of terms: ~(${L} − ${a}) ÷ ${d} + 1 = ${n}~`, `~S = {${n}/2}(${a} + ${L}) = ${half(n / 2)} × ${a + L}~`, `**${Sn}**`]
      };
    })
  ];

  /* ---------- Grade 7 ---------- */
  G[7] = [
    // Sum of multiples between two numbers.
    () => tryQ(() => {
      const k = ri(3, 13), A = ri(50, 200), B = A + ri(150, 600);
      const first = Math.ceil(A / k) * k, last = Math.floor(B / k) * k, n = (last - first) / k + 1, Sn = n * (first + last) / 2;
      if (first === A || last === B) return null;
      return {
        parts: [{ label: "", q: `Find the sum of all the multiples of ${k} between ${A} and ${B}.`, steps: [{ ask: "", kind: "num", ans: Sn, show: show(Sn),
          marks: [["B1", `for the first and last multiples: ${first} and ${last}`], ["M1", `for the number of terms: (${last} − ${first}) ÷ ${k} + 1 = ${n}`], ["M1", `for {${n}/2}(${first} + ${last})`], ["A1", `for ${Sn}`]],
          hint: `Find the first multiple of ${k} after ${A} and the last one before ${B}. These form an arithmetic series.` }] }],
        w: [`First multiple: ${first}. Last multiple: ${last}.`, `Number of terms: ~(${last} − ${first}) ÷ ${k} + 1 = ${n}~`, `~S = {${n}/2}(${first} + ${last})~`, `**${Sn}**`]
      };
    }),
    // Given first and nth term, find the sum.
    () => tryQ(() => {
      const a = ri(-8, 15), d = nz(-6, 9), n = ri(15, 40), L = a + (n - 1) * d, Sn = S(a, d, n);
      return {
        q: `The first term of an arithmetic series is ${show(a)}. The ${ord(n)} term of the series is ${show(L)}.`,
        parts: [{ label: "", q: `Find the sum of the first ${n} terms of the series.`, steps: [{ ask: "", kind: "num", neg: true, ans: Sn, show: show(Sn),
          marks: [["M1", `for {${n}/2}(${show(a)} + ${L < 0 ? `(${show(L)})` : L})`], ["A1", `for ${show(Sn)}`]],
          hint: "Sₙ = {n/2}(first term + last term)." }] }],
        w: [`~S = {${n}/2}(${show(a)} + ${L < 0 ? `(${show(L)})` : L})~`, `~= ${half(n / 2)} × ${show(a + L)}~`, `**${show(Sn)}**`]
      };
    }),
    // Which term of a quadratic sequence?
    () => tryQ(() => {
      const b = ri(-6, 8), c = ri(-10, 10), n = ri(8, 25), V = n * n + b * n + c;
      if (V <= 0 || n * n + b * n + c === c) return null;
      const other = -b - n;
      return {
        q: `The nth term of a sequence is  ~${quadN(1, b, c)}~`,
        parts: [{ label: "", q: `Which term of the sequence is equal to ${V}?`, steps: [{ ask: "", kind: "num", label: "n =", ans: n, show: `n = ${n}`,
          marks: [["M1", `for ${quadN(1, b, c)} = ${V}`], ["M1", `for solving ${quadN(1, b, c - V)} = 0, e.g. (n − ${n})(n ${other < 0 ? "+ " + -other : "− " + other}) = 0`], ["A1", `for ${n}`]],
          hint: `Solve ${quadN(1, b, c)} = ${V}. n must be a positive whole number.` }] }],
        w: [`~${quadN(1, b, c)} = ${V}~`, `~${quadN(1, b, c - V)} = 0~`, `~(n − ${n})(n ${other < 0 ? "+ " + -other : "− " + other}) = 0~`, `n must be positive, so **n = ${n}**`]
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  const quadNth = (A2s) => tryQ(() => {
    const a2 = pick(A2s), b = nz(-6, 6), c = ri(-8, 8);
    const terms = n => a2 * n * n / 2 + b * n + c;
    const t = [1, 2, 3, 4, 5].map(terms);
    if (t.some(v => !Number.isInteger(v)) || new Set(t).size < 5 || !b) return null;
    const A = a2 / 2, sh = quadN(A, b, c).replace(/^0\.5n²/, "{1/2}n²").replace(/^−0\.5n²/, "−{1/2}n²"), ans = asc(`${A}n^2+`, `${b}n+`, c);
    const d1 = [1, 2, 3, 4].map(i => t[i] - t[i - 1]);
    return {
      q: "Here are the first five terms of a quadratic sequence.", line: t.map(v => show(v)).join(",  "),
      parts: [{ label: "", q: "Find an expression, in terms of n, for the nth term of the sequence.", steps: [{ ask: "", kind: "expr", ans, show: sh,
        marks: [["M1", `for the second difference ${a2} leading to ${show(A)}n²`], ["M1", `for subtracting ${show(A)}n² from the terms: ${[1, 2, 3, 4, 5].map(n => show(t[n - 1] - A * n * n)).join(", ")}`], ["A1", `for ${sh}`]],
        hint: "Find the first and second differences. Half the second difference gives the number in front of n².",
        award: tt => { const P = X.poly(tt[0] || ""); return P && Math.abs((P.n2 || 0) - A) < 1e-9 ? 1 : 0; } }] }],
      w: [`First differences: ${d1.map(show).join(", ")}. Second difference: ${a2}, so start with ~${show(A)}n²~.`, `Terms − ${show(A)}n²: ${[1, 2, 3, 4, 5].map(n => show(t[n - 1] - A * n * n)).join(", ")} = ~${lin(b, c)}~`, `**${sh}**`]
    };
  });
  G[8] = [
    () => quadNth([2]),
    // Find the common difference from a sum.
    () => tryQ(() => {
      const a = ri(-5, 20), d = nz(-4, 8), n = ri(10, 30), Sn = S(a, d, n);
      return {
        q: `The first term of an arithmetic series is ${show(a)}. The sum of the first ${n} terms of the series is ${show(Sn)}.`,
        parts: [{ label: "", q: "Find the common difference of the series.", steps: [{ ask: "", kind: "num", neg: true, ans: d, show: show(d),
          marks: [["M1", `for {${n}/2}(2 × ${show(a)} + ${n - 1}d) = ${show(Sn)}`], ["M1", `for ${n / 2 % 1 ? `${n}(${2 * a} + ${n - 1}d) = ${2 * Sn}` : `${show(n / 2)}(${2 * a} + ${n - 1}d) = ${show(Sn)}`}, or ${n - 1}d = ${show(2 * Sn / n - 2 * a)}`], ["A1", `for ${show(d)}`]],
          hint: "Use Sₙ = {n/2}(2a + (n − 1)d) and solve for d." }] }],
        w: [`~${show(Sn)} = {${n}/2}(2 × ${a < 0 ? `(${show(a)})` : a} + ${n - 1}d)~`, `~${show(2 * Sn / n)} = ${2 * a} + ${n - 1}d~`, `~${n - 1}d = ${show(2 * Sn / n - 2 * a)}~`, `**d = ${show(d)}**`]
      };
    }),
    () => quadNth([1, 3, 4, 6, -2])
  ];

  /* ---------- Grade 9 ---------- */
  G[9] = [
    // Find n from a sum.
    () => tryQ(() => {
      const a = ri(1, 15), d = ri(2, 6), n = ri(8, 30), Sn = S(a, d, n);
      // n/2(2a + (n − 1)d) = Sn -> d n² + (2a − d) n − 2Sn = 0
      const B = 2 * a - d, C = -2 * Sn, other = C / (d * n);
      return {
        q: `The first term of an arithmetic series is ${a}. The common difference is ${d}. The sum of the first n terms of the series is ${Sn}.`,
        parts: [{ label: "", q: "Find the value of n.", steps: [{ ask: "", kind: "num", label: "n =", ans: n, show: `n = ${n}`,
          marks: [["M1", `for {n/2}(2 × ${a} + (n − 1) × ${d}) = ${Sn}`], ["M1", `for a correct quadratic, e.g. ${quadN(d, B, C)} = 0`], ["M1", "for solving their quadratic"], ["A1", `for n = ${n} (rejecting ${show(Math.round(other * 100) / 100)})`]] }] }],
        w: [`~{n/2}(${2 * a} + ${d}(n − 1)) = ${Sn}~`, `~n(${lin(d, 2 * a - d)}) = ${2 * Sn}~`, `~${quadN(d, B, C)} = 0~`, `Solving: n = ${n} or n = ${show(Math.round(other * 100) / 100)}. n is a positive whole number.`, `**n = ${n}**`]
      };
    }),
    // nth term from the sum formula.
    () => tryQ(() => {
      const p = nz(-4, 5), q = nz(-9, 9);
      const sh = lin(2 * p, q - p);
      if (!(q - p)) return null;
      return {
        q: `The sum of the first n terms of a sequence is  ~${alg([[p, "n²"], [q, "n"]])}~`,
        parts: [{ label: "", q: "Find an expression, in terms of n, for the nth term of the sequence.", steps: [{ ask: "", kind: "expr", ans: asc(`${2 * p}n+`, q - p), show: sh,
          marks: [["M1", `for Sₙ − Sₙ₋₁, or for finding the first two terms: ${show(p + q)} and ${show(3 * p + q)}`], ["M1", `for ${alg([[p, "n²"], [q, "n"]])} − (${p}(n − 1)² ${q < 0 ? "−" : "+"} ${Math.abs(q)}(n − 1))`.replace("(1(", "((").replace("(−1(", "(−("), ], ["A1", `for ${sh}`]],
          award: t => { const P = X.poly(t[0] || ""); return P && Math.abs((P.n1 || 0) - 2 * p) < 1e-9 ? 1 : 0; } }] }],
        w: [`nth term = ~Sₙ − Sₙ₋₁~`, `~= ${alg([[p, "n²"], [q, "n"]])} − [${p}(n − 1)² ${q < 0 ? "−" : "+"} ${Math.abs(q)}(n − 1)]~`, `~= ${alg([[p, "n²"], [q, "n"]])} − [${alg([[p, "n²"], [q - 2 * p, "n"], [p - q, ""]])}]~`, `**${sh}**`]
      };
    }),
    // Third term and sum -> a and d.
    () => tryQ(() => {
      const a = ri(-10, 20), d = nz(-5, 8), k = ri(3, 6), n = pick([10, 12, 16, 20]), tk = a + (k - 1) * d, Sn = S(a, d, n);
      const ord = { 3: "3rd", 4: "4th", 5: "5th", 6: "6th" }[k];
      return {
        q: `The ${ord} term of an arithmetic series is ${show(tk)}. The sum of the first ${n} terms of the series is ${show(Sn)}.`,
        parts: [{ label: "", q: "Find the first term and the common difference of the series.", steps: [{ ask: "",
          fields: [{ label: "First term", kind: "num", neg: true, ans: a }, { label: "Common difference", kind: "num", neg: true, ans: d }], show: `first term ${show(a)}, common difference ${show(d)}`,
          marks: [["M1", `for a + ${k - 1}d = ${show(tk)}`], ["M1", `for {${n}/2}(2a + ${n - 1}d) = ${show(Sn)}, i.e. ${2 * 1}a + ${n - 1}d = ${show(2 * Sn / n)}`], ["M1", "for solving the two equations simultaneously"], ["A1", `for a = ${show(a)} and d = ${show(d)}`]],
          award: t => typedIs(t[0], a) || typedIs(t[1], d) ? 3 : 0 }] }],
        w: [`~a + ${k - 1}d = ${show(tk)}~`, `~{${n}/2}(2a + ${n - 1}d) = ${show(Sn)}~, so ~2a + ${n - 1}d = ${show(2 * Sn / n)}~`, `Double the first: ~2a + ${2 * (k - 1)}d = ${show(2 * tk)}~. Subtract: ~${n - 1 - 2 * (k - 1)}d = ${show(2 * Sn / n - 2 * tk)}~`, `**First term ${show(a)}, common difference ${show(d)}**`]
      };
    })
  ];

  // Grades from the Maths Genie Edexcel IGCSE list (linear sequences 5, arithmetic series 6-7,
  // quadratic sequences and harder series 8-9) and where each type sits in the 4MA1 Higher papers.
  window.IGPRAC.sequences = { cat: "algebra", name: "Sequences and series", blurb: "nth terms, arithmetic series and quadratic sequences", grades: G };
})();
