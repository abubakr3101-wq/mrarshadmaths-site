/* Quick-fire numeracy: a timed game at #numeracy.
   Students pick 30 seconds or 1 minute and Easy / Medium / Hard, then answer as many
   +, −, ×, ÷ questions as they can. Hard mixes in negatives, decimals and fractions.
   A correct answer moves on by itself (no need to press Enter). Fractions are typed as 3/4
   (or 1 1/2), in their simplest form. Best scores are kept in this browser only (no logins).
   On touch screens an on-screen keypad replaces the phone keyboard (it has / and − keys). */
(function () {
  const KEY = "wo:num";
  const TIMES = [[30, "30 seconds"], [60, "1 minute"]];
  const LEVELS = [
    ["easy", "Easy", "Times tables to 10, adding and taking away"],
    ["medium", "Medium", "Two-digit numbers, times tables to 12"],
    ["hard", "Hard", "Negatives, decimals and fractions"]
  ];
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} };
  let saved = load();
  let opts = { t: saved.t === 60 ? 60 : 30, lv: LEVELS.some(l => l[0] === saved.lv) ? saved.lv : "easy" };
  const best = (t, lv) => (saved.best || {})[t + lv] || 0;

  /* ---------- Numbers ---------- */
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const R = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
  const eq = (a, b) => a.n * b.d === b.n * a.d;
  const MINUS = "−";
  const sgn = n => (n < 0 ? MINUS + Math.abs(n) : String(n));
  // Decimal from a whole number of hundredths, e.g. 345 -> "3.45", -5 -> "−0.05".
  const dec = h => { const s = h < 0 ? MINUS : ""; h = Math.abs(h); const w = Math.floor(h / 100), r = h % 100; return s + w + (r ? "." + String(r).padStart(2, "0").replace(/0$/, "") : ""); };
  const fr = (n, d) => (d === 1 ? sgn(n) : `<span class="fr"><span>${n}</span><span>${d}</span></span>`);
  const frR = r => fr(r.n, r.d);
  // Answer shown in the review list: a fraction greater than 1 is also given as a mixed number.
  const showAns = q => {
    const a = q.ans;
    if (q.kind === "dec") return dec(Math.round(a.n / a.d * 100));
    if (a.d === 1) return sgn(a.n);
    const f = frR(a);
    if (Math.abs(a.n) < a.d) return f;
    const w = Math.trunc(a.n / a.d), r = Math.abs(a.n) % a.d;
    return `${f} = ${sgn(w)}${fr(r, a.d)}`;
  };
  const Q = (text, ans, kind) => ({ text, ans, kind: kind || "int" });
  const neg = n => (n < 0 ? `(${sgn(n)})` : String(n)); // second number in brackets when negative

  /* ---------- Question makers ---------- */
  const easy = {
    add() { const a = rnd(3, 25), b = rnd(2, 15); return Q(`${a} + ${b}`, R(a + b)); },
    sub() { const c = rnd(1, 20), b = rnd(2, 15); return Q(`${b + c} ${MINUS} ${b}`, R(c)); },
    mul() { const a = pick([2, 3, 4, 5, 10]), b = rnd(1, 10); return Math.random() < 0.5 ? Q(`${a} × ${b}`, R(a * b)) : Q(`${b} × ${a}`, R(a * b)); },
    div() { const a = pick([2, 3, 4, 5, 10]), b = rnd(1, 10); return Q(`${a * b} ÷ ${a}`, R(b)); }
  };
  const medium = {
    add() { const a = rnd(15, 99), b = rnd(11, 89); return Q(`${a} + ${b}`, R(a + b)); },
    sub() { const c = rnd(5, 90), b = rnd(11, 69); return Q(`${b + c} ${MINUS} ${b}`, R(c)); },
    mul() {
      if (Math.random() < 0.3) { const a = rnd(11, 25), b = rnd(2, 9); return Q(`${a} × ${b}`, R(a * b)); }
      const a = rnd(2, 12), b = rnd(2, 12); return Q(`${a} × ${b}`, R(a * b));
    },
    div() { const a = rnd(2, 12), b = rnd(2, 12); return Q(`${a * b} ÷ ${a}`, R(b)); }
  };
  // Hard: one third negatives, one third decimals, one third fractions.
  const hardNeg = {
    add() { let a = rnd(-20, 20) || -7, b = rnd(-20, 20) || 5; if (a > 0 && b > 0) a = -a; return Q(`${sgn(a)} + ${neg(b)}`, R(a + b)); },
    sub() { const a = rnd(-15, 15), b = Math.random() < 0.5 ? -rnd(2, 15) : rnd(Math.max(2, a + 1), a + 20); return Q(`${sgn(a)} ${MINUS} ${neg(b)}`, R(a - b)); },
    mul() { let a = rnd(2, 12), b = rnd(2, 12); if (Math.random() < 0.5) a = -a; if (Math.random() < 0.5) b = -b; if (a > 0 && b > 0) b = -b; return Q(`${sgn(a)} × ${neg(b)}`, R(a * b)); },
    div() { let a = rnd(2, 12), b = rnd(2, 12), p = a * b; if (Math.random() < 0.5) p = -p; if (Math.random() < 0.5 || p > 0) a = -a; return Q(`${sgn(p)} ÷ ${neg(a)}`, R(p / a)); }
  };
  // Decimals are worked in hundredths so there are no rounding errors.
  const dq = (text, h) => Q(text, R(h, 100), "dec");
  const hardDec = {
    add() {
      if (Math.random() < 0.5) { const a = rnd(11, 99) * 10, b = rnd(11, 99) * 10; return dq(`${dec(a)} + ${dec(b)}`, a + b); }
      const a = rnd(1, 9) * 10 + rnd(1, 9) * 100, b = rnd(1, 99); return dq(`${dec(a)} + ${dec(b)}`, a + b);
    },
    sub() {
      if (Math.random() < 0.5) { const w = rnd(1, 10) * 100, b = rnd(1, 99); return dq(`${dec(w)} ${MINUS} ${dec(b)}`, w - b); }
      const b = rnd(5, 60) * 10, c = rnd(2, 60) * 10; return dq(`${dec(b + c)} ${MINUS} ${dec(b)}`, c);
    },
    mul() {
      const r = Math.random();
      if (r < 0.4) { const a = rnd(1, 9), b = rnd(2, 9); return dq(`${dec(a * 10)} × ${b}`, a * b * 10); }
      if (r < 0.7) { const a = rnd(1, 9), b = rnd(1, 9); return dq(`${dec(a * 10)} × ${dec(b * 10)}`, a * b); }
      const a = rnd(11, 99) * 10 + (Math.random() < 0.5 ? 0 : rnd(1, 9)), k = pick([10, 100]);
      return a * k % 100 === 0 || k === 10 ? dq(`${dec(a)} × ${k}`, a * k) : dq(`${dec(a)} × 10`, a * 10);
    },
    div() {
      if (Math.random() < 0.55) { const b = rnd(2, 9), c = rnd(1, 9); return dq(`${dec(b * c * 10)} ÷ ${b}`, c * 10); }
      const k = rnd(1, 5), q = rnd(2, 12); return dq(`${dec(q * k * 10)} ÷ ${dec(k * 10)}`, q * 100);
    }
  };
  // Fractions: proper fractions with small denominators.
  const proper = (dmin, dmax) => { const d = rnd(dmin, dmax), n = rnd(1, d - 1); const r = R(n, d); return r.d === 1 ? R(1, 2) : r; };
  const pair = () => {
    if (Math.random() < 0.6) { const d1 = rnd(2, 6), d2 = d1 * pick([1, 2, 2, 3]); const a = R(rnd(1, d1 - 1), d1), b = R(rnd(1, d2 - 1), d2); return Math.random() < 0.5 ? [a, b] : [b, a]; }
    return [proper(2, 6), proper(2, 6)];
  };
  const fq = (text, r) => Q(text, r, "frac");
  const hardFrac = {
    add() { const [a, b] = pair(); return fq(`${frR(a)} + ${frR(b)}`, R(a.n * b.d + b.n * a.d, a.d * b.d)); },
    sub() {
      let [a, b] = pair(); if (eq(a, b)) b = R(b.n, b.d * 2);
      if (a.n * b.d < b.n * a.d) [a, b] = [b, a];
      return fq(`${frR(a)} ${MINUS} ${frR(b)}`, R(a.n * b.d - b.n * a.d, a.d * b.d));
    },
    mul() {
      if (Math.random() < 0.4) { const k = rnd(2, 9), f = proper(2, 10); return fq(`${k} × ${frR(f)}`, R(k * f.n, f.d)); }
      const a = proper(2, 6), b = proper(2, 6); return fq(`${frR(a)} × ${frR(b)}`, R(a.n * b.n, a.d * b.d));
    },
    div() {
      const r = Math.random(), a = proper(2, 8);
      if (r < 0.35) { const k = rnd(2, 5); return fq(`${frR(a)} ÷ ${k}`, R(a.n, a.d * k)); }
      if (r < 0.7) { const k = rnd(2, 6); return fq(`${frR(a)} ÷ ${fr(1, k)}`, R(a.n * k, a.d)); }
      const b = proper(2, 6); return fq(`${frR(a)} ÷ ${frR(b)}`, R(a.n * b.d, a.d * b.n));
    }
  };
  const OPS = ["add", "sub", "mul", "div"];
  function make(lv, last) {
    for (let i = 0; i < 20; i++) {
      const op = pick(OPS);
      const set = lv === "easy" ? easy : lv === "medium" ? medium : pick([hardNeg, hardDec, hardFrac]);
      const q = set[op]();
      if (!last || q.text !== last.text) return q;
    }
    return easy.add();
  }

  /* ---------- Reading what the student typed ---------- */
  // Returns { r: value, ok: written the right way for this kind of question } or null.
  function parse(s, kind) {
    s = s.trim().replace(/[−–—]/g, "-").replace(/\s+/g, " ");
    let m;
    if ((m = s.match(/^(-)?(\d+)$/))) return { r: R(+(m[1] ? -m[2] : m[2])), ok: true };
    if ((m = s.match(/^(-)?(\d*)\.(\d+)$/))) {
      const k = 10 ** m[3].length, v = (+(m[2] || 0)) * k + +m[3];
      return { r: R(m[1] ? -v : v, k), ok: kind === "dec" };
    }
    if ((m = s.match(/^(-)?(?:(\d+) )?(\d+)\/(\d+)$/))) {
      const w = +(m[2] || 0), n = +m[3], d = +m[4];
      if (!d) return null;
      const simplest = gcd(n, d) === 1 && (!m[2] || n < d) && d !== 1;
      const v = w * d + n;
      return { r: R(m[1] ? -v : v, d), ok: kind === "frac" && simplest };
    }
    return null;
  }
  const right = (s, q) => { const p = parse(s, q.kind); return !!p && p.ok && eq(p.r, q.ans); };

  /* ---------- Page ---------- */
  // Keypad when the student is using a touch screen: the last tap was a finger, or the screen has no mouse at all.
  let lastPointer = "";
  document.addEventListener("pointerdown", e => { lastPointer = e.pointerType; }, true);
  const touch = () => lastPointer ? lastPointer !== "mouse" : !!(window.matchMedia && (matchMedia("(pointer: coarse)").matches || matchMedia("(hover: none)").matches));

  function setupHTML() {
    return `
      <div class="ng">
        <h1>Quick-fire numeracy</h1>
        <p class="lede">Answer as many questions as you can before the time runs out.</p>
        <h2 class="ng-h">How long?</h2>
        <div class="ng-opts two">${TIMES.map(([t, name]) => `<button type="button" class="ng-opt" data-t="${t}" aria-pressed="${opts.t === t}">${name}</button>`).join("")}</div>
        <h2 class="ng-h">How hard?</h2>
        <div class="ng-opts">${LEVELS.map(([id, name, sub]) => `<button type="button" class="ng-opt lv" data-lv="${id}" aria-pressed="${opts.lv === id}"><b>${name}</b><small>${sub}</small>${best(opts.t, id) ? `<small class="ng-best">Best: ${best(opts.t, id)}</small>` : ""}</button>`).join("")}</div>
        <p class="ng-note"${opts.lv === "hard" ? "" : " hidden"}>Type fractions like <b>3/4</b>, in their simplest form. A mixed number can be <b>7/4</b> or <b>1 3/4</b>.</p>
        <button type="button" class="btn main ng-go">Start</button>
        ${sb.on ? `<button type="button" class="btn ng-sbbtn" aria-expanded="false">&#127942; Scoreboard</button><div class="ng-sb" hidden></div>` : ""}
      </div>`;
  }

  function playHTML() {
    const pad = touch();
    return `
      <div class="ng ng-play">
        <div class="ng-bar"><div class="ng-fill"></div></div>
        <div class="ng-top"><span class="ng-time">${fmtTime(opts.t)}</span><span class="ng-score">Score: <b>0</b></span></div>
        <div class="ng-q" aria-live="polite"><span class="ng-count">3</span></div>
        <div class="ng-in">
          <input class="ng-ans" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" ${pad ? 'inputmode="none"' : 'inputmode="decimal"'} disabled>
          <button type="button" class="btn ng-skip" disabled>Skip</button>
        </div>
        ${pad ? `<div class="ng-pad">${["7", "8", "9", "del", "4", "5", "6", MINUS, "1", "2", "3", "/", ".", "0", "space"].map(k =>
          `<button type="button" data-k="${k}" class="${k === "del" || k === "space" ? "fn" : ""}">${k === "del" ? "&#9003;" : k === "space" ? "space" : k}</button>`).join("")}</div>` : ""}
        <p class="ng-tip">${opts.lv === "hard" ? "Fractions like 3/4. " : ""}A right answer moves on by itself.</p>
      </div>`;
  }
  const fmtTime = s => `0:${String(Math.max(0, Math.ceil(s))).padStart(2, "0")}`.replace(/^0:60$/, "1:00");

  let game = null;

  function mount(root) {
    stop();
    const el = root.querySelector(".ng");
    if (!el) return;
    probe();
    el.addEventListener("click", onSetupClick);
    el.addEventListener("keydown", e => { if (e.key === "Enter" && !e.target.closest("button")) start(); });
  }

  function onSetupClick(e) {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.t) { opts.t = +b.dataset.t; remember(); redraw(); }
    else if (b.dataset.lv) { opts.lv = b.dataset.lv; remember(); redraw(); }
    else if (b.classList.contains("ng-go")) start();
    else if (b.classList.contains("ng-sbbtn")) {
      const box = b.nextElementSibling, open = box.hidden;
      box.hidden = !open; b.setAttribute("aria-expanded", String(open));
      if (open) showBoard(box, opts.t, opts.lv, "week");
    }
    else if (b.dataset.tab) showBoard(b.closest(".ng-sb"), opts.t, opts.lv, b.dataset.tab);
  }
  function remember() { saved = load(); saved.t = opts.t; saved.lv = opts.lv; save(saved); }
  function redraw() {
    const root = document.getElementById("app");
    root.innerHTML = setupHTML();
    mount(root);
    const sel = root.querySelector('.ng-opt[aria-pressed="true"]');
    if (sel && document.activeElement === document.body) sel.focus({ preventScroll: true });
  }

  function start() {
    const root = document.getElementById("app");
    root.innerHTML = playHTML();
    const el = root.querySelector(".ng-play");
    const g = game = { el, score: 0, missed: [], q: null, wrong: false, end: 0, timer: 0, done: false };
    const input = el.querySelector(".ng-ans"), qbox = el.querySelector(".ng-q");
    window.scrollTo(0, 0);
    // 3, 2, 1 then go.
    let n = 3;
    const tick = () => {
      if (game !== g) return;
      n--;
      if (n > 0) { qbox.innerHTML = `<span class="ng-count">${n}</span>`; g.timer = setTimeout(tick, 650); return; }
      input.disabled = false; el.querySelector(".ng-skip").disabled = false;
      if (!touch()) input.focus();
      g.end = performance.now() + opts.t * 1000;
      g.token = sb.on === false ? Promise.resolve(null) : api("start", { t: opts.t, lv: opts.lv }).then(j => j && j.token).catch(() => null);
      next();
      g.timer = setInterval(clock, 100);
    };
    g.timer = setTimeout(tick, 650);

    input.addEventListener("input", () => check(false));
    input.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); check(true); } });
    el.querySelector(".ng-skip").addEventListener("click", () => { if (g.done || !g.q) return; g.missed.push({ q: g.q, why: "skipped" }); next(); if (!touch()) input.focus(); });
    const pad = el.querySelector(".ng-pad");
    if (pad) pad.addEventListener("click", e => {
      const k = e.target.closest("button");
      if (!k || input.disabled) return;
      const v = k.dataset.k;
      if (v === "del") input.value = input.value.slice(0, -1);
      else if (v === "space") { if (input.value && !input.value.endsWith(" ")) input.value += " "; }
      else input.value += v === MINUS ? "-" : v;
      check(false);
    });
    // A tap on the keypad must not open the phone keyboard.
    if (pad) pad.addEventListener("pointerdown", e => e.preventDefault());
  }

  function next() {
    const g = game, input = g.el.querySelector(".ng-ans");
    g.q = make(opts.lv, g.q);
    g.wrong = false;
    g.el.querySelector(".ng-q").innerHTML = `<span class="ng-sum in">${g.q.text} =</span>`;
    input.value = "";
    input.classList.remove("bad");
  }

  function check(entered) {
    const g = game;
    if (!g || g.done || !g.q) return;
    const input = g.el.querySelector(".ng-ans");
    input.classList.remove("bad");
    if (right(input.value, g.q)) {
      g.score++;
      if (g.wrong) g.missed.push({ q: g.q, why: g.wrong });
      g.el.querySelector(".ng-score b").textContent = g.score;
      const s = g.el.querySelector(".ng-score");
      s.classList.remove("pop"); void s.offsetWidth; s.classList.add("pop");
      const ok = document.createElement("span"); ok.className = "ng-tick"; ok.textContent = "\u2713";
      g.el.querySelector(".ng-in").appendChild(ok); setTimeout(() => ok.remove(), 600);
      next();
      return;
    }
    if (entered && input.value.trim()) {
      g.wrong = g.wrong || input.value.trim();
      void input.offsetWidth; input.classList.add("bad");
    }
  }

  function clock() {
    const g = game;
    if (!g || g.done) return;
    if (!document.body.contains(g.el)) { stop(); return; }
    const left = (g.end - performance.now()) / 1000;
    g.el.querySelector(".ng-time").textContent = fmtTime(left);
    g.el.querySelector(".ng-fill").style.transform = `scaleX(${Math.max(0, left / opts.t)})`;
    g.el.classList.toggle("late", left <= 5);
    if (left <= 0) finish();
  }

  function stop() { if (game) { clearTimeout(game.timer); clearInterval(game.timer); game.done = true; game = null; } }

  function finish() {
    const g = game;
    stop();
    saved = load();
    saved.best = saved.best || {};
    const k = opts.t + opts.lv, old = saved.best[k] || 0, isBest = g.score > old;
    if (isBest) { saved.best[k] = g.score; save(saved); }
    const lvName = LEVELS.find(l => l[0] === opts.lv)[1], tName = TIMES.find(t => t[0] === opts.t)[1];
    const root = document.getElementById("app");
    if (!document.body.contains(g.el)) return;
    root.innerHTML = `
      <div class="ng ng-end">
        <p class="ng-up">Time's up!</p>
        <p class="ng-big">${g.score}</p>
        <p class="ng-sub">${g.score === 1 ? "question" : "questions"} right &middot; ${lvName}, ${tName}</p>
        <p class="ng-rec${isBest && g.score ? " new" : ""}">${isBest && g.score ? (old ? `New best! Your old best was ${old}.` : "That's your first best score.") : `Your best: ${old}`}</p>
        <div class="ng-btns"><button type="button" class="btn main ng-again">Play again</button><button type="button" class="btn ng-change">Change level</button></div>
        <div class="ng-sb" hidden></div>
        ${g.missed.length ? `<h2 class="ng-h">Look at these again</h2>
          <ul class="ng-miss">${g.missed.map(m => `<li><span class="ng-sum">${m.q.text} = <b>${showAns(m.q)}</b></span><small>${m.why === "skipped" ? "skipped" : "you first typed " + String(m.why).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</small></li>`).join("")}</ul>` : ""}
      </div>`;
    root.querySelector(".ng-again").addEventListener("click", start);
    root.querySelector(".ng-change").addEventListener("click", redraw);
    root.querySelector(".ng-again").focus({ preventScroll: true });
    const big = root.querySelector(".ng-big"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!calm && g.score > 1) { let v = 0; big.textContent = 0; const step = () => { if (!document.body.contains(big)) return; v++; big.textContent = v; if (v < g.score) setTimeout(step, Math.min(80, 900 / g.score)); }; setTimeout(step, 250); }
    if (!calm && isBest && g.score) confetti(root.querySelector(".ng-end"));
    endBoard(root.querySelector(".ng-sb"), g, opts.t, opts.lv);
  }

  /* ---------- Scoreboard (Cloudflare function + database; see functions/api/numeracy) ---------- */
  // Students give 2-letter initials and their form class only. Hidden if the server side is not set up.
  const sb = { on: null };
  const API = "/api/numeracy/";
  const api = (path, body) => fetch(API + path, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : {})
    .then(r => r.json().catch(() => ({})).then(j => { if (r.status === 503 || r.status === 404) sb.on = false; return r.ok ? j : Object.assign({ failed: true }, j); }));
  const escH = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const me = () => (load().me || {});
  const tabs = tab => `<div class="ng-tabs" role="tablist">${[["week", "This week"], ["all", "All time"]].map(([k, n]) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${tab === k}">${n}</button>`).join("")}</div>`;
  function list(rows, tab, hi) {
    if (!rows.length) return `<p class="ng-empty">No scores yet${tab === "week" ? " this week" : ""}. Be the first!</p>`;
    return `<ol class="ng-rows">${rows.map((r, i) => `<li class="${hi && r.ini === hi.ini && r.cls === hi.cls ? "me" : ""}" style="animation-delay:${i * 50}ms"><span class="ng-rank">${["&#129351;", "&#129352;", "&#129353;"][i] || i + 1}</span><span class="ng-who">${escH(r.ini)} <small>${escH(r.cls)}</small></span><b>${r.score}</b></li>`).join("")}</ol>`;
  }
  function showBoard(box, t, lv, tab, data, hi) {
    const lvName = LEVELS.find(l => l[0] === lv)[1], tName = TIMES.find(x => x[0] === t)[1];
    const draw = d => {
      box.innerHTML = `<div class="ng-sbhead"><h2 class="ng-h">Scoreboard</h2><span>${lvName}, ${tName}</span></div>${tabs(tab)}${list(d[tab] || [], tab, hi || me())}<p class="ng-small">Week starts on Monday. Each student shows once, with their best score.</p>`;
      box._data = d;
      box.onclick = e => { const b = e.target.closest("[data-tab]"); if (b) { e.stopPropagation(); tab = b.dataset.tab; draw(box._data); } };
    };
    if (data) return draw(data);
    box.innerHTML = `<p class="ng-empty">Loading the scoreboard&hellip;</p>`;
    api(`scores?t=${t}&lv=${lv}`).then(d => { if (d.failed) { box.innerHTML = `<p class="ng-empty">The scoreboard isn't available right now.</p>`; return; } draw(d); })
      .catch(() => { box.innerHTML = `<p class="ng-empty">The scoreboard isn't available right now.</p>`; });
  }
  async function endBoard(box, g, t, lv) {
    if (!box || sb.on === false) return;
    const token = g.score > 0 && g.token ? await g.token : null;
    if (!document.body.contains(box) || sb.on === false) return;
    box.hidden = false;
    const form = document.createElement("form");
    form.className = "ng-form";
    const m = me();
    if (token) {
      form.innerHTML = `<p class="ng-formh">Put your score on the scoreboard</p>
        <div class="ng-fields">
          <label>Initials<input name="ini" maxlength="2" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="AB" value="${escH(m.ini || "")}"></label>
          <label>Class<input name="cls" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="8X" value="${escH(m.cls || "")}"></label>
          <button class="btn main" type="submit">Add my score</button>
        </div>
        <p class="ng-err" aria-live="polite"></p>`;
      box.before(form);
      ["ini", "cls"].forEach(n => form[n].addEventListener("input", () => {
        const v = form[n].value.toUpperCase().replace(n === "ini" ? /[^A-Z]/g : /[^A-Z0-9]/g, "");
        if (v !== form[n].value) form[n].value = v;
        form.querySelector(".ng-err").textContent = "";
      }));
      form.addEventListener("submit", async e => {
        e.preventDefault();
        const ini = form.ini.value, cls = form.cls.value, err = form.querySelector(".ng-err");
        if (!/^[A-Z]{2}$/.test(ini)) { err.textContent = "Initials must be 2 letters, like AB."; form.ini.focus(); return; }
        if (!/^(7|8|9|10|11|12|13)[A-Z][A-Z0-9]{0,2}$/.test(cls)) { err.textContent = "Class should look like 8X or 10B."; form.cls.focus(); return; }
        form.querySelector("button").disabled = true;
        const r = await api("scores", { token, score: g.score, ini, cls }).catch(() => ({ failed: true, error: "Couldn't connect. Try again." }));
        if (r.failed) { err.textContent = r.error || "Couldn't save. Try again."; form.querySelector("button").disabled = false; if (r.field && form[r.field]) form[r.field].focus(); return; }
        const s = load(); s.me = { ini, cls }; save(s); saved = s;
        form.innerHTML = `<p class="ng-added">&#10003; Added to the scoreboard!</p>`;
        showBoard(box, t, lv, "week", r, { ini, cls });
      });
    }
    showBoard(box, t, lv, "week");
  }
  // Find out once whether the scoreboard is switched on, then show its button on the setup page.
  function probe() {
    if (sb.on !== null) return;
    api(`scores?t=30&lv=easy`).then(d => {
      sb.on = !d.failed;
      const go = document.querySelector(".ng .ng-go");
      if (sb.on && go && !document.querySelector(".ng-sbbtn")) go.insertAdjacentHTML("afterend", `<button type="button" class="btn ng-sbbtn" aria-expanded="false">&#127942; Scoreboard</button><div class="ng-sb" hidden></div>`);
    }).catch(() => { sb.on = false; });
  }

  function confetti(box) {
    const cols = ["#1d4ed8", "#fde65a", "#15803d", "#60a5fa", "#f97316"];
    for (let i = 0; i < 40; i++) {
      const c = document.createElement("i"); c.className = "ng-bit";
      c.style.cssText = `left:${rnd(5, 95)}%;background:${pick(cols)};--dx:${rnd(-60, 60)}px;--r:${rnd(180, 720)}deg;animation-delay:${rnd(0, 400)}ms;animation-duration:${rnd(1100, 1800)}ms`;
      box.appendChild(c); setTimeout(() => c.remove(), 2400);
    }
  }

  window.NUM = {
    page: () => { stop(); return setupHTML(); },
    mount,
    stop,
    // For checking: NUM._test.make("hard") and NUM._test.right("3/4", q).
    _test: { make, right, parse, current: () => game && game.q }
  };
})();
