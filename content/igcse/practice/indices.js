// IGCSE grade practice: Indices, surds and standard form. Original questions in the style of Edexcel 4MA1 Higher.
// Format: see content/igcse/practice.js.
(() => {
  const { ri, pick, show, gcd, fr } = window.PR;
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const X = window.IGX;
  const sup = n => [...String(n)].map(c => c === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]).join("");
  const sf = (m, e) => `${show(m)} × 10${sup(e)}`;
  const r6 = v => Math.round(v * 1e6) / 1e6;
  const norm = v => { const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9); return [r6(v / 10 ** e), e]; };
  const sqFree = n => { for (let d = 2; d * d <= n; d++) if (n % (d * d) === 0) return false; return n > 1; };
  const simpRoot = n => { let k = 1, m = n; for (let d = 2; d * d <= m; d++) while (m % (d * d) === 0) { m /= d * d; k *= d; } return [k, m]; };
  const surd = (k, s) => s === 1 ? show(k) : `${k === 1 ? "" : k === -1 ? "−" : show(k)}√${s}`;
  // p + q√s, written neatly, and the same typed.
  const pq = (p, q, s) => p === 0 ? surd(q, s) : `${show(p)} ${q < 0 ? "−" : "+"} ${surd(Math.abs(q), s)}`;
  const pqT = (p, q, s) => `${p}${q < 0 ? "-" : "+"}${Math.abs(q)}√${s}`;
  const stdf = (m, e) => ({ kind: "stdf", ans: [m, e], t: `${m}x10^${e}`, show: sf(m, e) });
  // A single algebraic term like 16x¹²y⁸ -> { c, x, y } (for part marks).
  const term = t => { const P = X.poly(String(t || "").replace(/([a-z])([23])(?![\d.])/gi, "$1^$2")); if (!P) return null; const ks = Object.keys(P); if (ks.length !== 1) return null; const m = {}; (ks[0].match(/[a-z]\d+/g) || []).forEach(p => m[p[0]] = +p.slice(1)); return { c: P[ks[0]], ...m }; };
  const partsRight = (t, want) => { const g = term(t); return g ? Object.keys(want).filter(k => Math.abs((g[k] || 0) - want[k]) < 1e-9).length : 0; };

  const triSvg = (a, b) => `<svg class="dg" viewBox="0 0 300 190" role="img" aria-label="A right-angled triangle with shorter sides ${a} and ${b}" style="max-width:300px">
    <path d="M40 160 L240 160 L40 30 Z" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M40 146 h14 v14" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="140" y="182" text-anchor="middle" font-size="16">${a}</text>
    <text x="32" y="100" text-anchor="end" font-size="16">${b}</text></svg>`;

  const G = {};

  /* ---------- Grade 5 ---------- */
  G[5] = [
    // Multiply or divide in standard form.
    () => tryQ(() => {
      const div = Math.random() < 0.5, b = ri(11, 99) / 10, m = ri(-6, 9), n = ri(-6, 9);
      let a, res;
      if (div) { const c = ri(11, 99) / 10; a = r6(c * b); if (a >= 10 || (a * 100) % 1 > 1e-6) return null; res = norm(a / b * 10 ** (m - n)); res = [r6(c), m - n]; }
      else { a = ri(11, 99) / 10; res = norm(a * b); res = [res[0], res[1] + m + n]; }
      const [M, E] = res;
      return {
        parts: [{ label: "", q: `Work out  ~(${sf(a, m)}) ${div ? "÷" : "×"} (${sf(b, n)})~  Give your answer in standard form.`, steps: [{ ask: "", ...stdf(M, E),
          marks: [["M1", div ? `for ${show(a)} ÷ ${show(b)} = ${show(r6(a / b))} or for 10${sup(m)} ÷ 10${sup(n)} = 10${sup(m - n)}` : `for ${show(a)} × ${show(b)} = ${show(r6(a * b))} or for 10${sup(m)} × 10${sup(n)} = 10${sup(m + n)}`], ["A1", `for ${sf(M, E)}`]],
          hint: div ? "Divide the numbers, then subtract the powers of 10." : "Multiply the numbers, then add the powers of 10. Check the first number is between 1 and 10." }] }],
        w: div ? [`~${show(a)} ÷ ${show(b)} = ${show(r6(a / b))}~`, `~10${sup(m)} ÷ 10${sup(n)} = 10${sup(m - n)}~`, `**${sf(M, E)}**`]
          : [`~${show(a)} × ${show(b)} = ${show(r6(a * b))}~`, `~10${sup(m)} × 10${sup(n)} = 10${sup(m + n)}~`, `~${show(r6(a * b))} × 10${sup(m + n)}~ = **${sf(M, E)}**`]
      };
    }),
    // Standard form in context.
    () => tryQ(() => {
      const a = ri(11, 99) / 10, m = ri(6, 11), h = ri(2, 9), secs = 3600 * h;
      const [M, E0] = norm(a * secs), E = E0 + m;
      return {
        q: `A computer can carry out ${sf(a, m)} calculations every second.`,
        parts: [{ label: "", q: `Work out how many calculations the computer can carry out in ${h} hours. Give your answer in standard form.`, steps: [{ ask: "", ...stdf(M, E),
          marks: [["M1", `for the number of seconds: ${h} × 60 × 60 = ${secs}`], ["M1", `for ${sf(a, m)} × ${secs}`], ["A1", `for ${sf(M, E)}`]],
          hint: `How many seconds are there in ${h} hours?`,
          award: t => { const P = String(t[0] || "").replace(/\s/g, "").replace(/[×*x]10\^?\(?(-?\d+)\)?/, "e$1").replace(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/, ""); const v = parseFloat(P); return isFinite(v) && Math.abs(v - a * 10 ** m * 60 * h) / (a * 10 ** m * 60 * h) < 1e-6 ? 1 : 0; } }] }],
        w: [`${h} hours = ~${h} × 3600 = ${secs}~ seconds`, `~${sf(a, m)} × ${secs} = ${show(r6(a * secs))} × 10${sup(m)}~`, `**${sf(M, E)}**`]
      };
    }),
    // Laws of indices.
    () => tryQ(() => {
      if (Math.random() < 0.5) {
        const k = ri(2, 5), n = ri(2, 4), p = ri(2, 6), q = ri(1, 5);
        if (k ** n > 625 || p === q) return null;
        const C = k ** n, sh = `${C}x${sup(p * n)}y${sup(q * n)}`;
        return {
          parts: [{ label: "", q: "Simplify fully", line: `(${k}x${sup(p)}y${q === 1 ? "" : sup(q)})${sup(n)}`, steps: [{ ask: "", kind: "expr", ans: `${C}x^${p * n}y^${q * n}`, show: sh,
            marks: [["B1", `for two of ${C}, x${sup(p * n)}, y${sup(q * n)} correct in a product`], ["B1", `for ${sh}`]],
            hint: `Raise each part to the power ${n}: ${k}${sup(n)}, (x${sup(p)})${sup(n)} and (y${q === 1 ? "" : sup(q)})${sup(n)}.`,
            award: t => partsRight(t[0], { c: C, x: p * n, y: q * n }) >= 2 ? 1 : 0 }] }],
          w: [`~${k}${sup(n)} = ${C}~,  ~(x${sup(p)})${sup(n)} = x${sup(p * n)}~,  ~(y${q === 1 ? "" : sup(q)})${sup(n)} = y${sup(q * n)}~`, `**${sh}**`]
        };
      }
      const a = ri(2, 8), b = ri(2, 6), c = pick([2, 3, 4, 6]), p = ri(2, 7), q = ri(2, 7), r = ri(1, 5), s = ri(1, 4);
      if ((a * b) % c || a * b / c === 1 || p + q - r < 1 || (r === 1 && Math.random() < 0.5)) return null;
      const C = a * b / c, ex = p + q - r, sh = `${C}x${ex === 1 ? "" : sup(ex)}y${s === 1 ? "" : sup(s)}`;
      return {
        parts: [{ label: "", q: "Simplify fully", line: `{${a}x${sup(p)} × ${b}x${sup(q)}y${s === 1 ? "" : sup(s)}/${c}x${r === 1 ? "" : sup(r)}}`, steps: [{ ask: "", kind: "expr", ans: `${C}x^${ex}y^${s}`, show: sh,
          marks: [["B1", `for two of ${C}, x${ex === 1 ? "" : sup(ex)}, y${s === 1 ? "" : sup(s)} correct in a product`], ["B1", `for ${sh}`]],
          hint: "Multiply the numbers and add the powers of x on the top. Then divide by the bottom: divide the numbers and subtract the powers.",
          award: t => partsRight(t[0], { c: C, x: ex, y: s }) >= 2 ? 1 : 0 }] }],
        w: [`Top: ~${a * b}x${sup(p + q)}y${s === 1 ? "" : sup(s)}~`, `~${a * b} ÷ ${c} = ${C}~,  ~x${sup(p + q)} ÷ x${r === 1 ? "" : sup(r)} = x${ex === 1 ? "" : sup(ex)}~`, `**${sh}**`]
      };
    })
  ];

  /* ---------- Grade 6 ---------- */
  const rootName = q => q === 2 ? "square root" : q === 3 ? "cube root" : "fourth root";
  G[6] = [
    // Fractional and negative indices.
    () => tryQ(() => {
      const q = pick([2, 3, 3, 4]), r = ri(2, q === 2 ? 12 : q === 3 ? 5 : 3), p = ri(1, 3), neg = Math.random() < 0.7;
      if (p % q === 0 || gcd(p, q) !== 1 || r ** p > 1000) return null;
      const base = r ** q, v = r ** p, ex = `${neg ? "−" : ""}${p === 1 && !neg ? "" : ""}${p}/${q}`;
      const ans = neg ? [1, v] : [v, 1], sh = neg ? fr(1, v) : show(v);
      return {
        parts: [{ label: "", q: "Find the value of", line: `${base}^{${ex}}`, steps: [{ ask: "", kind: "frac", ans, t: neg ? `1/${v}` : String(v), show: sh, label: "Answer",
          marks: [["M1", `for the ${rootName(q)} of ${base} (= ${r})${neg ? ", or for the reciprocal 1/" + base + "^{" + p + "/" + q + "}" : ""}`], ["A1", `for ${neg ? `1/${v}` : v}`]],
          hint: `The bottom of the power means a ${rootName(q)}. ${p > 1 ? `The top, ${p}, means a power of ${p}. ` : ""}${neg ? "The minus sign means 1 over." : ""}` }] }],
        w: [`~${rootName(q)} of ${base} = ${r}~`, p > 1 ? `~${r}${sup(p)} = ${v}~` : "", neg ? `The negative power gives 1 over: **${sh}**` : `**${sh}**`].filter(Boolean)
      };
    }),
    // Find n with powers of the same base.
    () => tryQ(() => {
      const B = pick([2, 3]), opts = B === 2 ? [4, 8, 16, 32] : [9, 27, 81];
      const [b1, b2, b3] = [pick(opts), pick(opts), pick(opts)], x = ri(2, 5), y = ri(1, 4), z = ri(1, 3);
      const lg = v => Math.round(Math.log(v) / Math.log(B));
      const n = lg(b1) * x + lg(b2) * y - lg(b3) * z;
      if (n === 0 || b1 === b2 || b2 === b3 || b1 === b3) return null;
      return {
        parts: [{ label: "", q: "Find the value of n.", line: `${B}ⁿ = {${b1}${sup(x)} × ${b2}${y === 1 ? "" : sup(y)}/${b3}${z === 1 ? "" : sup(z)}}`, steps: [{ ask: "", kind: "num", neg: true, label: "n =", ans: n, show: `n = ${show(n)}`,
          marks: [["M1", `for writing the numbers as powers of ${B}, e.g. ${b1} = ${B}${sup(lg(b1))}`], ["A1", `for n = ${show(n)}`]],
          hint: `Write ${b1}, ${b2} and ${b3} as powers of ${B}.` }] }],
        w: [`~${b1}${sup(x)} = ${B}${sup(lg(b1) * x)}~,  ~${b2}${y === 1 ? "" : sup(y)} = ${B}${sup(lg(b2) * y)}~,  ~${b3}${z === 1 ? "" : sup(z)} = ${B}${sup(lg(b3) * z)}~`, `~${lg(b1) * x} + ${lg(b2) * y} − ${lg(b3) * z} = ${n}~`, `**n = ${show(n)}**`]
      };
    }),
    // Fractional power of a term.
    () => tryQ(() => {
      const q = pick([2, 3, 4]), p = ri(1, 3), k = ri(2, q === 2 ? 9 : q === 3 ? 4 : 3), m = ri(1, 4);
      if (p % q === 0 || gcd(p, q) !== 1 || k ** p > 500 || (p === 1 && q === 2 && Math.random() < 0.5)) return null;
      const C = k ** p, e = m * p, sh = `${C}x${e === 1 ? "" : sup(e)}`;
      return {
        parts: [{ label: "", q: "Simplify fully", line: `(${k ** q}x${sup(q * m)})^{${p}/${q}}`, steps: [{ ask: "", kind: "expr", ans: `${C}x^${e}`, show: sh,
          marks: [["M1", `for ${C} or x${e === 1 ? "" : sup(e)} in a product`], ["A1", `for ${sh}`]],
          hint: `Use each part separately: ${k ** q}^{${p}/${q}} and (x${sup(q * m)})^{${p}/${q}}.`,
          award: t => partsRight(t[0], { c: C, x: e }) >= 1 ? 1 : 0 }] }],
        w: [`~${k ** q}^{${p}/${q}} = ${k}${sup(p)} = ${C}~`, `~(x${sup(q * m)})^{${p}/${q}} = x${sup(e)}~`, `**${sh}**`]
      };
    })
  ];

  /* ---------- Grade 7 ---------- */
  const SQF = [2, 3, 5, 6, 7, 10, 11];
  G[7] = [
    // Simplify a sum of surds.
    () => tryQ(() => {
      const s = pick([2, 3, 5, 6, 7]), a = ri(1, 6), b = ri(1, 6), plus = Math.random() < 0.6;
      if (a === b || (a === 1 && b === 1)) return null;
      const k = plus ? a + b : a - b;
      if (k < 2 || a * a * s > 200 || b * b * s > 200) return null;
      const A = a * a * s, Bv = b * b * s, sh = surd(k, s);
      return {
        parts: [{ label: "", q: `Simplify fully  ~√${A} ${plus ? "+" : "−"} √${Bv}~`, steps: [{ ask: "", kind: "surd", ans: `${k}√${s}`, t: `${k}√${s}`, show: sh, label: "Answer",
          marks: [["M1", `for ${surd(a, s)} or ${surd(b, s)}`], ["A1", `for ${sh}`]],
          hint: `Find the largest square number that divides ${A}, and the same for ${Bv}.` }] }],
        w: [`~√${A} = √${a * a} × √${s} = ${surd(a, s)}~`, `~√${Bv} = ${surd(b, s)}~`, `**${sh}**`]
      };
    }),
    // Expand brackets with surds.
    () => tryQ(() => {
      const s = pick(SQF), a = ri(1, 7), c = ri(1, 7), e = pick([1, -1, 2, -2]), f = pick([1, -1]);
      // (a + f√s)(c + e√s) = (ac + f e s) + (a e + c f)√s
      const P = a * c + f * e * s, Q = a * e + c * f;
      if (!Q || !P) return null;
      const sh = pq(P, Q, s), br = (x, k) => `(${x} ${k < 0 ? "−" : "+"} ${surd(Math.abs(k), s)})`;
      return {
        parts: [{ label: "", q: `Expand and simplify  ~${br(a, f)}${br(c, e)}~  Give your answer in the form  a + b√${s}  where a and b are integers.`, steps: [{ ask: "", kind: "surd", terms: 2, ans: pqT(P, Q, s), t: pqT(P, Q, s), show: sh, label: "Answer",
          marks: [["M1", `for 4 terms with at least 3 correct: ${a * c}, ${surd(a * e, s)}, ${surd(c * f, s)}, ${show(f * e * s)}`], ["A1", `for ${sh}`]],
          hint: `Multiply each term in the first bracket by each term in the second. Remember √${s} × √${s} = ${s}.` }] }],
        w: [`~${a * c} ${a * e < 0 ? "−" : "+"} ${surd(Math.abs(a * e), s)} ${c * f < 0 ? "−" : "+"} ${surd(Math.abs(c * f), s)} ${f * e < 0 ? "−" : "+"} ${Math.abs(f * e * s)}~`, `**${sh}**`]
      };
    }),
    // Rationalise a/√b.
    () => tryQ(() => {
      const b = pick([2, 3, 5, 6, 7, 8, 12, 18, 20, 27, 50]), a = ri(2, 20), [k, s] = simpRoot(b);
      const num = a, den = k * s, g = gcd(num, den), N = num / g, D = den / g;
      if (D === 1 && N === 1) return null;
      const sh = D === 1 ? surd(N, s) : `{${surd(N, s)}/${D}}`, T = D === 1 ? `${N}√${s}` : `${N}√${s}/${D}`;
      return {
        parts: [{ label: "", q: "Rationalise the denominator and simplify fully.", line: `{${a}/√${b}}`, steps: [{ ask: "", kind: "surd", ans: T, t: T, show: sh, label: "Answer",
          marks: [["M1", `for multiplying the top and bottom by √${b}${k > 1 ? ` (or by √${s})` : ""}`], ["A1", `for ${D === 1 ? surd(N, s) : `${surd(N, s)}/${D}`}`]],
          hint: `Multiply the top and the bottom by √${b}.` }] }],
        w: [`~{${a}/√${b}} × {√${b}/√${b}} = {${a}√${b}/${b}}~`, k > 1 ? `~√${b} = ${k}√${s}~, so this is ~{${a * k}√${s}/${b}}~` : "", `**${sh}**`].filter(Boolean)
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  G[8] = [
    // Rationalise a/(b ± √c).
    () => tryQ(() => {
      const c = pick(SQF), b = ri(1, 6), sg = pick([1, -1]), d = b * b - c;
      if (!d || Math.abs(d) > 9) return null;
      const a = d * ri(1, 4) * pick([1, 1, -1]);
      if (a <= 0) return null;
      const P = a / d * b, Q = -sg * a / d;
      const sh = pq(P, Q, c);
      return {
        parts: [{ label: "", q: `Rationalise the denominator of  ~{${a}/${b} ${sg > 0 ? "+" : "−"} √${c}}~  Give your answer in the form  p + q√${c}  where p and q are integers.`, steps: [{ ask: "", kind: "surd", terms: 2, ans: pqT(P, Q, c), t: pqT(P, Q, c), show: sh, label: "Answer",
          marks: [["M1", `for multiplying the top and bottom by ${b} ${sg > 0 ? "−" : "+"} √${c}`], ["M1", `for the denominator ${b * b} − ${c} = ${d}`], ["A1", `for ${sh}`]],
          hint: `Multiply the top and the bottom by ${b} ${sg > 0 ? "−" : "+"} √${c}. The bottom becomes a whole number.` }] }],
        w: [`~{${a}(${b} ${sg > 0 ? "−" : "+"} √${c})/(${b} ${sg > 0 ? "+" : "−"} √${c})(${b} ${sg > 0 ? "−" : "+"} √${c})}~`, `Bottom: ~${b * b} − ${c} = ${d}~`, `~{${a}(${b} ${sg > 0 ? "−" : "+"} √${c})/${d}}~`, `**${sh}**`]
      };
    }),
    // Index equation.
    () => tryQ(() => {
      const B = pick([2, 3]), opts = B === 2 ? [[2, 4], [2, 8], [4, 8], [8, 16], [4, 32]] : [[3, 9], [9, 27], [3, 27], [27, 81]];
      const [p1, p2] = pick(opts), lg = v => Math.round(Math.log(v) / Math.log(B)), u = lg(p1), v = lg(p2);
      const al = ri(1, 4), be = ri(-5, 5), ga = ri(1, 3), x = ri(-4, 6);
      // u(αx + β) = v(γx + δ)  ->  choose δ to make x work
      const top = u * (al * x + be);
      if (top % v) return null;
      const de = top / v - ga * x;
      if (u * al === v * ga || Math.abs(de) > 9) return null;
      const lin = (a, b) => `${a === 1 ? "" : a}x${b ? (b < 0 ? " − " : " + ") + Math.abs(b) : ""}`;
      return {
        parts: [{ label: "", q: "Solve", line: `${p1}^{${lin(al, be)}} = ${p2}^{${lin(ga, de)}}`, steps: [{ ask: "", kind: "num", neg: true, label: "x =", ans: x, show: `x = ${show(x)}`,
          marks: [["M1", `for writing both sides as powers of ${B}: ${B}^{${u === 1 ? "" : u}(${lin(al, be)})} = ${B}^{${v}(${lin(ga, de)})}`], ["M1", `for ${u}(${lin(al, be)}) = ${v}(${lin(ga, de)})`], ["A1", `for x = ${show(x)}`]],
          hint: `Write ${p1} and ${p2} as powers of ${B}. Then the powers must be equal.` }] }],
        w: [`~${p1} = ${B}${sup(u)}~ and ~${p2} = ${B}${sup(v)}~`, `~${u}(${lin(al, be)}) = ${v}(${lin(ga, de)})~`, `~${u * al}x ${u * be < 0 ? "−" : "+"} ${Math.abs(u * be)} = ${v * ga}x ${v * de < 0 ? "−" : "+"} ${Math.abs(v * de)}~`, `**x = ${show(x)}**`]
      };
    }),
    // Standard form with an addition, then a division.
    () => tryQ(() => {
      const a = ri(11, 99) / 10, m = ri(4, 9), b = ri(11, 99) / 10, n = m - ri(1, 2), c = ri(11, 49) / 10, p = ri(-4, 3);
      const top = a * 10 ** m + b * 10 ** n, v = top / (c * 10 ** p);
      const [M0, E] = norm(v), M = Math.round(M0 * 100) / 100;
      if (Math.abs((M0 * 1000) % 10 - 5) < 0.2 || M >= 10) return null;
      const [tm, te] = norm(top);
      return {
        parts: [{ label: "", q: `Work out  ~{${sf(a, m)} + ${sf(b, n)}/${sf(c, p)}}~  Give your answer in standard form correct to 3 significant figures.`, steps: [{ ask: "", ...stdf(M, E),
          marks: [["M1", `for the top: ${sf(tm, te)} (or ${show(r6(top))})`], ["M1", `for dividing their top by ${sf(c, p)}`], ["A1", `for ${sf(M, E)}`]],
          hint: `Write both numbers on the top as ordinary numbers (or with the same power of 10) before you add.` }] }],
        w: [`Top: ~${show(r6(top))} = ${sf(tm, te)}~`, `~${sf(tm, te)} ÷ ${sf(c, p)} = ${show(r6(M0))} × 10${sup(E)}~`, `**${sf(M, E)}**`]
      };
    })
  ];

  /* ---------- Grade 9 ---------- */
  G[9] = [
    // Rationalise (a + √s)/(c − √s).
    () => tryQ(() => {
      const s = pick(SQF), a = ri(1, 9), c = ri(1, 6), d = c * c - s;
      if (!d) return null;
      const P = (a * c + s) / d, Q = (a + c) / d;
      if (!Number.isInteger(P) || !Number.isInteger(Q) || !P || !Q) return null;
      const sh = pq(P, Q, s);
      return {
        parts: [{ label: "", q: `Write  ~{${a} + √${s}/${c} − √${s}}~  in the form  p + q√${s}  where p and q are integers.`, steps: [{ ask: "", kind: "surd", terms: 2, ans: pqT(P, Q, s), t: pqT(P, Q, s), show: sh, label: "Answer",
          marks: [["M1", `for multiplying the top and bottom by ${c} + √${s}`], ["M1", `for expanding the top: ${a * c} + ${surd(a, s)} + ${surd(c, s)} + ${s}, or the bottom: ${c * c} − ${s} = ${d}`], ["A1", `for ${sh}`]] }] }],
        w: [`~{(${a} + √${s})(${c} + √${s})/(${c} − √${s})(${c} + √${s})}~`, `Top: ~${a * c} + ${surd(a, s)} + ${surd(c, s)} + ${s} = ${a * c + s} + ${surd(a + c, s)}~`, `Bottom: ~${c * c} − ${s} = ${d}~`, `**${sh}**`]
      };
    }),
    // Fraction to a negative fractional power.
    () => tryQ(() => {
      const n = pick([2, 3]), r1 = ri(2, n === 2 ? 9 : 5), r2 = ri(2, n === 2 ? 9 : 5), m = ri(1, 3);
      if (r1 === r2 || gcd(r1, r2) !== 1 || m % n === 0 || (r1 ** m) > 400 || (r2 ** m) > 400) return null;
      const P = r1 ** n, Q = r2 ** n, A = [r2 ** m, r1 ** m];
      return {
        parts: [{ label: "", q: "Find the value of", line: `({${P}/${Q}})^{−${m}/${n}}`, steps: [{ ask: "", kind: "frac", ans: A, t: `${A[0]}/${A[1]}`, show: fr(A[0], A[1]), label: "Answer",
          marks: [["M1", `for the reciprocal ${Q}/${P}, or for the ${rootName(n)} ${r1}/${r2}`], ["M1", `for ${m > 1 ? `(${r2}/${r1})${sup(m)}` : `${r2}/${r1}`}, or a fully correct method`], ["A1", `for ${A[0]}/${A[1]}`]] }] }],
        w: [`Negative power: turn it upside down: ~({${Q}/${P}})^{${m}/${n}}~`, `${rootName(n)[0].toUpperCase() + rootName(n).slice(1)}: ~{${r2}/${r1}}~`, m > 1 ? `~({${r2}/${r1}})${sup(m)} = ${fr(A[0], A[1])}~` : "", `**${fr(A[0], A[1])}**`].filter(Boolean)
      };
    }),
    // Surds in a right-angled triangle.
    () => tryQ(() => {
      const a = ri(2, 8), b = pick(SQF);
      if (b >= a * a) return null;
      const H = 2 * a * a + 2 * b, [k, m] = simpRoot(H);
      if (k === 1 || m === 1) return null;
      const sh = surd(k, m);
      return {
        q: "The diagram shows a right-angled triangle. All measurements are in centimetres.",
        svg: triSvg(`${a} + √${b}`, `${a} − √${b}`),
        parts: [{ label: "", q: "Work out the length of the hypotenuse. Give your answer in the form  k√m  where k and m are integers and m is as small as possible.", steps: [{ ask: "", kind: "surd", ans: `${k}√${m}`, t: `${k}√${m}`, show: `${sh} cm`, label: "Answer", unit: "cm",
          marks: [["M1", `for squaring one bracket correctly, e.g. (${a} + √${b})² = ${a * a + b} + ${surd(2 * a, b)}`], ["M1", `for adding: ${a * a + b} + ${surd(2 * a, b)} + ${a * a + b} − ${surd(2 * a, b)} = ${H}`], ["A1", `for ${sh}`]] }] }],
        w: [`~(${a} + √${b})² = ${a * a + b} + ${surd(2 * a, b)}~`, `~(${a} − √${b})² = ${a * a + b} − ${surd(2 * a, b)}~`, `Add: ~${H}~, so the hypotenuse is ~√${H}~`, `**${sh} cm**`]
      };
    })
  ];

  // Grades from the Maths Genie Edexcel IGCSE list (standard form 5, fractional and negative indices 6, surds 7,
  // harder surds and index equations 8-9) and where each type sits in the 4MA1 Higher papers.
  window.IGPRAC.indices = { cat: "number", name: "Indices, surds and standard form", blurb: "Laws of indices, fractional and negative powers, surds and standard form", grades: G };
})();
