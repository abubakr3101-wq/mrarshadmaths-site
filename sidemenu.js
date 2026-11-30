// Side menu for wide screens, as drop-downs: Year → term → lessons, IGCSE, IAL.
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
    let html = [7, 8, 9].map(y => drop("Year " + y, h.startsWith("y" + y),
      TERMS.map(term => {
        const ls = YRS[y].filter(L => L.term === term);
        if (!ls.length) return "";
        const open = ls.some(L => here === `#y${y}-${L.id}`);
        return drop(term, open, ls.map(L => link(`#y${y}-${L.id}`, L.title, here)).join(""), "term");
      }).join(""), "lvl")).join("");
    const IGP = window.IGCSE_PAPERS || { past: [], topics: [], problem: [] };
    html += drop("IGCSE", h.startsWith("igcse"),
      drop("Past papers", h.startsWith("igcse-past"), IGP.past.map(s => link("#igcse-past-" + s.id, s.name, here)).join(""), "term") +
      (IGP.topics.length ? link("#igcse-topics", "Topic papers", here) : "") +
      link("#igcse-problem", "Problem solving", here) +
      (window.IGCSE || []).map(L => link("#igcse-" + L.id, L.title, here)).join(""), "lvl");
    html += drop("IAL", h.startsWith("ial"), (window.IAL || []).map(U => link("#ial-" + U.id, U.name, here)).join(""), "lvl");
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
