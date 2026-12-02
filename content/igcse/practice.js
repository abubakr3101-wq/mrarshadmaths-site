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

  function mark(f, raw) {
    const s = String(raw || "").trim();
    if (!s) return { msg: "Type your answer in the box first." };
    if (f.kind === "quad") {
      const E = eqn(s), T = poly(f.ans);
      if (!E) return { msg: "Write it as an equation, like x^2 + 3x − 10 = 0 (type ^2 for squared)." };
      const r = propTo(E.P, T);
      if (r.ok && !E.zero) return { msg: "Nearly! Rearrange so that one side is 0." };
      if (r.ok && /\(/.test(s)) return { msg: "Nearly! Multiply out the brackets and collect like terms." };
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
    S = { topic, grade, Q, steps, mode: pref.mode, si: 0, st: steps.map(() => ({ typed: [], tries: 0, hint: false, best: 0, state: "ask", msg: "" })), ticks: steps.map(st => st.marks.map(() => false)), marking: false, done: false, counted: false };
  }
  function restart(mode) {
    // Same question, fresh answers, other way of answering.
    S.mode = mode;
    S.si = 0; S.done = false; S.marking = false; S.counted = false;
    S.st = S.steps.map(() => ({ typed: [], tries: 0, hint: false, best: 0, state: "ask", msg: "" }));
    S.ticks = S.steps.map(st => st.marks.map(() => false));
  }
  const score = () => S.mode === "self" ? S.ticks.flat().filter(Boolean).length : S.st.reduce((n, x) => n + x.best, 0);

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
  const KEYS = { expr: ["²", "pow", "(", ")", "−"], quad: ["²", "pow", "(", ")", "−", "= 0"], csq: ["²", "pow", "(", ")", "−"], sols: ["x =", "or", "−", "/"], ineq: ["<", ">", "≤", "≥", "−"], ors: ["<", ">", "≤", "≥", "or", "−"], pts: ["(", ",", ")", "and", "−"], pair: ["(", ",", ")", "−"] };
  const ALG = ["expr", "quad", "csq"];
  function keysFor(f, i, k) {
    const ks = KEYS[f.kind];
    if (!ks) return "";
    const letter = f.kind === "expr" && /[a-wyz]/i.test(String(f.ans).replace(/x/g, "")) ? (String(f.ans).match(/[a-wyz]/i) || ["x"])[0] : "x";
    return `<div class="igx-keys" aria-label="Symbols">${ks.map(t => { if (t === "pow") { const on = powerOn.has(i + ":" + k); return `<button type="button" class="igx-key igx-pow" data-s="${i}" data-k="${k}" aria-pressed="${on}" title="Type a power">${on ? "&darr; back down" : "&#9633;<sup>n</sup>"}</button>`; } const ins = t === "x²" ? letter + "²" : t === "or" || t === "and" ? ` ${t} ` : t === "= 0" ? " = 0" : t === "x =" ? "x = " : t; return `<button type="button" class="igx-key" data-s="${i}" data-k="${k}" data-ins="${esc(ins)}">${t === "x²" ? letter + "²" : t === "²" || t === "³" ? "&#9633;" + t : t}</button>`; }).join("")}</div>`;
  }
  function field(f, k, i, x, done) {
    return `<div class="igx-field"><label class="prac-field"><span>${fmt(f.label || "Answer")}</span><span class="prac-box">${f.pre ? `<span class="pre">${fmt(f.pre)}</span>` : ""}<input class="prac-in igx-in${f.wide !== false && f.kind !== "num" ? " wide" : ""}" data-s="${i}" data-k="${k}" type="text" inputmode="${f.kind === "num" && !f.neg ? "decimal" : "text"}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(x.typed[k] || "")}"${done ? " disabled" : ""}>${f.unit ? `<span class="unit">${fmt(f.unit)}</span>` : ""}</span></label>${done ? "" : keysFor(f, i, k)}</div>`;
  }
  // Answer boxes are labelled neutrally ("Working: equation", "Final answer"), so the question reads like the exam
  // and never tells the student the method. Hints come only after two wrong tries, and never at grade 9.
  const NOUN = { quad: "equation", sols: "solutions", expr: "expression", csq: "expression", pts: "coordinates", pair: "coordinates", num: "value", ineq: "inequality", ors: "inequality" };
  function boxLabel(st, i, f) {
    if (f.label) return f.label;
    const same = S.steps.filter(t => t.part === st.part), last = same[same.length - 1] === st;
    if (same.length === 1) return "Answer";
    return last ? "Final answer" : `Working: ${NOUN[f.kind] || "answer"}`;
  }
  function stepHtml(st0, i) {
    const st = S.grade >= 9 ? { ...st0, hint: null } : st0;
    const x = S.st[i], done = x.state !== "ask", n = st.marks.length;
    const head = `<div class="xs-head"><span>Step ${i + 1} of ${S.steps.length}${st.part ? ` &middot; part ${st.part}` : ""}</span><span class="xs-marks">${done ? st.marks.map((m, k) => chip(m[0], k < x.best)).join("") : marksTxt(n)}</span></div>`;
    let fb = "";
    if (x.state === "right") fb = `<div class="fb good"><b>Correct!</b> ${n > 1 ? `All ${n} marks.` : "1 mark."}</div>`;
    else if (x.state === "shown") fb = `<div class="fb bad">The answer is <b class="nw">${fmt(st.show)}</b>${x.best ? ` You keep ${marksTxt(x.best)} for your method.` : ""}</div>`;
    else if (x.msg) fb = `<div class="fb note">${fmt(x.msg)}</div>`;
    else if (x.tries) fb = `<div class="fb bad"><b>Not quite.</b> ${x.best ? `Your method earns ${st.marks.slice(0, x.best).map(m => m[0]).join(" ")} so far. ` : ""}${x.tries === 1 ? "Have another go." : x.hint ? "Try again, or reveal the answer." : "Try again, or reveal a hint."}</div>`;
    if (!done && x.hint) fb += `<div class="fb hint"><b>Hint</b> ${fmt(st.hint)}</div>`;
    const btns = done ? "" : `<div class="prac-btns"><button class="btn main igx-check">Check</button>${x.tries >= 2 && !x.hint && st.hint ? `<button class="btn igx-hint">Reveal a hint</button>` : ""}${x.hint || (x.tries >= 2 && !st.hint) ? `<button class="btn igx-reveal">Reveal answer</button>` : ""}</div>`;
    return `<div class="xstep ${x.state}${!done && x.tries ? " tried" : ""}" id="xs-${i}">
      ${head}
      <div class="prac-fields">${fieldsOf(st).map((f, k) => field({ ...f, label: boxLabel(st, i, f) }, k, i, x, done)).join("")}</div>
      <div class="prac-fb" aria-live="polite">${fb}</div>
      ${btns}
    </div>`;
  }
  // The mark scheme, part by part. In "self" mode every mark is a tick box.
  function msHtml(self) {
    let out = "", lastPart = null;
    S.steps.forEach((st, i) => {
      if (st.part !== lastPart) { out += `${lastPart !== null ? "</div>" : ""}<div class="ms-part">${st.part ? `<div class="ms-pl">${st.part}</div>` : ""}`; lastPart = st.part; }
      st.marks.forEach((m, k) => {
        const on = self ? S.ticks[i][k] : k < S.st[i].best;
        out += self
          ? `<label class="ms-row tick"><input type="checkbox" class="igx-tick" data-s="${i}" data-k="${k}"${on ? " checked" : ""}><b class="mk">${m[0]}</b><span>${fmt(m[1])}</span></label>`
          : `<div class="ms-row"><span class="ms-got ${on ? "y" : "n"}" aria-label="${on ? "earned" : "not earned"}">${on ? "&#10003;" : "&#10007;"}</span><b class="mk">${m[0]}</b><span>${fmt(m[1])}</span></div>`;
      });
      const last = i === S.steps.length - 1 || S.steps[i + 1].part !== st.part;
      if (last) out += `<div class="ms-ans">Answer: <b>${fmt(st.show)}</b></div>`;
    });
    return `<div class="ms"><div class="ms-title">Mark scheme</div>${out}</div></div>
      <p class="ms-key">M = method mark. A = accuracy mark (needs the method mark before it). B = a mark on its own.</p>`;
  }
  const worked = () => `<div class="working"><span class="lbl">Worked solution</span>${S.Q.w.map(fmt).join("<br>")}</div>`;
  function result() {
    const got = score(), of = S.Q.total;
    const msg = got === of ? "Full marks!" : got >= of / 2 ? "Good work. Check the marks you missed below." : "Keep going. Look at the worked solution, then try another.";
    return `<div class="fb ${got === of ? "good" : got ? "note" : "bad"} igx-total"><b>You scored ${got} out of ${of}.</b> ${msg}</div>`;
  }
  function card() {
    const Q = S.Q;
    let body;
    if (S.mode === "steps") {
      const shown = S.steps.slice(0, S.si + 1).map((st, i) => stepHtml(st, i)).join("");
      body = `<div class="igx-steps">${shown}</div>${S.done ? `${result()}${msHtml(false)}${worked()}` : ""}`;
    } else {
      body = S.marking
        ? `<p class="xs-ask">Tick every mark you earned. The answers and the worked solution are below.</p>${msHtml(true)}<div class="fb note igx-total"><b>Your score: ${score()} out of ${Q.total}</b></div>${worked()}`
        : `<div class="fb note">Write your working on paper, just like in the exam. When you have finished, press <b>Mark my work</b>.</div>`;
    }
    const finished = S.mode === "steps" ? S.done : S.marking;
    return `<div class="card igx" id="igx">
      <div class="topic-meta"><span class="gr">Grade ${S.grade}</span><span class="count">${marksTxt(Q.total)}</span></div>
      ${examQ(Q)}
      ${body}
      <div class="prac-btns">${finished ? `<button class="btn main igx-next">Next question &rarr;</button>` : S.mode === "self" ? `<button class="btn main igx-mark">Mark my work</button>` : ""}${finished ? "" : `<button class="btn igx-skip">Skip this one</button>`}</div>
    </div>
    <p class="prac-score">${tallyText()}</p>`;
  }
  function tallyText() {
    const t = tally[S.topic];
    return t && t.of ? `This session: ${t.got} out of ${t.of} marks` : "Answer as many as you like.";
  }

  function topicPage(id) {
    const T = IGPRAC[id];
    if (!S || S.topic !== id || S.grade !== pref.grade) newQuestion(id, pref.grade);
    return `<div class="igx-page" data-topic="${id}">
      <a class="back" href="#igcse-practice">&larr; Grade practice</a>
      <h1>${T.name}</h1>
      <p class="lede">Pick the grade you are aiming for. Questions are in the style of the Edexcel IGCSE Higher papers.</p>
      <div class="igx-grades" role="group" aria-label="Target grade"><span class="igx-gl">Grade</span>${GRADES.map(g => `<button class="igx-grade" data-g="${g}" aria-pressed="${g === pref.grade}"${(T.grades[g] || []).length ? "" : " disabled"}>${g}</button>`).join("")}</div>
      <div class="steps igx-modes" role="tablist">
        <button role="tab" class="igx-mode" data-m="steps" aria-selected="${S.mode === "steps"}">Answer step by step</button>
        <button role="tab" class="igx-mode" data-m="self" aria-selected="${S.mode === "self"}">Work on paper, mark it myself</button>
      </div>
      <div id="igx-wrap">${card()}</div>
    </div>`;
  }
  function listPage() {
    const ids = Object.keys(IGPRAC);
    return `<a class="back" href="#igcse">&larr; IGCSE</a>
      <h1>Grade practice</h1>
      <p class="lede">Pick a topic, then the grade you are aiming for (5 to 9). Every question is marked like the real exam, with its mark scheme.</p>
      <div class="choices">${ids.map(id => choice("#igcse-practice-" + id, IGPRAC[id].name, IGPRAC[id].blurb)).join("")}</div>`;
  }
  function page(h) {
    if (h === "igcse-practice") return listPage();
    const id = h.replace(/^igcse-practice-/, "");
    return IGPRAC[id] ? topicPage(id) : listPage();
  }

  /* ---------- Actions ---------- */
  function redraw(focus) {
    powerOn.clear();
    const wrap = document.getElementById("igx-wrap");
    if (!wrap) return;
    wrap.innerHTML = card();
    window.tidyLabels && window.tidyLabels(wrap);
    const touch = window.matchMedia && matchMedia("(pointer: coarse)").matches;
    if (focus === "next") { const b = wrap.querySelector(".igx-next"); if (b) { b.focus({ preventScroll: true }); (wrap.querySelector(".igx-total") || b).scrollIntoView({ block: "nearest", behavior: "smooth" }); } }
    else if (focus && typeof focus === "object") {
      const inp = wrap.querySelector(`.igx-in[data-s="${focus.s}"][data-k="${focus.k || 0}"]`);
      const box = document.getElementById("xs-" + focus.s);
      if (box && focus.scroll) box.scrollIntoView({ block: "nearest", behavior: "smooth" });
      if (inp && !touch) inp.focus({ preventScroll: !!focus.scroll });
    }
  }
  const readTyped = i => [...document.querySelectorAll(`.igx-in[data-s="${i}"]`)].map(el => el.value);
  function count() {
    if (S.counted) return;
    S.counted = true;
    const t = tally[S.topic]; t.got += score(); t.of += S.Q.total;
  }
  function advance(i) {
    if (i < S.steps.length - 1) { S.si = i + 1; redraw({ s: i + 1, scroll: true }); }
    else { S.done = true; count(); redraw("next"); }
  }
  function check() {
    const i = S.si, st = S.steps[i], x = S.st[i];
    x.typed = readTyped(i); x.msg = "";
    const r = markStep(st, x.typed);
    if (r.msg) { x.msg = r.msg; return redraw({ s: i, k: r.at }); }
    x.tries++;
    x.best = Math.max(x.best, r.got);
    if (r.ok) { x.state = "right"; return advance(i); }
    redraw({ s: i });
  }
  function reveal() {
    const i = S.si, x = S.st[i];
    x.typed = readTyped(i); x.state = "shown";
    advance(i);
  }

  function onClick(e) {
    const pg = e.target.closest(".igx-page");
    if (!pg || !S) return;
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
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
    if (b.classList.contains("igx-grade")) { pref.grade = +b.dataset.g; ls.set(pref); newQuestion(S.topic, pref.grade); return render(true); }
    if (b.classList.contains("igx-mode")) { if (S.mode === b.dataset.m) return; pref.mode = b.dataset.m; ls.set(pref); if (S.counted || S.st.some(x => x.tries) || S.marking) newQuestion(S.topic, S.grade); restart(pref.mode); return render(true); }
    if (b.classList.contains("igx-check")) return check();
    if (b.classList.contains("igx-hint")) { const x = S.st[S.si]; x.hint = true; x.typed = readTyped(S.si); return redraw({ s: S.si }); }
    if (b.classList.contains("igx-reveal")) return reveal();
    if (b.classList.contains("igx-mark")) { S.marking = true; return redraw(); }
    if (b.classList.contains("igx-next") || b.classList.contains("igx-skip")) {
      if (S.mode === "self" && S.marking) count();
      if (b.classList.contains("igx-skip")) tally[S.topic].qs--;
      newQuestion(S.topic, S.grade); restart(pref.mode);
      redraw({ s: 0 });
      document.getElementById("igx").scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }
  function onChange(e) {
    if (!e.target.classList.contains("igx-tick") || !S) return;
    S.ticks[+e.target.dataset.s][+e.target.dataset.k] = e.target.checked;
    const t = document.querySelector(".igx-total b");
    if (t) t.textContent = `Your score: ${score()} out of ${S.Q.total}`;
  }
  function onKey(e) {
    if (e.key !== "Enter" || !S || !e.target.classList.contains("igx-in")) return;
    e.preventDefault();
    if (S.mode === "steps" && S.st[S.si].state === "ask") check();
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

  return { page, mark, markStep, num, nums, eqn, propTo, poly, now: () => S };
})();
