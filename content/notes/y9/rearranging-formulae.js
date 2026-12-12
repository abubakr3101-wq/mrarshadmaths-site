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

// Cuboid and cylinder sketches for the extensions.
function cuboid(labs, label) {
  const x0 = 60, y0 = 60, w = 200, h = 100, dx = 60, dy = 45;
  let st = poly([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], { fill: "rgba(29,78,216,0.10)" }) + poly([[x0, y0], [x0 + dx, y0 - dy], [x0 + w + dx, y0 - dy], [x0 + w, y0]]) + poly([[x0 + w, y0], [x0 + w + dx, y0 - dy], [x0 + w + dx, y0 + h - dy], [x0 + w, y0 + h]]);
  st += t(x0 + w / 2, y0 + h + 18, labs[0], { size: 16 }) + t(x0 - 8, y0 + h / 2, labs[1], { size: 16, a: "end" }) + t(x0 + w + dx / 2 + 10, y0 + h - dy / 2 + 8, labs[2], { size: 16, a: "start" });
  return big(svg(x0 + w + dx + 70, y0 + h + 32, st, label, x0 + w + dx + 70));
}
function cylinder(rl, hl, label) {
  const cx = 130, rx = 80, ry = 22, top = 40, bot = 190;
  let st = `<path d="M${cx - rx},${top} L${cx - rx},${bot} A${rx},${ry} 0 0 0 ${cx + rx},${bot} L${cx + rx},${top}" fill="rgba(29,78,216,0.10)" stroke="#17223b" stroke-width="2"/>` + `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="#fff" stroke="#17223b" stroke-width="2"/>`;
  st += ln(cx, top, cx + rx, top, { w: 1.6 }) + t(cx + rx / 2, top - 10, rl, { size: 16 }) + t(cx + rx + 10, (top + bot) / 2, hl, { size: 16, a: "start" });
  return big(svg(280, bot + ry + 8, st, label, 280));
}
const big = x => x.replace('class="dg"', 'class="dg big"');
const circ = (lab, label) => big(svg(220, 200, `<circle cx="110" cy="100" r="85" fill="rgba(29,78,216,0.10)" stroke="#17223b" stroke-width="2"/>` + ln(110, 100, 195, 100) + `<circle cx="110" cy="100" r="3" fill="#17223b"/>` + t(152, 86, lab, { size: 16 }), label, 220));

