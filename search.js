// Search box in the header: finds lessons, subtopics, practice topics and papers by name
// across KS3, Year 8 Accelerated, IGCSE and IAL, and takes the student straight there.
// Everything runs in the browser from the content files already loaded; nothing is sent anywhere.
(function () {
  const clean = s => String(s).replace(/\{\{([^{},]+),([^{}]+)\}\}/g, "($1, $2)").replace(/\{([^{}\/]+)\/([^{}]+)\}/g, "$1/$2")
    .replace(/\*\*|~/g, "").replace(/<[^>]*>/g, "");
  const esc = s => clean(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const norm = s => clean(s).toLowerCase().replace(/[^a-z0-9%]+/g, " ").trim();

  // ---------- Build the list of things to find ----------
  let INDEX = null;
  function build() {
    const out = [];
    const add = (title, where, href, extra, opts) => out.push(Object.assign({ title: clean(title), where, href, key: norm(title), more: norm(where + " " + (extra || "")) }, opts || {}));
    const NOTES = window.NOTES || {};
    const YRS = { 7: window.Y7 || [], 8: window.Y8 || [], 9: window.Y9 || [] };
    [7, 8, 9].forEach(y => YRS[y].forEach(L => {
      const base = `#y${y}-${L.id}`;
      add(L.title, `Year ${y} · ${L.term}`, base, (L.unit || "") + " lesson ks3", { rank: 1 });
      (L.topics || []).forEach((t, i) => add(t.name, `Year ${y} · ${L.title}`, NOTES[t.code] ? `${base}/${i}` : base, t.code + " ks3", { code: t.code }));
    }));
    // Year 8 Accelerated: its own section, so no year numbers or Sparx codes on these results.
    (window.Y8A || []).forEach(T => {
      add(T.title, "Year 8 Accelerated", "#y8a-" + T.id, "accelerated top set", { rank: 1 });
      (T.subs || []).forEach(s => add(s[0], "Year 8 Accelerated · " + T.title, "#y8a-" + T.id, "accelerated top set"));
    });
    const IGP = window.IGPRAC || {};
    const cats = window.IGX ? Object.fromEntries(IGX.CATS) : {};
    Object.keys(IGP).filter(id => !IGP[id].hidden).forEach(id => add(IGP[id].name, "IGCSE · Grade practice" + (cats[IGP[id].cat] ? " · " + cats[IGP[id].cat] : ""), "#igcse-practice-" + id, (IGP[id].blurb || "") + " igcse"));
    const PAP = window.IGCSE_PAPERS || { past: [], topics: [], problem: [] };
    PAP.past.forEach(s => add(s.name, "IGCSE · Past papers", "#igcse-past-" + s.id, "igcse past paper " + s.papers.map(p => p.label).join(" "), { rank: 2 }));
    PAP.topics.forEach(p => add(p.label, "IGCSE · Topic papers", "#igcse-topics", "igcse topic paper"));
    if (PAP.problem.length) add("Problem solving papers", "IGCSE", "#igcse-problem", "igcse", { rank: 2 });
    add("Past papers", "IGCSE and IAL · All subjects", "#papers", "past papers exam papers mark schemes igcse ial 4ma1 wma11 wma12 wst01", { rank: 1 });
    (window.IAL || []).forEach(U => {
      add(U.name + " past papers", "IAL · " + U.code, "#ial-" + U.id + "/past", "ial past papers " + U.code + " " + U.past.map(p => p.label).join(" "), { tab: "past", rank: 2 });
      U.topics.forEach(T => add(T.name, "IAL · " + U.name + " · Topic paper", "#ial-" + U.id + "/topics", "ial topic paper", { tab: "topics" }));
      // Notes: one result per section, e.g. "Completing the square" in IAL · Pure 1 · Chapter 2.
      ((window.IALNOTES || {})[U.id] || []).forEach(C => {
        add(C.title, "IAL · " + U.name + " · Notes", `#ial-${U.id}/${C.secs[0].id.replace(".", "-")}`, "ial notes chapter " + C.n, { rank: 1 });
        C.secs.forEach(S => add(S.title, `IAL · ${U.name} · Chapter ${C.n} notes`, `#ial-${U.id}/${S.id.replace(".", "-")}`, `ial notes ${S.id} ${C.title} ${S.keys || ""}`));
      });
    });
    if (window.NUM) add("Quick-fire numeracy", "Timed game", "#numeracy", "numeracy game quick fire mental maths arithmetic times tables adding subtracting multiplying dividing decimals fractions negatives timer", { rank: 1 });
    return out;
  }

  // ---------- Matching: every word typed must appear; whole-title matches come first ----------
  function find(q) {
    INDEX = INDEX || build();
    const nq = norm(q);
    if (!nq) return [];
    const words = nq.split(" ");
    const code = /^m\d{3}$/.test(nq) ? nq.toUpperCase() : null;
    const hits = [];
    INDEX.forEach(e => {
      if (code) { if (e.code === code) hits.push([0, e]); return; }
      const all = e.key + " " + e.more;
      if (!words.every(w => (" " + all).includes(" " + w))) return;
      let score = e.key === nq ? 0 : e.key.startsWith(nq) ? 1 : (" " + e.key).includes(" " + nq) ? 2 : words.every(w => (" " + e.key).includes(" " + w)) ? 3 : 5;
      score += (e.rank === 1 ? -0.5 : e.rank === 2 ? 0.2 : 0);
      hits.push([score, e]);
    });
    hits.sort((a, b) => a[0] - b[0] || a[1].title.length - b[1].title.length);
    // Same page from two routes (e.g. two IGCSE topic papers) is fine; drop exact duplicates only.
    const seen = new Set();
    return hits.map(h => h[1]).filter(e => { const k = e.title + "|" + e.where; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 8);
  }

  // ---------- Header box ----------
  const head = document.querySelector("body > header .wrap");
  const box = document.createElement("div");
  box.className = "search";
  box.innerHTML = `
    <button class="search-open" type="button" aria-label="Search" aria-expanded="false"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>
    <div class="search-field">
      <svg class="search-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>
      <input type="search" placeholder="Search topics" aria-label="Search topics" autocomplete="off" spellcheck="false" enterkeyhint="go" role="combobox" aria-expanded="false" aria-controls="search-results" aria-autocomplete="list">
      <button class="search-close" type="button" aria-label="Close search">&times;</button>
      <div class="search-results" id="search-results" role="listbox" hidden></div>
    </div>`;
  head.insertBefore(box, head.querySelector("nav"));
  const input = box.querySelector("input"), list = box.querySelector(".search-results"), opener = box.querySelector(".search-open");
  let results = [], sel = 0;

  function show() {
    const q = input.value;
    results = find(q);
    sel = 0;
    if (!q.trim()) { list.hidden = true; input.setAttribute("aria-expanded", "false"); return; }
    list.innerHTML = results.length
      ? results.map((e, i) => `<a href="${e.href}" role="option" data-i="${i}" aria-selected="${i === sel}"><span class="r-t">${esc(e.title)}</span><span class="r-w">${esc(e.where)}</span></a>`).join("")
      : `<p class="search-none">Nothing found for &ldquo;${esc(q)}&rdquo;. Try a shorter word, like &ldquo;fractions&rdquo;.</p>`;
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }
  function mark() { list.querySelectorAll("a").forEach((a, i) => a.setAttribute("aria-selected", i === sel)); const a = list.querySelector(`[data-i="${sel}"]`); if (a) a.scrollIntoView({ block: "nearest" }); }
  function go(e) {
    if (!e) return;
    if (e.tab && typeof ialTab !== "undefined") { ialTab = e.tab; try { store.set("wo:ialtab", e.tab); } catch (x) {} }
    close();
    if (location.hash === e.href) { if (typeof render === "function") render(); }
    else location.hash = e.href;
  }
  function close() {
    list.hidden = true; input.value = ""; input.setAttribute("aria-expanded", "false");
    document.body.classList.remove("searching"); opener.setAttribute("aria-expanded", "false");
    input.blur();
  }

  input.addEventListener("input", show);
  input.addEventListener("focus", () => { if (input.value.trim()) show(); });
  input.addEventListener("keydown", ev => {
    if (ev.key === "ArrowDown" && results.length) { sel = (sel + 1) % results.length; mark(); ev.preventDefault(); }
    else if (ev.key === "ArrowUp" && results.length) { sel = (sel - 1 + results.length) % results.length; mark(); ev.preventDefault(); }
    else if (ev.key === "Enter") { ev.preventDefault(); go(results[sel]); }
    else if (ev.key === "Escape") close();
  });
  list.addEventListener("click", ev => { const a = ev.target.closest("a[data-i]"); if (!a) return; ev.preventDefault(); go(results[+a.dataset.i]); });
  list.addEventListener("mousemove", ev => { const a = ev.target.closest("a[data-i]"); if (a && +a.dataset.i !== sel) { sel = +a.dataset.i; mark(); } });
  // Phones: the magnifying glass opens the box across the header; the cross closes it.
  opener.addEventListener("click", () => { document.body.classList.add("searching"); opener.setAttribute("aria-expanded", "true"); input.focus(); });
  box.querySelector(".search-close").addEventListener("click", close);
  document.addEventListener("click", ev => { if (!box.contains(ev.target)) { list.hidden = true; input.setAttribute("aria-expanded", "false"); if (!input.value.trim()) document.body.classList.remove("searching"); } });
  // "/" jumps to the search box on a laptop, unless the student is typing an answer.
  document.addEventListener("keydown", ev => {
    if (ev.key !== "/" || ev.ctrlKey || ev.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable) return;
    ev.preventDefault(); document.body.classList.add("searching"); input.focus();
  });
  window.siteSearch = find;
})();
