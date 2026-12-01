// Diagram helpers shared by the end of topic tests (window.TD). Built on window.D.
window.TD = (() => {
  const { svg, t, INK } = window.D;
  // Digit cards in a row, e.g. digits(["3", "8", "1", "6"]).
  function digits(list, label) {
    const w = 46, h = 56, gap = 14;
    let s = "";
    list.forEach((d, i) => { const x = 2 + i * (w + gap); s += `<rect x="${x}" y="2" width="${w}" height="${h}" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>` + t(x + w / 2, 2 + h / 2, d, { size: 26, b: true }); });
    const W = list.length * (w + gap) - gap + 4;
    return svg(W, h + 4, s, label, W);
  }
  // Empty answer boxes with a decimal point, e.g. slots("□□.□□").
  function slots(pattern, label) {
    const w = 42, h = 50; let x = 2, s = "";
    for (const c of pattern) {
      if (c === ".") { s += `<circle cx="${x + 8}" cy="${h - 4}" r="4" fill="${INK}"/>`; x += 18; }
      else { s += `<rect x="${x}" y="2" width="${w}" height="${h}" fill="#fff" stroke="${INK}" stroke-width="2"/>`; x += w + 8; }
    }
    return svg(x, h + 4, s, label, x);
  }
  // Addition pyramid of three bricks: top, then the two bottom bricks.
  function pyramid(top, left, right, label) {
    const w = 130, h = 46;
    const brick = (x, y, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="${INK}" stroke-width="2"/>` + t(x + w / 2, y + h / 2, s, { size: 19 });
    const s = brick(2 + w / 2, 2, top) + brick(2, 2 + h, left) + brick(2 + w, 2 + h, right);
    return svg(2 * w + 4, 2 * h + 4, s, label, 2 * w + 4);
  }
  // Balance scales: two pans with labelled boxes on each.
  function balance(left, right, label) {
    const bw = 64, bh = 36, gap = 8, pan = Math.max(left.length, right.length) * (bw + gap) + 20, W = pan * 2 + 60;
    const pile = (list, x0) => list.map((v, i) => { const x = x0 + 10 + i * (bw + gap); return `<rect x="${x}" y="30" width="${bw}" height="${bh}" fill="#fff" stroke="${INK}" stroke-width="2"/>` + t(x + bw / 2, 48, v, { size: 16, b: true }); }).join("");
    let s = `<line x1="10" y1="68" x2="${W - 10}" y2="68" stroke="${INK}" stroke-width="3"/>`;
    s += `<path d="M${W / 2 - 22},104 L${W / 2},68 L${W / 2 + 22},104 Z" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    s += pile(left, 10) + pile(right, W - pan - 10);
    return svg(W, 108, s, label, W);
  }
  return { digits, slots, pyramid, balance };
})();
