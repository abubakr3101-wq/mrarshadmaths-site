// Mr. Arshad Maths: page rendering and navigation.
// Pages are hash routes: #home, #ks3, #y7/#y8/#y9, #y7-<lesson>, #y8a (Year 8 Accelerated), #y8a-<topic>(/sheet|/answers), #igcse, #igcse-<lesson>, #papers (all past papers by subject), #igcse-past(-<series>), #igcse-topics, #igcse-problem, #ial, #ial-p1/#ial-p2 (+ /past, /topics, /notes tabs), #ial-p1/<chapter>-<section> (notes), #numeracy (timed game, numeracy.js).
// A lesson shows one topic at a time (Learn), then one question at a time (Practice).

const YEARS = { 7: window.Y7 || [], 8: window.Y8 || [], 9: window.Y9 || [] };
const IGP = window.IGCSE_PAPERS || { past: [], topics: [], problem: [] };
const IAL = window.IAL || [];
const NOTES = window.NOTES || {};
const TESTS = window.TESTS || {};
const PRACTICE = window.PRACTICE || {};
const Y8A = window.Y8A || [];
const STRETCH = window.STRETCH || {};
const TERMS = ["Autumn", "Spring", "Summer"];
const app = document.getElementById("app");

const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

// Escape HTML, then {{a,b}} -> column vector and {a/b} -> stacked fraction.
function fmt(s) {
  s = String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  s = roots(s);
  // ^{−2/3} -> a power written out in full, e.g. 8^{−2/3}.
  s = s.replace(/\^\{([^{}]+)\}/g, "<sup>$1</sup>");
  // _{h→0} -> a subscript, e.g. lim_{h→0}.
  s = s.replace(/_\{([^{}]+)\}/g, "<sub>$1</sub>");
  s = s.replace(/\{\{([^{},]+),([^{}]+)\}\}/g, '<span class="vec"><span>$1</span><span>$2</span></span>');
  s = s.replace(/\{([^{}\/]+)\/([^{}]+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>');
  s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  // [[AB]] -> AB with an arrow above it (the vector from A to B).
  s = s.replace(/\[\[([A-Z]{2})\]\]/g, '<span class="ab">$1</span>');
  s = s.replace(/~([^~]+)~/g, '<span class="nw">$1</span>');
  // An empty answer box.
  s = s.replace(/□/g, '<span class="bx"></span>');
  // Recurring decimals: a digit followed by a combining dot (U+0307) gets a drawn dot above it.
  s = s.replace(/([0-9])\u0307/g, '<span class="rd">$1</span>');
  // Unicode superscripts (10⁻³, x², 10ⁿ) → <sup> so they render the same size in every font.
  const SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "−", "⁺": "+", "ⁿ": "n", "ᵐ": "m", "ᵇ": "b", "ˣ": "x" };
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᵐᵇˣ]+/g, m => `<sup>${[...m].map(c => SUP[c]).join("")}</sup>`);
  s = s.replace(/\u0001/g, '<span class="rt" role="text"><svg class="rs" viewBox="0 0 10 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0.5 14.5 L3 13 L6 23 L9.6 0.8 L10 0.8" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg><span class="sr">√</span><span class="rad">').replace(/\u0002/g, "</span></span>");
  // [tally:7] -> drawn tally marks in gates of five. [tally:7!] -> seven single lines with no gates.
  s = s.replace(/\[tally:(\d+)(!?)\]/g, (m, n, raw) => tallyMarks(+n, !!raw));
  return s;
}
window.fmtMaths = s => fmt(s);
// Square roots get a bar over the whole of what is inside: √(3x + 1) and √{a/b} lose their brackets and
// get the bar instead; √49, √2.5 and √x get a bar over the number or letter. Marked with \u0001…\u0002 here,
// turned into HTML at the end of fmt().
function roots(s) {
  let out = "", i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === "√" && (s[i + 1] === "(" || s[i + 1] === "{")) {
      const open = s[i + 1], close = open === "(" ? ")" : "}";
      let d = 0, j = i + 1;
      for (; j < s.length; j++) { if (s[j] === open) d++; else if (s[j] === close && --d === 0) break; }
      if (j < s.length) {
        const inner = s.slice(i + 2, j);
        out += "\u0001" + roots(open === "{" ? "{" + inner + "}" : inner) + "\u0002";
        i = j + 1; continue;
      }
    }
    if (c === "√") {
      const m = s.slice(i + 1).match(/^(\d+(?:\.\d+)?(?:\.\.\.|…)?|[a-zA-Z](?![a-zA-Z]))/);
      if (m) { out += "\u0001" + m[0] + "\u0002"; i += 1 + m[0].length; continue; }
    }
    out += c; i++;
  }
  return out;
}
function tallyMarks(n, raw) {
  let x = 2, d = "";
  const groups = raw ? 0 : Math.floor(n / 5), rest = raw ? n : n % 5;
  for (let g = 0; g < groups; g++) { for (let i = 0; i < 4; i++) d += `M${x + i * 6},3V19`; d += `M${x - 3},16L${x + 21},6`; x += 34; }
  for (let i = 0; i < rest; i++) d += `M${x + i * 6},3V19`;
  const w = rest ? x + (rest - 1) * 6 + 4 : Math.max(x - 10, 4);
  return `<svg class="tally" viewBox="0 0 ${w} 22" width="${w}" height="22" role="img" aria-label="${n} tally marks"><path d="${d}" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>`;
}

const choice = (href, title, sub) => `<a class="choice" href="${href}"><span>${title}${sub ? `<small>${sub}</small>` : ""}</span><span class="arrow" aria-hidden="true">&rarr;</span></a>`;
// Sparx code badge, e.g. [SPARX M502]. big = the large one at the top of a topic page.
const sparx = (code, big) => code ? `<span class="sparx${big ? " big" : ""}"><small>Sparx</small>${code}</span>` : "";
const finderBox = () => `
    <div class="finder">
      <label for="code">Got a Sparx code? Type it here</label>
      <input id="code" type="text" autocomplete="off" spellcheck="false" placeholder="For example M502" maxlength="6">
      <div class="results" aria-live="polite"></div>
    </div>`;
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
    </div>
    <a class="pp-home" href="#papers"><span class="pp-ico" aria-hidden="true">${ppIcon}</span><span>Past papers<small>IGCSE and IAL: every exam session, each paper with its mark scheme</small></span><span class="arrow" aria-hidden="true">&rarr;</span></a>
    ${window.NUM ? `<a class="ng-home" href="#numeracy"><span class="ng-ico" aria-hidden="true">&#9201;</span><span>Quick-fire numeracy<small>Beat the clock: 30 seconds or 1 minute</small></span><span class="arrow" aria-hidden="true">&rarr;</span></a>` : ""}
    ${window.QOTD ? QOTD.card() : ""}`;
}

function ks3() {
  return `
    <a class="back" href="#home">&larr; All levels</a>
    <h1>KS3</h1>
    <p class="lede">Pick your year.</p>
    <div class="choices">
      ${[7, 8].map(n => choice("#y" + n, "Year " + n, `${YEARS[n].length} lessons`)).join("")}
      ${Y8A.length ? choice("#y8a", "Year 8 Accelerated", "Top set: stretch and challenge") : ""}
      ${choice("#y9", "Year 9", `${YEARS[9].length} lessons`)}
    </div>${finderBox()}`;
}

function igcse() {
  return `
    <a class="back" href="#home">&larr; All levels</a>
    <h1>IGCSE</h1>
    <p class="lede">Practice questions by grade, plus past papers, topic papers and problem-solving papers, each with its mark scheme.</p>
    <div class="choices">
      ${window.IGX && Object.keys(window.IGPRAC || {}).length ? choice("#igcse-practice", "Grade practice", "Pick your target grade, 5 to 9") : ""}
      ${choice("#igcse-past", "Past papers", ppSub(ppSubjects()[0]))}
      ${IGP.topics.length ? choice("#igcse-topics", "Topic papers", `${IGP.topics.length} papers`) : soon("Topic papers")}
      ${choice("#igcse-problem", "Problem solving", `${IGP.problem.length} papers`)}
    </div>`;
}

/* ---------- Past papers archive ----------
   Laid out the way PaperLords lays out its archive: level -> subject cards (name, code, years, paper count)
   -> a subject page listing every exam session, newest first, each with its papers and mark schemes side by side. */
const ppIcon = `<svg viewBox="0 0 32 32" width="30" height="30"><path d="M8 3h12l6 6v20H8z" fill="#fff" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M20 3v6h6M12 15h10M12 20h10M12 25h6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const MONTH = { jan: "January", may: "May", jun: "June", oct: "October", nov: "November" };
// Every subject as { lvl, name, code, href, tabHref(tab), sessions: [{ id, name, year, rows: [{ label, qp, ms }] }] }.
function ppSubjects() {
  const subs = [{
    lvl: "igcse", name: "Mathematics A", code: "4MA1", tier: "Higher tier", href: "#igcse-past",
    sessions: IGP.past.map(s => ({ id: s.id, name: s.name, year: +s.id.slice(0, 4), rows: s.papers }))
  }];
  IAL.forEach(U => {
    const sessions = [];
    U.past.forEach(P => {
      const name = P.label.replace(/\s*\(.*\)$/, ""), variant = (P.label.match(/\((Paper \w)\)/) || [])[1];
      let S = sessions.find(x => x.name === name);
      if (!S) sessions.push(S = { id: U.id + "-" + name.toLowerCase().replace(/\s+/g, "-"), name, year: P.year, rows: [] });
      S.rows.push({ label: variant || U.code, qp: P.qp, ms: P.ms });
    });
    subs.push({ lvl: "ial", name: U.name, code: U.code, href: "#ial-" + U.id + "/past", sessions, U });
  });
  return subs;
}
const ppCount = S => S.sessions.reduce((n, s) => n + s.rows.length, 0);
function ppYears(S) {
  const ys = S.sessions.filter(s => !/specimen/i.test(s.name)).map(s => s.year);
  return ys.length ? `${Math.min(...ys)}&ndash;${Math.max(...ys)}` : "";
}
const ppSub = S => [ppYears(S), `${S.sessions.length} sessions`, `${ppCount(S)} papers`].filter(Boolean).join(" &middot; ");

