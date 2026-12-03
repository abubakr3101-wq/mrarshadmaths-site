// IGCSE grade practice (window.IGX): pick a target grade (5 to 9), get an exam-style question at that level.
// Two ways to answer:
//   Step by step: the question is split into the stages of its mark scheme. Each stage is typed and marked,
//                 so method marks (M1) count even when the final answer (A1) is wrong.
//   Mark it myself: work on paper, then tick the mark scheme and the site adds up the score.
// Questions live in content/igcse/practice/<topic>.js as IGPRAC[topic] = { name, blurb, grades: { 5: [gen, ...], ... } }.
// A generator returns a fresh random question:
//   { q, line, svg, parts: [{ label: "(a)", q, line, steps: [step, ...] }], w: [worked solution lines] }
// A step is one stage of the mark scheme:
//   { ask, fields: [{ label, kind, ans, ... }], marks: [["M1", "for ..."], ["A1", "cao"]], show: "the answer", hint,
//     award(typed) -> marks earned when the answer is not fully right (partial credit, like an M1 for a good method) }
// Field kinds: any kind from content/practice/check.js (PRC), plus
//   quad  ans = polynomial text "x^2 - 5x - 14". Typed as an equation "= 0" (any multiple is fine, like the mark scheme's "oe").
//   sols  ans = [numbers]. Solutions typed like "x = 3 or x = -5". Fractions are fine. dp = decimal places needed.
//   pts   ans = [[x, y], ...]. Coordinates typed like (1, 2) and (3, 4).
//   csq   ans = expression. Completed square form like 2(x - 3)^2 + 5: equal to ans, with x appearing once.
//   ors   ans = ["x < -3", "x > 4"]. Inequalities joined by "or".
//   eqv   ans = polynomial. An equation straight from a diagram, with brackets: any equation equivalent to ans = 0.
//   line  ans = "y - 2x - 1": an equation of a line in any equivalent form.
//   surd  ans = exact value written with √, e.g. "7 + 2√5". Equal in value, surds simplified, no √ on the bottom.
// A final step can set autoTick: n (a correct box ticks only the first n marks; the rest are shown on paper)
// and note: the line shown under that box.
window.IGPRAC = window.IGPRAC || {};
window.IGX = (() => {
  const GRADES = [5, 6, 7, 8, 9];
  const ls = {
    get() { try { return JSON.parse(localStorage.getItem("wo:igx")) || {}; } catch (e) { return {}; } },
    set(v) { try { localStorage.setItem("wo:igx", JSON.stringify(v)); } catch (e) {} }
  };
  const pref = Object.assign({ grade: 5, mode: "steps" }, ls.get());
  let S = null;                 // the question on screen
  const tally = {};             // session score per topic: { qs, got, of }
  const queues = {};            // each generator comes up once before any repeats

  /* ---------- Reading answers ---------- */
  const SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  const clean = s => String(s).replace(/⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => "^" + [...m].map(c => c === "⁻" ? "-" : SUPS.indexOf(c)).join("")).replace(/[−–—]/g, "-").replace(/×/g, "*").trim();
  // The power button: while it is on, typed digits and minus signs go up as a power.
  const UP = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹", "-": "⁻", "−": "⁻", n: "ⁿ" };
  const powerOn = new Set();
  function num(s) {
    s = clean(s).replace(/[\s{}]/g, "").replace(/^\((.*)\)$/, "$1");
    let m = s.match(/^(-?)(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
    if (m) return { v: (m[1] ? -1 : 1) * +m[2] / +m[3], dp: 99 };
    m = s.match(/^-?(\d+\.?\d*|\.\d+)$/);
    if (m) return { v: parseFloat(s), dp: (s.split(".")[1] || "").length };
    return null;
  }
  const near = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b));
  const keys = (A, B) => [...new Set([...Object.keys(A), ...Object.keys(B)])];
  const poly = s => PRC.parse(clean(s));
  function sub(A, B) { const r = { ...A }; for (const k in B) r[k] = (r[k] || 0) - B[k]; return r; }
  // Is A a non-zero multiple of T? Also returns how many of T's terms match at the best scale (for partial marks).
  function propTo(A, T) {
    const ks = keys(A, T).filter(k => Math.abs(A[k] || 0) > 1e-9 || Math.abs(T[k] || 0) > 1e-9);
    const tk = Object.keys(T).filter(k => Math.abs(T[k]) > 1e-9);
    let best = 0, ok = false;
    tk.forEach(k => {
      const r = (A[k] || 0) / T[k];
      if (!r) return;
      const hit = tk.filter(j => near(A[j] || 0, r * T[j])).length;
      best = Math.max(best, hit);
      if (ks.every(j => near(A[j] || 0, r * (T[j] || 0)))) ok = true;
    });
    return { ok, hit: best, of: tk.length };
  }
  // An equation typed as "LHS = RHS" (or just an expression) -> LHS − RHS as a polynomial.
  function eqn(s) {
    const t = clean(s).replace(/\s/g, ""), sides = t.split("=");
    if (sides.length > 2) return null;
    const L = poly(sides[0]), R = sides[1] !== undefined ? (sides[1] === "" ? null : poly(sides[1])) : {};
    if (!L || !R) return null;
    return { P: sub(L, R), zero: sides[1] === undefined || Object.values(R).every(v => Math.abs(v) < 1e-9) };
  }
  function nums(s) {
    const t = clean(s).toLowerCase().replace(/\b(or|and)\b/g, ",").replace(/[a-z]\s*=/g, ",").replace(/;/g, ",");
    const parts = t.split(/,|\s+(?=-?\d)/).map(x => x.trim()).filter(Boolean);
    const got = parts.map(num);
    return got.some(v => !v) || !got.length ? null : got;
  }
  // How many of the wanted solutions were typed correctly (for partial marks).
  function solHits(f, typed) {
    const got = nums(typed || "");
    if (!got) return 0;
    return [].concat(f.ans).filter(a => got.some(g => solNear(f, g, a))).length;
  }
  const solNear = (f, g, a) => f.dp != null ? Math.abs(g.v - a) < 0.5 * 10 ** -f.dp + 1e-9 && (g.dp >= f.dp) : near(g.v, a);
  function pairs(s) {
    const out = [], re = /\(\s*([^,()]+?)\s*,\s*([^,()]+?)\s*\)/g;
    let m; const t = clean(s);
    while ((m = re.exec(t))) { const x = num(m[1]), y = num(m[2]); if (!x || !y) return null; out.push([x.v, y.v]); }
    return out.length ? out : null;
  }

  /* ---------- Past paper answers (kinds pv, nx, iq, sl, pp, pq) ---------- */
  // A number typed as a decimal, a fraction or in standard form. Units after it are fine.
  function readVal(s) {
    const t = clean(s).replace(/[\s,]/g, "").replace(/^£/, "").replace(/(?<=\d)(%|°|(cm|mm|km|m)(\^?[23])?|kg|g|ml|l|s|secs?|mins?|hours?|h|p|cents?|dollars?)$/i, "");
    let m = t.match(/^(-?)(\d+)\/(\d+)$/);
    if (m && +m[3]) return { v: (m[1] ? -1 : 1) * m[2] / m[3], frac: true };
    m = t.match(/^(-?\d*\.?\d+)[*x]10\^\(?(-?\d+)\)?$/i);
    if (m) return { v: +m[1] * 10 ** +m[2], sf: 9, dp: Math.max(0, (m[1].split(".")[1] || "").length - +m[2]) };
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(t)) return null;
    return { v: parseFloat(t), dp: (t.split(".")[1] || "").length, sf: t.replace(/^-?[0.]*/, "").replace(".", "").length };
  }
  // Right for the wanted number w? t = how far off is allowed. Otherwise it must be exact, or (for a fraction or a
  // long decimal) a decimal correct to at least 3 significant figures, like the mark schemes accept.
  function valOk(r, w, t) {
    if (t) return Math.abs(r.v - w) <= t + 1e-9;
    if (Math.abs(r.v - w) < 1e-9 * Math.max(1, Math.abs(w))) return true;
    return !r.frac && r.sf >= 3 && Math.abs(r.v - w) <= 0.5 * 10 ** -r.dp + 1e-12;
  }
  // Two expressions are equal: try numbers for the letters.
  function sameF(s, ans) {
    const t = clean(s).replace(/\s/g, "");
    const letters = [...new Set((clean(ans) + t).replace(/sqrt/gi, "").match(/[a-z]/gi) || [])];
    for (let n = 0; n < 6; n++) {
      const vars = {}; letters.forEach(L => vars[L] = 1.3 + Math.random() * 4);
      let A, B;
      try { A = PRC.evalF(ans, vars); } catch (e) { return { ok: false }; }
      try { B = PRC.evalF(t, vars); } catch (e) { return { msg: "Check your answer: use letters, numbers, brackets and powers, like 3y^-2" }; }
      if (!(Math.abs(A - B) < 1e-6 * Math.max(1, Math.abs(A)))) return { ok: false };
    }
    return { ok: true };
  }
  // Inequalities typed like x > 3, -2 < x ≤ 4 or x < -1 or x > 5 -> [[letter, sign, value], ...].
  function ineqs(s) {
    const out = [], flip = { "<": ">", ">": "<", "<=": ">=", ">=": "<=" };
    for (const piece of clean(s).toLowerCase().replace(/≥|=>/g, ">=").replace(/≤|=</g, "<=").split(/\bor\b|\band\b|,|;/)) {
      const bits = piece.replace(/\s/g, "").split(/(<=|>=|<|>)/);
      if (bits.length === 1 && !bits[0]) continue;
      if (bits.length !== 3 && bits.length !== 5) return null;
      const V = bits.find((b, i) => i % 2 === 0 && /^[a-z]$/.test(b));
      if (!V) return null;
      for (let i = 1; i < bits.length; i += 2) {
        const L = bits[i - 1], R = bits[i + 1];
        const r = readVal(L === V ? R : L);
        if (!r || (L !== V && R !== V)) return null;
        out.push([V, L === V ? bits[i] : flip[bits[i]], r]);
      }
    }
    return out.length ? out : null;
  }
  function pastKind(f, s) {
    if (f.kind === "pv") {
      const r = readVal(s), want = [].concat(f.ans);
      if (!r) return { msg: "Type your answer as a number, for example 4.5 or 3/4" };
      if (want.some(w => valOk(r, w, f.tol))) return { ok: true };
      if (f.q && !r.frac && r.sf < 3 && want.some(w => Math.abs(r.v - w) < 0.02 * Math.abs(w) + 1e-9)) return { msg: "Nearly! Give it as a fraction, or as a decimal to 3 significant figures." };
      return { ok: false };
    }
    if (f.kind === "nx") return PRC.parse(clean(f.ans)) ? PRC.mark({ kind: "expr", ans: f.ans }, s) : sameF(s, f.ans);
    if (f.kind === "iq") {
      const got = ineqs(s), want = ineqs(f.ans.join(" or "));
      if (!got) return { msg: "Use inequality signs, like x > 3 or −2 < x ≤ 4 (you can type >= or <=)" };
      const used = [];
      const ok = got.length === want.length && want.every(([V, op, r]) => { const k = got.findIndex((g, i) => !used.includes(i) && g[0] === V && g[1] === op && valOk(g[2], r.v)); if (k < 0) return false; used.push(k); return true; });
      return { ok };
    }
    if (f.kind === "sl") {
      const t = clean(s).toLowerCase().replace(/\b(or|and)\b/g, ",").replace(/[a-z]\s*=/g, ",").replace(/;/g, ",");
      const got = t.split(",").map(x => x.trim()).filter(Boolean).map(readVal), want = [].concat(f.ans);
      if (!got.length || got.some(g => !g)) return { msg: "Write the answers like x = 3 or x = −5" };
      const hit = want.filter(w => got.some(g => valOk(g, w, f.tol))).length;
      if (got.length < want.length && hit === got.length) return { msg: "Nearly! There is more than one answer. Find the other one too." };
      return { ok: hit === want.length && got.length === want.length };
    }
    if (f.kind === "pp") {
      const re = /\(\s*([^,()]+?)\s*,\s*([^,()]+?)\s*\)/g, got = [], t = clean(s);
      let m;
      while ((m = re.exec(t))) { const x = readVal(m[1]), y = readVal(m[2]); if (!x || !y) return { msg: "Write the coordinates like (1, 2)" }; got.push([x, y]); }
      if (!got.length) return { msg: "Write the coordinates like (1, 2)" + (f.ans.length > 1 ? " and (3, −4)" : "") };
      const hit = f.ans.filter(a => got.some(g => valOk(g[0], a[0]) && valOk(g[1], a[1]))).length;
      if (hit === got.length && hit < f.ans.length) return { msg: "Nearly! There are two points. Find the other one too." };
      return { ok: hit === f.ans.length && got.length === f.ans.length };
    }
    if (f.kind === "pq") {
      const t = clean(s).replace(/\s/g, "").toLowerCase().replace(/pi/g, "π");
      const r = t.includes("π") ? readVal(t.replace(/\*?π\*?/, "") || "1") : readVal(t);
      if (!r) return { msg: "Write it like 12π or 24400π/3" };
      return { ok: valOk(r, t.includes("π") ? f.ans : f.ans * Math.PI) };
    }
    return null;
  }

  function mark(f, raw) {
    let s = String(raw || "").trim();
    // A unit typed after the answer (the box already shows it) is fine: 75π cm² or 12.5 cm.
    if (f.unit) s = s.replace(new RegExp("\\s*" + f.unit.replace(/[²³]/g, m => "[" + m + (m === "²" ? "2" : "3") + "]?").replace(/\//g, "\\/") + "$"), "").trim() || s;
    if (!s) return { msg: "Type your answer in the box first." };
    const past = pastKind(f, s);
    if (past) return past;
    if (f.kind === "quad") {
      const E = eqn(s), T = poly(f.ans);
      if (!E) return { msg: "Write it as an equation, like x^2 + 3x − 10 = 0 (type ^2 for squared)." };
      const r = propTo(E.P, T);
      if (r.ok && !E.zero) return { msg: "Nearly! Rearrange so that one side is 0." };
      if (r.ok && /\(/.test(s)) return { msg: "Nearly! Multiply out the brackets and collect like terms." };
      return { ok: r.ok };
    }
    if (f.kind === "eqv") {
      // The first equation from a diagram, before simplifying: any equation equivalent to ans = 0.
      if (!s.includes("=")) return { msg: "Write an equation, with an = sign." };
      const E = eqn(s);
      if (!E) return { msg: "Check your equation: use x, numbers, brackets, + and −. Type ^2 for squared." };
      const r = propTo(E.P, poly(f.ans));
      if (r.ok && !/\(/.test(s)) return { msg: "Nearly! Write the equation straight from the diagram, before you expand any brackets." };
      return { ok: r.ok };
    }
    if (f.kind === "sols") {
      const got = nums(s), want = [].concat(f.ans);
      if (!got) return { msg: "Write the solutions like x = 3 or x = −5" };
      if (f.dp != null && got.some(g => g.dp < f.dp && want.some(a => Math.abs(g.v - a) < 0.05))) return { msg: `Nearly! Give your answers correct to ${f.dp} decimal places.` };
      const hits = want.filter(a => got.some(g => solNear(f, g, a))).length;
      if (hits === got.length && hits < want.length) return { msg: `Nearly! There ${want.length === 2 ? "are two solutions" : "is more than one solution"}. Find the other one too.` };
      return { ok: hits === want.length && got.length === want.length };
    }
    if (f.kind === "pts") {
      const got = pairs(s);
      if (!got) return { msg: "Write the coordinates like (1, 2) and (3, −4)" };
      const hits = f.ans.filter(a => got.some(g => near(g[0], a[0]) && near(g[1], a[1]))).length;
      if (hits === got.length && hits < f.ans.length) return { msg: "Nearly! There are two points. Find the other one too." };
      return { ok: hits === f.ans.length && got.length === f.ans.length };
    }
    if (f.kind === "csq") {
      const A = poly(s), T = poly(f.ans);
      if (!A) return { msg: "Write it like 2(x − 3)^2 + 5 (type ^2 for squared)." };
      if (!keys(A, T).every(k => near(A[k] || 0, T[k] || 0))) return { ok: false };
      const form = f.test ? f.test(s) : (clean(s).match(/x/gi) || []).length === 1 && /\)\s*\^\s*2/.test(clean(s));
      if (!form) return { msg: `Nearly! That's equal, but write it in the form ${f.form}.` };
      return { ok: true };
    }
    if (f.kind === "ors") {
      const bits = clean(s).split(/\bor\b|,|;/i).map(x => x.trim()).filter(Boolean);
      if (bits.length !== f.ans.length) return /[<>≤≥]/.test(s) ? { ok: false } : { msg: "Use inequality signs, like x < −3 or x > 4" };
      const used = [];
      for (const b of bits) {
        const k = f.ans.findIndex((a, i) => !used.includes(i) && PRC.mark({ kind: "ineq", ans: clean(a) }, b).ok);
        if (k < 0) return { ok: false };
        used.push(k);
      }
      return { ok: true };
    }
    if (f.kind === "line") {
      // An equation of a straight line in any form: ans = "y - 2x - 1" (= 0). y = 2x + 1 and 2x − y + 1 = 0 are both right.
      if (!s.includes("=")) return { msg: "Write an equation, like y = 2x + 1" };
      const E = eqn(s);
      if (!E) return { msg: "Check your equation: use x, y, numbers, + and −, like y = 2x + 1" };
      return { ok: propTo(E.P, poly(f.ans)).ok };
    }
    if (f.kind === "surd") {
      // An exact answer with square roots, e.g. 4√3, 7 + 2√5, (3 + √2)/7. ans = the same written as an expression.
      // Right when equal in value, with every √ simplified and (where asked) no √ on the bottom of a fraction.
      const t = clean(s).replace(/sqrt/gi, "√").replace(/\s/g, "");
      let v, want;
      try { v = PRC.evalF(t, {}); want = PRC.evalF(clean(f.ans).replace(/\s/g, ""), {}); } catch (e) { return { msg: "Write it like 4√3 or 2 + 5√3 (use the √ button)." }; }
      if (/\d\.\d/.test(t)) return near(v, want) ? { msg: "Nearly! Give the exact answer, with √, not a decimal." } : { ok: false };
      if (!near(v, want)) return { ok: false };
      if (f.loose) return { ok: true };
      const roots = [...t.matchAll(/√\(?(\d+)\)?/g)].map(m => +m[1]);
      if (roots.some(n => [...Array(Math.floor(Math.sqrt(n)) + 1).keys()].slice(2).some(d => n % (d * d) === 0) || Number.isInteger(Math.sqrt(n)))) return { msg: "Nearly! Simplify the surd fully, for example √12 = 2√3" };
      if (/\/.*√/.test(t)) return { msg: "Nearly! Rationalise the denominator, so there is no √ on the bottom." };
      if (f.terms && t.replace(/^-/, "").split(/[+-]/).length > f.terms && !/\(/.test(t)) return { msg: "Nearly! Collect like terms." };
      return { ok: true };
    }
    if (f.kind === "primes") {
      // A product of prime factors, ans = the number: 2³ × 3 × 5 (or 2^3 × 3 × 5, 2*2*2*3*5). Index form if f.index.
      const t = clean(s).replace(/\s/g, "").replace(/[x×.]/gi, "*");
      if (/^\d+$/.test(t)) return +t === f.ans ? { msg: "Nearly! Write it as a product of its prime factors, like 2³ × 3 × 5" } : { ok: false };
      const fs = t.split("*");
      if (!fs.every(x => /^\d+(\^\d+)?$/.test(x))) return { msg: "Write it like 2³ × 3 × 5 (use × between the primes)." };
      let prod = 1; const bases = [];
      for (const x of fs) { const [b, e = 1] = x.split("^").map(Number); if (b < 2 || [...Array(Math.floor(Math.sqrt(b)) + 1).keys()].slice(2).some(d => b % d === 0)) return prod === f.ans ? { ok: false } : { ok: false }; prod *= b ** e; bases.push(b); }
      if (prod !== f.ans) return { ok: false };
      if (f.index && bases.length !== new Set(bases).size) return { msg: "Nearly! Write repeated primes as a power, like 2³" };
      return { ok: true };
    }
    if (f.kind === "set") {
      // A list of numbers in any order, ans = [numbers]. Braces are fine: {2, 4, 6}.
      const t = clean(s).replace(/[{}\s]/g, "");
      if (!/^-?[\d.]+(,-?[\d.]+)*$/.test(t)) return { msg: "List the numbers with commas, like 2, 4, 6" };
      const got = t.split(",").map(Number), want = [...f.ans].sort((a, b) => a - b), g = [...got].sort((a, b) => a - b);
      if (new Set(got).size !== got.length) return { msg: "Nearly! Write each number only once." };
      return { ok: g.length === want.length && g.every((v, i) => near(v, want[i])) };
    }
    return PRC.mark(f, s);
  }
  const fieldsOf = st => st.fields || [st];
  // Mark one step: { ok, got (marks earned), msg }.
  function markStep(st, typed) {
    const res = fieldsOf(st).map((f, k) => mark(f, ALG.includes(f.kind) ? String(typed[k] || "").replace(/([a-z])([23])(?![\d.])/gi, "$1^$2") : typed[k]));
    const hold = res.findIndex(r => r.msg);
    if (hold > -1) return { msg: res[hold].msg, at: hold };
    if (res.every(r => r.ok)) return { ok: true, got: st.marks.length };
    return { ok: false, got: st.award ? Math.min(st.award(typed, { poly, eqn, propTo, solHits, pairs }), st.marks.length - 1) : 0 };
  }

  /* ---------- Questions ---------- */
  function newQuestion(topic, grade) {
    const gens = (IGPRAC[topic].grades[grade] || []);
    const qk = topic + ":" + grade;
    let qu = queues[qk];
    if (!qu || !qu.left.length) {
      const left = PR.shuffle(gens.map((_, i) => i));
      if (qu && left.length > 1 && left[left.length - 1] === qu.last) left.unshift(left.pop());
      qu = queues[qk] = { left, last: qu ? qu.last : -1 };
    }
    qu.last = qu.left.pop();
    const Q = gens[qu.last]();
    const steps = [];
    Q.parts.forEach(P => P.steps.forEach(st => steps.push({ ...st, part: P.label })));
    Q.total = steps.reduce((n, st) => n + st.marks.length, 0);
    const t = tally[topic] || (tally[topic] = { qs: 0, got: 0, of: 0 });
    t.qs++;
    S = { topic, grade, Q, steps, pt: Q.parts.map(P => ({ typed: [], tries: 0, hint: false, state: P.steps[P.steps.length - 1].kind === "none" ? "na" : "ask", msg: "" })), ticks: steps.map(st => st.marks.map(() => false)), done: false, counted: false };
  }
  const score = () => S.ticks.flat().filter(Boolean).length;

  /* ---------- Drawing ---------- */
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const marksTxt = n => `${n} mark${n === 1 ? "" : "s"}`;
  function examQ(Q) {
    const one = Q.parts.length === 1 && !Q.parts[0].label;
    return `<div class="exam">
      ${Q.q ? `<p>${fmt(Q.q)}</p>` : ""}
      ${Q.line ? `<p class="qline">${fmt(Q.line)}</p>` : ""}
      ${Q.svg ? `<figure>${Q.svg}</figure>` : ""}
      ${Q.parts.map(P => { const n = P.steps.reduce((a, st) => a + st.marks.length, 0); return `<div class="xpart">${P.label ? `<span class="xl">${P.label}</span>` : ""}<div class="xq">${P.q ? `<p>${fmt(P.q)}</p>` : ""}${P.line ? `<p class="qline">${fmt(P.line)}</p>` : ""}</div>${one ? "" : `<span class="xm">(${n})</span>`}</div>`; }).join("")}
      <p class="xtot">(Total for question: ${marksTxt(Q.total)})</p>
    </div>`;
  }
  const chip = (code, on) => `<span class="mk${on === true ? " on" : on === false ? " off" : ""}">${code}${on === true ? " &#10003;" : on === false ? " &#10007;" : ""}</span>`;
  // Buttons under an answer box for symbols that are hard to find on a phone keyboard.
  const KEYS = { eqv: ["²", "pow", "(", ")", "−", "="], expr: ["²", "pow", "(", ")", "−"], afrac: ["²", "(", ")", "/", "−"], surd: ["√", "(", ")", "/", "−"], frac: ["/", "−"], pi: ["π", "/"], line: ["y =", "/", "(", ")", "−"], stdf: ["× 10", "pow", "−"], primes: ["×", "pow"], set: [",", "{", "}"], quad: ["²", "pow", "(", ")", "−", "= 0"], csq: ["²", "pow", "(", ")", "−"], sols: ["x =", "or", "−", "/"], ineq: ["<", ">", "≤", "≥", "−"], ors: ["<", ">", "≤", "≥", "or", "−"], pts: ["(", ",", ")", "and", "−"], pair: ["(", ",", ")", "−"],
    pv: ["/", "−"], nx: ["²", "pow", "(", ")", "/", "−"], iq: ["<", ">", "≤", "≥", "or", "/", "−"], sl: ["x =", "or", "/", "−"], pp: ["(", ",", ")", "and", "/", "−"], pq: ["π", "/"], formula: ["²", "pow", "√", "(", ")", "/", "−"] };
  const ALG = ["expr", "quad", "csq", "eqv", "afrac", "formula", "line"];
  function keysFor(f, i, k) {
    const ks = KEYS[f.kind];
    if (!ks) return "";
    const letter = f.kind === "expr" && /[a-wyz]/i.test(String(f.ans).replace(/x/g, "")) ? (String(f.ans).match(/[a-wyz]/i) || ["x"])[0] : "x";
    return `<div class="igx-keys" aria-label="Symbols">${ks.map(t => { if (t === "pow") { const on = powerOn.has(i + ":" + k); return `<button type="button" class="igx-key igx-pow" data-s="${i}" data-k="${k}" aria-pressed="${on}" title="Type a power">${on ? "&darr; back down" : "&#9633;<sup>n</sup>"}</button>`; } const ins = t === "x²" ? letter + "²" : t === "or" || t === "and" ? ` ${t} ` : t === "= 0" ? " = 0" : t === "x =" ? "x = " : t === "y =" ? "y = " : t === "× 10" ? " × 10" : t; return `<button type="button" class="igx-key" data-s="${i}" data-k="${k}" data-ins="${esc(ins)}">${t === "x²" ? letter + "²" : t === "²" || t === "³" ? "&#9633;" + t : t}</button>`; }).join("")}</div>`;
  }
  // A column vector answer: two number boxes stacked inside one pair of brackets, each with a minus key.
  function colField(fin, i, x, done) {
    const box = k => `<span class="igx-colrow"><input class="prac-in igx-in igx-colin" data-s="${i}" data-k="${k}" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${k ? "Bottom" : "Top"} number" value="${esc(x.typed[k] || "")}"${done ? " disabled" : ""}>${done ? "" : `<button type="button" class="igx-key" data-s="${i}" data-k="${k}" data-ins="−">−</button>`}</span>`;
    return `<div class="igx-field"><div class="prac-field"><span>${fmt(fin.label || "Answer")}</span><span class="prac-box">${fin.pre ? `<span class="pre">${fmt(fin.pre)}</span>` : ""}<span class="igx-colv">${box(0)}${box(1)}</span></span></div></div>`;
  }
  function field(f, k, i, x, done) {
    return `<div class="igx-field"><label class="prac-field"><span>${fmt(f.label || "Answer")}</span><span class="prac-box">${f.pre ? `<span class="pre">${fmt(f.pre)}</span>` : ""}<input class="prac-in igx-in${f.wide !== false && f.kind !== "num" ? " wide" : ""}" data-s="${i}" data-k="${k}" type="text" inputmode="${f.kind === "num" && !f.neg ? "decimal" : "text"}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(x.typed[k] || "")}"${done ? " disabled" : ""}>${f.unit ? `<span class="unit">${fmt(f.unit)}</span>` : ""}</span></label>${done ? "" : keysFor(f, i, k)}</div>`;
  }
  // Each part of the question has one answer box (its final answer), marked straight away.
  // When every part is done, the mark scheme appears as tick boxes: a correct answer ticks all its marks
  // (as in the real mark schemes), otherwise students tick the method marks they earned on paper.
  // Hints come only after two wrong tries, and never at grade 9.
  function partHtml(P, p) {
    const fin = P.steps[P.steps.length - 1], hint = S.grade >= 9 ? null : fin.hint;
    const x = S.pt[p], done = x.state !== "ask", n = P.steps.reduce((a, st) => a + st.marks.length, 0);
    const multi = S.Q.parts.length > 1;
    if (fin.kind === "none") return `<div class="xstep na" id="xs-${p}">
      ${multi ? `<div class="xs-head"><span>Part ${P.label}</span><span class="xs-marks">${marksTxt(n)}</span></div>` : ""}
      <p class="igx-note">Show this on paper. You will mark it with the mark scheme at the end.</p>
    </div>`;
    let fb = "";
    if (x.state === "right") fb = `<div class="fb good"><b>Correct!</b></div>`;
    else if (x.state === "shown") fb = `<div class="fb bad">The answer is <b class="nw">${fmt(fin.show)}</b></div>`;
    else if (x.msg) fb = `<div class="fb note">${fmt(x.msg)}</div>`;
    else if (x.tries) fb = `<div class="fb bad"><b>Not quite.</b> ${x.tries === 1 ? "Have another go." : x.hint || !hint ? "Try again, or reveal the answer." : "Try again, or reveal a hint."}</div>`;
    if (!done && x.hint && hint) fb += `<div class="fb hint"><b>Hint</b> ${fmt(hint)}</div>`;
    const btns = done ? "" : `${x.tries >= 2 && !x.hint && hint ? `<button class="btn igx-hint" data-p="${p}">Reveal a hint</button>` : ""}${x.tries >= 2 && (x.hint || !hint) ? `<button class="btn igx-reveal" data-p="${p}">Reveal answer</button>` : ""}`;
    return `<div class="xstep ${x.state}${!done && x.tries ? " tried" : ""}" id="xs-${p}">
      ${multi ? `<div class="xs-head"><span>Part ${P.label}</span><span class="xs-marks">${marksTxt(n)}</span></div>` : ""}
      <div class="prac-fields">${fin.col ? colField(fin, p, x, done) : fieldsOf(fin).map((f, k) => field({ ...f, label: f.label || "Answer" }, k, p, x, done)).join("")}</div>
      ${fin.autoTick != null && !done ? `<p class="igx-note">${fin.note || "Then show on paper that it simplifies to the equation in the question."}</p>` : ""}
      <div class="prac-fb" aria-live="polite">${fb}</div>
      ${btns ? `<div class="prac-btns">${btns}</div>` : ""}
    </div>`;
  }
  // The mark scheme, part by part, as tick boxes.
  function msHtml() {
    let out = "", lastPart = null;
    S.steps.forEach((st, i) => {
      if (st.part !== lastPart) { out += `${lastPart !== null ? "</div>" : ""}<div class="ms-part">${st.part ? `<div class="ms-pl">${st.part}</div>` : ""}`; lastPart = st.part; }
      st.marks.forEach((m, k) => {
        out += `<label class="ms-row tick"><input type="checkbox" class="igx-tick" data-s="${i}" data-k="${k}"${S.ticks[i][k] ? " checked" : ""}><b class="mk">${m[0]}</b><span>${fmt(m[1])}</span></label>`;
      });
      const last = i === S.steps.length - 1 || S.steps[i + 1].part !== st.part;
      if (last) out += `<div class="ms-ans">Answer: <b>${fmt(st.show)}</b></div>`;
    });
    return `<div class="ms"><div class="ms-title">Mark scheme</div>${out}</div></div>
      <p class="ms-key">M = method mark. A = accuracy mark (needs the method mark before it). B = a mark on its own.</p>`;
  }
  const worked = () => `<div class="working"><span class="lbl">Worked solution</span>${S.Q.w.map(fmt).join("<br>")}</div>`;
  const totalTxt = () => `Your score: ${score()} out of ${S.Q.total}`;
  function card() {
    const Q = S.Q;
    const intro = S.done
      ? (S.pt.every(x => x.state === "right") && !S.Q.parts.some(P => P.steps[P.steps.length - 1].autoTick != null) ? `<div class="fb good">All correct: full marks are ticked below.</div>` : S.pt.every(x => x.state !== "shown" && x.state !== "ask") && S.Q.parts.some(P => { const f = P.steps[P.steps.length - 1]; return f.kind === "none" || f.autoTick != null; }) ? `<div class="fb note">${S.Q.parts.map(P => P.steps[P.steps.length - 1].tickMsg).find(Boolean) || 'Your answers are right and ticked below. Now tick the marks you earned for the "show that" part.'}</div>` : `<div class="fb note">Look at your working on paper. Tick each method mark you earned, even where your final answer was wrong.</div>`)
      : "";
    return `<div class="card igx" id="igx">
      <div class="topic-meta"><span class="gr">Grade ${S.grade}</span><span class="count">${marksTxt(Q.total)}</span></div>
      ${examQ(Q)}
      ${S.done ? "" : `<p class="igx-note">Work it out on paper, then type your final answer${Q.parts.length > 1 ? "s" : ""}.</p>`}
      <div class="igx-steps">${Q.parts.map(partHtml).join("")}</div>
      ${S.done ? `${intro}${msHtml()}<div class="fb note igx-total"><b>${totalTxt()}</b></div>${worked()}` : ""}
      <div class="prac-btns">${S.done ? `<button class="btn main igx-next">Next question &rarr;</button>` : `<button class="btn main igx-check">Check</button><button class="btn igx-skip">Skip this one</button>`}</div>
    </div>
    <p class="prac-score">${tallyText()}</p>`;
  }
  function tallyText() {
    const t = tally[S.topic];
    return t && t.of ? `This session: ${t.got} out of ${t.of} marks` : "Answer as many as you like.";
  }

  function topicPage(id) {
    const T = IGPRAC[id], PQ = pastList(id), noGen = !GRADES.some(x => (T.grades[x] || []).length), past = PQ.length > 0 && (pref.src === "past" || noGen);
    // A topic may start above grade 5 (proportion starts at 6): use the nearest grade it has.
    const has = past ? (g => PQ.some(q => q[3] === g)) : (g => (T.grades[g] || []).length > 0);
    const g = has(pref.grade) ? pref.grade : GRADES.filter(has).sort((a, b) => Math.abs(a - pref.grade) - Math.abs(b - pref.grade))[0];
    if (past) { if (!PS || PS.topic !== id || PS.grade !== g) newPast(id, g); }
    else if (!S || S.topic !== id || S.grade !== g) newQuestion(id, g);
    const tabs = PQ.length && !noGen ? `<div class="igx-src" role="group" aria-label="Question type"><button class="igx-srcb" data-src="gen" aria-pressed="${!past}">Practice questions</button><button class="igx-srcb" data-src="past" aria-pressed="${past}">Past paper questions <span class="igx-n">${PQ.length}</span></button></div>` : "";
    return `<div class="igx-page" data-topic="${id}">
      <a class="back" href="${T.back || "#igcse-practice"}">&larr; ${T.backText || "Grade practice"}</a>
      <h1>${T.name}</h1>
      ${tabs}
      <p class="lede">${past ? "Real questions from Edexcel IGCSE Higher past papers, with their mark schemes. Pick the grade you are aiming for." : "Pick the grade you are aiming for. Questions are in the style of the Edexcel IGCSE Higher papers."}</p>
      <div class="igx-grades" role="group" aria-label="Target grade"><span class="igx-gl">Grade</span>${GRADES.map(x => `<button class="igx-grade" data-g="${x}" aria-pressed="${x === g}"${has(x) ? "" : " disabled"}>${x}</button>`).join("")}</div>
      <div id="igx-wrap">${past ? pastCard() : card()}</div>
    </div>`;
  }

  /* ---------- Past paper questions ---------- */
  // IGPAST (content/igcse/pastq.js): topics[id] = [[paper id, question number, marks, grade, has mark scheme crop], ...].
  // Images: igcse/pq/<paper>-<n>.webp and <paper>-<n>-ms.webp, cut from the papers in igcse/past.
  let PS = null;
  const pastList = id => (window.IGPAST && IGPAST.topics[id]) || [];
  const MONTH = { jan: "January", jun: "June", nov: "November" };
  const paperName = pid => { const [y, m, p] = pid.split("-"); return `${MONTH[m] || m} ${y} Paper ${p.toUpperCase()}`; };
  function newPast(topic, grade) {
    const list = pastList(topic).filter(q => q[3] === grade), qk = "past:" + topic + ":" + grade;
    let qu = queues[qk];
    if (!qu || !qu.left.length) qu = queues[qk] = { left: PR.shuffle(list.map((_, i) => i)) };
    const item = list[qu.left.pop()], pa = (window.IGPA && IGPA[item[0] + "-" + item[1]]) || null;
    PS = { topic, grade, item, shown: false, got: null, pa, pt: (pa || []).map(P => ({ typed: [], tries: 0, state: P.self ? "self" : "ask", msg: "" })) };
  }
  // Answer boxes for a past paper question (content/igcse/pastans.js, built by tools/past-answers.py).
  const paField = f => ({ kind: f.k, ans: f.a, tol: f.t, q: f.q, factor: !!f.factor, index: !!f.index, loose: !!f.loose, v: f.v, show: f.s, pre: f.l ? f.l + " =" : "", label: "Answer", wide: f.k !== "pv" && f.k !== "word", form: "a(x + b)² + c" });
  const plabel = p => !p ? "" : /^[a-f]/.test(p) ? `(${p[0]})${p.length > 1 ? `(${p.slice(1)})` : ""}` : `(${p})`;
  const paShow = P => P.f.map(f => (f.l ? f.l + " = " : "") + f.s).join(", ");
  const PALG = ["expr", "nx", "csq", "afrac", "formula", "line"];
  function pastPart(P, i) {
    const x = PS.pt[i], head = PS.pa.length > 1 ? `<div class="xs-head"><span>Part ${plabel(P.p)}</span></div>` : "";
    if (P.self) return `<div class="xstep na">${head}<p class="igx-note">No answer box: check this part with the mark scheme.</p></div>`;
    const done = x.state !== "ask" || PS.shown;
    let fb = "";
    if (x.state === "right") fb = `<div class="fb good"><b>Correct!</b></div>`;
    else if (x.state === "shown" || (PS.shown && x.state === "ask")) fb = `<div class="fb ${x.state === "shown" ? "bad" : "note"}">The answer is <b class="nw">${fmt(paShow(P))}</b></div>`;
    else if (x.msg) fb = `<div class="fb note">${fmt(x.msg)}</div>`;
    else if (x.tries) fb = `<div class="fb bad"><b>Not quite.</b> ${x.tries === 1 ? "Have another go." : "Try again, or reveal the answer."}</div>`;
    const btn = !done && x.tries >= 2 ? `<div class="prac-btns"><button class="btn igp-reveal" data-p="${i}">Reveal answer</button></div>` : "";
    return `<div class="xstep ${x.state === "ask" && PS.shown ? "shown" : x.state}${!done && x.tries ? " tried" : ""}" id="xs-${i}">${head}
      <div class="prac-fields">${P.f.map(paField).map((f, k) => field(f, k, i, x, done)).join("")}</div>
      <div class="prac-fb" aria-live="polite">${fb}</div>${btn}</div>`;
  }
  const pastTyped = i => [...document.querySelectorAll(`#igx .igx-in[data-s="${i}"]`)].map(el => el.value);
  function keepPast() { PS.pt.forEach((x, i) => { if (x.state === "ask") x.typed = pastTyped(i); }); }
  function pastDone() {
    if (PS.pt.some(x => x.state === "ask")) return;
    PS.shown = true;
    if (PS.pt.every(x => x.state === "right") && PS.got == null) PS.got = PS.item[2];
  }
  function pastCheck() {
    keepPast();
    const any = PS.pt.some(x => x.state === "ask" && x.typed.some(v => v.trim()));
    let first = null;
    PS.pa.forEach((P, i) => {
      const x = PS.pt[i];
      if (x.state !== "ask") return;
      x.msg = "";
      if (any && !x.typed.some(v => v.trim())) return;
      const res = P.f.map(paField).map((f, k) => mark(f, PALG.includes(f.kind) ? String(x.typed[k] || "").replace(/([a-z])([23])(?![\d.])/gi, "$1^$2") : x.typed[k]));
      const hold = res.find(r => r.msg);
      if (hold) { x.msg = hold.msg; if (first === null) first = i; return; }
      x.tries++;
      if (res.every(r => r.ok)) x.state = "right";
    });
    pastDone();
    redrawPast(PS.shown);
    const open = first !== null ? first : PS.pt.findIndex(x => x.state === "ask");
    const inp = open > -1 && document.querySelector(`#igx .igx-in[data-s="${open}"]`);
    if (inp && !(window.matchMedia && matchMedia("(pointer: coarse)").matches)) inp.focus({ preventScroll: true });
  }
  function pastCard() {
    const [pid, n, mk, g, ms] = PS.item, name = paperName(pid), base = "igcse/pq/" + pid + "-" + n;
    const t = tally["past:" + PS.topic] || { got: 0, of: 0 }, picked = PS.shown && PS.got != null;
    const tg = t.got + (picked ? PS.got : 0), tof = t.of + (picked ? mk : 0);
    return `<div class="card igx igp" id="igx">
      <div class="topic-meta"><span class="gr">Grade ${g}</span><span class="count">${marksTxt(mk)}</span></div>
      <p class="igp-src">${name}, Question ${n}</p>
      <div class="igp-scroll"><img class="igp-img" src="${base}.webp" alt="Question ${n} from the ${name}"></div><p class="igp-tip">Swipe sideways to see all of it.</p>
      ${PS.pa ? `${PS.shown ? "" : `<p class="igx-note">Work it out on paper, then type your final answer${PS.pa.length > 1 ? "s" : ""} and check ${PS.pa.length > 1 ? "them" : "it"}.</p>`}<div class="igx-steps">${PS.pa.map(pastPart).join("")}</div>` : ""}
      ${PS.shown ? `<h3 class="igp-h">Mark scheme</h3>
      ${ms ? `<div class="igp-scroll"><img class="igp-img igp-ms" src="${base}-ms.webp" alt="Mark scheme for question ${n} from the ${name}"></div><p class="igp-tip">Swipe sideways to see all of it.</p>` : ""}
      <p class="igp-links"><a href="igcse/past/${pid}-ms.pdf" target="_blank" rel="noopener">Full mark scheme</a> &middot; <a href="igcse/past/${pid}-qp.pdf" target="_blank" rel="noopener">Full paper</a></p>
      <div class="igp-score"><span class="igp-sl">How many marks did you get?</span><span class="igp-ms-btns">${Array.from({ length: mk + 1 }, (_, i) => `<button class="igp-m" data-m="${i}" aria-pressed="${PS.got === i}">${i}</button>`).join("")}</span></div>
      <div class="prac-btns"><button class="btn main igp-next">Next question &rarr;</button></div>`
      : PS.pt.some(x => x.state === "ask") ? `<div class="prac-btns"><button class="btn main igp-check">Check</button><button class="btn igp-show">Show mark scheme</button><button class="btn igp-next">Skip this one</button></div>`
      : `${PS.pa ? "" : `<p class="igx-note">Work it out on paper, then check your answer against the mark scheme.</p>`}
      <div class="prac-btns"><button class="btn main igp-show">Show mark scheme</button><button class="btn igp-next">Skip this one</button></div>`}
    </div>
    <p class="prac-score">${tg + tof ? `This session: ${tg} out of ${tof} marks` : "Answer as many as you like."}</p>`;
  }
  function redrawPast(scroll) {
    const wrap = document.getElementById("igx-wrap");
    if (!wrap) return;
    powerOn.clear();
    wrap.innerHTML = pastCard();
    window.tidyLabels && window.tidyLabels(wrap);
    if (scroll === "ms") { const h = wrap.querySelector(".igp-h"); if (h) h.scrollIntoView({ block: "start", behavior: "smooth" }); }
    else if (scroll) document.getElementById("igx").scrollIntoView({ block: "start", behavior: "smooth" });
  }
  // Topics are grouped like the specification. A topic file sets cat to one of these.
  const CATS = [["number", "Number"], ["algebra", "Algebra"], ["geometry", "Geometry"], ["stats", "Statistics and probability"]];
  // Topic order within each group (topics not listed go at the end, in load order).
  const ORDER = ["fractions", "hcf", "ratio", "percentages", "recurring", "bounds", "standardform", "indices", "surds", "proportion", "measures", "sets",
    "expand", "linear", "simultaneous", "inequalities", "rearrange", "algfrac", "proof", "algebra", "quadratics", "functions", "graphs", "transformgraphs", "kinematics", "sequences", "calculus",
    "angles", "bearings", "pythagoras", "trig", "sinecos", "triarea", "threed", "transformations", "coords", "sectors", "mensuration", "similarity", "congruence", "constructions", "circles", "vectors",
    "averages", "grouped", "cumfreq", "boxplots", "histograms", "probability", "trees", "conditional"];
  const rank = id => { const i = ORDER.indexOf(id); return i < 0 ? 999 : i; };
  const inCat = c => Object.keys(IGPRAC).filter(id => (IGPRAC[id].cat || "number") === c && !IGPRAC[id].hidden).sort((a, b) => rank(a) - rank(b));
  function listPage() {
    return `<a class="back" href="#igcse">&larr; IGCSE</a>
      <h1>Grade practice</h1>
      <p class="lede">Pick a topic, then the grade you are aiming for (5 to 9). Every question comes with its mark scheme.</p>
      ${CATS.map(([c, name]) => { const ids = inCat(c); return `<h2 class="igx-cat">${name}</h2>${ids.length ? `<div class="choices">${ids.map(id => choice("#igcse-practice-" + id, IGPRAC[id].name, IGPRAC[id].blurb)).join("")}</div>` : `<p class="igx-soon">Coming soon</p>`}`; }).join("")}`;
  }
  function page(h) {
    if (h === "igcse-practice") return listPage();
    const id = h.replace(/^igcse-practice-/, "");
    const alias = { number: "percentages", algebra: "simultaneous", statistics: "averages" }[id];
    return IGPRAC[id] ? topicPage(id) : alias ? topicPage(alias) : listPage();
  }

  /* ---------- Actions ---------- */
  function redraw(focus) {
    powerOn.clear();
    const wrap = document.getElementById("igx-wrap");
    if (!wrap) return;
    wrap.innerHTML = card();
    window.tidyLabels && window.tidyLabels(wrap);
    const touch = window.matchMedia && matchMedia("(pointer: coarse)").matches;
    if (focus === "done") { const m = wrap.querySelector(".igx-total") ; const intro = wrap.querySelector(".ms"); (intro || m).scrollIntoView({ block: "start", behavior: "smooth" }); }
    else if (focus && typeof focus === "object") {
      const inp = wrap.querySelector(`.igx-in[data-s="${focus.s}"][data-k="${focus.k || 0}"]`);
      if (inp && !touch) inp.focus({ preventScroll: true });
    }
  }
  const readTyped = p => [...document.querySelectorAll(`.igx-in[data-s="${p}"]`)].map(el => el.value);
  function count() {
    if (S.counted) return;
    S.counted = true;
    const t = tally[S.topic]; t.got += score(); t.of += S.Q.total;
  }
  function finishIfDone() {
    if (!S.pt.every(x => x.state !== "ask")) return false;
    S.done = true;
    // A correct final answer scores every mark in that part.
    S.steps.forEach((st, i) => { const p = S.Q.parts.findIndex(P => P.label === st.part); if (S.pt[p].state === "right") { const fin = S.Q.parts[p].steps[S.Q.parts[p].steps.length - 1], n = fin.autoTick ?? st.marks.length; S.ticks[i] = st.marks.map((_, k) => k < n); } });
    redraw("done");
    return true;
  }
  function check() {
    let firstMsg = null;
    S.Q.parts.forEach((P, p) => {
      const x = S.pt[p];
      if (x.state !== "ask") return;
      x.typed = readTyped(p); x.msg = "";
      const r = markStep(P.steps[P.steps.length - 1], x.typed);
      if (r.msg) { x.msg = r.msg; if (firstMsg === null) firstMsg = { s: p, k: r.at }; return; }
      x.tries++;
      if (r.ok) x.state = "right";
    });
    if (finishIfDone()) return;
    const open = S.pt.findIndex(x => x.state === "ask");
    redraw(firstMsg || { s: open });
  }
  function keepTyped() { S.Q.parts.forEach((P, p) => { if (S.pt[p].state === "ask") S.pt[p].typed = readTyped(p); }); }

  function onClick(e) {
    const pg = e.target.closest(".igx-page");
    if (!pg) return;
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    if (b.classList.contains("igx-srcb")) { pref.src = b.dataset.src; ls.set(pref); return render(true); }
    if (b.classList.contains("igx-pow")) {
      const id = b.dataset.s + ":" + b.dataset.k, on = !powerOn.has(id);
      if (on) powerOn.add(id); else powerOn.delete(id);
      b.setAttribute("aria-pressed", on); b.innerHTML = on ? "&darr; back down" : "&#9633;<sup>n</sup>";
      const inp = document.querySelector(`.igx-in[data-s="${b.dataset.s}"][data-k="${b.dataset.k}"]`);
      if (inp) inp.focus({ preventScroll: true });
      return;
    }
    if (b.classList.contains("igx-key")) {
      const inp = document.querySelector(`.igx-in[data-s="${b.dataset.s}"][data-k="${b.dataset.k}"]`);
      if (!inp || inp.disabled) return;
      const a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? a, ins = b.dataset.ins;
      inp.value = inp.value.slice(0, a) + ins + inp.value.slice(z);
      const at = a + ins.length;
      inp.focus({ preventScroll: true }); inp.setSelectionRange(at, at);
      return;
    }
    if (pastList(pg.dataset.topic).length && pref.src === "past") {
      if (b.classList.contains("igx-grade")) { pref.grade = +b.dataset.g; ls.set(pref); newPast(pg.dataset.topic, pref.grade); return render(true); }
      if (b.classList.contains("igp-show")) { if (PS.pa) keepPast(); PS.shown = true; return redrawPast("ms"); }
      if (b.classList.contains("igp-check")) return pastCheck();
      if (b.classList.contains("igp-reveal")) { keepPast(); PS.pt[+b.dataset.p].state = "shown"; pastDone(); return redrawPast(PS.shown ? "ms" : false); }
      if (b.classList.contains("igp-m")) { PS.got = +b.dataset.m; return redrawPast(); }
      if (b.classList.contains("igp-next")) {
        if (PS.shown && PS.got != null) { const t = tally["past:" + PS.topic] || (tally["past:" + PS.topic] = { got: 0, of: 0 }); t.got += PS.got; t.of += PS.item[2]; }
        newPast(PS.topic, PS.grade);
        return redrawPast(true);
      }
      return;
    }
    if (!S) return;
    if (b.classList.contains("igx-grade")) { pref.grade = +b.dataset.g; ls.set(pref); newQuestion(S.topic, pref.grade); return render(true); }
    if (b.classList.contains("igx-check")) return check();
    if (b.classList.contains("igx-hint")) { keepTyped(); S.pt[+b.dataset.p].hint = true; return redraw({ s: +b.dataset.p }); }
    if (b.classList.contains("igx-reveal")) { keepTyped(); S.pt[+b.dataset.p].state = "shown"; if (!finishIfDone()) redraw({ s: S.pt.findIndex(x => x.state === "ask") }); return; }
    if (b.classList.contains("igx-next") || b.classList.contains("igx-skip")) {
      if (S.done) count();
      if (b.classList.contains("igx-skip")) tally[S.topic].qs--;
      newQuestion(S.topic, S.grade);
      redraw({ s: 0 });
      document.getElementById("igx").scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }
  function onChange(e) {
    if (!e.target.classList.contains("igx-tick") || !S) return;
    S.ticks[+e.target.dataset.s][+e.target.dataset.k] = e.target.checked;
    const t = document.querySelector(".igx-total b");
    if (t) t.textContent = totalTxt();
  }
  function onKey(e) {
    if (e.key !== "Enter" || !e.target.classList.contains("igx-in")) return;
    if (e.target.closest(".igp")) { e.preventDefault(); if (PS && !PS.shown) pastCheck(); return; }
    if (!S) return;
    e.preventDefault();
    if (!S.done) check();
  }
  const app = document.getElementById("app");
  app.addEventListener("click", onClick);
  app.addEventListener("change", onChange);
  app.addEventListener("keydown", onKey);
  // Typing x^2 turns into x² straight away, so the answer box shows the maths as it will be marked.
  app.addEventListener("input", e => {
    const el = e.target;
    if (!el.classList || !el.classList.contains("igx-in")) return;
    if (powerOn.has(el.dataset.s + ":" + el.dataset.k) && e.inputType === "insertText" && e.data) {
      const end = el.selectionStart, start = end - e.data.length;
      if (start >= 0 && el.value.slice(start, end) === e.data) {
        const up = [...e.data].map(c => UP[c] || c).join("");
        el.value = el.value.slice(0, start) + up + el.value.slice(end);
        el.setSelectionRange(start + up.length, start + up.length);
      }
    }
    const v = el.value, nv = v.replace(/\^2/g, "²").replace(/\^3/g, "³");
    if (nv === v) return;
    const pos = (el.selectionStart || v.length) - (v.length - nv.length);
    el.value = nv; el.setSelectionRange(pos, pos);
  });
  // Keep the cursor in the box when a symbol button is pressed.
  app.addEventListener("mousedown", e => { if (e.target.closest(".igx-key")) e.preventDefault(); });

  return { CATS, inCat, page, mark, markStep, num, nums, eqn, propTo, poly, now: () => S };
})();
