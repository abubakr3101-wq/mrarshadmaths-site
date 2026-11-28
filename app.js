// Mr. Arshad Maths: page rendering and navigation.
// Pages are hash routes: #home, #ks3, #y7/#y8/#y9, #y7-<lesson>, #igcse, #igcse-<lesson>, #ial, #ial-p1/#ial-p2.
// A lesson shows one topic at a time (Learn), then one question at a time (Practice).

const YEARS = { 7: window.Y7 || [], 8: window.Y8 || [], 9: window.Y9 || [] };
const IGCSE = window.IGCSE || [];
const IAL = window.IAL || [];
const TERMS = ["Autumn", "Spring", "Summer"];
const app = document.getElementById("app");

const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

// Escape HTML, then {{a,b}} -> column vector and {a/b} -> stacked fraction.
function fmt(s) {
  s = String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  s = s.replace(/\{\{([^{},]+),([^{}]+)\}\}/g, '<span class="vec"><span>$1</span><span>$2</span></span>');
  s = s.replace(/\{([^{}\/]+)\/([^{}]+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>');
  return s;
}

const choice = (href, title, sub) => `<a class="choice" href="${href}"><span>${title}${sub ? `<small>${sub}</small>` : ""}</span><span class="arrow" aria-hidden="true">&rarr;</span></a>`;
const soon = (title) => `<div class="choice off"><span>${title}<small>Coming soon</small></span></div>`;

/* ---------- Simple pages ---------- */
function home() {
  return `
    <h1>Pick your level</h1>
    <p class="lede">Notes and practice questions for everything we do in class.</p>
    <div class="choices">
      ${choice("#ks3", "KS3", "Years 7 to 9")}
      ${choice("#igcse", "IGCSE", "Years 10 and 11")}
      ${choice("#ial", "IAL", "Years 12 and 13")}
    </div>`;
}

function ks3() {
  return `
    <a class="back" href="#home">&larr; All levels</a>
    <h1>KS3</h1>
    <p class="lede">Pick your year.</p>
    <div class="choices">
      ${[7, 8, 9].map(n => choice("#y" + n, "Year " + n, `${YEARS[n].length} lessons`)).join("")}
    </div>`;
}

function igcse() {
  return `
    <a class="back" href="#home">&larr; All levels</a>
    <h1>IGCSE</h1>
    <p class="lede">More topics are on the way. Here's one to try.</p>
    <div class="choices">${IGCSE.map(L => choice("#igcse-" + L.id, L.title)).join("")}</div>`;
}

function ial() {
  return `
    <a class="back" href="#home">&larr; All levels</a>
    <h1>IAL</h1>
    <p class="lede">Year 12. Past papers and topic papers, each with its mark scheme.</p>
    <div class="choices">${IAL.map(U => choice("#ial-" + U.id, U.name, `${U.past.length} past papers &middot; ${U.topics.length} topic papers`)).join("")}</div>`;
}

/* ---------- IAL unit page: past papers by year, or topic papers ---------- */
let ialTab = (() => { const t = store.get("wo:ialtab"); return t === "topics" ? "topics" : "past"; })();

const pdf = (href, text, main) => `<a class="btn${main ? " main" : ""}" href="${href}" target="_blank" rel="noopener">${text}</a>`;
const paperRow = (name, P, cls) => `<div class="paper${cls ? " " + cls : ""}"><span class="paper-name">${name.replace(/ \((Paper \w)\)/, "<small>$1</small>")}</span><span class="paper-btns">${pdf(P.qp, "Paper", true)}${pdf(P.ms, "Mark scheme")}</span></div>`;

function ialUnit(U) {
  let body;
  if (ialTab === "past") {
    const years = [...new Set(U.past.map(P => P.year))];
    body = years.map(y => `
      <h2 class="yr">${y === 2018 ? "Sample paper" : y}</h2>
      ${U.past.filter(P => P.year === y).map(P => paperRow(P.label.replace(" " + y, ""), P)).join("")}`).join("");
  } else {
    body = U.topics.map((T, i) => paperRow(`${i + 1}. ${T.name}`, T, "topic")).join("");
  }
  return `
    <a class="back" href="#ial">&larr; IAL</a>
    <h1>${U.name}</h1>
    <p class="lede">Edexcel ${U.code}. Tap a paper to open it.</p>
    <div class="tabs" role="tablist" aria-label="Paper type">
      <button role="tab" class="ialtab" data-tab="past" aria-selected="${ialTab === "past"}">Past papers</button>
      <button role="tab" class="ialtab" data-tab="topics" aria-selected="${ialTab === "topics"}">Topic papers</button>
    </div>
    <div class="papers">${body}</div>`;
}

/* ---------- Year pages ---------- */
let y9Term = (() => { const t = store.get("wo:term"); return TERMS.includes(t) ? t : "Autumn"; })();

function gotCount(key) { return Object.values(store.get(key) || {}).filter(v => v === "got").length; }

function yearPage(y) {
  const lessons = YEARS[y].filter(L => L.term === y9Term).map(L => {
    const got = gotCount(`wo:y${y}-` + L.id), n = L.practice.length;
    const tick = got === n ? `<span class="tick">&#10003; Done</span>` : `<span class="arrow" aria-hidden="true">&rarr;</span>`;
    return `<a class="choice" href="#y${y}-${L.id}"><span>${L.title}</span>${tick}</a>`;
  }).join("");
  return `
    <a class="back" href="#ks3">&larr; KS3</a>
    <h1>Year ${y}</h1>
    <div class="tabs" role="tablist" aria-label="Term">
      ${TERMS.map(t => `<button role="tab" class="term" data-term="${t}" aria-selected="${t === y9Term}" id="term-${t}">${t}</button>`).join("")}
    </div>
    <div class="list">${lessons}</div>
    <div class="finder">
      <label for="code">Got a Sparx code?</label>
      <input id="code" type="text" autocomplete="off" spellcheck="false" placeholder="For example U228" maxlength="6">
      <div class="results" aria-live="polite"></div>
    </div>`;
}

function runFinder(input) {
  const box = input.parentElement.querySelector(".results");
  const q = input.value.trim().toUpperCase();
  if (q.length < 4) { box.innerHTML = ""; return; }
  const hits = [];
  [7, 8, 9].forEach(y => YEARS[y].forEach(L => L.topics.forEach((t, i) => { if (t.code === q) hits.push({ y, L, t, i }); })));
  box.innerHTML = hits.length
    ? hits.map(h => `<a class="choice" href="#y${h.y}-${h.L.id}" data-topic="${h.i}"><span>${h.t.name}<small>Year ${h.y} · ${h.L.title}</small></span><span class="arrow" aria-hidden="true">&rarr;</span></a>`).join("")
    : `<p class="none">We couldn't find ${fmt(q)}. Check the code on your homework.</p>`;
}

/* ---------- Lesson (one step at a time) ---------- */
let view = { mode: "learn", i: 0 };

function findLesson(h) {
  const m = h.match(/^y([789])-(.+)$/);
  if (m) { const L = YEARS[m[1]].find(x => x.id === m[2]); if (L) return { L, back: "#y" + m[1], backText: "Year " + m[1], key: "wo:" + h }; }
  if (h.startsWith("igcse-")) { const L = IGCSE.find(x => "igcse-" + x.id === h); if (L) return { L, back: "#igcse", backText: "IGCSE", key: "wo:" + h }; }
  return null;
}

function lesson(ctx) {
  const { L } = ctx;
  let body;
  if (view.mode === "learn") {
    const t = L.topics[view.i], n = L.topics.length, last = view.i === n - 1;
    body = `
      <div class="card">
        <span class="count">Step ${view.i + 1} of ${n}${t.code ? ` · Sparx ${t.code}` : ""}</span>
        <h2>${fmt(t.name)}</h2>
        <p>${fmt(t.text)}</p>
        <div class="working"><span class="lbl">Example</span>${t.ex.map(fmt).join("<br>")}</div>
      </div>
      <div class="nav">
        <button class="btn go" data-mode="learn" data-i="${view.i - 1}" ${view.i === 0 ? "disabled" : ""}>&larr; Back</button>
        ${last
          ? `<button class="btn main go" data-mode="practice" data-i="0">Start the questions &rarr;</button>`
          : `<button class="btn main go" data-mode="learn" data-i="${view.i + 1}">Next &rarr;</button>`}
      </div>`;
  } else {
    const saved = store.get(ctx.key) || {};
    const n = L.practice.length;
    if (view.i >= n) {
      const got = gotCount(ctx.key);
      body = `
        <div class="card done-box">
          <span class="big">${got} / ${n}</span>
          <p>${got === n ? "Brilliant, you got them all." : "Nice work. Have another look at the ones marked Not yet."}</p>
        </div>
        <div class="nav">
          <button class="btn go" data-mode="practice" data-i="0">Try again</button>
          <a class="btn main" href="${ctx.back}">Back to ${ctx.backText}</a>
        </div>`;
    } else {
      const Q = L.practice[view.i];
      body = `
        <div class="card">
          <span class="count">Question ${view.i + 1} of ${n}</span>
          <p class="qtext">${fmt(Q.q)}</p>
          <div><button class="btn reveal" aria-expanded="false" id="reveal">Show answer</button></div>
          <div class="answer" hidden>${fmt(Q.a)}</div>
          <div class="mark-row" hidden>
            <button class="btn got" aria-pressed="${saved[view.i] === "got"}" id="got">I got it</button>
            <button class="btn not" aria-pressed="${saved[view.i] === "not"}" id="not">Not yet</button>
          </div>
        </div>
        <div class="nav">
          <button class="btn go" data-mode="practice" data-i="${view.i - 1}" ${view.i === 0 ? "disabled" : ""}>&larr; Back</button>
          <button class="btn main go" data-mode="practice" data-i="${view.i + 1}">${view.i === n - 1 ? "Finish" : "Next"} &rarr;</button>
        </div>`;
    }
  }
  return `
    <a class="back" href="${ctx.back}">&larr; ${ctx.backText}</a>
    <h1>${L.title}</h1>
    <div class="steps" role="tablist">
      <button role="tab" class="go" data-mode="learn" data-i="0" aria-selected="${view.mode === "learn"}" id="tab-learn">1. Learn</button>
      <button role="tab" class="go" data-mode="practice" data-i="0" aria-selected="${view.mode === "practice"}" id="tab-practice">2. Practise</button>
    </div>
    ${body}`;
}

/* ---------- Routing ---------- */
let current = null;

function render(keepScroll) {
  const h = location.hash.replace("#", "") || "home";
  let html, level = null;
  const ctx = findLesson(h);
  if (ctx) { html = lesson(ctx); level = h.startsWith("y") ? "ks3" : "igcse"; current = ctx; }
  else {
    current = null;
    if (h === "ks3") { html = ks3(); level = "ks3"; }
    else if (/^y[789]$/.test(h)) { html = yearPage(h[1]); level = "ks3"; }
    else if (h === "igcse") { html = igcse(); level = "igcse"; }
    else if (h === "ial") { html = ial(); level = "ial"; }
    else if (h.startsWith("ial-") && IAL.find(U => "ial-" + U.id === h)) { html = ialUnit(IAL.find(U => "ial-" + U.id === h)); level = "ial"; }
    else html = home();
  }
  app.innerHTML = html;
  document.querySelectorAll("header nav a").forEach(a => {
    if (a.dataset.l === level) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  if (!keepScroll) window.scrollTo(0, 0);
}

window.addEventListener("hashchange", () => { view = { mode: "learn", i: pendingTopic ?? 0 }; pendingTopic = null; render(); });
let pendingTopic = null;

app.addEventListener("input", e => { if (e.target.id === "code") runFinder(e.target); });

app.addEventListener("click", e => {
  const hit = e.target.closest(".results a");
  if (hit) { pendingTopic = +hit.dataset.topic; return; }

  const tab = e.target.closest("button.ialtab");
  if (tab) { ialTab = tab.dataset.tab; store.set("wo:ialtab", ialTab); render(true); return; }

  const term = e.target.closest("button.term");
  if (term) { y9Term = term.dataset.term; store.set("wo:term", y9Term); render(true); return; }

  const go = e.target.closest(".go");
  if (go && current) { view = { mode: go.dataset.mode, i: Math.max(0, +go.dataset.i) }; render(true); app.querySelector(".steps").scrollIntoView({ block: "nearest" }); return; }

  const btn = e.target.closest(".card .btn");
  if (!btn || !current) return;
  const card = btn.closest(".card");
  if (btn.classList.contains("reveal")) {
    card.querySelector(".answer").hidden = false;
    card.querySelector(".mark-row").hidden = false;
    btn.parentElement.hidden = true;
    return;
  }
  const saved = store.get(current.key) || {};
  const val = btn.classList.contains("got") ? "got" : "not";
  saved[view.i] = saved[view.i] === val ? "" : val;
  store.set(current.key, saved);
  card.querySelector(".got").setAttribute("aria-pressed", String(saved[view.i] === "got"));
  card.querySelector(".not").setAttribute("aria-pressed", String(saved[view.i] === "not"));
});

render();
