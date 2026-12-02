// IGCSE grade practice: Direct and inverse proportion. Original questions in the style of Edexcel 4MA1 Higher.
// Proportion starts at grade 6 (Maths Genie list), so there are no grade 5 questions.
// Format: see content/igcse/practice.js.
(() => {
  const { ri, pick, show } = window.PR;
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const X = window.IGX;
  const r6 = v => Math.round(v * 1e6) / 1e6;
  const isNice = v => Math.abs(v * 100 - Math.round(v * 100)) < 1e-6;   // at most 2 decimal places
  const typedIs = (t, v) => { const g = X.num(String(t || "")); return g && Math.abs(g.v - v) < 1e-6; };
  const kStr = k => show(r6(k));

  const G = {};

  /* ---------- Grade 6 ---------- */
  G[6] = [
    // y ∝ x
    () => tryQ(() => {
      const k = pick([1.5, 2, 2.5, 3, 4, 0.4, 0.6, 1.2, 3.5]), a = ri(2, 20), c = ri(2, 40);
      if (a === c) return null;
      const b = r6(k * a), y = r6(k * c);
      if (!isNice(b) || !isNice(y)) return null;
      return {
        q: `y is directly proportional to x. When x = ${a}, y = ${show(b)}`,
        parts: [{ label: "", q: `Find the value of y when x = ${c}`, steps: [{ ask: "", kind: "num", label: "y =", ans: y, show: `y = ${show(y)}`,
          marks: [["M1", "for y = kx"], ["M1", `for k = ${kStr(k)}`], ["A1", `for ${show(y)}`]],
          hint: `Write y = kx and use x = ${a}, y = ${show(b)} to find k.`,
          award: t => typedIs(t[0], k) ? 2 : 0 }] }],
        w: [`~y = kx~`, `~${show(b)} = k × ${a}~, so ~k = ${kStr(k)}~`, `~y = ${kStr(k)} × ${c}~`, `**y = ${show(y)}**`]
      };
    }),
    // y ∝ 1/x
    () => tryQ(() => {
      const a = ri(2, 12), b = ri(2, 30), k = a * b, c = pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24, 25, 40]);
      const x = r6(k / c);
      if (c === b || !isNice(x)) return null;
      return {
        q: `y is inversely proportional to x. When x = ${a}, y = ${b}`,
        parts: [{ label: "", q: `Find the value of x when y = ${c}`, steps: [{ ask: "", kind: "num", label: "x =", ans: x, show: `x = ${show(x)}`,
          marks: [["M1", "for y = k/x"], ["M1", `for k = ${k}`], ["A1", `for ${show(x)}`]],
          hint: `Write y = {k/x} and use x = ${a}, y = ${b} to find k.`,
          award: t => typedIs(t[0], k) ? 2 : 0 }] }],
        w: [`~y = {k/x}~`, `~${b} = {k/${a}}~, so ~k = ${k}~`, `~${c} = {${k}/x}~, so ~x = {${k}/${c}}~`, `**x = ${show(x)}**`]
      };
    }),
    // y ∝ x²
    () => tryQ(() => {
      const k = pick([0.5, 1.5, 2, 2.5, 3, 4, 5, 0.2, 0.8]), a = ri(2, 10), c = ri(2, 12);
      if (a === c) return null;
      const b = r6(k * a * a), y = r6(k * c * c);
      if (!isNice(b) || !isNice(y)) return null;
      return {
        q: `y is directly proportional to x². When x = ${a}, y = ${show(b)}`,
        parts: [{ label: "", q: `Find the value of y when x = ${c}`, steps: [{ ask: "", kind: "num", label: "y =", ans: y, show: `y = ${show(y)}`,
          marks: [["M1", "for y = kx²"], ["M1", `for k = ${kStr(k)}`], ["A1", `for ${show(y)}`]],
          hint: `Write y = kx² and use x = ${a}, y = ${show(b)} to find k.`,
          award: t => typedIs(t[0], k) ? 2 : 0 }] }],
        w: [`~y = kx²~`, `~${show(b)} = k × ${a}²~, so ~k = ${kStr(k)}~`, `~y = ${kStr(k)} × ${c}²~`, `**y = ${show(y)}**`]
      };
    })
  ];

  /* ---------- Grade 7 ---------- */
  G[7] = [
    // y ∝ √x: formula, then x.
    () => tryQ(() => {
      const k = ri(2, 12), a = pick([4, 9, 16, 25, 36, 49, 64, 81, 100]), m = ri(2, 12), c = k * m;
      if (m * m === a) return null;
      const b = k * Math.sqrt(a), x = m * m;
      return {
        q: `y is directly proportional to the square root of x. When x = ${a}, y = ${b}`,
        parts: [
          { label: "(a)", q: "Find a formula for y in terms of x.", steps: [{ ask: "", kind: "formula", v: "y", label: "y =", ans: `${k}*√x`, t: `${k}√x`, show: `y = ${k}√x`,
            marks: [["M1", "for y = k√x"], ["A1", `for y = ${k}√x`]],
            hint: `Write y = k√x and use x = ${a}, y = ${b} to find k.` }] },
          { label: "(b)", q: `Find the value of x when y = ${c}`, steps: [{ ask: "", kind: "num", label: "x =", ans: x, show: `x = ${x}`,
            marks: [["M1", `for ${c} = ${k}√x`], ["A1", `for ${x}`]],
            hint: `${c} = ${k}√x. Find √x first, then square it.`,
            award: t => typedIs(t[0], m) ? 1 : 0 }] }
        ],
        w: [`(a) ~y = k√x~, ~${b} = k × √${a} = k × ${Math.sqrt(a)}~, so ~k = ${k}~`, `**y = ${k}√x**`, `(b) ~${c} = ${k}√x~, so ~√x = ${m}~`, `**x = ${x}**`]
      };
    }),
    // F ∝ 1/d²
    () => tryQ(() => {
      const a = ri(2, 10), dAns = ri(2, 20), F0 = ri(1, 40), k = F0 * a * a;
      if (dAns === a || k % (dAns * dAns)) return null;
      const F = k / (dAns * dAns);
      return {
        q: `F is inversely proportional to the square of d. When d = ${a}, F = ${F0}`,
        parts: [{ label: "", q: `Find the positive value of d when F = ${F}`, steps: [{ ask: "", kind: "num", label: "d =", ans: dAns, show: `d = ${dAns}`,
          marks: [["M1", "for F = k/d²"], ["M1", `for k = ${k}`], ["A1", `for ${dAns}`]],
          hint: `Write F = {k/d²} and use d = ${a}, F = ${F0} to find k.`,
          award: t => typedIs(t[0], k) || typedIs(t[0], dAns * dAns) ? 2 : 0 }] }],
        w: [`~F = {k/d²}~`, `~${F0} = {k/${a * a}}~, so ~k = ${k}~`, `~${F} = {${k}/d²}~, so ~d² = ${dAns * dAns}~`, `**d = ${dAns}**`]
      };
    }),
    // Context: mass ∝ radius³.
    () => tryQ(() => {
      const r1 = ri(2, 5), r2 = ri(2, 8), k = pick([2.5, 4, 7.5, 8, 10, 12.5, 20]);
      if (r1 === r2) return null;
      const m1 = r6(k * r1 ** 3), m2 = r6(k * r2 ** 3);
      if (!isNice(m1) || !isNice(m2)) return null;
      const obj = pick([["ball bearing", "metal"], ["paperweight", "glass"]]);
      return {
        q: `The mass, M grams, of a ${obj[1]} ${obj[0]} is directly proportional to the cube of its radius, r cm. A ${obj[0]} with radius ${r1} cm has a mass of ${show(m1)} g.`,
        parts: [{ label: "", q: `Work out the mass of a ${obj[0]} with radius ${r2} cm.`, steps: [{ ask: "", kind: "num", ans: m2, unit: "g", show: `${show(m2)} g`,
          marks: [["M1", "for M = kr³"], ["M1", `for k = ${kStr(k)}`], ["A1", `for ${show(m2)}`]],
          hint: `Write M = kr³ and use the ${obj[0]} you know about to find k.`,
          award: t => typedIs(t[0], k) ? 2 : 0 }] }],
        w: [`~M = kr³~`, `~${show(m1)} = k × ${r1}³ = ${r1 ** 3}k~, so ~k = ${kStr(k)}~`, `~M = ${kStr(k)} × ${r2}³~`, `**${show(m2)} g**`]
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  G[8] = [
    // Percentage change with y ∝ xⁿ.
    () => tryQ(() => {
      const n = pick([2, 3]), p = pick([10, 20, 30, 50]), A = r6(((1 + p / 100) ** n - 1) * 100);
      return {
        q: `y is directly proportional to x${n === 2 ? "²" : "³"}. x is increased by ${p}%.`,
        parts: [{ label: "", q: "Work out the percentage increase in y.", steps: [{ ask: "", kind: "num", ans: A, unit: "%", show: `${show(A)}%`,
          marks: [["M1", `for ${show(1 + p / 100)}${n === 2 ? "²" : "³"} (= ${show(r6((1 + p / 100) ** n))})`], ["A1", `for ${show(A)}%`]],
          hint: `When x is multiplied by ${show(1 + p / 100)}, y is multiplied by ${show(1 + p / 100)}${n === 2 ? "²" : "³"}.`,
          award: t => typedIs(t[0], r6((1 + p / 100) ** n)) || typedIs(t[0], r6((1 + p / 100) ** n * 100)) ? 1 : 0 }] }],
        w: [`~y = kx${n === 2 ? "²" : "³"}~. Multiply x by ${show(1 + p / 100)}:`, `~${show(1 + p / 100)}${n === 2 ? "²" : "³"} = ${show(r6((1 + p / 100) ** n))}~`, `**${show(A)}% increase**`]
      };
    }),
    // Two linked proportions.
    () => tryQ(() => {
      const A = pick([0.5, 2, 3, 4, 5]), B = pick([12, 18, 24, 30, 36, 48, 60]);
      const r0 = pick([2, 3, 4, 6]), q1 = ri(2, 6), r2 = pick([2, 3, 4, 5, 6, 8, 10, 12]);
      if (B % r0 || B % r2 || r0 === r2) return null;
      const q0 = B / r0, p1 = r6(A * q1 * q1), q2 = B / r2, p2 = r6(A * q2 * q2);
      if (!isNice(p1) || !isNice(p2) || q1 === q0) return null;
      return {
        q: `p is directly proportional to q². q is inversely proportional to r. When r = ${r0}, q = ${q0}. When q = ${q1}, p = ${show(p1)}`,
        parts: [{ label: "", q: `Find the value of p when r = ${r2}`, steps: [{ ask: "", kind: "num", label: "p =", ans: p2, show: `p = ${show(p2)}`,
          marks: [["M1", `for q = c/r with c = ${B}`], ["M1", `for p = kq² with k = ${kStr(A)}`], ["M1", `for q = ${B}/${r2} = ${q2}`], ["A1", `for ${show(p2)}`]],
          hint: `Find q when r = ${r2} first, using q = {c/r}. Then use p = kq².`,
          award: t => typedIs(t[0], q2) ? 2 : 0 }] }],
        w: [`~q = {c/r}~: ~${q0} = {c/${r0}}~, so ~c = ${B}~`, `~p = kq²~: ~${show(p1)} = k × ${q1}²~, so ~k = ${kStr(A)}~`, `When ~r = ${r2}~: ~q = {${B}/${r2}} = ${q2}~`, `~p = ${kStr(A)} × ${q2}² = ${show(p2)}~`, `**p = ${show(p2)}**`]
      };
    }),
    // y ∝ 1/√x: formula, then y.
    () => tryQ(() => {
      const k = ri(2, 30), a = pick([4, 9, 16, 25, 36, 64, 100]), x2 = pick([4, 9, 16, 25, 36, 49, 64, 81, 100, 144]);
      if (a === x2) return null;
      const b = r6(k / Math.sqrt(a)), y = r6(k / Math.sqrt(x2));
      if (!isNice(b) || !isNice(y)) return null;
      return {
        q: `y is inversely proportional to the square root of x. When x = ${a}, y = ${show(b)}`,
        parts: [
          { label: "(a)", q: "Find a formula for y in terms of x.", steps: [{ ask: "", kind: "formula", v: "y", label: "y =", ans: `${k}/√x`, t: `${k}/√x`, show: `y = {${k}/√x}`,
            marks: [["M1", "for y = k/√x"], ["A1", `for y = ${k}/√x`]],
            hint: `Write y = {k/√x} and use x = ${a}, y = ${show(b)} to find k.` }] },
          { label: "(b)", q: `Find the value of y when x = ${x2}`, steps: [{ ask: "", kind: "num", label: "y =", ans: y, show: `y = ${show(y)}`,
            marks: [["B1", `for ${show(y)} (follow through from their formula)`]],
            hint: `Put x = ${x2} into your formula. √${x2} = ${Math.sqrt(x2)}.` }] }
        ],
        w: [`(a) ~y = {k/√x}~: ~${show(b)} = {k/${Math.sqrt(a)}}~, so ~k = ${k}~`, `**y = {${k}/√x}**`, `(b) ~y = {${k}/√${x2}} = {${k}/${Math.sqrt(x2)}}~`, `**y = ${show(y)}**`]
      };
    })
  ];

  /* ---------- Grade 9 ---------- */
  G[9] = [
    // Percentage decrease with y ∝ 1/x².
    () => tryQ(() => {
      const p = pick([10, 20, 30, 50]), f = 1 / (1 + p / 100) ** 2, D = (1 - f) * 100, A = Math.round(D * 10) / 10;
      return {
        q: `y is inversely proportional to x². x is increased by ${p}%.`,
        parts: [{ label: "", q: "Work out the percentage decrease in y. Give your answer correct to 1 decimal place.", steps: [{ ask: "", kind: "num", dp: 1, ans: A, t: A.toFixed(1), unit: "%", show: `${A.toFixed(1)}%`,
          marks: [["M1", `for {1/${show(1 + p / 100)}²} (= ${f.toFixed(4)}…)`], ["M1", `for (1 − ${f.toFixed(4)}…) × 100`], ["A1", `for ${A.toFixed(1)}%`]] }] }],
        w: [`~y = {k/x²}~. Multiply x by ${show(1 + p / 100)}: y is multiplied by ~{1/${show(1 + p / 100)}²} = ${f.toFixed(5)}…~`, `~(1 − ${f.toFixed(5)}…) × 100 = ${D.toFixed(3)}…~`, `**${A.toFixed(1)}%**`]
      };
    }),
    // y ∝ 1/x²: when does y = x?
    () => tryQ(() => {
      const x0 = ri(2, 6), K = x0 ** 3, a = pick([1, 2, 3, 4, 5, 6, 8, 10]);
      if (a === x0) return null;
      const b = r6(K / (a * a));
      if (!isNice(b)) return null;
      return {
        q: `y is inversely proportional to x². When x = ${a}, y = ${show(b)}`,
        parts: [{ label: "", q: "Find the value of x for which y = x", steps: [{ ask: "", kind: "num", label: "x =", ans: x0, show: `x = ${x0}`,
          marks: [["M1", "for y = k/x²"], ["M1", `for k = ${K}`], ["M1", `for x = {${K}/x²}, so x³ = ${K}`], ["A1", `for ${x0}`]],
          award: t => typedIs(t[0], K) ? 2 : 0 }] }],
        w: [`~y = {k/x²}~: ~${show(b)} = {k/${a * a}}~, so ~k = ${K}~`, `Put ~y = x~: ~x = {${K}/x²}~, so ~x³ = ${K}~`, `**x = ${x0}**`]
      };
    }),
    // Working backwards from a percentage change.
    () => tryQ(() => {
      const p = pick([10, 20, 30, 50]), sq = Math.random() < 0.5;
      // sq: T ∝ √L, T up p% -> L up ((1+p)² − 1)%.  else: V ∝ r³, r up p% -> V up …; asked the other way round.
      if (sq) {
        const A = r6(((1 + p / 100) ** 2 - 1) * 100);
        return {
          q: `The time, T seconds, for one swing of a pendulum is directly proportional to the square root of its length, L cm. The length is changed so that T increases by ${p}%.`,
          parts: [{ label: "", q: "Work out the percentage increase in L.", steps: [{ ask: "", kind: "num", ans: A, unit: "%", show: `${show(A)}%`,
            marks: [["M1", `for T = k√L, so L is multiplied by ${show(1 + p / 100)}²`], ["M1", `for ${show(1 + p / 100)}² = ${show(r6((1 + p / 100) ** 2))}`], ["A1", `for ${show(A)}%`]] }] }],
          w: [`~T = k√L~, so ~L = {T²/k²}~`, `T is multiplied by ${show(1 + p / 100)}, so L is multiplied by ~${show(1 + p / 100)}² = ${show(r6((1 + p / 100) ** 2))}~`, `**${show(A)}% increase**`]
        };
      }
      const up = r6(((1 + p / 100) ** 3 - 1) * 100);
      return {
        q: `The volume, V cm³, of a balloon is directly proportional to the cube of its radius, r cm. The balloon is blown up so that its volume increases by ${show(up)}%.`,
        parts: [{ label: "", q: "Work out the percentage increase in r.", steps: [{ ask: "", kind: "num", ans: p, unit: "%", show: `${p}%`,
          marks: [["M1", `for V is multiplied by ${show(r6(1 + up / 100))}`], ["M1", `for the cube root: ∛${show(r6(1 + up / 100))} = ${show(1 + p / 100)}`], ["A1", `for ${p}%`]] }] }],
        w: [`V is multiplied by ~${show(r6(1 + up / 100))}~`, `~V = kr³~, so r is multiplied by ~∛${show(r6(1 + up / 100))} = ${show(1 + p / 100)}~`, `**${p}% increase**`]
      };
    })
  ];

  // Grades from the Maths Genie Edexcel IGCSE list (direct and inverse proportion 6, proportion with powers
  // and roots 7, harder proportion 8-9) and where each type sits in the 4MA1 Higher papers.
  window.IGPRAC.proportion = { cat: "number", name: "Direct and inverse proportion", blurb: "Proportion with squares, cubes and roots, and percentage changes", grades: G };
})();