// #papers: every subject, grouped by level.
function papersHub() {
  const subs = ppSubjects();
  const group = (lvl, title) => `<h2 class="pp-lvl">${title}</h2>
    <div class="choices pp-subjects">${subs.filter(S => S.lvl === lvl).map(S => choice(S.href, `${S.name} <span class="pp-code">(${S.code})</span>`, ppSub(S))).join("")}</div>`;
  return `
    <a class="back" href="#home">&larr; All levels</a>
    <h1>Past papers</h1>
    <p class="lede">Pick your subject to see every exam session. Each paper sits next to its mark scheme.</p>
    ${group("igcse", "Edexcel International GCSE")}
    ${group("ial", "Edexcel International A Level")}`;
}

// Every session of a subject, newest first, under year headings. Each session is one card.
function ppSessions(S) {
  const years = [...new Set(S.sessions.map(s => s.year))];
  return years.map(y => {
    // Within a year, sessions run in calendar order: January, May/June, October/November.
    const mo = s => ["jan", "may", "jun", "oct", "nov"].findIndex(m => s.name.toLowerCase().startsWith(MONTH[m].toLowerCase()));
    const ss = S.sessions.filter(s => s.year === y).sort((a, b) => mo(a) - mo(b));
    const spec = ss.every(s => /specimen/i.test(s.name));
    return `<h2 class="yr" id="y-${S.U ? S.U.id : S.lvl}-${spec ? "spec" : y}">${spec ? "Sample paper" : y}</h2>
    <div class="sessions">${ss.map(s => `
      <section class="session" id="s-${s.id}">
        <h3>${s.name}<small>${s.rows.length} paper${s.rows.length > 1 ? "s" : ""}</small></h3>
        ${s.rows.map(P => `<div class="srow"><span class="srow-name">${P.label}</span><span class="paper-btns">${pdf(P.qp, "Paper", true)}${pdf(P.ms, "Mark scheme")}</span></div>`).join("")}
      </section>`).join("")}</div>`;
  }).join("");
}

// IGCSE subject page: Past papers / Topic papers / Problem solving tabs (each its own address).
function igcsePapers(h) {
  const S = ppSubjects()[0];
  const tab = h === "igcse-topics" && IGP.topics.length ? "topics" : h === "igcse-problem" ? "problem" : "past";
  if (tab === "past" && h !== "igcse-past" && !IGP.past.some(x => "igcse-past-" + x.id === h)) return "";
  const t = (k, href, label) => `<a role="tab" class="ptab" href="${href}" aria-selected="${tab === k}">${label}</a>`;
  const body = tab === "past" ? ppSessions(S)
    : `<div class="papers">${(tab === "topics" ? IGP.topics : IGP.problem).map(P => paperRow(P.label, P, tab === "topics" ? "topic" : "")).join("")}</div>`;
  return `
    <a class="back" href="#igcse">&larr; IGCSE</a>
    <h1>Mathematics A <span class="pp-code">(4MA1)</span></h1>
    <p class="lede">Edexcel International GCSE, Higher tier. ${tab === "past" ? ppSub(S) + "." : "Tap a paper to open it."}</p>
    <div class="tabs" role="tablist" aria-label="Paper type">
      ${t("past", "#igcse-past", "Past papers")}${IGP.topics.length ? t("topics", "#igcse-topics", "Topic papers") : ""}${t("problem", "#igcse-problem", "Problem solving")}
    </div>
    ${body}`;
}

function ial() {
  const sub = U => [(IALNOTES[U.id] || []).length ? "Notes" : "", `${U.past.length} past papers`, `${U.topics.length} topic papers`].filter(Boolean).join(" &middot; ");
  return `
    <a class="back" href="#home">&larr; All levels</a>
    <h1>IAL</h1>
    <p class="lede">Year 12. Notes, past papers and topic papers, each with its mark scheme.</p>
    <div class="choices">${IAL.map(U => choice("#ial-" + U.id, U.name, sub(U))).join("")}</div>`;
}

/* ---------- IAL unit page: notes by chapter, past papers by year, or topic papers ---------- */
// Notes live in content/ial-notes/<unit>/: IALNOTES[unit] = chapters [{ n, title, secs: [{ id: "1.1", title, notes: [blocks] }] }].
const IALNOTES = window.IALNOTES || {};
let ialTab = (() => { const t = store.get("wo:ialtab"); return ["topics", "notes"].includes(t) ? t : "past"; })();

const pdf = (href, text, main) => `<a class="btn${main ? " main" : ""}" href="${href}" target="_blank" rel="noopener">${text}</a>`;
const paperRow = (name, P, cls) => `<div class="paper${cls ? " " + cls : ""}"><span class="paper-name">${name.replace(/ \((Paper \w)\)/, "<small>$1</small>")}</span><span class="paper-btns">${pdf(P.qp, "Paper", true)}${pdf(P.ms, "Mark scheme")}</span></div>`;
const ialSecHref = (U, S) => `#ial-${U.id}/${S.id.replace(".", "-")}`;

function ialUnit(U) {
  const CH = IALNOTES[U.id] || [];
  const tab = ialTab === "notes" && !CH.length ? "past" : ialTab;
  let body;
  if (tab === "notes") {
    body = CH.map(C => `
      <h2 class="ch">${C.n}. ${fmt(C.title)}</h2>
      <div class="list ch-list">${C.secs.map(S => choice(ialSecHref(U, S), `${S.id} ${fmt(S.title)}`)).join("")}</div>`).join("");
  } else if (tab === "past") {
    body = ppSessions(ppSubjects().find(S => S.U === U));
  } else {
    body = `<div class="papers">${U.topics.map((T, i) => paperRow(`${i + 1}. ${T.name}`, T, "topic").replace('<div class="paper', `<div id="t-${U.id}-${i + 1}" class="paper`)).join("")}</div>`;
  }
  const t = (k, label) => `<a role="tab" class="ptab" href="#ial-${U.id}/${k}" aria-selected="${tab === k}">${label}</a>`;
  return `
    <a class="back" href="#ial">&larr; IAL</a>
    <h1>${U.name} <span class="pp-code">(${U.code})</span></h1>
    <p class="lede">Edexcel International A Level, ${U.code}. ${tab === "notes" ? "Notes for every chapter, with worked examples." : tab === "past" ? ppSub(ppSubjects().find(S => S.U === U)) + "." : "Tap a paper to open it."}</p>
    <div class="tabs" role="tablist" aria-label="Paper type">
      ${CH.length ? t("notes", "Notes") : ""}${t("past", "Past papers")}${t("topics", "Topic papers")}
    </div>
    ${body}`;
}

