// IGCSE grade practice: linear and simultaneous equations, changing the subject, algebraic fractions and proof. Original questions in the style of Edexcel 4MA1 Higher.
// Format: see content/igcse/practice.js.
(() => {
  const { ri, pick, show, alg, gcd, br } = window.PR;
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
      if (gcd(b, a * a) !== 1) return null;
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

  /* ====================================================================================
     New question types (December 2026) and the split into separate topics.
     ==================================================================================== */
  const K = window.IGK, { part, showPart, num, money, names } = K;
  const QD = (g, i) => () => window.IGPRAC.quadratics.grades[g][i]();
  const co = (c, v) => (c === 1 ? "" : c === -1 ? "−" : show(c)) + v;
  const O = G;   // the original generators, by grade and position
  const NEW = {};

  /* ---------- Linear equations ---------- */
  // Brackets on both sides.
  NEW.both = () => tryQ(() => {
    const x = nz(-6, 9), a = ri(2, 6), b = ri(1, 4), c = nz(-9, 9), d = ri(2, 6), e = ri(1, 4);
    if (a * b === d * e || a === d) return null;
    const fn = a * (b * x + c) - d * e * x; if (fn % d) return null;
    const f = fn / d; if (!f) return null;
    return { parts: [part("", `Solve ~${a}(${lin(b, c)}) = ${d}(${lin(e, f)})~`, { ...num(x), neg: true, label: "x =" },
      [["M1", `for expanding both brackets: ${lin(a * b, a * c)} = ${lin(d * e, d * f)}`], ["M1", `for collecting terms: ${show(a * b - d * e)}x = ${show(d * f - a * c)}`], ["A1", `for x = ${show(x)}`]], "Expand both brackets first.")],
      w: [`~${lin(a * b, a * c)} = ${lin(d * e, d * f)}~`, `~${show(a * b - d * e)}x = ${show(d * f - a * c)}~`, `**x = ${show(x)}**`] };
  });
  // Form an equation from a context, then solve it.
  NEW.form = () => tryQ(() => {
    const T = ri(0, 3);
    if (T === 0) {   // Triangle angles.
      const x = ri(10, 30), a = ri(5, 40), b = ri(5, 30), c = 180 - 6 * x - a + b;
      if (c < -20 || c > 40 || !c || 2 * x - b <= 0) return null;
      const A = [x + a, 2 * x - b, 3 * x + c], big = Math.max(...A);
      if (new Set(A).size < 3) return null;
      return { q: `The sizes of the angles of a triangle, in degrees, are ~x + ${a}~, ~2x − ${b}~ and ~3x ${sgn(c)}~.`,
        parts: [part("", "Work out the size of the largest angle of the triangle.", num(big, { unit: "°" }),
          [["M1", `for x + ${a} + 2x − ${b} + 3x ${sgn(c)} = 180`], ["M1", `for 6x = ${180 - a + b - c}`], ["A1", `for ${big}°`]], "The angles of a triangle add up to 180°.")],
        w: [`~x + ${a} + 2x − ${b} + 3x ${sgn(c)} = 180~`, `~6x ${sgn(a - b + c)} = 180~, so ~x = ${x}~`, `The angles are ${A.join("°, ")}°`, `**${big}°**`] };
    }
    if (T === 1) {   // Ages.
      const [P, Qn, R] = names(3), b = ri(4, 15), k = ri(2, 4), d = ri(2, 9), S = (k + 2) * b + d;
      return { q: `${P} is ${["", "", "twice", "three times", "four times"][k]} as old as ${Qn}. ${R} is ${d} years older than ${Qn}. The total of their three ages is ${S} years.`,
        parts: [part("", `Work out ${P}'s age.`, num(k * b),
          [["M1", `for ${k}x + x + x + ${d} = ${S}, where x is ${Qn}'s age`], ["M1", `for ${k + 2}x = ${S - d}`], ["A1", `for ${k * b}`]], `Let ${Qn}'s age be x. Write the other ages in terms of x.`)],
        w: [`Let ${Qn}'s age be x. Then ${P} is ~${k}x~ and ${R} is ~x + ${d}~.`, `~${k}x + x + x + ${d} = ${S}~`, `~${k + 2}x = ${S - d}~, so ~x = ${b}~`, `**${P} is ${k * b}**`] };
    }
    if (T === 2) {   // Sharing money.
      const [P, Qn, R] = names(3), x = ri(5, 40), d = ri(2, 15), m = pick([2, 3]), T2 = (2 + m) * x + d * (1 + m);
      return { q: `${P}, ${Qn} and ${R} share £${T2}. ${Qn} gets £${d} more than ${P}. ${R} gets ${m === 2 ? "twice" : "three times"} as much as ${Qn}.`,
        parts: [part("", `How much money does ${R} get?`, { ...money(m * (x + d)), pre: "£" },
          [["M1", `for x + x + ${d} + ${m}(x + ${d}) = ${T2}`], ["M1", `for ${2 + m}x = ${T2 - d * (1 + m)}`], ["A1", `for £${m * (x + d)}`]], `Let ${P}'s share be £x.`)],
        w: [`Let ${P} get £x. ${Qn} gets ~x + ${d}~ and ${R} gets ~${m}(x + ${d})~.`, `~x + x + ${d} + ${m}x + ${m * d} = ${T2}~`, `~${2 + m}x = ${T2 - d * (1 + m)}~, so ~x = ${x}~`, `**${R} gets £${m * (x + d)}**`] };
    }
    const x = ri(3, 12), a = ri(1, 5), b = ri(1, 6), P = 8 * x - 2 * a + 2 * b, L = 3 * x - a, W = x + b;
    if (L <= W) return null;
    return { q: `The length of a rectangle is ~(3x − ${a})~ cm. The width of the rectangle is ~(x + ${b})~ cm. The perimeter of the rectangle is ${P} cm.`,
      parts: [part("", "Work out the area of the rectangle.", num(L * W, { unit: "cm²" }),
        [["M1", `for 2(3x − ${a}) + 2(x + ${b}) = ${P}`], ["M1", `for x = ${x}`], ["M1", `for ${L} × ${W}`], ["A1", `for ${L * W} cm²`]], "Use the perimeter to find x first.")],
      w: [`~2(3x − ${a}) + 2(x + ${b}) = ${P}~`, `~8x ${sgn(2 * b - 2 * a)} = ${P}~, so ~x = ${x}~`, `Length ${L} cm, width ${W} cm`, `**Area = ${L * W} cm²**`] };
  });
  // Fractions on both sides.
  NEW.fracBoth = () => tryQ(() => {
    const x = nz(-5, 10), a = ri(1, 5), b = nz(-9, 9), c = ri(2, 6), d = ri(1, 5), f = ri(2, 6);
    if (c === f || f * a === c * d || gcd(gcd(a, b), c) > 1 || gcd(d, f) > 1) return null;
    const en = f * (a * x + b) - c * d * x; if (en % c) return null;
    const e = en / c; if (!e || gcd(gcd(d, e), f) > 1) return null;
    return { parts: [part("", `Solve ~{${lin(a, b)}/${c}} = {${lin(d, e)}/${f}}~`, { ...num(x), neg: true, label: "x =" },
      [["M1", `for ${f}(${lin(a, b)}) = ${c}(${lin(d, e)})`], ["M1", `for ${show(f * a - c * d)}x = ${show(c * e - f * b)}`], ["A1", `for x = ${show(x)}`]], `Multiply both sides by ${c * f}.`)],
      w: [`~${f}(${lin(a, b)}) = ${c}(${lin(d, e)})~`, `~${lin(f * a, f * b)} = ${lin(c * d, c * e)}~`, `~${show(f * a - c * d)}x = ${show(c * e - f * b)}~`, `**x = ${show(x)}**`] };
  });
  // More contexts: quadrilateral angles, isosceles triangle, comparing prices.
  NEW.form2 = () => tryQ(() => {
    const T = ri(0, 2);
    if (T === 0) {
      const x = ri(20, 45), a = ri(5, 40), b = ri(5, 40), c = 360 - 7 * x - a + b;
      if (c < -20 || c > 60 || !c || 3 * x - b <= 0) return null;
      const A = [2 * x, x + a, 3 * x - b, x + c];
      if (new Set(A).size < 4) return null;
      const big = pick([true, false]), v = big ? Math.max(...A) : Math.min(...A);
      return { q: `The sizes of the angles of a quadrilateral, in degrees, are ~2x~, ~x + ${a}~, ~3x − ${b}~ and ~x ${sgn(c)}~.`,
        parts: [part("", `Work out the size of the ${big ? "largest" : "smallest"} angle.`, num(v, { unit: "°" }),
          [["M1", `for 2x + x + ${a} + 3x − ${b} + x ${sgn(c)} = 360`], ["M1", `for x = ${x}`], ["A1", `for ${v}°`]], "The angles of a quadrilateral add up to 360°.")],
        w: [`~7x ${sgn(a - b + c)} = 360~, so ~x = ${x}~`, `The angles are ${A.join("°, ")}°`, `**${v}°**`] };
    }
    if (T === 1) {
      const a = ri(1, 9), b = ri(1, 12); if ((a + b) % 2) return null;
      const x = (a + b) / 2, c = ri(1, 2 * x - 1), side = 3 * x - a, base = 2 * x - c;
      if (side <= 0 || base <= 0 || base >= 2 * side) return null;
      return { q: `ABC is an isosceles triangle with AB = AC. AB = ~(3x − ${a})~ cm, AC = ~(x + ${b})~ cm and BC = ~(2x − ${c})~ cm.`,
        parts: [part("", "Work out the perimeter of the triangle.", num(2 * side + base, { unit: "cm" }),
          [["M1", `for 3x − ${a} = x + ${b}`], ["M1", `for x = ${x}`], ["A1", `for ${2 * side + base} cm`]], "AB and AC are equal, so make an equation.")],
        w: [`~3x − ${a} = x + ${b}~, so ~2x = ${a + b}~ and ~x = ${x}~`, `AB = AC = ${side} cm, BC = ${base} cm`, `**${2 * side + base} cm**`] };
    }
    const ctx = pick([["Gym A", "Gym B", "a joining fee", "per visit", "visits"], ["Taxi firm A", "Taxi firm B", "a fixed charge", "per mile", "miles"], ["Hire company A", "Hire company B", "a fixed charge", "per hour", "hours"]]);
    const q = ri(4, 12), s = ri(1, q - 1), g = ri(3, 15), p = ri(2, 20), r = p + (q - s) * g;
    if (r > 120) return null;
    return { q: `${ctx[0]} charges ${ctx[2]} of £${p} and then £${q} ${ctx[3]}. ${ctx[1]} charges ${ctx[2]} of £${r} and then £${s} ${ctx[3]}.`,
      parts: [part("", `For how many ${ctx[4]} is the total cost the same for both?`, num(g),
        [["M1", `for ${p} + ${q}n = ${r} + ${s}n`], ["M1", `for ${q - s}n = ${r - p}`], ["A1", `for ${g}`]], "Write the total cost of each in terms of n, then make them equal.")],
      w: [`~${p} + ${q}n = ${r} + ${s}n~`, `~${q - s}n = ${r - p}~`, `**n = ${g}**`] };
  });

  /* ---------- Simultaneous equations ---------- */
  // Where two lines cross.
  NEW.cross = () => tryQ(() => {
    const x = nz(-5, 6), y = nz(-6, 8), m = nz(-4, 4), c = y - m * x, p = ri(1, 5), q = nz(-4, 4), r = p * x + q * y;
    if (p + q * m === 0 || !c) return null;
    const ans = `(${show(x)}, ${show(y)})`;
    return { q: `The line L₁ has equation ~y = ${lin(m, c)}~. The line L₂ has equation ~${alg([[p, "x"], [q, "y"]])} = ${show(r)}~. L₁ and L₂ meet at the point P.`,
      parts: [part("", "Find the coordinates of P.", { kind: "pair", ans: [x, y], t: `(${x}, ${y})`, show: ans },
        [["M1", `for substituting: ${p === 1 ? "" : p}x ${q < 0 ? "−" : "+"} ${Math.abs(q) === 1 ? "" : Math.abs(q)}(${lin(m, c)}) = ${show(r)}`], ["M1", `for x = ${show(x)}`], ["A1", `for ${ans}`]], "Substitute the first equation into the second.")],
      w: [`~${alg([[p, "x"], [q * m, "x"], [q * c, ""]])} = ${show(r)}~`, `~${show(p + q * m)}x = ${show(r - q * c)}~, so ~x = ${show(x)}~`, `~y = ${show(m)} × ${br(x)} ${sgn(c)} = ${show(y)}~`, `**${ans}**`] };
  });
  // Line through two points: find m and c.
  NEW.mc = () => tryQ(() => {
    const m = nz(-5, 5), c = nz(-9, 9), x1 = ri(-3, 3), x2 = x1 + ri(1, 5), y1 = m * x1 + c, y2 = m * x2 + c;
    return { q: `The straight line with equation ~y = mx + c~ passes through the points ~(${show(x1)}, ${show(y1)})~ and ~(${show(x2)}, ${show(y2)})~.`,
      parts: [{ label: "", q: "Find the value of m and the value of c.", steps: [{ ask: "", fields: [{ label: "m =", kind: "num", neg: true, ans: m }, { label: "c =", kind: "num", neg: true, ans: c }], show: `m = ${show(m)}, c = ${show(c)}`,
        marks: [["M1", `for ${show(y1)} = ${show(x1)}m + c and ${show(y2)} = ${show(x2)}m + c`], ["M1", `for ${x2 - x1}m = ${show(y2 - y1)}`], ["A1", `for m = ${show(m)} and c = ${show(c)}`]],
        hint: "Substitute each point into y = mx + c to get two equations." }] }],
      w: [`~${show(y1)} = ${x1 === 0 ? "" : show(x1) + "m + "}c~ and ~${show(y2)} = ${show(x2)}m + c~`, `Subtract: ~${x2 - x1}m = ${show(y2 - y1)}~, so ~m = ${show(m)}~`, `~c = ${show(y1)} − ${br(m * x1)} = ${show(c)}~`, `**m = ${show(m)}, c = ${show(c)}**`] };
  });
  // Worded problems.
  NEW.worded = () => tryQ(() => {
    const T = ri(0, 2);
    if (T === 0) {   // Taxi: fixed charge and rate.
      const f = ri(4, 10) / 2, r = ri(4, 12) / 4, d1 = ri(2, 6), d2 = d1 + ri(3, 9), d3 = d2 + ri(2, 10), C = d => f + r * d;
      return { q: `A taxi company charges a fixed amount plus an amount for each mile. A journey of ${d1} miles costs £${C(d1).toFixed(2)}. A journey of ${d2} miles costs £${C(d2).toFixed(2)}.`,
        parts: [part("", `Work out the cost of a journey of ${d3} miles.`, { ...money(C(d3)), pre: "£" },
          [["M1", `for f + ${d1}r = ${C(d1).toFixed(2)} and f + ${d2}r = ${C(d2).toFixed(2)}`], ["M1", `for r = ${r.toFixed(2)} or f = ${f.toFixed(2)}`], ["A1", `for £${C(d3).toFixed(2)}`]], "Let f be the fixed charge and r the cost per mile.")],
        w: [`~f + ${d1}r = ${C(d1).toFixed(2)}~ and ~f + ${d2}r = ${C(d2).toFixed(2)}~`, `Subtract: ~${d2 - d1}r = ${(C(d2) - C(d1)).toFixed(2)}~, so ~r = ${r.toFixed(2)}~`, `~f = ${f.toFixed(2)}~`, `~${f.toFixed(2)} + ${d3} × ${r.toFixed(2)} = ${C(d3).toFixed(2)}~`, `**£${C(d3).toFixed(2)}**`] };
    }
    if (T === 1) {   // Heads and legs.
      const an = pick([["hens", "sheep"], ["ducks", "goats"], ["chickens", "cows"]]), h = ri(5, 30), s = ri(5, 30), H = h + s, L = 2 * h + 4 * s;
      return { q: `A farm has only ${an[0]} and ${an[1]}. Altogether the animals have ${H} heads and ${L} legs.`,
        parts: [part("", `How many ${an[1]} are there?`, num(s),
          [["M1", `for h + s = ${H} and 2h + 4s = ${L}`], ["M1", `for a correct method to eliminate one variable, e.g. 2s = ${L - 2 * H}`], ["A1", `for ${s}`]], "Each animal has one head. Write one equation for heads and one for legs.")],
        w: [`~h + s = ${H}~ and ~2h + 4s = ${L}~`, `Double the first: ~2h + 2s = ${2 * H}~`, `Subtract: ~2s = ${L - 2 * H}~`, `**${s} ${an[1]}**`] };
    }
    const big = ri(8, 40), small = ri(2, big - 1), p = ri(2, 4), q = ri(2, 4), S = big + small, D = p * big - q * small;
    if (p === q) return null;
    return { q: `The sum of two numbers is ${S}. ${p === 2 ? "Twice" : p === 3 ? "Three times" : "Four times"} the larger number minus ${q === 2 ? "twice" : q === 3 ? "three times" : "four times"} the smaller number is ${show(D)}.`,
      parts: [{ label: "", q: "Find the two numbers.", steps: [{ ask: "", fields: [{ label: "Larger", kind: "num", neg: true, ans: big }, { label: "Smaller", kind: "num", neg: true, ans: small }], show: `${big} and ${small}`,
        marks: [["M1", `for x + y = ${S} and ${p}x − ${q}y = ${show(D)}`], ["M1", "for a correct method to eliminate one variable"], ["A1", `for ${big} and ${small}`]],
        hint: "Let the larger number be x and the smaller be y." }] }],
      w: [`~x + y = ${S}~ and ~${p}x − ${q}y = ${show(D)}~`, `Multiply the first by ${q}: ~${q}x + ${q}y = ${q * S}~`, `Add: ~${p + q}x = ${q * S + D}~, so ~x = ${big}~`, `~y = ${S} − ${big} = ${small}~`, `**${big} and ${small}**`] };
  });
  // Perimeter and diagonal of a rectangle.
  NEW.rectDiag = () => {
    const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29], [12, 16, 20]]), P = 2 * (a + b);
    return { q: `A rectangle has a perimeter of ${P} cm. Each diagonal of the rectangle is ${c} cm long.`,
      parts: [{ label: "", q: "Work out the length and the width of the rectangle. Show clear algebraic working.", steps: [{ ask: "", fields: [{ label: "Length", kind: "num", ans: b, unit: "cm" }, { label: "Width", kind: "num", ans: a, unit: "cm" }], show: `${b} cm by ${a} cm`,
        marks: [["M1", `for x + y = ${a + b} and x² + y² = ${c * c}`], ["M1", `for substituting to get a quadratic, e.g. x² + (${a + b} − x)² = ${c * c}`], ["M1", `for x² − ${a + b}x + ${a * b} = 0 and solving`], ["A1", `for ${b} cm and ${a} cm`]] }] }],
      w: [`~x + y = ${a + b}~ and ~x² + y² = ${c * c}~`, `~x² + (${a + b} − x)² = ${c * c}~`, `~2x² − ${2 * (a + b)}x + ${(a + b) ** 2 - c * c} = 0~, so ~x² − ${a + b}x + ${a * b} = 0~`, `~(x − ${a})(x − ${b}) = 0~`, `**${b} cm by ${a} cm**`] };
  };

  /* ---------- Changing the subject ---------- */
  // Real formulae, sometimes followed by a substitution.
  NEW.realF = () => tryQ(() => {
    const F = pick([
      { f: "v = u + at", s: "t", ans: "(v-u)/a", sh: "t = {v − u/a}", w: ["~v − u = at~"], why: "v is the final speed, u is the starting speed, a is the acceleration and t is the time.",
        sub: () => { const u = ri(0, 10), a = ri(2, 6), t = ri(2, 9); return [`v = ${u + a * t}, u = ${u} and a = ${a}`, t, `~t = {${u + a * t} − ${u}/${a}} = ${t}~`]; } },
      { f: "v = u + at", s: "a", ans: "(v-u)/t", sh: "a = {v − u/t}", w: ["~v − u = at~"], why: "v is the final speed, u is the starting speed, a is the acceleration and t is the time.",
        sub: () => { const u = ri(0, 10), a = ri(2, 6), t = ri(2, 9); return [`v = ${u + a * t}, u = ${u} and t = ${t}`, a, `~a = {${u + a * t} − ${u}/${t}} = ${a}~`]; } },
      { f: "F = {9C/5} + 32", s: "C", ans: "5*(F-32)/9", sh: "C = {5(F − 32)/9}", w: ["~F − 32 = {9C/5}~", "~5(F − 32) = 9C~"], why: "F is a temperature in degrees Fahrenheit and C is the same temperature in degrees Celsius.",
        sub: () => { const k = ri(-4, 8); return [`F = ${9 * k + 32}`, 5 * k, `~C = {5(${9 * k + 32} − 32)/9} = ${5 * k}~`]; } },
      { f: "P = 2(l + w)", s: "w", ans: "P/2-l", sh: "w = {P/2} − l", w: ["~{P/2} = l + w~"], why: "P is the perimeter of a rectangle with length l and width w.",
        sub: () => { const l = ri(5, 20), w = ri(2, l - 1); return [`P = ${2 * (l + w)} and l = ${l}`, w, `~w = {${2 * (l + w)}/2} − ${l} = ${w}~`]; } },
      { f: "A = {(a + b)h/2}", s: "h", ans: "2*A/(a+b)", sh: "h = {2A/a + b}", w: ["~2A = (a + b)h~"], why: "A is the area of a trapezium with parallel sides a and b and height h.",
        sub: () => { const a = ri(3, 10), b = ri(3, 12), h = ri(2, 9); return [`A = ${(a + b) * h / 2}, a = ${a} and b = ${b}`, h, `~h = {2 × ${(a + b) * h / 2}/${a} + ${b}} = ${h}~`]; } }
    ]);
    const [given, val, wv] = F.sub(), two = Math.random() < 0.5;
    const pa = { label: two ? "(a)" : "", q: `Make  ${F.s}  the subject of the formula  ~${F.f}~`, steps: [{ ask: "", kind: "formula", v: F.s, label: `${F.s} =`, ans: F.ans, t: F.ans, show: F.sh,
      marks: [["M1", `for a correct first step, e.g. ${F.w[0].replace(/~/g, "")}`], ["A1", `for ${F.sh.replace(/\{(.*)\/(.*)\}/, "($1)/($2)")} or an equivalent formula`]], hint: "Undo the operations one at a time, doing the same to both sides." }] };
    const parts = [pa];
    if (two) parts.push(part("(b)", `Work out the value of ${F.s} when ${given}.`, { ...num(val), neg: true, label: `${F.s} =` }, [["M1", "for correct substitution"], ["A1", `for ${show(val)}`]], "Use your answer to part (a)."));
    return { q: F.why, parts, w: [...F.w, `**${F.sh}**`, ...(two ? [wv, `**${F.s} = ${show(val)}**`] : [])] };
  });
  // Formulae with a square.
  NEW.squareF = () => tryQ(() => {
    const T = ri(0, 2);
    if (T === 0) return { q: "E is the kinetic energy of an object with mass m moving at speed v.",
      parts: [part("", "Make v the subject of the formula ~E = {1/2}mv²~", { kind: "formula", v: "v", label: "v =", ans: "√(2*E/m)", t: "√(2E/m)", show: "v = √{2E/m}" },
        [["M1", "for 2E = mv² or v² = 2E/m"], ["A1", "for v = √(2E/m) or an equivalent formula"]], "Get v² on its own, then square root.")],
      w: ["~2E = mv²~", "~v² = {2E/m}~", "**v = √{2E/m}**"] };
    if (T === 1) return { q: "V is the volume of a pyramid with a square base of side x and height h.",
      parts: [part("", "Make x the subject of the formula ~V = {1/3}x²h~", { kind: "formula", v: "x", label: "x =", ans: "√(3*V/h)", t: "√(3V/h)", show: "x = √{3V/h}" },
        [["M1", "for 3V = x²h or x² = 3V/h"], ["A1", "for x = √(3V/h) or an equivalent formula"]], "Get x² on its own, then square root.")],
      w: ["~3V = x²h~", "~x² = {3V/h}~", "**x = √{3V/h}**"] };
    const [s, o] = letters(), a = ri(2, 9), b = ri(1, 9), sh = `${s} = √{${o} − ${b}/${a}}`;
    return { parts: [part("", `Make ${s} the subject of ~${o} = ${a}${s}² + ${b}~`, { kind: "formula", v: s, label: `${s} =`, ans: `√((${o}-${b})/${a})`, t: `√((${o}-${b})/${a})`, show: sh },
      [["M1", `for ${o} − ${b} = ${a}${s}²`], ["A1", `for ${s} = √((${o} − ${b})/${a}) or an equivalent formula`]], `Get ${s}² on its own, then square root.`)],
      w: [`~${o} − ${b} = ${a}${s}²~`, `~${s}² = {${o} − ${b}/${a}}~`, `**${sh}**`] };
  });
  // Formulae from science.
  NEW.sciF = () => {
    if (Math.random() < 0.5) return { q: "For a lens, ~f = {uv/u + v}~, where f is the focal length, u is the distance of the object and v is the distance of the image.",
      parts: [part("", "Make u the subject of the formula.", { kind: "formula", v: "u", label: "u =", ans: "f*v/(v-f)", t: "fv/(v-f)", show: "u = {fv/v − f}" },
        [["M1", "for f(u + v) = uv"], ["M1", "for fv = uv − fu or a similar step with the u terms on one side"], ["M1", "for fv = u(v − f)"], ["A1", "for u = fv/(v − f) or an equivalent formula"]], "Multiply by the denominator, collect the u terms, then factorise.")],
      w: ["~fu + fv = uv~", "~fv = uv − fu~", "~fv = u(v − f)~", "**u = {fv/v − f}**"] };
    return { q: "An object moves with constant acceleration a. It travels a distance s in time t, starting with speed u.",
      parts: [part("", "Make u the subject of the formula ~a = {2(s − ut)/t²}~", { kind: "formula", v: "u", label: "u =", ans: "(2*s-a*t^2)/(2*t)", t: "(2s-at^2)/(2t)", show: "u = {2s − at²/2t}" },
        [["M1", "for at² = 2(s − ut) or at² = 2s − 2ut"], ["M1", "for 2ut = 2s − at²"], ["A1", "for u = (2s − at²)/(2t) or an equivalent formula"]], "Multiply both sides by t² first.")],
      w: ["~at² = 2s − 2ut~", "~2ut = 2s − at²~", "**u = {2s − at²/2t}**"] };
  };
  // Square roots and a square in the denominator.
  NEW.rootF = () => tryQ(() => {
    if (Math.random() < 0.5) return { q: "The distance to the horizon, d miles, seen from a height of h feet, is given by ~d = √{3h/2}~",
      parts: [part("", "Make h the subject of the formula.", { kind: "formula", v: "h", label: "h =", ans: "2*d^2/3", t: "2d^2/3", show: "h = {2d²/3}" },
        [["M1", "for squaring both sides: d² = 3h/2"], ["A1", "for h = 2d²/3 or an equivalent formula"]], "Square both sides first.")],
      w: ["~d² = {3h/2}~", "~2d² = 3h~", "**h = {2d²/3}**"] };
    const [s, o] = letters(), a = ri(1, 9), b = ri(2, 9), sh = `${s} = √{${b}/${o} − ${a}}`;
    return { parts: [part("", `Make ${s} the subject of ~${o} = ${a} + {${b}/${s}²}~`, { kind: "formula", v: s, label: `${s} =`, ans: `√(${b}/(${o}-${a}))`, t: `√(${b}/(${o}-${a}))`, show: sh },
      [["M1", `for ${o} − ${a} = ${b}/${s}²`], ["M1", `for ${s}² = ${b}/(${o} − ${a})`], ["A1", `for ${s} = √(${b}/(${o} − ${a})) or an equivalent formula`]], `Get the fraction on its own first.`)],
      w: [`~${o} − ${a} = {${b}/${s}²}~`, `~${s}²(${o} − ${a}) = ${b}~`, `~${s}² = {${b}/${o} − ${a}}~`, `**${sh}**`] };
  });
  // Grade 9: reciprocals and a root around a fraction.
  NEW.hardF = () => tryQ(() => {
    if (Math.random() < 0.5) return { q: "For a lens, ~{1/u} + {1/v} = {1/f}~",
      parts: [part("", "Make v the subject of the formula.", { kind: "formula", v: "v", label: "v =", ans: "u*f/(u-f)", t: "uf/(u-f)", show: "v = {uf/u − f}" },
        [["M1", "for multiplying through by uvf: vf + uf = uv"], ["M1", "for uf = uv − vf"], ["M1", "for uf = v(u − f)"], ["A1", "for v = uf/(u − f) or an equivalent formula"]])],
      w: ["~vf + uf = uv~", "~uf = uv − vf~", "~uf = v(u − f)~", "**v = {uf/u − f}**"] };
    const [s, o] = letters(), a = ri(2, 9), sh = `${s} = {${a}/${o}² − 1}`;
    return { parts: [part("", `Make ${s} the subject of ~${o} = √{${s} + ${a}/${s}}~`, { kind: "formula", v: s, label: `${s} =`, ans: `${a}/(${o}^2-1)`, t: `${a}/(${o}^2-1)`, show: sh },
      [["M1", `for squaring: ${o}² = (${s} + ${a})/${s}`], ["M1", `for ${o}²${s} = ${s} + ${a}`], ["M1", `for ${s}(${o}² − 1) = ${a}`], ["A1", `for ${s} = ${a}/(${o}² − 1) or an equivalent formula`]])],
      w: [`~${o}² = {${s} + ${a}/${s}}~`, `~${o}²${s} = ${s} + ${a}~`, `~${o}²${s} − ${s} = ${a}~`, `~${s}(${o}² − 1) = ${a}~`, `**${sh}**`] };
  });

  /* ---------- Algebraic fractions ---------- */
  // Simplify with a common factor in the numerator.
  NEW.simpF = () => tryQ(() => {
    const k = ri(2, 7), p = nz(-8, 8), q = nz(-8, 8), T = ri(0, 1);
    if (p === q) return null;
    const den = alg([[1, "x²"], [p + q, "x"], [p * q, ""]]);
    const top = T ? alg([[k, "x²"], [k * p, "x"]]) : lin(k, k * p);
    const rn = T ? `${k}x` : `${k}`, sh = `{${rn}/x ${sgn(q)}}`;
    return { parts: [part("", `Simplify fully ~{${top}/${den}}~`, { kind: "afrac", ans: [rn, asc(`x+${q}`)], t: asc(`${rn}/(x+${q})`), show: sh },
      [["M1", `for ${T ? `${k}x(x ${sgn(p)})` : `${k}(x ${sgn(p)})`} or (x ${sgn(p)})(x ${sgn(q)})`], ["A1", `for ${rn}/(x ${sgn(q)})`]], "Factorise the top and the bottom, then cancel.")],
      w: [`~{${T ? `${k}x` : k}(x ${sgn(p)})/(x ${sgn(p)})(x ${sgn(q)})}~`, `**${sh}**`] };
  });
  // Multiply two algebraic fractions.
  NEW.mulF = () => tryQ(() => {
    const p = nz(-7, 7), q = nz(-7, 7), k = ri(1, 7), m = ri(2, 5);
    if (p === q || Math.abs(p) === k || Math.abs(q) === k) return null;
    const n1 = alg([[1, "x²"], [p + q, "x"], [p * q, ""]]), sh = `{${lin(m, m * p)}/x + ${k}}`;
    return { parts: [part("", `Simplify fully ~{${n1}/x² − ${k * k}} × {${lin(m, -m * k)}/x ${sgn(q)}}~`, { kind: "afrac", ans: [asc(`${m}x+${m * p}`), `x+${k}`], t: asc(`(${m}x+${m * p})/(x+${k})`), show: sh },
      [["M1", `for (x ${sgn(p)})(x ${sgn(q)}) or (x + ${k})(x − ${k})`], ["M1", `for ${m}(x − ${k}) and cancelling at least one common factor`], ["A1", `for ${m}(x ${sgn(p)})/(x + ${k}) or (${lin(m, m * p)})/(x + ${k})`]], "Factorise everything, then cancel the common brackets.")],
      w: [`~{(x ${sgn(p)})(x ${sgn(q)})/(x + ${k})(x − ${k})} × {${m}(x − ${k})/x ${sgn(q)}}~`, `Cancel ~(x ${sgn(q)})~ and ~(x − ${k})~:`, `**${sh}**`] };
  });
  // Add or subtract with a quadratic denominator.
  NEW.addQ = () => tryQ(() => {
    const a = nz(-9, 9), b = ri(1, 6), k = ri(1, 7), sg = pick([1, -1]);
    const nx = sg * b, nc = a - sg * b * k;
    if (!nc || a - sg * 2 * b * k === 0 || nx * k + nc === 0) return null;
    const N = lin(nx, nc), sh = `{${N}/(x + ${k})(x − ${k})}`;
    return { parts: [part("", `Write ~{${show(a)}/x² − ${k * k}} ${sg > 0 ? "+" : "−"} {${b}/x + ${k}}~ as a single fraction in its simplest form.`, { kind: "afrac", ans: [asc(`${nx}x+${nc}`), `(x+${k})(x-${k})`], t: asc(`(${nx}x+${nc})/((x+${k})(x-${k}))`), show: sh },
      [["M1", `for x² − ${k * k} = (x + ${k})(x − ${k})`], ["M1", `for ${show(a)} ${sg > 0 ? "+" : "−"} ${b}(x − ${k}) over a common denominator`], ["A1", `for (${N})/((x + ${k})(x − ${k})) or (${N})/(x² − ${k * k})`]])],
      w: [`~x² − ${k * k} = (x + ${k})(x − ${k})~`, `~{${show(a)} ${sg > 0 ? "+" : "−"} ${b}(x − ${k})/(x + ${k})(x − ${k})}~`, `**${sh}**`] };
  });

  /* ---------- Proof ---------- */
  // Consecutive numbers.
  NEW.consec = () => pick([
    () => proofQ("Prove algebraically that the sum of any three consecutive integers is always a multiple of 3.", "", "3n + 3", "3n+3", "3n + 3",
      "for n + (n + 1) + (n + 2)", "for 3n + 3 = 3(n + 1) and saying this is a multiple of 3",
      ["~n + (n + 1) + (n + 2) = 3n + 3~", "**3n + 3 = 3(n + 1)**, which is a multiple of 3."], "Call the integers n, n + 1 and n + 2."),
    () => proofQ("Prove algebraically that the sum of any four consecutive integers is always 2 more than a multiple of 4.", "", "4n + 6", "4n+6", "4n + 6",
      "for n + (n + 1) + (n + 2) + (n + 3)", "for 4n + 6 = 4(n + 1) + 2 and a conclusion",
      ["~n + (n + 1) + (n + 2) + (n + 3) = 4n + 6~", "**4n + 6 = 4(n + 1) + 2**, which is 2 more than a multiple of 4."], "Call the integers n, n + 1, n + 2 and n + 3."),
    () => proofQ("Prove algebraically that the sum of any three consecutive even numbers is always a multiple of 6.", "", "6n + 6", "6n+6", "6n + 6",
      "for 2n + (2n + 2) + (2n + 4)", "for 6n + 6 = 6(n + 1) and saying this is a multiple of 6",
      ["~2n + (2n + 2) + (2n + 4) = 6n + 6~", "**6n + 6 = 6(n + 1)**, which is a multiple of 6."], "An even number can be written as 2n."),
    () => proofQ("Prove algebraically that the sum of any three consecutive odd numbers is always odd.", "", "6n + 9", "6n+9", "6n + 9",
      "for (2n + 1) + (2n + 3) + (2n + 5)", "for 6n + 9 = 2(3n + 4) + 1 and saying this is odd",
      ["~(2n + 1) + (2n + 3) + (2n + 5) = 6n + 9~", "**6n + 9 = 2(3n + 4) + 1**, which is odd."], "An odd number can be written as 2n + 1.")
  ])();
  // Identities and simple expansions.
  NEW.ident = () => tryQ(() => {
    if (Math.random() < 0.5) {
      const a = ri(1, 9), b = ri(1, 9), c = ri(1, 12), P = a + b - c, Qc = a * b;
      if (!P) return null;
      const E = lin(P, Qc);
      return proofQ(`Show that ~(x + ${a})(x + ${b}) − x(x + ${c})~ simplifies to ~px + q~, where p and q are integers.`, "", E, asc(`${P}x+${Qc}`), E,
        `for x² + ${a + b}x + ${Qc} or x² + ${c}x`, `for ${E} with p = ${P} and q = ${Qc}`,
        [`~(x + ${a})(x + ${b}) = x² + ${a + b}x + ${Qc}~`, `~x(x + ${c}) = x² + ${c}x~`, `**${E}**, so p = ${P} and q = ${Qc}`], "Expand both parts, then subtract.");
    }
    const a = ri(1, 9), E = `${2 * a}n`;
    return proofQ(`n is an integer. Prove that ~(n + ${a})² − n² − ${a * a}~ is always even.`, "", E, `${2 * a}n`, E,
      `for n² + ${2 * a}n + ${a * a}`, `for ${E} = 2(${a === 1 ? "" : a}n) and saying this is even`,
      [`~(n + ${a})² = n² + ${2 * a}n + ${a * a}~`, `~n² + ${2 * a}n + ${a * a} − n² − ${a * a} = ${E}~`, `**${E} = 2 × ${a === 1 ? "" : a}n**, which is even.`], "Expand the bracket first.");
  });
  // Odd and even, and multiples.
  NEW.oddEven = () => pick([
    () => proofQ("n is an integer. Prove algebraically that ~n² + (n + 1)²~ is always odd.", "", "2n² + 2n + 1", "2n^2+2n+1", "2n² + 2n + 1",
      "for n² + n² + 2n + 1", "for 2(n² + n) + 1 and saying this is odd",
      ["~n² + (n + 1)² = n² + n² + 2n + 1~", "~= 2n² + 2n + 1~", "**2(n² + n) + 1**, which is 1 more than an even number, so it is odd."], "Expand the bracket and collect terms."),
    () => proofQ("Prove algebraically that the product of any two odd numbers is always odd.", "", "4mn + 2m + 2n + 1", "4mn+2m+2n+1", "4mn + 2m + 2n + 1",
      "for (2m + 1)(2n + 1) with at least 3 of the 4 terms correct", "for 2(2mn + m + n) + 1 and saying this is odd",
      ["~(2m + 1)(2n + 1) = 4mn + 2m + 2n + 1~", "**2(2mn + m + n) + 1**, which is odd."], "Use 2m + 1 and 2n + 1 for the two odd numbers."),
    () => { const a = pick([1, 2, 3, 5]), E = `${4 * a}n`; return proofQ(`n is an integer. Prove algebraically that ~(n + ${a})² − (n − ${a})²~ is always a multiple of ${4 * a}.`, "", E, E, E,
      `for n² + ${2 * a}n + ${a * a} or n² − ${2 * a}n + ${a * a}`, `for ${E} = ${4 * a} × n and a conclusion`,
      [`~(n + ${a})² = n² + ${2 * a}n + ${a * a}~`, `~(n − ${a})² = n² − ${2 * a}n + ${a * a}~`, `Subtract: **${E} = ${4 * a} × n**, a multiple of ${4 * a}.`], "Expand both brackets, then subtract."); },
    () => proofQ("Prove algebraically that the difference between the squares of any two consecutive odd numbers is always a multiple of 8.", "", "8n", "8n", "8n",
      "for (2n + 1)² − (2n − 1)² with at least one bracket expanded correctly", "for 8n = 8 × n and saying this is a multiple of 8",
      ["~(2n + 1)² = 4n² + 4n + 1~", "~(2n − 1)² = 4n² − 4n + 1~", "Subtract: **8n**, which is a multiple of 8."], "Use 2n − 1 and 2n + 1 for the two odd numbers.")
  ])();
  // Always positive: complete the square.
  NEW.positive = () => tryQ(() => {
    const p = nz(-6, 6), q = ri(1, 9), b = 2 * p, c = p * p + q, F = `(x ${sgn(p)})² + ${q}`;
    return { parts: [{ label: "", q: `Prove that ~${alg([[1, "x²"], [b, "x"], [c, ""]])} > 0~ for all values of x.`, steps: [{ ask: "", kind: "csq", form: "(x + m)² + n", ans: asc(`(x+${p})^2+${q}`), t: asc(`(x+${p})^2+${q}`), show: F,
      label: "Completed square form", autoTick: 2, note: "Then finish the proof on paper.",
      marks: [["M1", `for (x ${sgn(p)})²`], ["A1", `for ${F}`], ["C1", `for saying (x ${sgn(p)})² ≥ 0, so ${F} ≥ ${q} > 0`]] }] }],
      w: [`~${alg([[1, "x²"], [b, "x"], [c, ""]])} = ${F}~`, `~(x ${sgn(p)})² ≥ 0~ for all x`, `**So ${F} ≥ ${q}**, which is always positive.`] };
  });

  // Grades from the Maths Genie Edexcel IGCSE list (linear equations 4-5, simultaneous equations 5,
  // changing the subject 5, harder rearranging and algebraic fractions 7, proof 8-9, non-linear simultaneous 8)
  // and where each type sits in the 4MA1 Higher papers.
  const T = (id, name, blurb, grades) => { window.IGPRAC[id] = { cat: "algebra", name, blurb, grades }; };
  T("linear", "Linear equations", "Brackets, fractions, and forming equations from real situations", {
    5: [O[5][2], NEW.both, NEW.form], 6: [NEW.fracBoth, NEW.form2, O[6][2]] });
  T("simultaneous", "Simultaneous equations", "Linear pairs, worded problems, and a line meeting a curve", {
    5: [O[5][0], NEW.cross, O[6][1]], 6: [O[6][0], NEW.mc, NEW.worded], 8: [QD(8, 2), QD(9, 1)], 9: [QD(9, 2), NEW.rectDiag] });
  T("rearrange", "Changing the subject", "Rearranging formulae, from one step to the subject appearing twice", {
    5: [O[5][1], NEW.realF], 6: [NEW.squareF, NEW.realF], 7: [O[7][0], NEW.sciF], 8: [O[8][2], NEW.rootF], 9: [O[9][1], NEW.hardF] });
  T("algfrac", "Algebraic fractions", "Simplifying, adding, multiplying and dividing algebraic fractions", {
    7: [O[7][1], O[7][2], NEW.simpF], 8: [O[8][1], QD(7, 2), NEW.mulF], 9: [O[9][2], NEW.addQ] });
  T("proof", "Algebraic proof", "Proving facts about integers, odd and even numbers, and identities", {
    7: [NEW.consec, NEW.ident], 8: [O[8][0], NEW.oddEven], 9: [O[9][0], NEW.positive] });
})();
