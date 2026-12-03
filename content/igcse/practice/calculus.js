// IGCSE grade practice: Differentiation. Original questions in the style of Edexcel 4MA1 Higher.
// Differentiation sits at grades 8-9 on the Maths Genie list; the simplest uses start at grade 7 (late in the papers).
// Format: see content/igcse/practice.js.
(() => {
  const { ri, pick, show, alg } = window.PR;
  const nz = (lo, hi) => { let v; do v = ri(lo, hi); while (!v); return v; };
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const X = window.IGX;
  const P = (...t) => alg(t);   // P([3, "x³"], [2, "x"], ...)
  const asc = s => s.replace(/\+-/g, "-");
  const br = v => v < 0 ? `(${show(v)})` : show(v);
  const pt = (x, y) => `(${show(x)}, ${show(y)})`;
  const typedIs = (t, v) => { const g = X.num(String(t || "")); return g && Math.abs(g.v - v) < 1e-9; };
  // y = 2x³ − 3(p + q)x² + 6pq x + c has turning points at x = p and x = q.
  const cubic = (p, q, c) => ({ k: [2, -3 * (p + q), 6 * p * q, c], f: x => 2 * x ** 3 - 3 * (p + q) * x * x + 6 * p * q * x + c });
  const cubicStr = k => P([k[0], "x³"], [k[1], "x²"], [k[2], "x"], [k[3], ""]);
  const dCubic = k => P([3 * k[0], "x²"], [2 * k[1], "x"], [k[2], ""]);

  const G = {};

  /* ---------- Grade 7 ---------- */
  G[7] = [
    // Differentiate a polynomial.
    () => tryQ(() => {
      const a = nz(-5, 6), b = nz(-8, 8), c = nz(-9, 9), d = ri(-12, 12);
      const y = P([a, "x³"], [b, "x²"], [c, "x"], [d, ""]), dy = P([3 * a, "x²"], [2 * b, "x"], [c, ""]);
      return {
        parts: [{ label: "", q: `~y = ${y}~   Find  {dy/dx}`, steps: [{ ask: "", kind: "expr", label: "dy/dx =", ans: asc(`${3 * a}x^2+${2 * b}x+${c}`), show: dy,
          marks: [["B1", `for two of the three terms ${P([3 * a, "x²"])}, ${P([2 * b, "x"])}, ${show(c)} correct`], ["B1", `for ${dy}`]],
          hint: "Multiply by the power, then take 1 off the power. A number on its own differentiates to 0.",
          award: t => { const A = X.poly(t[0] || ""), T = { x2: 3 * a, x1: 2 * b, "": c }; return A && Object.keys(T).filter(k => Math.abs((A[k] || 0) - T[k]) < 1e-9).length >= 2 ? 1 : 0; } }] }],
        w: [`~${P([a, "x³"])}~ → ~${P([3 * a, "x²"])}~,  ~${P([b, "x²"])}~ → ~${P([2 * b, "x"])}~,  ~${P([c, "x"])}~ → ~${show(c)}~${d ? `,  ~${show(d)}~ → 0` : ""}`, `**${dy}**`]
      };
    }),
    // Gradient at a point.
    () => tryQ(() => {
      const a = nz(-4, 5), b = nz(-9, 9), c = ri(-9, 9), k = nz(-4, 5), m = 2 * a * k + b;
      const y = P([a, "x²"], [b, "x"], [c, ""]);
      return {
        q: `A curve has equation  ~y = ${y}~`,
        parts: [{ label: "", q: `Find the gradient of the curve at the point where x = ${show(k)}`, steps: [{ ask: "", kind: "num", neg: true, label: "Gradient", ans: m, show: show(m),
          marks: [["M1", `for {dy/dx} = ${P([2 * a, "x"], [b, ""])}`], ["A1", `for ${show(m)}`]],
          hint: `Differentiate, then put x = ${show(k)} into dy/dx.` }] }],
        w: [`~{dy/dx} = ${P([2 * a, "x"], [b, ""])}~`, `~${2 * a} × ${br(k)} ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${show(m)}~`, `**${show(m)}**`]
      };
    }),
    // Where is the gradient equal to m?
    () => tryQ(() => {
      const a = nz(-4, 5), b = nz(-9, 9), c = ri(-9, 9), x = nz(-5, 6), m = 2 * a * x + b;
      const y = P([a, "x²"], [b, "x"], [c, ""]), Y = a * x * x + b * x + c;
      return {
        q: `A curve has equation  ~y = ${y}~   The gradient of the curve at the point A is ${show(m)}.`,
        parts: [{ label: "", q: "Find the coordinates of A.", steps: [{ ask: "", kind: "pair", ans: [x, Y], show: pt(x, Y),
          marks: [["M1", `for {dy/dx} = ${P([2 * a, "x"], [b, ""])}`], ["M1", `for ${P([2 * a, "x"], [b, ""])} = ${show(m)}`], ["A1", `for ${pt(x, Y)}`]],
          hint: `Differentiate and set dy/dx equal to ${show(m)}. Solve for x, then find y from the curve's equation.`,
          award: t => { const g = String(t[0] || "").match(/\(\s*(-?[\d.−-]+)/); return g && Math.abs(+g[1].replace("−", "-") - x) < 1e-9 ? 2 : 0; } }] }],
        w: [`~{dy/dx} = ${P([2 * a, "x"], [b, ""])} = ${show(m)}~, so ~x = ${show(x)}~`, `~y = ${a === 1 ? "" : a === -1 ? "−" : a}${br(x)}² ${b < 0 ? "−" : "+"} ${Math.abs(b)} × ${br(x)} ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${show(Y)}~`, `**${pt(x, Y)}**`]
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  G[8] = [
    // Both turning points of a cubic.
    () => tryQ(() => {
      const p = ri(-4, 3), q = p + ri(1, 5), c = ri(-10, 10), C = cubic(p, q, c);
      const A = [[p, C.f(p)], [q, C.f(q)]], sh = `${pt(...A[0])} and ${pt(...A[1])}`;
      if (Math.abs(C.f(p)) > 200 || Math.abs(C.f(q)) > 200) return null;
      return {
        q: `A curve has equation  ~y = ${cubicStr(C.k)}~`,
        parts: [{ label: "", q: "Find the coordinates of the turning points of the curve. Show clear algebraic working.", steps: [{ ask: "", kind: "pts", ans: A, show: sh,
          marks: [["M1", `for {dy/dx} = ${dCubic(C.k)}`], ["M1", `for ${dCubic(C.k)} = 0`], ["M1", `for solving to get x = ${show(p)} and x = ${show(q)}`], ["A1", `for ${sh}`]],
          hint: "At a turning point the gradient is 0. Differentiate, set dy/dx = 0 and solve.",
          award: (t, h) => { const g = h.pairs(t[0] || ""); if (!g) return 0; return g.filter(v => A.some(a => a[0] === v[0] && Math.abs(a[1] - v[1]) < 1e-9)).length === 1 ? 3 : g.some(v => v[0] === p || v[0] === q) ? 3 : 0; } }] }],
        w: [`~{dy/dx} = ${dCubic(C.k)}~`, `~${dCubic(C.k)} = 0~  →  ~6(x ${p < 0 ? "+ " + -p : "− " + p})(x ${q < 0 ? "+ " + -q : "− " + q}) = 0~`.replace("(x − 0)", "x"), `~x = ${show(p)}~: ~y = ${show(C.f(p))}~.   ~x = ${show(q)}~: ~y = ${show(C.f(q))}~`, `**${sh}**`]
      };
    }),
    // Gradient with a negative power.
    () => tryQ(() => {
      const a = nz(-3, 4), b = nz(-24, 24), k = pick([1, 2, 3, -1, -2, 4]), m = 2 * a * k - b / (k * k);
      if (!Number.isInteger(m * 4)) return null;
      return {
        q: `A curve has equation  ~y = ${P([a, "x²"])} ${b < 0 ? "−" : "+"} {${Math.abs(b)}/x}~`,
        parts: [{ label: "", q: `Find the gradient of the curve at the point where x = ${show(k)}`, steps: [{ ask: "", kind: "num", neg: true, label: "Gradient", ans: m, show: show(m),
          marks: [["B1", `for writing {${Math.abs(b)}/x} as ${Math.abs(b)}x⁻¹`], ["M1", `for {dy/dx} = ${P([2 * a, "x"])} ${-b < 0 ? "−" : "+"} ${Math.abs(b)}x⁻²`], ["A1", `for ${show(m)}`]],
          hint: `Write {${Math.abs(b)}/x} as ${Math.abs(b)}x⁻¹. Differentiating x⁻¹ gives −x⁻².` }] }],
        w: [`~y = ${P([a, "x²"])} ${b < 0 ? "−" : "+"} ${Math.abs(b)}x⁻¹~`, `~{dy/dx} = ${P([2 * a, "x"])} ${-b < 0 ? "−" : "+"} ${Math.abs(b)}x⁻²~`, `At ~x = ${show(k)}~: ~${2 * a} × ${br(k)} ${-b < 0 ? "−" : "+"} {${Math.abs(b)}/${k * k}} = ${show(m)}~`, `**${show(m)}**`]
      };
    }),
    // Velocity and acceleration.
    () => tryQ(() => {
      const a = ri(2, 9), b = ri(1, 20), k = ri(1, 6), v = 3 * k * k - 2 * a * k + b, acc = 6 * k - 2 * a;
      return {
        q: `A particle moves along a straight line. The displacement, s metres, of the particle from a fixed point O at time t seconds is given by  ~s = ${P([1, "t³"], [-a, "t²"], [b, "t"])}~`,
        parts: [
          { label: "(a)", q: `Find the velocity of the particle when t = ${k}`, steps: [{ ask: "", kind: "num", neg: true, ans: v, unit: "m/s", show: `${show(v)} m/s`,
            marks: [["M1", `for v = {ds/dt} = ${P([3, "t²"], [-2 * a, "t"], [b, ""])}`], ["A1", `for ${show(v)}`]],
            hint: "Velocity is the rate of change of displacement: differentiate s." }] },
          { label: "(b)", q: `Find the acceleration of the particle when t = ${k}`, steps: [{ ask: "", kind: "num", neg: true, ans: acc, unit: "m/s²", show: `${show(acc)} m/s²`,
            marks: [["M1", `for a = {dv/dt} = ${P([6, "t"], [-2 * a, ""])}`], ["A1", `for ${show(acc)}`]],
            hint: "Acceleration is the rate of change of velocity: differentiate v." }] }
        ],
        w: [`(a) ~v = {ds/dt} = ${P([3, "t²"], [-2 * a, "t"], [b, ""])}~`, `~3 × ${k}² − ${2 * a} × ${k} + ${b} = ${show(v)}~  **${show(v)} m/s**`, `(b) ~a = {dv/dt} = ${P([6, "t"], [-2 * a, ""])}~`, `~6 × ${k} − ${2 * a} = ${show(acc)}~  **${show(acc)} m/s²**`]
      };
    })
  ];

  /* ---------- Grade 9 ---------- */
  G[9] = [
    // Tangent at a point.
    () => tryQ(() => {
      const a = nz(-2, 3), b = nz(-5, 5), c = nz(-8, 8), d = ri(-9, 9), k = nz(-3, 3);
      const Y = a * k ** 3 + b * k * k + c * k + d, m = 3 * a * k * k + 2 * b * k + c, C = Y - m * k;
      if (!m) return null;
      const eq = `y = ${P([m, "x"], [C, ""])}`;
      return {
        q: `The point P with x-coordinate ${show(k)} lies on the curve with equation  ~y = ${P([a, "x³"], [b, "x²"], [c, "x"], [d, ""])}~`,
        parts: [{ label: "", q: "Find an equation of the tangent to the curve at P. Give your answer in the form y = mx + c", steps: [{ ask: "", kind: "line", ans: asc(`y-${m}x-${C}`).replace(/--/g, "+"), t: asc(`y=${m}x+${C}`), label: "Equation", show: eq,
          marks: [["M1", `for {dy/dx} = ${P([3 * a, "x²"], [2 * b, "x"], [c, ""])}`], ["M1", `for the gradient at P: ${show(m)}, and y = ${show(Y)}`], ["M1", `for substituting (${show(k)}, ${show(Y)}) into y = ${show(m)}x + c`], ["A1", `for ${eq}`]] }] }],
        w: [`~{dy/dx} = ${P([3 * a, "x²"], [2 * b, "x"], [c, ""])}~. At ~x = ${show(k)}~: gradient ~${show(m)}~`, `~y = ${show(Y)}~, so P is ~${pt(k, Y)}~`, `~${show(Y)} = ${show(m)} × ${br(k)} + c~, so ~c = ${show(C)}~`, `**${eq}**`]
      };
    }),
    // Find a and b from gradient facts.
    () => tryQ(() => {
      const a = nz(-3, 4), x0 = ri(1, 4), b = -3 * a * x0 * x0, k = nz(-3, 3), G1 = 3 * a * k * k + b;
      if (k === x0 || k === -x0) return null;
      return {
        q: `A curve has equation  ~y = ax³ + bx~  where a and b are constants. The curve has a turning point where x = ${x0}. The gradient of the curve at the point where x = ${show(k)} is ${show(G1)}.`,
        parts: [{ label: "", q: "Find the value of a and the value of b.", steps: [{ ask: "",
          fields: [{ label: "a =", kind: "num", neg: true, ans: a }, { label: "b =", kind: "num", neg: true, ans: b }], show: `a = ${show(a)}, b = ${show(b)}`,
          marks: [["M1", "for dy/dx = 3ax² + b"], ["M1", `for 3a × ${x0 * x0} + b = 0 or 3a × ${k * k} + b = ${show(G1)}`], ["M1", "for solving the two equations simultaneously"], ["A1", `for a = ${show(a)} and b = ${show(b)}`]],
          award: t => typedIs(t[0], a) || typedIs(t[1], b) ? 3 : 0 }] }],
        w: [`~{dy/dx} = 3ax² + b~`, `Turning point: ~${3 * x0 * x0}a + b = 0~`, `Gradient: ~${3 * k * k}a + b = ${show(G1)}~`, `Subtract: ~${3 * k * k - 3 * x0 * x0}a = ${show(G1)}~, so ~a = ${show(a)}~, ~b = ${show(b)}~`, `**a = ${show(a)}, b = ${show(b)}**`]
      };
    }),
    // Maximum point, with a reason.
    () => tryQ(() => {
      const p = ri(-4, 3), q = p + ri(1, 5), c = ri(-10, 10), neg = Math.random() < 0.5;
      let C = cubic(p, q, c);
      if (neg) { const k = C.k.map(v => -v); C = { k, f: x => -cubic(p, q, c).f(x) }; }
      const mx = neg ? q : p, Y = C.f(mx);   // 2x³…: max at the smaller root; −2x³…: max at the larger root
      if (Math.abs(Y) > 200) return null;
      return {
        q: `A curve has equation  ~y = ${cubicStr(C.k)}~`,
        parts: [{ label: "", q: "Find the coordinates of the maximum point on the curve. You must show how you decided it is a maximum.", steps: [{ ask: "", kind: "pair", ans: [mx, Y], show: pt(mx, Y),
          marks: [["M1", `for {dy/dx} = ${dCubic(C.k)} = 0`], ["M1", `for x = ${show(p)} and x = ${show(q)}`], ["M1", `for a correct test, e.g. {d²y/dx²} = ${P([6 * C.k[0], "x"], [2 * C.k[1], ""])} is negative at x = ${show(mx)}`], ["A1", `for ${pt(mx, Y)}`]],
          award: t => { const g = String(t[0] || "").replace(/−/g, "-").match(/\(\s*(-?[\d.]+)/); return g && (+g[1] === p || +g[1] === q) ? 2 : 0; } }] }],
        w: [`~{dy/dx} = ${dCubic(C.k)} = 0~, so ~x = ${show(p)}~ or ~x = ${show(q)}~`, `~{d²y/dx²} = ${P([6 * C.k[0], "x"], [2 * C.k[1], ""])}~. At ~x = ${show(mx)}~ it is ~${show(6 * C.k[0] * mx + 2 * C.k[1])}~, which is negative, so this is the maximum.`, `~y = ${show(Y)}~`, `**${pt(mx, Y)}**`]
      };
    })
  ];

  // Grades from the Maths Genie Edexcel IGCSE list (differentiation 8-9) and where each type sits in the 4MA1 Higher papers.
  /* ---------- Optimisation in context ---------- */
  const K = window.IGK;
  const OP = {};
  OP.fence = () => K.tryQ(() => {
    const F = ri(10, 40) * 4, x = F / 4, A = x * (F - 2 * x), who = K.name();
    return { q: `${who} has ${F} m of fencing. ${who} uses all the fencing to make three sides of a rectangular pen. A long wall is the fourth side. The two sides of the pen at right angles to the wall each have length x metres.`,
      parts: [K.showPart("(a)", `Show that the area, A m², of the pen is given by  ~A = ${F}x − 2x²~`, [["M1", `for the side parallel to the wall = ${F} − 2x`], ["A1", "for A = x(" + F + " − 2x) leading to the given result"]]),
        K.part("(b)", "Use calculus to find the maximum area of the pen.", K.num(A, { unit: "m²" }), [["M1", `for {dA/dx} = ${F} − 4x`], ["M1", `for ${F} − 4x = 0 so x = ${x}`], ["A1", `for ${A}`]])],
      w: [`(a) The side along the wall is ~${F} − 2x~, so ~A = x(${F} − 2x) = ${F}x − 2x²~`, `(b) ~{dA/dx} = ${F} − 4x = 0~ gives ~x = ${x}~`, `~A = ${F} × ${x} − 2 × ${x}² = ${A}~`, `**${A} m²**`] };
  });
  OP.box = () => K.tryQ(() => {
    const L = ri(3, 10) * 6, x = L / 6, V = x * (L - 2 * x) ** 2;
    return { q: `An open box is made from a square sheet of card with sides ${L} cm. A square of side x cm is cut from each corner. The sides are then folded up. The volume of the box is V cm³, where  ~V = x(${L} − 2x)²~`,
      parts: [K.part("", "Use calculus to find the maximum volume of the box.", K.num(V, { unit: "cm³" }), [["M1", `for V = ${L * L}x − ${4 * L}x² + 4x³`], ["M1", `for {dV/dx} = ${L * L} − ${8 * L}x + 12x²`], ["M1", `for solving {dV/dx} = 0 to get x = ${x}`], ["A1", `for ${V}`]])],
      w: [`~V = ${L * L}x − ${4 * L}x² + 4x³~`, `~{dV/dx} = 12x² − ${8 * L}x + ${L * L} = 0~`, `~x = ${x}~ or ~x = ${L / 2}~ (which gives no box)`, `~V = ${x} × ${L - 2 * x}² = ${V}~`, `**${V} cm³**`] };
  });
  const R = { 7: G[7], 8: [...G[8], OP.fence], 9: [...G[9], OP.box] };
  window.IGPRAC.calculus = { cat: "algebra", name: "Differentiation", blurb: "Gradients, turning points, tangents, motion and maximum problems", grades: R };
})();
