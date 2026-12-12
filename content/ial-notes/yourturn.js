// "Your turn" questions in the IAL notes: one after each worked example, typed in and marked straight away.
// Same flow as the KS3 practice: wrong once → try again; wrong twice → Reveal a hint; then Reveal answer (with working).
// A question T = { q, hint, w: [working lines], show (answer as shown), keys, parts: [part] } or a single part's fields on T itself.
// A part = { label, kind, ans, ... }. Kinds:
//   num    ans = number. tol = allowed distance (for rounded answers). Expressions like 16/3 are fine too.
//   exact  ans = exact value as text, e.g. "6√2", "1/9", "12π − 9√3". A decimal that is close gets "give the exact answer".
//   fx     ans = expression in v (default x), e.g. "4x^(-1/2) - 3x^(1/2)". Checked by trying values of x. c: true wants + c.
//   sols   ans = list of values (text or numbers), e.g. ["3 + √7", "3 − √7"]. Typed like x = 2 or x = −3, or 3 ± √7. tol allowed.
//   pts    ans = list of [x, y] points. Typed like (2, 3), (−1, 0).
//   ineq   ans = text like "x < −2 or x > 3", "−4 < k < 4". Any order, either way round.
//   eqn    ans = an equation, e.g. "y = 9x − 15". Any rearrangement is right. form: "abc" wants ax + by + c = 0 with integers.
//   pick   opts = choices, ans = index of the right one.
//   word   ans = a word or list of words that are all right, e.g. ["right", "to the right"]. Case and spaces don't matter.
// Fill in the gaps (KS3 notes): T = { gaps: ["Adding a positive: move [?right].", ...], bank: ["left", "right"], hint }.
//   Each [?answer|other answer] becomes a box in the sentence. A number in a gap is marked as a number.
// test(s) may return a "Nearly! ..." message when the value is right but the form is not.
window.YT = (() => {
  const S = {};
  let seq = 0;
  const fmt = s => window.fmtMaths(s);
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

  /* ---------- Reading what students type ---------- */
  const SUPC = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-", "⁺": "+", "ⁿ": "n", "ᐟ": "/", "ˣ": "x" };
  function norm(s) {
    return String(s).replace(/[−–—]/g, "-").replace(/(\d+)\s+(\d+)\s*\/\s*(\d+)/g, "($1+$2/$3)").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/½/g, "(1/2)").replace(/¼/g, "(1/4)").replace(/¾/g, "(3/4)")
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᐟˣ]+/g, m => "^(" + [...m].map(c => SUPC[c]).join("") + ")")
      .replace(/sqrt/gi, "√").replace(/pi/gi, "π").replace(/\s+/g, "");
  }
  // Evaluate an expression with numbers, letters (from vars), π, √, ^, brackets and implied multiplication.
  function ev(src, vars = {}) {
    const s = norm(src);
    let i = 0;
    const pk = () => s[i];
    const startsAtom = c => c && /[\d.a-zπ√(θ]/i.test(c);
    function expr() { let r = term(); while (pk() === "+" || pk() === "-") { const o = s[i++]; const b = term(); r = o === "+" ? r + b : r - b; } return r; }
    function term() {
      let r = unary();
      for (;;) {
        const c = pk();
        if (c === "*" || c === "/") { i++; const b = unary(); r = c === "*" ? r * b : r / b; }
        else if (startsAtom(c)) r *= power();
        else return r;
      }
    }
    function unary() { if (pk() === "-") { i++; return -unary(); } if (pk() === "+") { i++; return unary(); } return power(); }
    function power() { const b = atom(); if (pk() === "^") { i++; return Math.pow(b, unary()); } return b; }
    function atom() {
      const c = pk();
      if (c === "(") { i++; const r = expr(); if (pk() !== ")") throw 0; i++; return r; }
      if (c === "√") { i++; return Math.sqrt(power()); }
      if (c === "π") { i++; return Math.PI; }
      const m = s.slice(i).match(/^\d+(\.\d+)?|^\.\d+/);
      if (m) { i += m[0].length; return parseFloat(m[0]); }
      if (c && /[a-zθ]/i.test(c)) { i++; if (!(c in vars)) throw 0; return vars[c]; }
      throw 0;
    }
    const r = expr(); if (i !== s.length) throw 0; return r;
  }
  const tryEv = (s, v) => { try { const r = ev(s, v); return isFinite(r) ? r : null; } catch (e) { return null; } };
  const near = (a, b, tol) => tol ? Math.abs(a - b) <= tol + 1e-9 : Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(b));
  const hasDec = s => /\d\.\d/.test(s);
  // Split a list of answers on "or", "and", commas and semicolons; drop "x =".
  const items = (s, v) => String(s).replace(/°/g, "").replace(/\b(or|and)\b/gi, ",").replace(/;/g, ",").split(",").map(t => t.replace(new RegExp("^\\s*" + (v || "[a-zθ]") + "\\s*=", "i"), "").trim()).filter(Boolean);
  const pm = t => /±|\+-|\+\/-/.test(t) ? [t.replace(/±|\+\/-|\+-/, "+"), t.replace(/±|\+\/-|\+-/, "-")] : [t];

  /* ---------- Marking one part ---------- */
  // x^1/2 and x^-1/2 typed without brackets: also try reading the fraction as the power; 1/2x as 1/(2x).
  const alt = s => norm(s).replace(/\^(-?\d+)\/(\d+)/g, "^($1/$2)").replace(/(^|[^\d.^])(\d+)\/(\d+)([a-z])/g, "$1$2/($3$4)").replace(/\/(\d+[a-z]+|[a-z]{2,})/g, "/($1)");
  function mark(P, raw) {
    const r = mark1(P, raw);
    if (r.ok || r.msg && !/^Check|^Type a|^Type your/.test(r.msg)) return r;
    const a = alt(raw || "");
    if (a !== norm(raw || "") && ["fx", "exact", "sols", "eqn"].includes(P.kind)) { const r2 = mark1(P, a); if (r2.ok || r2.msg) return r2; }
    return r;
  }
  function mark1(P, raw) {
    const s = String(raw == null ? "" : raw).trim();
    const k = P.kind || "num";
    if (!s) return { msg: k === "pick" ? "Tap your answer first." : "Type your answer in the box first." };
    const form = () => P.test ? P.test(norm(s), s) : null;
    if (k === "pick") return s === String(P.ans) ? { ok: true } : { ok: false };
    if (k === "word") {
      const w = x => String(x).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => "^" + [...m].map(c => SUPC[c]).join("")).replace(/\^\((-?\d+)\)/g, "^$1").toLowerCase().replace(/[−–—]/g, "-").replace(/[×x*]/g, "×").replace(/[.!]$/, "").replace(/\s*([,:<>=+×÷/()-])\s*/g, "$1").replace(/\s+/g, " ").trim();
      const A = [].concat(P.ans);
      if (P.prod) { const L = x => String(x).replace(/\^2/g, "²").replace(/\^3/g, "³").split(/[×x*]/).map(t => t.trim()).filter(Boolean).sort().join("×"); return { ok: A.some(a => L(a) === L(s)) }; }
      if (P.set) { const L = x => String(x).split(/,|\band\b|&/).map(w).filter(Boolean).sort().join("|"); return { ok: A.some(a => L(a) === L(s)) }; }
      if (A.some(a => w(a) === w(s))) return { ok: true };
      const dg = x => String(x).replace(/\s*°\s*$/, ""), v = tryEv(dg(s));
      if (P.strict) return v != null && A.some(a => { const b = tryEv(dg(a)); return b != null && near(v, b); }) ? { msg: P.strict } : { ok: false };
      return { ok: v != null && A.some(a => { const b = tryEv(String(a)); return b != null && near(v, b); }) };
    }
    if (k === "num" || k === "exact") {
      const t = s.replace(/^[a-zθ]\s*=\s*/i, "").replace(/^[£$€]/, "").replace(/(square units?|mm³|m³|km²|cm²|cm³|mm²|mm|cm|m²|km|kg|g|ml|m|°C|°|rad(ians)?|units?|p|%)$/i, "").trim().replace(/(\d),(?=\d{3}(\D|$))/g, "$1");
      const v = tryEv(t);
      if (v == null) return { msg: k === "exact" ? "Type a number, like 3√2 or 5/4 (use the √ button for a square root)." : "Type your answer as a number, like 4.5" };
      const a = typeof P.ans === "number" ? P.ans : ev(P.ans);
      if (!near(v, a, k === "num" ? P.tol : 0)) {
        if (k === "exact" && hasDec(t) && Math.abs(v - a) < 0.01 * Math.max(1, Math.abs(a))) return { msg: "Nearly! Give the exact answer, not a decimal: keep the √ or π, or use a fraction." };
        if (k === "num" && P.tol && Math.abs(v - a) < 20 * P.tol) return { msg: P.near || "Close! Check your rounding and don't round until the end." };
        return { ok: false };
      }
      const f = form(); return f ? { msg: f } : { ok: true };
    }
    if (k === "fx") {
      const vs = (P.v || "x").split(""), v = vs[0];
      let t = s.replace(new RegExp("^\\s*(y|f\\(" + v + "\\)|f'\\(" + v + "\\)|f′\\(" + v + "\\)|f″\\(" + v + "\\)|d²?y/d" + v + "²?|[a-z])\\s*=", "i"), "");
      let hasC = false;
      t = t.replace(/([+-])\s*c\s*$/i, () => { hasC = true; return ""; });
      if (!P.c && hasC) return { msg: "Nearly! Work out the value of c and put the number in your answer." };
      const xs = [0.7, 1.3, 2.1, 3.7, 5.2];
      for (let n = 0; n < xs.length; n++) {
        const vars = {}; vs.forEach((L, j) => { vars[L] = xs[(n + 2 * j) % xs.length] + 0.37 * j; });
        const want = ev(P.ans, vars), got = tryEv(t, vars);
        if (got == null) return { msg: `Check your answer: use ${vs.join(", ")}, numbers, + − and brackets. For a power type ^, like ${v}^2 or ${v}^(1/2).` };
        if (!near(got, want)) return { ok: false };
      }
      if (P.c && !hasC) return { msg: "Nearly! Don't forget the constant of integration, + c" };
      const f = form(); return f ? { msg: f } : { ok: true };
    }
    if (k === "sols") {
      const got = items(s, P.v).flatMap(pm).map(t => tryEv(t));
      if (!got.length || got.some(g => g == null)) return { msg: `Write the answers like ${P.v || "x"} = 2 or ${P.v || "x"} = −3` };
      const want = P.ans.map(a => typeof a === "number" ? a : ev(a));
      const uniq = a => a.filter((x, i) => a.findIndex(y => near(x, y, P.tol)) === i);
      const G = uniq(got), W = uniq(want);
      const allIn = G.every(g => W.some(w => near(g, w, P.tol)));
      if (allIn && G.length < W.length) return { msg: `Nearly! There ${W.length === 2 ? "are two answers" : "are " + W.length + " answers"}. Find ${W.length - G.length === 1 ? "the other one" : "the others"} too.` };
      if (!allIn || G.length !== W.length) return { ok: false };
      if (P.exact && hasDec(s)) return { msg: "Nearly! Give exact answers, not decimals." };
      const f = form(); return f ? { msg: f } : { ok: true };
    }
    if (k === "pts") {
      let pts = [...s.matchAll(/\(([^()]*(?:\([^()]*\)[^()]*)*),([^()]*(?:\([^()]*\)[^()]*)*)\)/g)].map(m => [tryEv(m[1]), tryEv(m[2])]);
      if (!pts.length) { const xs = [...s.matchAll(/x\s*=\s*([^,;]+?)(?=\s*(,|;|and|y|$))/gi)], ys = [...s.matchAll(/y\s*=\s*([^,;]+?)(?=\s*(,|;|and|or|x|$))/gi)]; if (xs.length && xs.length === ys.length) pts = xs.map((m, i) => [tryEv(m[1]), tryEv(ys[i][1])]); }
      if (!pts.length || pts.some(p => p[0] == null || p[1] == null)) return { msg: "Type the coordinates like (2, 3). Put a comma between points: (2, 3), (−1, 0)" };
      const W = P.ans.map(p => p.map(a => typeof a === "number" ? a : ev(a)));
      const has = (L, p) => L.some(q => near(q[0], p[0], P.tol) && near(q[1], p[1], P.tol));
      if (pts.every(p => has(W, p)) && pts.length < W.length) return { msg: "Nearly! There is more than one point. Find the other one too." };
      return { ok: pts.length === W.length && W.every(p => has(pts, p)) };
    }
    if (k === "ineq") {
      const A = intervals(s), B = intervals(P.ans);
      if (!A) return { msg: "Use inequality signs, like x < −2 or x > 3, or −1 ≤ x ≤ 4 (you can type <= and >=)." };
      const key = L => L.map(I => [I.lo ?? -1e99, I.loS, I.hi ?? 1e99, I.hiS]).sort((a, b) => a[0] - b[0]);
      const a = key(A), b = key(B);
      return { ok: a.length === b.length && a.every((I, j) => near(I[0], b[j][0]) && near(I[2], b[j][2]) && I[1] === b[j][1] && I[3] === b[j][3]) };
    }
    if (k === "eqn") {
      const side = t => norm(t).split("=");
      const A = side(s), B = side(P.ans);
      if (A.length !== 2 || !A[0] || !A[1]) return { msg: "Write an equation with an = sign, like y = 2x + 1" };
      const F = (Q, x, y) => { const L = tryEv(Q[0], { x, y }), R = tryEv(Q[1], { x, y }); return L == null || R == null ? null : L - R; };
      const pts = [[0.3, 1.7], [2.2, -0.9], [-1.4, 3.1], [4.1, 2.6]];
      let ratio = null;
      for (const [x, y] of pts) {
        const fa = F(A, x, y), fb = F(B, x, y);
        if (fa == null) return { msg: "Check your equation: use x, y, numbers, + and −, like y = 2x + 1" };
        if (Math.abs(fb) < 1e-9) { if (Math.abs(fa) > 1e-7) return { ok: false }; continue; }
        const r = fa / fb; if (ratio == null) ratio = r; else if (!near(r, ratio)) return { ok: false };
      }
      if (!ratio) return { ok: false };
      if (P.form === "abc") {
        const t = norm(s);
        if (!/=0$/.test(t) || /\d\.\d|\//.test(t)) return { msg: "Nearly! Write it in the form ax + by + c = 0, where a, b and c are integers." };
      }
      if (P.form === "ymx" && !/^y=/.test(norm(s))) return { msg: "Nearly! Write it in the form y = mx + c" };
      const f = form(); return f ? { msg: f } : { ok: true };
    }
    return { ok: false };
  }
  // "x < −2 or x > 3", "−4 < k < 4", "3 ≥ x" → [{ lo, loS, hi, hiS }]. Strict = true.
  function intervals(src) {
    const t = String(src).replace(/≤|=</g, "<=").replace(/≥|=>/g, ">=");
    const parts = t.split(/\bor\b|,|∪/i).map(x => x.trim()).filter(Boolean);
    if (!parts.length) return null;
    const out = [];
    for (const p of parts) {
      const bits = p.split(/(<=|>=|<|>)/).map(x => x.trim());
      if (bits.length !== 3 && bits.length !== 5) return null;
      const I = {};
      const isVar = x => /^([a-zθ]|[a-z]\([a-z]\))$/i.test(x);
      const vi = bits.findIndex(isVar);
      if (vi < 0) return null;
      // Read each "a op b" pair around the variable.
      for (let j = 1; j < bits.length; j += 2) {
        const L = bits[j - 1], op = bits[j], R = bits[j + 1];
        let num, rel;
        if (isVar(L)) { num = tryEv(R); rel = op; } else if (isVar(R)) { num = tryEv(L); rel = { "<": ">", ">": "<", "<=": ">=", ">=": "<=" }[op]; } else return null;
        if (num == null) return null;
        if (rel[0] === ">") { I.lo = num; I.loS = rel === ">"; } else { I.hi = num; I.hiS = rel === "<"; }
      }
      out.push(I);
    }
    return out;
  }

  // The model answer written out nicely: x^(1/2) → x^{1/2}, 1/3 → a stacked fraction, - → −, <= → ≤.
  const SUPS = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  function pretty(a) {
    const pw = [];
    let t = String(a).replace(/<=/g, "≤").replace(/>=/g, "≥").replace(/\*/g, "")
      // whole-number powers become superscripts; fractional powers are kept aside as ^{…}
      .replace(/\^\((-?\d+\/\d+)\)/g, (m, e) => { pw.push(e.replace("-", "−")); return "\u0003" + (pw.length - 1) + "\u0004"; })
      .replace(/\^\(?(-?\d+)\)?/g, (m, e) => [...e].map(c => SUPS[c]).join(""));
    t = t.replace(/\((\d+)\/(\d+)\)/g, "{$1/$2}")                       // (8/3) → 8/3 stacked
      .replace(/(\d+)\/\(([^()]+)\)/g, "{$1/$2}")                         // 1/(2x)
      .replace(/(^|[^{\d\/])(\d*[a-z][⁰¹²³⁴⁵⁶⁷⁸⁹⁻]*|\d+)\/(\d+|[a-z][⁰¹²³⁴⁵⁶⁷⁸⁹⁻]*)(?![\d}])/g, "$1{$2/$3}")   // x³/3, 1/3, 12/x
      .replace(/-/g, "−");
    return t.replace(/\u0003(\d+)\u0004/g, (m, k) => "^{" + pw[+k] + "}");
  }
  const num = v => typeof v === "number" ? String(+v.toFixed(4)).replace("-", "−") : pretty(v);
  function display(P) {
    if (P.show) return P.show;
    const k = P.kind || "num", v = (P.v || "x")[0];
    if (k === "pick") return P.opts[P.ans];
    if (k === "sols") return P.ans.map(a => `${v} = ${num(a)}`).join(" or ");
    if (k === "pts") return P.ans.map(p => `(${num(p[0])}, ${num(p[1])})`).join(" and ");
    if (k === "fx") return pretty(P.ans) + (P.c ? " + c" : "");
    if (k === "num") return (P.pre || "") + num(P.ans) + (P.unit ? (P.unit === "°" ? "°" : " " + P.unit) : "");
    return pretty(P.ans);
  }

  /* ---------- Drawing a Your turn box ---------- */
  // Gaps: split each sentence into text and answer boxes once.
  const gapParts = T => T._gp || (T._gp = T.gaps.flatMap(L => [...String(L).matchAll(/\[\?([^\]]+)\]/g)].map(m => ({ kind: "word", ans: m[1].split("|"), gap: true }))));
  const partsOf = T => T.gaps ? gapParts(T) : T.parts || [T];
  const KEYS = { "²": "²", "√": "√", "π": "π", "±": "±", "≤": "≤", "≥": "≥", "x =": "x = ", "or": " or ", "+ c": " + c", "θ": "θ", "dot": "\u0307" };
  function keysFor(T, P) {
    if (P.kind === "pick") return [];
    let ks = P.keys || T.keys;
    if (!ks) {
      ks = ["²", "pow", "√"];
      if (P.kind === "num" || P.kind === "word") ks = [];
      if (P.kind === "ineq") ks = ["≤", "≥", "or"];
      if (P.kind === "sols") ks = ["√", "±", "or"];
      if (P.kind === "pts") ks = ["√"];
      if (P.kind === "eqn") ks = ["²", "√"];
      if (P.kind === "fx" && P.c) ks = ["²", "pow", "√", "+ c"];
    }
    return ks;
  }
  function gapsInner(id) {
    const X = S[id], T = X.T, done = X.state !== "ask", Ps = partsOf(T);
    let j = 0;
    const line = L => String(L).split(/(\[\?[^\]]+\])/).map(bit => {
      if (!/^\[\?/.test(bit)) return fmt(bit);
      const k = j++, P = Ps[k], res = X.res[k], ok = res && res.ok;
      if (X.state === "wrong" && !ok) return `<b class="gap-ans">${fmt(P.ans[0])}</b>`;
      const cls = ok ? " ok" : res && res.ok === false ? " bad" : "";
      const w = Math.max(3, ...P.ans.map(a => [...String(a)].length)) + 3;
      return `<input class="prac-in yt-in gap-in${cls}" style="width:${w}ch" data-yt="${id}" data-k="${k}" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap ${k + 1}" value="${esc(X.typed[k] || "")}"${done || ok ? " disabled" : ""}>`;
    }).join("");
    const nBad = X.res.filter(r => r && r.ok === false).length;
    let fb = "";
    if (X.state === "right") fb = `<div class="fb good"><b>Correct!</b> ${X.tries > 1 ? "You got there." : "Every gap is right."}</div>`;
    else if (X.state === "wrong") fb = `<div class="fb bad">The answers are filled in for you in <b>bold</b>.</div>`;
    else if (X.msg) fb = `<div class="fb note">${fmt(X.msg)}</div>`;
    else if (X.tries) fb = `<div class="fb bad"><b>Not quite.</b> ${nBad === 1 ? "One gap is" : nBad + " gaps are"} wrong. ${X.tries === 1 ? "Have another go." : X.hint ? "Try again, or reveal the answers." : "Try again, or reveal a hint."}</div>`;
    if (X.state === "ask" && X.hint) fb += `<div class="fb hint"><b>Hint</b> ${fmt(T.hint || "Read the notes above again: every answer is in them.")}</div>`;
    return `
      <span class="lbl">${fmt(T.title || "Fill in the gaps")}</span>
      ${T.q ? `<p class="exq">${fmt(T.q)}</p>` : ""}
      ${T.bank ? `<p class="gap-bank"><span>Word bank:</span> ${T.bank.map(w => `<span class="w">${fmt(w)}</span>`).join(" ")}</p>` : ""}
      <ol class="gap-lines${T.gaps.length === 1 ? " one" : ""}">${T.gaps.map(L => `<li>${line(L)}</li>`).join("")}</ol>
      <div class="prac-fb" aria-live="polite">${fb}</div>
      <div class="prac-btns">${done ? `<button type="button" class="btn yt-again" data-yt="${id}">Try it again</button>` : `<button type="button" class="btn main yt-check" data-yt="${id}">Check</button>${X.tries >= 2 && !X.hint ? `<button type="button" class="btn yt-hint" data-yt="${id}">Reveal a hint</button>` : ""}${X.hint ? `<button type="button" class="btn yt-reveal" data-yt="${id}">Reveal answers</button>` : ""}`}</div>`;
  }
  function inner(id) {
    if (S[id].T.gaps) return gapsInner(id);
    const X = S[id], T = X.T, done = X.state !== "ask", Ps = partsOf(T);
    const field = (P, j) => {
      const res = X.res[j];
      const cls = done ? (X.state === "right" || (res && res.ok) ? " ok" : " bad") : res && res.ok === false ? " bad" : "";
      if (P.kind === "pick") return `<div class="yt-field"><span class="yt-lbl">${fmt(P.label || "Choose one")}</span><div class="prac-opts">${P.opts.map((o, i) => `<button type="button" class="opt yt-opt" data-yt="${id}" data-k="${j}" data-i="${i}" aria-pressed="${X.typed[j] === String(i)}"${done ? " disabled" : ""}>${fmt(o)}</button>`).join("")}</div></div>`;
      const ks = keysFor(T, P), on = X.pow[j];
      const keys = done || !ks.length ? "" : `<div class="igx-keys yt-keys">${ks.map(t => t === "pow"
        ? `<button type="button" class="igx-key yt-pow" data-yt="${id}" data-k="${j}" aria-pressed="${!!on}" title="Type a power">${on ? "&darr; back down" : "&#9633;<sup>n</sup>"}</button>`
        : `<button type="button" class="igx-key yt-key" data-yt="${id}" data-k="${j}" data-ins="${esc(KEYS[t] || t)}">${t === "²" ? "&#9633;²" : t === "dot" ? "&#9633;&#775; dot" : esc(t)}</button>`).join("")}</div>`;
      return `<label class="yt-field"><span class="yt-lbl">${fmt(P.label || "Your answer")}</span><span class="prac-box">${P.pre ? `<span class="pre">${fmt(P.pre)}</span>` : ""}<input class="prac-in yt-in${cls}${P.kind === "num" ? "" : " wide"}" data-yt="${id}" data-k="${j}" type="text" inputmode="${P.kind === "num" && !P.neg && !(typeof P.ans === "number" && P.ans < 0) ? "decimal" : "text"}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(X.typed[j] || "")}"${done ? " disabled" : ""}>${P.unit ? `<span class="unit">${fmt(P.unit)}</span>` : ""}</span>${keys}</label>`;
    };
    const answer = T.show || Ps.map(P => (Ps.length > 1 ? (P.label ? P.label.replace(/:$/, "") + ": " : "") : "") + display(P)).join(";  ");
    let fb = "";
    if (X.state === "right") fb = `<div class="fb good"><b>Correct!</b> ${X.tries > 1 ? "You got there." : ["Well done.", "Nice work.", "Great.", "Spot on."][X.n % 4]}</div>`;
    else if (X.state === "wrong") fb = `<div class="fb bad">The answer is <b>${fmt(answer)}</b></div>`;
    else if (X.msg) fb = `<div class="fb note">${fmt(X.msg)}</div>`;
    else if (X.tries) fb = `<div class="fb bad"><b>Not quite.</b> ${X.tries === 1 ? "Have another go." : X.hint ? "Try again, or reveal the answer." : "Try again, or reveal a hint."}</div>`;
    if (X.state === "ask" && X.hint) fb += `<div class="fb hint"><b>Hint</b> ${fmt(T.hint || (T.w || [""])[0])}</div>`;
    if (done && T.w) fb += `<div class="working"><span class="lbl">${X.state === "right" ? "Check your working" : "How to do it"}</span>${T.w.map(fmt).join("<br>")}</div>`;
    return `
      <span class="lbl">Your turn</span>
      <p class="exq">${fmt(T.q)}</p>
      ${T.svg ? `<figure>${T.svg}</figure>` : ""}
      <div class="yt-fields${Ps.length > 1 && Ps.every(P => P.kind === "num") ? " cols" : ""}">${Ps.map(field).join("")}</div>
      <div class="prac-fb" aria-live="polite">${fb}</div>
      <div class="prac-btns">${done ? `<button type="button" class="btn yt-again" data-yt="${id}">Try it again</button>` : `<button type="button" class="btn main yt-check" data-yt="${id}">Check</button>${X.tries >= 2 && !X.hint ? `<button type="button" class="btn yt-hint" data-yt="${id}">Reveal a hint</button>` : ""}${X.hint ? `<button type="button" class="btn yt-reveal" data-yt="${id}">Reveal answer</button>` : ""}`}</div>`;
  }
  const fresh = T => ({ T, typed: [], res: [], pow: {}, tries: 0, hint: false, state: "ask", msg: "", n: 0 });
  function html(T) {
    const id = "yt" + (++seq);
    S[id] = fresh(T);
    return `<div class="yourturn ask${T.gaps ? " gaps" : ""}" id="${id}">${inner(id)}</div>`;
  }
  function redraw(id, focusK) {
    const el = document.getElementById(id); if (!el) return;
    const X = S[id];
    el.className = "yourturn " + X.state + (X.state === "ask" && X.tries ? " tried" : "") + (X.T.gaps ? " gaps" : "");
    el.innerHTML = inner(id);
    window.tidyLabels && window.tidyLabels(el);
    const touch = window.matchMedia && matchMedia("(pointer: coarse)").matches;
    if (X.state === "ask" && focusK != null && !touch) { const inp = el.querySelector(`.yt-in[data-k="${focusK}"]`); if (inp && !inp.disabled) inp.focus(); }
    if (X.state !== "ask") el.querySelector(".prac-fb").scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  const keep = id => { const X = S[id]; document.querySelectorAll(`#${id} .yt-in`).forEach(i => { X.typed[+i.dataset.k] = i.value; }); };
  function check(id) {
    const X = S[id], Ps = partsOf(X.T);
    keep(id);
    X.msg = "";
    if (X.T.gaps) {
      if (Ps.every((P, j) => !String(X.typed[j] || "").trim())) { X.msg = "Type a word or number in each box first."; return redraw(id, 0); }
      X.res = Ps.map((P, j) => String(X.typed[j] || "").trim() ? mark(P, X.typed[j]) : { ok: false });
      X.tries++; X.n++;
      if (X.res.every(r => r.ok)) X.state = "right";
      return redraw(id, X.res.findIndex(r => !r.ok));
    }
    X.res = Ps.map((P, j) => mark(P, X.typed[j]));
    const hold = X.res.findIndex(r => r.msg);
    if (hold > -1) { X.msg = X.res[hold].msg; return redraw(id, hold); }
    X.tries++; X.n++;
    if (X.res.every(r => r.ok)) X.state = "right";
    redraw(id, X.res.findIndex(r => !r.ok));
  }

  /* ---------- Events ---------- */
  const app = document.getElementById("app");
  app.addEventListener("click", e => {
    const b = e.target.closest("[data-yt]");
    if (!b || b.tagName === "INPUT" || b.disabled) return;
    const id = b.dataset.yt, X = S[id]; if (!X) return;
    const k = +b.dataset.k;
    if (b.classList.contains("yt-check")) return check(id);
    if (b.classList.contains("yt-hint")) { keep(id); X.hint = true; return redraw(id, 0); }
    if (b.classList.contains("yt-reveal")) { keep(id); X.state = "wrong"; return redraw(id); }
    if (b.classList.contains("yt-again")) { S[id] = fresh(X.T); S[id].n = X.n + 1; return redraw(id, 0); }
    if (b.classList.contains("yt-opt")) { keep(id); X.typed[k] = b.dataset.i; X.msg = ""; return redraw(id); }
    if (b.classList.contains("yt-pow")) { keep(id); X.pow[k] = !X.pow[k]; redraw(id); const inp = document.querySelectorAll(`#${id} .yt-in`)[k]; if (inp) { inp.focus({ preventScroll: true }); inp.setSelectionRange(inp.value.length, inp.value.length); } return; }
    if (b.classList.contains("yt-key")) {
      const inp = document.querySelectorAll(`#${id} .yt-in`)[k]; if (!inp) return;
      const a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? a, ins = b.dataset.ins;
      inp.value = inp.value.slice(0, a) + ins + inp.value.slice(z);
      inp.focus({ preventScroll: true }); inp.setSelectionRange(a + ins.length, a + ins.length);
    }
  });
  // Keep the cursor in the box when a symbol button is pressed.
  app.addEventListener("mousedown", e => { if (e.target.closest(".yt-key, .yt-pow")) e.preventDefault(); });
  app.addEventListener("keydown", e => {
    if (e.key !== "Enter" || !e.target.classList.contains("yt-in")) return;
    e.preventDefault(); check(e.target.dataset.yt);
  });
  // In power mode, typed characters go up as superscripts; ^2 and ^3 become ² and ³ straight away.
  const UP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻", "−": "⁻", "+": "⁺", "n": "ⁿ", "/": "ᐟ", "x": "ˣ" };
  app.addEventListener("input", e => {
    const el = e.target;
    if (!el.classList || !el.classList.contains("yt-in")) return;
    const X = S[el.dataset.yt];
    if (X && X.pow[+el.dataset.k] && e.inputType === "insertText" && e.data) {
      const end = el.selectionStart, start = end - e.data.length;
      if (start >= 0 && el.value.slice(start, end) === e.data) {
        const up = [...e.data].map(c => UP[c] || c).join("");
        el.value = el.value.slice(0, start) + up + el.value.slice(end);
        el.setSelectionRange(start + up.length, start + up.length);
      }
    }
    const v = el.value, nv = v.replace(/\^2(?![\d/])/g, "²").replace(/\^3(?![\d/])/g, "³");
    if (nv === v) return;
    const pos = (el.selectionStart || v.length) - (v.length - nv.length);
    el.value = nv; el.setSelectionRange(pos, pos);
  });

  // Checks on the form of an answer: return a "Nearly!" message, or null when it is fine. (normalised text, typed text)
  const T = {
    expanded: (n, raw) => /\(/.test(raw.replace(/\^\(/g, "")) ? "Nearly! That's equal, but multiply out all the brackets." : null,
    brackets: k => (n, raw) => (raw.match(/\(/g) || []).length - (raw.match(/\^\(/g) || []).length < k ? "Nearly! That's equal, but factorise it fully." : null,
    square: (n, raw) => /\)\s*(²|\^\s*2)/.test(raw) ? null : "Nearly! That's equal, but write it with a squared bracket, like (x + p)² + q",
    powers: (n, raw) => /√|\/\s*\(?\s*[\d.]*\s*[a-z√]/i.test(raw) ? "Nearly! Write each term as a power of x, like 4x^(−1/2), with no fractions or roots of x." : null,
    surd: (n, raw) => [...raw.matchAll(/√\(?(\d+)/g)].some(m => [4, 9, 16, 25, 36, 49, 64, 81, 100].some(q => +m[1] % q === 0)) ? "Nearly! Simplify the surd: take out the square numbers, so the number under √ is as small as possible." : null,
    rational: (n, raw) => /\/\s*\(?[^/]*√/.test(raw) ? "Nearly! That's equal, but the denominator still has a surd in it. Rationalise it." : null,
    noDec: (n, raw) => /\d\.\d/.test(raw) ? "Nearly! Give an exact answer, not a decimal." : null,
    all: (...fs) => (n, raw) => fs.map(f => f(n, raw)).find(Boolean) || null
  };

  return { html, mark, ev, intervals, T };
})();