// One section of notes: #ial-p1/1-1
function ialNote(U, sub) {
  const CH = IALNOTES[U.id] || [], all = [];
  CH.forEach(C => C.secs.forEach(S => all.push({ C, S })));
  const i = all.findIndex(x => x.S.id === sub.replace("-", "."));
  if (i < 0) return "";
  const { C, S } = all[i], prev = all[i - 1], next = all[i + 1];
  const T = U.topics[C.n - 1], last = !next || next.C !== C;
  const btn = (x, cls, arrowL) => `<a class="btn${cls}" href="${ialSecHref(U, x.S)}">${arrowL ? "&larr; " : ""}${x.S.id} ${fmt(x.S.title)}${arrowL ? "" : " &rarr;"}</a>`;
  return `
    <a class="back" href="#ial-${U.id}">&larr; ${U.name}</a>
    <div class="topic-meta"><span class="count">Chapter ${C.n} &middot; ${fmt(C.title)}</span></div>
    <h1 class="topic-h">${S.id} ${fmt(S.title)}</h1>
    <article class="card notes">${S.notes.map(block).join("")}</article>
    ${last && T ? `<div class="list quiz-link">${choice(T.qp, `Topic paper: ${T.name}`, "Real exam questions on this chapter, with a mark scheme").replace('class="choice"', 'class="choice" target="_blank" rel="noopener"')}</div>` : ""}
    <div class="nav">${prev ? btn(prev, "", true) : `<a class="btn" href="#ial-${U.id}">&larr; ${U.name}</a>`}${next ? btn(next, " main") : ""}</div>`;
}

/* ---------- Year pages ---------- */
let y9Term = (() => { const t = store.get("wo:term"); return TERMS.includes(t) ? t : "Autumn"; })();

function gotCount(key) { return Object.values(store.get(key) || {}).filter(v => v === "got").length; }

function yearPage(y) {
  const lessons = YEARS[y].filter(L => L.term === y9Term).map(L => {
    const got = gotCount(`wo:y${y}-` + L.id), n = L.practice.length;
    const tick = got === n && !PRACTICE[`y${y}-` + L.id] ? `<span class="tick">&#10003; Done</span>` : `<span class="arrow" aria-hidden="true">&rarr;</span>`;
    return `<a class="choice" href="#y${y}-${L.id}"><span>${L.title}<span class="codes">${L.topics.map(t => `<b>${t.code}</b>`).join("")}</span></span>${tick}</a>`;
  }).join("");
  return `
    <a class="back" href="#ks3">&larr; KS3</a>
    <h1>Year ${y}</h1>${finderBox()}
    <div class="tabs" role="tablist" aria-label="Term">
      ${TERMS.map(t => `<button role="tab" class="term" data-term="${t}" aria-selected="${t === y9Term}" id="term-${t}">${t}</button>`).join("")}
    </div>
    <div class="list">${lessons}</div>`;
}

function runFinder(input) {
  const box = input.parentElement.querySelector(".results");
  const q = input.value.trim().toUpperCase();
  if (q.length < 4) { box.innerHTML = ""; return; }
  const hits = [];
  [7, 8, 9].forEach(y => YEARS[y].forEach(L => L.topics.forEach((t, i) => { if (t.code === q) hits.push({ y, L, t, i }); })));
  box.innerHTML = hits.length
    ? hits.map(h => `<a class="choice" href="#y${h.y}-${h.L.id}${NOTES[h.t.code] ? "/" + h.i : ""}" data-topic="${h.i}">${sparx(h.t.code)}<span class="ttl">${fmt(h.t.name)}<small>Year ${h.y} · ${h.L.title}</small></span><span class="arrow" aria-hidden="true">&rarr;</span></a>`).join("")
    : `<p class="none">We couldn't find ${fmt(q)}. Check the code on your homework.</p>`;
}

/* ---------- Year 8 Accelerated: the top set curriculum, with links to everything that fits ---------- */
function y8aPage() {
  const items = Y8A.filter(T => T.term === y9Term).map(T =>
    choice("#y8a-" + T.id, T.title, STRETCH[T.id] ? "Lessons, stretch sheet and IGCSE practice" : "Lessons and IGCSE practice")).join("");
  return `
    <a class="back" href="#ks3">&larr; KS3</a>
    <h1>Year 8 Accelerated</h1>
    <p class="lede">For the top set. Each topic links to the lessons to learn it, a stretch and challenge sheet, and IGCSE exam practice.</p>
    <div class="tabs" role="tablist" aria-label="Term">
      ${TERMS.map(t => `<button role="tab" class="term" data-term="${t}" aria-selected="${t === y9Term}" id="term-${t}">${t}</button>`).join("")}
    </div>
    <div class="list">${items}</div>`;
}