NOTES.U675 = {
  notes: [
    { h: "What is the subject?" },
    { p: "The **subject** of a formula is the letter on its own on one side. In P = 4s, the subject is P." },
    { p: "To **change the subject**, get a different letter on its own. You use the same balancing as solving an equation: do the **inverse** operation to both sides." },
    { table: { head: ["Operation", "Inverse"], rows: [["+ add", "− subtract"], ["− subtract", "+ add"], ["× multiply", "÷ divide"], ["÷ divide", "× multiply"], ["square", "square root (±)"], ["square root", "square"], ["cube root", "cube"]] } },
    { svg: machine("s", ["× 4"], "P", ["÷ 4"], "Function machine: s times 4 gives P. The inverse machine: P divided by 4 gives s."), cap: "P = 4s. Going backwards through the machine: s = {P/4}" },
    { h: "Adding and subtracting" },
    { ex: { q: "Make x the subject of x − 9 = y and of k = x + m.", w: ["Add 9 to both sides: **x = y + 9**", "Subtract m from both sides: **x = k − m**"] } },
    { ex: { q: "Make y the subject of y − 4a = 7b.", w: ["4a is subtracted from y, so add 4a to both sides", "**y = 7b + 4a**"] } },
    { h: "Multiplying and dividing" },
    { ex: { q: "Make t the subject of d = st, and x the subject of y = {x/5}.", w: ["Divide both sides by s: **t = {d/s}**", "Multiply both sides by 5: **x = 5y**"] } },
    { ex: { q: "Make z the subject of {z/6} = pq.", w: ["z is divided by 6, so multiply both sides by 6", "**z = 6pq**"] } },
    { h: "Powers and roots" },
    { ex: { q: "Make x the subject of x² = k.", w: ["Square root both sides. A square root can be positive or negative", "**x = ±√k**"] } },
    { ex: { q: "Make x the subject of √x = m, and of ∛x = n.", w: ["Square both sides: **x = m²**", "Cube both sides: **x = n³**"] } },
    { h: "Formulae from real life" },
    { ex: { q: "Density is d = {m/v}, where m is mass and v is volume. Make m the subject, then find the mass of a block with density 300 kg/m³ and volume 6 m³.", w: ["Multiply both sides by v: m = dv", "m = 300 × 6 = **1800 kg**"] } },
    { tip: "Write the new subject on the left at the end: 5y = x becomes x = 5y. Both mean the same thing." }
  ],
  sheet: {
    title: "Changing the Subject: One Step",
    intro: "Show the inverse operation you use.",
    toolkit: ["+ ↔ −      × ↔ ÷", "square ↔ ±√      cube ↔ ∛", "Do the same to both sides"],
    sections: [
      { name: "Section A – Fluency", note: "Make x the subject.", cols: true, qs: [
        { q: "x + 7 = y", a: "x = y − 7" },
        { q: "x − 12 = y", a: "x = y + 12" },
        { q: "m = x + p", a: "x = m − p" },
        { q: "w = x − h", a: "x = w + h" },
        { q: "y = 6x", a: "x = {y/6}" },
        { q: "k = ax", a: "x = {k/a}" },
        { q: "y = {x/4}", a: "x = 4y" },
        { q: "{x/r} = t", a: "x = rt" },
        { q: "x − 3a = 8b", a: "x = 8b + 3a" },
        { q: "x + 2p = 5q", a: "x = 5q − 2p" },
        { q: "{x/3} = mn", a: "x = 3mn" },
        { q: "{x/7} = gh", a: "x = 7gh" }
      ] },
      { name: "Section B – Powers and roots", note: "Make x the subject.", cols: true, qs: [
        { q: "x² = p", a: "x = ±√p" },
        { q: "x² = 5t", a: "x = ±√(5t)" },
        { q: "√x = w", a: "x = w²" },
        { q: "∛x = h", a: "x = h³" }
      ] },
      { name: "Section C – Complete the table", table: { head: ["Formula", "Make … the subject", "New formula"], rows: [
        { cells: ["P = 4s", "s", null], ans: [null, null, "s = {P/4}"] },
        { cells: ["C = πd", "d", null], ans: [null, null, "d = {C/π}"] },
        { cells: ["V = IR", "I", null], ans: [null, null, "I = {V/R}"] },
        { cells: ["F = ma", "a", null], ans: [null, null, "a = {F/m}"] },
        { cells: ["T = {D/S}", "D", null], ans: [null, null, "D = TS"] },
        { cells: ["A = s²", "s", null], ans: [null, null, "s = √A (a length is positive)"] }
      ] } },
      { name: "Section D – Rearrange, then use it", qs: [
        { q: "Pressure is P = {F/A}, where F is force and A is area. Make F the subject, then find the force when P = 6 N/m² and A = 4.5 m².", a: "F = 27 N", w: ["F = PA", "F = 6 × 4.5"] },
        { q: "Speed is s = {d/t}. Make d the subject, then find d when s = 48 km/h and t = 2.5 hours.", a: "d = 120 km", w: ["d = st", "d = 48 × 2.5"] },
        { q: "The circumference of a circle is C = πd. Find d when C = 50 cm. Give your answer to 1 decimal place.", a: "d = 15.9 cm", w: ["d = {C/π}", "d = 50 ÷ π = 15.915…"] },
        { q: "The area of a square is A = s². A square has area 196 cm². Find the length of one side.", svg: svg(200, 150, poly([[40, 15], [150, 15], [150, 125], [40, 125]]) + t(95, 140, "s", { size: 16 }) + t(162, 70, "s", { size: 16, a: "start" }), "Square with side s.", 200), a: "s = 14 cm", w: ["s = √A", "s = √196 (a length cannot be −14)"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Make x the subject of x − 5 = y.", lines: ["x = y − 5"], a: "x = y + 5", w: ["5 is subtracted from x, so the inverse is to add 5"] },
        { q: "Make x the subject of x² = 49.", lines: ["x = 7"], a: "x = ±7", w: ["(−7)² = 49 as well, so x = 7 or x = −7"] }
      ] }
    ],
    ext: { qs: [
      { q: "The volume of a cuboid is V = lwh. Make h the subject, then find the height of this cuboid when its volume is 360 cm³.", svg: cuboid(["l = 12 cm", "h", "w = 5 cm"], "A cuboid with length 12 cm, width 5 cm and height h."), a: "h = 6 cm", w: ["Divide both sides by lw: h = {V/lw}", "h = 360 ÷ 60"] },
      { q: "The area of a circle is A = πr². Make r the subject, then find the radius of a circle with area 100 cm². Give your answer to 3 significant figures.", svg: circ("r", "A circle with radius r."), a: "r = √{A/π}, r = 5.64 cm", w: ["r² = {A/π} = 31.83…", "r = √31.83… = 5.642… (a radius is positive)"] },
      { q: "A cube has volume V = s³. Make s the subject. A cube has the same volume as the cuboid in E1. Find the length of its edge to 1 decimal place.", a: "s = ∛V, s = 7.1 cm", w: ["s = ∛360 = 7.113…"] }
    ] }
  }
};

NOTES.U181 = {
  notes: [
    { h: "Undo in reverse order" },
    { p: "When the letter you want has had several things done to it, undo them **in reverse order**. Usually that means: deal with + and − first, then × and ÷." },
    { svg: machine("x", ["× 5", "+ 2"], "y", ["÷ 5", "− 2"], "Function machine: x times 5 then plus 2 gives y. The inverse: y minus 2 then divided by 5 gives x."), cap: "y = 5x + 2. Backwards: subtract 2 first, then divide by 5." },
    { ex: { q: "Make x the subject of 5x + 2 = y.", w: ["Subtract 2: 5x = y − 2", "Divide by 5: **x = {y − 2/5}**"] } },
    { ex: { q: "Make b the subject of t = {b + m/c}.", w: ["Multiply by c: ct = b + m", "Subtract m: **b = ct − m**"] } },
    { h: "Brackets" },
    { ex: { q: "Make t the subject of h = rt − 4, and of h = r(t − 4).", w: ["h + 4 = rt, so **t = {h + 4/r}**", "Divide by r first: {h/r} = t − 4, so **t = {h/r} + 4**"] } },
    { ex: { q: "Make x the subject of ax + Nt = 9.", w: ["Subtract Nt: ax = 9 − Nt", "Divide by a: **x = {9 − Nt/a}**"] } },
    { h: "Squares and roots" },
    { ex: { q: "Make h the subject of y = 5 + √h.", w: ["Subtract 5: y − 5 = √h", "Square: **h = (y − 5)²**"] } },
    { ex: { q: "Make c the subject of k = (c − r)².", w: ["Square root: ±√k = c − r", "Add r: **c = r ± √k**"] } },
    { h: "The letter on the bottom, or subtracted" },
    { ex: { q: "Make x the subject of {a/x} = t.", w: ["Multiply by x: a = tx", "Divide by t: **x = {a/t}**"] } },
    { ex: { q: "Make m the subject of t = h − m.", w: ["Add m: t + m = h", "Subtract t: **m = h − t**"] } },
    { h: "Three steps and real-life formulae" },
    { ex: { q: "Make h the subject of {h/5y} + m = p.", w: ["Subtract m: {h/5y} = p − m", "Multiply by 5y: **h = 5y(p − m)**"] } },
    { ex: { q: "The sum of the interior angles of a polygon is S = 180(n − 2). Make n the subject, then find n when S = 1080°.", w: ["Divide by 180: {S/180} = n − 2", "n = {S/180} + 2", "n = 6 + 2 = **8**"] } },
    { tip: "Check by substituting numbers. If y = 5x + 2 and x = 3, then y = 17. Your answer gives x = (17 − 2) ÷ 5 = 3 ✓" }
  ],
  sheet: {
    title: "Changing the Subject: Two or More Steps",
    intro: "Show each step.",
    toolkit: ["Undo in reverse order: + and − first, then × and ÷", "Letter subtracted or on the bottom? Move it first", "Square root: remember ±"],
    sections: [
      { name: "Section A – Fluency", note: "Make x the subject.", cols: true, qs: [
        { q: "3x + 5 = y", a: "x = {y − 5/3}" },
        { q: "4x − 7 = y", a: "x = {y + 7/4}" },
        { q: "a = {x + 3/5}", a: "x = 5a − 3" },
        { q: "k = {x − f/n}", a: "x = kn + f" },
        { q: "h = rx − 6", a: "x = {h + 6/r}" },
        { q: "h = r(x − 6)", a: "x = {h/r} + 6" },
        { q: "mx − 2h = R", a: "x = {R + 2h/m}" },
        { q: "px + 4q = 9", a: "x = {9 − 4q/p}" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Formula", "Make … the subject", "New formula"], rows: [
        { cells: ["y = 8 + √h", "h", null], ans: [null, null, "h = (y − 8)²"] },
        { cells: ["t = √n + m", "n", null], ans: [null, null, "n = (t − m)²"] },
        { cells: ["k = (c − r)²", "c", null], ans: [null, null, "c = r ± √k"] },
        { cells: ["a = w² − f", "w", null], ans: [null, null, "w = ±√(a + f)"] },
        { cells: ["{a/x} = t", "x", null], ans: [null, null, "x = {a/t}"] },
        { cells: ["6 = q − f", "f", null], ans: [null, null, "f = q − 6"] }
      ] } },
      { name: "Section C – Three steps", qs: [
        { q: "Make h the subject of {h/7y} + m = p.", a: "h = 7y(p − m)" },
        { q: "Make b the subject of {ab/r} − 5 = f.", a: "b = {r(f + 5)/a}", w: ["{ab/r} = f + 5", "ab = r(f + 5)"] },
        { q: "Make x the subject of y = 2 − 3x.", a: "x = {2 − y/3}", w: ["3x = 2 − y"] },
        { q: "Make x the subject of {k/x} + 4 = w.", a: "x = {k/w − 4}", w: ["{k/x} = w − 4", "k = x(w − 4)"] }
      ] },
      { name: "Section D – Rearrange, then use it", qs: [
        { q: "The area of a trapezium is A = {1/2}(a + b)h. Make a the subject, then find a when A = 40 cm², h = 5 cm and b = 7 cm.", svg: trap, a: "a = {2A/h} − b, a = 9 cm", w: ["2A = (a + b)h", "{2A/h} = a + b", "a = 80 ÷ 5 − 7"] },
        { q: "The sum of the interior angles of a polygon is S = 180(n − 2). Make n the subject, then find n when S = 1440°.", a: "n = {S/180} + 2, n = 10", w: ["1440 ÷ 180 = 8", "8 + 2"] },
        { q: "To change °C to °F you use F = 1.8C + 32. Make C the subject, then change 86 °F into °C.", a: "30 °C", w: ["C = {F − 32/1.8}", "C = 54 ÷ 1.8"] },
        { q: "The perimeter of this rectangle is P = 2l + 2w. Make w the subject, then find w when P = 30 cm and l = 9 cm.", svg: rect("l", "w", "Rectangle with length l and width w."), a: "w = 6 cm", w: ["w = {P − 2l/2}", "w = (30 − 18) ÷ 2"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Make x the subject of y = 4x + 3.", lines: ["{y/4} = x + 3", "x = {y/4} − 3"], a: "x = {y − 3/4}", w: ["Dividing by 4 must divide every term, so 3 becomes {3/4}. Subtract 3 first instead"] },
        { q: "Make h the subject of y = 8 + √h.", lines: ["h = y² − 8"], a: "h = (y − 8)²", w: ["Subtract 8 first, then square the whole of y − 8"] }
      ] }
    ],
    ext: { qs: [
      { q: "The volume of a cylinder is V = πr²h. Make r the subject, then find r when V = 500 cm³ and h = 10 cm. Give your answer to 3 significant figures.", svg: cylinder("r", "h", "A cylinder with radius r and height h."), a: "r = √{V/πh}, r = 3.99 cm", w: ["r² = {V/πh}", "r = √(500 ÷ 10π) = √15.915… = 3.989…"] },
      { q: "Write a formula for the perimeter P of this rectangle. Make x the subject, then find x when P = 60 cm.", svg: rect("3x + 2", "x", "Rectangle with length 3x + 2 and width x."), a: "P = 8x + 4, x = {P − 4/8}, x = 7 cm", w: ["P = 2(3x + 2) + 2x = 8x + 4", "x = 56 ÷ 8"] },
      { q: "Make x the subject of ax + b = cx + d.", a: "x = {d − b/a − c}", w: ["ax − cx = d − b", "x(a − c) = d − b"] }
    ] }
  }
};
const S = (sub, rhs) => ({ sub, rhs });
NOTES.U675.t = [
  ["Make x the subject of x − 7 = y and of k = x + p.", [["x − 7 = y", S("x", "y + 7")], ["k = x + p", S("x", "k − p")]], "Do the opposite: + 7, then − p.", ["Add 7 to both sides: x = y + 7", "Subtract p from both sides: x = k − p"]],
  ["Make y the subject of y − 3c = 5d.", S("y", "5d + 3c"), "3c is subtracted from y, so add 3c to both sides.", ["Add 3c to both sides", "y = 5d + 3c"]],
  ["Make t the subject of v = at, and x the subject of y = {x/4}.", [["v = at", S("t", "v/a")], ["y = {x/4}", S("x", "4y")]], "Divide by a. Multiply by 4.", ["Divide both sides by a: t = {v/a}", "Multiply both sides by 4: x = 4y"]],
  ["Make w the subject of {w/3} = mn.", S("w", "3mn"), "w is divided by 3, so multiply both sides by 3.", ["Multiply both sides by 3", "w = 3mn"]],
  ["Make r the subject of r² = a.", "±√a|±√(a)|+-√a|± √a", "Square root both sides. It can be positive or negative.", ["Square root both sides", "r = ±√a"], { pre: "r =", keys: ["√", "±"], label: "Your answer" }],
  ["Make x the subject of √x = p, and of ∛x = q.", [["√x = p", S("x", "p²")], ["∛x = q", S("x", "q³")]], "Square both sides. Cube both sides.", ["Square both sides: x = p²", "Cube both sides: x = q³"]],
  ["Speed is s = {d/t}, where d is distance and t is time. Make d the subject, then find the distance when s = 12 m/s and t = 35 s.", [["d =", S("d", "st")], ["Distance", 420, { u: "m" }]], "Multiply both sides by t.", ["d = st", "d = 12 × 35 = 420 m"]]
];
NOTES.U675.g = [["To undo + 5, [?subtract] 5 from both sides.", "To undo × 3, [?divide] both sides by 3.", "To undo a square, take the square [?root]."], ["subtract", "divide", "root", "add"]];
NOTES.U181.t = [
  ["Make x the subject of 3x + 4 = y.", S("x", "(y − 4)/3"), "Subtract 4, then divide by 3.", ["Subtract 4: 3x = y − 4", "Divide by 3: x = {y − 4/3}"]],
  ["Make a the subject of p = {a + k/d}.", S("a", "dp − k"), "Multiply by d, then subtract k.", ["Multiply by d: dp = a + k", "Subtract k: a = dp − k"]],
  ["Make t the subject of g = ft + 3, and of g = f(t + 3).", [["g = ft + 3", S("t", "(g − 3)/f")], ["g = f(t + 3)", S("t", "g/f − 3")]], "For the bracket, divide by f first.", ["g − 3 = ft, so t = {g − 3/f}", "{g/f} = t + 3, so t = {g/f} − 3"]],
  ["Make y the subject of by + cd = 7.", S("y", "(7 − cd)/b"), "Subtract cd, then divide by b.", ["Subtract cd: by = 7 − cd", "Divide by b: y = {7 − cd/b}"]],
  ["Make k the subject of m = 2 + √k.", S("k", "(m − 2)²"), "Subtract 2, then square.", ["Subtract 2: m − 2 = √k", "Square: k = (m − 2)²"]],
  ["Make b the subject of h = (b + s)².", "−s ± √h|± √h − s|±√h − s|-s ± √h|−s±√h", "Square root (±), then subtract s.", ["Square root: ±√h = b + s", "Subtract s: b = −s ± √h"], { pre: "b =", keys: ["√", "±"], label: "Your answer" }],
  ["Make x the subject of {c/x} = d.", S("x", "c/d"), "Multiply by x, then divide by d.", ["Multiply by x: c = dx", "Divide by d: x = {c/d}"]],
  ["Make n the subject of w = v − n.", S("n", "v − w"), "Add n, then subtract w.", ["Add n: w + n = v", "Subtract w: n = v − w"]],
  ["Make g the subject of {g/3k} + r = s.", S("g", "3k(s − r)"), "Subtract r, then multiply by 3k.", ["Subtract r: {g/3k} = s − r", "Multiply by 3k: g = 3k(s − r)"]],
  ["The perimeter of a rectangle is p = 2(l + 5). Make l the subject, then find l when p = 36.", [["l =", S("l", "p/2 − 5")], ["Value of l", 13]], "Divide by 2, then subtract 5.", ["{p/2} = l + 5", "l = {p/2} − 5", "l = 18 − 5 = 13"]]
];
NOTES.U181.g = [["To make x the subject of y = 2x + 1, first [?subtract] 1, then [?divide] by 2."], ["subtract", "divide", "add", "multiply"]];
})();
