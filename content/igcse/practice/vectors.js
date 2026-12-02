// IGCSE grade practice: Vectors. Original questions in the style of Edexcel 4MA1 Higher.
// Format: see content/igcse/practice.js. Diagrams: content/igcse/practice/geom.js (IGGEO).
// Column vectors are written {{x,y}}; vectors a, b are bold (**a**). Vector answers in a and b use the expr kind.
(() => {
  const { ri, pick, show } = window.PR;
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const NOTE = "The diagram is not drawn accurately.";
  const geo = () => window.IGGEO;
  const nz = (a, b) => { let v; do v = ri(a, b); while (v === 0); return v; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const vec = (x, y) => `{{${show(x)},${show(y)}}}`;
  const colAns = (x, y) => ({ col: true, fields: [{ kind: "num", ans: x, t: String(x) }, { kind: "num", ans: y, t: String(y) }], show: vec(x, y) });
  const B = v => `**${v}**`;
  // A combination of vectors: terms = [[n, d, "a"], ...] -> { ans (typed form), show (display form) }.
  function lin(terms) {
    const T = terms.map(([n, d, v]) => { const g = gcd(n, d); return [n / g, d / g, v]; }).filter(t => t[0] !== 0);
    if (!T.length) return { ans: "0", show: "0" };
    const typed = T.map(([n, d, v], i) => { const a = Math.abs(n), sign = n < 0 ? (i ? " - " : "-") : i ? " + " : "";
      return sign + (d === 1 ? (a === 1 ? "" : a) : `${a}/${d}`) + v; }).join("");
    const disp = T.map(([n, d, v], i) => { const a = Math.abs(n), sign = n < 0 ? (i ? " − " : "−") : i ? " + " : "";
      return sign + (d === 1 ? (a === 1 ? "" : a) : `{${a}/${d}}`) + B(v); }).join("");
    return { ans: typed, show: disp };
  }
  const vexpr = (terms, extra = {}) => { const L = lin(terms); return { kind: "expr", ans: L.ans, t: L.ans, show: L.show, expand: false, ...extra }; };
  // Triangle OAB for vector diagrams, with extra named points given as fractions along sides.
  const tri = (P, o) => geo().poly(P, { order: ["O", "A", "B"], bold: true, label: "Triangle OAB", ...o });
  const BASE = { O: [0, 0], A: [1.2, 3.2], B: [5, 0.3] };
  const along = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];

  const G = {};

  /* ---------- Grade 5 ---------- */
  G[5] = [
    // ma + nb with column vectors.
    () => tryQ(() => {
      const a = [nz(-6, 7), nz(-6, 7)], b = [nz(-6, 7), nz(-6, 7)], m = ri(2, 4), n = pick([1, 2, 3]);
      const r = [m * a[0] + n * b[0], m * a[1] + n * b[1]];
      return {
        q: `${B("a")} = ${vec(...a)} and ${B("b")} = ${vec(...b)}`,
        parts: [{ label: "", q: `Work out ${m}${B("a")} + ${n === 1 ? "" : n}${B("b")} as a column vector.`, steps: [{ ask: "", ...colAns(...r),
          marks: [["M1", `for ${vec(m * a[0], m * a[1])} or ${vec(n * b[0], n * b[1])}`], ["A1", `for ${vec(...r)}`]],
          hint: "Multiply each number in the vector, then add the top numbers and add the bottom numbers." }] }],
        w: [`~${m}${B("a")} = ${vec(m * a[0], m * a[1])}~${n > 1 ? `, ~${n}${B("b")} = ${vec(n * b[0], n * b[1])}~` : ""}`, `**${vec(...r)}**`]
      };
    }),
    // Vector between two points.
    () => tryQ(() => {
      const A = [ri(-6, 8), ri(-6, 8)], Bp = [ri(-6, 8), ri(-6, 8)], d = [Bp[0] - A[0], Bp[1] - A[1]];
      if (!d[0] || !d[1]) return null;
      return {
        q: `A is the point (${show(A[0])}, ${show(A[1])}). B is the point (${show(Bp[0])}, ${show(Bp[1])}).`,
        parts: [{ label: "", q: "Write down [[AB]] as a column vector.", steps: [{ ask: "", ...colAns(...d),
          marks: [["B1", `for ${show(d[0])} on top`], ["B1", `for ${show(d[1])} at the bottom`]], hint: "How far across and how far up do you go to get from A to B?" }] }],
        w: [`~${show(Bp[0])} − ${show(A[0])} = ${show(d[0])}~ and ~${show(Bp[1])} − ${show(A[1])} = ${show(d[1])}~`, `**${vec(...d)}**`]
      };
    }),
    // Find c from an equation.
    () => tryQ(() => {
      const a = [nz(-8, 8), nz(-8, 8)], c = [nz(-6, 6), nz(-6, 6)], k = pick([2, 3]), b = [a[0] + k * c[0], a[1] + k * c[1]];
      return {
        q: `${B("a")} = ${vec(...a)} and ${B("b")} = ${vec(...b)}. ${B("a")} + ${k}${B("c")} = ${B("b")}`,
        parts: [{ label: "", q: `Find ${B("c")} as a column vector.`, steps: [{ ask: "", ...colAns(...c),
          marks: [["M1", `for ${k}${B("c")} = ${vec(k * c[0], k * c[1])}`], ["A1", `for ${vec(...c)}`]],
          hint: `Work out ${B("b")} − ${B("a")} first.` }] }],
        w: [`~${k}${B("c")} = ${B("b")} − ${B("a")} = ${vec(k * c[0], k * c[1])}~`, `~${B("c")} = ${vec(...c)}~`, `**${vec(...c)}**`]
      };
    })
  ];

  /* ---------- Grade 6 ---------- */
  const TRIPLES = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25], [9, 12, 15], [12, 16, 20]];
  G[6] = [
    // Magnitude.
    () => tryQ(() => {
      const [p, q, r] = pick(TRIPLES), sw = Math.random() < 0.5, x = (sw ? p : q) * pick([1, -1]), y = (sw ? q : p) * pick([1, -1]);
      return {
        q: `${B("p")} = ${vec(x, y)}`,
        parts: [{ label: "", q: `Work out the magnitude of ${B("p")}.`, steps: [{ ask: "", kind: "num", ans: r, t: String(r), show: String(r),
          marks: [["M1", `for √(${show(x)}² + ${show(y)}²)`], ["A1", `for ${r}`]], hint: "Use Pythagoras' theorem with the two numbers in the vector." }] }],
        w: [`~|${B("p")}| = √(${show(x)}² + ${show(y)}²)~`, `~= √${x * x + y * y} = ${r}~`, `**${r}**`]
      };
    }),
    // Find the scalars m and n.
    () => tryQ(() => {
      const a = [nz(-4, 5), nz(-4, 5)], b = [nz(-4, 5), nz(-4, 5)], m = nz(-4, 5), n = nz(-4, 5);
      if (a[0] * b[1] - a[1] * b[0] === 0) return null;
      const r = [m * a[0] + n * b[0], m * a[1] + n * b[1]];
      return {
        q: `${B("a")} = ${vec(...a)}, ${B("b")} = ${vec(...b)} and ${B("c")} = ${vec(...r)}. ~m${B("a")} + n${B("b")} = ${B("c")}~ where m and n are numbers.`,
        parts: [{ label: "", q: "Find the value of m and the value of n.", steps: [{ ask: "",
          fields: [{ label: "m =", kind: "num", ans: m, t: String(m), neg: true }, { label: "n =", kind: "num", ans: n, t: String(n), neg: true }], show: `m = ${show(m)}, n = ${show(n)}`,
          marks: [["M1", `for ${show(a[0])}m + ${show(b[0])}n = ${show(r[0])} and ${show(a[1])}m + ${show(b[1])}n = ${show(r[1])}`], ["M1", "for a correct method to eliminate m or n"], ["A1", `for m = ${show(m)} and n = ${show(n)}`]],
          hint: "Write one equation from the top numbers and one from the bottom numbers, then solve them." }] }],
        w: [`Top: ~${show(a[0])}m + ${show(b[0])}n = ${show(r[0])}~`, `Bottom: ~${show(a[1])}m + ${show(b[1])}n = ${show(r[1])}~`, `**m = ${show(m)}, n = ${show(n)}**`]
      };
    }),
    // AB and the midpoint in terms of a and b.
    () => {
      const M = along(BASE.A, BASE.B, 0.5);
      return {
        q: `OAB is a triangle. [[OA]] = ${B("a")} and [[OB]] = ${B("b")}. M is the midpoint of AB. ${NOTE}`,
        svg: tri({ ...BASE, M }, { arrows: [["O", "A"], ["O", "B"]], sides: { OA: "a", OB: "b" }, dashed: [["O", "M"]] }),
        parts: [
          { label: "(a)", q: `Find [[AB]] in terms of ${B("a")} and ${B("b")}.`, steps: [{ ask: "", ...vexpr([[-1, 1, "a"], [1, 1, "b"]]), marks: [["B1", `for −${B("a")} + ${B("b")} oe`]], hint: "To go from A to B, go from A back to O, then from O to B." }] },
          { label: "(b)", q: `Find [[OM]] in terms of ${B("a")} and ${B("b")}. Give your answer in its simplest form.`, steps: [{ ask: "", ...vexpr([[1, 2, "a"], [1, 2, "b"]]),
            marks: [["M1", `for ${B("a")} + {1/2}(${B("b")} − ${B("a")})`], ["A1", `for {1/2}${B("a")} + {1/2}${B("b")} oe`]], hint: "Go from O to A, then half of the way from A to B." }] }
        ],
        w: [`(a) ~[[AB]] = [[AO]] + [[OB]] = −${B("a")} + ${B("b")}~`, `**${B("b")} − ${B("a")}**`, `(b) ~[[OM]] = ${B("a")} + {1/2}(${B("b")} − ${B("a")})~`, `**{1/2}${B("a")} + {1/2}${B("b")}**`]
      };
    }
  ];

  /* ---------- Grade 7 ---------- */
  G[7] = [
    // Magnitude of a combination, to 1 d.p.
    () => tryQ(() => {
      const a = [nz(-5, 6), nz(-5, 6)], b = [nz(-5, 6), nz(-5, 6)], m = pick([2, 3]), r = [m * a[0] - b[0], m * a[1] - b[1]];
      const mag = Math.hypot(...r), A = Math.round(mag * 10) / 10;
      if (Number.isInteger(mag) || Math.abs((mag * 10) % 1 - 0.5) < 0.03) return null;
      return {
        q: `${B("a")} = ${vec(...a)} and ${B("b")} = ${vec(...b)}`,
        parts: [{ label: "", q: `Work out the magnitude of ${m}${B("a")} − ${B("b")}. Give your answer correct to 1 decimal place.`, steps: [{ ask: "", kind: "num", dp: 1, ans: A, t: A.toFixed(1), show: A.toFixed(1),
          marks: [["M1", `for ${vec(...r)}`], ["M1", `for √(${show(r[0])}² + ${show(r[1])}²)`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "Find the column vector first, then use Pythagoras' theorem." }] }],
        w: [`~${m}${B("a")} − ${B("b")} = ${vec(...r)}~`, `~√(${show(r[0])}² + ${show(r[1])}²) = √${r[0] ** 2 + r[1] ** 2} = ${show(mag, 3)}…~`, `**${A.toFixed(1)}**`]
      };
    }),
    // Parallelogram with a midpoint.
    () => {
      const side = pick(["AB", "CB"]);
      const P = { O: [0, 0], A: [4.2, 0], B: [5.6, 2.6], C: [1.4, 2.6] }, M = side === "AB" ? along(P.A, P.B, 0.5) : along(P.C, P.B, 0.5);
      // OM: midpoint of AB = a + ½c; midpoint of CB = c + ½a.  CM: from C to M.
      const OM = side === "AB" ? [[1, 1, "a"], [1, 2, "c"]] : [[1, 2, "a"], [1, 1, "c"]];
      const AM = side === "AB" ? [[1, 2, "c"]] : [[-1, 2, "a"], [1, 1, "c"]];
      const askFrom = side === "AB" ? "C" : "A", CM = side === "AB" ? [[1, 1, "a"], [-1, 2, "c"]] : AM;
      return {
        q: `OABC is a parallelogram. [[OA]] = ${B("a")} and [[OC]] = ${B("c")}. M is the midpoint of ${side}. ${NOTE}`,
        svg: geo().poly({ ...P, M }, { order: ["O", "A", "B", "C"], bold: true, arrows: [["O", "A"], ["O", "C"]], sides: { OA: "a", OC: "c" }, dashed: [["O", "M"], [askFrom, "M"]], label: "Parallelogram OABC" }),
        parts: [
          { label: "(a)", q: `Find [[OM]] in terms of ${B("a")} and ${B("c")}.`, steps: [{ ask: "", ...vexpr(OM), marks: [["M1", "for a correct route from O to M"], ["A1", `for ${lin(OM).show} oe`]], hint: "Opposite sides of a parallelogram are equal and parallel." }] },
          { label: "(b)", q: `Find [[${askFrom}M]] in terms of ${B("a")} and ${B("c")}.`, steps: [{ ask: "", ...vexpr(CM), marks: [["M1", `for a correct route from ${askFrom} to M`], ["A1", `for ${lin(CM).show} oe`]], hint: `Start at ${askFrom} and walk along the sides of the parallelogram to M.` }] }
        ],
        w: [`(a) ~[[OM]] = ${side === "AB" ? `[[OA]] + {1/2}[[AB]] = ${B("a")} + {1/2}${B("c")}` : `[[OC]] + {1/2}[[CB]] = ${B("c")} + {1/2}${B("a")}`}~`, `**${lin(OM).show}**`,
          `(b) ~[[${askFrom}M]] = ${side === "AB" ? `[[CB]] + {1/2}[[BA]] = ${B("a")} − {1/2}${B("c")}` : `[[AB]] + {1/2}[[BC]] = ${B("c")} − {1/2}${B("a")}`}~`, `**${lin(CM).show}**`]
      };
    },
    // A point dividing AB in a ratio.
    () => tryQ(() => {
      const m = ri(1, 4), n = ri(1, 4); if (gcd(m, n) > 1 || m === n) return null;
      const s = m + n, P = along(BASE.A, BASE.B, m / s), OP = [[n, s, "a"], [m, s, "b"]];
      return {
        q: `OAB is a triangle. [[OA]] = ${B("a")} and [[OB]] = ${B("b")}. P is the point on AB such that AP : PB = ${m} : ${n}. ${NOTE}`,
        svg: tri({ ...BASE, P }, { arrows: [["O", "A"], ["O", "B"]], sides: { OA: "a", OB: "b" }, dashed: [["O", "P"]] }),
        parts: [{ label: "", q: `Find [[OP]] in terms of ${B("a")} and ${B("b")}. Give your answer in its simplest form.`, steps: [{ ask: "", ...vexpr(OP),
          marks: [["M1", `for [[AB]] = ${B("b")} − ${B("a")}`], ["M1", `for ${B("a")} + {${m}/${s}}(${B("b")} − ${B("a")})`], ["A1", `for ${lin(OP).show} oe`]],
          hint: `P is {${m}/${s}} of the way from A to B.` }] }],
        w: [`~[[AB]] = ${B("b")} − ${B("a")}~`, `~[[OP]] = ${B("a")} + {${m}/${s}}(${B("b")} − ${B("a")})~`, `**${lin(OP).show}**`]
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  G[8] = [
    // MN in a triangle.
    () => tryQ(() => {
      const m = ri(1, 3), n = ri(1, 3); if (gcd(m, n) > 1 || m === n) return null;
      const s = m + n, M = along(BASE.O, BASE.A, m / s), N = along(BASE.A, BASE.B, 0.5);
      // OM = m/s a, ON = ½a + ½b, MN = (½ − m/s) a + ½ b.
      const MN = [[s - 2 * m, 2 * s, "a"], [1, 2, "b"]];
      return {
        q: `OAB is a triangle. [[OA]] = ${B("a")} and [[OB]] = ${B("b")}. M is the point on OA such that OM : MA = ${m} : ${n}. N is the midpoint of AB. ${NOTE}`,
        svg: tri({ ...BASE, M, N }, { arrows: [["O", "A"], ["O", "B"]], sides: { OA: "a", OB: "b" }, extra: [["M", "N"]], label: "Triangle OAB with M on OA and N on AB" }),
        parts: [{ label: "", q: `Find [[MN]] in terms of ${B("a")} and ${B("b")}. Give your answer in its simplest form.`, steps: [{ ask: "", ...vexpr(MN),
          marks: [["M1", `for [[MA]] = {${n}/${s}}${B("a")} or [[AN]] = {1/2}(${B("b")} − ${B("a")})`], ["M1", `for {${n}/${s}}${B("a")} + {1/2}(${B("b")} − ${B("a")})`], ["A1", `for ${lin(MN).show} oe`]],
          hint: "Go from M to A, then from A to N." }] }],
        w: [`~[[MN]] = [[MA]] + [[AN]] = {${n}/${s}}${B("a")} + {1/2}(${B("b")} − ${B("a")})~`, `**${lin(MN).show}**`]
      };
    }),
    // Collinear points: find k.
    () => tryQ(() => {
      const A = [ri(-4, 4), ri(-4, 4)], d = [nz(-4, 4), nz(-4, 4)], t = pick([2, 3, 4]);
      if (gcd(d[0], d[1]) > 1) return null;
      const Bp = [A[0] + d[0], A[1] + d[1]], C = [A[0] + t * d[0], A[1] + t * d[1]];
      return {
        q: `[[OA]] = ${vec(...A)}, [[OB]] = ${vec(...Bp)} and [[OC]] = ${vec(C[0], C[1]).replace(`,${show(C[1])}}}`, ",k}}")}. The points A, B and C lie on a straight line.`,
        parts: [{ label: "", q: "Find the value of k.", steps: [{ ask: "", kind: "num", ans: C[1], t: String(C[1]), neg: true, show: `k = ${show(C[1])}`,
          marks: [["M1", `for [[AB]] = ${vec(...d)}`], ["M1", `for [[AC]] = ${t}[[AB]] or ${vec(C[0] - A[0], C[1] - A[1])}`], ["A1", `for ${show(C[1])}`]],
          hint: "Find [[AB]]. [[AC]] must be a multiple of [[AB]]." }] }],
        w: [`~[[AB]] = ${vec(...d)}~`, `Across: ~${show(C[0])} − ${show(A[0])} = ${show(t * d[0])}~, so ~[[AC]] = ${t}[[AB]]~`, `~k = ${show(A[1])} + ${t} × ${show(d[1])} = ${show(C[1])}~`, `**k = ${show(C[1])}**`]
      };
    }),
    // Magnitude given: find k.
    () => tryQ(() => {
      const [p, q, r] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [20, 21, 29], [7, 24, 25], [12, 35, 37]]), c = q - p;
      return {
        q: `${B("v")} = ${vec(1, 1).replace("1,1", `k,k + ${c}`)} where k > 0. The magnitude of ${B("v")} is ${r}.`,
        parts: [{ label: "", q: "Work out the value of k.", steps: [{ ask: "", kind: "num", ans: p, t: String(p), show: `k = ${p}`,
          marks: [["M1", `for k² + (k + ${c})² = ${r}²`], ["M1", `for 2k² + ${2 * c}k ${c * c - r * r < 0 ? "−" : "+"} ${Math.abs(c * c - r * r)} = 0 or a correct method to solve`], ["A1", `for k = ${p}`]],
          hint: "Use Pythagoras' theorem to make a quadratic equation in k." }] }],
        w: [`~k² + (k + ${c})² = ${r * r}~`, `~2k² + ${2 * c}k − ${r * r - c * c} = 0~, so ~k² + ${c}k − ${(r * r - c * c) / 2} = 0~`, `~(k − ${p})(k + ${q}) = 0~, and ~k > 0~`, `**k = ${p}**`]
      };
    })
  ];

  /* ---------- Grade 9 ---------- */
  const FR = [[1, 3], [1, 2], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]];
  G[9] = [
    // P on OA, Q on AB, PQ meets OB extended at R: OR = k b.
    () => tryQ(() => {
      const [pn, pd] = pick(FR), [qn, qd] = pick(FR), p = pn / pd, q = qn / qd;
      if (p + q <= 1.15) return null;
      // k = pq / (p + q − 1)
      const kn = pn * qn, kd = pn * qd + qn * pd - pd * qd, g = gcd(kn, kd), K = [kn / g, kd / g];
      if (K[1] > 12 || K[0] / K[1] > 4) return null;
      const P = along(BASE.O, BASE.A, p), Q = along(BASE.A, BASE.B, q), R = [BASE.B[0] * K[0] / K[1], BASE.B[1] * K[0] / K[1]];
      const ks = K[1] === 1 ? String(K[0]) : `{${K[0]}/${K[1]}}`;
      return {
        q: `OAB is a triangle. [[OA]] = ${B("a")} and [[OB]] = ${B("b")}. P is the point on OA such that OP : PA = ${pn} : ${pd - pn}. Q is the point on AB such that AQ : QB = ${qn} : ${qd - qn}. The line PQ meets the line OB extended at R. [[OR]] = k${B("b")}. ${NOTE}`,
        svg: geo().poly({ ...BASE, P, Q, R }, { order: ["O", "A", "B"], bold: true, arrows: [["O", "A"], ["O", "B"]], sides: { OA: "a", OB: "b" }, extra: [["P", "R"], ["B", "R"]], w: 360, h: 240, label: "Triangle OAB with line PQ extended to R on OB extended" }),
        parts: [{ label: "", q: "Work out the value of k.", steps: [{ ask: "", kind: "frac", ans: K, t: K[1] === 1 ? String(K[0]) : `${K[0]}/${K[1]}`, show: `k = ${ks}`,
          marks: [["M1", `for [[PQ]] = ${lin([[pd * qd - pn * qd - qn * pd, pd * qd, "a"], [qn, qd, "b"]]).show} oe`], ["M1", `for [[PR]] = −{${pn}/${pd}}${B("a")} + k${B("b")}`], ["M1", "for comparing coefficients, as [[PR]] is a multiple of [[PQ]]"], ["A1", `for ${ks}`]] }] }],
        w: [`~[[OQ]] = ${B("a")} + {${qn}/${qd}}(${B("b")} − ${B("a")})~, so ~[[PQ]] = ${lin([[pd * qd - pn * qd - qn * pd, pd * qd, "a"], [qn, qd, "b"]]).show}~`,
          `~[[PR]] = −{${pn}/${pd}}${B("a")} + k${B("b")}~ is a multiple of [[PQ]]`, "Compare the ratio of the coefficients of **a** and **b**, then solve for k.", `**k = ${ks}**`]
      };
    }),
    // Intersection ratio OX : XQ.
    () => tryQ(() => {
      const m = ri(1, 4), n = ri(1, 4), [u, v] = pick([[1, 2], [2, 3], [3, 4], [3, 5], [2, 5]]);
      if (gcd(m, n) > 1) return null;
      // OX : XQ = u(m+n) : m(v−u)
      let r1 = u * (m + n), r2 = m * (v - u); const g = gcd(r1, r2); r1 /= g; r2 /= g;
      if (r1 > 20 || r2 > 20) return null;
      const q = m / (m + n), r = u / v, Q = along(BASE.A, BASE.B, q), M = along(BASE.O, BASE.B, r), s = 1 / (1 - q + q / r), X = [Q[0] * s, Q[1] * s];
      return {
        q: `OAB is a triangle. [[OA]] = ${B("a")} and [[OB]] = ${B("b")}. Q is the point on AB such that AQ : QB = ${m} : ${n}. M is the point on OB such that OM : MB = ${u} : ${v - u}. The lines OQ and AM meet at X. ${NOTE}`,
        svg: geo().poly({ ...BASE, Q, M, X }, { order: ["O", "A", "B"], bold: true, arrows: [["O", "A"]], sides: { OA: "a" }, extra: [["O", "Q"], ["A", "M"]], w: 340, h: 250, label: "Triangle OAB with lines OQ and AM meeting at X" }),
        parts: [{ label: "", q: "Find the ratio OX : XQ.", steps: [{ ask: "", kind: "ratio", ans: [r1, r2], t: `${r1}:${r2}`, show: `${r1} : ${r2}`,
          marks: [["M1", `for [[OQ]] = ${lin([[n, m + n, "a"], [m, m + n, "b"]]).show} oe`], ["M1", `for [[OX]] = λ[[OQ]] and [[OX]] = ${B("a")} + μ(${lin([[u, v, "b"]]).show} − ${B("a")})`], ["M1", "for equating coefficients and solving"], ["A1", `for ${r1} : ${r2}`]] }] }],
        w: [`~[[OQ]] = ${lin([[n, m + n, "a"], [m, m + n, "b"]]).show}~ and ~[[OM]] = ${lin([[u, v, "b"]]).show}~`, `Let ~[[OX]] = λ[[OQ]] = ${B("a")} + μ([[OM]] − ${B("a")})~`, `Compare coefficients of **a** and **b** to find ~λ = ${show(s, 4).replace(/(\.\d{3})\d+/, "$1")}~ as a fraction`, `**${r1} : ${r2}**`]
      };
    }),
    // Regular hexagon.
    () => tryQ(() => {
      // Hexagon ABCDEF: AB = a, BC = b, CD = b − a, DE = −a, EF = −b, FA = a − b.
      const ST = { AB: [1, 0], BC: [0, 1], CD: [-1, 1], DE: [-1, 0], EF: [0, -1], FA: [1, -1] }, L = "ABCDEF";
      const route = (from, to) => { let i = L.indexOf(from), v = [0, 0]; while (L[i] !== to) { const s = ST[L[i] + L[(i + 1) % 6]]; v = [v[0] + s[0], v[1] + s[1]]; i = (i + 1) % 6; } return v; };
      const [from, mid1, mid2] = pick([["A", "C", "D"], ["A", "D", "E"], ["B", "D", "E"], ["F", "C", "D"], ["B", "E", "F"]]);
      // M is the midpoint of mid1 mid2.
      const toM1 = route(from, mid1), half = ST[mid1 + mid2], V = [toM1[0] + half[0] / 2, toM1[1] + half[1] / 2];
      const terms = [[Math.round(V[0] * 2), 2, "a"], [Math.round(V[1] * 2), 2, "b"]];
      // A at the bottom left, going anticlockwise.
      const H = {};
      L.split("").forEach((c, i) => H[c] = [Math.cos((240 + 60 * i) * Math.PI / 180), Math.sin((240 + 60 * i) * Math.PI / 180)]);
      H.M = along(H[mid1], H[mid2], 0.5);
      return {
        q: `ABCDEF is a regular hexagon. [[AB]] = ${B("a")} and [[BC]] = ${B("b")}. M is the midpoint of ${mid1}${mid2}. ${NOTE}`,
        svg: geo().poly(H, { order: L.split(""), bold: true, arrows: [["A", "B"], ["B", "C"]], sides: { AB: "a", BC: "b" }, dashed: [[from, "M"]], label: "Regular hexagon ABCDEF" }),
        parts: [{ label: "", q: `Find [[${from}M]] in terms of ${B("a")} and ${B("b")}. Give your answer in its simplest form.`, steps: [{ ask: "", ...vexpr(terms),
          marks: [["M1", `for [[${mid1}${mid2}]] = ${lin([[half[0], 1, "a"], [half[1], 1, "b"]]).show}`], ["M1", `for a correct route from ${from} to M`], ["A1", `for ${lin(terms).show} oe`]] }] }],
        w: [`In a regular hexagon, [[CD]] = ${B("b")} − ${B("a")}, [[DE]] = −${B("a")}, [[EF]] = −${B("b")}, [[FA]] = ${B("a")} − ${B("b")}`, `~[[${from}${mid1}]] = ${lin([[toM1[0], 1, "a"], [toM1[1], 1, "b"]]).show}~, then add ~{1/2}[[${mid1}${mid2}]]~`, `**${lin(terms).show}**`]
      };
    })
  ];

  window.IGPRAC.vectors = { cat: "geometry", name: "Vectors", blurb: "Column vectors, magnitude and vector geometry", grades: G };
})();
