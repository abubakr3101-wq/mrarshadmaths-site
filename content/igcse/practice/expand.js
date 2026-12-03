// IGCSE grade practice: Expanding and factorising. Original questions in the style of Edexcel 4MA1 Higher.
// Some question types are shared with Quadratics (borrowed when the question is made).
(() => {
  const { ri, pick, show, alg, gcd } = window.PR;
  const { tryQ, part, showPart, num } = window.IGK;
  const nz = (lo, hi) => { let v; do v = ri(lo, hi); while (!v); return v; };
  const sgn = p => (p < 0 ? "− " : "+ ") + Math.abs(p);
  const asc = s => s.replace(/\s/g, "").replace(/−/g, "-").replace(/\+-/g, "-").replace(/--/g, "+");
  const lin = (a, b, v = "x") => alg([[a, v], [b, ""]]);
  const co = (c, v) => (c === 1 ? "" : c === -1 ? "−" : show(c)) + v;          // 3x, x, −x
  const Q = (g, i) => () => window.IGPRAC.quadratics.grades[g][i]();
  // Fully factorised: the part outside the bracket equals the highest common factor.
  const outsideIs = OUT => s => {
    const t = String(s).replace(/[−–]/g, "-").replace(/\s|\*|×/g, "");
    const m = t.match(/^([^()]+)\((.+)\)$/) || t.match(/^\((.+)\)([^()]+)$/);
    if (!m) return false;
    const o = t.startsWith("(") ? m[2] : m[1];
    return window.PRC.mark({ kind: "expr", ans: OUT, simplify: false }, o).ok === true;
  };
  // Rectangle with a corner square cut out (the shaded L-shape).
  const lShape = (W, H, s) => `<svg class="dg" viewBox="0 0 370 210" role="img" aria-label="A rectangle ${W} by ${H} with a square of side ${s} cut from one corner" style="max-width:370px">
    <path d="M80 40 H260 V100 H320 V170 H80 Z" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M260 40 H320 V100" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/>
    <text x="200" y="196" text-anchor="middle" font-size="15">${W}</text>
    <text x="72" y="110" text-anchor="end" font-size="15">${H}</text>
    <text x="290" y="32" text-anchor="middle" font-size="15">${s}</text>
    <text x="328" y="74" font-size="15">${s}</text></svg>`;
  const G = {};

  G[5] = [
    // Expand and simplify: two single brackets, or a squared bracket.
    () => tryQ(() => {
      const T = ri(0, 2);
      if (T === 0) {
        const a = ri(2, 7), b = ri(1, 6), c = nz(-9, 9), d = ri(2, 7), e = ri(1, 6), f = nz(-9, 9), s = pick([1, -1]);
        const X1 = a * b + s * d * e, C = a * c + s * d * f;
        if (!X1 || !C) return null;
        const sh = lin(X1, C), e2 = `${a}(${lin(b, c)}) ${s > 0 ? "+" : "−"} ${d}(${lin(e, f)})`;
        return { parts: [part("", `Expand and simplify ~${e2}~`, { kind: "expr", ans: asc(sh), t: asc(sh), show: sh },
          [["M1", `for expanding one bracket correctly, e.g. ${lin(a * b, a * c)}`], ["A1", `for ${sh}`]], s < 0 ? "Be careful with the signs when you multiply the second bracket by a negative number." : "Multiply out each bracket, then collect like terms.")],
          w: [`~${lin(a * b, a * c)} ${s > 0 ? "+" : "−"} (${lin(d * e, d * f)})~`, `~= ${alg([[a * b, "x"], [a * c, ""], [s * d * e, "x"], [s * d * f, ""]])}~`, `**${sh}**`] };
      }
      if (T === 1) {
        const a = ri(2, 5), b = nz(-7, 7), c = ri(2, 9), d = nz(-9, 9);
        // x(ax + b) − c(x + d)
        const X1 = b - c, C = -c * d;
        if (!X1) return null;
        const sh = alg([[a, "x²"], [X1, "x"], [C, ""]]);
        return { parts: [part("", `Expand and simplify ~x(${lin(a, b)}) − ${c}(${lin(1, d)})~`, { kind: "expr", ans: asc(`${a}x^2+${X1}x+${C}`), t: asc(`${a}x^2+${X1}x+${C}`), show: sh },
          [["M1", `for 3 of the 4 terms correct in ${alg([[a, "x²"], [b, "x"], [-c, "x"], [-c * d, ""]])}`], ["A1", `for ${sh}`]], "Multiply each term inside a bracket by the term outside.")],
          w: [`~${alg([[a, "x²"], [b, "x"], [-c, "x"], [-c * d, ""]])}~`, `**${sh}**`] };
      }
      const a = ri(2, 5), b = nz(-9, 9), sh = alg([[a * a, "x²"], [2 * a * b, "x"], [b * b, ""]]);
      return { parts: [part("", `Expand and simplify ~(${lin(a, b)})²~`, { kind: "expr", ans: asc(`${a * a}x^2+${2 * a * b}x+${b * b}`), t: asc(`${a * a}x^2+${2 * a * b}x+${b * b}`), show: sh },
        [["M1", `for 3 of the 4 terms correct in ${alg([[a * a, "x²"], [a * b, "x"], [a * b, "x"], [b * b, ""]])}`], ["A1", `for ${sh}`]], `Write it as (${lin(a, b)})(${lin(a, b)}) first.`)],
        w: [`~(${lin(a, b)})(${lin(a, b)})~`, `~= ${alg([[a * a, "x²"], [a * b, "x"], [a * b, "x"], [b * b, ""]])}~`, `**${sh}**`] };
    }),
    // Factorise fully with one or two letters.
    () => tryQ(() => {
      const n = pick([2, 3, 4, 5, 6]), P = ri(1, 7), Qc = nz(-9, 9), T = ri(0, 1);
      if (gcd(P, Qc) !== 1 || P === Math.abs(Qc)) return null;
      let ex, OUT, inside, sh, part1;
      if (T === 0) {   // n x y (P x + Q y)
        ex = alg([[n * P, "x²y"], [n * Qc, "xy²"]]); OUT = `${n}xy`; inside = alg([[P, "x"], [Qc, "y"]]);
        part1 = `${n}(${alg([[P, "x²y"], [Qc, "xy²"]])}) or xy(${alg([[n * P, "x"], [n * Qc, "y"]])})`;
      } else {         // n a² (P a + Q)
        ex = alg([[n * P, "a³"], [n * Qc, "a²"]]); OUT = `${n}a^2`; inside = lin(P, Qc, "a");
        part1 = `${n}a(${alg([[P, "a²"], [Qc, "a"]])}) or a²(${lin(n * P, n * Qc, "a")})`;
      }
      sh = `${OUT.replace("^2", "²")}(${inside})`;
      return { parts: [part("", `Factorise fully ~${ex}~`, { kind: "expr", factor: true, full: true, test: outsideIs(OUT), ans: asc(`${OUT}(${inside})`), t: asc(`${OUT}(${inside})`), show: sh },
        [["M1", `for a correct partial factorisation, e.g. ${part1}`], ["A1", `for ${sh}`]], "Take out the highest common factor of the numbers and of each letter.")],
        w: [`The highest common factor is ~${OUT.replace("^2", "²")}~`, `**${sh}**`] };
    }),
    // L-shape area: show that.
    () => tryQ(() => {
      const a = ri(1, 6), b = ri(2, 6), c = ri(1, 4);
      // (2x + a) by (x + b), minus a square of side (x − c)?  Keep it simple: square of side c.
      const W = `2x + ${a}`, H = `x + ${b}`, X1 = 2 * b + a, C = a * b - c * c;
      if (C <= 0) return null;
      const sh = alg([[2, "x²"], [X1, "x"], [C, ""]]);
      return { q: "The diagram shows a rectangle with a square cut out of one corner. All measurements are in centimetres.", svg: lShape(`(${W})`, `(${H})`, String(c)),
        parts: [showPart("", `Show that the area of the shape, in cm², is ~${sh}~`, [["M1", `for (${W})(${H}) with at least 3 of the 4 terms correct when expanded: 2x² + ${2 * b}x + ${a}x + ${a * b}`], ["M1", `for subtracting the square: − ${c * c}`], ["A1", `for ${sh} from correct working`]])],
        w: [`Rectangle: ~(${W})(${H}) = 2x² + ${2 * b}x + ${a}x + ${a * b} = ${alg([[2, "x²"], [X1, "x"], [a * b, ""]])}~`, `Square: ~${c} × ${c} = ${c * c}~`, `**Area = ${alg([[2, "x²"], [X1, "x"], [a * b, ""]])} − ${c * c} = ${sh}**`] };
    }),
    Q(5, 1)
  ];

  G[6] = [
    Q(6, 0), Q(6, 1),
    // Difference of two squares: two letters, a common factor, or a number trick.
    () => tryQ(() => {
      const T = ri(0, 2);
      if (T === 0) {
        const a = ri(2, 7), b = ri(1, 9);
        if (gcd(a, b) !== 1) return null;
        const sh = `(${a}x + ${co(b, "y")})(${a}x − ${co(b, "y")})`;
        return { parts: [part("", `Factorise ~${a * a}x² − ${b === 1 ? "" : b * b}y²~`, { kind: "expr", factor: true, ans: `(${a}x+${b}y)(${a}x-${b}y)`, t: `(${a}x+${b}y)(${a}x-${b}y)`, show: sh },
          [["M1", `for (${a}x ± ${co(b, "y")})(${a}x ± ${co(b, "y")})`], ["A1", `for ${sh}`]], `${a * a}x² = (${a}x)² and ${b * b}y² = (${b === 1 ? "" : b}y)².`)],
          w: [`~${a * a}x² = (${a}x)²~ and ~${b * b}y² = (${b === 1 ? "" : b}y)²~`, `**${sh}**`] };
      }
      if (T === 1) {
        const n = pick([2, 3, 5]), k = ri(2, 9), sh = `${n}(x + ${k})(x − ${k})`;
        return { parts: [part("", `Factorise fully ~${n}x² − ${n * k * k}~`, { kind: "expr", factor: true, full: true, test: outsideIs(String(n)), ans: `${n}(x+${k})(x-${k})`, t: `${n}(x+${k})(x-${k})`, show: sh },
          [["M1", `for ${n}(x² − ${k * k}) or (${n}x ± ${n * k})(x ± ${k})`], ["A1", `for ${sh}`]], "Take out a common factor first.")],
          w: [`~${n}(x² − ${k * k})~`, `**${sh}**`] };
      }
      const s = pick([50, 60, 70, 80, 100, 200]), d = ri(2, 9) * pick([1, 2]), A = s / 2 + d, B = s / 2 - d;
      if (A >= 100 || B <= 0) return null;
      const v = A * A - B * B;
      return { parts: [part("", `Use factorising to work out the exact value of ~${A}² − ${B}²~`, num(v),
        [["M1", `for (${A} + ${B})(${A} − ${B})`], ["A1", `for ${v}`]], "This is the difference of two squares.")],
        w: [`~${A}² − ${B}² = (${A} + ${B})(${A} − ${B})~`, `~= ${A + B} × ${A - B}~`, `**${v}**`] };
    })
  ];

  G[7] = [
    Q(7, 0),
    // Factorise by grouping.
    () => tryQ(() => {
      const a = ri(1, 4), b = nz(-7, 7), c = ri(1, 4), d = nz(-7, 7);
      if (gcd(a, b) !== 1 || gcd(c, d) !== 1) return null;
      // (a x + b)(c y + d) = ac xy + ad x + bc y + bd
      const ex = alg([[a * c, "xy"], [a * d, "x"], [b * c, "y"], [b * d, ""]]);
      const sh = `(${lin(a, b)})(${lin(c, d, "y")})`;
      return { parts: [part("", `Factorise fully ~${ex}~`, { kind: "expr", factor: true, ans: asc(`(${a}x+${b})(${c}y+${d})`), t: asc(`(${a}x+${b})(${c}y+${d})`), show: sh },
        [["M1", `for factorising in pairs, e.g. ${co(a, "x")}(${lin(c, d, "y")}) ${b < 0 ? "−" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}(${lin(c, d, "y")})`], ["A1", `for ${sh}`]], "Group the terms in pairs and factorise each pair.")],
        w: [`~${co(a, "x")}(${lin(c, d, "y")}) ${b < 0 ? "−" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}(${lin(c, d, "y")})~`, `**${sh}**`] };
    }),
    // Identities: find the constants.
    () => tryQ(() => {
      const T = ri(0, 1);
      if (T === 0) {   // p(qx + a) + b(x − r) ≡ Ax + B : find a and b
        const p = ri(2, 6), q = ri(1, 4), a = ri(1, 9), b = ri(2, 7), r = ri(1, 6);
        const A = p * q + b, B = p * a - b * r;
        if (!B) return null;
        return { q: `~${p}(${q === 1 ? "" : q}x + a) + b(x − ${r}) ≡ ${lin(A, B)}~`,
          parts: [{ label: "", q: "Find the value of a and the value of b.", steps: [{ ask: "", fields: [{ label: "a =", kind: "num", neg: true, ans: a }, { label: "b =", kind: "num", neg: true, ans: b }], show: `a = ${a}, b = ${b}`,
            marks: [["M1", `for comparing the x terms: ${p * q} + b = ${A}`], ["M1", `for comparing the numbers: ${p}a − ${r}b = ${show(B)}`], ["A1", `for a = ${a} and b = ${b}`]],
            hint: "Expand the left-hand side. The x terms must match, and so must the numbers." }] }],
          w: [`Left side: ~${p * q}x + ${p}a + bx − ${r}b~`, `x terms: ~${p * q} + b = ${A}~, so ~b = ${b}~`, `Numbers: ~${p}a − ${r * b} = ${show(B)}~, so ~a = ${a}~`, `**a = ${a}, b = ${b}**`] };
      }
      // (x + a)(x + b) ≡ x² + Px + Q where a is given; or (2x + a)² ≡ 4x² + bx + c
      const a = ri(2, 9), s = pick([1, -1]), A = s * a, B = 4 * A, C = a * a;
      return { q: `~(2x + p)² ≡ 4x² ${sgn(B)}x + q~`,
        parts: [{ label: "", q: "Find the value of p and the value of q.", steps: [{ ask: "", fields: [{ label: "p =", kind: "num", neg: true, ans: A }, { label: "q =", kind: "num", ans: C }], show: `p = ${show(A)}, q = ${C}`,
          marks: [["M1", "for expanding: 4x² + 4px + p²"], ["M1", `for 4p = ${show(B)}`], ["A1", `for p = ${show(A)} and q = ${C}`]],
          hint: "Expand (2x + p)² and compare the x terms." }] }],
        w: [`~(2x + p)² = 4x² + 4px + p²~`, `~4p = ${show(B)}~, so ~p = ${show(A)}~`, `~q = p² = ${C}~`, `**p = ${show(A)}, q = ${C}**`] };
    })
  ];

  // Maths Genie: expanding and factorising single brackets 4-5, double brackets 5, quadratics with a > 1 6, grouping and identities 7.
  window.IGPRAC.expand = { cat: "algebra", name: "Expanding and factorising", blurb: "Brackets, common factors, difference of two squares and identities", grades: G };
})();
