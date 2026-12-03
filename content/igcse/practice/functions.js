// IGCSE grade practice: Straight lines and functions. Original questions in the style of Edexcel 4MA1 Higher.
// Format: see content/igcse/practice.js.
(() => {
  const { ri, pick, show, alg, gcd, fr } = window.PR;
  const nz = (lo, hi) => { let v; do v = ri(lo, hi); while (!v); return v; };
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const lin = (a, b, v = "x") => alg([[a, v], [b, ""]]);
  const sgn = p => (p < 0 ? "− " : "+ ") + Math.abs(p);
  const pt = (x, y) => `(${show(x)}, ${show(y)})`;
  // y = mx + c with m = mn/md (a fraction) and c = cn/cd.
  const red = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return [n / g, d / g]; };
  const mStr = (n, d) => { [n, d] = red(n, d); if (d === 1) return n === 1 ? "" : n === -1 ? "−" : show(n); return `${n < 0 ? "−" : ""}{${Math.abs(n)}/${d}}`; };
  const cStr = (n, d) => { [n, d] = red(n, d); if (!n) return ""; return ` ${n < 0 ? "−" : "+"} ${d === 1 ? Math.abs(n) : `{${Math.abs(n)}/${d}}`}`; };
  const lineShow = (mn, md, cn, cd) => `y = ${mStr(mn, md) || ""}x${cStr(cn, cd)}`.replace("y = x", "y = x");
  const lineAns = (mn, md, cn, cd) => `y-(${mn}/${md})x-(${cn}/${cd})`;
  const lineT = (mn, md, cn, cd) => `y=(${mn}/${md})x+(${cn}/${cd})`;
  const line = (mn, md, cn, cd, extra = {}) => ({ kind: "line", ans: lineAns(mn, md, cn, cd), t: lineT(mn, md, cn, cd), show: lineShow(mn, md, cn, cd), label: "Equation", ...extra });
  const typedNum = t => { const v = window.IGX.num(String(t || "")); return v ? v.v : null; };

  const G = {};

  /* ---------- Grade 5 ---------- */
  G[5] = [
    // Function notation.
    () => tryQ(() => {
      const b = ri(1, 6), k = nz(-5, 5), a = ri(2, 7), c = nz(-9, 9), x = nz(-6, 9);
      const fk = k * k - b * k, m = a * x + c;
      return {
        q: `f(x) = x² − ${b === 1 ? "" : b}x      g(x) = ${lin(a, c)}`,
        parts: [
          { label: "(a)", q: `Find f(${show(k)})`, steps: [{ ask: "", kind: "num", neg: true, ans: fk, show: show(fk),
            marks: [["M1", `for (${show(k)})² − ${b} × (${show(k)})`], ["A1", `for ${show(fk)}`]],
            hint: `Put x = ${show(k)} into x² − ${b === 1 ? "" : b}x. Use brackets for negative numbers.` }] },
          { label: "(b)", q: `Solve g(x) = ${show(m)}`, steps: [{ ask: "", kind: "num", neg: true, label: "x =", ans: x, show: `x = ${show(x)}`,
            marks: [["M1", `for ${lin(a, c)} = ${show(m)}`], ["A1", `for x = ${show(x)}`]],
            hint: `Write ${lin(a, c)} = ${show(m)} and solve.` }] }
        ],
        w: [`(a) ~(${show(k)})² − ${b} × (${show(k)}) = ${k * k} ${sgn(-b * k)}~ = **${show(fk)}**`, `(b) ~${lin(a, c)} = ${show(m)}~, so ~${a}x = ${show(m - c)}~`, `**x = ${show(x)}**`]
      };
    }),
    // Gradient from two points.
    () => tryQ(() => {
      const x1 = ri(-6, 6), y1 = ri(-8, 8), x2 = ri(-6, 8), y2 = ri(-8, 10);
      if (x1 === x2 || y1 === y2) return null;
      const [n, d] = red(y2 - y1, x2 - x1);
      return {
        q: `A is the point ${pt(x1, y1)}. B is the point ${pt(x2, y2)}.`,
        parts: [{ label: "", q: "Work out the gradient of the line AB.", steps: [{ ask: "", kind: "frac", ans: [n, d], t: `${n}/${d}`, show: d === 1 ? show(n) : fr(n, d), label: "Gradient",
          marks: [["M1", `for {${show(y2)} − ${y1 < 0 ? `(${show(y1)})` : y1}/${show(x2)} − ${x1 < 0 ? `(${show(x1)})` : x1}}`], ["A1", `for ${d === 1 ? show(n) : `${show(n)}/${d}`}`]],
          hint: "Gradient = change in y ÷ change in x." }] }],
        w: [`Change in y: ~${show(y2)} − ${y1 < 0 ? `(${show(y1)})` : y1} = ${show(y2 - y1)}~`, `Change in x: ~${show(x2)} − ${x1 < 0 ? `(${show(x1)})` : x1} = ${show(x2 - x1)}~`, `**${d === 1 ? show(n) : fr(n, d)}**`]
      };
    }),
    // Line with a given gradient through a point.
    () => tryQ(() => {
      const m = nz(-5, 5), a = nz(-5, 6), b = ri(-9, 12), c = b - m * a;
      return {
        q: `The line L has gradient ${show(m)} and passes through the point ${pt(a, b)}.`,
        parts: [{ label: "", q: "Find an equation of L.", steps: [{ ask: "", ...line(m, 1, c, 1),
          marks: [["M1", `for y = ${show(m)}x + c with x = ${show(a)}, y = ${show(b)} substituted, or y − ${b < 0 ? `(${show(b)})` : b} = ${show(m)}(x − ${a < 0 ? `(${show(a)})` : a})`], ["A1", `for ${lineShow(m, 1, c, 1)}`]],
          hint: `Use y = mx + c with m = ${show(m)}. Put in x = ${show(a)} and y = ${show(b)} to find c.` }] }],
        w: [`~y = ${mStr(m, 1)}x + c~`, `~${show(b)} = ${show(m)} × ${a < 0 ? `(${show(a)})` : a} + c~, so ~c = ${show(c)}~`, `**${lineShow(m, 1, c, 1)}**`]
      };
    })
  ];

  /* ---------- Grade 6 ---------- */
  G[6] = [
    // Line through two points.
    () => tryQ(() => {
      const m = nz(-4, 4), x1 = ri(-5, 3), x2 = x1 + ri(1, 5), c = ri(-8, 8), y1 = m * x1 + c, y2 = m * x2 + c;
      return {
        q: `The line L passes through the points ${pt(x1, y1)} and ${pt(x2, y2)}.`,
        parts: [{ label: "", q: "Find an equation of L.", steps: [{ ask: "", ...line(m, 1, c, 1),
          marks: [["M1", `for the gradient: {${show(y2)} − ${y1 < 0 ? `(${show(y1)})` : y1}/${show(x2)} − ${x1 < 0 ? `(${show(x1)})` : x1}} = ${show(m)}`], ["M1", `for substituting a point into y = ${show(m)}x + c`], ["A1", `for ${lineShow(m, 1, c, 1)}`]],
          hint: "Find the gradient first. Then put one of the points into y = mx + c to find c." }] }],
        w: [`Gradient: ~{${show(y2 - y1)}/${show(x2 - x1)}} = ${show(m)}~`, `~${show(y1)} = ${show(m)} × ${x1 < 0 ? `(${show(x1)})` : x1} + c~, so ~c = ${show(c)}~`, `**${lineShow(m, 1, c, 1)}**`]
      };
    }),
    // Parallel line.
    () => tryQ(() => {
      const k = pick([2, 3, 4]), m = nz(-4, 4), c0 = nz(-9, 9), a = nz(-5, 5), b = ri(-8, 12), c = b - m * a;
      // L: k y = k m x + k c0, written with x on the left sometimes.
      const Lq = Math.random() < 0.5 ? `${k}y = ${alg([[k * m, "x"], [k * c0, ""]])}` : `${k}y ${k * m > 0 ? "−" : "+"} ${Math.abs(k * m) === 1 ? "" : Math.abs(k * m)}x = ${show(k * c0)}`;
      return {
        q: `The line L has equation  ~${Lq}~`,
        parts: [{ label: "", q: `Find an equation of the line that is parallel to L and passes through the point ${pt(a, b)}.`, steps: [{ ask: "", ...line(m, 1, c, 1),
          marks: [["M1", `for the gradient of L: ${show(m)}`], ["M1", `for substituting (${show(a)}, ${show(b)}) into y = ${show(m)}x + c`], ["A1", `for ${lineShow(m, 1, c, 1)}`]],
          hint: "Rearrange L into the form y = mx + c to find its gradient. Parallel lines have the same gradient." }] }],
        w: [`L: ~y = ${lin(m, c0)}~, so the gradient is ${show(m)}.`, `~${show(b)} = ${show(m)} × ${a < 0 ? `(${show(a)})` : a} + c~, so ~c = ${show(c)}~`, `**${lineShow(m, 1, c, 1)}**`]
      };
    }),
    // Perpendicular line.
    () => tryQ(() => {
      const p = nz(-4, 4), q = ri(1, 3), c0 = nz(-6, 6), a = p * nz(-2, 2), b = ri(-8, 10);
      if (gcd(p, q) !== 1) return null;
      // L gradient p/q, perpendicular gradient −q/p. c = b + (q/p) a (integer since p | a)
      const c = b + q * a / p;
      return {
        q: `The line L has equation  ~y = ${mStr(p, q)}x ${sgn(c0)}~`,
        parts: [{ label: "", q: `Find an equation of the line that is perpendicular to L and passes through the point ${pt(a, b)}.`, steps: [{ ask: "", ...line(-q, p, c, 1),
          marks: [["M1", `for the perpendicular gradient: ${mStr(-q, p) === "−" ? "−1" : mStr(-q, p) || "1"}`], ["M1", `for substituting (${show(a)}, ${show(b)}) into y = mx + c with their perpendicular gradient`], ["A1", `for ${lineShow(-q, p, c, 1)}`]],
          hint: "The gradients of perpendicular lines multiply to −1. Turn the gradient upside down and change its sign." }] }],
        w: [`Gradient of L: ~${mStr(p, q) || "1"}~. Perpendicular gradient: ~${mStr(-q, p) === "−" ? "−1" : mStr(-q, p) || "1"}~`, `~${show(b)} = ${mStr(-q, p) === "−" ? "−1" : mStr(-q, p) || "1"} × ${a < 0 ? `(${show(a)})` : a} + c~, so ~c = ${show(c)}~`, `**${lineShow(-q, p, c, 1)}**`]
      };
    })
  ];

  /* ---------- Grade 7 ---------- */
  G[7] = [
    // Inverse of a linear function.
    () => tryQ(() => {
      const a = ri(2, 9), b = nz(-9, 9), c = ri(2, 7), T = ri(0, 1);
      if (T === 0) { // f(x) = (a x + b)/c -> f⁻¹(x) = (c x − b)/a
        if (gcd(a, c) !== 1) return null;
        const sh = `f⁻¹(x) = {${c}x ${sgn(-b)}/${a}}`;
        return {
          q: `f(x) = {${lin(a, b)}/${c}}`,
          parts: [{ label: "", q: "Find f⁻¹(x)", steps: [{ ask: "", kind: "formula", v: "q", ans: `(${c}*x-(${b}))/${a}`, t: `(${c}x-(${b}))/${a}`, label: "f⁻¹(x) =", show: sh,
            marks: [["M1", `for y = {${lin(a, b)}/${c}} rearranged to x = …, or swapping x and y, e.g. ${c}y = ${lin(a, b)}`], ["A1", `for {${c}x ${sgn(-b)}/${a}}`]],
            hint: `Write y = {${lin(a, b)}/${c}} and make x the subject. Then write the answer in terms of x.` }] }],
          w: [`~y = {${lin(a, b)}/${c}}~`, `~${c}y = ${lin(a, b)}~`, `~x = {${c}y ${sgn(-b)}/${a}}~`, `**${sh}**`]
        };
      }
      // f(x) = a(x + b) -> f⁻¹(x) = x/a − b
      const sh = `f⁻¹(x) = {x/${a}} ${sgn(-b)}`;
      return {
        q: `f(x) = ${a}(x ${sgn(b)})`,
        parts: [{ label: "", q: "Find f⁻¹(x)", steps: [{ ask: "", kind: "formula", v: "q", ans: `x/${a}-(${b})`, t: `x/${a}-(${b})`, label: "f⁻¹(x) =", show: sh,
          marks: [["M1", `for y = ${a}(x ${sgn(b)}) rearranged to x = …`], ["A1", `for {x/${a}} ${sgn(-b)} or {x ${sgn(-a * b)}/${a}}`]],
          hint: `Write y = ${a}(x ${sgn(b)}) and make x the subject.` }] }],
        w: [`~y = ${a}(x ${sgn(b)})~`, `~{y/${a}} = x ${sgn(b)}~`, `~x = {y/${a}} ${sgn(-b)}~`, `**${sh}**`]
      };
    }),
    // Composite function as an expression.
    () => tryQ(() => {
      const a = ri(2, 6), b = nz(-7, 7), c = nz(-9, 9), gfFirst = Math.random() < 0.5;
      const f = lin(a, b), g = alg([[1, "x²"], [c, ""]]);
      if (gfFirst) {
        // gf(x) = (a x + b)² + c
        const A = `${a * a}x^2+${2 * a * b}x+${b * b + c}`.replace(/\+-/g, "-"), sh = `(${f})² ${sgn(c)}`;
        return {
          q: `f(x) = ${f}      g(x) = ${g}`,
          parts: [{ label: "", q: "Find gf(x)", steps: [{ ask: "", kind: "expr", expand: false, simplify: false, ans: A, t: `(${a}x+${b})^2+${c}`.replace(/\+-/g, "-"), label: "gf(x) =", show: `${sh}  or  ${alg([[a * a, "x²"], [2 * a * b, "x"], [b * b + c, ""]])}`,
            marks: [["M1", "for putting f(x) into g: (f(x))² " + sgn(c)], ["A1", `for ${sh} or ${alg([[a * a, "x²"], [2 * a * b, "x"], [b * b + c, ""]])}`]],
            hint: "gf(x) means do f first, then g. Put the whole of f(x) in place of x in g(x)." }] }],
          w: ["gf(x) = g(f(x))", `~= (${f})² ${sgn(c)}~`, `**${alg([[a * a, "x²"], [2 * a * b, "x"], [b * b + c, ""]])}**`]
        };
      }
      // fg(x) = a(x² + c) + b
      const A = `${a}x^2+${a * c + b}`.replace(/\+-/g, "-"), sh = alg([[a, "x²"], [a * c + b, ""]]);
      return {
        q: `f(x) = ${f}      g(x) = ${g}`,
        parts: [{ label: "", q: "Find fg(x). Simplify your answer.", steps: [{ ask: "", kind: "expr", ans: A, label: "fg(x) =", show: sh,
          marks: [["M1", `for ${a}(${g}) ${sgn(b)}`], ["A1", `for ${sh}`]],
          hint: "fg(x) means do g first, then f. Put the whole of g(x) in place of x in f(x)." }] }],
        w: ["fg(x) = f(g(x))", `~= ${a}(${g}) ${sgn(b)}~`, `**${sh}**`]
      };
    }),
    // Composite values and solving.
    () => tryQ(() => {
      const a = ri(2, 5), b = nz(-6, 6), c = nz(-5, 5), k = nz(-4, 4), x = nz(-5, 6);
      const f = v => a * v + b, g = v => v * v + c;
      const fgk = f(g(k)), ffx = f(f(x));
      return {
        q: `f(x) = ${lin(a, b)}      g(x) = ${alg([[1, "x²"], [c, ""]])}`,
        parts: [
          { label: "(a)", q: `Find fg(${show(k)})`, steps: [{ ask: "", kind: "num", neg: true, ans: fgk, show: show(fgk),
            marks: [["M1", `for g(${show(k)}) = ${show(g(k))}`], ["A1", `for ${show(fgk)}`]],
            hint: `Work out g(${show(k)}) first, then put the answer into f.` }] },
          { label: "(b)", q: `Solve ff(x) = ${show(ffx)}`, steps: [{ ask: "", kind: "num", neg: true, label: "x =", ans: x, show: `x = ${show(x)}`,
            marks: [["M1", `for ff(x) = ${a}(${lin(a, b)}) ${sgn(b)} = ${lin(a * a, a * b + b)}`], ["M1", `for ${lin(a * a, a * b + b)} = ${show(ffx)}`], ["A1", `for x = ${show(x)}`]],
            hint: `ff(x) means put f(x) into f. Write it as an expression in x, then solve.`,
            award: t => { const v = typedNum(t[0]); return v != null && Math.abs(v - (ffx - b) / a) < 1e-9 ? 1 : 0; } }] }
        ],
        w: [`(a) ~g(${show(k)}) = ${show(g(k))}~, ~f(${show(g(k))}) = ${show(fgk)}~  **${show(fgk)}**`, `(b) ~ff(x) = ${a}(${lin(a, b)}) ${sgn(b)} = ${lin(a * a, a * b + b)}~`, `~${lin(a * a, a * b + b)} = ${show(ffx)}~, so ~${a * a}x = ${show(ffx - a * b - b)}~`, `**x = ${show(x)}**`]
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  G[8] = [
    // Inverse of f(x) = (ax + b)/(x − c).
    () => tryQ(() => {
      const a = ri(2, 6), b = nz(-9, 9), c = nz(-5, 5);
      if (a * c + b === 0) return null;
      // y(x − c) = ax + b -> xy − cy = ax + b -> x(y − a) = b + cy -> x = (cy + b)/(y − a)
      const sh = `f⁻¹(x) = {${lin(c, b)}/x − ${a}}`;
      return {
        q: `f(x) = {${lin(a, b)}/x ${sgn(-c)}}      x ≠ ${show(c)}`,
        parts: [{ label: "", q: "Find f⁻¹(x)", steps: [{ ask: "", kind: "formula", v: "q", ans: `(${c}*x+(${b}))/(x-${a})`, t: `(${c}x+(${b}))/(x-${a})`, label: "f⁻¹(x) =", show: sh,
          marks: [["M1", `for y(x ${sgn(-c)}) = ${lin(a, b)}`], ["M1", `for getting the x terms on one side: xy − ${a}x = ${lin(c, b, "y")}`], ["A1", `for {${lin(c, b)}/x − ${a}}`]],
          hint: "Write y = f(x), multiply both sides by the denominator, then collect the x terms and factorise." }] }],
        w: [`~y = {${lin(a, b)}/x ${sgn(-c)}}~`, `~xy ${sgn(-c)}y = ${lin(a, b)}~`, `~xy − ${a}x = ${lin(c, b, "y")}~`, `~x(y − ${a}) = ${lin(c, b, "y")}~`, `**${sh}**`]
      };
    }),
    // Transformations of a turning point.
    () => tryQ(() => {
      const p = nz(-5, 5), q = nz(-6, 6), d = nz(-4, 4), k = pick([2, 3]);
      const T = [
        [`y = f(x) ${sgn(d)}`, [p, q + d]], [`y = f(x ${sgn(-d)})`, [p + d, q]], ["y = −f(x)", [p, -q]],
        ["y = f(−x)", [-p, q]], [`y = ${k}f(x)`, [p, k * q]], [`y = f(x ${sgn(d)})`, [p - d, q]]
      ];
      const i1 = ri(0, 5); let i2; do i2 = ri(0, 5); while (i2 === i1 || (i1 % 2 === 1 && i2 % 2 === 1 && Math.abs(i1 - i2) === 4));
      const [e1, A1] = T[i1], [e2, A2] = T[i2];
      const mk = A => [["B1", `for ${pt(A[0], A[1])}`]];
      return {
        q: `The curve with equation y = f(x) has a maximum point at ${pt(p, q)}.`,
        parts: [
          { label: "(a)", q: `Write down the coordinates of the turning point of the curve with equation  ~${e1}~`, steps: [{ ask: "", kind: "pair", ans: A1, show: pt(...A1), marks: mk(A1), hint: "Think about how the graph moves or stretches. Apply the same change to the point." }] },
          { label: "(b)", q: `Write down the coordinates of the turning point of the curve with equation  ~${e2}~`, steps: [{ ask: "", kind: "pair", ans: A2, show: pt(...A2), marks: mk(A2), hint: "Think about how the graph moves or stretches. Apply the same change to the point." }] }
        ],
        w: [`(a) ~${e1}~: **${pt(...A1)}**`, `(b) ~${e2}~: **${pt(...A2)}**`]
      };
    }),
    // Solve fg(x) = k (quadratic).
    () => tryQ(() => {
      const b = ri(1, 12), c = nz(-6, 6), r = ri(1, 7), k = r * r - b;
      // f(x) = x² − b, g(x) = x + c, fg(x) = (x + c)² − b = k -> x = −c ± r
      const s1 = -c + r, s2 = -c - r;
      return {
        q: `f(x) = x² − ${b}      g(x) = x ${sgn(c)}`,
        parts: [{ label: "", q: `Solve fg(x) = ${show(k)}`, steps: [{ ask: "", kind: "sols", ans: [s1, s2], show: `x = ${show(s1)} or x = ${show(s2)}`,
          marks: [["M1", `for fg(x) = (x ${sgn(c)})² − ${b}`], ["M1", `for (x ${sgn(c)})² = ${r * r}, or a correct quadratic = 0`], ["A1", `for x = ${show(s1)} and x = ${show(s2)}`]],
          hint: "fg(x) means put g(x) into f. Then solve the equation.",
          award: (t, h) => h.solHits({ ans: [s1, s2] }, t[0]) === 1 ? 2 : 0 }] }],
        w: [`~fg(x) = (x ${sgn(c)})² − ${b}~`, `~(x ${sgn(c)})² − ${b} = ${show(k)}~, so ~(x ${sgn(c)})² = ${r * r}~`, `~x ${sgn(c)} = ±${r}~`, `**x = ${show(s1)} or x = ${show(s2)}**`]
      };
    })
  ];

  /* ---------- Grade 9 ---------- */
  const TRIP = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [1, 2, null], [2, 1, null]];
  G[9] = [
    // Tangent to a circle.
    () => tryQ(() => {
      const [a0, b0, r0] = pick(TRIP), sx = pick([1, -1]), sy = pick([1, -1]), a = sx * a0, b = sy * b0, R2 = r0 ? r0 * r0 : a * a + b * b;
      // tangent: a x + b y = R² -> y = −(a/b) x + R²/b
      const eq = lineShow(-a, b, R2, b);
      return {
        q: `The point P${pt(a, b)} lies on the circle with equation  ~x² + y² = ${R2}~`,
        parts: [{ label: "", q: "Find an equation of the tangent to the circle at P. Give your answer in the form y = mx + c", steps: [{ ask: "", ...line(-a, b, R2, b),
          marks: [["M1", `for the gradient of OP: ${mStr(b, a) || "1"}`], ["M1", `for the tangent gradient ${mStr(-a, b) === "−" ? "−1" : mStr(-a, b) || "1"} and substituting (${show(a)}, ${show(b)})`], ["A1", `for ${eq}`]] }] }],
        w: [`Gradient of the radius OP: ~{${show(b)}/${show(a)}}~`, `The tangent is perpendicular to the radius, so its gradient is ~${mStr(-a, b) === "−" ? "−1" : mStr(-a, b) || "1"}~`, `~${show(b)} = ${mStr(-a, b) === "−" ? "−1" : mStr(-a, b) || "1"} × ${a < 0 ? `(${show(a)})` : a} + c~`, `**${eq}**`]
      };
    }),
    // Inverse of a quadratic with a restricted domain.
    () => tryQ(() => {
      const a = ri(1, 6), b = nz(-9, 9), B = -2 * a, C = a * a + b;
      const sh = `f⁻¹(x) = ${a} + √(x ${sgn(-b)})`;
      return {
        q: `f(x) = ${alg([[1, "x²"], [B, "x"], [C, ""]])}      x ≥ ${a}`,
        parts: [{ label: "", q: "Find f⁻¹(x)", steps: [{ ask: "", kind: "formula", v: "q", ans: `${a}+√(x-(${b}))`, t: `${a}+√(x-(${b}))`, label: "f⁻¹(x) =", show: sh,
          marks: [["M1", `for completing the square: (x − ${a})² ${sgn(b)}`], ["M1", `for x − ${a} = √(y ${sgn(-b)}) (or with x and y swapped)`], ["A1", `for ${a} + √(x ${sgn(-b)})`]] }] }],
        w: [`~f(x) = (x − ${a})² ${sgn(b)}~`, `~y = (x − ${a})² ${sgn(b)}~, so ~(x − ${a})² = y ${sgn(-b)}~`, `As ~x ≥ ${a}~, ~x − ${a} = √(y ${sgn(-b)})~`, `**${sh}**`]
      };
    }),
    // Find a and b from function facts.
    () => tryQ(() => {
      const a = nz(-5, 6), b = nz(-9, 9), u = nz(-4, 5), Pv = a + b, Qv = a * u + b;
      if (a === 1 || u === 1) return null;
      return {
        q: `f(x) = ax + b   where a and b are constants.   f(1) = ${show(Pv)}   and   f⁻¹(${show(Qv)}) = ${show(u)}`,
        parts: [{ label: "", q: "Find the value of a and the value of b.", steps: [{ ask: "",
          fields: [{ label: "a =", kind: "num", neg: true, ans: a }, { label: "b =", kind: "num", neg: true, ans: b }], show: `a = ${show(a)}, b = ${show(b)}`,
          marks: [["M1", `for a + b = ${show(Pv)}`], ["M1", `for f(${show(u)}) = ${show(Qv)}: ${show(u)}a + b = ${show(Qv)}`], ["A1", `for a = ${show(a)} and b = ${show(b)}`]] }] }],
        w: [`~f(1) = a + b = ${show(Pv)}~`, `~f⁻¹(${show(Qv)}) = ${show(u)}~ means ~f(${show(u)}) = ${show(Qv)}~: ~${show(u)}a + b = ${show(Qv)}~`, `Subtract: ~${show(u - 1)}a = ${show(Qv - Pv)}~, so ~a = ${show(a)}~ and ~b = ${show(b)}~`, `**a = ${show(a)}, b = ${show(b)}**`]
      };
    })
  ];

  /* ---------- More styles and contexts ---------- */
  const K = window.IGK, { part } = K;
  const N = {};
  // Equation of a line read from its graph.
  N.lineGraph = () => tryQ(() => {
    const md = pick([1, 1, 2, 3]), mn = nz(-3, 3), c = ri(-4, 4);
    if (md > 1 && gcd(Math.abs(mn), md) !== 1) return null;
    const m = mn / md, ok = [-6, -3, 0, 3, 6].filter(x => Math.abs(m * x + c) <= 8 && Number.isInteger(m * x + c));
    if (ok.length < 2) return null;
    const svg = K.plot({ x: [-6, 6, 1, 2], y: [-8, 8, 1, 2], curves: [{ f: x => m * x + c, from: -6, to: 6 }], label: "A straight line on a coordinate grid", w: 360, h: 360 });
    return { q: "The diagram shows the straight line L.", svg,
      parts: [part("", "Find an equation of L.", line(mn, md, c, 1), [["M1", `for gradient ${md === 1 ? show(mn) : `${mn < 0 ? "−" : ""}${Math.abs(mn)}/${md}`}`], ["M1", `for y-intercept ${c}`], ["A1", `for ${lineShow(mn, md, c, 1)}`]], "Find where the line crosses the y-axis, and how far it goes up for each step across.")],
      w: [`Gradient: ~{change in y/change in x} = ${mStr(mn, md) || "1"}~`, `It crosses the y-axis at ~${c}~`, `**${lineShow(mn, md, c, 1)}**`] };
  });
  // Real-life straight line: fixed charge plus a rate.
  N.realLine = () => tryQ(() => {
    const C = pick([{ what: "A plumber charges a fixed call-out fee plus a cost for each hour worked.", u: "hours", one: "hour", fee: [30, 80], rate: [20, 60], r: 5 },
      { what: "A taxi company charges a fixed amount plus a cost for each kilometre travelled.", u: "km", one: "kilometre", fee: [2, 6], rate: [1, 3], r: 0.5 },
      { what: "A gym charges a joining fee plus a cost for each month of membership.", u: "months", one: "month", fee: [20, 60], rate: [15, 40], r: 5 }]);
    const F = ri(C.fee[0], C.fee[1]), R = Math.round(ri(C.rate[0] / C.r, C.rate[1] / C.r) * C.r * 100) / 100;
    const h1 = ri(2, 4), h2 = h1 + ri(2, 5), c1 = F + R * h1, c2 = F + R * h2, h3 = h2 + ri(2, 6), c3 = F + R * h3;
    const m2 = v => "£" + (Number.isInteger(v) ? v : v.toFixed(2));
    return { q: `${C.what} The cost for ${h1} ${C.u} is ${m2(c1)}. The cost for ${h2} ${C.u} is ${m2(c2)}.`,
      parts: [{ label: "(a)", q: `Work out the cost for each ${C.one} and the fixed charge.`, steps: [{ ask: "", fields: [{ label: `Cost per ${C.one}`, pre: "£", kind: "num", ans: R }, { label: "Fixed charge", pre: "£", kind: "num", ans: F }], show: `${m2(R)} per ${C.one}, fixed charge ${m2(F)}`,
          marks: [["M1", `for (${m2(c2)} − ${m2(c1)}) ÷ ${h2 - h1}`], ["A1", `for ${m2(R)}`], ["A1", `for ${m2(F)}`]], hint: "Compare the two costs. The extra cost is for the extra units." }] },
        part("(b)", `Work out the cost for ${h3} ${C.u}.`, K.money(c3), [["B1", `for ${m2(c3)}`]], "Fixed charge plus the cost for each unit.")],
      w: [`(a) ~(${show(c2)} − ${show(c1)}) ÷ (${h2} − ${h1}) = ${show(R)}~ per ${C.one}`, `Fixed charge ~${show(c1)} − ${h1} × ${show(R)} = ${show(F)}~`, `**${m2(R)}, ${m2(F)}**`, `(b) ~${show(F)} + ${h3} × ${show(R)} = ${show(c3)}~ **${m2(c3)}**`] };
  });
  // Find a constant from a composite.
  N.findK = () => tryQ(() => {
    const a = ri(2, 5), k = nz(-9, 9), x = nz(-4, 5), V = a * (a * x + k) + k;
    const T = ri(0, 1);
    if (T === 0) return { q: `f(x) = ${a}x + k   where k is a constant.   ff(${x}) = ${V}`,
      parts: [part("", "Work out the value of k.", K.num(k, { neg: true }), [["M1", `for ff(x) = ${a}(${a}x + k) + k or f(${x}) = ${a * x} + k`], ["M1", `for ${a * a * x} + ${a + 1}k = ${V}`], ["A1", `for k = ${k}`]], undefined, { label: "k =" })],
      w: [`~ff(x) = ${a}(${a}x + k) + k = ${a * a}x + ${a + 1}k~`, `~${a * a * x} + ${a + 1}k = ${V}~`, `**k = ${k}**`] };
    const b = nz(-6, 6), c = ri(2, 6), V2 = (c * x + b) * (c * x + b) + k;
    return { q: `f(x) = ${lin(c, b)}      g(x) = x² + k   where k is a constant.   gf(${x}) = ${V2}`,
      parts: [part("", "Work out the value of k.", K.num(k, { neg: true }), [["M1", `for f(${x}) = ${c * x + b}`], ["A1", `for k = ${k}`]], undefined, { label: "k =" })],
      w: [`~f(${x}) = ${c * x + b}~`, `~g(${c * x + b}) = ${(c * x + b) ** 2} + k = ${V2}~`, `**k = ${k}**`] };
  });
  // A value of an inverse function.
  N.invVal = () => tryQ(() => {
    const a = ri(2, 7), b = nz(-9, 9), d = pick([1, 2, 3, 4]), x = nz(-6, 9);
    if (d > 1 && (a * x + b) % d !== 0) return null;
    const y = (a * x + b) / d, fx = d === 1 ? lin(a, b) : `{${lin(a, b)}/${d}}`;
    return { q: `f(x) = ${fx}`,
      parts: [part("", `Find the value of f⁻¹(${show(y)})`, K.num(x, { neg: true }), [["M1", `for ${fx} = ${show(y)} or a correct inverse`], ["A1", `for ${x}`]])],
      w: [`f⁻¹(${show(y)}) is the value of x where ~f(x) = ${show(y)}~`, `~${lin(a, b)} = ${show(y * d)}~ so ~x = ${x}~`, `**${x}**`] };
  });
  // Value excluded from the domain.
  N.domain = () => tryQ(() => {
    const a = ri(2, 5), b = -ri(1, 9), n = ri(1, 9);
    const [p, q] = red(-b, a), v = -b / a;
    const T = ri(0, 1);
    if (T === 0) return { q: `f(x) = {${n}/${lin(a, b)}}`,
      parts: [part("", "State which value of x must be excluded from any domain of f.", q === 1 ? K.num(v, { neg: true }) : K.frac(p, q), [["B1", `for ${q === 1 ? show(v) : fr(p, q)}`]], undefined, { label: "x =" })],
      w: [`The denominator cannot be 0: ~${lin(a, b)} = 0~`, `**x = ${q === 1 ? show(v) : `{${p}/${q}}`}**`] };
    const c = ri(1, 9);
    return { q: `g(x) = √(x − ${c})`, parts: [part("", "Write down the smallest value of x in the domain of g.", K.num(c), [["B1", `for ${c}`]])],
      w: [`The number under the square root cannot be negative: ~x − ${c} ≥ 0~`, `**${c}**`] };
  });
  const R = { 5: [G[5][0], G[5][1], G[5][2], N.lineGraph], 6: [G[6][0], G[6][1], G[6][2], N.realLine, N.lineGraph], 7: [G[7][0], G[7][1], G[7][2], N.findK, N.invVal],
    8: [G[8][0], G[8][1], G[8][2], N.domain, N.findK], 9: [G[9][0], G[9][1], G[9][2]] };

  // Grades from the Maths Genie Edexcel IGCSE list (gradient and equation of a line 6, parallel and
  // perpendicular lines 6, functions 8-9, transforming graphs 8-9) and where each type sits in the 4MA1 papers.
  window.IGPRAC.functions = { cat: "algebra", name: "Straight lines and functions", blurb: "Gradients, equations of lines, composite and inverse functions, transformations", grades: R };
  // Straight lines only (no function notation), for the Year 8 Accelerated "Equation of a line" topic.
  // hidden: not listed on the IGCSE practice page, which already has the full topic above.
  window.IGPRAC.lines = { cat: "algebra", hidden: true, name: "Straight lines", blurb: "Gradients, equations of lines, parallel and perpendicular lines",
    grades: { 5: [G[5][1], G[5][2], N.lineGraph], 6: [G[6][0], G[6][1], G[6][2], N.realLine, N.lineGraph] } };
})();
