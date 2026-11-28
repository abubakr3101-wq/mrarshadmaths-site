// Year 9 Spring: Plans and elevations. Style guide: docs/worksheet-style.md
// Solids made of cubes are given as height maps: H[row][col], row 0 = front row, col 0 = left.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, path, defs } = window.D;
const C30 = Math.cos(Math.PI / 6);

// Isometric drawing of a cube solid, with Front and Side arrows.
function iso(H, o = {}) {
  const s0 = o.s || 30, cubes = [];
  H.forEach((row, y) => row.forEach((h, x) => { for (let z = 0; z < h; z++) cubes.push([x, y, z]); }));
  const P = (x, y, z) => [(x + y) * C30 * s0, (x - y) * 0.5 * s0 - z * s0];
  const all = []; cubes.forEach(([x, y, z]) => [0, 1].forEach(a => [0, 1].forEach(b => [0, 1].forEach(c => all.push(P(x + a, y + b, z + c))))));
  const xs = all.map(p => p[0]), ys = all.map(p => p[1]);
  const pad = 46, ox = pad - Math.min(...xs), oy = 16 - Math.min(...ys);
  const Q = (x, y, z) => { const p = P(x, y, z); return [p[0] + ox, p[1] + oy]; };
  cubes.sort((a, b) => (a[0] - a[1] + a[2]) - (b[0] - b[1] + b[2]) || a[2] - b[2]);
  let s = defs;
  cubes.forEach(([x, y, z]) => {
    s += poly([Q(x, y, z + 1), Q(x + 1, y, z + 1), Q(x + 1, y + 1, z + 1), Q(x, y + 1, z + 1)], { fill: "#ffffff", w: 1.6 });
    s += poly([Q(x, y, z), Q(x + 1, y, z), Q(x + 1, y, z + 1), Q(x, y, z + 1)], { fill: "#d6d6d6", w: 1.6 });
    s += poly([Q(x + 1, y, z), Q(x + 1, y + 1, z), Q(x + 1, y + 1, z + 1), Q(x + 1, y, z + 1)], { fill: "#efefef", w: 1.6 });
  });
  const W = Math.max(...xs) + ox + pad, Hh = Math.max(...ys) + oy + 34;
  if (o.arrows !== false) {
    const nx = H[0].length, ny = H.length;
    const f = Q(nx / 2, 0, 0.4), sd = Q(nx, ny / 2, 0.4);
    s += path(`M${f[0] - 40},${f[1] + 26} L${f[0] - 8},${f[1] + 6}`, { arrow: true, w: 1.8 }) + t(f[0] - 46, f[1] + 32, "Front", { size: 13, a: "end" });
    s += path(`M${sd[0] + 40},${sd[1] + 26} L${sd[0] + 8},${sd[1] + 6}`, { arrow: true, w: 1.8 }) + t(sd[0] + 46, sd[1] + 32, "Side", { size: 13, a: "start" });
  }
  return svg(W + 30, Hh, s, o.label || "Isometric drawing of a solid made from cubes, with arrows showing the front and side directions.", o.max || 260);
}

// The three views of a height map.
const views = H => {
  const nx = H[0].length, ny = H.length;
  const front = [...Array(nx)].map((_, x) => Math.max(...H.map(r => r[x])));
  const side = [...Array(ny)].map((_, y) => Math.max(...H[y]));
  const plan = []; H.forEach((r, y) => r.forEach((h, x) => { if (h) plan.push([x, y]); }));
  return { front, side, plan, nx, ny };
};
// Draw filled cells on a light grid. cells: [col, rowFromBottom].
function cellsSvg(cells, cols, rows, x0, y0, u, title) {
  let s = "";
  for (let i = 0; i <= cols; i++) s += ln(x0 + i * u, y0, x0 + i * u, y0 + rows * u, { c: "#c8c8c8", w: 1 });
  for (let j = 0; j <= rows; j++) s += ln(x0, y0 + j * u, x0 + cols * u, y0 + j * u, { c: "#c8c8c8", w: 1 });
  cells.forEach(([c, r]) => { s += `<rect x="${x0 + c * u}" y="${y0 + (rows - 1 - r) * u}" width="${u}" height="${u}" fill="#fff" stroke="#17223b" stroke-width="2.2"/>`; });
  return s + t(x0 + cols * u / 2, y0 + rows * u + 16, title, { size: 13, b: true });
}
const colCells = hs => hs.flatMap((h, i) => [...Array(h)].map((_, z) => [i, z]));
function viewSvg(H, label) {
  const v = views(H), u = 22, rows = Math.max(...v.front, ...v.side, v.ny) + 1;
  const cols = [v.nx + 1, v.nx + 1, v.ny + 1];
  let x = 10, s = "";
  s += cellsSvg(v.plan.map(([c, r]) => [c, r]), cols[0], rows, x, 8, u, "Plan"); x += cols[0] * u + 22;
  s += cellsSvg(colCells(v.front), cols[1], rows, x, 8, u, "Front elevation"); x += cols[1] * u + 22;
  s += cellsSvg(colCells(v.side), cols[2], rows, x, 8, u, "Side elevation"); x += cols[2] * u + 10;
  return svg(x, rows * u + 30, s, label || "Plan, front elevation and side elevation drawn on squared paper.", x);
}
const blankGrid = (cols = 18, rows = 5) => { let s = ""; const u = 22;
  for (let i = 0; i <= cols; i++) s += ln(4 + i * u, 4, 4 + i * u, 4 + rows * u, { c: "#c8c8c8", w: 1 });
  for (let j = 0; j <= rows; j++) s += ln(4, 4 + j * u, 4 + cols * u, 4 + j * u, { c: "#c8c8c8", w: 1 });
  return svg(cols * u + 8, rows * u + 8, s, "Blank squared grid for drawing.", cols * u + 8); };

