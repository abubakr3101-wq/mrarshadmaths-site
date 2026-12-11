// Side menu for wide screens, as drop-downs: Year → term → lessons, IGCSE (papers), IAL, Past papers (by subject).
// Everything starts closed except the path to the page you are on. Hidden on phones by layout.css.
(function () {
  const YRS = { 7: window.Y7 || [], 8: window.Y8 || [], 9: window.Y9 || [] };
  const TERMS = ["Autumn", "Spring", "Summer"];
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/\{\{([^{},]+),([^{}]+)\}\}/g, "($1, $2)").replace(/\{([^{}\/]+)\/([^{}]+)\}/g, "$1/$2").replace(/\*\*|~/g, "");
  const side = document.createElement("aside");
  side.className = "side";
  side.setAttribute("aria-label", "All lessons");
  document.querySelector("main").before(side);

  const link = (href, text, here) => `<a href="${href}"${here === href ? ' aria-current="page"' : ""}>${esc(text)}</a>`;
  const drop = (label, open, inner, cls) => `<details class="${cls}"${open ? " open" : ""}><summary>${esc(label)}</summary><div class="side-sub">${inner}</div></details>`;

  function draw() {
    const h = location.hash.replace("#", "") || "home";
    const here = "#" + h.split("/")[0];
    const yearDrop = y => drop("Year " + y, h === "y" + y || h.startsWith("y" + y + "-"),
      TERMS.map(term => {
        const ls = YRS[y].filter(L => L.term === term);
        if (!ls.length) return "";
        const open = ls.some(L => here === `#y${y}-${L.id}`);
        return drop(term, open, ls.map(L => link(`#y${y}-${L.id}`, L.title, here)).join(""), "term");
      }).join(""), "lvl");
    const Y8A = window.Y8A || [];
    // Year 8 Accelerated sits between Year 8 and Year 9.
    let html = yearDrop(7) + yearDrop(8);
    if (Y8A.length) html += drop("Year 8 Accelerated", h.startsWith("y8a"), link("#y8a", "All topics", here) +
      TERMS.map(term => drop(term, Y8A.some(T => T.term === term && here === "#y8a-" + T.id),
        Y8A.filter(T => T.term === term).map(T => link("#y8a-" + T.id, T.title, here)).join(""), "term")).join(""), "lvl");
    html += yearDrop(9);
    const IGP = window.IGCSE_PAPERS || { past: [], topics: [], problem: [] };
    html += drop("IGCSE", h.startsWith("igcse"),
      (window.IGX ? drop("Grade practice", h.startsWith("igcse-practice"), link("#igcse-practice", "All topics", here) +
        IGX.CATS.filter(([c]) => IGX.inCat(c).length).map(([c, name]) => drop(name, IGX.inCat(c).some(id => h === "igcse-practice-" + id),
          IGX.inCat(c).map(id => link("#igcse-practice-" + id, IGPRAC[id].name, here)).join(""), "term")).join(""), "term") : "") +
      link("#igcse-past", "Past papers", here.startsWith("#igcse-past") ? "#igcse-past" : "") +
      (IGP.topics.length ? link("#igcse-topics", "Topic papers", here) : "") +
      link("#igcse-problem", "Problem solving", here), "lvl");
    // IAL: each unit opens to three drop-downs, Notes (chapters), Past papers (years) and Topic papers.
    const IN = window.IALNOTES || {}, full = "#" + h;
    html += drop("IAL", h.startsWith("ial"), (window.IAL || []).map(U => {
      const u = "#ial-" + U.id, CH = IN[U.id] || [], sub = h.split("/")[1] || "";
      const secHref = S => `${u}/${S.id.replace(".", "-")}`;
      const onCh = C => C.secs.some(S => full === secHref(S));
      const years = [...new Set(U.past.map(P => P.year))];
      const spec = y => U.past.filter(P => P.year === y).every(P => /specimen/i.test(P.label));
      const notes = CH.length ? drop("Notes", sub === "notes" || CH.some(onCh),
        CH.map(C => link(secHref(C.secs[0]), C.n + ". " + C.title, onCh(C) ? secHref(C.secs[0]) : "")).join(""), "term") : "";
      const past = drop("Past papers", sub.startsWith("past"), years.map(y => {
        const k = spec(y) ? "spec" : y;
        return link(`${u}/past-${k}`, spec(y) ? "Sample paper" : y, full);
      }).join(""), "term");
      const topics = U.topics.length ? drop("Topic papers", sub.startsWith("topics"),
        U.topics.map((T, i) => link(`${u}/topics-${i + 1}`, `${i + 1}. ${T.name}`, full)).join(""), "term") : "";
      return drop(U.name, h.split("/")[0] === "ial-" + U.id, notes + past + topics, "term");
    }).join(""), "lvl");
    // Past papers, by subject (same as the #papers page).
    const pp = h === "papers";
    html += drop("Past papers", pp, link("#papers", "All subjects", "#" + h) + link("#igcse-past", "IGCSE Mathematics A", here.startsWith("#igcse-past") ? "#igcse-past" : "") +
      (window.IAL || []).map(U => link(`#ial-${U.id}/past`, "IAL " + U.name, full)).join(""), "lvl");
    if (window.NUM) html += `<div class="side-game">${link("#numeracy", "Quick-fire numeracy", here)}</div>`;
    side.innerHTML = html;
    const cur = side.querySelector('[aria-current="page"]');
    if (cur) cur.scrollIntoView({ block: "nearest" });
  }

  const head = document.querySelector("body > header");
  const fit = () => document.documentElement.style.setProperty("--head-h", head.offsetHeight + "px");
  window.addEventListener("resize", fit);
  window.addEventListener("hashchange", draw);
  fit(); draw();
})();
