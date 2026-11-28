// Year 9 Autumn: Rearranging formulae. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, path, defs, PEN } = window.D;

// Function machine: forward row (input → ops → output) and, if back = true, the inverse row underneath.
function machine(inp, ops, out, inv, label) {
  const bw = 78, gap = 46, x0 = 50, y1 = 34, y2 = 112, bh = 40;
  const W = x0 + ops.length * (bw + gap) + 60;
  let s = defs;
  const row = (y, labs, a, b, blue) => {
    s += t(x0 - 26, y, a, { size: 17, b: true, c: blue ? PEN : undefined });
    labs.forEach((op, i) => {
      const x = x0 + gap / 2 + i * (bw + gap);
      s += `<rect x="${x}" y="${y - bh / 2}" width="${bw}" height="${bh}" rx="8" fill="#fff" stroke="${blue ? PEN : "#17223b"}" stroke-width="2"/>` + t(x + bw / 2, y, op, { size: 16, b: true, c: blue ? PEN : undefined });
    });
    s += t(W - 30, y, b, { size: 17, b: true, c: blue ? PEN : undefined });
  };
  const bx = i => x0 + gap / 2 + i * (bw + gap), n = ops.length;
  const L = i => i ? bx(i - 1) + bw + 4 : x0 - 10, R = i => i === n ? W - 48 : bx(i) - 4;
  row(y1, ops, inp, out);
  for (let i = 0; i <= n; i++) s += path(`M${L(i)},${y1} L${R(i)},${y1}`, { arrow: true });
  if (inv) {
    row(y2, inv, inp, out, true);
    for (let i = 0; i <= n; i++) s += path(`M${R(i)},${y2} L${L(i)},${y2}`, { c: PEN, arrow: true });
  }
  return svg(W, inv ? 140 : 62, s, label, W);
}

const rect = (l, w, label) => svg(260, 140, poly([[40, 20], [200, 20], [200, 100], [40, 100]]) + t(120, 120, l, { size: 16 }) + t(214, 60, w, { size: 16, a: "start" }), label, 260);
const trap = svg(280, 160, poly([[90, 25], [170, 25], [230, 115], [40, 115]]) + ln(130, 25, 130, 115, { dash: "5 4", w: 1.5 }) +
  path("M130,105 L140,105 L140,115", { w: 1.5 }) + t(130, 12, "a", { size: 16 }) + t(135, 134, "b", { size: 16 }) + t(120, 70, "h", { size: 16, a: "end" }),
  "Trapezium with parallel sides a on top and b on the bottom, and perpendicular height h.", 280);

