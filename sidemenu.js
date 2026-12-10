// Side menu for wide screens, as drop-downs: Year → term → lessons, IGCSE (papers), IAL.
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

  // IGCSE past paper series grouped by year, newest first.
  const igcseByYear = past => {
    const years = [];
    past.forEach(s => { const y = s.id.slice(0, 4); let g = years.find(x => x[0] === y); if (!g) years.push(g = [y, []]); g[1].push(s); });
    return years.sort((a, b) => b[0] - a[0]);
  };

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
      drop("Past papers", h.startsWith("igcse-past"), igcseByYear(IGP.past).map(([y, ss]) =>
        drop(y, ss.some(s => h === "igcse-past-" + s.id), ss.map(s => link("#igcse-past-" + s.id, s.name.replace(/\s*\d{4}$/, ""), here)).join(""), "term")).join(""), "term") +
      (IGP.topics.length ? link("#igcse-topics", "Topic papers", here) : "") +
      link("#igcse-problem", "Problem solving", here), "lvl");
    // IAL: a unit with notes opens to its papers page and one drop-down per chapter of notes.
    const IN = window.IALNOTES || {}, full = "#" + h;
    html += drop("IAL", h.startsWith("ial"), (window.IAL || []).map(U => !(IN[U.id] || []).length ? link("#ial-" + U.id, U.name, here)
      : drop(U.name, here === "#ial-" + U.id, link("#ial-" + U.id, "Papers", full) +
        IN[U.id].map(C => drop(C.n + ". " + C.title, C.secs.some(S => full === `#ial-${U.id}/${S.id.replace(".", "-")}`),
          C.secs.map(S => link(`#ial-${U.id}/${S.id.replace(".", "-")}`, S.id + " " + S.title, full)).join(""), "term")).join(""), "term")).join(""), "lvl");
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