// Simple outline views of common solids.
const shp = {
  circle: (dot) => svg(90, 90, `<circle cx="45" cy="45" r="36" fill="none" stroke="#17223b" stroke-width="2"/>` + (dot ? `<circle cx="45" cy="45" r="3" fill="#17223b"/>` : ""), dot ? "A circle with a dot at its centre." : "A circle.", 90),
  rect: (w = 80, h = 50) => svg(w + 10, h + 10, poly([[5, 5], [w + 5, 5], [w + 5, h + 5], [5, h + 5]]), "A rectangle.", w + 10),
  tri: () => svg(90, 80, poly([[45, 6], [84, 74], [6, 74]]), "An isosceles triangle.", 90),
  sqDiag: () => svg(80, 80, poly([[5, 5], [75, 5], [75, 75], [5, 75]]) + ln(5, 5, 75, 75, { w: 1.6 }) + ln(75, 5, 5, 75, { w: 1.6 }), "A square with both diagonals drawn.", 80)
};
const viewRow = (items, label) => {
  // items: [[svgInner, w, h, caption]]
  let x = 4, s = ""; const Hm = Math.max(...items.map(i => i[2]));
  items.forEach(([inner, w, h, cap]) => { s += `<g transform="translate(${x},${Hm - h + 4})">${inner}</g>` + t(x + w / 2, Hm + 22, cap, { size: 13, b: true }); x += w + 34; });
  return svg(x, Hm + 32, s, label, x);
};
const inner = svgStr => svgStr.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");

const L1 = [[2, 1, 1], [1, 0, 0]];
const S1 = [[3, 2, 1], [3, 2, 1]];
const T1 = [[1, 2, 1], [0, 2, 0]];
const K1 = [[1, 1], [2, 1]];
const X1 = [[2, 1], [1, 1]];

