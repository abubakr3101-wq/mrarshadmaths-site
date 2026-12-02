// IGCSE grade practice: Equations, formulae and proof. Original questions in the style of Edexcel 4MA1 Higher.
// Format: see content/igcse/practice.js.
(() => {
  const { ri, pick, show, alg, gcd } = window.PR;
  const nz = (lo, hi) => { let v; do v = ri(lo, hi); while (!v); return v; };
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const X = window.IGX;
  const lin = (a, b, v = "x") => alg([[a, v], [b, ""]]);
  const sgn = p => (p < 0 ? "− " : "+ ") + Math.abs(p);
  const tm = (c, v) => (c < 0 ? "− " : "+ ") + (Math.abs(c) === 1 ? "" : Math.abs(c)) + v;   // + 3y, − y
  const bx = (p, v = "x") => `(${v} ${sgn(p)})`;               // (x + 3)
  const asc = s => s.replace(/\+-/g, "-").replace(/--/g, "+");  // typed form
  const two = (a1, b1, c1, a2, b2, c2) => `${alg([[a1, "x"], [b1, "y"]])} = ${show(c1)}     ${alg([[a2, "x"], [b2, "y"]])} = ${show(c2)}`;
  const xy = (x, y) => [{ label: "x =", kind: "num", neg: true, ans: x }, { label: "y =", kind: "num", neg: true, ans: y }];
  const oneRight = (x, y) => t => (X.num(t[0] || "") && Math.abs(X.num(t[0]).v - x) < 1e-9) || (X.num(t[1] || "") && Math.abs(X.num(t[1]).v - y) < 1e-9) ? 1 : 0;
  const SUBJ = ["x", "t", "p", "r", "m"], OTHER = ["y", "w", "k", "v", "h"];
  const letters = () => { const s = pick(SUBJ); let o; do o = pick(OTHER); while (o === s); return [s, o]; };

  /* ---------- Diagrams ---------- */
  const rectTri = (top, side, tri) => `<svg class="dg" viewBox="0 0 420 170" role="img" aria-label="A rectangle with sides ${top} and ${side}, and an equilateral triangle with sides ${tri}" style="max-width:420px">
    <rect x="20" y="40" width="190" height="90" fill="none" stroke="currentColor" stroke-width="2"/>
    <text x="115" y="30" text-anchor="middle" font-size="15">${top}</text>
    <text x="218" y="90" font-size="15">${side}</text>
    <path d="M280 140 L400 140 L340 36 Z" fill="none" stroke="currentColor" stroke-width="2"/>
    <text x="340" y="162" text-anchor="middle" font-size="15">${tri}</text>
    <path d="M305 92 l8 4 M367 92 l-8 4 M340 136 v8" stroke="currentColor" stroke-width="1.5"/></svg>`;

  const G = {};

  /* ---------- Grade 5 ---------- */
  G[5] = [
    // Simultaneous equations: one equation needs multiplying.
    () => tryQ(() => {
      const x = nz(-4, 7), y = nz(-5, 6), b2 = pick([1, -1, 2, -2]), k = pick([2, 3]) * pick([1, -1]), b1 = b2 * k, a1 = ri(1, 6), a2 = ri(1, 5);
      if (a1 * b2 - a2 * b1 === 0 || a1 === a2 * k) return null;
      const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y, same = Math.sign(b1) === Math.sign(b2 * k);
      const ans = `x = ${show(x)}, y = ${show(y)}`;
      return {
        q: "Solve the simultaneous equations. Show clear algebraic working.",
        line: two(a1, b1, c1, a2, b2, c2),
        parts: [{ label: "", steps: [{ ask: "", fields: xy(x, y), show: ans,
          marks: [["M1", `for a correct method to eliminate one variable, e.g. multiplying the second equation by ${Math.abs(k)} and ${same ? "subtracting" : "adding"}`], ["M1", "for substituting their value into one of the equations to find the other variable"], ["A1", `for ${ans}`]],
          hint: `Multiply the second equation by ${Math.abs(k)} so the y terms are the same size. Then ${same ? "subtract" : "add"} the equations.`,
          award: oneRight(x, y) }] }],
        w: [`Multiply the second equation by ${Math.abs(k)}: ~${alg([[a2 * Math.abs(k), "x"], [b2 * Math.abs(k), "y"]])} = ${show(c2 * Math.abs(k))}~`,
          `${same ? "Subtract" : "Add"}: ~${show(same ? a1 - a2 * Math.abs(k) : a1 + a2 * Math.abs(k))}x = ${show(same ? c1 - c2 * Math.abs(k) : c1 + c2 * Math.abs(k))}~, so ~x = ${show(x)}~`,
          `Substitute into ~${alg([[a2, "x"], [b2, "y"]])} = ${show(c2)}~: ~${alg([[b2, "y"]])} = ${show(c2 - a2 * x)}~, so ~y = ${show(y)}~`, `**${ans}**`]
      };
    }),
    // Change the subject of a formula.
    () => tryQ(() => {
      const [s, o] = letters(), a = ri(2, 9), b = ri(1, 12), c = ri(2, 9), T = ri(0, 2);
      if (gcd(a, c) !== 1) return null;
      let q, ans, sh, w, mk, hint;
      if (T === 0) {      // o = (a s + b)/c
        q = `${o} = {${a}${s} + ${b}/${c}}`; ans = `(${c}*${o}-${b})/${a}`; sh = `${s} = {${c}${o} − ${b}/${a}}`;
        mk = `for multiplying both sides by ${c}: ${c}${o} = ${a}${s} + ${b}`;
        w = [`~${c}${o} = ${a}${s} + ${b}~`, `~${c}${o} − ${b} = ${a}${s}~`, `**${sh}**`];
        hint = `Multiply both sides by ${c} first.`;
      } else if (T === 1) { // o = a(s − b)
        q = `${o} = ${a}(${s} − ${b})`; ans = `${o}/${a}+${b}`; sh = `${s} = {${o}/${a}} + ${b}`;
        mk = `for dividing both sides by ${a}, or for expanding: ${o} = ${a}${s} − ${a * b}`;
        w = [`~{${o}/${a}} = ${s} − ${b}~`, `**${sh}**  (or ~${s} = {${o} + ${a * b}/${a}}~)`];
        hint = `Divide both sides by ${a} first.`;
      } else {            // o = s/a − b
        q = `${o} = {${s}/${a}} − ${b}`; ans = `${a}*(${o}+${b})`; sh = `${s} = ${a}(${o} + ${b})`;
        mk = `for adding ${b} to both sides: ${o} + ${b} = {${s}/${a}}`;
        w = [`~${o} + ${b} = {${s}/${a}}~`, `**${sh}**  (or ~${s} = ${a}${o} + ${a * b}~)`];
        hint = `Add ${b} to both sides first.`;
      }
      return {
        parts: [{ label: "", q: `Make  ${s}  the subject of the formula`, line: q, steps: [{ ask: "", kind: "formula", v: s, ans, show: sh, label: `${s} =`,
          marks: [["M1", mk], ["A1", `for ${sh} or an equivalent formula`]], hint }] }],
        w
      };
    }),
    // Linear equation with fractions.
    () => tryQ(() => {
      const x = nz(-6, 12), b = ri(2, 6), d = ri(2, 6), a = nz(-9, 9), c = nz(-9, 9);
      if (b === d || (x + a) % b || (x - c) % d) return null;
      const e = (x + a) / b + (x - c) / d, L = b * d / gcd(b, d);
      return {
        parts: [{ label: "", q: "Solve the equation. Show clear algebraic working.", line: `{x ${sgn(a)}/${b}} + {x ${sgn(-c)}/${d}} = ${show(e)}`, steps: [{ ask: "", kind: "num", neg: true, label: "x =", ans: x, show: `x = ${show(x)}`,
          marks: [["M1", `for multiplying every term by ${L} (or ${b * d}), e.g. ${L / b}(x ${sgn(a)}) + ${L / d}(x ${sgn(-c)}) = ${show(e * L)}`], ["M1", `for expanding and collecting terms to get ${show(L / b + L / d)}x = ${show(e * L - (L / b) * a + (L / d) * c)}`], ["A1", `for x = ${show(x)}`]],
          hint: `Multiply every term by ${L} to clear the fractions.` }] }],
        w: [`Multiply every term by ${L}: ~${L / b}(x ${sgn(a)}) + ${L / d}(x ${sgn(-c)}) = ${show(e * L)}~`, `~${L / b === 1 ? "" : L / b}x ${sgn(L / b * a)} + ${L / d === 1 ? "" : L / d}x ${sgn(-L / d * c)} = ${show(e * L)}~`, `~${show(L / b + L / d)}x = ${show(e * L - (L / b) * a + (L / d) * c)}~`, `**x = ${show(x)}**`]
      };
    })
  ];

  /* ---------- Grade 6 ---------- */
  G[6] = [
    // Simultaneous equations: both need multiplying.
    () => tryQ(() => {
      const x = nz(-5, 8), y = nz(-5, 8);
      const a1 = ri(2, 7), b1 = nz(-7, 7), a2 = ri(2, 7), b2 = nz(-7, 7);
      if (Math.abs(b1) < 2 || Math.abs(b2) < 2 || a1 === a2 || Math.abs(b1) === Math.abs(b2)) return null;
      if (a1 % a2 === 0 || a2 % a1 === 0 || b1 % b2 === 0 || b2 % b1 === 0 || a1 * b2 - a2 * b1 === 0) return null;
      if (gcd(a1, b1) > 1 || gcd(a2, b2) > 1) return null;
      const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y, L = a1 * a2 / gcd(a1, a2);
      const m1 = L / a1, m2 = L / a2, Y = b1 * m1 - b2 * m2, C = c1 * m1 - c2 * m2;
      const ans = `x = ${show(x)}, y = ${show(y)}`;
      return {
        q: "Solve the simultaneous equations. Show clear algebraic working.",
        line: two(a1, b1, c1, a2, b2, c2),
        parts: [{ label: "", steps: [{ ask: "", fields: xy(x, y), show: ans,
          marks: [["M1", "for a correct method to eliminate one variable (multiplying both equations to make the coefficients of x or y the same, then adding or subtracting)"], ["M1", "for substituting their value into one of the equations to find the other variable"], ["A1", `for ${ans}`]],
          hint: `Multiply the first equation by ${m1} and the second by ${m2}, so both have ${L}x.`,
          award: oneRight(x, y) }] }],
        w: [`× ${m1}: ~${alg([[L, "x"], [b1 * m1, "y"]])} = ${show(c1 * m1)}~`, `× ${m2}: ~${alg([[L, "x"], [b2 * m2, "y"]])} = ${show(c2 * m2)}~`,
          `Subtract: ~${alg([[Y, "y"]])} = ${show(C)}~, so ~y = ${show(y)}~`, `Substitute: ~${a1}x ${sgn(b1 * y)} = ${show(c1)}~, so ~x = ${show(x)}~`, `**${ans}**`]
      };
    }),
    // Forming simultaneous equations from a context.
    () => tryQ(() => {
      const ctx = pick([
        { a: "adult ticket", c: "child ticket", A: "adult tickets", Cs: "child tickets", where: "a cinema", lo: 7, hi: 16, money: "£" },
        { a: "large coffee", c: "muffin", A: "large coffees", Cs: "muffins", where: "a café", lo: 3, hi: 6, money: "£" },
        { a: "notebook", c: "pen", A: "notebooks", Cs: "pens", where: "a shop", lo: 2, hi: 6, money: "£" }
      ]);
      const step = ctx.hi > 8 ? 0.5 : 0.25;
      const A = ri(ctx.lo / step, ctx.hi / step) * step, C = ri(1 / step, (A - 0.5) / step) * step;
      const p = ri(1, 5), q = ri(1, 6), r = ri(1, 5), s = ri(1, 6);
      if (p * s - q * r === 0 || p === r || q === s || C >= A) return null;
      const T1 = p * A + q * C, T2 = r * A + s * C, m = v => "£" + v.toFixed(2);
      return {
        q: `At ${ctx.where}, ${p} ${p === 1 ? ctx.a : ctx.A} and ${q} ${q === 1 ? ctx.c : ctx.Cs} cost ${m(T1)} in total. ${r} ${r === 1 ? ctx.a : ctx.A} and ${s} ${s === 1 ? ctx.c : ctx.Cs} cost ${m(T2)} in total.`,
        parts: [{ label: "", q: `Work out the cost of one ${ctx.a} and the cost of one ${ctx.c}.`, steps: [{ ask: "",
          fields: [{ label: `One ${ctx.a}`, pre: "£", kind: "num", ans: A }, { label: `One ${ctx.c}`, pre: "£", kind: "num", ans: C }], show: `${ctx.a} ${m(A)}, ${ctx.c} ${m(C)}`,
          marks: [["M1", `for forming two equations, e.g. ${p}a + ${q}c = ${T1.toFixed(2)} and ${r}a + ${s}c = ${T2.toFixed(2)}`], ["M1", "for a correct method to eliminate one variable"], ["A1", `for ${ctx.a} ${m(A)} and ${ctx.c} ${m(C)}`]],
          hint: `Let a be the cost of one ${ctx.a} and c the cost of one ${ctx.c}. Write an equation for each sentence.`,
          award: t => (X.num((t[0] || "").replace("£", "")) && Math.abs(X.num(t[0].replace("£", "")).v - A) < 1e-9) || (X.num((t[1] || "").replace("£", "")) && Math.abs(X.num(t[1].replace("£", "")).v - C) < 1e-9) ? 2 : 0 }] }],
        w: [`~${p}a + ${q}c = ${T1.toFixed(2)}~  and  ~${r}a + ${s}c = ${T2.toFixed(2)}~`, `Multiply the first by ${r} and the second by ${p}: ~${p * r}a + ${q * r}c = ${(T1 * r).toFixed(2)}~ and ~${p * r}a + ${p * s}c = ${(T2 * p).toFixed(2)}~`,
          `Subtract: ~${show(Math.abs(q * r - p * s))}c = ${Math.abs(T1 * r - T2 * p).toFixed(2)}~, so ~c = ${C.toFixed(2)}~`, `Substitute: ~${p}a = ${T1.toFixed(2)} − ${(q * C).toFixed(2)}~, so ~a = ${A.toFixed(2)}~`, `**${ctx.a} ${m(A)}, ${ctx.c} ${m(C)}**`]
      };
    }),
    // Perimeters equal: form and solve, then find an area.
    () => tryQ(() => {
      const a = ri(1, 9), b = ri(1, 6), c = ri(1, 12);
      // 2(2x + a) + 2(x − b) = 3(x + c)  ->  6x + 2a − 2b = 3x + 3c  ->  3x = 3c − 2a + 2b
      const top = 3 * c - 2 * a + 2 * b;
      if (top % 3 || top / 3 <= b + 1) return null;
      const x = top / 3, L = 2 * x + a, Wd = x - b, area = L * Wd;
      return {
        q: "The diagram shows a rectangle and an equilateral triangle. All measurements are in centimetres. The perimeter of the rectangle is equal to the perimeter of the triangle.",
        svg: rectTri(`2x + ${a}`, `x − ${b}`, `x + ${c}`),
        parts: [{ label: "", q: "Work out the area of the rectangle. Show clear algebraic working.", steps: [{ ask: "", kind: "num", ans: area, unit: "cm²", show: `${area} cm²`,
          marks: [["M1", `for an equation for the perimeters, e.g. 2(2x + ${a}) + 2(x − ${b}) = 3(x + ${c})`], ["M1", `for solving to get x = ${x}`], ["M1", `for (2 × ${x} + ${a}) × (${x} − ${b})`], ["A1", `for ${area}`]],
          hint: "Write the perimeter of each shape in terms of x and make them equal. Solve to find x.",
          award: t => { const v = X.num(t[0] || ""); return v && v.v === x ? 2 : 0; } }] }],
        w: [`~2(2x + ${a}) + 2(x − ${b}) = 3(x + ${c})~`, `~6x ${sgn(2 * a - 2 * b)} = 3x + ${3 * c}~`, `~3x = ${top}~, so ~x = ${x}~`, `The rectangle is ${L} cm by ${Wd} cm.`, `Area = ${L} × ${Wd} = **${area} cm²**`]
      };
    })
  ];

  /* ---------- Grade 7 ---------- */
  G[7] = [
    // Subject appears twice.
    () => tryQ(() => {
      const [s, o] = letters(), T = ri(0, 1);
      if (T === 0) { // o = (a s + b)/(s + c)  ->  s = (b − c o)/(o − a)
        const a = ri(2, 7), b = nz(-9, 9), c = nz(-9, 9);
        if (a * c === b) return null;
        const sh = `${s} = {${show(b)} ${tm(-c, o)}/${o} − ${a}}`;
        return {
          parts: [{ label: "", q: `Make  ${s}  the subject of`, line: `${o} = {${a}${s} ${sgn(b)}/${s} ${sgn(c)}}`, steps: [{ ask: "", kind: "formula", v: s, label: `${s} =`, ans: `(${b}-${c}*${o})/(${o}-${a})`, show: sh,
            marks: [["M1", `for multiplying both sides by (${s} ${sgn(c)}): ${o}(${s} ${sgn(c)}) = ${a}${s} ${sgn(b)}`], ["M1", `for getting the terms in ${s} on one side, e.g. ${o}${s} − ${a}${s} = ${show(b)} ${tm(-c, o)}`], ["M1", `for factorising: ${s}(${o} − ${a}) = ${show(b)} ${tm(-c, o)}`], ["A1", `for ${sh} or an equivalent formula`]],
            hint: `Multiply both sides by the denominator. Then get every term with ${s} on one side and factorise.` }] }],
          w: [`~${o}(${s} ${sgn(c)}) = ${a}${s} ${sgn(b)}~`, `~${o}${s} ${tm(c, o)} = ${a}${s} ${sgn(b)}~`, `~${o}${s} − ${a}${s} = ${show(b)} ${tm(-c, o)}~`, `~${s}(${o} − ${a}) = ${show(b)} ${tm(-c, o)}~`, `**${sh}**`]
        };
      }
      // k(s + o) = o s + m  ->  s(k − o) = m − k o  ->  s = (m − k o)/(k − o)
      const k = ri(2, 9), m = ri(1, 15);
      const sh = `${s} = {${m} − ${k}${o}/${k} − ${o}}`;
      return {
        parts: [{ label: "", q: `Make  ${s}  the subject of`, line: `${k}(${s} + ${o}) = ${o}${s} + ${m}`, steps: [{ ask: "", kind: "formula", v: s, label: `${s} =`, ans: `(${m}-${k}*${o})/(${k}-${o})`, show: sh,
          marks: [["M1", `for expanding: ${k}${s} + ${k}${o} = ${o}${s} + ${m}`], ["M1", `for getting the terms in ${s} on one side, e.g. ${k}${s} − ${o}${s} = ${m} − ${k}${o}`], ["M1", `for factorising: ${s}(${k} − ${o}) = ${m} − ${k}${o}`], ["A1", `for ${sh} or an equivalent formula`]],
          hint: `Expand the bracket. Then get every term with ${s} on one side and factorise.` }] }],
        w: [`~${k}${s} + ${k}${o} = ${o}${s} + ${m}~`, `~${k}${s} − ${o}${s} = ${m} − ${k}${o}~`, `~${s}(${k} − ${o}) = ${m} − ${k}${o}~`, `**${sh}**`]
      };
    }),
    // Simplify an algebraic fraction.
    () => tryQ(() => {
      const k = ri(2, 9), sg = pick([1, -1]), p = nz(-9, 9);
      if (Math.abs(p) === k) return null;
      const f = sg * k; // common factor (x + f); denominator (x + k)(x − k)
      const num = alg([[1, "x²"], [f + p, "x"], [f * p, ""]]);
      if (f + p === 0) return null;
      const other = -f; // the other denominator bracket is (x + other)
      const sh = `{x ${sgn(p)}/x ${sgn(other)}}`;
      return {
        parts: [{ label: "", q: "Simplify fully", line: `{${num}/x² − ${k * k}}`, steps: [{ ask: "", kind: "afrac", ans: [`x+${p}`, `x+${other}`].map(asc), show: sh, t: asc(`(x+${p})/(x+${other})`),
          marks: [["M1", `for factorising the numerator: (x ${sgn(f)})(x ${sgn(p)})`], ["M1", `for factorising the denominator: (x + ${k})(x − ${k})`], ["A1", `for ${sh.replace(/\{(.*)\/(.*)\}/, "($1)/($2)")}`]],
          hint: "Factorise the top and the bottom. Then cancel the bracket they share." }] }],
        w: [`~{(x ${sgn(f)})(x ${sgn(p)})/(x + ${k})(x − ${k})}~`, `Cancel ~(x ${sgn(f)})~:`, `**${sh}**`]
      };
    }),
    // Add or subtract algebraic fractions.
    () => tryQ(() => {
      const a = ri(1, 7), b = ri(1, 7), p = nz(-6, 6), q = nz(-6, 6), sg = pick([1, -1]);
      if (p === q) return null;
      const B = sg * b, nx = a + B, nc = a * q + B * p; // a(x+q) ± b(x+p)
      if (!nx) return null;
      // Numerator must not share a factor with the denominator.
      if (nx * -p + nc === 0 || nx * -q + nc === 0) return null;
      const N = lin(nx, nc), D = `(x ${sgn(p)})(x ${sgn(q)})`, sh = `{${N}/${D}}`;
      return {
        parts: [{ label: "", q: "Write as a single fraction in its simplest form.", line: `{${a}/x ${sgn(p)}} ${sg > 0 ? "+" : "−"} {${b}/x ${sgn(q)}}`, steps: [{ ask: "", kind: "afrac", ans: [asc(`${nx}x+${nc}`), asc(`(x+${p})(x+${q})`)], show: sh, t: asc(`(${nx}x+${nc})/((x+${p})(x+${q}))`),
          marks: [["M1", `for a common denominator of ${D}`], ["M1", `for a correct numerator before simplifying, e.g. ${a === 1 ? "" : a}(x ${sgn(q)}) ${sg > 0 ? "+" : "−"} ${b === 1 ? "" : b}(x ${sgn(p)})`], ["A1", `for ${N} over ${D} (the denominator may be expanded)`]],
          hint: `Use the common denominator ${D}.` }] }],
        w: [`~{${a === 1 ? "" : a}(x ${sgn(q)}) ${sg > 0 ? "+" : "−"} ${b === 1 ? "" : b}(x ${sgn(p)})/${D}}~`, `~= {${lin(a, a * q)} ${sg > 0 ? "+ " + lin(b, b * p) : "− (" + lin(b, b * p) + ")"}/${D}}~`, `**${sh}**`]
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  const proofQ = (q, line, expr, exprA, sh, ms, end, w, hint) => ({
    parts: [{ label: "", q, line, steps: [{ ask: "", kind: "expr", ans: exprA, show: sh, label: "Your expression, fully simplified", autoTick: 2, note: "Then finish the proof on paper.",
      marks: [["M1", ms], ["A1", `for ${expr}`], ["C1", end]], hint }] }],
    w
  });
  G[8] = [
    // Proof: difference of two squares of odd numbers.
    () => tryQ(() => {
      const c = pick([-5, -3, -1, 1, 3]), dlt = pick([2, 4]), a = c + dlt;
      // (2n + a)² − (2n + c)² = (a − c)(4n + a + c) = 2(a − c)(2n + (a + c)/2)
      const m = 2 * dlt, h = (a + c) / 2, k1 = 4 * dlt, k0 = a * a - c * c;
      const E = lin(k1, k0, "n"), F = `${m}(${lin(2, h, "n")})`;
      const t = v => `(2n ${sgn(v)})`;
      return proofQ(`n is an integer. Prove algebraically that  ~${t(a)}² − ${t(c)}²~  is always a multiple of ${m}.`, "", E, asc(`${k1}n+${k0}`), E,
        `for expanding both brackets correctly: 4n² ${sgn(4 * a)}n ${sgn(a * a)} and 4n² ${sgn(4 * c)}n ${sgn(c * c)}`,
        `for writing ${E} = ${F} and saying this is a multiple of ${m}`,
        [`~${t(a)}² = 4n² ${sgn(4 * a)}n ${sgn(a * a)}~`, `~${t(c)}² = 4n² ${sgn(4 * c)}n ${sgn(c * c)}~`, `Subtract: ~${E}~`, `~${E} = ${F}~`, `**${F} is a multiple of ${m}**, because ~${lin(2, h, "n")}~ is an integer.`],
        "Expand both brackets, subtract, then take out a common factor.");
    }),
    // Simplify an algebraic fraction with a ≠ 1.
    () => tryQ(() => {
      const a = pick([2, 3, 5]), r = nz(-7, 7), k = ri(1, 8), f = pick([1, -1]) * k;
      if (gcd(a, r) !== 1 || r === a * f) return null;
      // numerator (a x + r)(x + f), denominator (x + k)(x − k)
      const num = alg([[a, "x²"], [a * f + r, "x"], [r * f, ""]]), other = -f;
      if (!(a * f + r)) return null;
      const sh = `{${lin(a, r)}/x ${sgn(other)}}`;
      return {
        parts: [{ label: "", q: "Simplify fully", line: `{${num}/x² − ${k * k}}`, steps: [{ ask: "", kind: "afrac", ans: [asc(`${a}x+${r}`), asc(`x+${other}`)], show: sh, t: asc(`(${a}x+${r})/(x+${other})`),
          marks: [["M1", `for factorising the numerator: (${lin(a, r)})(x ${sgn(f)})`], ["M1", `for factorising the denominator: (x + ${k})(x − ${k})`], ["A1", `for (${lin(a, r)})/(x ${sgn(other)})`]],
          hint: `The numerator factorises as (${a}x ± …)(x ± …). One of its brackets is also in the denominator.` }] }],
        w: [`~{(${lin(a, r)})(x ${sgn(f)})/(x + ${k})(x − ${k})}~`, `Cancel ~(x ${sgn(f)})~:`, `**${sh}**`]
      };
    }),
    // Rearranging with a square or a square root.
    () => tryQ(() => {
      const [s, o] = letters(), T = ri(0, 1);
      if (T === 0) { // o = √(a s² − b)  ->  s = √((o² + b)/a)
        const a = ri(2, 9), b = ri(1, 4), sh = `${s} = √{${o}² + ${b}/${a}}`;
        return {
          parts: [{ label: "", q: `Make  ${s}  the subject of`, line: `${o} = √(${a}${s}² − ${b})`, steps: [{ ask: "", kind: "formula", v: s, label: `${s} =`, ans: `√((${o}^2+${b})/${a})`, show: sh, t: `√((${o}^2+${b})/${a})`,
            marks: [["M1", `for squaring both sides: ${o}² = ${a}${s}² − ${b}`], ["M1", `for ${s}² = {${o}² + ${b}/${a}}`], ["A1", `for ${s} = √((${o}² + ${b})/${a}) or an equivalent formula`]],
            hint: "Square both sides first." }] }],
          w: [`~${o}² = ${a}${s}² − ${b}~`, `~${a}${s}² = ${o}² + ${b}~`, `~${s}² = {${o}² + ${b}/${a}}~`, `**${sh}**`]
        };
      }
      // o = a√(s/b)  ->  s = b o²/a²
      const a = ri(2, 6), b = ri(2, 9), sh = `${s} = {${b}${o}²/${a * a}}`;
      return {
        parts: [{ label: "", q: `Make  ${s}  the subject of`, line: `${o} = ${a}√{${s}/${b}}`, steps: [{ ask: "", kind: "formula", v: s, label: `${s} =`, ans: `${b}*${o}^2/${a * a}`, show: sh, t: `${b}${o}^2/${a * a}`,
          marks: [["M1", `for dividing by ${a}, or for squaring both sides: ${o}² = {${a * a}${s}/${b}}`], ["M1", `for ${o}² = {${a * a}${s}/${b}} or {${o}²/${a * a}} = {${s}/${b}}`], ["A1", `for ${s} = ${b}${o}²/${a * a} or an equivalent formula`]],
          hint: `Divide both sides by ${a}, then square both sides.` }] }],
        w: [`~{${o}/${a}} = √{${s}/${b}}~`, `~{${o}²/${a * a}} = {${s}/${b}}~`, `**${sh}**`]
      };
    })
  ];

  /* ---------- Grade 9 ---------- */
  G[9] = [
    // Proof with consecutive integers.
    () => {
      const T = ri(0, 2);
      if (T === 0) return proofQ("Prove algebraically that the sum of the squares of any three consecutive integers is always 2 more than a multiple of 3.", "Use n − 1, n and n + 1 for the three integers.", "3n² + 2", "3n^2+2", "3n² + 2",
        "for (n − 1)² + n² + (n + 1)² with at least one bracket expanded correctly", "for 3n² + 2 = 3(n²) + 2 and saying this is 2 more than a multiple of 3",
        ["~(n − 1)² + n² + (n + 1)²~", "~= n² − 2n + 1 + n² + n² + 2n + 1~", "~= 3n² + 2~", "**3n² + 2 = 3(n²) + 2**, which is 2 more than a multiple of 3."]);
      if (T === 1) return proofQ("Prove algebraically that the product of two consecutive odd numbers, plus 1, is always a multiple of 4.", "Use 2n − 1 and 2n + 1 for the two odd numbers.", "4n²", "4n^2", "4n²",
        "for (2n − 1)(2n + 1) + 1 expanded to 4n² − 1 + 1", "for 4n² = 4 × n² and saying this is a multiple of 4",
        ["~(2n − 1)(2n + 1) + 1~", "~= 4n² − 1 + 1~", "~= 4n²~", "**4n² = 4 × n²**, which is a multiple of 4."]);
      return proofQ("Prove algebraically that the difference between the squares of two consecutive even numbers is always 4 times an odd number.", "Use 2n and 2n + 2 for the two even numbers.", "8n + 4", "8n+4", "8n + 4",
        "for (2n + 2)² − (2n)² with the bracket expanded correctly: 4n² + 8n + 4", "for 8n + 4 = 4(2n + 1) and saying 2n + 1 is odd",
        ["~(2n + 2)² − (2n)²~", "~= 4n² + 8n + 4 − 4n²~", "~= 8n + 4~", "**8n + 4 = 4(2n + 1)**, and 2n + 1 is odd."]);
    },
    // Subject in two fractions.
    () => tryQ(() => {
      const [s, o] = letters(), a = ri(1, 9), b = ri(2, 9), c = ri(2, 9);
      // a/s + b/o = c  ->  a/s = (c o − b)/o  ->  s = a o/(c o − b)
      const sh = `${s} = {${a === 1 ? "" : a}${o}/${c}${o} − ${b}}`;
      return {
        parts: [{ label: "", q: `Make  ${s}  the subject of`, line: `{${a}/${s}} + {${b}/${o}} = ${c}`, steps: [{ ask: "", kind: "formula", v: s, label: `${s} =`, ans: `${a}*${o}/(${c}*${o}-${b})`, show: sh, t: `${a}${o}/(${c}${o}-${b})`,
          marks: [["M1", `for multiplying through by ${s}${o}: ${a}${o} + ${b}${s} = ${c}${s}${o}`], ["M1", `for getting the terms in ${s} on one side: ${a}${o} = ${c}${s}${o} − ${b}${s}`], ["M1", `for factorising: ${a}${o} = ${s}(${c}${o} − ${b})`], ["A1", `for ${sh} or an equivalent formula`]] }] }],
        w: [`~${a}${o} + ${b}${s} = ${c}${s}${o}~`, `~${a}${o} = ${c}${s}${o} − ${b}${s}~`, `~${a}${o} = ${s}(${c}${o} − ${b})~`, `**${sh}**`]
      };
    }),
    // Dividing algebraic fractions.
    () => tryQ(() => {
      const a = pick([2, 3]), r = nz(-7, 7), k = ri(1, 7), p = nz(-6, 6), m = ri(2, 5);
      if (gcd(a, r) !== 1 || p === k || p === -k || r === a * k || r === -a * k) return null;
      // [(x + p)(a x + r)] / [(x − k)(x + k)]  ÷  (a x + r) / (m x + m k)  =  m(x + p)/(x − k)
      const n1 = alg([[a, "x²"], [a * p + r, "x"], [p * r, ""]]);
      if (!(a * p + r)) return null;
      const sh = `{${lin(m, m * p)}/x − ${k}}`;
      return {
        parts: [{ label: "", q: "Simplify fully", line: `{${n1}/x² − ${k * k}} ÷ {${lin(a, r)}/${lin(m, m * k)}}`, steps: [{ ask: "", kind: "afrac", ans: [asc(`${m}x+${m * p}`), asc(`x-${k}`)], show: sh, t: asc(`(${m}x+${m * p})/(x-${k})`),
          marks: [["M1", `for turning the second fraction upside down and multiplying: × {${lin(m, m * k)}/${lin(a, r)}}`], ["M1", `for factorising at least two of ${n1}, x² − ${k * k} and ${lin(m, m * k)} correctly`], ["M1", `for all three factorised: (x ${sgn(p)})(${lin(a, r)}), (x − ${k})(x + ${k}), ${m}(x + ${k})`], ["A1", `for ${m}(x ${sgn(p)})/(x − ${k}) or (${lin(m, m * p)})/(x − ${k})`]] }] }],
        w: [`~{(x ${sgn(p)})(${lin(a, r)})/(x − ${k})(x + ${k})} × {${m}(x + ${k})/${lin(a, r)}}~`, `Cancel ~(${lin(a, r)})~ and ~(x + ${k})~:`, `**${sh}**`]
      };
    })
  ];

  // Grades from the Maths Genie Edexcel IGCSE list (simultaneous equations and changing the subject 5,
  // harder rearranging and algebraic fractions 7, proof 8-9) and where each type sits in the 4MA1 Higher papers.
  window.IGPRAC.algebra = { cat: "algebra", name: "Equations, formulae and proof", blurb: "Simultaneous equations, rearranging formulae, algebraic fractions and proof", grades: G };
})();
