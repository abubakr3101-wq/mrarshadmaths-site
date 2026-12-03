// IGCSE grade practice: Quadratics. Original questions in the style of Edexcel 4MA1 Higher, three kinds per grade.
// Format: see content/igcse/practice.js.
(() => {
  const { ri, pick, show, alg, gcd, fr } = window.PR;
  const nz = (lo, hi) => { let v; do v = ri(lo, hi); while (!v); return v; };
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const X = window.IGX;
  // Nice print and typed (ASCII) forms.
  const quad = (a, b, c, v = "x") => alg([[a, v + "²"], [b, v], [c, ""]]);
  const asc = (a, b, c, v = "x") => `${a}${v}^2+${b}${v}+${c}`.replace(/\+-/g, "-");
  const brk = (p, v = "x", a = 1) => `(${a === 1 ? "" : a}${v} ${p < 0 ? "−" : "+"} ${Math.abs(p)})`;
  const sgn = p => (p < 0 ? "− " : "+ ") + Math.abs(p);
  const ors = vals => "x = " + vals.join(" or x = ");
  // Partial marks.
  // Exact coefficient matches between a typed polynomial and the target (scale 1), e.g. 2 of the 3 terms.
  const hits = (typed, target) => {
    const A = X.poly(typed || ""), T = X.poly(target);
    if (!A) return 0;
    return Object.keys(T).filter(k => Math.abs((A[k] || 0) - T[k]) < 1e-9 && T[k] !== 0).length;
  };
  // Brackets like (2x − 3)(x + 5) with the right numbers but maybe the wrong signs: want = [[2, 3], [1, 5]].
  const brackets = (typed, want) => {
    const got = [...String(typed || "").replace(/[−–]/g, "-").replace(/\s/g, "").matchAll(/\((\d*)x([+-])(\d+)\)/g)].map(m => [+(m[1] || 1), +m[3]]);
    return got.length === want.length && want.every(([a, c]) => got.some(([g, d]) => g === a && d === Math.abs(c)));
  };
  // A typed equation "… = 0" against a target: how many of its terms match (any multiple).
  const eqHits = (typed, target) => { const E = X.eqn(typed || ""); return E ? X.propTo(E.P, X.poly(target)).hit : 0; };

  /* ---------- Diagrams ---------- */
  const rect = (top, side) => `<svg class="dg" viewBox="0 0 300 160" role="img" aria-label="A rectangle with length ${top} and width ${side}" style="max-width:300px">
    <rect x="40" y="22" width="200" height="104" fill="none" stroke="currentColor" stroke-width="2"/>
    <text x="140" y="14" text-anchor="middle" font-size="16">${top}</text>
    <text x="248" y="80" font-size="16">${side}</text></svg>`;
  const tri = (a, b, c) => `<svg class="dg" viewBox="0 0 300 190" role="img" aria-label="A right-angled triangle with sides ${a}, ${b} and ${c}" style="max-width:300px">
    <path d="M40 160 L240 160 L40 30 Z" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M40 146 h14 v14" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="140" y="182" text-anchor="middle" font-size="16">${b}</text>
    <text x="32" y="100" text-anchor="end" font-size="16">${a}</text>
    <text x="150" y="86" font-size="16">${c}</text></svg>`;

  const G = {};

  /* ---------- Grade 5 ---------- */
  G[5] = [
    // Factorise x² + bx + c, then solve.
    () => tryQ(() => {
      const p = nz(-9, 9), q = nz(-9, 9);
      if (p === q || p + q === 0) return null;
      const b = p + q, c = p * q, F = brk(p) + brk(q);
      return {
        parts: [
          { label: "(a)", q: `Factorise  ~${quad(1, b, c)}~`, steps: [{ ask: `Factorise ~${quad(1, b, c)}~`, kind: "expr", factor: true, ans: `(x+${p})(x+${q})`.replace(/\+-/g, "-"), show: F,
            marks: [["M1", `for (x ± ${Math.abs(p)})(x ± ${Math.abs(q)}), or brackets that multiply out to give 2 of the 3 terms correct`], ["A1", `for ${F}`]],
            hint: `Find two numbers that multiply to ${show(c)} and add to ${show(b)}.`,
            award: t => brackets(t[0], [[1, p], [1, q]]) || hits(t[0], asc(1, b, c)) >= 2 ? 1 : 0 }] },
          { label: "(b)", q: `Hence solve  ~${quad(1, b, c)} = 0~`, steps: [{ ask: `Solve ~${quad(1, b, c)} = 0~`, kind: "sols", ans: [-p, -q], show: ors([show(-p), show(-q)]),
            marks: [["B1", `for x = ${show(-p)} and x = ${show(-q)} (follow through from their brackets in (a))`]],
            hint: "Use your answer to (a). If two brackets multiply to 0, one of them must be 0." }] }
        ],
        w: [`(a) Two numbers that multiply to ${show(c)} and add to ${show(b)}: ${show(p)} and ${show(q)}.`, `**${F}**`, `(b) ~${F} = 0~, so ~${brk(p).slice(1, -1)} = 0~ or ~${brk(q).slice(1, -1)} = 0~`, `**${ors([show(-p), show(-q)])}**`]
      };
    }),
    // Expand two brackets; factorise fully.
    () => tryQ(() => {
      const a = ri(2, 9), b = ri(2, 9);
      if (a === b) return null;
      const B = a - b, C = -a * b, E = quad(1, B, C);
      const n = pick([2, 3, 4, 5]), P = ri(2, 5), Q = ri(1, 9) * pick([1, -1]);
      if (gcd(P, Q) !== 1) return null;
      const v = pick(["y", "x", "p", "t"]);
      const ex = alg([[n * P, v + "²"], [n * Q, v]]), FF = `${n}${v}${brk(Q, v, P)}`;
      const full = s => { const t = String(s).replace(/[−–]/g, "-").replace(/\s|\*|×/g, ""); const m = t.match(new RegExp(`^(\\d+)${v}\\(`)) || t.match(new RegExp(`\\)(\\d+)${v}$`)); return !!m && +m[1] === n; };
      return {
        parts: [
          { label: "(a)", q: `Expand and simplify  ~(x + ${a})(x − ${b})~`, steps: [{ ask: `Expand and simplify ~(x + ${a})(x − ${b})~`, kind: "expr", ans: asc(1, B, C), show: E,
            marks: [["M1", `for 3 of the 4 terms correct in x² − ${b}x + ${a}x − ${a * b}`], ["A1", `for ${E}`]],
            hint: "Multiply each term in the first bracket by each term in the second. That gives 4 terms. Then collect the x terms.",
            award: t => hits(t[0], asc(1, B, C)) >= 2 ? 1 : 0 }] },
          { label: "(b)", q: `Factorise fully  ~${ex}~`, steps: [{ ask: `Factorise fully ~${ex}~`, kind: "expr", factor: true, full: true, test: full, ans: `${n}${v}(${P}${v}+${Q})`.replace(/\+-/g, "-"), show: FF,
            marks: [["M1", `for a correct partial factorisation, e.g. ${n}(${alg([[P, v + "²"], [Q, v]])}) or ${v}(${alg([[n * P, v], [n * Q, ""]])})`], ["A1", `for ${FF}`]],
            hint: `Both terms share a number and a ${v}. What is the highest common factor of ${n * P} and ${Math.abs(n * Q)}?` }] }
        ],
        w: [`(a) ~x² − ${b}x + ${a}x − ${a * b}~`, `**${E}**`, `(b) The highest common factor is ~${n}${v}~.`, `**${FF}**`]
      };
    }),
    // Difference of two squares; rearrange and solve.
    () => tryQ(() => {
      const k = ri(3, 12), v = pick(["x", "y", "m"]);
      const p = ri(2, 9), q = -ri(1, 9);
      if (p + q === 0) return null;
      const Bv = -(p + q), Cc = -p * q; // x² + Bv x = Cc  ⇔  x² + Bv x − Cc = 0 = (x − p)(x − q)
      const F = brk(-p) + brk(-q);
      return {
        parts: [
          { label: "(a)", q: `Factorise  ~${v}² − ${k * k}~`, steps: [{ ask: `Factorise ~${v}² − ${k * k}~`, kind: "expr", factor: true, ans: `(${v}+${k})(${v}-${k})`, show: `(${v} + ${k})(${v} − ${k})`,
            marks: [["B1", `for (${v} + ${k})(${v} − ${k})`]],
            hint: `This is a difference of two squares: ${k * k} = ${k}².` }] },
          { label: "(b)", q: `Solve  ~${alg([[1, "x²"], [Bv, "x"]])} = ${Cc}~`, steps: [
            { ask: "Rearrange the equation so that one side is 0.", kind: "quad", ans: asc(1, Bv, -Cc), show: `${quad(1, Bv, -Cc)} = 0`,
              marks: [["M1", `for ${quad(1, Bv, -Cc)} = 0 (all the terms on one side)`]],
              hint: `${Cc > 0 ? "Subtract" : "Add"} ${Math.abs(Cc)} on both sides.` },
            { ask: `Factorise ~${quad(1, Bv, -Cc)}~`, kind: "expr", factor: true, ans: `(x-${p})(x+${-q})`, show: F,
              marks: [["M1", `for ${F}, or brackets that multiply out to give 2 of the 3 terms correct`]],
              hint: `Find two numbers that multiply to ${show(-Cc)} and add to ${show(Bv)}.` },
            { ask: "Write down both solutions.", kind: "sols", ans: [p, q], show: ors([show(p), show(q)]),
              marks: [["A1", `for x = ${show(p)} and x = ${show(q)}`]],
              hint: "Set each bracket equal to 0." }
          ] }
        ],
        w: [`(a) **(${v} + ${k})(${v} − ${k})**`, `(b) ~${quad(1, Bv, -Cc)} = 0~`, `~${F} = 0~`, `**${ors([show(p), show(q)])}**`]
      };
    })
  ];

  /* ---------- Grade 6 ---------- */
  G[6] = [
    // Factorise ax² + bx + c, then solve.
    () => tryQ(() => {
      const a = pick([2, 3, 5]), r = nz(-9, 9), s = nz(-7, 7);
      if (gcd(r, a) !== 1) return null;
      const B = a * s + r, C = r * s;
      if (!B) return null;
      const F = brk(r, "x", a) + brk(s);
      const r1 = fr(-r, a);
      return {
        parts: [
          { label: "(a)", q: `Factorise  ~${quad(a, B, C)}~`, steps: [{ ask: `Factorise ~${quad(a, B, C)}~`, kind: "expr", factor: true, ans: `(${a}x+${r})(x+${s})`.replace(/\+-/g, "-"), show: F,
            marks: [["M1", `for (${a}x ± ${Math.abs(r)})(x ± ${Math.abs(s)}), or brackets that multiply out to give 2 of the 3 terms correct`], ["A1", `for ${F}`]],
            hint: `One bracket starts with ${a}x and the other with x. The numbers in the brackets multiply to ${show(C)}.`,
            award: t => brackets(t[0], [[a, r], [1, s]]) || hits(t[0], asc(a, B, C)) >= 2 ? 1 : 0 }] },
          { label: "(b)", q: `Hence solve  ~${quad(a, B, C)} = 0~`, steps: [{ ask: `Solve ~${quad(a, B, C)} = 0~`, kind: "sols", ans: [-r / a, -s], show: ors([r1, show(-s)]),
            marks: [["B1", `for x = ${r1} and x = ${show(-s)} (follow through from their brackets)`]],
            hint: `Set each bracket equal to 0. For ${brk(r, "x", a)} = 0, divide by ${a} at the end. A fraction like ${-r}/${a} is fine.` }] }
        ],
        w: [`(a) Check: ~${brk(r, "x", a)}${brk(s)} = ${quad(a, a * s, 0)} ${sgn(r)}x ${sgn(C)}~`, `**${F}**`, `(b) ~${a}x ${sgn(r)} = 0~ gives ~x = ${r1}~. ~x ${sgn(s)} = 0~ gives ~x = ${show(-s)}~.`, `**${ors([r1, show(-s)])}**`]
      };
    }),
    // Expand three brackets.
    () => tryQ(() => {
      const a = nz(-6, 6), b = nz(-6, 6), c = nz(-6, 6);
      if (a === b || a + b === 0) return null;
      const q2 = asc(1, a + b, a * b), Q2 = quad(1, a + b, a * b);
      const k3 = [1, a + b + c, a * b + (a + b) * c, a * b * c];
      if (!k3[1] || !k3[2]) return null;
      const cub = alg([[1, "x³"], [k3[1], "x²"], [k3[2], "x"], [k3[3], ""]]), cubA = `x^3+${k3[1]}x^2+${k3[2]}x+${k3[3]}`.replace(/\+-/g, "-");
      const all = `${brk(a)}${brk(b)}${brk(c)}`;
      return {
        parts: [{ label: "", q: `Expand and simplify  ~${all}~`, steps: [
          { ask: `First expand ~${brk(a)}${brk(b)}~`, kind: "expr", ans: q2, show: Q2,
            marks: [["M1", `for ${Q2} (or 3 of the 4 terms correct before simplifying)`]],
            hint: "Multiply each term in the first bracket by each term in the second, then collect the x terms." },
          { ask: `Now multiply your answer by ~${brk(c)}~ and simplify.`, kind: "expr", ans: cubA, show: cub,
            marks: [["M1", `for a correct method to multiply their quadratic by ${brk(c)}: 6 terms with at least 4 correct`], ["A1", `for ${cub}`]],
            hint: `Multiply each of the 3 terms of ${Q2} by x, then by ${show(c)}. Then collect like terms.`,
            award: t => { const A = X.poly(t[0] || ""), T = X.poly(cubA); return A && Object.keys(T).filter(k => Math.abs((A[k] || 0) - T[k]) < 1e-9).length >= 3 ? 1 : 0; } }
        ] }],
        w: [`~${brk(a)}${brk(b)} = ${Q2}~`, `~(${Q2})${brk(c)}~`, `~= ${alg([[1, "x³"], [a + b, "x²"], [a * b, "x"]])} ${sgn(c)}x² ${sgn(c * (a + b))}x ${sgn(a * b * c)}~`, `**${cub}**`]
      };
    }),
    // Area of a rectangle.
    () => tryQ(() => {
      const p = ri(1, 9), q = ri(1, 6), Xv = ri(q + 2, 14), A = (Xv + p) * (Xv - q);
      if (p === q) return null;
      const B = p - q, C = -p * q - A, other = -B - Xv;
      if (other >= 0) return null;
      const eq = `${quad(1, B, C)} = 0`, per = 2 * (Xv + p) + 2 * (Xv - q);
      return {
        q: `The diagram shows a rectangle. All measurements are in centimetres. The area of the rectangle is ${A} cm².`,
        svg: rect(`x + ${p}`, `x − ${q}`),
        parts: [
          { label: "(a)", q: `Show that  ~${eq}~`, steps: [{ ask: "", kind: "eqv", autoTick: 1, label: "Write the equation you get from the diagram", ans: asc(1, B, C), show: `(x + ${p})(x − ${q}) = ${A}`,
            marks: [["M1", `for (x + ${p})(x − ${q}) = ${A}`], ["A1", `for expanding and rearranging correctly to ${eq}`]],
            hint: "Use the area of a rectangle: length × width.",
            award: t => { const E = X.eqn(t[0] || ""); return E && Math.abs((E.P.x2 || 0) - 1) < 1e-9 && Math.abs((E.P.x1 || 0) - B) < 1e-9 ? 1 : 0; } }] },
          { label: "(b)", q: "Work out the perimeter of the rectangle.", steps: [
            { ask: `Solve ~${eq}~`, kind: "sols", ans: [Xv, other], show: ors([show(Xv), show(other)]),
              marks: [["M1", `for solving their quadratic, e.g. (x − ${Xv})(x + ${-other}) = 0`]],
              hint: `Find two numbers that multiply to ${show(C)} and add to ${show(B)}.` },
            { ask: "A length can't be negative. What is the value of x?", kind: "num", label: "x =", ans: Xv, show: `x = ${Xv}`,
              marks: [["A1", `for x = ${Xv} (rejecting x = ${show(other)})`]] },
            { ask: "Work out the perimeter of the rectangle.", kind: "num", ans: per, unit: "cm", show: `${per} cm`,
              marks: [["B1", `for ${per} cm (follow through from their x)`]],
              hint: `The sides are ${Xv} + ${p} and ${Xv} − ${q}. Perimeter = 2 × length + 2 × width.` }
          ] }
        ],
        w: [`(a) ~(x + ${p})(x − ${q}) = ${A}~`, `~${quad(1, B, -p * q)} = ${A}~`, `**${eq}**`, `(b) ~(x − ${Xv})(x + ${-other}) = 0~, so ~x = ${Xv}~ or ~x = ${show(other)}~. A length can't be negative, so ~x = ${Xv}~.`, `Length ${Xv + p} cm, width ${Xv - q} cm.`, `Perimeter = 2 × ${Xv + p} + 2 × ${Xv - q} = **${per} cm**`]
      };
    })
  ];

  /* ---------- Grade 7 ---------- */
  const d2 = v => show(Math.round(v * 100) / 100, 2);
  G[7] = [
    // Quadratic formula to 2 dp.
    () => tryQ(() => {
      const a = pick([1, 2, 2, 3]), b = nz(-9, 9), c = nz(-9, 9), D = b * b - 4 * a * c;
      if (D <= 0 || Number.isInteger(Math.sqrt(D))) return null;
      const r1 = (-b + Math.sqrt(D)) / (2 * a), r2 = (-b - Math.sqrt(D)) / (2 * a);
      if (Math.abs(Math.round(r1 * 1000) % 10) === 5 || Math.abs(Math.round(r2 * 1000) % 10) === 5) return null;
      const sub = `{−(${show(b)}) ± √(${show(b)}² − 4 × ${a} × ${c < 0 ? `(${show(c)})` : c})/2 × ${a}}`;
      return {
        parts: [{ label: "", q: `Solve  ~${quad(a, b, c)} = 0~ Give your solutions correct to 2 decimal places. Show your working clearly.`, steps: [
          { ask: "Solve.", kind: "sols", dp: 2, ans: [r1, r2], show: ors([d2(r1), d2(r2)]),
            marks: [["M1", `for correct substitution into the quadratic formula, e.g. ${sub.replace(/[{}]/g, "")} (allow one sign error)`], ["M1", `for (${show(-b)} ± √${D}) ÷ ${2 * a} or one correct solution`], ["A1", `for x = ${d2(r1)} and x = ${d2(r2)}`]],
            hint: `Use the quadratic formula with a = ${a}, b = ${show(b)}, c = ${show(c)}. Use brackets on your calculator.`,
            award: (t, h) => h.solHits({ ans: [r1, r2], dp: 2 }, t[0]) >= 1 ? 2 : 0 }
        ] }],
        w: [`a = ${a}, b = ${show(b)}, c = ${show(c)}`, `~b² − 4ac = ${b * b} ${-4 * a * c < 0 ? "−" : "+"} ${Math.abs(4 * a * c)} = ${D}~`, `~x = {${show(-b)} ± √${D}/${2 * a}}~`, `**${ors([d2(r1), d2(r2)])}**`]
      };
    }),
    // Completing the square and the turning point.
    () => tryQ(() => {
      const p = nz(-6, 6), q = nz(-9, 9), b = 2 * p, c = p * p + q;
      if (!c) return null;
      const F = `${brk(p)}² ${sgn(q)}`;
      return {
        parts: [
          { label: "(a)", q: `Write  ~${quad(1, b, c)}~  in the form  ~(x + m)² + n~  where m and n are integers.`, steps: [{ ask: `Write ~${quad(1, b, c)}~ in the form ~(x + m)² + n~`, kind: "csq", form: "(x + m)² + n", ans: `(x+${p})^2+${q}`.replace(/\+-/g, "-"), show: F,
            marks: [["M1", `for ${brk(p)}² seen`], ["A1", `for ${F}`]],
            hint: `Halve the x coefficient: ${show(b)} ÷ 2 = ${show(p)}, so start with ${brk(p)}². That makes ${p * p} too many or too few.`,
            award: t => new RegExp(`\\(x${p < 0 ? "-" : "\\+"}${Math.abs(p)}\\)(\\^2|²)`).test(String(t[0] || "").replace(/[−–]/g, "-").replace(/\s/g, "")) ? 1 : 0 }] },
          { label: "(b)", q: `Hence write down the coordinates of the turning point of the curve  ~y = ${quad(1, b, c)}~`, steps: [{ ask: "Write down the coordinates of the turning point.", kind: "pair", ans: [-p, q], show: `(${show(-p)}, ${show(q)})`,
            marks: [["B1", `for (${show(-p)}, ${show(q)}) (follow through from their m and n)`]],
            hint: "For y = (x + m)² + n, the turning point is at (−m, n)." }] }
        ],
        w: [`(a) Half of ${show(b)} is ${show(p)}.`, `~${brk(p)}² = ${quad(1, b, p * p)}~`, `~${quad(1, b, c)} = ${brk(p)}² − ${p * p} ${sgn(c)}~`, `**${F}**`, `(b) The bracket is 0 when ~x = ${show(-p)}~, and then ~y = ${show(q)}~.`, `**(${show(-p)}, ${show(q)})**`]
      };
    }),
    // Quadratic inequality.
    () => tryQ(() => {
      const r1 = ri(-8, 5), r2 = r1 + ri(2, 9), b = -(r1 + r2), c = r1 * r2;
      if (!b || !c) return null;
      const op = pick(["<", "≤", ">", "≥"]), inside = op === "<" || op === "≤", e = op === "≤" || op === "≥" ? "=" : "";
      const ans = inside ? `${show(r1)} ${op} x ${op} ${show(r2)}` : `x ${op === ">" ? "<" : "≤"} ${show(r1)} or x ${op} ${show(r2)}`;
      const strict = inside ? `${r1} < x < ${r2}` : null;
      const fld = inside ? { kind: "ineq", ans: ans.replace(/−/g, "-") } : { kind: "ors", ans: [`x ${op === ">" ? "<" : "<="} ${r1}`, `x ${op === ">" ? ">" : ">="} ${r2}`] };
      return {
        parts: [{ label: "", q: `Solve  ~${quad(1, b, c)} ${op} 0~`, steps: [
          { ask: `Find the critical values: solve ~${quad(1, b, c)} = 0~`, kind: "sols", ans: [r1, r2], show: ors([show(r1), show(r2)]),
            marks: [["M1", `for (x ${sgn(-r1)})(x ${sgn(-r2)}) or the critical values ${show(r1)} and ${show(r2)}`]],
            hint: `Factorise: find two numbers that multiply to ${show(c)} and add to ${show(b)}.` },
          { ask: `Now write the solution of ~${quad(1, b, c)} ${op} 0~ as an inequality.${inside ? "" : " (Two parts: use \"or\".)"}`, ...fld, show: ans,
            marks: [["M1", `for choosing the region ${inside ? "between" : "outside"} the critical values`], ["A1", `for ${ans}`]],
            hint: `Sketch y = ${quad(1, b, c)}: a U-shaped curve crossing the x-axis at ${show(r1)} and ${show(r2)}. Where is the curve ${inside ? "below" : "above"} the axis?`,
            award: t => { const s = String(t[0] || "").replace(/<=|≤/g, "<").replace(/>=|≥/g, ">"); return (inside ? X.mark({ kind: "ineq", ans: strict }, s).ok : X.mark({ kind: "ors", ans: [`x < ${r1}`, `x > ${r2}`] }, s).ok) ? 1 : 0; } }
        ] }],
        w: [`~(x ${sgn(-r1)})(x ${sgn(-r2)}) = 0~ gives critical values ~${show(r1)}~ and ~${show(r2)}~.`, `The curve is U-shaped, so it is ${inside ? "below" : "above"} the x-axis ${inside ? "between" : "outside"} these values${e ? " (and on the axis at them)" : ""}.`, `**${ans}**`]
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  G[8] = [
    // Linear and quadratic simultaneous equations.
    () => tryQ(() => {
      const x1 = ri(-5, 5), x2 = ri(-5, 5), m = nz(-4, 4), k = ri(-8, 8);
      if (x1 >= x2) return null;
      const p = m - (x1 + x2), q = k + x1 * x2, B = p - m, C = q - k;
      if (!p || !q) return null;
      const y1 = m * x1 + k, y2 = m * x2 + k, Q = `${quad(1, B, C)} = 0`;
      const pts = `(${show(x1)}, ${show(y1)}) and (${show(x2)}, ${show(y2)})`;
      return {
        q: "Solve the simultaneous equations. Show clear algebraic working.",
        line: `y = ${quad(1, p, q)}   and   y = ${alg([[m, "x"], [k, ""]])}`,
        parts: [{ label: "", steps: [
          { ask: "Eliminate y: set the two equations equal and rearrange to the form x² + bx + c = 0", kind: "quad", ans: asc(1, B, C), show: Q,
            marks: [["M1", `for substituting, e.g. ${quad(1, p, q)} = ${alg([[m, "x"], [k, ""]])}`], ["M1", `for ${Q} (allow 2 of the 3 terms correct)`]],
            hint: `${quad(1, p, q)} = ${alg([[m, "x"], [k, ""]])}. Move everything to the left-hand side.`,
            award: t => eqHits(t[0], asc(1, B, C)) >= 2 ? 1 : 0 },
          { ask: "Solve your quadratic to find the two values of x.", kind: "sols", ans: [x1, x2], show: ors([show(x1), show(x2)]),
            marks: [["M1", `for solving their quadratic, e.g. (x ${sgn(-x1)})(x ${sgn(-x2)}) = 0`], ["A1", `for x = ${show(x1)} and x = ${show(x2)}`]],
            hint: `Factorise: two numbers that multiply to ${show(C)} and add to ${show(B)}.`,
            award: (t, h) => h.solHits({ ans: [x1, x2] }, t[0]) >= 1 ? 1 : 0 },
          { ask: "Find the matching values of y. Write both solutions as coordinates (x, y).", kind: "pts", ans: [[x1, y1], [x2, y2]], show: pts,
            marks: [["A1", `for ${pts}, correctly paired`]],
            hint: `Put each x into y = ${alg([[m, "x"], [k, ""]])}.` }
        ] }],
        w: [`~${quad(1, p, q)} = ${alg([[m, "x"], [k, ""]])}~`, `~${Q}~`, `~(x ${sgn(-x1)})(x ${sgn(-x2)}) = 0~, so ~x = ${show(x1)}~ or ~x = ${show(x2)}~`, `~x = ${show(x1)}: y = ${show(y1)}~.  ~x = ${show(x2)}: y = ${show(y2)}~`, `**x = ${show(x1)}, y = ${show(y1)} and x = ${show(x2)}, y = ${show(y2)}**`]
      };
    }),
    // Equation with algebraic fractions.
    () => tryQ(() => {
      const a = ri(1, 6), b = ri(1, 6), p = nz(-5, 5), q = nz(-5, 5);
      if (p === q) return null;
      const B = p + q - a - b, C = p * q - a * q - b * p, D = B * B - 4 * C;
      if (D <= 0 || !Number.isInteger(Math.sqrt(D))) return null;
      const r1 = (-B - Math.sqrt(D)) / 2, r2 = (-B + Math.sqrt(D)) / 2;
      if (!Number.isInteger(r1) || [r1, r2].some(r => r === -p || r === -q)) return null;
      const fx = v => `x ${sgn(v)}`, Q = `${quad(1, B, C)} = 0`;
      return {
        parts: [{ label: "", q: "Solve the equation. Show clear algebraic working.", line: `{${a}/${fx(p)}} + {${b}/${fx(q)}} = 1`, steps: [
          { ask: `Multiply both sides by ~(${fx(p)})(${fx(q)})~, then rearrange to the form x² + bx + c = 0`, kind: "quad", ans: asc(1, B, C), show: Q,
            marks: [["M1", `for ${a}(${fx(q)}) + ${b}(${fx(p)}) = (${fx(p)})(${fx(q)})`], ["M1", `for ${Q} (allow 2 of the 3 terms correct)`]],
            hint: `The left side becomes ${a}(${fx(q)}) + ${b}(${fx(p)}). The right side becomes (${fx(p)})(${fx(q)}). Expand both, then collect everything on one side.`,
            award: t => eqHits(t[0], asc(1, B, C)) >= 2 ? 1 : 0 },
          { ask: "Solve your quadratic.", kind: "sols", ans: [r1, r2], show: ors([show(r1), show(r2)]),
            marks: [["M1", `for solving their quadratic, e.g. (x ${sgn(-r1)})(x ${sgn(-r2)}) = 0`], ["A1", `for x = ${show(r1)} and x = ${show(r2)}`]],
            hint: `Factorise: two numbers that multiply to ${show(C)} and add to ${show(B)}.`,
            award: (t, h) => h.solHits({ ans: [r1, r2] }, t[0]) >= 1 ? 1 : 0 }
        ] }],
        w: [`~${a}(${fx(q)}) + ${b}(${fx(p)}) = (${fx(p)})(${fx(q)})~`, `~${alg([[a + b, "x"], [a * q + b * p, ""]])} = ${quad(1, p + q, p * q)}~`, `~${Q}~`, `~(x ${sgn(-r1)})(x ${sgn(-r2)}) = 0~`, `**${ors([show(r1), show(r2)])}**`]
      };
    }),
    // Pythagoras leading to a quadratic.
    () => {
      const [a0, b0, c0] = pick([[5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 12, 15], [6, 8, 10], [12, 16, 20], [15, 20, 25], [9, 40, 41], [12, 35, 37]]);
      const p = b0 - a0, q = c0 - a0, B = 2 * p - 2 * q, C = p * p - q * q, other = -B - a0, area = a0 * b0 / 2;
      const Q = `${quad(1, B, C)} = 0`;
      return {
        q: "The diagram shows a right-angled triangle. All measurements are in centimetres.",
        svg: tri("x", `x + ${p}`, `x + ${q}`),
        parts: [
          { label: "(a)", q: `Show that  ~${Q}~`, steps: [{ ask: "", kind: "eqv", autoTick: 1, label: "Write the equation you get from the diagram", ans: asc(1, B, C), show: `x² + (x + ${p})² = (x + ${q})²`,
            marks: [["M1", `for x² + (x + ${p})² = (x + ${q})²`], ["A1", `for expanding and rearranging correctly to ${Q}`]],
            hint: "Use Pythagoras' theorem. Which side is the hypotenuse?",
            award: t => { const E = X.eqn(t[0] || ""); return E && X.propTo(E.P, X.poly(asc(1, B, C))).hit >= 2 ? 1 : 0; } }] },
          { label: "(b)", q: "Work out the area of the triangle.", steps: [
            { ask: `Solve ~${Q}~`, kind: "sols", ans: [a0, other], show: ors([show(a0), show(other)]),
              marks: [["M1", `for solving their quadratic, e.g. (x − ${a0})(x ${sgn(-other)}) = 0`]],
              hint: `Two numbers that multiply to ${show(C)} and add to ${show(B)}.` },
            { ask: "Which value of x gives a real triangle?", kind: "num", label: "x =", ans: a0, show: `x = ${a0}`,
              marks: [["A1", `for x = ${a0}`]] },
            { ask: "Work out the area of the triangle.", kind: "num", ans: area, unit: "cm²", show: `${show(area)} cm²`,
              marks: [["B1", `for ${show(area)} cm² (follow through from their x)`]],
              hint: `The two shorter sides are ${a0} cm and ${b0} cm. Area = ½ × base × height.` }
          ] }
        ],
        w: [`(a) ~x² + (x + ${p})² = (x + ${q})²~`, `~x² + ${quad(1, 2 * p, p * p)} = ${quad(1, 2 * q, q * q)}~`, `**${Q}**`, `(b) ~(x − ${a0})(x ${sgn(-other)}) = 0~, so ~x = ${a0}~ (x can't be negative).`, `The sides are ${a0} cm, ${b0} cm and ${c0} cm.`, `Area = ½ × ${a0} × ${b0} = **${show(area)} cm²**`]
      };
    }
  ];

  /* ---------- Grade 9 ---------- */
  const lattice = r2 => { const out = []; for (let x = -13; x <= 13; x++) for (let y = -13; y <= 13; y++) if (x * x + y * y === r2) out.push([x, y]); return out; };
  G[9] = [
    // Completing the square with a ≠ 1.
    () => tryQ(() => {
      const a = pick([2, 3, 4, 5]), p = nz(-5, 5), q = nz(-12, 12), B = 2 * a * p, C = a * p * p + q;
      if (!C) return null;
      const F = `${a}${brk(p)}² ${sgn(q)}`, step1 = `${a}(${alg([[1, "x²"], [2 * p, "x"]])}) ${sgn(C)}`;
      const s1test = s => { const t = String(s).replace(/[−–]/g, "-").replace(/\s|\*|×/g, ""); return t.startsWith(a + "(") && (t.match(/x/g) || []).length === 2; };
      const s2test = s => { const t = String(s).replace(/[−–]/g, "-").replace(/\s|\*|×/g, "").replace(/²/g, "^2"); return (t.match(/x/g) || []).length === 1 && /\)\^2/.test(t); };
      return {
        parts: [
          { label: "(a)", q: `Write  ~${quad(a, B, C)}~  in the form  ~a(x + b)² + c~  where a, b and c are integers.`, steps: [
            { ask: "Now complete the square inside the bracket and simplify.", kind: "csq", form: "a(x + b)² + c", test: s2test, ans: asc(a, B, C), show: F,
              marks: [["M1", `for ${step1}, or for a(x + b)² + c expanded and two coefficients equated`], ["M1", `for ${a}${brk(p)}² seen`], ["A1", `for ${F}`]],
              hint: `Take out ${a} from the first two terms, then complete the square inside the bracket.`,
              award: t => new RegExp(`^${a}\\(x${p < 0 ? "-" : "\\+"}${Math.abs(p)}\\)(\\^2|²)`).test(String(t[0] || "").replace(/[−–]/g, "-").replace(/\s|\*|×/g, "")) ? 2 : s1test(t[0] || "") && X.poly(t[0]) && X.propTo(X.poly(t[0]), X.poly(asc(a, B, C))).ok ? 1 : 0 }
          ] },
          { label: "(b)", q: `Hence write down the coordinates of the turning point of the curve  ~y = ${quad(a, B, C)}~`, steps: [{ ask: "Write down the coordinates of the turning point.", kind: "pair", ans: [-p, q], show: `(${show(-p)}, ${show(q)})`,
            marks: [["B1", `for (${show(-p)}, ${show(q)}) (follow through from their b and c)`]],
            hint: "The squared bracket is never negative. The smallest y happens when the bracket is 0." }] }
        ],
        w: [`(a) ~${quad(a, B, C)} = ${step1}~`, `~x² ${sgn(2 * p)}x = ${brk(p)}² − ${p * p}~`, `~= ${a}[${brk(p)}² − ${p * p}] ${sgn(C)}~`, `~= ${a}${brk(p)}² − ${a * p * p} ${sgn(C)}~`, `**${F}**`, `(b) The bracket is 0 when ~x = ${show(-p)}~, then ~y = ${show(q)}~.`, `**(${show(-p)}, ${show(q)})**`]
      };
    }),
    // Line meets circle.
    () => tryQ(() => {
      const r2 = pick([25, 50, 65, 85, 100, 125, 169]), L = lattice(r2), P1 = pick(L), P2 = pick(L);
      const dx = P2[0] - P1[0], dy = P2[1] - P1[1];
      if (dx <= 0 || dy % dx) return null;
      const m = dy / dx, k = P1[1] - m * P1[0];
      if (!m || Math.abs(m) > 3) return null;
      let A = 1 + m * m, B = 2 * m * k, C = k * k - r2;
      const g = gcd(gcd(A, Math.abs(B)), Math.abs(C)) || 1; A /= g; B /= g; C /= g;
      const Q = `${quad(A, B, C)} = 0`, line = alg([[m, "x"], [k, ""]]);
      const pts = `(${show(P1[0])}, ${show(P1[1])}) and (${show(P2[0])}, ${show(P2[1])})`;
      return {
        q: `A circle has equation  ~x² + y² = ${r2}~. A line has equation  ~y = ${line}~. The line meets the circle at the points A and B. Use algebra to find the coordinates of A and B. Show clear algebraic working.`,
        parts: [{ label: "", steps: [
          { ask: `Substitute ~y = ${line}~ into the circle's equation. Simplify to the form ax² + bx + c = 0`, kind: "quad", ans: asc(A, B, C), show: Q,
            marks: [["M1", `for x² + (${line})² = ${r2}`], ["M1", `for expanding and simplifying to ${Q} oe (allow 2 of the 3 terms correct)`]],
            hint: `(${line})² = (${line})(${line}). Expand it, add the x², then subtract ${r2}.`,
            award: t => eqHits(t[0], asc(A, B, C)) >= 2 ? 1 : 0 },
          { ask: "Solve your quadratic to find the two values of x.", kind: "sols", ans: [P1[0], P2[0]], show: ors([show(P1[0]), show(P2[0])]),
            marks: [["M1", "for solving their 3-term quadratic by any correct method"], ["A1", `for x = ${show(P1[0])} and x = ${show(P2[0])}`]],
            hint: A !== 1 ? `Divide every term by ${A} first if you can, then factorise.` : "Factorise, or use the quadratic formula.",
            award: (t, h) => h.solHits({ ans: [P1[0], P2[0]] }, t[0]) >= 1 ? 1 : 0 },
          { ask: "Find the matching values of y. Write the coordinates of A and B.", kind: "pts", ans: [P1, P2], show: pts,
            marks: [["A1", `for ${pts}, correctly paired`]],
            hint: `Put each x into y = ${line}, not into the circle (that would give two y values each).` }
        ] }],
        w: [`~x² + (${line})² = ${r2}~`, `~x² + ${quad(m * m, 2 * m * k, k * k)} = ${r2}~`, `~${quad(1 + m * m, 2 * m * k, k * k - r2)} = 0~${g > 1 ? `, divide by ${g}: ~${Q}~` : ""}`, `~x = ${show(P1[0])}~ or ~x = ${show(P2[0])}~`, `**${pts}**`]
      };
    }),
    // A line that touches a curve (discriminant = 0).
    () => tryQ(() => {
      const x0 = nz(-4, 4), m = nz(-5, 5), b = m - 2 * x0, c = ri(-6, 8), k = c - x0 * x0, y0 = m * x0 + k;
      if (!b) return null;
      const cur = quad(1, b, c), ln = `${alg([[m, "x"]])} + k`, B = b - m;
      const Qs = `${alg([[1, "x²"], [B, "x"]])} ${c ? sgn(c) + " " : ""}− k = 0`;
      return {
        q: `A curve has equation  ~y = ${cur}~. A line has equation  ~y = ${ln}~, where k is a constant. The line meets the curve at exactly one point.`,
        parts: [
          { label: "(a)", q: "Find the value of k.", steps: [
            { ask: "Set the equations equal and rearrange to the form x² + bx + c = 0 (the number term will include k).", kind: "quad", ans: `x^2+${B}x+${c}-k`.replace(/\+-/g, "-"), show: Qs,
              marks: [["M1", `for ${Qs} oe`]],
              hint: `${cur} = ${ln}. Move everything to the left. Keep k as a letter.` },
            { ask: "The line meets the curve once, so the quadratic has one repeated root. Use b² − 4ac = 0 to find k.", kind: "num", neg: true, ans: k, label: "k =", show: `k = ${show(k)}`,
              marks: [["M1", `for (${show(B)})² − 4 × 1 × (${c ? show(c) + " − k" : "−k"}) = 0`], ["A1", `for k = ${show(k)}`]],
              hint: `Here a = 1, b = ${show(B)} and c = ${c ? show(c) + " − k" : "−k"}. Solve ${B * B} − 4(${c ? show(c) + " − k" : "−k"}) = 0.` }
          ] },
          { label: "(b)", q: "Find the coordinates of the point where the line meets the curve.", steps: [{ ask: "Find the coordinates of the point.", kind: "pair", ans: [x0, y0], show: `(${show(x0)}, ${show(y0)})`,
            marks: [["B1", `for (${show(x0)}, ${show(y0)})`]],
            hint: `With one repeated root, x = −b ÷ 2a = ${show(-B)} ÷ 2. Then use the line to find y.` }] }
        ],
        w: [`(a) ~${cur} = ${ln}~`, `~${Qs}~`, `One point, so ~b² − 4ac = 0~: ~${B * B} − 4(${c ? show(c) + " − k" : "−k"}) = 0~`, `~${B * B}${c ? " " + sgn(-4 * c) : ""} + 4k = 0~`, `**k = ${show(k)}**`, `(b) ~x = {${show(-B)}/2} = ${show(x0)}~, ~y = ${m === 1 ? "" : m === -1 ? "−" : show(m)}(${show(x0)}) ${sgn(k)} = ${show(y0)}~`, `**(${show(x0)}, ${show(y0)})**`]
      };
    })
  ];

  // Grades checked against the Maths Genie Edexcel IGCSE list (solving quadratics 5, triple brackets 6,
  // harder factorising / formula / algebraic fractions 7, completing the square / quadratic inequalities /
  // quadratic simultaneous equations 8-9) and against where each type sits in the 4MA1 Higher papers.
  const [fac, triple, rectQ] = G[6], [formula, csq1, ineq] = G[7], [simul, fracEq, pyth] = G[8];
  /* ---------- More styles and contexts (added after the borrowed indexes, so other pages keep theirs) ---------- */
  const K = window.IGK;
  const NQ = {};
  NQ.path = () => K.tryQ(() => {
    const a = ri(4, 12), b = ri(3, 10), x = ri(1, 3), A = (a + 2 * x) * (b + 2 * x), who = K.name();
    const c2 = 4, c1 = 2 * (a + b), c0 = a * b - A, g = [c2, c1, Math.abs(c0)].reduce((p, q) => { while (q) [p, q] = [q, p % q]; return p; });
    const eq = `${quad(c2 / g, c1 / g, c0 / g).replace(/^1x²/, "x²")} = 0`;
    return { q: `${who}'s garden is a rectangle ${a} m long and ${b} m wide. A path of width x metres is put all the way around the outside of the garden. The total area of the garden and the path is ${A} m².`,
      parts: [K.showPart("(a)", `Show that  ~${eq}~`, [["M1", `for (${a} + 2x)(${b} + 2x) = ${A}`], ["A1", "for completing the algebra to the given equation"]]),
        K.part("(b)", "Work out the width of the path.", K.num(x, { unit: "m" }), [["M1", "for solving the quadratic"], ["A1", `for ${x}`]], "Solve the equation from (a). The width must be positive.")],
      w: [`(a) ~(${a} + 2x)(${b} + 2x) = ${A}~`, `~4x² + ${c1}x + ${a * b} = ${A}~ → ~${eq}~`, `(b) Solving gives ~x = ${x}~ (the other solution is negative)`, `**${x} m**`] };
  });
  NQ.ball = () => K.tryQ(() => {
    const b = ri(8, 25), c = ri(1, 30), t = (b + Math.sqrt(b * b + 20 * c)) / 10, A = Math.round(t * 100) / 100;
    if (Math.abs(t * 100 % 1 - 0.5) < 0.05) return null;
    const what = pick(["A ball is thrown upwards from the top of a wall.", "A stone is thrown upwards from a bridge.", "A rocket is launched from a platform."]);
    return { q: `${what} Its height, h metres, above the ground t seconds later is given by  ~h = ${c} + ${b}t − 5t²~`,
      parts: [K.part("", "Work out the time it takes to reach the ground. Give your answer correct to 2 decimal places.", { kind: "num", ans: A, dp: 2, t: A.toFixed(2), show: A.toFixed(2) + " seconds", unit: "seconds" }, [["M1", `for ${c} + ${b}t − 5t² = 0`], ["M1", `for correct use of the quadratic formula`], ["A1", `for ${A.toFixed(2)}`]], "At the ground, h = 0.")],
      w: [`~5t² − ${b}t − ${c} = 0~`, `~t = {${b} ± √(${b * b} + ${20 * c})/10}~`, `~t = ${t.toFixed(4)}…~ (the other value is negative)`, `**${A.toFixed(2)} seconds**`] };
  });
  NQ.numbers = () => K.tryQ(() => {
    const T = ri(0, 1);
    if (T === 0) { const n = ri(4, 30) * 2, P = n * (n + 2);
      return { q: `The product of two consecutive positive even numbers is ${P}.`, parts: [K.part("", "Use algebra to find the two numbers. Write down the larger number.", K.num(n + 2), [["M1", `for n(n + 2) = ${P}`], ["M1", `for solving n² + 2n − ${P} = 0`], ["A1", `for ${n} and ${n + 2}`]], "Call the smaller number n.")],
        w: [`~n(n + 2) = ${P}~`, `~n² + 2n − ${P} = 0~ → ~(n − ${n})(n + ${n + 2}) = 0~`, `The numbers are ${n} and ${n + 2}`, `**${n + 2}**`] }; }
    const w = ri(3, 15), d = ri(2, 9), A = w * (w + d);
    return { q: `The length of a rectangular field is ${d} m more than its width. The area of the field is ${A} m².`,
      parts: [K.part("", "Work out the perimeter of the field.", K.num(2 * (2 * w + d), { unit: "m" }), [["M1", `for x(x + ${d}) = ${A}`], ["M1", `for solving x² + ${d}x − ${A} = 0`], ["A1", `for ${2 * (2 * w + d)}`]], "Call the width x metres.")],
      w: [`~x(x + ${d}) = ${A}~ → ~x² + ${d}x − ${A} = 0~`, `~(x − ${w})(x + ${w + d}) = 0~ so the width is ${w} m and the length ${w + d} m`, `~2(${w} + ${w + d}) = ${2 * (2 * w + d)}~`, `**${2 * (2 * w + d)} m**`] };
  });
  const grades = {
    5: G[5],
    6: [triple, rectQ, pyth, NQ.path, NQ.numbers],
    7: [fac, formula, fracEq, NQ.ball, NQ.numbers],
    8: [csq1, ineq, simul, NQ.path],
    9: G[9]
  };
  window.IGPRAC.quadratics = { cat: "algebra", name: "Quadratics", blurb: "Factorising, the formula, completing the square, inequalities and simultaneous equations", grades };
})();
