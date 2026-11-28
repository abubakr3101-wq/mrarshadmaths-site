// Side menu for wide screens: every level, year and lesson, so students can jump around.
// It opens out the year and lesson you are on. Hidden on phones by layout.css.
(function () {
  const YRS = { 7: window.Y7 || [], 8: window.Y8 || [], 9: window.Y9 || [] };
  const TERMS = ["Autumn", "Spring", "Summer"];
  const N = window.NOTES || {};
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/\{\{([^{},]+),([^{}]+)\}\}/g, "($1, $2)").replace(/\{([^{}\/]+)\/([^{}]+)\}/g, "$1/$2").replace(/\*\*|~/g, "");
  const side = document.createElement("aside");
  side.className = "side";
  side.setAttribute("aria-label", "All lessons");
  document.querySelector("main").before(side);

  function link(href, text, here, cls) {
    return `<a href="${href}"${cls ? ` class="${cls}"` : ""}${here === href ? ' aria-current="page"' : ""}>${esc(text)}</a>`;
  }

  function lessonLinks(L, base, here, parts) {
    let out = link(base, L.title, here, parts[0] === base.slice(1) ? "open" : "");
    if (parts[0] !== base.slice(1) || !L.topics.some(t => N[t.code])) return out;
    const items = L.topics.map((t, i) => N[t.code] ? link(`${base}/${i}`, t.name, here) : "").join("");
    return out + `<div class="side-sub">${items}${link(base + "/quiz", "Quick quiz", here)}</div>`;
  }

  function draw() {
    const h = location.hash.replace("#", "") || "home";
    const parts = h.split("/");
    // A notes page and its worksheet and answers all highlight the same topic.
    const here = "#" + parts.slice(0, 2).join("/");
    const yr = (h.match(/^y([789])/) || [])[1];
    let html = `<p class="side-h"><a href="#ks3">KS3</a></p>`;
    [7, 8, 9].forEach(y => {
      const open = String(y) === yr;
      html += link("#y" + y, "Year " + y, here, open ? "open" : "");
      if (!open) return;
      html += `<div class="side-sub">` + TERMS.map(term => {
        const ls = YRS[y].filter(L => L.term === term);
        return ls.length ? `<p class="side-t">${term}</p>` + ls.map(L => lessonLinks(L, `#y${y}-${L.id}`, here, parts)).join("") : "";
      }).join("") + `</div>`;
    });
    html += `<p class="side-h"><a href="#igcse">IGCSE</a></p>` + (window.IGCSE || []).map(L => lessonLinks(L, "#igcse-" + L.id, here, parts)).join("");
    html += `<p class="side-h"><a href="#ial">IAL</a></p>` + (window.IAL || []).map(U => link("#ial-" + U.id, U.name, here)).join("");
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