function y8aTopic(h) {
  const [base, sub] = h.split("/"), T = Y8A.find(x => "y8a-" + x.id === base);
  if (!T) return "";
  const S = STRETCH[T.id];
  if (S && (sub === "sheet" || sub === "answers")) {
    const id = "y8a-" + T.id, kind = sub === "sheet" ? "worksheet" : "answers";
    const dl = (window.PDFS || []).includes(id) ? `<a class="btn" href="pdf/${id}-${kind}.pdf" download="${S.title.replace(/[{}~*\/:]/g, "")}${sub === "sheet" ? "" : " - Answers"}.pdf">Download PDF</a>` : "";
    const tabLink = (k, label) => `<a href="#${base}/${k}" aria-current="${sub === k ? "page" : "false"}">${label}</a>`;
    return `
    <a class="back" href="#${base}">&larr; ${T.title}</a>
    <h1 class="topic-h">Stretch and challenge</h1>
    <div class="steps">${tabLink("sheet", "Worksheet")}${tabLink("answers", "Answers")}</div>
    <div class="sheet-tools"><button class="btn print">Print</button>${dl}</div>
    ${paper(sub === "sheet" ? worksheet({ name: S.title }, S) : answerSheet({ name: S.title }, S))}
    <div class="nav">
      <a class="btn" href="#${base}">&larr; ${T.title}</a>
      ${sub === "sheet" ? `<a class="btn main" href="#${base}/answers">Check your answers &rarr;</a>` : `<span></span>`}
    </div>`;
  }
  // Mr Arshad's own notes for one subtopic: #y8a-<topic>/<letter>
  const NT = (window.Y8ANOTES || {})[T.id] || {}, LET = "abcdefghij";
  if (sub && NT[sub] && T.subs) {
    const i = LET.indexOf(sub), n = T.subs.length, has = j => j >= 0 && j < n && NT[LET[j]];
    const prev = has(i - 1) ? `<a class="btn" href="#${base}/${LET[i - 1]}">&larr; ${LET[i - 1].toUpperCase()}. ${fmt(T.subs[i - 1][0])}</a>` : `<a class="btn" href="#${base}">&larr; ${T.title}</a>`;
    const next = has(i + 1) ? `<a class="btn main" href="#${base}/${LET[i + 1]}">${LET[i + 1].toUpperCase()}. ${fmt(T.subs[i + 1][0])} &rarr;</a>` : S ? `<a class="btn main" href="#${base}/sheet">Now try the stretch sheet &rarr;</a>` : "";
    return `
    <a class="back" href="#${base}">&larr; ${T.title}</a>
    <div class="topic-meta"><span class="count">Section ${sub.toUpperCase()} of ${"ABCDEFGHIJ"[n - 1]}</span></div>
    <h1 class="topic-h">${fmt(T.subs[i][0])}</h1>
    <article class="card notes">${NT[sub].map(block).join("")}</article>
    <div class="nav">${prev}${next}</div>`;
  }
  const lessons = T.learn.map(([y, id]) => {
    const L = YEARS[y].find(x => x.id === id);
    return L ? choice(`#y${y}-${id}`, L.title, "Notes, worksheets, practice and test") : "";
  }).join("");
  // Mr Arshad's subtopics, in his order, each with its own notes (content/y8a-notes). No links to the Year 7-9 notes.
  const subs = !T.subs ? "" : `<div class="list">${T.subs.map(([name], i) => NT[LET[i]]
    ? choice(`#y8a-${T.id}/${LET[i]}`, `${"ABCDEFGHIJ"[i]}. ${name}`, "Notes and worked examples")
    : choice(`#y8a-${T.id}/sheet`, `${"ABCDEFGHIJ"[i]}. ${name}`, `Section ${"ABCDEFGHIJ"[i]} of the stretch sheet`)).join("")}</div>`;
  const IGP = window.IGPRAC || {}, PAST = (window.IGPAST || { topics: {} }).topics;
  // With Mr Arshad's subtopics: one cut-down practice set per subtopic (content/igcse/practice/y8a.js).
  const grRange = G => { const g = Object.keys(G).filter(x => G[x].length).map(Number).sort((a, b) => a - b); return !g.length ? "" : g.length === 1 ? `Grade ${g[0]} practice` : `Grades ${g[0]} to ${g[g.length - 1]} practice`; };
  const subPrac = (T.subs || []).map(([name], i) => {
    const id = `y8a-${T.id}-${"abcdefghij"[i]}`, P = IGP[id];
    if (!P) return "";
    const n = (PAST[id] || []).length, gr = grRange(P.grades);
    return choice("#igcse-practice-" + id, `${"ABCDEFGHIJ"[i]}. ${name}`, [gr, n ? `${n} real past paper question${n > 1 ? "s" : ""}` : ""].filter(Boolean).join(", plus "));
  }).join("");
  const igcse = subPrac || T.igcse.filter(id => IGP[id]).map(id => {
    const n = (PAST[id] || []).length;
    return choice("#igcse-practice-" + id, IGP[id].name, `Grades 5 to 9${n ? `, plus ${n} real past paper questions` : ""}`);
  }).join("");
  return `
    <a class="back" href="#y8a">&larr; Year 8 Accelerated</a>
    <h1>${T.title}</h1>
    <p class="lede">${T.term} term. Work down the page: learn it, stretch yourself, then try real exam questions.</p>
    <h2 class="igx-cat">1. Learn it</h2>
    ${subs || (lessons ? `<div class="list">${lessons}</div>` : `<p class="lede">This goes beyond KS3. Start with the stretch sheet, then the IGCSE practice.</p>`)}
    <h2 class="igx-cat">2. Stretch and challenge</h2>
    <div class="list">${S ? choice(`#y8a-${T.id}/sheet`, S.title, T.subs ? `Sections ${T.subs.map((x, i) => "ABCDEFGHIJ"[i]).join(", ")} follow the list above, then an Extension. Full answers included.` : "A harder worksheet, with full answers") : soon("Stretch and challenge sheet")}</div>
    <h2 class="igx-cat">3. Exam practice (IGCSE)</h2>
    <div class="list">${igcse}</div>`;
}

/* ---------- Lesson (one step at a time) ---------- */
let view = { mode: "learn", i: 0 };

function findLesson(h) {
  const [base, a, b] = h.split("/");
  let ctx = null;
  const m = base.match(/^y([789])-(.+)$/);
  if (m) { const L = YEARS[m[1]].find(x => x.id === m[2]); if (L) ctx = { L, back: "#y" + m[1], backText: "Year " + m[1], key: "wo:" + base }; }
  // Opened from a Year 8 Accelerated topic: go back there instead of the Sparx year page.
  if (ctx && accFrom) { const T = Y8A.find(x => "#y8a-" + x.id === accFrom); if (T) { ctx.back = accFrom; ctx.backText = T.title; } }
  if (!ctx) return null;
  ctx.hash = "#" + base;
  ctx.hasNotes = ctx.L.topics.some(t => NOTES[t.code]);
  ctx.id = base;
  if (a === "quiz") ctx.sub = "quiz";
  else if (a === "practice" && PRACTICE[base]) ctx.sub = "practice";
  else if (a === "test" && TESTS[base]) ctx.sub = { test: b === "answers" ? "answers" : "sheet" };
  else if (a !== undefined && NOTES[(ctx.L.topics[+a] || {}).code]) ctx.sub = { i: +a, tab: b || "notes" };
  return ctx;
}

/* ---------- Lesson overview: list of subtopics, each with notes and a worksheet ---------- */
function overview(ctx) {
  const { L } = ctx, n = L.practice.length, got = gotCount(ctx.key);
  const items = L.topics.map((t, i) => NOTES[t.code]
    ? `<a class="choice" href="${ctx.hash}/${i}"><span class="ttl">${sparx(t.code)}<span class="nm">${fmt(t.name)}</span><small>${NOTES[t.code].sheet ? "Notes and worksheet" : "Notes"}</small></span><span class="arrow" aria-hidden="true">&rarr;</span></a>`
    : `<div class="choice off"><span class="ttl">${sparx(t.code)}<span class="nm">${fmt(t.name)}</span><small>Coming soon</small></span></div>`).join("");
  return `
    <a class="back" href="${ctx.back}">&larr; ${ctx.backText}</a>
    <h1>${L.title}</h1>
    ${L.intro ? `<p class="lede">${fmt(L.intro)}</p>` : ""}
    <div class="list">${items}</div>
    <div class="list quiz-link">
      ${PRACTICE[ctx.id] ? `<a class="choice" href="${ctx.hash}/practice"><span>Practice<small>New questions every time, marked straight away</small></span><span class="arrow" aria-hidden="true">&rarr;</span></a>` : ""}
      ${PRACTICE[ctx.id] ? "" : `<a class="choice" href="${ctx.hash}/quiz"><span>Quick quiz<small>${n} questions on the whole lesson</small></span>${got === n ? `<span class="tick">&#10003; Done</span>` : `<span class="arrow" aria-hidden="true">&rarr;</span>`}</a>`}
      ${TESTS[ctx.id] ? `<a class="choice" href="${ctx.hash}/test"><span>End of topic test<small>Every topic in this lesson, plus stretch and challenge</small></span><span class="arrow" aria-hidden="true">&rarr;</span></a>` : ""}
    </div>`;
}

/* ---------- Notes blocks ---------- */
function block(b) {
  if (b.h) return `<h3>${fmt(b.h)}</h3>`;
  if (b.p) return `<p>${fmt(b.p)}</p>`;
  if (b.key) return `<div class="key">${[].concat(b.key).map(k => `<p>${fmt(k)}</p>`).join("")}</div>`;
  if (b.tip) return `<div class="tip"><span class="lbl">Watch out</span>${fmt(b.tip)}</div>`;
  if (b.list) return `<ul>${b.list.map(x => `<li>${fmt(x)}</li>`).join("")}</ul>`;
  if (b.steps) return `<ol class="method">${b.steps.map(x => `<li>${fmt(x)}</li>`).join("")}</ol>`;
  if (b.svg) return `<figure>${b.svg}${b.cap ? `<figcaption>${fmt(b.cap)}</figcaption>` : ""}</figure>`;
  if (b.table) return `<div class="tbl"><table>${b.table.head ? `<thead><tr>${b.table.head.map(c => `<th>${fmt(c)}</th>`).join("")}</tr></thead>` : ""}<tbody>${b.table.rows.map(r => `<tr>${r.map(c => `<td>${fmt(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  if (b.try) return window.YT ? YT.html(b.try) : "";
  if (b.gaps) return window.YT ? YT.html(b.gaps.gaps ? b.gaps : { gaps: b.gaps }) : "";
  if (b.ex) return `<div class="working"><span class="lbl">${b.ex.title || "Worked example"}</span><p class="exq">${fmt(b.ex.q)}</p>${b.ex.table ? block({ table: b.ex.table }) : ""}${b.ex.svg || ""}${(b.ex.w || []).map(fmt).join("<br>")}</div>`;
  return "";
}

// KS3 notes can list Your turn questions in tries: [...]. One goes in straight after each worked example,
// in order (null skips an example); any left over go before the last Watch out tip.
// Short form (N.t, N.g) used across KS3:
//   N.t = [[q, ans, hint, working lines, extra fields], ...]  (null skips a worked example)
//     ans: a number → typed number; "3/4" or "2√5" → exact value; "word|other word" → words;
//          [[label, ans], ...] → several parts; { pick: [choices], i } → tap the right choice; an object with kind → as is.
//   N.g = [[sentences with [?gaps]], word bank, hint] → Fill in the gaps, put before the last Watch out tip.
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const isMixed = t => /\d\s+\d+\s*\/\s*\d/.test(t);
const fracForm0 = (n, raw) => /\d\.\d/.test(raw) ? "Nearly! Give your answer as a fraction." : [...raw.matchAll(/(\d+)\s*\/\s*(\d+)/g)].some(m => gcd(+m[1], +m[2]) > 1) ? "Nearly! Simplify your fraction fully." : null;
// { alg: "8m² + 4m" }: an expression, right if it is equal for every value of its letters and has no more terms than the answer.
const nTerms = t => String(t).replace(/\s/g, "").replace(/^[−-]/, "").split(/[+−-]/).filter(Boolean).length;
function algPart(ans, o) {
  const v = [...new Set(String(ans).match(/[a-z]/g) || [])].join("") || "x";
  return { kind: "fx", ans: String(ans).replace(/²/g, "^2").replace(/³/g, "^3"), v, show: ans, keys: /[⁰¹⁴-⁹⁻^]/.test(ans) ? ["²", "pow"] : /[²³]/.test(ans) ? ["²"] : [], test: (n, raw) => /\(/.test(raw) && !/\(/.test(ans) ? "Nearly! Multiply out the brackets." : nTerms(raw.replace(/^[a-z]\s*=/, "")) > nTerms(ans) ? "Nearly! That's equal, but simplify it fully: collect the like terms." : null, ...o };
}
// A fraction answer must be written like the model answer: a mixed number, or a single (maybe improper) fraction.
const fracFor = (ans, any) => (n, raw) => (any ? (/\d\.\d/.test(raw) ? "Nearly! Give your answer as a fraction." : null) : fracForm0(n, raw)) || (isMixed(ans) && !isMixed(raw) && /\//.test(raw) ? "Nearly! Write it as a mixed number, like 2 1/3." : !isMixed(ans) && isMixed(raw) ? "Nearly! Write it as a single fraction, like 7/3." : null);
const FRAC_LBL = "Your answer (type a fraction like 3/4)";
// { fac: "3(x + 4)" }: factorise fully. { set: "1, 3, 11, 33" }: a list in any order.
function facPart(ans, o) {
  const P = algPart(ans, o), pre = t => String(t).split("(")[0].replace(/\s|\*/g, "");
  P.test = (n, raw) => !/\(/.test(raw) ? "Nearly! Write it with a bracket, like 3(x + 4)." : pre(raw) !== pre(ans) ? "Nearly! That's equal, but factorise fully: take out the highest common factor." : null;
  return P;
}
// { afr: "(n + 2)/(3p)" }: an algebraic fraction, fully simplified (same numbers as the model answer).
function afrPart(ans, o) {
  const P = algPart(ans, o), nums = t => (String(t).replace(/\^\(?-?\d+\)?/g, "").match(/\d+/g) || []).filter(d => d !== "1").sort().join(",");
  P.keys = /[²³]/.test(ans) ? ["²"] : [];
  P.label = o.label || "Your answer (type it like (n + 2)/3p)";
  P.test = (n, raw) => nums(raw) !== nums(ans) ? "Nearly! That's equal, but write it as one fraction and simplify fully: cancel any common factors." : null;
  return P;
}
function kPart(a, o = {}) {
  if (a && a.afr) return afrPart(a.afr, o);
  // { sub: "x", rhs: "y + 9" }: change the subject. The box starts "x =", the right side is checked for any values.
  if (a && typeof a === "object" && a.sub) { const P = algPart(a.rhs, { label: "Your answer", ...o, pre: a.sub + " =" }); P.test = null; P.keys = /√/.test(a.rhs) ? ["√", "²"] : /[²³]/.test(a.rhs) ? ["²", "pow"] : []; P.v = [...new Set((a.rhs.match(/[a-z]/g) || []))].join("") || "x"; return P; }
  if (a && a.fac) return facPart(a.fac, o);
  if (typeof a === "string" && /^[a-z\d]+[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+$/i.test(a.split("|")[0])) return { kind: "word", ans: a.split("|"), show: a.split("|")[0], keys: ["²", "pow"], ...o };
  if (typeof a === "string" && /^\d+[²³]?( × \d+[²³]?)+$/.test(a.split("|")[0])) return { kind: "word", prod: true, ans: a.split("|"), show: a.split("|")[0], keys: ["²"], ...o };
  if (a && a.set) return { kind: "word", set: true, ans: [a.set], show: a.set, ...o };
  if (a && a.alg) return algPart(a.alg, o);
  if (a && typeof a === "object" && !Array.isArray(a)) return a.pick ? { kind: "pick", opts: a.pick, ans: a.i, ...o } : { ...a, ...o };
  if (typeof a === "number") return { kind: "num", ans: a, neg: true, ...o };
  if (/\//.test(a) && !o.dec && /^[−-]?(\d+ )?\d+\/\d+$/.test(String(a).trim())) return { kind: "exact", ans: String(a).replace(/−/g, "-"), show: String(a).replace(/-/g, "−").replace(/\s*(\d+)\/(\d+)/g, "{$1/$2}"), test: fracFor(String(a), o.nosimp), label: o.label || FRAC_LBL, keys: [], ...o };
  if (/^[−-]?\d+ \d+\/\d+$/.test(a) || /^[−-]?[\d.]*(\/\d+|√\d+|π)[\d.\/]*$/.test(String(a).replace(/\s/g, ""))) return { kind: "exact", ans: String(a).replace(/−/g, "-"), show: String(a).replace(/-/g, "−"), ...o };
  return { kind: "word", ans: String(a).split("|"), show: String(a).split("|")[0], ...o };
}
function kTry(e) {
  if (!Array.isArray(e)) return e;
  const [q, a, hint, w, o = {}] = e;
  const W = w ? w.slice() : undefined;
  if (W && W.length && !/\*\*/.test(W.join(""))) W[W.length - 1] = "**" + W[W.length - 1] + "**";
  const T = { q, hint, w: W };
  const U = ({ u, ...r }) => ["£", "€", "$"].includes(u) ? { pre: u, ...r } : u ? { unit: u, ...r } : r;
  const { u, ...rest } = o;
  if (Array.isArray(a)) T.parts = a.map(([label, x, po]) => kPart(x, U({ label, ...(po || {}) })));
  else return Object.assign(T, kPart(a, U(o)));
  return Object.assign(T, rest);
}
function withTries(N) {
  if (N.t && !N.tries) N.tries = N.t.map(e => e && kTry(e));
  if (N.g && !N._g) {
    N._g = true;
    const [lines, bank, hint] = N.g, b = { gaps: { gaps: lines, bank, hint } }, L = N.notes;
    const at = L.length && L[L.length - 1].tip ? L.length - 1 : L.length;
    N.notes = L.slice(0, at).concat([b], L.slice(at));
  }
  if (!N.tries) return N.notes;
  const T = N.tries.slice(), out = [];
  N.notes.forEach(b => { out.push(b); if (b.ex && T.length) { const x = T.shift(); if (x) out.push({ try: x }); } });
  if (T.length) { const at = out.length && out[out.length - 1].tip ? out.length - 1 : out.length; out.splice(at, 0, ...T.filter(Boolean).map(x => ({ try: x }))); }
  return out;
}

/* ---------- One subtopic: Notes, then Worksheet, then Answers ---------- */
// Worksheets follow Mr Arshad's house style: Toolkit box, Sections A to D getting harder,
// a boxed Extension, and a separate answer sheet with working for the harder questions.
function numbered(S) {
  let n = 0;
  const num = Q => ({ ...Q, no: String(++n) });
  return S.sections.map(sec => sec.table
      ? { ...sec, table: { ...sec.table, rows: sec.table.rows.map(num) } }
      : { ...sec, qs: sec.qs.map(num) })
    .concat(S.ext ? [{ name: S.ext.name || "Extension", ext: true, qs: S.ext.qs.map((Q, k) => ({ ...Q, no: (S.ext.prefix || "E") + (k + 1) })) }] : []);
}

// A fill-in table section. Rows give cells (null = blank for students) and ans (the filled-in values).
function sheetTable(T, answers) {
  return `<div class="tbl ws-tbl"><table><thead><tr><th></th>${T.head.map(h => `<th>${fmt(h)}</th>`).join("")}</tr></thead><tbody>${T.rows.map(R =>
    `<tr><td class="rn">${R.no}</td>${R.cells.map((c, j) => c == null
      ? `<td class="blank">${answers ? `<strong>${fmt(R.ans[j])}</strong>` : ""}</td>`
      : `<td>${fmt(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

const studentWork = Q => Q.lines ? `<div class="stud">${Q.lines.map(l => `<span>${fmt(l)}</span>`).join("")}</div>${Q.after ? `<p>${fmt(Q.after)}</p>` : ""}` : "";

// Lettered parts (a), (b), ... each on its own line, or in Q.cols columns.
const gaps = h => h.replace(/ {3,}/g, '<span class="gap"></span>');
const parts = Q => Q.parts ? `<div class="parts"${Q.cols ? ` style="grid-template-columns: repeat(${Q.cols}, minmax(0, 1fr))"` : ""}>${Q.parts.map((p, k) => `<span><b>(${"abcdefgh"[k]})</b> ${gaps(fmt(p))}</span>`).join("")}</div>` : "";
// Marks for a question on a test, shown on the right, e.g. (2).
const marks = Q => Q.m ? `<span class="mk">(${Q.m})</span>` : "";

// On paper, a fixed frame is drawn on every page and these repeating header/footer
// spacers keep the content off the frame at the top and bottom of each page.
const paper = inner => `<table class="pframe"><thead><tr><td><div class="pspace"></div></td></tr></thead><tfoot><tr><td><div class="pspace"></div></td></tr></tfoot><tbody><tr><td>${inner}</td></tr></tbody></table>`;

function worksheet(t, S) {
  const secs = numbered(S).map(sec => {
    const head = `<h3>${fmt(sec.name)}${sec.note ? ` <span class="sec-note">${fmt(sec.note)}</span>` : ""}</h3>`;
    if (sec.table) return `<section class="sec">${head}${sec.svg ? `<div class="sec-fig">${sec.svg}</div>` : ""}${sheetTable(sec.table, false)}</section>`;
    const items = sec.qs.map(Q => `<li><span class="no">${Q.no}.</span><div class="q">${Q.q ? gaps(fmt(Q.q)) : ""}${Q.line ? [].concat(Q.line).map(l => `<div class="nums">${gaps(fmt(l))}</div>`).join("") : ""}${Q.svg || ""}${parts(Q)}${studentWork(Q)}</div>${marks(Q)}</li>`).join("");
    return sec.ext ? `<section class="ext">${head}<ol>${items}</ol></section>` : `<section class="sec${sec.cols ? " cols" + (sec.cols === 2 ? " cols2" : "") : ""}">${head}${sec.svg ? `<div class="sec-fig">${sec.svg}</div>` : ""}<ol>${items}</ol></section>`;
  }).join("");
  return `
    <article class="card sheet">
      <div class="ws-name"><span>Name: <i></i></span><span>Date: <i></i></span></div>
      <header class="ws-head"><h2>${fmt(S.title || t.name)}</h2>${S.intro ? `<p>${fmt(S.intro)}</p>` : ""}</header>
      ${S.toolkit ? `<div class="toolkit">${S.toolkit.map((k, j) => `<p>${j === 0 ? "<b>Toolkit</b> " : ""}${fmt(k).replace(/ {3,}/g, '<span class="gap"></span>')}</p>`).join("")}</div>` : ""}
      ${secs}
    </article>`;
}

function answerSheet(t, S) {
  const secs = numbered(S).map(sec => sec.table ? `
    <section class="sec"><h3>${fmt(sec.name.replace(/ –.*/, ""))}</h3>${sheetTable(sec.table, true)}</section>` : `
    <section class="${sec.ext ? "ext" : "sec"}${sec.cols ? " cols" + (sec.cols === 2 ? " cols2" : "") : ""}">
      <h3>${fmt(sec.name.replace(/ –.*/, ""))}</h3>
      <ol>${sec.qs.map(Q => `<li><span class="no">${Q.no}.</span><div class="q">${(Q.w || []).map(l => `<span class="wk">${fmt(l)}</span>`).join("")}<strong>${fmt(Q.a)}</strong>${Q.asvg || ""}</div>${marks(Q)}</li>`).join("")}</ol>
    </section>`).join("");
  return `
    <article class="card sheet answers">
      <header class="ws-head"><h2>${fmt(S.title || t.name)} – Answers</h2>${S.ansNote ? `<p>${fmt(S.ansNote)}</p>` : ""}</header>
      ${secs}
    </article>`;
}

function topicPage(ctx) {
  const { L } = ctx, { i, tab } = ctx.sub, t = L.topics[i], N = NOTES[t.code], n = L.topics.length;
  const nextI = L.topics.findIndex((x, j) => j > i && NOTES[x.code]);
  const next = nextI > -1 ? `<a class="btn main" href="${ctx.hash}/${nextI}">Next topic &rarr;</a>` : PRACTICE[ctx.id] ? `<a class="btn main" href="${ctx.hash}/practice">Practice &rarr;</a>` : `<a class="btn main" href="${ctx.hash}/quiz">Quick quiz &rarr;</a>`;
  const canPrac = !!(PRACTICE[ctx.id] && PRACTICE[ctx.id][t.code]);
  const T = N.sheet && ["sheet", "answers"].includes(tab) ? tab : canPrac && tab === "practice" ? "practice" : "notes";
  const hasPdf = (window.PDFS || []).includes(t.code);
  const dl = kind => hasPdf ? `<a class="btn" href="pdf/${t.code}-${kind}.pdf" download="${t.name.replace(/[{}~*\/:]/g, "")} - ${kind === "worksheet" ? "Worksheet" : "Answers"}.pdf">Download PDF</a>` : "";
  const tools = kind => `<div class="sheet-tools"><button class="btn print">Print</button>${dl(kind)}</div>`;
  let body;
  if (T === "notes") body = `
      <article class="card notes">${withTries(N).map(block).join("")}</article>
      <div class="nav">
        <a class="btn" href="${ctx.hash}">&larr; All topics</a>
        ${N.sheet ? `<a class="btn main" href="${ctx.hash}/${i}/sheet">Now try the worksheet &rarr;</a>` : next}
      </div>`;
  else if (T === "sheet") body = `
      ${tools("worksheet")}
      ${paper(worksheet(t, N.sheet))}
      <div class="nav">
        <span></span>
        <a class="btn main" href="${ctx.hash}/${i}/answers">Check your answers &rarr;</a>
      </div>`;
  else if (T === "practice") body = practiceBody(ctx, [t.code]) + `
      <div class="nav">
        <a class="btn" href="${ctx.hash}/${i}">&larr; Notes</a>
        ${next}
      </div>`;
  else body = `
      ${tools("answers")}
      ${paper(answerSheet(t, N.sheet))}
      <div class="nav">
        <span></span>
        ${next}
      </div>`;
  const tabLink = (k, label) => `<a href="${ctx.hash}/${i}${k === "notes" ? "" : "/" + k}" aria-current="${T === k ? "page" : "false"}">${label}</a>`;
  return `
    <a class="back" href="${ctx.hash}">&larr; ${L.title}</a>
    <div class="topic-meta">${sparx(t.code, true)}<span class="count">Topic ${i + 1} of ${n}</span></div>
    <h1 class="topic-h">${fmt(t.name)}</h1>
    ${N.sheet ? `<div class="steps">${tabLink("notes", "Notes")}${tabLink("sheet", "Worksheet")}${tabLink("answers", "Answers")}${canPrac ? tabLink("practice", "Practice") : ""}</div>` : ""}
    ${body}`;
}

/* ---------- End of topic test: the whole lesson, then Stretch and challenge ---------- */
function testPage(ctx) {
  const S = TESTS[ctx.id], T = ctx.sub.test, id = "test-" + ctx.id, t = { name: S.title };
  const hasPdf = (window.PDFS || []).includes(id);
  const kind = T === "sheet" ? "worksheet" : "answers";
  const dl = hasPdf ? `<a class="btn" href="pdf/${id}-${kind}.pdf" download="${S.title.replace(/[{}~*\/:]/g, "")}${T === "sheet" ? "" : " - Answers"}.pdf">Download PDF</a>` : "";
  const total = (S.sections.flatMap(sec => sec.qs || []).concat(S.ext ? S.ext.qs : [])).reduce((a, Q) => a + (Q.m || 0), 0);
  const tabLink = (k, label) => `<a href="${ctx.hash}/test${k === "sheet" ? "" : "/" + k}" aria-current="${T === k ? "page" : "false"}">${label}</a>`;
  return `
    <a class="back" href="${ctx.hash}">&larr; ${ctx.L.title}</a>
    <h1 class="topic-h">End of topic test</h1>
    <p class="lede test-lede">${fmt(ctx.L.title)}. ${total} marks.</p>
    <div class="steps">${tabLink("sheet", "Test")}${tabLink("answers", "Answers")}</div>
    <div class="sheet-tools"><button class="btn print">Print</button>${dl}</div>
    ${paper(T === "sheet" ? worksheet(t, S) : answerSheet(t, S))}
    <div class="nav">
      <a class="btn" href="${ctx.hash}">&larr; ${ctx.L.title}</a>
      ${T === "sheet" ? `<a class="btn main" href="${ctx.hash}/test/answers">Check your answers &rarr;</a>` : `<span></span>`}
    </div>`;
}

function lesson(ctx) {
  const { L } = ctx;
  let body;
  if (view.mode === "learn") {
    const t = L.topics[view.i], n = L.topics.length, last = view.i === n - 1;
    body = `
      <div class="card">
        <div class="topic-meta">${sparx(t.code)}<span class="count">Step ${view.i + 1} of ${n}</span></div>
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
          ${ctx.hasNotes ? `<a class="btn main" href="${ctx.hash}">Back to the lesson</a>` : `<a class="btn main" href="${ctx.back}">Back to ${ctx.backText}</a>`}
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
  if (ctx.hasNotes) return `
    <a class="back" href="${ctx.hash}">&larr; ${L.title}</a>
    <h1>Quick quiz</h1>
    ${body}`;
  return `
    <a class="back" href="${ctx.back}">&larr; ${ctx.backText}</a>
    <h1>${L.title}</h1>
    <div class="steps" role="tablist">
      <button role="tab" class="go" data-mode="learn" data-i="0" aria-selected="${view.mode === "learn"}" id="tab-learn">1. Learn</button>
      <button role="tab" class="go" data-mode="practice" data-i="0" aria-selected="${view.mode === "practice"}" id="tab-practice">2. Practise</button>
    </div>
    ${body}`;
}

/* ---------- Self-marking practice: a fresh random question each time, marked straight away ---------- */
// Questions come from generators in content/practice/<lesson>.js (one per Sparx learning point).
let prac = null;
const pracPick = {};
const attr = v => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const plain = s => String(s).replace(/[~*]/g, "").replace(/\{([^{}\/]+)\/([^{}]+)\}/g, "$1/$2");

function pracStart(ctx, codes) {
  const P = PRACTICE[ctx.id], gens = codes.flatMap(c => (P[c] || []).map(g => ({ c, g })));
  prac = { key: ctx.id + ":" + codes.join(","), codes, gens, queue: [], last: -1, n: 0, done: 0, right: 0, streak: 0 };
  pracNext();
}
// Every learning point comes up once (in a random order) before any repeats.
function pracNext() {
  const p = prac;
  if (!p.queue.length) {
    p.queue = PR.shuffle(p.gens.map((_, k) => k));
    if (p.queue.length > 1 && p.queue[p.queue.length - 1] === p.last) p.queue.unshift(p.queue.pop());
  }
  p.last = p.queue.pop();
  const G = p.gens[p.last];
  p.Q = { ...G.g(), code: G.c };
  Object.assign(p, { state: "ask", chosen: [], typed: [], msg: "", tries: 0, hint: false, n: p.n + 1 });
}

// Typed answers (numbers, algebra, times, fractions, coordinates, ratios, words) are marked by PRC in content/practice/check.js.
const TYPED = ["num", "expr", "time", "frac", "pair", "ratio", "word", "date", "primes", "pow", "pi", "stdf", "eqn", "ineq", "afrac", "roots", "formula"];
const unitFix = (P, s) => (P.pre || "") + s + (P.unit ? " " + P.unit : "");
function pracAnswer(Q) {
  if (Q.show) return Q.show;
  if (TYPED.includes(Q.kind)) return unitFix(Q, PRC.show(Q));
  if (Q.kind === "multi") return Q.parts.map(P => `${/^\([a-z]\)/.test(P.label) ? P.label.slice(0, 3) : P.label + ":"} ${unitFix(P, PRC.show(P))}`).join(", ");
  return Q.ans.join(Q.kind === "order" ? ", " : " and ");
}

function pracCheck() {
  const p = prac, Q = p.Q;
  p.msg = "";
  p.typed = [...app.querySelectorAll(".prac-in")].map(i => i.value);
  let ok;
  if (TYPED.includes(Q.kind) || Q.kind === "multi") {
    const parts = Q.kind === "multi" ? Q.parts : [Q], res = parts.map((P, k) => PRC.mark(P, p.typed[k]));
    const hold = res.findIndex(r => r.msg);
    if (hold > -1) { p.msg = res[hold].msg; return pracShow(hold); }
    ok = res.every(r => r.ok);
  } else if (Q.kind === "pick") {
    const need = Q.pickN || 1;
    if (p.chosen.length !== need) { p.msg = need > 1 ? `Choose ${need} answers.` : "Tap your answer first."; return pracShow(); }
    ok = p.chosen.every(i => Q.ans.includes(Q.opts[i]));
  } else {
    if (p.chosen.length < Q.opts.length) { p.msg = "Tap every number to put them all in order."; return pracShow(); }
    ok = p.chosen.every((i, k) => Q.opts[i] === Q.ans[k]);
  }
  p.tries++;
  // Wrong: no answer yet. They try again; after a second miss they can reveal a hint, then the answer.
  if (!ok) { p.streak = 0; return pracShow(); }
  p.state = "right";
  p.done++;
  p.right++; p.streak++;
  p.praise = p.tries > 1 ? "You got there." : PR.pick(["Well done.", "Nice work.", "Great.", "Spot on."]);
  pracShow();
}
function pracReveal() {
  const p = prac;
  p.typed = [...app.querySelectorAll(".prac-in")].map(i => i.value);
  p.state = "wrong"; p.done++; p.streak = 0;
  pracShow();
}

// Wide diagrams (number lines, rulers) get class "wide" so they can be drawn bigger and with bigger labels on phones.
const pracFig = h => String(h || "").replace(/<svg class="dg([^"]*)"([^>]*?)viewBox="0 0 ([\d.]+) ([\d.]+)"/g, (m, c, mid, w, ht) => `<svg class="dg${c}${+w > 2.5 * +ht ? " wide" : ""}"${mid}viewBox="0 0 ${w} ${ht}"`);
function pracCard() {
  const p = prac, Q = p.Q, done = p.state !== "ask";
  const field = (k, label, P) => `<label class="prac-field"><span>${fmt(label)}</span><span class="prac-box">${P.pre ? `<span class="pre">${fmt(P.pre)}</span>` : ""}<input class="prac-in${P.kind === "expr" || P.wide ? " wide" : ""}" data-k="${k}" type="text" inputmode="${PRC.keyboard(P)}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${attr(p.typed[k] || "")}"${done ? " disabled" : ""}>${P.unit ? `<span class="unit">${fmt(P.unit)}</span>` : ""}</span></label>`;
  let ans;
  if (TYPED.includes(Q.kind)) ans = `<div class="prac-fields">${field(0, Q.label || "Your answer", Q)}</div>`;
  else if (Q.kind === "multi") ans = `<div class="prac-fields">${Q.parts.map((P, k) => field(k, P.label, P)).join("")}</div>`;
  else if (Q.kind === "pick") ans = `<div class="prac-opts" role="group" aria-label="Answers">${Q.opts.map((o, i) => `<button class="opt${Q.big ? " big" : ""}" data-i="${i}" aria-pressed="${p.chosen.includes(i)}"${done ? " disabled" : ""}>${fmt(o)}</button>`).join("")}</div>`;
  else {
    const chip = i => `<button class="chip" data-i="${i}"${done ? " disabled" : ""}>${fmt(Q.opts[i])}</button>`;
    const left = Q.opts.map((_, i) => i).filter(i => !p.chosen.includes(i));
    ans = `<div class="ord">
      <span class="ord-lbl">Your order${done ? "" : " (tap a number to put it back)"}</span>
      <div class="ord-row slots">${p.chosen.map(chip).join("")}${left.map(() => `<span class="chip empty"></span>`).join("")}</div>
      ${left.length ? `<span class="ord-lbl">Tap the numbers in order</span><div class="ord-row pool">${left.map(chip).join("")}</div>` : ""}
    </div>`;
  }
  let fb = "";
  if (p.state === "right") fb = `<div class="fb good"><b>Correct!</b> ${p.streak >= 3 ? `That's ${p.streak} in a row.` : p.praise}</div>`;
  else if (p.state === "wrong") fb = `<div class="fb bad">The answer is <b class="nw">${fmt(pracAnswer(Q))}</b></div>
      <div class="working"><span class="lbl">How to do it</span>${pracFig(Q.wsvg)}${Q.w.map(fmt).join("<br>")}</div>`;
  else if (p.msg) fb = `<div class="fb note">${fmt(p.msg)}</div>`;
  else if (p.tries) fb = `<div class="fb bad"><b>Not quite.</b> ${p.tries === 1 ? "Have another go." : p.hint ? "Try again, or reveal the answer." : "Try again, or reveal a hint."}</div>`;
  if (p.state === "ask" && p.hint) fb += `<div class="fb hint"><b>Hint</b> ${fmt(Q.hint || Q.w[0])}</div>`;
  return `
    <div class="card prac ${p.state}${p.state === "ask" && p.tries ? " tried" : ""}" id="prac">
      <div class="topic-meta">${p.codes.length > 1 ? sparx(Q.code) : ""}<span class="count">Question ${p.n}</span></div>
      <p class="qtext">${fmt(Q.q)}</p>
      ${Q.line ? `<p class="qline">${fmt(Q.line)}</p>` : ""}
      ${Q.svg ? `<figure>${pracFig(Q.svg)}</figure>` : ""}
      ${ans}
      <div class="prac-fb" aria-live="polite">${fb}</div>
      <div class="prac-btns">${done ? `<button class="btn main prac-next">Next question &rarr;</button>` : `<button class="btn main prac-check">Check</button>${p.tries >= 2 && !p.hint ? `<button class="btn prac-hint">Reveal a hint</button>` : ""}${p.hint ? `<button class="btn prac-reveal">Reveal answer</button>` : ""}`}</div>
    </div>
    <p class="prac-score">${p.done ? `${p.right} out of ${p.done} correct${p.streak >= 2 ? `, ${p.streak} in a row` : ""}` : "Answer as many as you like."}</p>`;
}

function practiceBody(ctx, codes) {
  if (!prac || prac.key !== ctx.id + ":" + codes.join(",")) pracStart(ctx, codes);
  return `<div id="prac-wrap">${pracCard()}</div>`;
}

// Redraw just the practice card, then put the cursor where the student needs it.
function pracShow(focusK) {
  const wrap = document.getElementById("prac-wrap");
  if (!wrap) return;
  wrap.innerHTML = pracCard();
  window.tidyLabels && window.tidyLabels(wrap);
  const touch = window.matchMedia && matchMedia("(pointer: coarse)").matches;
  if (prac.state === "ask") { const inp = wrap.querySelectorAll(".prac-in")[focusK || 0]; if (inp && !touch) inp.focus(); }
  else { wrap.querySelector(".prac-next").focus({ preventScroll: true }); wrap.querySelector(".prac-fb").scrollIntoView({ block: "nearest", behavior: "smooth" }); }
}

function practicePage(ctx) {
  const P = PRACTICE[ctx.id], topics = ctx.L.topics.filter(t => P[t.code]);
  const sel = pracPick[ctx.id] && P[pracPick[ctx.id]] ? pracPick[ctx.id] : "all";
  const codes = sel === "all" ? topics.map(t => t.code) : [sel];
  return `
    <a class="back" href="${ctx.hash}">&larr; ${ctx.L.title}</a>
    <h1>Practice</h1>
    <p class="lede">Type your answer and press Check. You get a new question every time.</p>
    <div class="prac-topic"><label for="prac-topic">Topic</label>
      <select id="prac-topic"><option value="all">Everything in ${ctx.L.title}</option>${topics.map(t => `<option value="${t.code}"${t.code === sel ? " selected" : ""}>${t.code} ${attr(plain(t.name))}</option>`).join("")}</select>
    </div>
    ${practiceBody(ctx, codes)}
    <div class="nav"><a class="btn" href="${ctx.hash}">&larr; ${ctx.L.title}</a></div>`;
}

function pracClick(e) {
  if (!prac || !e.target.closest("#prac")) return false;
  const p = prac, el = e.target.closest("button");
  if (!el || el.disabled) return true;
  if (el.classList.contains("prac-check")) pracCheck();
  else if (el.classList.contains("prac-next")) { pracNext(); pracShow(); }
  else if (el.classList.contains("prac-hint")) { p.hint = true; p.typed = [...app.querySelectorAll(".prac-in")].map(i => i.value); pracShow(); }
  else if (el.classList.contains("prac-reveal")) pracReveal();
  else if (el.classList.contains("opt")) {
    const i = +el.dataset.i;
    if ((p.Q.pickN || 1) === 1) p.chosen = [i];
    else p.chosen = p.chosen.includes(i) ? p.chosen.filter(x => x !== i) : p.chosen.concat(i).slice(-p.Q.pickN);
    p.msg = ""; pracShow();
  } else if (el.classList.contains("chip")) {
    const i = +el.dataset.i;
    p.chosen = p.chosen.includes(i) ? p.chosen.filter(x => x !== i) : p.chosen.concat(i);
    p.msg = ""; pracShow();
  }
  return true;
}
app.addEventListener("keydown", e => {
  if (e.key !== "Enter" || !prac || !e.target.classList.contains("prac-in")) return;
  e.preventDefault();
  if (prac.state === "ask") pracCheck();
});
app.addEventListener("change", e => {
  if (e.target.id !== "prac-topic" || !current) return;
  pracPick[current.id] = e.target.value;
  render(true);
});

/* ---------- Routing ---------- */
let current = null;

// Year 8 Accelerated follows its own scheme of work, so lessons opened from it hide the Sparx codes.
// accFrom is the accelerated topic the student came from; it ends when they go to any other page that isn't a KS3 lesson.
let accFrom = (() => { try { return sessionStorage.getItem("wo:acc") || ""; } catch (e) { return ""; } })();
function setAcc(h) {
  if (h.startsWith("y8a-")) accFrom = "#" + h.split("/")[0];
  else if (h === "y8a" || !/^y[789]-/.test(h)) accFrom = "";
  try { sessionStorage.setItem("wo:acc", accFrom); } catch (e) {}
  document.documentElement.dataset.acc = accFrom && /^y[789]-/.test(h) ? "1" : "";
}

function render(keepScroll) {
  const h = location.hash.replace("#", "") || "home";
  setAcc(h);
  let html, level = null;
  const ctx = findLesson(h);
  if (ctx) {
    if (ctx.hasNotes && ctx.sub === "quiz" && view.mode !== "practice") view = { mode: "practice", i: 0 };
    html = ctx.sub === "practice" ? practicePage(ctx) : ctx.sub && ctx.sub.test ? testPage(ctx) : !ctx.hasNotes || ctx.sub === "quiz" ? lesson(ctx) : ctx.sub ? topicPage(ctx) : overview(ctx); level = h.startsWith("y") ? "ks3" : "igcse"; current = ctx; }
  else {
    current = null;
    if (h === "ks3") { html = ks3(); level = "ks3"; }
    else if (/^y[789]$/.test(h)) { html = yearPage(h[1]); level = "ks3"; }
    else if (h === "y8a") { html = y8aPage(); level = "ks3"; }
    else if (h.startsWith("y8a-") && y8aTopic(h)) { html = y8aTopic(h); level = "ks3"; }
    else if (h === "igcse") { html = igcse(); level = "igcse"; }
    else if (h.startsWith("igcse-practice") && window.IGX) { html = IGX.page(h); level = "igcse"; }
    else if (h.startsWith("igcse-")) { html = igcsePapers(h) || igcse(); level = "igcse"; }
    else if (h === "papers") html = papersHub();
    else if (h === "ial") { html = ial(); level = "ial"; }
    else if (h.startsWith("ial-") && IAL.find(U => "ial-" + U.id === h.split("/")[0])) {
      const U = IAL.find(x => "ial-" + x.id === h.split("/")[0]), sub = h.split("/")[1];
      const base = (sub || "").split("-")[0];
      if (["past", "topics", "notes"].includes(base)) { ialTab = base; store.set("wo:ialtab", base); }
      html = (sub && ialNote(U, sub)) || ialUnit(U); level = "ial"; }
    else if (h === "numeracy" && window.NUM) html = NUM.page();
    else html = home();
  }
  if (window.NUM) NUM.stop();
  app.innerHTML = html;
  if (h === "numeracy" && window.NUM) NUM.mount(app);
  document.documentElement.dataset.tidy = "";
  document.fonts.ready.then(() => requestAnimationFrame(() => window.tidyLabels && window.tidyLabels(app)));
  document.querySelectorAll("header nav a").forEach(a => {
    if (a.dataset.l === level) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  if (!keepScroll) window.scrollTo(0, 0);
  // #igcse-past-2025-jun: open the past papers list at that session.
  const ses = h.startsWith("igcse-past-") && document.getElementById("s-" + h.slice(11));
  if (ses && !keepScroll) { ses.classList.add("hl"); ses.scrollIntoView({ block: "center" }); }
  // From the side menu: #ial-p1/past-2025 opens that year, #ial-p1/topics-3 that topic paper.
  const im = h.match(/^ial-(\w+)\/(past|topics)-(\w+)$/);
  const at = im && document.getElementById((im[2] === "past" ? "y-" : "t-") + im[1] + "-" + im[3]);
  if (at && !keepScroll) { if (im[2] === "topics") at.classList.add("hl"); at.scrollIntoView({ block: im[2] === "past" ? "start" : "center" }); }
}

window.addEventListener("hashchange", () => { view = { mode: "learn", i: pendingTopic ?? 0 }; pendingTopic = null; render(); });
let pendingTopic = null;

app.addEventListener("input", e => { if (e.target.id === "code") runFinder(e.target); });

app.addEventListener("click", e => {
  if (pracClick(e)) return;
  const hit = e.target.closest(".results a");
  if (hit) { pendingTopic = +hit.dataset.topic; return; }

  const tab = e.target.closest("button.ialtab");
  if (tab) { ialTab = tab.dataset.tab; store.set("wo:ialtab", ialTab); render(true); return; }

  const term = e.target.closest("button.term");
  if (term) { y9Term = term.dataset.term; store.set("wo:term", y9Term); render(true); return; }

  const go = e.target.closest(".go");
  if (go && current) { view = { mode: go.dataset.mode, i: Math.max(0, +go.dataset.i) }; render(true); (app.querySelector(".steps") || app).scrollIntoView({ block: "nearest" }); return; }

  if (e.target.closest(".btn.print")) { window.print(); return; }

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
