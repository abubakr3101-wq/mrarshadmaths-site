// IGCSE grade practice: Inequalities. Original questions in the style of Edexcel 4MA1 Higher.
(() => {
  const { ri, pick, show, alg } = window.PR;
  const { tryQ, part, num, name } = window.IGK;
  const nz = (lo, hi) => { let v; do v = ri(lo, hi); while (!v); return v; };
  const sgn = p => (p < 0 ? "− " : "+ ") + Math.abs(p);
  const lin = (a, b, v = "x") => alg([[a, v], [b, ""]]);
  const NICE = { "<": "<", ">": ">", "<=": "≤", ">=": "≥" };
  const FLIP = { "<": ">", ">": "<", "<=": ">=", ">=": "<=" };
  const ineq = (ans, sh) => ({ kind: "ineq", ans, t: ans, show: sh });
  const set = arr => ({ kind: "set", ans: arr, t: arr.join(", "), show: arr.map(v => show(v)).join(", ") });
  const range = (p, q) => Array.from({ length: q - p + 1 }, (_, i) => p + i);
  const Q = (g, i) => () => window.IGPRAC.quadratics.grades[g][i]();
  const G = {};

  G[5] = [
    // Solve a linear inequality.
    () => tryQ(() => {
      const op = pick(["<", ">", "<=", ">="]), k = nz(-6, 9), T = ri(0, 2);
      let line, w, m1;
      if (T === 0) {      // a x + b op c x + d
        const a = ri(3, 9), c = ri(1, a - 1), b = nz(-12, 12), d = (a - c) * k + b;
        line = `${lin(a, b)} ${NICE[op]} ${lin(c, d)}`; m1 = `for ${a - c}x ${NICE[op]} ${show(d - b)}`;
        w = [`~${a - c}x ${NICE[op]} ${show(d - b)}~`];
      } else if (T === 1) { // a(x + b) op c
        const a = ri(2, 6), b = nz(-8, 8), c = a * (k + b);
        line = `${a}(${lin(1, b)}) ${NICE[op]} ${show(c)}`; m1 = `for ${lin(a, a * b)} ${NICE[op]} ${show(c)} or x ${sgn(b)} ${NICE[op]} ${show(c / a)}`;
        w = [`~${lin(a, a * b)} ${NICE[op]} ${show(c)}~`, `~${a}x ${NICE[op]} ${show(c - a * b)}~`];
      } else {            // (x + b)/a op c
        const a = ri(2, 5), b = nz(-9, 9), c = (k + b) / a;
        if (!Number.isInteger(c)) return null;
        line = `{${lin(1, b)}/${a}} ${NICE[op]} ${show(c)}`; m1 = `for ${lin(1, b)} ${NICE[op]} ${show(a * c)}`;
        w = [`~${lin(1, b)} ${NICE[op]} ${show(a * c)}~`];
      }
      const ans = `x ${op} ${k}`, sh = `x ${NICE[op]} ${show(k)}`;
      return { parts: [part("", `Solve ~${line}~`, ineq(ans, sh), [["M1", m1], ["A1", `for ${sh}`]], "Solve it like an equation, keeping the inequality sign.")], w: [...w, `**${sh}**`] };
    }),
    // List the integers that satisfy a double inequality.
    () => tryQ(() => {
      const a = ri(2, 5), b = nz(-9, 9), p = ri(-4, 3), q = p + ri(2, 5), o1 = pick(["<", "<="]), o2 = pick(["<", "<="]), v = pick(["n", "x", "k"]);
      const lo = o1 === "<=" ? ri(a * (p - 1) + b + 1, a * p + b) : ri(a * (p - 1) + b, a * p + b - 1);
      const hi = o2 === "<=" ? ri(a * q + b, a * (q + 1) + b - 1) : ri(a * q + b + 1, a * (q + 1) + b);
      const vals = range(p, q);
      const L = (lo - b) / a, H = (hi - b) / a, ex = lin(a, b, v);
      return { q: `${v} is an integer.`, parts: [part("", `Write down all the values of ${v} that satisfy ~${show(lo)} ${NICE[o1]} ${ex} ${NICE[o2]} ${show(hi)}~`, set(vals),
        [["M1", `for ${show(lo - b)} ${NICE[o1]} ${a}${v} ${NICE[o2]} ${show(hi - b)} or ${show(+L.toFixed(2))} ${NICE[o1]} ${v} ${NICE[o2]} ${show(+H.toFixed(2))}`], ["A1", `for ${vals.map(v => show(v)).join(", ")}`]],
        "Solve the inequality first, then pick out the integers.")],
        w: [`~${show(lo - b)} ${NICE[o1]} ${a}${v} ${NICE[o2]} ${show(hi - b)}~`, `~${Number.isInteger(L) ? show(L) : `{${lo - b}/${a}}`} ${NICE[o1]} ${v} ${NICE[o2]} ${Number.isInteger(H) ? show(H) : `{${hi - b}/${a}}`}~`, `**${vals.map(v => show(v)).join(", ")}**`] };
    })
  ];

  G[6] = [
    // Solve a double inequality.
    () => tryQ(() => {
      const a = ri(2, 6), b = nz(-9, 9), l = ri(-6, 3), r = l + ri(2, 7), o1 = pick(["<", "<="]), o2 = pick(["<", "<="]);
      const ans = `${l} ${o1} x ${o2} ${r}`, sh = `${show(l)} ${NICE[o1]} x ${NICE[o2]} ${show(r)}`;
      return { parts: [part("", `Solve ~${show(a * l + b)} ${NICE[o1]} ${lin(a, b)} ${NICE[o2]} ${show(a * r + b)}~`, ineq(ans, sh),
        [["M1", `for ${show(a * l)} ${NICE[o1]} ${a}x ${NICE[o2]} ${show(a * r)}`], ["A1", `for ${sh}`]], "Do the same thing to all three parts.")],
        w: [`~${show(a * l)} ${NICE[o1]} ${a}x ${NICE[o2]} ${show(a * r)}~`, `**${sh}**`] };
    }),
    // Inequalities in context.
    () => tryQ(() => {
      const T = ri(0, 2);
      if (T === 0) {   // Perimeter less than P.
        const a = ri(1, 8), b = ri(1, 5), X = ri(4, 15), P = 6 * X + 2 * a - 2 * b + ri(1, 5);
        if (X <= b) return null;
        return { q: `A rectangle has length ~(2x ${sgn(-b)})~ cm and width ~(x + ${a})~ cm. The perimeter of the rectangle is less than ${P} cm.`,
          parts: [part("", "x is an integer. Find the greatest possible value of x.", num(X),
            [["M1", `for 2(2x − ${b}) + 2(x + ${a}) < ${P}`], ["M1", `for 6x < ${P - 2 * a + 2 * b}`], ["A1", `for ${X}`]], "Write an inequality for the perimeter and solve it.")],
          w: [`~2(2x − ${b}) + 2(x + ${a}) < ${P}~`, `~6x ${sgn(2 * a - 2 * b)} < ${P}~`, `~6x < ${P - 2 * a + 2 * b}~, so ~x < ${+((P - 2 * a + 2 * b) / 6).toFixed(2)}~`, `**${X}**`] };
      }
      if (T === 1) {   // Budget.
        const who = name(), c = pick([[4.5, "cinema tickets", "a booking fee"], [12, "theme park tickets", "a car parking charge"], [2.75, "bus tickets", "a card fee"], [18, "concert tickets", "a delivery charge"]]);
        const fee = pick([1.5, 2, 2.5, 3, 5]), n = ri(3, 12), M = Math.floor((c[0] * n + fee + c[0] * ri(10, 90) / 100) * 100) / 100;
        if (c[0] * (n + 1) + fee <= M) return null;
        return { q: `${c[1][0].toUpperCase() + c[1].slice(1)} cost £${c[0].toFixed(2)} each. There is also ${c[2]} of £${fee.toFixed(2)} for each order. ${who} has £${M.toFixed(2)} to spend on one order.`,
          parts: [part("", `Work out the greatest number of ${c[1]} that ${who} can buy.`, num(n),
            [["M1", `for ${c[0]}n + ${fee} ≤ ${M}`], ["M1", `for n ≤ ${((M - fee) / c[0]).toFixed(2)}`], ["A1", `for ${n}`]], "Write an inequality for the total cost.")],
          w: [`~${c[0]}n + ${fee} ≤ ${M}~`, `~${c[0]}n ≤ ${+(M - fee).toFixed(2)}~`, `~n ≤ ${((M - fee) / c[0]).toFixed(2)}~`, `**${n}**`] };
      }
      // Integers satisfying two inequalities.
      const a = ri(2, 5), b = nz(-8, 8), p = ri(-3, 4), c = ri(2, 4), d = nz(-6, 6), q = p + ri(2, 4);
      const lo = a * (p - 1) + b + ri(0, a - 1);     // a x + b > lo  gives x ≥ p
      const hi = c * q + d;                           // c x + d ≤ hi gives x ≤ q
      const vals = range(p, q);
      return { parts: [part("", `x is an integer. List the values of x that satisfy both ~${lin(a, b)} > ${show(lo)}~ and ~${lin(c, d)} ≤ ${show(hi)}~`, set(vals),
        [["M1", `for x > ${+((lo - b) / a).toFixed(2)}`], ["M1", `for x ≤ ${q}`], ["A1", `for ${vals.map(v => show(v)).join(", ")}`]], "Solve each inequality, then find the integers that fit both.")],
        w: [`~${a}x > ${show(lo - b)}~, so ~x > ${Number.isInteger((lo - b) / a) ? show((lo - b) / a) : `{${lo - b}/${a}}`}~`, `~${c}x ≤ ${show(hi - d)}~, so ~x ≤ ${show(q)}~`, `**${vals.map(v => show(v)).join(", ")}**`] };
    })
  ];

  G[7] = [
    // Fractions on both sides.
    () => tryQ(() => {
      const op = pick(["<", ">", "<=", ">="]), k = nz(-6, 15), a = ri(1, 5), b = nz(-9, 9), c = ri(2, 5), d = ri(1, 4), f = ri(2, 5);
      if (c === f || f * a <= c * d) return null;
      // f(a x + b) op c(d x + e)  →  (f a − c d) x op c e − f b ;  choose e so that x op k.
      const en = (f * a - c * d) * k + f * b; if (en % c) return null;
      const e = en / c; if (!e || Math.abs(e) > 25) return null;
      const g = (x, y, z) => { const h = (m, n) => n ? h(n, m % n) : Math.abs(m); return h(h(x, y), z); };
      if (g(a, b, c) > 1 || g(d, e, f) > 1) return null;
      const ans = `x ${op} ${k}`, sh = `x ${NICE[op]} ${show(k)}`;
      return { parts: [part("", `Solve ~{${lin(a, b)}/${c}} ${NICE[op]} {${lin(d, e)}/${f}}~`, ineq(ans, sh),
        [["M1", `for ${f}(${lin(a, b)}) ${NICE[op]} ${c}(${lin(d, e)})`], ["M1", `for ${show(f * a - c * d)}x ${NICE[op]} ${show(c * e - f * b)}`], ["A1", `for ${sh}`]], `Multiply both sides by ${c * f}.`)],
        w: [`~${f}(${lin(a, b)}) ${NICE[op]} ${c}(${lin(d, e)})~`, `~${lin(f * a, f * b)} ${NICE[op]} ${lin(c * d, c * e)}~`, `~${show(f * a - c * d)}x ${NICE[op]} ${show(c * e - f * b)}~`, `**${sh}**`] };
    }),
    // Negative x coefficient or brackets on both sides.
    () => tryQ(() => {
      const op = pick(["<", ">", "<=", ">="]), k = nz(-6, 8), T = ri(0, 1);
      let line, w;
      if (T === 0) {   // c − a x op d(x + e)
        const a = ri(2, 7), d = ri(2, 5), e = nz(-6, 6), c = d * (k + e) + a * k;
        if (c <= 0) return null;
        line = `${show(c)} − ${a}x ${NICE[op]} ${d}(${lin(1, e)})`;
        w = [`~${show(c)} − ${a}x ${NICE[op]} ${lin(d, d * e)}~`, `~${show(c - d * e)} ${NICE[op]} ${a + d}x~`, `~${show(k)} ${NICE[op]} x~`];
      } else {         // (a − x)/b op c   (dividing by −1 flips the sign)
        const b = ri(2, 5), c = nz(-4, 5), a = b * c + k;
        if (a <= 0) return null;
        line = `{${show(a)} − x/${b}} ${NICE[op]} ${show(c)}`;
        w = [`~${show(a)} − x ${NICE[op]} ${show(b * c)}~`, `~−x ${NICE[op]} ${show(b * c - a)}~`, `Divide by −1 and reverse the sign:`];
      }
      // Both forms end with x on the "flipped" side.
      const fo = FLIP[op], ans = `x ${fo} ${k}`, sh = `x ${NICE[fo]} ${show(k)}`;
      return { parts: [part("", `Solve ~${line}~`, ineq(ans, sh), [["M1", T === 0 ? "for expanding the bracket and collecting the x terms on one side" : `for multiplying both sides by ${line.match(/\/(\d)/)[1]}`], ["M1", "for isolating x (reversing the sign if dividing by a negative)"], ["A1", `for ${sh}`]],
        "Collect the x terms on the side where they are positive, or reverse the sign when you divide by a negative number.")], w: [...w, `**${sh}**`] };
    })
  ];

  G[8] = [
    Q(8, 1),
    // Quadratic inequality from a shape.
    () => tryQ(() => {
      const a = ri(1, 7), r = ri(3, 12), A = r * (r + a), T = ri(0, 1);
      if (T === 0) return { q: `A rectangle has length ~(x + ${a})~ cm and width x cm. The area of the rectangle is less than ${A} cm².`,
        parts: [part("", "Find the range of possible values of x.", ineq(`0 < x < ${r}`, `0 < x < ${r}`),
          [["M1", `for x(x + ${a}) < ${A}`], ["M1", `for (x − ${r})(x + ${r + a}) < 0 or critical values ${r} and −${r + a}`], ["A1", `for 0 < x < ${r}`]], "The width x must also be positive.")],
        w: [`~x(x + ${a}) < ${A}~, so ~x² + ${a}x − ${A} < 0~`, `~(x − ${r})(x + ${r + a}) < 0~ gives ~−${r + a} < x < ${r}~`, `x is a length, so x > 0`, `**0 < x < ${r}**`] };
      const p = r, q = -ri(1, 6), b = -(p + q), c = p * q, vals = range(q, p);  // n² + b n + c ≤ 0
      return { q: "n is an integer.", parts: [part("", `Find all the values of n that satisfy ~n² ≤ ${alg([[-b, "n"], [-c, ""]])}~`, set(vals),
        [["M1", `for ${alg([[1, "n²"], [b, "n"], [c, ""]])} ≤ 0`], ["M1", `for critical values ${show(q)} and ${p}`], ["A1", `for ${vals.map(v => show(v)).join(", ")}`]], "Rearrange to … ≤ 0 and factorise.")],
        w: [`~${alg([[1, "n²"], [b, "n"], [c, ""]])} ≤ 0~`, `~(n − ${p})(n + ${-q}) ≤ 0~`, `~${show(q)} ≤ n ≤ ${p}~`, `**${vals.map(v => show(v)).join(", ")}**`] };
    }),
    // Quadratic and linear inequalities together.
    () => tryQ(() => {
      const k = pick([10, 15, 20, 26, 30, 40, 50, 60]), a = ri(2, 4), b = nz(-6, 6), c = nz(-10, 10);
      const root = Math.sqrt(k), top = Math.floor(root - 1e-9), bot = -top;
      if (Number.isInteger(root)) return null;
      // a x + b > c  →  x > (c − b)/a
      const L = (c - b) / a, low = Math.floor(L) + 1, vals = range(Math.max(low, bot), top);
      if (vals.length < 2 || vals.length > 7) return null;
      return { q: "x is an integer.", parts: [part("", `x² < ${k} and ~${lin(a, b)} > ${show(c)}~. Write down all the possible values of x.`, set(vals),
        [["M1", `for −√${k} < x < √${k} or ${bot} ≤ x ≤ ${top} for integers`], ["M1", `for x > ${Number.isInteger(L) ? show(L) : (+L.toFixed(2)).toString()}`], ["A1", `for ${vals.map(v => show(v)).join(", ")}`]], "Do not forget the negative values for x².")],
        w: [`~x² < ${k}~ gives ~−√${k} < x < √${k}~, so integers ${show(bot)} to ${top}`, `~${a}x > ${show(c - b)}~, so ~x > ${Number.isInteger(L) ? show(L) : `{${c - b}/${a}}`}~`, `**${vals.map(v => show(v)).join(", ")}**`] };
    })
  ];

  // Maths Genie: solving inequalities 5, quadratic inequalities 8.
  window.IGPRAC.inequalities = { cat: "algebra", name: "Inequalities", blurb: "Linear, double and quadratic inequalities, and integer solutions", grades: G };
})();
