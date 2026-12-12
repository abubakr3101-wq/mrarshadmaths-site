// Year 8 Summer: Transforming shapes. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { plot, svg, t, ln, poly } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');
const SH = "rgba(29,78,216,0.28)", SH2 = "rgba(29,78,216,0.10)";
const move = (pts, dx, dy) => pts.map(p => [p[0] + dx, p[1] + dy]);
const cen = pts => [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];

// Coordinate grid with shapes [{p, l, f}] and dashed mirror lines [{x}|{y}|{m, c}, lab].
function TG(o, shapes = [], lines = [], label) {
  const x0 = o.x0 ?? -6, x1 = o.x1 ?? 6, y0 = o.y0 ?? -6, y1 = o.y1 ?? 6;
  return big(plot({ xmin: x0, xmax: x1, ymin: y0, ymax: y1, u: o.u || 24 }, P => {
    let s = "";
    lines.forEach(L => {
      const st = { dash: "7 5", w: 2.2 };
      if (L.x != null) { s += P.seg(L.x, y0, L.x, y1, st); if (L.lab) s += P.text(L.x + 0.2, y1 - 0.4, L.lab, { size: 13, b: true, a: "start", c: "#1d4ed8" }); }
      else if (L.y != null) { s += P.seg(x0, L.y, x1, L.y, st); if (L.lab) s += P.text(x1 - 0.2, L.y + 0.45, L.lab, { size: 13, b: true, a: "end", c: "#1d4ed8" }); }
      else { const a = Math.max(x0, (y0 - L.c) / L.m), b = Math.min(x1, (y1 - L.c) / L.m); s += P.seg(a, L.m * a + L.c, b, L.m * b + L.c, st); if (L.lab) s += P.text(b - 0.3, L.m * (b - 0.3) + L.c - 0.6, L.lab, { size: 13, b: true, a: "end", c: "#1d4ed8" }); }
    });
    shapes.forEach(S => { s += P.poly(S.p, { fill: S.f === false ? "none" : S.f2 ? SH2 : SH, c: "#17223b", w: 2, dash: S.dash }); if (S.l) { const [cx, cy] = S.at || cen(S.p); s += P.text(cx, cy, S.l, { size: 15, b: true }); } });
    (o.pts || []).forEach(p => { s += P.pt(p[0], p[1], p[2], { dx: p[3] ?? 8, dy: p[4] ?? -12 }); });
    return s;
  }, label));
}
// Squared grid with no axes. Shapes in grid squares (y downwards).
function plain(cols, rows, shapes, lines, label, u = 26) {
  let s = "";
  for (let i = 0; i <= cols; i++) s += ln(10 + i * u, 10, 10 + i * u, 10 + rows * u, { c: "#c9d6f0", w: 1 });
  for (let j = 0; j <= rows; j++) s += ln(10, 10 + j * u, 10 + cols * u, 10 + j * u, { c: "#c9d6f0", w: 1 });
  (lines || []).forEach(L => { s += ln(10 + L[0] * u, 10 + L[1] * u, 10 + L[2] * u, 10 + L[3] * u, { dash: "7 5", w: 2.2, c: "#1d4ed8" }); });
  shapes.forEach(S => { s += poly(S.p.map(p => [10 + p[0] * u, 10 + p[1] * u]), { fill: S.f2 ? SH2 : SH, w: 2 }); if (S.l) { const xs = S.p.map(q => q[0]), ys = S.p.map(q => q[1]); const [cx, cy] = S.at || [(Math.min(...xs) + Math.max(...xs)) / 2, Math.max(...ys) + 0.6]; s += t(10 + cx * u, 10 + cy * u, S.l, { size: 15, b: true }); } });
  return big(svg(cols * u + 20, rows * u + 20, s, label, cols * u + 20));
}

// An L-shaped "flag" with no symmetry, so turns and reflections are easy to spot.
const FLAG = [[0, 0], [1, 0], [1, 2], [2, 2], [2, 3], [0, 3]];
const flagAt = (x, y) => move(FLAG, x, y);
const rot90 = (pts, x, y) => pts.map(p => [x + p[1], y - p[0]]);
const mirX = (pts, x) => pts.map(p => [2 * x - p[0], p[1]]);