NOTES.U743 = {
  notes: [
    { h: "Three ways to look at a 3D shape" },
    { list: ["The **plan** is the view from directly above.", "The **front elevation** is the view from the front.", "The **side elevation** is the view from the side."] },
    { p: "Each view is a flat 2D drawing. You draw what you would see looking straight at the shape, so depth disappears." },
    { svg: iso(L1, { label: "Isometric drawing of a solid made from 5 cubes: a row of 3 cubes along the front, an extra cube on top of the left cube, and one cube behind the left cube." }), cap: "A solid made from 5 cubes." },
    { svg: viewSvg(L1, "Its plan is an L shape of 4 squares. The front elevation is 3 squares wide with an extra square on top at the left. The side elevation is 2 squares wide with an extra square on top at the left."), cap: "Its plan, front elevation and side elevation." },
    { tip: "The plan shows every square the solid covers on the table. An elevation shows the tallest column you can see in each position." },
    { h: "Views of common solids" },
    { table: { head: ["Solid", "Plan", "Front elevation", "Side elevation"], rows: [
      ["Cuboid", "rectangle", "rectangle", "rectangle"],
      ["Cylinder (standing up)", "circle", "rectangle", "rectangle"],
      ["Cone", "circle with a dot at the centre", "triangle", "triangle"],
      ["Square-based pyramid", "square with its diagonals", "triangle", "triangle"],
      ["Sphere", "circle", "circle", "circle"]
    ] } },
    { ex: { q: "A cuboid is 5 cm long, 3 cm wide and 2 cm high. Describe its plan and front elevation.", w: ["Plan: looking down you see length × width: **a 5 cm by 3 cm rectangle**", "Front: you see length × height: **a 5 cm by 2 cm rectangle**"] } },
    { tip: "Draw elevations to the same scale and line them up: the front elevation has the same width as the plan." }
  ],
  sheet: {
    title: "Plans and Elevations",
    intro: "Draw views on the squared grid. One square = one cube.",
    toolkit: ["Plan: from above", "Front elevation: from the front", "Side elevation: from the side"],
    sections: [
      { name: "Section A – Fluency", note: "One square on the grid = one cube.", qs: [
        { q: "Draw the plan, front elevation and side elevation.", svg: iso(S1) + blankGrid(), a: "See the views", asvg: viewSvg(S1) },
        { q: "Draw the plan, front elevation and side elevation.", svg: iso(T1) + blankGrid(), a: "See the views", asvg: viewSvg(T1) },
        { q: "Draw the plan, front elevation and side elevation.", svg: iso(K1) + blankGrid(), a: "See the views", asvg: viewSvg(K1) }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Solid", "Plan", "Front elevation"], rows: [
        { cells: ["Cylinder standing on its end", null, null], ans: [null, "circle", "rectangle"] },
        { cells: ["Cone", null, null], ans: [null, "circle with a dot at the centre", "triangle"] },
        { cells: ["Square-based pyramid", null, null], ans: [null, "square with diagonals", "triangle"] },
        { cells: ["Sphere", null, null], ans: [null, "circle", "circle"] },
        { cells: ["Cube", null, null], ans: [null, "square", "square"] }
      ] } },
      { name: "Section C – Name the solid", qs: [
        { q: "Name the solid with these views.", svg: viewRow([[inner(shp.circle()), 90, 90, "Plan"], [inner(shp.rect(60, 80)), 70, 90, "Front"], [inner(shp.rect(60, 80)), 70, 90, "Side"]], "Plan: a circle. Front and side elevations: rectangles."), a: "Cylinder" },
        { q: "Name the solid with these views.", svg: viewRow([[inner(shp.sqDiag()), 80, 80, "Plan"], [inner(shp.tri()), 90, 80, "Front"], [inner(shp.tri()), 90, 80, "Side"]], "Plan: a square with diagonals. Front and side elevations: triangles."), a: "Square-based pyramid" },
        { q: "Name the solid with these views.", svg: viewRow([[inner(shp.circle(true)), 90, 90, "Plan"], [inner(shp.tri()), 90, 80, "Front"], [inner(shp.tri()), 90, 80, "Side"]], "Plan: a circle with a dot at the centre. Front and side elevations: triangles."), a: "Cone" },
        { q: "Name the solid with these views.", svg: viewRow([[inner(shp.rect(90, 40)), 100, 50, "Plan"], [inner(shp.rect(90, 40)), 100, 50, "Front"], [inner(shp.tri()), 90, 80, "Side"]], "Plan: a rectangle. Front elevation: a rectangle. Side elevation: a triangle."), a: "Triangular prism" }
      ] },
      { name: "Section D – Measurements", qs: [
        { q: "A cuboid is 6 cm long, 4 cm wide and 3 cm high. It stands on the table on its 6 cm by 4 cm face. Give the size of its plan, front elevation and side elevation.", a: "Plan 6 cm by 4 cm, front 6 cm by 3 cm, side 4 cm by 3 cm" },
        { q: "A cylinder has radius 5 cm and height 12 cm. It stands on its end. Describe the plan and front elevation, with their measurements.", a: "Plan: circle of radius 5 cm. Front: 10 cm by 12 cm rectangle", w: ["The width of the front elevation is the diameter"] },
        { q: "A solid is made of cubes. Its plan is a 3 by 2 rectangle of squares, and its front elevation is 3 squares wide and 1 square high. How many cubes are in the solid?", a: "6", w: ["The front is only 1 high, so every column is 1 cube", "3 × 2 = 6"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Describe the plan of a square-based pyramid.", lines: ["A triangle"], a: "A square with its diagonals drawn", w: ["From above you see the square base and the four sloping faces meeting at the top"] },
        { q: "A cylinder lies on its curved side, with a circular end facing you. Describe its front elevation.", lines: ["A rectangle"], a: "A circle", w: ["Looking at the end you see the circular face"] }
      ] }
    ],
    ext: { qs: [
      { q: "These are the views of a solid made from cubes. How many cubes are there?", svg: viewSvg(X1, "Plan: a 2 by 2 square. Front elevation: 2 wide, with an extra square on top at the left. Side elevation: 2 wide, with an extra square on top at the left."), a: "5 cubes", w: ["The plan has 4 squares, so 4 columns", "Front and side both show one column 2 high, at the front left", "4 + 1 = 5"], asvg: iso(X1) },
      { q: "A shape's plan, front elevation and side elevation are all the same size of square. Must it be a cube? Explain.", a: "No", w: ["For example, take a 2 by 2 by 2 cube and remove the top cube at the back left. From above, the front and the side it still looks like a square"] }
    ] }
  }
};
})();
