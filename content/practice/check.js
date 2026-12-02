// Self-marking practice: reading and marking typed answers (window.PRC).
// A typed answer "part" is { kind, ans, ... }:
//   num   ans = number. dp = exact decimal places needed. Ignores spaces, commas, £ in front and units after (cm, kg, %).
//   expr  ans = "5x + 3". Marked by algebra, so 3 + 5x and x5+3 are both right. simplify: true (default) wants
//         like terms collected; expand: true wants no brackets; factor: true wants brackets (with a full HCF outside).
//   time  ans = "14:35" (24 hour) or "2:35 pm" (12 hour, am/pm needed).
//   frac  ans = [n, d]. simplest: true wants lowest terms. mixed: true wants a mixed number. Whole numbers are fine.
//   pair  ans = [x, y], typed as (3, −2).
//   ratio ans = [a, b, ...], typed as 3:4. simplest: true wants lowest terms.
//   word  ans = "Tuesday" or ["metres", "m"]. Not case sensitive.
// mark(part, text) returns { ok: true/false } or { msg } when the answer can't be marked yet (a format nudge).
window.PRC = (() => {
  const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  const clean = s => String(s).replace(/([⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, m => "^" + [...m].map(c => c === "⁻" ? "-" : SUP.indexOf(c)).join("")).replace(/[−–—]/g, "-").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/²/g, "^2").replace(/³/g, "^3").trim();
  const near = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };

  function readNum(s) {
    s = clean(s).replace(/[\s,  ]/g, "").replace(/^£/, "").replace(/^\+/, "");
    s = s.replace(/(?<=\d)(p|%|°c?|°|[a-z]{1,4}\d?|ml|l)$/i, "");
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
    return { v: parseFloat(s), dp: (s.split(".")[1] || "").length };
  }

  /* ---------- Algebra: expressions become polynomials { "x2y1": coef } ---------- */
  function tokens(s) {
    const out = []; let i = 0;
    s = clean(s).replace(/\s+/g, "");
    while (i < s.length) {
      const c = s[i];
      const m = s.slice(i).match(/^\d+(\.\d+)?|^\.\d+/);
      if (m) { out.push({ t: "n", v: parseFloat(m[0]) }); i += m[0].length; continue; }
      if (/[a-z]/i.test(c)) { out.push({ t: "v", v: c }); i++; continue; }
      if ("+-*/^()".includes(c)) { out.push({ t: c }); i++; continue; }
      return null;
    }
    return out;
  }
  const key = m => Object.keys(m).sort().map(v => v + m[v]).join("");
  const unkey = k => { const m = {}; (k.match(/[a-zA-Z]\d+/g) || []).forEach(p => m[p[0]] = +p.slice(1)); return m; };
  const P = (c, k = "") => ({ [k]: c });
  function add(a, b, sgn = 1) { const r = { ...a }; for (const k in b) r[k] = (r[k] || 0) + sgn * b[k]; return r; }
  function mul(a, b) {
    const r = {};
    for (const ka in a) for (const kb in b) {
      const m = unkey(ka), n = unkey(kb); for (const v in n) m[v] = (m[v] || 0) + n[v];
      const k = key(m); r[k] = (r[k] || 0) + a[ka] * b[kb];
    }
    return r;
  }
  const isConst = a => Object.keys(a).every(k => k === "" || Math.abs(a[k]) < 1e-12);
  function parse(s) {
    const T = tokens(s); if (!T || !T.length) return null;
    let i = 0;
    const peek = () => T[i], eat = t => (T[i] && T[i].t === t) ? T[i++] : null;
    function expr() {
      let r = term(); if (!r) return null;
      for (;;) { if (eat("+")) { const b = term(); if (!b) return null; r = add(r, b); } else if (eat("-")) { const b = term(); if (!b) return null; r = add(r, b, -1); } else return r; }
    }
    function term() {
      let r = factor(); if (!r) return null;
      for (;;) {
        if (eat("*")) { const b = factor(); if (!b) return null; r = mul(r, b); }
        else if (eat("/")) { const b = factor(); if (!b || !isConst(b) || !b[""]) return null; r = mul(r, P(1 / b[""])); }
        else if (peek() && (peek().t === "n" || peek().t === "v" || peek().t === "(")) { const b = factor(); if (!b) return null; r = mul(r, b); }
        else return r;
      }
    }
    function factor() {
      if (eat("-")) { const f = factor(); return f && mul(f, P(-1)); }
      if (eat("+")) return factor();
      let b;
      const t = T[i++]; if (!t) return null;
      if (t.t === "n") b = P(t.v);
      else if (t.t === "v") b = P(1, t.v.toLowerCase() + "1");
      else if (t.t === "(") { b = expr(); if (!b || !eat(")")) return null; }
      else return null;
      if (eat("^")) { const e = T[i++]; if (!e || e.t !== "n" || e.v % 1) return null; let r = P(1); for (let k = 0; k < e.v; k++) r = mul(r, b); b = r; }
      return b;
    }
    const r = expr();
    if (!r || i !== T.length) return null;
    for (const k in r) if (Math.abs(r[k]) < 1e-12) delete r[k];
    return r;
  }
  const same = (a, b) => { const ks = new Set([...Object.keys(a), ...Object.keys(b)]); for (const k of ks) if (!near(a[k] || 0, b[k] || 0)) return false; return true; };
  // How many terms the student wrote at the top level (outside brackets).
  function topTerms(s) {
    s = clean(s).replace(/\s+/g, ""); let d = 0, n = 1;
    for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === "(") d++; else if (c === ")") d--; else if (d === 0 && (c === "+" || c === "-") && i > 0 && !"*/^(+-".includes(s[i - 1])) n++; }
    return n;
  }

  /* ---------- Times ---------- */
  function readTime(s, twelve) {
    const m = String(s).trim().toLowerCase().replace(/\s+/g, " ").match(/^(\d{1,2})\s*[:.]?\s*(\d{2})\s*(a\.?m\.?|p\.?m\.?)?$/);
    if (!m) return null;
    let h = +m[1], mi = +m[2]; const ap = m[3] ? m[3][0] : null;
    if (mi > 59 || h > 23) return null;
    if (ap) { if (h < 1 || h > 12) return null; h = h % 12 + (ap === "p" ? 12 : 0); }
    return { min: h * 60 + mi, ap: !!ap };
  }
  const timeMin = a => { const t = readTime(a); return t && t.min; };

  /* ---------- Dates: "4 June", "4th June", "June 4", "4/6" give [4, 6] ---------- */
  const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
  function readDate(s) {
    s = String(s).trim().toLowerCase().replace(/,/g, " ").replace(/\s+/g, " ");
    let m = s.match(/^(\d{1,2})\s*\/\s*(\d{1,2})(\s*\/\s*\d{2,4})?$/);
    if (m) return +m[2] >= 1 && +m[2] <= 12 ? [+m[1], +m[2]] : null;
    m = s.match(/^(?:the )?(\d{1,2})(?:st|nd|rd|th)?(?: of)? ([a-z]+)$/) || s.match(/^([a-z]+) (?:the )?(\d{1,2})(?:st|nd|rd|th)?$/);
    if (!m) return null;
    const [day, mon] = /\d/.test(m[1]) ? [+m[1], m[2]] : [+m[2], m[1]];
    const mi = MONTHS.findIndex(x => x.startsWith(mon.slice(0, 3)) && x.startsWith(mon));
    return mi < 0 ? null : [day, mi + 1];
  }

  /* ---------- Fractions ---------- */
  function readFrac(s) {
    s = clean(s).replace(/\s+/g, " ");
    let m = s.match(/^(-)?\s*(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
    if (m) return { n: (m[1] ? -1 : 1) * (+m[2] * +m[4] + +m[3]), d: +m[4], mixed: true, num: +m[3] };
    m = s.match(/^(-)?\s*(\d+)\s*\/\s*(\d+)$/);
    if (m) return +m[3] ? { n: (m[1] ? -1 : 1) * +m[2], d: +m[3], num: +m[2] } : null;
    const v = readNum(s);
    if (v && v.dp === 0) return { n: v.v, d: 1, whole: true };
    if (v) return { dec: v.v };
    return null;
  }

  /* ---------- Formulae: evaluate an expression with numbers for the letters (allows ÷ by letters and square roots) ---------- */
  function evalF(src, vars) {
    const s = clean(src).replace(/sqrt/gi, "√").replace(/\s+/g, "");
    let i = 0;
    const peek = () => s[i];
    function expr() { let r = term(); while (peek() === "+" || peek() === "-") { const o = s[i++]; const b = term(); r = o === "+" ? r + b : r - b; } return r; }
    function term() { let r = unary(); for (;;) { const c = peek(); if (c === "*" || c === "/") { i++; const b = unary(); r = c === "*" ? r * b : r / b; } else if (c && /[\d.a-z(√]/i.test(c)) r *= unary(); else return r; } }
    function unary() { if (peek() === "-") { i++; return -unary(); } if (peek() === "+") { i++; return unary(); } return power(); }
    function power() { const b = atom(); if (peek() === "^") { i++; return Math.pow(b, unary()); } return b; }
    function atom() {
      const c = peek();
      if (c === "(") { i++; const r = expr(); if (peek() !== ")") throw 0; i++; return r; }
      if (c === "√") { i++; return Math.sqrt(atom()); }
      const m = s.slice(i).match(/^\d+(\.\d+)?|^\.\d+/);
      if (m) { i += m[0].length; return parseFloat(m[0]); }
      if (c && /[a-z]/i.test(c)) { i++; if (!(c in vars)) throw 0; return vars[c]; }
      throw 0;
    }
    const r = expr(); if (i !== s.length) throw 0; return r;
  }

  function mark(p, raw) {
    const s = String(raw == null ? "" : raw).trim();
    if (!s) return { msg: "Type your answer in the box first." };
    const k = p.kind || "num";
    if (k === "num") {
      const v = readNum(s);
      if (!v) return { msg: "Type your answer as a number, for example 4.5" };
      if (p.dp > 0 && near(v.v, p.ans) && v.dp !== p.dp) return { msg: p.dpMsg || `Nearly! Rounded to ${p.dp} decimal place${p.dp > 1 ? "s" : ""}, your answer needs exactly ${p.dp} digit${p.dp > 1 ? "s" : ""} after the decimal point, even if ${p.dp > 1 ? "some are" : "it is"} 0.` };
      // tol: accept readings from a graph within this distance of the answer.
      return { ok: p.tol ? Math.abs(v.v - p.ans) <= p.tol + 1e-9 : near(v.v, p.ans) };
    }
    if (k === "expr") {
      const a = parse(s), b = parse(p.ans);
      if (!a) return { msg: "Check your answer: use letters, numbers, + and −, for example 3x + 2" };
      if (!same(a, b)) return { ok: false };
      if (p.factor) {
        if (!/\(/.test(s)) return { msg: "Nearly! That's equal, but the question wants it factorised, with brackets." };
        if (p.full && !p.test(s)) return { msg: "Nearly! Take out the highest common factor so nothing else can come out of the bracket." };
        return { ok: true };
      }
      if (p.expand !== false && /\(/.test(s) && !/\(/.test(p.ans)) return { msg: "Nearly! Multiply out the brackets to finish." };
      if (p.simplify !== false && topTerms(s) > topTerms(p.ans)) return { msg: "Nearly! Collect the like terms to simplify fully." };
      if (p.test && !p.test(s)) return { msg: "Nearly! Simplify your answer fully." };
      return { ok: true };
    }
    if (k === "time" && p.clock) {
      const t = readTime(s);
      if (!t) return { msg: "Type the time like 3:25" };
      return { ok: t.min % 720 === timeMin(p.ans) % 720 };
    }
    if (k === "date") {
      const d = readDate(s);
      if (!d) return { msg: "Type the date like 14 March" };
      return { ok: d[0] === p.ans[0] && d[1] === p.ans[1] };
    }
    if (k === "time") {
      const twelve = /[ap]m/i.test(p.ans), t = readTime(s);
      if (!t) return { msg: twelve ? "Type the time like 2:35 pm" : "Type the time like 14:35" };
      if (twelve && !t.ap) return { msg: "Nearly! Write am or pm after the time." };
      if (!twelve && t.ap) return { msg: "This one needs the 24 hour clock, like 14:35 (no am or pm)." };
      if (!twelve && !/^\d{2}\s*[:.]?\s*\d{2}$/.test(s.replace(/\s/g, "")) ) { if (t.min === timeMin(p.ans)) return { msg: "Nearly! 24 hour times use 4 digits, like 09:05" }; }
      return { ok: t.min === timeMin(p.ans) };
    }
    if (k === "frac") {
      const f = readFrac(s), [n, d] = p.ans;
      if (!f) return { msg: "Type a fraction like 3/4, or a mixed number like 1 2/3" };
      if (f.dec != null) return near(f.dec, n / d) && p.dec ? { ok: true } : near(f.dec, n / d) ? { msg: "Nearly! Write it as a fraction, like 3/4" } : { ok: false };
      if (!near(f.n / f.d, n / d)) return { ok: false };
      if (p.mixed && !f.mixed && !f.whole && Math.abs(f.n) > f.d) return { msg: "Nearly! Write it as a mixed number, like 1 2/3" };
      if (p.improper && f.mixed) return { msg: "Nearly! Write it as an improper fraction, like 5/3" };
      if (p.simplest !== false && !f.whole && gcd(f.mixed ? f.num : f.n, f.d) > 1) return { msg: "Nearly! Simplify your fraction fully." };
      return { ok: true };
    }
    if (k === "pair") {
      const m = clean(s).replace(/\s/g, "").match(/^\(?(-?[\d.]+),(-?[\d.]+)\)?$/);
      if (!m) return { msg: "Type the coordinates like (3, −2)" };
      return { ok: near(+m[1], p.ans[0]) && near(+m[2], p.ans[1]) };
    }
    if (k === "ratio") {
      const parts = clean(s).replace(/\s/g, "").split(":");
      if (parts.length !== p.ans.length || parts.some(x => !/^-?\d+(\.\d+)?$/.test(x))) return { msg: `Type the ratio like ${p.ans.map((_, i) => i + 2).join(":")}` };
      const v = parts.map(Number), r = v[0] / p.ans[0];
      if (!(r > 0) || !p.ans.every((a, i) => near(v[i], a * r))) return { ok: false };
      if (p.simplest !== false && !near(r, 1)) return { msg: "Nearly! Simplify the ratio fully." };
      return { ok: true };
    }
    if (k === "primes") {
      // Product of primes, e.g. 2 × 2 × 3, 2^2 × 3 or 2²×3. ans = list of primes.
      const t = clean(s).replace(/\s/g, "").replace(/[x]/gi, "*").replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, m => "^" + [...m].map(c => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join(""));
      if (!/^\d+(\^\d+)?(\*\d+(\^\d+)?)*$/.test(t)) return { msg: "Write it as a product, like 2 × 3 × 5" };
      const got = [], isP = n => n > 1 && [...Array(Math.floor(Math.sqrt(n)) + 1).keys()].slice(2).every(d => n % d);
      t.split("*").forEach(f => { const [b, e] = f.split("^").map(Number); for (let i = 0; i < (e ?? 1); i++) got.push(b); });
      const want = [].concat(p.ans).slice().sort((a, b) => a - b), mine = got.slice().sort((a, b) => a - b);
      if (mine.reduce((a, b) => a * b, 1) !== want.reduce((a, b) => a * b, 1)) return { ok: false };
      if (!mine.every(isP)) return { msg: "Nearly! Every number in the product must be prime. Keep splitting." };
      if (p.index && /(^|\*)(\d+)\*\2(\*|$)/.test(t.split("*").sort().join("*")) ) return { msg: "Nearly! Write repeated factors in index form, like 2³" };
      return { ok: true };
    }
    if (k === "pow") {
      // A power in index form, e.g. 5^7, 5⁷, 3^-2. ans = [base, exponent].
      const [b, e] = p.ans, t = clean(s).replace(/\s/g, "").toLowerCase();
      let m = t.match(/^\(?(-?[\d.]+|[a-z])\)?\^\(?(-?\d+)\)?$/);
      if (!m && e === 1 && t === String(b).toLowerCase()) return { ok: true };
      if (!m) { const v = readNum(s); if (v && typeof b === "number" && near(v.v, Math.pow(b, e))) return { msg: `Nearly! That's the value. Leave your answer in index form, like ${b}${[...String(e)].map(c => c === "-" ? "⁻" : SUP[c]).join("")}` }; return { msg: "Write your answer as a power, like 5^7" }; }
      return { ok: String(b).toLowerCase() === m[1] && +m[2] === e };
    }
    if (k === "stdf") {
      // Standard form a × 10^n. ans = [a, n]. Accepts ×, x, *, 10^n, 10⁶, 10^(-3).
      const [a, n] = p.ans, t = clean(s).replace(/\s/g, "").toLowerCase();
      const m = t.match(/^(-?\d*\.?\d+)(?:\*|x)10\^\(?(-?\d+)\)?$/);
      if (!m) { const v = readNum(s); if (v && near(v.v, a * 10 ** n)) return { msg: "Nearly! That's the right number. Now write it in standard form, like 4.5 × 10^6" }; return v ? { ok: false } : { msg: "Write it like 4.5 × 10^6 (you can type x for ×)" }; }
      const A = +m[1], N = +m[2];
      if (!near(A * 10 ** N, a * 10 ** n)) return { ok: false };
      if (!(Math.abs(A) >= 1 && Math.abs(A) < 10)) return { msg: "Nearly! That's equal, but in standard form the first number must be at least 1 and less than 10." };
      return { ok: true };
    }
    if (k === "eqn") {
      // An equation of a line, e.g. y = 2x + 1, x = −3. Marked by algebra on each side. alt: other accepted words (e.g. "x-axis").
      if ((p.alt || []).some(a => a.toLowerCase().replace(/[\s-]/g, "") === s.toLowerCase().replace(/[\s-]/g, ""))) return { ok: true };
      const a = clean(s).split("="), b = clean(p.ans).split("=");
      if (a.length !== 2) return { msg: `Write an equation with an = sign, like ${p.ans.includes("x") && p.ans.startsWith("y") ? "y = 2x + 1" : "x = 3"}` };
      const A = a.map(parse), B = b.map(parse);
      if (!A[0] || !A[1]) return { msg: "Check your equation: use x, y, numbers, + and −, like y = 2x + 1" };
      return { ok: (same(A[0], B[0]) && same(A[1], B[1])) || (same(A[0], B[1]) && same(A[1], B[0])) };
    }
    if (k === "ineq") {
      // An inequality, e.g. x > 3, x ≤ −2, −1 < x ≤ 4. Typed >= and <= are fine; 3 < x is the same as x > 3.
      const norm = q => clean(q).replace(/\s/g, "").toLowerCase().replace(/≥|=>/g, ">=").replace(/≤|=</g, "<=");
      const flip = q => { const m = q.match(/^(-?[\d.]+)(<=|>=|<|>)([a-z])$/); return m ? m[3] + { "<": ">", ">": "<", "<=": ">=", ">=": "<=" }[m[2]] + m[1] : q; };
      const t = flip(norm(s)), want = norm(p.ans);
      if (!/[<>]/.test(t)) return { msg: "Use an inequality sign, like x > 3 or x ≤ 5 (you can type >= or <=)" };
      const num = q => q.replace(/(-?\d+\.?\d*)/g, m => String(+m));
      return { ok: num(t) === num(want) };
    }
    if (k === "afrac") {
      // An algebraic fraction. ans = [numerator, denominator] as expressions. Equal and fully simplified to get it right.
      const t = clean(s).replace(/\s/g, ""); let d = 0, cut = -1, n = 0;
      for (let i = 0; i < t.length; i++) { const c = t[i]; if (c === "(") d++; else if (c === ")") d--; else if (c === "/" && d === 0) { cut = i; n++; } }
      if (n > 1) return { msg: "Write it as one fraction, like (x + 2)/3" };
      const strip = q => /^\(.*\)$/.test(q) && (() => { let e = 0; for (let i = 0; i < q.length - 1; i++) { if (q[i] === "(") e++; else if (q[i] === ")") e--; if (e === 0) return false; } return true; })() ? q.slice(1, -1) : q;
      const N = parse(cut < 0 ? t : strip(t.slice(0, cut))), Dd = parse(cut < 0 ? "1" : strip(t.slice(cut + 1)));
      const AN = parse(p.ans[0]), AD = parse(p.ans[1]);
      if (!N || !Dd) return { msg: "Write it as a fraction, like (x + 2)/3 or 2/(x + 1)" };
      if (!same(mul(N, AD), mul(AN, Dd))) return { ok: false };
      const kk = Object.keys(AD).find(q => AD[q]); const r = (Dd[kk] || 0) / AD[kk];
      if (!r || !same(Dd, mul(AD, P(r)))) return { msg: "Nearly! That's equal, but it can be simplified more." };
      if (Math.abs(r) !== 1) return { msg: "Nearly! That's equal, but it can be simplified more." };
      return { ok: true };
    }
    if (k === "formula") {
      // A rearranged formula. ans = the expression for the subject p.v, e.g. "(c - b)/a". Checked by trying numbers for the letters.
      let t = clean(s).replace(/\s/g, "").replace(/sqrt/gi, "√");
      const m = t.match(/^([a-z])=(.+)$/i) || t.match(/^(.+)=([a-z])$/i);
      if (m) { const [L, R] = /^[a-z]$/i.test(m[1]) && m[1] === p.v ? [m[1], m[2]] : [m[2], m[1]]; if (L !== p.v) return { msg: `Start your answer with ${p.v} =` }; t = R; }
      if (t.includes(p.v)) return { msg: `Nearly! ${p.v} should only appear on one side, on its own.` };
      const letters = [...new Set((clean(p.ans).replace(/sqrt/gi, "") + t.replace(/sqrt/gi, "")).match(/[a-z]/gi) || [])];
      let tried = 0;
      for (let n = 0; n < 40 && tried < 6; n++) {
        const vars = {}; letters.forEach(L => vars[L] = 1.5 + Math.random() * (6 + n));
        let A, B; try { A = evalF(p.ans, vars); } catch (e) { return { ok: false }; }
        if (!isFinite(A)) continue;
        try { B = evalF(t, vars); } catch (e) { return { msg: "Check your answer: use letters, numbers, + − × ÷ and brackets, like (c − b)/a" }; }
        if (!(Math.abs(A - B) < 1e-6 * Math.max(1, Math.abs(A)))) return { ok: false };
        tried++;
      }
      return { ok: tried > 0 };
    }
    if (k === "roots") {
      // Solutions of an equation, e.g. "x = 3 or x = −5", "3, -5", "x=3 x=-5". ans = list of numbers (any order).
      const t = clean(s).toLowerCase().replace(/\b(or|and)\b/g, ",").replace(/[a-z]\s*=/g, ",").replace(/\s+/g, ",");
      const got = t.split(",").filter(Boolean).map(x => readNum(x));
      if (!got.length || got.some(v => !v)) return { msg: `Write the solutions like x = 3 or x = −5` };
      const want = [...new Set([].concat(p.ans))].sort((a, b) => a - b), mine = [...new Set(got.map(v => +v.v.toFixed(6)))].sort((a, b) => a - b);
      if (mine.length < want.length && mine.every(v => want.some(w => near(v, w)))) return { msg: `Nearly! There ${want.length === 2 ? "are two solutions" : "is more than one solution"}. Find the other one too.` };
      const close = (a, b) => p.tol ? Math.abs(a - b) <= p.tol + 1e-9 : near(a, b);
      return { ok: mine.length === want.length && mine.every((v, i) => close(v, want[i])) };
    }
    if (k === "pi") {
      // An answer in terms of π, e.g. 12π, 12pi, 6.25π. ans = the number in front of π.
      const t = clean(s).replace(/\s/g, "").toLowerCase().replace(/pi$/, "π").replace(/^π$/, "1π").replace(/\*π$/, "π");
      const m = t.match(/^(-?\d*\.?\d+)π$/);
      if (!m) { const v = readNum(s); if (v && Math.abs(v.v - p.ans * Math.PI) < 0.06 * Math.max(1, Math.abs(p.ans))) return { msg: "Nearly! Leave your answer in terms of π, like 12π" }; return v ? { ok: false } : { msg: "Write your answer in terms of π, like 12π" }; }
      return { ok: near(+m[1], p.ans) };
    }
    if (k === "word") {
      const ok = [].concat(p.ans).some(a => a.toLowerCase().replace(/\s+/g, " ") === s.toLowerCase().replace(/\s+/g, " "));
      return { ok };
    }
    return { ok: false };
  }

  // The answer as students should see it.
  function show(p) {
    const k = p.kind || "num";
    if (p.show) return p.show;
    if (k === "num") return window.PR.show(p.ans, p.dp > 0 ? p.dp : undefined);
    if (k === "frac") { const [n, d] = p.ans; return d === 1 ? String(n) : p.mixed && Math.abs(n) > d ? window.PR.fr(n, d, true) : `{${n}/${d}}`; }
    if (k === "pair") return `(${p.ans.map(v => window.PR.show(v)).join(", ")})`;
    if (k === "ratio") return p.ans.join(" : ");
    if (k === "stdf") return `${window.PR.show(p.ans[0])} × 10${[...String(p.ans[1])].map(c => c === "-" ? "⁻" : SUP[c]).join("")}`;
    if (k === "formula") return p.show || `${p.v} = ${p.ans}`;
    if (k === "roots") return [...new Set([].concat(p.ans))].map(v => `${p.v || "x"} = ${window.PR.show(v)}`).join(" or ");
    if (k === "afrac") return p.show || `(${p.ans[0]})/(${p.ans[1]})`;
    if (k === "pi") return (p.ans === 1 ? "" : window.PR.show(p.ans)) + "π";
    if (k === "pow") return p.ans[1] === 1 ? String(p.ans[0]) : `${p.ans[0]}${[...String(p.ans[1])].map(c => c === "-" ? "⁻" : SUP[c]).join("")}`;
    if (k === "primes") { const c = {}; p.ans.forEach(v => c[v] = (c[v] || 0) + 1); return Object.keys(c).sort((a, b) => a - b).map(b => p.index && c[b] > 1 ? b + [...String(c[b])].map(d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join("") : Array(c[b]).fill(b).join(" × ")).join(" × "); }
    if (k === "date") return `${p.ans[0]} ${MONTHS[p.ans[1] - 1][0].toUpperCase() + MONTHS[p.ans[1] - 1].slice(1)}`;
    return String([].concat(p.ans)[0]);
  }
  const keyboard = p => (p.kind || "num") === "num" && !p.neg ? "decimal" : "text";

  return { readNum, parse, same, mark, show, keyboard, gcd, evalF };
})();