NOTES.M139 = {
  notes: [
    { h: "What is a translation?" },
    { p: "A **translation** slides a shape. Every point moves the same distance in the same direction. The shape does not turn and is not reflected, so the image is the same size, the same shape and faces the same way." },
    { svg: plain(16, 6, [{ p: flagAt(1, 1.5), l: "S" }, { p: flagAt(5, 1.5), l: "A", f2: true }, { p: rot90(FLAG, 9, 4.5), l: "B", f2: true }, { p: mirX(flagAt(13, 1.5), 14), l: "C", f2: true }], [], "Shape S and three images. A faces the same way as S. B has been rotated. C has been reflected."), cap: "A is a translation of S. B has been rotated and C has been reflected." },
    { h: "Describing a translation in words" },
    { p: "Say how far the shape moves **left or right**, then how far it moves **up or down**. Pick one corner and follow it." },
    { svg: TG({ x0: -1, x1: 8, y0: -1, y1: 6 }, [{ p: [[1, 3], [3, 3], [1, 5]], l: "A" }, { p: [[5, 1], [7, 1], [5, 3]], l: "B", f2: true }], [], "Triangle A with corners (1, 3), (3, 3), (1, 5) and triangle B with corners (5, 1), (7, 1), (5, 3)."), cap: "The corner (1, 3) moves to (5, 1)." },
    { ex: { q: "Describe the translation that maps A onto B.", w: ["(1, 3) to (5, 1): x goes up by 4, y goes down by 2", "**4 right and 2 down**"] } },
    { h: "Translating a shape" },
    { ex: { q: "A triangle has corners (1, 1), (3, 1) and (1, 4). Translate it 2 left and 3 up.", w: ["Take 2 from each x-coordinate and add 3 to each y-coordinate", "**(−1, 4), (1, 4) and (−1, 7)**"] } },
    { h: "When the shape and image overlap" },
    { svg: TG({ x0: -1, x1: 7, y0: -1, y1: 6 }, [{ p: [[1, 1], [4, 1], [4, 4], [1, 4]], l: "P", at: [2, 2] }, { p: [[3, 2], [6, 2], [6, 5], [3, 5]], l: "Q", f2: true, at: [5, 4] }], [], "Square P from (1, 1) to (4, 4) and square Q from (3, 2) to (6, 5). They overlap."), cap: "Don't count the gap between the shapes. Follow one corner: (1, 1) moves to (3, 2)." },
    { ex: { q: "Describe the translation that maps P onto Q.", w: ["(1, 1) to (3, 2)", "**2 right and 1 up**"] } },
    { h: "Working backwards" },
    { ex: { q: "A shape is translated 3 right and 1 down. The image has a corner at (4, 2). Where was this corner before?", w: ["Undo it: 3 left and 1 up", "**(1, 3)**"] } },
    { tip: "Count from a corner of the shape to the same corner of the image. Counting the gap between the shapes gives the wrong answer." }
  ],
  sheet: {
    title: "Translation",
    intro: "Follow one corner from the shape to its image.",
    toolkit: ["Translation: every point moves the same distance in the same direction", "Describe it as: ... left or right, then ... up or down"],
    sections: [
      { name: "Section A – Fluency", note: "Describe the translation that maps P onto each shape.", svg: TG({ x0: -6, x1: 6, y0: -6, y1: 6, u: 26 }, [{ p: [[-5, 1], [-2, 1], [-5, 3]], l: "P", at: [-4.2, 1.6] }, { p: [[1, 1], [4, 1], [1, 3]], l: "A", f2: true, at: [1.8, 1.6] }, { p: [[-5, -4], [-2, -4], [-5, -2]], l: "B", f2: true, at: [-4.2, -3.4] }, { p: [[2, -5], [5, -5], [2, -3]], l: "C", f2: true, at: [2.8, -4.4] }, { p: [[-2, 3], [1, 3], [-2, 5]], l: "D", f2: true, at: [-1.2, 3.6] }], [], "Triangle P with corners (−5, 1), (−2, 1), (−5, 3). Triangles A, B, C and D are translations of P."), cols: 2, qs: [
        { q: "P to A", a: "6 right" },
        { q: "P to B", a: "5 down" },
        { q: "P to C", a: "7 right and 6 down" },
        { q: "P to D", a: "3 right and 2 up" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Point", "Translation", "New point"], rows: [
        { cells: ["(2, 3)", "4 right, 1 up", null], ans: [null, null, "(6, 4)"] },
        { cells: ["(−1, 5)", "3 left, 2 down", null], ans: [null, null, "(−4, 3)"] },
        { cells: ["(0, −2)", "5 right, 6 up", null], ans: [null, null, "(5, 4)"] },
        { cells: ["(−3, −4)", "2 left, 3 up", null], ans: [null, null, "(−5, −1)"] },
        { cells: ["(4, 1)", null, "(1, −3)"], ans: [null, "3 left, 4 down", null] }
      ] } },
      { name: "Section C – Identify and draw", qs: [
        { q: "Which of A, B and C is a translation of shape S?", svg: plain(16, 6, [{ p: flagAt(1, 1.5), l: "S" }, { p: rot90(FLAG, 5, 4.5), l: "A", f2: true }, { p: flagAt(9, 2), l: "B", f2: true }, { p: mirX(flagAt(13, 1.5), 14), l: "C", f2: true }], [], "Shape S and three images A, B and C."), a: "B", w: ["A has been rotated", "C has been reflected"] },
        { q: "Translate triangle T 4 left and 2 down. Write the coordinates of the image.", svg: TG({ x0: -5, x1: 5, y0: -3, y1: 5, u: 24 }, [{ p: [[1, 1], [3, 1], [1, 4]], l: "T", at: [1.6, 1.8] }], [], "Triangle T with corners (1, 1), (3, 1) and (1, 4)."), a: "(−3, −1), (−1, −1), (−3, 2)" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Square P has corners (0, 0), (3, 0), (3, 3) and (0, 3). Square Q has corners (2, 1), (5, 1), (5, 4) and (2, 4). Describe the translation that maps P onto Q.", a: "2 right and 1 up", w: ["(0, 0) moves to (2, 1)"] },
        { q: "A triangle is translated 3 right and 2 down. The image has corners (2, −1), (4, −1) and (2, 2). Find the corners of the original triangle.", a: "(−1, 1), (1, 1), (−1, 4)", w: ["Undo: 3 left and 2 up"] },
        { q: "A point is translated 5 left and 2 up. It moves to (1, 7). Where did it start?", a: "(6, 5)", w: ["Undo: 5 right and 2 down"] },
        { q: "A shape is translated 3 right and 4 down, then 1 left and 6 up. Describe the single translation that does the same.", a: "2 right and 2 up", w: ["3 − 1 = 2 right", "6 − 4 = 2 up"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A corner moves from (1, 2) to (4, 7). Describe the translation.", lines: ["4 right and 7 up"], a: "3 right and 5 up", w: ["The new coordinates were used instead of the change", "4 − 1 = 3 and 7 − 2 = 5"] },
        { q: "Translate the point (2, 5) 3 left and 4 down.", lines: ["(2 + 3, 5 − 4) = (5, 1)"], a: "(−1, 1)", w: ["Left means take away from x", "2 − 3 = −1"] }
      ] }
    ],
    ext: { qs: [
      { q: "Shape A is translated 3 right and 2 up to give B. B is translated 4 left and 5 down to give C. Describe the translation that maps A onto C.", a: "1 left and 3 down", w: ["3 − 4 = −1, so 1 left", "2 − 5 = −3, so 3 down"] },
      { q: "A translation maps (−2, 3) onto (4, −1). Where does the same translation map (5, 0)?", a: "(11, −4)", w: ["The translation is 6 right and 4 down"] },
      { q: "A 2 by 2 square is translated so that the image overlaps exactly half of the square. Give two different translations that do this.", a: "For example: 1 right, 1 left, 1 up or 1 down", w: ["Moving 1 square sideways or up or down leaves half of it covered"] },
      { q: "Does a translation change the area or the perimeter of a shape? Explain your answer.", a: "No", w: ["The image is the same size and shape, so the area and perimeter stay the same"] }
    ] }
  }
};

// Shapes for reflections.
const tri = [[-5, 1], [-2, 1], [-2, 4]];
const refY = pts => pts.map(p => [-p[0], p[1]]), refX = pts => pts.map(p => [p[0], -p[1]]);

NOTES.M290 = {
  notes: [
    { h: "What is a reflection?" },
    { p: "A **reflection** makes a mirror image in a **mirror line**. Each point of the image is the same distance from the mirror line as the original, but on the other side. The image is the same size and shape, but it faces the opposite way." },
    { svg: plain(16, 6, [{ p: flagAt(1, 1.5), l: "S" }, { p: flagAt(5, 2), l: "A", f2: true }, { p: mirX(flagAt(9, 1.5), 10), l: "B", f2: true }, { p: rot90(FLAG, 13, 4.5), l: "C", f2: true }], [], "Shape S and three images. A has been translated. B has been reflected. C has been rotated."), cap: "B is a reflection of S. A has been translated and C has been rotated." },
    { h: "Reflecting a shape in a line" },
    { p: "Count how far each corner is from the mirror line, at right angles to the line. Count the same distance on the other side." },
    { svg: plain(14, 6, [{ p: [[2, 1], [4, 1], [4, 2], [3, 2], [3, 4], [2, 4]], l: "" }, { p: [[12, 1], [10, 1], [10, 2], [11, 2], [11, 4], [12, 4]], f2: true }], [[7, 0, 7, 6]], "A shape 3 squares to the left of a vertical mirror line, and its reflection 3 squares to the right."), cap: "The shape is 3 squares from the mirror, so the image is 3 squares from it on the other side." },
    { h: "Finding the mirror line" },
    { p: "The mirror line is exactly halfway between each point and its image." },
    { svg: plain(12, 8, [{ p: [[1, 2], [3, 2], [3, 3], [1, 5]] }, { p: [[11, 2], [9, 2], [9, 3], [11, 5]], f2: true }], [[6, 0, 6, 8]], "A shape and its reflection, with the mirror line drawn halfway between them."), cap: "Each corner is 5 squares from the line." },
    { h: "Reflecting in the axes" },
    { svg: TG({ x0: -6, x1: 6, y0: -5, y1: 5, u: 22 }, [{ p: tri, l: "A", at: [-3, 2] }, { p: refY(tri), l: "B", f2: true, at: [3, 2] }, { p: refX(tri), l: "C", f2: true, at: [-3, -2] }], [], "Triangle A in the top left. B is its reflection in the y-axis. C is its reflection in the x-axis."), cap: "B is A reflected in the y-axis. C is A reflected in the x-axis." },
    { list: ["Reflecting in the **x-axis**: x stays the same, y changes sign. (−5, 1) becomes (−5, −1).", "Reflecting in the **y-axis**: y stays the same, x changes sign. (−5, 1) becomes (5, 1)."] },
    { h: "Reflecting in a line like x = 1 or y = −1" },
    { svg: TG({ x0: -3, x1: 6, y0: -4, y1: 4, u: 24 }, [{ p: [[-2, 1], [0, 1], [-2, 3]], l: "P", at: [-1.4, 1.6] }, { p: [[4, 1], [2, 1], [4, 3]], l: "Q", f2: true, at: [3.4, 1.6] }], [{ x: 1, lab: "x = 1" }], "Triangle P with corners (−2, 1), (0, 1), (−2, 3), reflected in the line x = 1 to give Q."), cap: "(−2, 1) is 3 left of x = 1, so its image is 3 right of it: (4, 1)." },
    { ex: { q: "Describe the transformation that maps P onto Q.", w: ["**A reflection in the line x = 1**"] } },
    { tip: "To describe a reflection, you must give the equation of the mirror line, for example 'reflection in the y-axis' or 'reflection in the line y = −1'." }
  ],
  sheet: {
    title: "Reflection",
    intro: "Each point of the image is the same distance from the mirror line, on the other side.",
    toolkit: ["x-axis: (x, y) becomes (x, −y)     y-axis: (x, y) becomes (−x, y)", "Describe a reflection by giving the mirror line: 'reflection in the line x = 2'"],
    sections: [
      { name: "Section A – Fluency", note: "Reflect each point in the line given.", cols: true, qs: [
        { q: "(3, 2) in the x-axis", a: "(3, −2)" },
        { q: "(−4, 1) in the x-axis", a: "(−4, −1)" },
        { q: "(5, −3) in the y-axis", a: "(−5, −3)" },
        { q: "(−2, −6) in the y-axis", a: "(2, −6)" },
        { q: "(1, 4) in the line x = 3", a: "(5, 4)" },
        { q: "(6, 2) in the line y = 1", a: "(6, 0)" },
        { q: "(2, 5) in the line y = x", a: "(5, 2)" },
        { q: "(−3, 1) in the line x = −1", a: "(1, 1)" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Point", "Reflected in the x-axis", "Reflected in the y-axis"], rows: [
        { cells: ["(2, 3)", null, null], ans: [null, "(2, −3)", "(−2, 3)"] },
        { cells: ["(−4, 1)", null, null], ans: [null, "(−4, −1)", "(4, 1)"] },
        { cells: ["(5, −2)", null, null], ans: [null, "(5, 2)", "(−5, −2)"] },
        { cells: ["(−1, −6)", null, null], ans: [null, "(−1, 6)", "(1, −6)"] },
        { cells: ["(0, 4)", null, null], ans: [null, "(0, −4)", "(0, 4)"] }
      ] } },
      { name: "Section C – Describe the reflection", note: "Describe fully each reflection.", svg: TG({ x0: -6, x1: 6, y0: -7, y1: 5, u: 24 }, [{ p: tri, l: "A", at: [-3, 2] }, { p: refY(tri), l: "B", f2: true, at: [3, 2] }, { p: refX(tri), l: "C", f2: true, at: [-3, -2] }, { p: [[5, -3], [2, -3], [2, -6]], l: "D", f2: true, at: [3, -4] }], [], "Triangle A with corners (−5, 1), (−2, 1), (−2, 4). B has corners (5, 1), (2, 1), (2, 4). C has corners (−5, −1), (−2, −1), (−2, −4). D has corners (5, −3), (2, −3), (2, −6)."), cols: 2, qs: [
        { q: "A onto B", a: "Reflection in the y-axis" },
        { q: "A onto C", a: "Reflection in the x-axis" },
        { q: "B onto D", a: "Reflection in the line y = −1", w: ["(2, 1) and (2, −3) are each 2 from y = −1"] },
        { q: "C onto D", a: "It is not a reflection", w: ["C onto D is a translation 7 right and 2 down"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Reflect the triangle with corners (1, 2), (4, 2) and (1, 5) in the line x = 5. Write the coordinates of the image.", a: "(9, 2), (6, 2), (9, 5)", w: ["(1, 2) is 4 left of x = 5, so its image is 4 right: (9, 2)"] },
        { q: "Reflect the triangle with corners (1, 3), (2, 5) and (4, 4) in the line y = x.", a: "(3, 1), (5, 2), (4, 4)", w: ["Reflecting in y = x swaps the coordinates"] },
        { q: "A reflection maps the point (−3, 4) onto (5, 4). Find the equation of the mirror line.", a: "x = 1", w: ["Halfway between −3 and 5 is 1"] },
        { q: "A reflection maps the point (2, −1) onto (2, 7). Find the equation of the mirror line.", a: "y = 3", w: ["Halfway between −1 and 7 is 3"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Reflect the point (4, 3) in the x-axis.", lines: ["(−4, 3)"], a: "(4, −3)", w: ["The point was reflected in the y-axis", "In the x-axis, x stays the same and y changes sign"] },
        { q: "Reflect the point (1, 2) in the line x = 3.", lines: ["(−1, 2)"], a: "(5, 2)", w: ["It was reflected in the y-axis instead of x = 3", "(1, 2) is 2 left of x = 3, so the image is 2 right of it"] }
      ] }
    ],
    ext: { qs: [
      { q: "The point (3, 2) is reflected in the x-axis, then the image is reflected in the y-axis. Where does it end up? Describe a single transformation that does the same.", a: "(−3, −2). A rotation of 180° about (0, 0)", w: ["(3, 2) to (3, −2) to (−3, −2)"] },
      { q: "A square with corners (1, 1), (3, 1), (3, 3) and (1, 3) is reflected in x = 4. The image is reflected in x = 8. Describe the single transformation that maps the first square onto the final one.", a: "A translation 8 right", w: ["After x = 4: (7, 1), (5, 1), (5, 3), (7, 3)", "After x = 8: (9, 1), (11, 1), (11, 3), (9, 3)"] },
      { q: "A point P is reflected in the line y = x. The image is (−2, 7). Find P.", a: "(7, −2)", w: ["Reflecting in y = x swaps the coordinates"] },
      { q: "Draw the mirror line between shape S and its image T.", svg: plain(10, 10, [{ p: [[1, 1], [4, 1], [4, 2], [1, 3]], l: "S", at: [2, 1.8] }, { p: [[9, 9], [9, 6], [8, 6], [7, 9]], l: "T", f2: true, at: [8.3, 7.6] }], [], "Shape S near the top left of a grid and its reflection T near the bottom right, reflected in a diagonal line."), a: "The diagonal line from the bottom left corner of the grid to the top right corner", w: ["Join each corner to its image: the mirror line crosses each join halfway, at right angles", "For example, the top left corner of S and the bottom right corner of T are the same distance from the line"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8T = { TG, plain, move, FLAG, flagAt, rot90, mirX };
const TR = (a, h, b, v) => [`${a} ${h} and ${b} ${v}`, `${a} ${h}, ${b} ${v}`, `${a} ${h} ${b} ${v}`, `${h} ${a} and ${v} ${b}`, `${h} ${a}, ${v} ${b}`, `${h} ${a} ${v} ${b}`].join("|");
const TRL = "Translation (like 3 left and 2 up)";
NOTES.M139.t = [
  ["Describe the translation that maps A onto B.", TR(5, "left", 3, "up"), "Follow one corner: (6, 1) moves to (1, 4).", ["(6, 1) to (1, 4): x goes down by 5, y goes up by 3", "5 left and 3 up"], { svg: TG({ x0: -1, x1: 8, y0: -1, y1: 7 }, [{ p: [[6, 1], [7, 1], [7, 3], [6, 3]], l: "A" }, { p: [[1, 4], [2, 4], [2, 6], [1, 6]], l: "B", f2: true }], [], "Rectangle A with corners (6, 1), (7, 1), (7, 3), (6, 3) and rectangle B with corners (1, 4), (2, 4), (2, 6), (1, 6)."), label: TRL }],
  ["A triangle has corners (2, 1), (5, 1) and (2, 3). Translate it 3 left and 2 up. Write the new corners.", { kind: "pts", ans: [[-1, 3], [2, 3], [-1, 5]], label: "Corners (like (1, 2), (3, 2), (1, 4))" }, "Take 3 from each x-coordinate and add 2 to each y-coordinate.", ["(2, 1) → (−1, 3)", "(5, 1) → (2, 3)", "(2, 3) → (−1, 5)"]],
  ["Describe the translation that maps P onto Q.", TR(1, "right", 2, "up"), "Don't count the gap. Follow one corner: (1, 1) moves to (2, 3).", ["(1, 1) to (2, 3)", "1 right and 2 up"], { svg: TG({ x0: -1, x1: 7, y0: -1, y1: 7 }, [{ p: [[1, 1], [4, 1], [4, 4], [1, 4]], l: "P", at: [1.6, 1.6] }, { p: [[2, 3], [5, 3], [5, 6], [2, 6]], l: "Q", f2: true, at: [4.4, 5.4] }], [], "Square P from (1, 1) to (4, 4) and square Q from (2, 3) to (5, 6). They overlap."), label: TRL }],
  ["A shape is translated 4 left and 2 up. The image has a corner at (1, 5). Where was this corner before?", { kind: "pts", ans: [[5, 3]], label: "Point (like (1, 4))" }, "Undo it: 4 right and 2 down.", ["Undo it: 4 right and 2 down", "(5, 3)"]]
];
NOTES.M139.g = [["In a translation the shape is not rotated or reflected: it keeps the same [?size] and faces the same [?way|direction]."], ["size", "way", "colour"]];
NOTES.M290.t = [
  ["Describe the transformation that maps P onto Q.", [["Transformation", { pick: ["Reflection", "Rotation", "Translation"], i: 0 }], ["Mirror line", { kind: "eqn", ans: "y = 1", keys: [], label: "Mirror line (like x = 2)" }]], "Find the line halfway between P and Q.", ["Each corner is the same distance from y = 1", "A reflection in the line y = 1"], { svg: TG({ x0: -1, x1: 6, y0: -4, y1: 5, u: 24 }, [{ p: [[1, 2], [4, 2], [1, 4]], l: "P", at: [1.8, 2.6] }, { p: [[1, 0], [4, 0], [1, -2]], l: "Q", f2: true, at: [1.8, -0.6] }], [], "Triangle P with corners (1, 2), (4, 2), (1, 4) and triangle Q with corners (1, 0), (4, 0), (1, −2).") }]
];
NOTES.M290.g = [["To describe a reflection, give the equation of the [?mirror line|mirror]."], null, "For example: reflection in the line x = 3."];
})();
