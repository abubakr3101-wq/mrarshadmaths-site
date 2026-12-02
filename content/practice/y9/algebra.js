// Self-marking practice: Year 9 Inequalities, Quadratic expressions and equations, and Rearranging formulae. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, shuffle, alg, gcd } = window.PR;
  const again = (L, k, i) => window.PRACTICE[L][k][i]();
  const nz = (lo, hi) => { let v; do v = ri(lo, hi); while (!v); return v; };
  const big = s => s.replace('class="dg"', 'class="dg big"');
  const FLIP = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };
  const IQ = (ans, extra = {}) => ({ kind: "ineq", ans: ans.replace(/−/g, "-"), show: ans, label: "Answer", neg: true, ...extra });

  /* ---------- Inequalities ---------- */
  // Solve A·v + B (op) C·v + D. Returns the working and the answer.
  function solve(A, B, C, D, op, v, lhs, rhs) {
    const w = [];
    if (A > C) {
      const k = A - C, R = D - B;
      if (C) w.push(`${C > 0 ? "Subtract" : "Add"} ${Math.abs(C) === 1 ? "" : Math.abs(C)}${v}: ~${alg([[k, v], [B, ""]])} ${op} ${show(D)}~`);
      if (B) w.push(`${B > 0 ? "Subtract" : "Add"} ${Math.abs(B)}: ~${alg([[k, v]])} ${op} ${show(R)}~`);
      if (k !== 1) w.push(`Divide by ${k}.`);
      return { w, ans: `${v} ${op} ${show(R / k)}`, val: R / k };
    }
    const k = C - A, R = B - D;
    if (A) w.push(`${A > 0 ? "Subtract" : "Add"} ${Math.abs(A) === 1 ? "" : Math.abs(A)}${v}: ~${show(B)} ${op} ${alg([[k, v], [D, ""]])}~`);
    if (D) w.push(`${D > 0 ? "Subtract" : "Add"} ${Math.abs(D)}: ~${show(R)} ${op} ${alg([[k, v]])}~`);
    if (k !== 1) w.push(`Divide by ${k}: ~${show(R / k)} ${op} ${v}~`);
    w.push(`Read it from the ${v} side.`);
    return { w, ans: `${v} ${FLIP[op]} ${show(R / k)}`, val: R / k };
  }
  const OPS = ["<", ">", "≤", "≥"], V = ["x", "y", "a", "n", "p", "m", "k"];
  function ineqQ(A, B, C, D, rhsConstFirst) {
    const op = pick(OPS), v = pick(V), s = solve(A, B, C, D, op, v);
    if (!Number.isInteger(s.val)) return null;
    const L = alg([[A, v], [B, ""]]), R = rhsConstFirst ? alg([[D, ""], [C, v]]) : alg([[C, v], [D, ""]]);
    return { q: "Solve the inequality.", line: `${L} ${op} ${R}`, ...IQ(s.ans), hint: `Collect the ${v} terms on the side with more ${v}s, so the ${v} term stays positive.`, w: [...s.w, `**${s.ans}**`] };
  }
  const tryQ = f => { for (let i = 0; i < 200; i++) { const q = f(); if (q) return q; } };
  const NL = (o, label) => big(window.D.numberLine({ step: 1, u: 40, ...o }, label));
  const opOf = open => open ? "<" : "≤";

  window.PRACTICE["y9-inequalities"] = {
    U738: [
      () => tryQ(() => { const C = ri(2, 8), D = nz(-12, 15); return ineqQ(C + 1, 0, C, D); }),
      () => tryQ(() => { const A = ri(2, 7), C = ri(2, 6), x = nz(-6, 6), first = Math.random() < 0.5; return first ? ineqQ(A, 0, -C, (A + C) * x, true) : (A > C + 0 ? ineqQ(A, 0, C, (A - C) * x) : null); }),
      () => tryQ(() => { const A = ri(2, 6), C = A + ri(1, 5), x = nz(-6, 8); return ineqQ(A, (C - A) * x * pick([1, -1]) || 6, C, 0); }),
      () => tryQ(() => { const C = ri(2, 6), A = C + ri(1, 6), x = nz(-5, 8), B = nz(-12, 12); return Math.random() < 0.5 ? ineqQ(A, Math.abs(B), C, Math.abs(B) + (A - C) * x) : ineqQ(A, -Math.abs(B), -C, (A + C) * x - Math.abs(B), true); }),
      () => tryQ(() => { const A = ri(2, 7), C = ri(2, 7), x = nz(-5, 8), B = ri(1, 15), D = B + (A + C) * x; return Math.random() < 0.5 ? ineqQ(A, B, -C, D, true) : ineqQ(A, -B, C > A ? null : C, -B + (A - C) * x); }),
      () => tryQ(() => { const A = ri(2, 6), C = A + ri(1, 5), x = nz(-4, 9), D = ri(1, 15), B = (C - A) * x - D; return B > 0 ? ineqQ(A, B, C, -D) : null; })
    ],
    U145: [
      () => { const a = ri(-4, 1), b = a + ri(2, 5), ao = Math.random() < 0.5, bo = Math.random() < 0.5, ans = `${show(a)} ${opOf(ao)} x ${opOf(bo)} ${show(b)}`; return { q: "Write down the inequality shown on the number line. Use x.", svg: NL({ min: a - 2, max: b + 2, pts: [{ v: a, open: ao }, { v: b, open: bo }], range: [a, b] }, `Number line with a ${ao ? "open" : "filled"} circle at ${a} and a ${bo ? "open" : "filled"} circle at ${b}, joined.`), ...IQ(ans), hint: "Open circle: < (not included). Filled circle: ≤ (included). Write the smaller number on the left.", w: [`${ao ? "Open" : "Filled"} at ${show(a)}, ${bo ? "open" : "filled"} at ${show(b)}.`, `**${ans}**`] }; },
      () => { const a = ri(-6, 1) + 0.5, b = a + ri(2, 4), ao = Math.random() < 0.5, bo = Math.random() < 0.5, ans = `${show(a)} ${opOf(ao)} x ${opOf(bo)} ${show(b)}`; return { q: "Write down the inequality shown on the number line. Use x.", svg: NL({ min: Math.floor(a) - 1, max: Math.ceil(b) + 1, pts: [{ v: a, open: ao }, { v: b, open: bo }], range: [a, b] }, `Number line with a ${ao ? "open" : "filled"} circle at ${show(a)} and a ${bo ? "open" : "filled"} circle at ${show(b)}, joined.`), ...IQ(ans), hint: "The circles are halfway between two whole numbers.", w: [`The ends are at ${show(a)} and ${show(b)}.`, `**${ans}**`] }; },
      () => { const a = ri(-4, 2), b = a + ri(2, 5), ao = Math.random() < 0.5, bo = Math.random() < 0.5, d = (o, v) => `${o ? "open" : "filled"} circle at ${show(v)}`, ok = `${d(ao, a)}, ${d(bo, b)}`, opts = shuffle([ok, `${d(!ao, a)}, ${d(bo, b)}`, `${d(ao, a)}, ${d(!bo, b)}`, `${d(!ao, a)}, ${d(!bo, b)}`]); return { q: `To show ${show(a)} ${opOf(ao)} x ${opOf(bo)} ${show(b)} on a number line, which circles do you draw?`, kind: "pick", opts, ans: [ok], hint: "< and > use an open circle. ≤ and ≥ use a filled circle.", w: [`**${ok}**`, "Then join the circles with a line."] }; },
      () => { const k = ri(2, 6), a = nz(-4, 3), b = a + ri(2, 5), ao = Math.random() < 0.5, bo = Math.random() < 0.5, ans = `${show(a)} ${opOf(ao)} x ${opOf(bo)} ${show(b)}`; return { q: "Solve the inequality.", line: `${show(k * a)} ${opOf(ao)} ${k}x ${opOf(bo)} ${show(k * b)}`, ...IQ(ans), hint: `Divide all three parts by ${k}.`, w: [`Divide every part by ${k}.`, `**${ans}**`] }; },
      () => { const c = nz(-8, 8), a = nz(-4, 4), b = a + ri(2, 6), ans = `${show(a)} < x < ${show(b)}`; return { q: "Solve the inequality.", line: `${show(a + c)} < ${alg([[1, "x"], [c, ""]])} < ${show(b + c)}`, ...IQ(ans), hint: `${c > 0 ? "Subtract" : "Add"} ${Math.abs(c)} from all three parts.`, w: [`${c > 0 ? "Subtract" : "Add"} ${Math.abs(c)} to every part.`, `**${ans}**`] }; },
      () => { const k = ri(2, 5), c = nz(-9, 9), a = nz(-4, 3), b = a + ri(2, 5), ans = `${show(a)} < x < ${show(b)}`; return { q: "Solve the inequality.", line: `${show(k * a + c)} < ${alg([[k, "x"], [c, ""]])} < ${show(k * b + c)}`, ...IQ(ans), hint: `First ${c > 0 ? "subtract" : "add"} ${Math.abs(c)} from all three parts, then divide by ${k}.`, w: [`~${show(k * a)} < ${k}x < ${show(k * b)}~`, `**${ans}**`] }; },
      () => { const k = ri(2, 4), c = nz(-7, 7), a = ri(-3, 2), b = a + ri(2, 4), ints = []; for (let i = a + 1; i <= b; i++) ints.push(i); const opts = []; for (let i = a - 1; i <= b + 1; i++) opts.push(show(i)); return { q: `Solve ${show(k * a + c)} < ${alg([[k, "x"], [c, ""]])} ≤ ${show(k * b + c)}. Which whole numbers satisfy the inequality? Choose all of them.`, kind: "pick", pickN: ints.length, opts, ans: ints.map(v => show(v)), hint: "Solve it first, then list the integers. Check the ends carefully.", w: [`~${show(a)} < x ≤ ${show(b)}~`, `**${ints.map(v => show(v)).join(", ")}**`] }; },
      () => { const k = ri(2, 5), c = nz(-6, 6), a = nz(-3, 3), b = a + ri(1, 4), A = k * a - c, B = k * b - c, ans = `${show(A)} < x < ${show(B)}`; return { q: "Solve the inequality.", line: `${show(a)} < {${alg([[1, "x"], [c, ""]])}/${k}} < ${show(b)}`, ...IQ(ans), hint: `Multiply all three parts by ${k} first.`, w: [`Multiply every part by ${k}: ~${show(k * a)} < ${alg([[1, "x"], [c, ""]])} < ${show(k * b)}~`, `${c > 0 ? "Subtract" : "Add"} ${Math.abs(c)} from every part.`, `**${ans}**`] }; }
    ],
    U337: [
      () => { const a = ri(3, 12), b = ri(a + 3, 30), add = Math.random() < 0.5, ans = add ? `n > ${b - a}` : `n > ${b + a}`; return { q: `Jay thinks of a number, n. He ${add ? "adds" : "subtracts"} ${a}. The answer is greater than ${b}. Write and solve an inequality to find the possible values of n.`, ...IQ(ans), hint: `Write ${add ? `n + ${a}` : `n − ${a}`} > ${b}, then solve.`, w: [`~n ${add ? "+" : "−"} ${a} > ${b}~`, `**${ans}**`] }; },
      () => { const c = ri(2, 9), k = ri(3, 12), ans = `n ≥ ${k}`; return { q: `Pens cost £${c} each. Ana buys n pens and spends at least £${c * k}. Write and solve an inequality for n.`, ...IQ(ans), hint: `The cost is ${c}n. "At least" means ≥.`, w: [`~${c}n ≥ ${c * k}~`, `**${ans}**`] }; },
      () => { const a = ri(2, 6), b = ri(3, 12), ans = `n > ${a * b}`; return { q: `A number, n, is divided by ${a}. The result is more than ${b}. Write and solve an inequality for n.`, ...IQ(ans), hint: `{n/${a}} > ${b}. Multiply both sides by ${a}.`, w: [`~{n/${a}} > ${b}~`, `**${ans}**`] }; },
      () => { const b = ri(3, 12), x = ri(3, 10), per = 3 * x + b - pick([1, 2]) * 3 + 3, lim = (per - b) / 3; if (!Number.isInteger(lim)) return again("y9-inequalities", "U337", 3); return { q: `A triangle has sides of 2x cm, x cm and ${b} cm. Its perimeter is more than ${per} cm. Write and solve an inequality for x.`, svg: window.Y9IN.tri(["2x", "x", String(b)], `A triangle with sides 2x, x and ${b}.`), ...IQ(`x > ${show(lim)}`), hint: "Add the sides to get the perimeter, then solve.", w: [`~3x + ${b} > ${per}~`, `~3x > ${per - b}~`, `**x > ${show(lim)}**`] }; },
      () => { const a = ri(2, 5), b = ri(1, 9), c = ri(b + 1, b + 10), sub = Math.random() < 0.5, R = sub ? c + b : c - b, ans = `n ≤ ${a * R}`; if (R <= 0) return again("y9-inequalities", "U337", 4); return { q: `A number, n, is divided by ${a}, then ${b} is ${sub ? "subtracted" : "added"}. The answer is at most ${c}. Write and solve an inequality for n.`, ...IQ(ans), hint: `{n/${a}} ${sub ? "−" : "+"} ${b} ≤ ${c}. "At most" means ≤.`, w: [`~{n/${a}} ${sub ? "−" : "+"} ${b} ≤ ${c}~`, `~{n/${a}} ≤ ${R}~`, `**${ans}**`] }; },
      () => { const a = ri(5, 9), c = ri(2, a - 2), b = ri(2, 6), x = ri(2, 8), B = (a - c) * x - b + ri(1, a - c - 1 || 1), lim = (B) / (a - c); if (B <= 0) return again("y9-inequalities", "U337", 5); const min = Math.floor(lim) + 1; return { q: `Rectangle A has area ${a}x cm². Rectangle B has area (${c}x + ${B}) cm². The area of A is greater than the area of B. x is a whole number. What is the smallest possible value of x?`, kind: "num", ans: min, hint: `Write ${a}x > ${c}x + ${B} and solve it.`, w: [`~${a}x > ${c}x + ${B}~`, `~${a - c}x > ${B}~`, `~x > ${show(Math.round(lim * 1000) / 1000)}${Number.isInteger(lim) ? "" : "…"}~`, `**${min}**`] }; },
      () => { const b = ri(4, 9), d = ri(2, b - 2), a = ri(2, 20), c = a + ri(5, 30), lim = (c - a) / (b - d), min = Number.isInteger(lim) ? lim + 1 : Math.ceil(lim); return { q: `Phone plan A costs £${a} plus £${b} per gigabyte. Phone plan B costs £${c} plus £${d} per gigabyte. For g whole gigabytes, plan A costs more than plan B. What is the smallest value of g?`, kind: "num", ans: min, hint: `Write ${a} + ${b}g > ${c} + ${d}g and solve it.`, w: [`~${a} + ${b}g > ${c} + ${d}g~`, `~${b - d}g > ${c - a}~`, `~g > ${show(Math.round(lim * 1000) / 1000)}${Number.isInteger(lim) ? "" : "…"}~`, `**${min}**`] }; }
    ]
  };

  /* ---------- Quadratics ---------- */
  const br = (v, p) => `(${v} ${p < 0 ? "−" : "+"} ${Math.abs(p)})`;
  const brA = (v, p) => `(${v}${p < 0 ? "-" : "+"}${Math.abs(p)})`;
  const quad = (b, c) => alg([[1, "x²"], [b, "x"], [c, ""]]);
  const FX = (p, q, extra = {}) => ({ kind: "expr", factor: true, ans: brA("x", p) + brA("x", q), show: p === q ? br("x", p) + "²" : br("x", p) + br("x", q), label: "Answer", ...extra });
  const fq = (p, q, hint) => ({ q: "Factorise.", line: quad(p + q, p * q), ...FX(p, q), hint, w: [`Find two numbers that multiply to ${show(p * q)} and add to ${show(p + q)}: ${show(p)} and ${show(q)}.`, `**${p === q ? br("x", p) + "²" : br("x", p) + br("x", q)}**`] });
  window.PRACTICE["y9-quadratic-equations"] = {
    U178: [
      () => { const p = ri(1, 6), q = ri(1, 6); return fq(p, q, `Find two numbers that multiply to ${p * q} and add to ${p + q}.`); },
      () => { const c = pick([24, 36, 48, 60, 72, 30, 40]), prs = []; for (let i = 1; i * i <= c; i++) if (c % i === 0) prs.push([i, c / i]); const [p, q] = pick(prs.filter(x => x[0] !== x[1])); return fq(p, q, `List the factor pairs of ${c}. Which pair adds to ${p + q}?`); },
      () => { const p = ri(2, 9), q = -ri(1, p - 1); return fq(p, q, `The numbers multiply to ${p * q} (negative), so one is negative. They add to ${p + q}.`); },
      () => { const q = ri(2, 9), p = -ri(q + 1, 12); return fq(p, q, `The numbers multiply to ${p * q} and add to ${p + q}. The bigger one is negative.`); },
      () => { const p = -ri(1, 8), q = -ri(1, 8); return fq(p, q, `Both numbers are negative: they multiply to +${p * q} and add to ${p + q}.`); },
      () => { const p = nz(-9, 9); return fq(p, p, `Look for a number that multiplies by itself to give ${p * p} and doubles to ${2 * p}.`); }
    ],
    U963: [
      () => { const k = ri(1, 12); return { q: "Factorise.", line: `x² − ${k * k}`, kind: "expr", factor: true, ans: `(x-${k})(x+${k})`, show: `(x − ${k})(x + ${k})`, label: "Answer", hint: `${k * k} = ${k}². Use a² − b² = (a − b)(a + b).`, w: [`~x² − ${k}²~`, `**(x − ${k})(x + ${k})**`] }; },
      () => { const m = ri(2, 6), k = ri(1, 9); if (gcd(m, k) > 1) return again("y9-quadratic-equations", "U963", 1); return { q: "Factorise.", line: `${m * m}x² − ${k * k}`, kind: "expr", factor: true, ans: `(${m}x-${k})(${m}x+${k})`, show: `(${m}x − ${k})(${m}x + ${k})`, label: "Answer", hint: `${m * m}x² = (${m}x)² and ${k * k} = ${k}².`, w: [`~(${m}x)² − ${k}²~`, `**(${m}x − ${k})(${m}x + ${k})**`] }; },
      () => { const m = ri(2, 9), first = Math.random() < 0.5, A = first ? `${m}x` : "x", B = first ? "y" : `${m}y`; return { q: "Factorise.", line: first ? `${m * m}x² − y²` : `x² − ${m * m}y²`, kind: "expr", factor: true, ans: `(${A}-${B})(${A}+${B})`, show: `(${A} − ${B})(${A} + ${B})`, label: "Answer", hint: "Write both terms as squares.", w: [`~(${A})² − (${B})²~`, `**(${A} − ${B})(${A} + ${B})**`] }; },
      () => { const m = ri(2, 7), k = ri(2, 7); if (gcd(m, k) > 1 || m === k) return again("y9-quadratic-equations", "U963", 3); return { q: "Factorise.", line: `${m * m}x² − ${k * k}y²`, kind: "expr", factor: true, ans: `(${m}x-${k}y)(${m}x+${k}y)`, show: `(${m}x − ${k}y)(${m}x + ${k}y)`, label: "Answer", hint: `${m * m}x² = (${m}x)² and ${k * k}y² = (${k}y)².`, w: [`~(${m}x)² − (${k}y)²~`, `**(${m}x − ${k}y)(${m}x + ${k}y)**`] }; }
    ],
    U228: (() => {
      const R = (p, q) => ({ kind: "roots", ans: [-p, -q], neg: true, label: "Answer" });
      const solveQ = (p, q, line, pre = []) => ({ q: "Solve.", line, ...R(p, q), hint: "Factorise, then set each bracket equal to 0.", w: [...pre, `~${br("x", p)}${br("x", q)} = 0~`, `**x = ${show(-p)} or x = ${show(-q)}**`] });
      return [
        () => { const p = nz(-9, 9), q = nz(-9, 9); if (p === q) return again("y9-quadratic-equations", "U228", 0); return { q: "Solve.", line: `${br("x", p)}${br("x", q)} = 0`, ...R(p, q), hint: "If two things multiply to 0, one of them must be 0.", w: [`~x ${p < 0 ? "−" : "+"} ${Math.abs(p)} = 0~ or ~x ${q < 0 ? "−" : "+"} ${Math.abs(q)} = 0~`, `**x = ${show(-p)} or x = ${show(-q)}**`] }; },
        () => { const b = ri(2, 12); return { q: "Solve.", line: `x² − ${b}x = 0`, kind: "roots", ans: [0, b], label: "Answer", hint: "Take out the common factor x.", w: [`~x(x − ${b}) = 0~`, `**x = 0 or x = ${b}**`] }; },
        () => { const p = ri(1, 8), q = ri(1, 8); if (p === q) return again("y9-quadratic-equations", "U228", 2); return solveQ(p, q, `${quad(p + q, p * q)} = 0`); },
        () => { const p = ri(2, 9), q = -ri(1, 9); if (p + q === 0) return again("y9-quadratic-equations", "U228", 3); return solveQ(p, q, `${quad(p + q, p * q)} = 0`); },
        () => { const p = -ri(1, 9), q = -ri(1, 9); if (p === q) return again("y9-quadratic-equations", "U228", 4); return solveQ(p, q, `${quad(p + q, p * q)} = 0`); },
        () => { const p = nz(-8, 8), q = nz(-8, 8); if (p === q || p + q === 0) return again("y9-quadratic-equations", "U228", 5); const k = ri(1, 9), b = p + q, c = p * q, f = pick([0, 1, 2]); const line = f === 0 ? `${alg([[1, "x²"], [b, "x"]])} = ${show(-c)}` : f === 1 ? `x² = ${alg([[-b, "x"], [-c, ""]])}` : `${alg([[1, "x²"], [b, "x"], [c + k, ""]])} = ${k}`; return solveQ(p, q, line, [`Rearrange so one side is 0: ~${quad(b, c)} = 0~`]); }
      ];
    })()
  };

  /* ---------- Rearranging formulae ---------- */
  const FM = (v, ans, show2, extra = {}) => ({ kind: "formula", v, ans, show: `${v} = ${show2}`, label: `${v} =`, ...extra });
  const L3 = () => shuffle(["a", "b", "c", "d", "g", "h", "k", "m", "p", "r", "n"]).slice(0, 4);
  const SUBJ = () => pick(["x", "y", "w"]);
  window.PRACTICE["y9-rearranging-formulae"] = {
    U675: [
      () => { const [a, b] = L3(), x = SUBJ(), plus = Math.random() < 0.5; return { q: `Make ${x} the subject of the formula.`, line: `${x} ${plus ? "+" : "−"} ${a} = ${b}`, ...FM(x, plus ? `${b}-${a}` : `${b}+${a}`, plus ? `${b} − ${a}` : `${b} + ${a}`), hint: `${plus ? "Subtract" : "Add"} ${a} on both sides.`, w: [`${plus ? "Subtract" : "Add"} ${a} on both sides.`, `**${x} = ${plus ? `${b} − ${a}` : `${b} + ${a}`}**`] }; },
      () => { const [a, b] = L3(), x = SUBJ(), mult = Math.random() < 0.5; return { q: `Make ${x} the subject of the formula.`, line: mult ? `${a}${x} = ${b}` : `{${x}/${a}} = ${b}`, ...FM(x, mult ? `${b}/${a}` : `${a}${b}`, mult ? `{${b}/${a}}` : `${a}${b}`), hint: mult ? `${x} is multiplied by ${a}. Divide both sides by ${a}.` : `${x} is divided by ${a}. Multiply both sides by ${a}.`, w: [`**${x} = ${mult ? `{${b}/${a}}` : `${a}${b}`}**`] }; },
      () => { const [a, b, c, d] = L3(), x = SUBJ(); return { q: `Make ${x} the subject of the formula.`, line: `${x} − ${a}${b} = ${c}${d}`, ...FM(x, `${c}${d}+${a}${b}`, `${c}${d} + ${a}${b}`), hint: `Add ${a}${b} to both sides.`, w: [`**${x} = ${c}${d} + ${a}${b}**`] }; },
      () => { const [a, b, c] = L3(), x = SUBJ(); return { q: `Make ${x} the subject of the formula.`, line: `{${x}/${a}${b}} = ${c}`, ...FM(x, `${a}${b}${c}`, `${a}${b}${c}`), hint: `${x} is divided by ${a}${b}. Multiply both sides by ${a}${b}.`, w: [`**${x} = ${a}${b}${c}**`] }; },
      () => { const [a] = L3(), x = SUBJ(), sq = Math.random() < 0.5; return { q: `Make ${x} the subject of the formula. ${sq ? `${x} is positive.` : ""}`.trim(), line: sq ? `${x}² = ${a}` : `√${x} = ${a}`, ...FM(x, sq ? `√${a}` : `${a}^2`, sq ? `√${a}` : `${a}²`), hint: sq ? "Undo squaring by square rooting both sides." : "Undo square rooting by squaring both sides.", w: [`**${x} = ${sq ? `√${a}` : `${a}²`}**`] }; },
      () => { const C = pick([{ f: "P = 4s", v: "s", ans: "P/4", sh: "{P/4}", k: "P", val: () => 4 * ri(3, 25), calc: P => P / 4, txt: "The perimeter of a square is P = 4s." }, { f: "C = 2r + 5", v: "r", ans: "(C-5)/2", sh: "{C − 5/2}", k: "C", val: () => 2 * ri(3, 30) + 5, calc: C => (C - 5) / 2, txt: "A taxi charge is C = 2r + 5." }, { f: "V = 6h", v: "h", ans: "V/6", sh: "{V/6}", k: "V", val: () => 6 * ri(2, 20), calc: V => V / 6, txt: "The volume of a box is V = 6h." }, { f: "F = m + 32", v: "m", ans: "F-32", sh: "F − 32", k: "F", val: () => ri(40, 99), calc: F => F - 32, txt: "A formula is F = m + 32." }]), val = C.val(); return { q: `${C.txt} Make ${C.v} the subject. Then work out ${C.v} when ${C.k} = ${val}.`, kind: "multi", parts: [{ label: `${C.v} =`, ...FM(C.v, C.ans, C.sh) }, { label: `${C.v} when ${C.k} = ${val}`, kind: "num", ans: C.calc(val) }], hint: "Rearrange first. Then substitute the value.", w: [`~${C.v} = ${C.sh}~`, `**${C.v} = ${C.sh}, ${C.v} = ${show(C.calc(val))}**`] }; }
    ],
    U181: [
      () => { const [a, b, c] = L3(), x = SUBJ(); return { q: `Make ${x} the subject of the formula.`, line: `${a}${x} + ${b} = ${c}`, ...FM(x, `(${c}-${b})/${a}`, `{${c} − ${b}/${a}}`), hint: `Subtract ${b} from both sides, then divide by ${a}.`, w: [`~${a}${x} = ${c} − ${b}~`, `**${x} = {${c} − ${b}/${a}}**`] }; },
      () => { const [a, b] = L3(), x = SUBJ(); return { q: `Make ${x} the subject of the formula.`, line: `{${a}/${x}} = ${b}`, ...FM(x, `${a}/${b}`, `{${a}/${b}}`), hint: `Multiply both sides by ${x}, then divide by ${b}.`, w: [`~${a} = ${b}${x}~`, `**${x} = {${a}/${b}}**`] }; },
      () => { const [a, b, c] = L3(), x = SUBJ(); return { q: `Make ${x} the subject of the formula.`, line: `${a} = {${x} + ${b}/${c}}`, ...FM(x, `${a}${c}-${b}`, `${a}${c} − ${b}`), hint: `Multiply both sides by ${c}, then subtract ${b}.`, w: [`~${a}${c} = ${x} + ${b}~`, `**${x} = ${a}${c} − ${b}**`] }; },
      () => { const [a, b] = L3(), x = SUBJ(); return { q: `Make ${x} the subject of the formula.`, line: `${a} = ${b} − ${x}`, ...FM(x, `${b}-${a}`, `${b} − ${a}`), hint: `Add ${x} to both sides so it is positive, then subtract ${a}.`, w: [`~${a} + ${x} = ${b}~`, `**${x} = ${b} − ${a}**`] }; },
      () => { const [a, b, c] = L3(), x = SUBJ(), br2 = Math.random() < 0.5; return br2 ? { q: `Make ${x} the subject of the formula.`, line: `${a} = ${b}(${x} − ${c})`, ...FM(x, `${a}/${b}+${c}`, `{${a}/${b}} + ${c}`), hint: `Divide both sides by ${b}, then add ${c}.`, w: [`~{${a}/${b}} = ${x} − ${c}~`, `**${x} = {${a}/${b}} + ${c}**`] } : { q: `Make ${x} the subject of the formula.`, line: `${a} = ${b}${x} − ${c}`, ...FM(x, `(${a}+${c})/${b}`, `{${a} + ${c}/${b}}`), hint: `Add ${c} to both sides, then divide by ${b}.`, w: [`~${a} + ${c} = ${b}${x}~`, `**${x} = {${a} + ${c}/${b}}**`] }; },
      () => { const [a, b, c, d] = L3(), x = SUBJ(); return { q: `Make ${x} the subject of the formula.`, line: `${a} = {${b}${x} + ${c}/${d}}`, ...FM(x, `(${a}${d}-${c})/${b}`, `{${a}${d} − ${c}/${b}}`), hint: `Multiply by ${d}, subtract ${c}, then divide by ${b}.`, w: [`~${a}${d} = ${b}${x} + ${c}~`, `~${a}${d} − ${c} = ${b}${x}~`, `**${x} = {${a}${d} − ${c}/${b}}**`] }; },
      () => { const u = ri(2, 20), a = ri(2, 9), T = ri(2, 10), v = u + a * T; return { q: `The formula v = u + aT gives the speed v of a car. Make a the subject. Then work out a when v = ${v}, u = ${u} and T = ${T}.`, kind: "multi", parts: [{ label: "a =", ...FM("a", "(v-u)/T", "{v − u/T}") }, { label: "a", kind: "num", ans: a }], hint: "Subtract u from both sides, then divide by T.", w: [`~a = {v − u/T}~`, `~a = {${v} − ${u}/${T}} = ${a}~`, `**a = {v − u/T}, a = ${a}**`] }; },
      () => { const [a, b, c, d] = L3(), x = SUBJ(), plus = Math.random() < 0.5; return { q: `Make ${x} the subject of the formula.`, line: `${a}${x} ${plus ? "+" : "−"} ${b}${c} = ${d}`, ...FM(x, plus ? `(${d}-${b}${c})/${a}` : `(${d}+${b}${c})/${a}`, plus ? `{${d} − ${b}${c}/${a}}` : `{${d} + ${b}${c}/${a}}`), hint: `${plus ? "Subtract" : "Add"} ${b}${c}, then divide by ${a}.`, w: [`~${a}${x} = ${d} ${plus ? "−" : "+"} ${b}${c}~`, `**${x} = ${plus ? `{${d} − ${b}${c}/${a}}` : `{${d} + ${b}${c}/${a}}`}**`] }; },
      () => { const [a, b, c] = L3(), x = SUBJ(), f = pick([0, 1, 2]); return f === 0 ? { q: `Make ${x} the subject of the formula. ${x} is positive.`, line: `${a} = ${b}${x}²`, ...FM(x, `√(${a}/${b})`, `√({${a}/${b}})`), hint: `Divide by ${b}, then square root.`, w: [`~{${a}/${b}} = ${x}²~`, `**${x} = √({${a}/${b}})**`] } : f === 1 ? { q: `Make ${x} the subject of the formula.`, line: `${a} = √${x} + ${b}`, ...FM(x, `(${a}-${b})^2`, `(${a} − ${b})²`), hint: `Subtract ${b}, then square both sides.`, w: [`~${a} − ${b} = √${x}~`, `**${x} = (${a} − ${b})²**`] } : { q: `Make ${x} the subject of the formula. ${x} is positive.`, line: `${a} = ${x}² − ${c}`, ...FM(x, `√(${a}+${c})`, `√(${a} + ${c})`), hint: `Add ${c}, then square root.`, w: [`~${a} + ${c} = ${x}²~`, `**${x} = √(${a} + ${c})**`] }; }
    ]
  };
})();
