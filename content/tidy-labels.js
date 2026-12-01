// Moves diagram labels a short way when they sit on a line or on another label.
// Runs in the browser after a page is drawn (and again before printing), so every
// worksheet, answer sheet and notes page gets clean labels, PDFs included.
// A label only moves a few units, to the nearest clear spot. Axis and scale numbers stay put.
window.tidyLabels = (() => {
  const LIGHT = /rgb\((1[4-9]\d|2\d\d), ?(1[6-9]\d|2\d\d), ?2[2-5]\d\)/; // light grid lines
  const NUM = /^[−-]?\d+(\.\d+)?$/;
  const RADII = [1.5, 3, 4.5, 6, 8, 10, 12, 14, 17, 20, 24];

  function segmentsOf(s) {
    const segs = [], inv = s.getCTM() && s.getCTM().inverse();
    if (!inv) return segs;
    s.querySelectorAll("line,polygon,polyline,rect,path,circle").forEach(el => {
      const st = getComputedStyle(el);
      if (!st.stroke || st.stroke === "none" || LIGHT.test(st.stroke) || parseFloat(st.strokeWidth) < 0.6) return;
      if (el.closest("marker,defs")) return;
      const tag = el.tagName; let pts = [];
      if (tag === "line") pts = [[+el.getAttribute("x1"), +el.getAttribute("y1")], [+el.getAttribute("x2"), +el.getAttribute("y2")]];
      else if (tag === "rect") { const x = +el.getAttribute("x") || 0, y = +el.getAttribute("y") || 0, w = +el.getAttribute("width"), h = +el.getAttribute("height"); pts = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; }
      else if (tag === "polygon" || tag === "polyline") { const n = (el.getAttribute("points") || "").trim().split(/[\s,]+/).map(Number); for (let i = 0; i + 1 < n.length; i += 2) pts.push([n[i], n[i + 1]]); if (tag === "polygon" && pts.length) pts.push(pts[0]); }
      else if (tag === "path" || tag === "circle") { let L = 0; try { L = el.getTotalLength(); } catch (e) { return; } if (!L) return; const N = Math.max(2, Math.min(120, Math.ceil(L / 3))); for (let i = 0; i <= N; i++) { const p = el.getPointAtLength(L * i / N); pts.push([p.x, p.y]); } }
      const m = inv.multiply(el.getCTM());
      pts = pts.map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
      for (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i], pts[i + 1]]);
    });
    return segs;
  }
  // Does segment p-q cross box b?
  function hits([p, q], b) {
    let t0 = 0, t1 = 1; const dx = q[0] - p[0], dy = q[1] - p[1];
    const clip = (pp, qq) => { if (pp === 0) return qq >= 0; const r = qq / pp; if (pp < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; } return true; };
    return clip(-dx, p[0] - b.x1) && clip(dx, b.x2 - p[0]) && clip(-dy, p[1] - b.y1) && clip(dy, b.y2 - p[1]) && t0 <= t1;
  }
  const meets = (a, b) => Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1) > 0 && Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1) > 0;
  const shift = (b, dx, dy) => ({ x1: b.x1 + dx, x2: b.x2 + dx, y1: b.y1 + dy, y2: b.y2 + dy });

  function tidy(s) {
    if (s.dataset.tidy || !s.viewBox || !s.viewBox.baseVal || !s.getBoundingClientRect().width) return;
    // Labels inside a group that is only shifted (translate) are fine; rotated or scaled ones are left alone.
    const inv = s.getCTM() && s.getCTM().inverse();
    const shiftOf = t => { if (!inv || t.getAttribute("transform")) return null; const m = inv.multiply(t.getCTM()); return Math.abs(m.a - 1) < 1e-6 && Math.abs(m.d - 1) < 1e-6 && Math.abs(m.b) < 1e-6 && Math.abs(m.c) < 1e-6 ? [m.e, m.f] : null; };
    const texts = [], offs = [];
    s.querySelectorAll("text").forEach(t => { if (!t.textContent.trim()) return; const o = shiftOf(t); if (o) { texts.push(t); offs.push(o); } });
    if (!texts.length) return;
    s.dataset.tidy = "1";
    const nums = texts.filter(t => NUM.test(t.textContent.trim())).length;
    const segs = segmentsOf(s);
    const vb = s.viewBox.baseVal, pad = 6;
    const box = (t, i) => { const b = t.getBBox(), [ox, oy] = offs[i]; return { x1: b.x + ox - 0.5, x2: b.x + ox + b.width + 0.5, y1: b.y + oy + b.height * 0.17, y2: b.y + oy + b.height * 0.8 }; };
    const boxes = texts.map(box);
    const bad = (b, i) => segs.some(g => hits(g, b)) || boxes.some((o, k) => k !== i && meets(o, b));
    texts.forEach((t, i) => {
      // Axis and scale numbers only dodge other labels, and only a little, so they stay by their tick.
      const axisNum = nums >= 6 && NUM.test(t.textContent.trim());
      const clash = axisNum ? (b => boxes.some((o, k) => k !== i && meets(o, b))) : (b => bad(b, i));
      if (!clash(boxes[i])) return;
      const b = boxes[i], cx = (b.x1 + b.x2) / 2, cy = (b.y1 + b.y2) / 2;
      // Push away from the lines it touches first.
      let px = 0, py = 0;
      segs.forEach(([p, q]) => { if (!hits([p, q], b)) return; const dx = q[0] - p[0], dy = q[1] - p[1], L2 = dx * dx + dy * dy || 1; let u = ((cx - p[0]) * dx + (cy - p[1]) * dy) / L2; u = Math.max(0, Math.min(1, u)); const nx = cx - (p[0] + u * dx), ny = cy - (p[1] + u * dy), d = Math.hypot(nx, ny) || 1; px += nx / d; py += ny / d; });
      boxes.forEach((o, k) => { if (k === i || !meets(o, b)) return; const nx = cx - (o.x1 + o.x2) / 2, ny = cy - (o.y1 + o.y2) / 2, d = Math.hypot(nx, ny) || 1; px += nx / d; py += ny / d; });
      const a0 = Math.atan2(py, px), dirs = [];
      for (let k = 0; k < 24; k++) dirs.push(a0 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI / 12);
      for (const r of RADII) for (const a of dirs) {
        if (axisNum && r > 6) return;
        const dx = r * Math.cos(a), dy = r * Math.sin(a), nb = shift(b, dx, dy);
        if (nb.x1 < vb.x - pad || nb.x2 > vb.x + vb.width + pad || nb.y1 < vb.y - pad || nb.y2 > vb.y + vb.height + pad) continue;
        if (clash(nb)) continue;
        t.setAttribute("x", +(+t.getAttribute("x") + dx).toFixed(2));
        t.setAttribute("y", +(+t.getAttribute("y") + dy).toFixed(2));
        boxes[i] = nb; return;
      }
    });
  }
  function run(root) {
    (root || document).querySelectorAll("svg.dg").forEach(s => { try { tidy(s); } catch (e) { /* leave the diagram as drawn */ } });
    document.documentElement.dataset.tidy = "done";
  }
  window.addEventListener("beforeprint", () => run());
  return run;
})();