NOTES.U675 = {
  notes: [
    { h: "What is the subject?" },
    { p: "The **subject** of a formula is the letter on its own on one side. In P = 4s, the subject is P." },
    { p: "To **change the subject**, get a different letter on its own. You use the same balancing as solving an equation: do the **inverse** operation to both sides." },
    { table: { head: ["Operation", "Inverse"], rows: [["+ add", "− subtract"], ["− subtract", "+ add"], ["× multiply", "÷ divide"], ["÷ divide", "× multiply"], ["square", "square root"]] } },
    { svg: machine("s", ["× 4"], "P", ["÷ 4"], "Function machine: s times 4 gives P. The inverse machine: P divided by 4 gives s."), cap: "P = 4s. Going backwards through the machine: s = {P/4}" },
    { ex: { q: "Make s the subject of P = 4s.", w: ["s is multiplied by 4, so divide both sides by 4", "**s = {P/4}**"] } },
    { ex: { q: "Make x the subject of y = x − 9.", w: ["9 is subtracted from x, so add 9 to both sides", "**x = y + 9**"] } },
    { ex: { q: "Make t the subject of d = st.", w: ["t is multiplied by s, so divide both sides by s", "**t = {d/s}**"] } },
    { ex: { q: "Make x the subject of y = {x/5}.", w: ["x is divided by 5, so multiply both sides by 5", "**x = 5y**"] } },
    { ex: { q: "Make s the subject of A = s².", w: ["s is squared, so square root both sides", "**s = √A**"] } },
    { tip: "Write the new subject on the left at the end: 5y = x becomes x = 5y. Both mean the same thing." }
  ],
  sheet: {
    title: "Changing the Subject: One Step",
    intro: "Show the inverse operation you use.",
    toolkit: ["+ ↔ −      × ↔ ÷      square ↔ √", "Do the same to both sides"],
    sections: [
      { name: "Section A – Fluency", note: "Make x the subject.", cols: true, qs: [
        { q: "y = x + 7", a: "x = y − 7" }, { q: "y = x − 12", a: "x = y + 12" }, { q: "y = 6x", a: "x = {y/6}" },
        { q: "y = {x/4}", a: "x = 4y" }, { q: "m = x + p", a: "x = m − p" }, { q: "k = ax", a: "x = {k/a}" },
        { q: "y = x²", a: "x = √y" }, { q: "t = √x", a: "x = t²" }, { q: "w = x − h", a: "x = w + h" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Formula", "Make … the subject", "New formula"], rows: [
        { cells: ["P = 4s", "s", null], ans: [null, null, "s = {P/4}"] },
        { cells: ["C = πd", "d", null], ans: [null, null, "d = {C/π}"] },
        { cells: ["V = IR", "I", null], ans: [null, null, "I = {V/R}"] },
        { cells: ["A = lw", "l", null], ans: [null, null, "l = {A/w}"] },
        { cells: ["F = ma", "a", null], ans: [null, null, "a = {F/m}"] },
        { cells: ["T = {D/S}", "D", null], ans: [null, null, "D = TS"] }
      ] } },
      { name: "Section C – Function machines", note: "Use the machine to make x the subject.", qs: [
        { q: "y = x + 15", svg: machine("x", ["+ 15"], "y", [""], "Function machine: x plus 15 gives y, with a blank inverse machine underneath."), a: "x = y − 15", asvg: machine("x", ["+ 15"], "y", ["− 15"], "Inverse machine: y minus 15 gives x.") },
        { q: "y = 8x", svg: machine("x", ["× 8"], "y", [""], "Function machine: x times 8 gives y, with a blank inverse machine underneath."), a: "x = {y/8}", asvg: machine("x", ["× 8"], "y", ["÷ 8"], "Inverse machine: y divided by 8 gives x.") }
      ] },
      { name: "Section D – Rearrange, then use it", qs: [
        { q: "The perimeter of a square is P = 4s. Make s the subject, then find s when P = 34 cm.", a: "s = 8.5 cm", w: ["s = {P/4}", "s = 34 ÷ 4"] },
        { q: "Speed: s = {d/t}. Make d the subject, then find d when s = 48 km/h and t = 2.5 hours.", a: "d = 120 km", w: ["d = st", "d = 48 × 2.5"] },
        { q: "The circumference of a circle is C = πd. Find d when C = 50 cm. Give your answer to 1 decimal place.", a: "d = 15.9 cm", w: ["d = {C/π}", "d = 50 ÷ π = 15.915…"] },
        { q: "The area of a square is A = s². A square has area 196 cm². Find the length of one side.", svg: svg(200, 150, poly([[40, 15], [150, 15], [150, 125], [40, 125]]) + t(95, 140, "s", { size: 16 }) + t(162, 70, "s", { size: 16, a: "start" }), "Square with side s.", 200), a: "s = 14 cm", w: ["s = √A", "s = √196"] },
        { q: "Cinema tickets cost £8 each, so the cost of n tickets is C = 8n. Make n the subject. How many tickets can you buy with £96?", a: "12 tickets", w: ["n = {C/8}", "n = 96 ÷ 8"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Make x the subject of y = x − 5.", lines: ["x = y − 5"], a: "x = y + 5", w: ["5 is subtracted from x, so the inverse is to add 5, not subtract"] },
        { q: "Make r the subject of C = 2πr.", lines: ["r = C − 2π"], a: "r = {C/2π}", w: ["r is multiplied by 2π, so divide by 2π instead of subtracting"] }
      ] }
    ],
    ext: { qs: [
      { q: "Make x the subject of y = {k/x}.", a: "x = {k/y}", w: ["Multiply by x: xy = k", "Divide by y"] },
      { q: "Make x the subject of y = a − x.", a: "x = a − y", w: ["Add x: x + y = a", "Subtract y"] },
      { q: "The area of a circle is A = πr². Find the radius of a circle with area 100 cm². Give your answer to 3 significant figures.", a: "r = 5.64 cm", w: ["r² = {A/π} = 31.83…", "r = √31.83… = 5.642…"] }
    ] }
  }
};

NOTES.U181 = {
  notes: [
    { h: "Undo in reverse order" },
    { p: "When the letter you want has had several things done to it, undo them **in reverse order**. Usually that means: deal with + and − first, then × and ÷." },
    { svg: machine("x", ["× 5", "+ 2"], "y", ["÷ 5", "− 2"], "Function machine: x times 5 then plus 2 gives y. The inverse: y minus 2 then divided by 5 gives x."), cap: "y = 5x + 2. Backwards: subtract 2 first, then divide by 5." },
    { ex: { q: "Make x the subject of y = 5x + 2.", w: ["Subtract 2: y − 2 = 5x", "Divide by 5: **x = {y − 2/5}**"] } },
    { ex: { q: "Make t the subject of v = u + at.", w: ["Subtract u: v − u = at", "Divide by a: **t = {v − u/a}**"] } },
    { ex: { q: "Make h the subject of A = {1/2}bh.", w: ["Multiply by 2: 2A = bh", "Divide by b: **h = {2A/b}**"] } },
    { ex: { q: "Make x the subject of y = {x + 1/4}.", w: ["Multiply by 4: 4y = x + 1", "Subtract 1: **x = 4y − 1**"] } },
    { h: "When the letter is subtracted" },
    { p: "If the letter you want is being taken away, add it to both sides first so it becomes positive." },
    { ex: { q: "Make x the subject of y = 10 − 2x.", w: ["Add 2x: y + 2x = 10", "Subtract y: 2x = 10 − y", "Divide by 2: **x = {10 − y/2}**"] } },
    { h: "Squares and roots" },
    { ex: { q: "Make v the subject of E = {1/2}mv².", w: ["Multiply by 2: 2E = mv²", "Divide by m: {2E/m} = v²", "Square root: **v = √{2E/m}**"] } },
    { tip: "Check by substituting numbers. If y = 5x + 2 and x = 3, then y = 17. Your answer gives x = (17 − 2) ÷ 5 = 3 ✓" }
  ],
  sheet: {
    title: "Changing the Subject: Two or More Steps",
    intro: "Show each step.",
    toolkit: ["Undo in reverse order: + and − first, then × and ÷", "Letter subtracted? Add it to both sides first"],
    sections: [
      { name: "Section A – Fluency", note: "Make x the subject.", cols: true, qs: [
        { q: "y = 3x + 5", a: "x = {y − 5/3}" }, { q: "y = 4x − 7", a: "x = {y + 7/4}" }, { q: "y = {x/2} + 6", a: "x = 2(y − 6)", w: ["y − 6 = {x/2}"] },
        { q: "y = {x + 3/5}", a: "x = 5y − 3", w: ["5y = x + 3"] }, { q: "y = 2(x − 1)", a: "x = {y/2} + 1", w: ["{y/2} = x − 1"] }, { q: "y = ax + b", a: "x = {y − b/a}" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Formula", "Make … the subject", "New formula"], rows: [
        { cells: ["v = u + at", "a", null], ans: [null, null, "a = {v − u/t}"] },
        { cells: ["A = {1/2}bh", "b", null], ans: [null, null, "b = {2A/h}"] },
        { cells: ["y = mx + c", "m", null], ans: [null, null, "m = {y − c/x}"] },
        { cells: ["P = 2l + 2w", "l", null], ans: [null, null, "l = {P − 2w/2}"] },
        { cells: ["s = {(u + v)t/2}", "t", null], ans: [null, null, "t = {2s/u + v}"] },
        { cells: ["E = {1/2}mv²", "v", null], ans: [null, null, "v = √{2E/m}"] }
      ] } },
      { name: "Section C – The letter is subtracted", cols: true, qs: [
        { q: "Make x the subject of y = 10 − 2x.", a: "x = {10 − y/2}", w: ["2x = 10 − y"] },
        { q: "Make x the subject of y = 5 − x.", a: "x = 5 − y" },
        { q: "Make q the subject of p = 20 − 4q.", a: "q = {20 − p/4}", w: ["4q = 20 − p"] },
        { q: "Make x the subject of y = 3 − {x/4}.", a: "x = 4(3 − y)", w: ["{x/4} = 3 − y"] }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "The perimeter of this rectangle is P = 2l + 2w. Make w the subject, then find w when P = 30 cm and l = 9 cm.", svg: rect("l", "w", "Rectangle with length l and width w."), a: "w = 6 cm", w: ["w = {P − 2l/2}", "w = (30 − 18) ÷ 2"] },
        { q: "To change °C to °F you use F = 1.8C + 32. Make C the subject, then change 86 °F into °C.", a: "30 °C", w: ["C = {F − 32/1.8}", "C = 54 ÷ 1.8"] },
        { q: "A taxi costs £3 plus £1.50 per mile, so C = 3 + 1.5m. Make m the subject. How far can you travel for £18?", a: "10 miles", w: ["m = {C − 3/1.5}", "m = 15 ÷ 1.5"] },
        { q: "The area of a trapezium is A = {1/2}(a + b)h. Make h the subject, then find h when A = 45 cm², a = 7 cm and b = 11 cm.", svg: trap, a: "h = 5 cm", w: ["h = {2A/a + b}", "h = 90 ÷ 18"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Make x the subject of y = 4x + 3.", lines: ["{y/4} = x + 3", "x = {y/4} − 3"], a: "x = {y − 3/4}", w: ["Dividing by 4 must divide every term, so 3 becomes {3/4}. Subtract 3 first instead"] },
        { q: "Make h the subject of A = {1/2}bh.", lines: ["h = {A/2b}"], a: "h = {2A/b}", w: ["The inverse of halving is multiplying by 2, so the 2 goes on top"] }
      ] }
    ],
    ext: { qs: [
      { q: "Make x the subject of 3(x + a) = y.", a: "x = {y/3} − a", w: ["x + a = {y/3}"] },
      { q: "Make x the subject of ax + b = cx + d.", a: "x = {d − b/a − c}", w: ["ax − cx = d − b", "x(a − c) = d − b"] },
      { q: "The volume of a cylinder is V = πr²h. Make r the subject, then find r when V = 500 cm³ and h = 10 cm. Give your answer to 3 significant figures.", a: "r = 3.99 cm", w: ["r = √{V/πh}", "r = √(500 ÷ 10π) = √15.915… = 3.989…"] }
    ] }
  }
};
})();
