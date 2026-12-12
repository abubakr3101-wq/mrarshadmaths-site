// Year 8 Spring: Surface area. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, path } = window.D;
const { cuboid, triPrism, prismBody, cuboidNet, big } = window.Y8S;
const INK = "#17223b";

// Net of a right-angled triangular prism: rectangles a, b, c wide in a row (px), length L, triangles on the first rectangle.
function rtPrismNet(a, b, c, L, labs, label) {
  const x0 = 20, y0 = 20 + b;
  const R = (x, w) => `<rect x="${x}" y="${y0}" width="${w}" height="${L}" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  let s = R(x0, a) + R(x0 + a, b) + R(x0 + a + b, c);
  s += poly([[x0, y0], [x0 + a, y0], [x0, y0 - b]], { fill: "#fff" }) + poly([[x0, y0 + L], [x0 + a, y0 + L], [x0, y0 + L + b]], { fill: "#fff" });
  s += path(`M${x0},${y0 - 10} h10 v10`, { w: 1.4 }) + path(`M${x0},${y0 + L + 10} h10 v-10`, { w: 1.4 });
  labs.forEach(l => { s += t(l[0], l[1], l[2], { size: 15, a: l[3] || "middle" }); });
  const W = x0 + a + b + c + 60;
  return big(svg(W, y0 + L + b + 16, s, label, W));
}
window.Y8S.rtPrismNet = rtPrismNet;
const hexPrism = (lab, label) => { const pts = [0, 60, 120, 180, 240, 300].map(a => [80 + 50 * Math.cos(a * Math.PI / 180), 150 - 50 * Math.sin(a * Math.PI / 180)]); return big(svg(330, 220, prismBody(pts, 150, -80) + t(80, 150, lab[0], { size: 15, b: true }) + t(110, 208, lab[1], { size: 15 }) + t(220, 140, lab[2], { size: 15, a: "start" }), label, 330)); };
const lPrism = (() => { const p = [[40, 200], [160, 200], [160, 140], [100, 140], [100, 80], [40, 80]]; return big(svg(340, 230, prismBody(p, 130, -70) + t(100, 216, "6 cm", { size: 15 }) + t(32, 140, "6 cm", { size: 15, a: "end" }) + t(130, 154, "3 cm", { size: 15 }) + t(94, 110, "3 cm", { size: 15, a: "end" }) + t(240, 174, "5 cm", { size: 15, a: "start" }), "A prism with an L-shaped cross-section. The L is a 6 cm by 6 cm square with a 3 cm by 3 cm square missing from a corner. The prism is 5 cm long.", 340)); })();

NOTES.M884 = {
  notes: [
    { h: "What is surface area?" },
    { p: "The **surface area** of a 3D shape is the total area of all its faces. It is the same as the area of its net." },
    { key: ["Surface area = add up the areas of every face"] },
    { h: "A cube" },
    { ex: { q: "Find the surface area of a cube with sides of 4 cm.", w: ["One face: 4 × 4 = 16 cm²", "6 faces: 6 × 16 = **96 cm²**"] } },
    { h: "A cuboid" },
    { svg: cuboid(150, 90, 60, { lw: "5 cm", lh: "3 cm", ld: "2 cm" }, "A cuboid 5 cm long, 3 cm high and 2 cm deep."), cap: "The faces come in three matching pairs." },
    { ex: { q: "Find the surface area of this cuboid.", w: ["Front and back: 2 × (5 × 3) = 30", "Top and bottom: 2 × (5 × 2) = 20", "Two sides: 2 × (3 × 2) = 12", "Total: 30 + 20 + 12 = **62 cm²**"] } },
    { h: "From a net" },
    { svg: cuboidNet(150, 100, 50, [[125, 34, "2 cm"], [125, 110, "6 cm"], [56, 110, "4 cm", "end"]], "The net of a cuboid 6 cm by 4 cm by 2 cm."), cap: "The net of a cuboid 6 cm by 4 cm by 2 cm." },
    { ex: { q: "Find the surface area of the cuboid made from this net.", w: ["2 × (6 × 4) = 48", "2 × (6 × 2) = 24", "2 × (4 × 2) = 16", "Total: **88 cm²**"] } },
    { h: "A triangular prism" },
    { svg: triPrism(120, 90, 140, { ap: 1, lb: "4 cm", lh: "3 cm", ls: "5 cm", lL: "10 cm" }, "A triangular prism. The ends are right-angled triangles with sides 3 cm, 4 cm and 5 cm. The prism is 10 cm long."), cap: "2 triangles and 3 rectangles." },
    { ex: { q: "Find the surface area of this prism.", w: ["Two triangles: 2 × ({1/2} × 4 × 3) = 12", "Rectangles: 4 × 10 + 3 × 10 + 5 × 10 = 120", "Total: **132 cm²**"] } },
    { svg: rtPrismNet(90, 120, 150, 75, [[65, 160, "6 cm"], [154, 160, "8 cm"], [289, 160, "10 cm"], [415, 177, "5 cm", "start"]], "The net of a triangular prism: rectangles 6 cm, 8 cm and 10 cm wide and 5 cm long in a row, with right-angled triangles with legs 6 cm and 8 cm on the first rectangle."), cap: "The rectangles are 5 cm long. The triangles have sides 6 cm, 8 cm and 10 cm." },
    { ex: { q: "Find the surface area of the prism made from this net.", w: ["Two triangles: 2 × ({1/2} × 6 × 8) = 48", "Rectangles: 6 × 5 + 8 × 5 + 10 × 5 = 120", "Total: **168 cm²**"] } },
    { h: "An isosceles triangular prism" },
    { svg: triPrism(150, 90, 130, { lb: "6 cm", lh: "4 cm", ls: "5 cm", lL: "8 cm" }, "A triangular prism with isosceles triangle ends: base 6 cm, height 4 cm, sloping sides 5 cm. The prism is 8 cm long."), cap: "The two sloping rectangles are the same size." },
    { ex: { q: "Find the surface area of this prism.", w: ["Two triangles: 2 × ({1/2} × 6 × 4) = 24", "Rectangles: 6 × 8 + 5 × 8 + 5 × 8 = 128", "Total: **152 cm²**"] } },
    { tip: "List every face so you don't miss one. A cuboid has 6 faces. A triangular prism has 5." }
  ],
  sheet: {
    title: "Surface Area from Nets",
    intro: "Add up the area of every face.",
    toolkit: ["Surface area = total area of all the faces (the area of the net)", "Area of rectangle = l × w     Area of triangle = {1/2} × b × h"],
    sections: [
      { name: "Section A – Fluency", note: "Find the surface area of each shape.", cols: true, qs: [
        { q: "A cube with sides of 3 cm", a: "54 cm²" },
        { q: "A cube with sides of 7 cm", a: "294 cm²" },
        { q: "A cube with sides of 2.5 cm", a: "37.5 cm²" },
        { q: "A cuboid 4 cm by 3 cm by 2 cm", a: "52 cm²" },
        { q: "A cuboid 6 cm by 5 cm by 1 cm", a: "82 cm²" },
        { q: "A cuboid 10 cm by 4 cm by 3 cm", a: "164 cm²" }
      ] },
      { name: "Section B – Complete the table", note: "Find the surface area of this cuboid.", svg: cuboid(200, 125, 60, { lw: "8 cm", lh: "5 cm", ld: "3 cm" }, "A cuboid 8 cm long, 5 cm high and 3 cm deep."), table: { head: ["Faces", "Size", "Area of one", "Total area"], rows: [
        { cells: ["Front and back", "8 cm × 5 cm", null, null], ans: [null, null, "40 cm²", "80 cm²"] },
        { cells: ["Top and bottom", "8 cm × 3 cm", null, null], ans: [null, null, "24 cm²", "48 cm²"] },
        { cells: ["Two sides", "5 cm × 3 cm", null, null], ans: [null, null, "15 cm²", "30 cm²"] },
        { cells: ["Surface area", "", "", null], ans: [null, null, null, "158 cm²"] }
      ] } },
      { name: "Section C – Nets and pictures", qs: [
        { q: "Find the surface area of the cuboid made from this net.", svg: cuboidNet(175, 100, 50, [[135, 34, "2 cm"], [145, 110, "7 cm"], [56, 110, "4 cm", "end"]], "The net of a cuboid 7 cm by 4 cm by 2 cm."), a: "100 cm²", w: ["2 × 28 + 2 × 14 + 2 × 8"] },
        { q: "Find the surface area of this triangular prism.", svg: triPrism(160, 120, 140, { ap: 1, lb: "8 cm", lh: "6 cm", ls: "10 cm", lL: "12 cm" }, "A triangular prism with right-angled triangle ends of sides 6 cm, 8 cm and 10 cm. The prism is 12 cm long."), a: "336 cm²", w: ["Triangles: 2 × ({1/2} × 8 × 6) = 48", "Rectangles: (8 + 6 + 10) × 12 = 288"] },
        { q: "Find the surface area of the prism made from this net.", svg: rtPrismNet(75, 100, 125, 90, [[57, 170, "3 cm"], [145, 170, "4 cm"], [257, 170, "5 cm"], [335, 165, "9 cm", "start"]], "The net of a triangular prism: rectangles 3 cm, 4 cm and 5 cm wide and 9 cm long in a row, with right-angled triangles with legs 3 cm and 4 cm."), a: "120 cm²", w: ["Triangles: 2 × ({1/2} × 3 × 4) = 12", "Rectangles: (3 + 4 + 5) × 9 = 108"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Find the surface area of this prism.", svg: triPrism(150, 150, 120, { lb: "10 cm", lh: "12 cm", ls: "13 cm", lL: "20 cm" }, "A triangular prism with isosceles triangle ends: base 10 cm, height 12 cm, sloping sides 13 cm. Length 20 cm."), a: "840 cm²", w: ["Triangles: 2 × ({1/2} × 10 × 12) = 120", "Rectangles: 10 × 20 + 13 × 20 + 13 × 20 = 720"] },
        { q: "A cube has a surface area of 216 cm². Find the length of one side.", a: "6 cm", w: ["One face: 216 ÷ 6 = 36", "√36 = 6"] },
        { q: "A cuboid is 5 cm by 4 cm by h cm. Its surface area is 148 cm². Find h.", a: "h = 6", w: ["2 × 20 + 2 × 5h + 2 × 4h = 148", "40 + 18h = 148", "18h = 108"] },
        { q: "An open box (no lid) is 30 cm long, 20 cm wide and 10 cm tall. Find the area of card needed to make it.", a: "1600 cm²", w: ["Bottom: 30 × 20 = 600", "Front and back: 2 × 30 × 10 = 600", "Ends: 2 × 20 × 10 = 400"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the surface area of a cuboid 5 cm by 3 cm by 2 cm.", lines: ["5 × 3 × 2 = 30 cm²"], a: "62 cm²", w: ["Multiplying the three lengths gives the volume", "2 × 15 + 2 × 10 + 2 × 6 = 62"] },
        { q: "Find the surface area of a cuboid 6 cm by 4 cm by 3 cm.", lines: ["6 × 4 = 24, 6 × 3 = 18, 4 × 3 = 12", "24 + 18 + 12 = 54 cm²"], a: "108 cm²", w: ["Only three faces were added. Each face has a matching pair", "2 × 54 = 108"] }
      ] }
    ],
    ext: { qs: [
      { q: "A wooden box is 1.2 m long, 0.8 m wide and 0.5 m tall. It is painted all over. One litre of paint covers 2.5 m². How many litres of paint are needed?", a: "1.568 litres (about 1.6 litres)", w: ["Surface area: 2 × 0.96 + 2 × 0.6 + 2 × 0.4 = 3.92 m²", "3.92 ÷ 2.5 = 1.568"] },
      { q: "Two cubes with sides of 3 cm are glued together face to face. Find the surface area of the new shape.", svg: cuboid(180, 90, 70, { lw: "", lh: "3 cm", ld: "3 cm" }, "Two cubes of side 3 cm glued together to make a cuboid 6 cm by 3 cm by 3 cm.").replace("</svg>", `<line x1="150" y1="${16 + 31.5}" x2="150" y2="${16 + 31.5 + 90}" stroke="#17223b" stroke-width="2"/><line x1="150" y1="${16 + 31.5}" x2="192" y2="16" stroke="#17223b" stroke-width="2"/></svg>`), a: "90 cm²", w: ["The new shape is a cuboid 6 cm by 3 cm by 3 cm", "2 × 18 + 2 × 18 + 2 × 9 = 90", "Or: 2 × 54 = 108, take away the 2 hidden faces (18)"] },
      { q: "A triangular prism has equilateral triangle ends with sides of 6 cm and height 5.2 cm. The prism is 10 cm long. Find its surface area.", a: "211.2 cm²", w: ["Triangles: 2 × ({1/2} × 6 × 5.2) = 31.2", "Rectangles: 3 × 6 × 10 = 180"] },
      { q: "A cube has a surface area of 150 cm². Find its volume.", a: "125 cm³", w: ["One face: 150 ÷ 6 = 25", "Side: 5 cm", "5 × 5 × 5"] }
    ] }
  }
};

NOTES.M534 = {
  notes: [
    { h: "Surface area of a cube" },
    { p: "A cube has 6 identical square faces." },
    { key: ["Surface area of a cube = 6 × side × side"] },
    { ex: { q: "Find the surface area of a cube with sides of 5 cm.", w: ["One face: 5 × 5 = 25", "6 × 25 = **150 cm²**"] } },
    { h: "Opposite faces" },
    { p: "In a cuboid, opposite faces are identical. So you can find one and double it." },
    { svg: cuboid(175, 100, 75, { lw: "7 cm", lh: "4 cm", ld: "3 cm" }, "A cuboid 7 cm long, 4 cm high and 3 cm deep."), cap: "A cuboid 7 cm by 4 cm by 3 cm." },
    { ex: { q: "Find the total area of the two end faces of this cuboid.", w: ["One end: 4 × 3 = 12", "Two ends: **24 cm²**"] } },
    { h: "Surface area of a cuboid" },
    { key: ["Surface area of a cuboid = 2 × (l × w) + 2 × (l × h) + 2 × (w × h)"] },
    { ex: { q: "Find the surface area of the cuboid above.", w: ["2 × (7 × 4) = 56", "2 × (7 × 3) = 42", "2 × (4 × 3) = 24", "Total: **122 cm²**"] } },
    { h: "Without a picture" },
    { ex: { q: "A cuboid is 12 cm long, 9 cm wide and 15 cm tall. Find its surface area.", w: ["2 × (12 × 9) = 216", "2 × (12 × 15) = 360", "2 × (9 × 15) = 270", "Total: **846 cm²**"] } },
    { tip: "A quick sketch helps, even when the question has no picture." }
  ],
  sheet: {
    title: "Surface Area of Cubes and Cuboids",
    intro: "Find the three different faces, double each one, then add.",
    toolkit: ["Cube: surface area = 6 × side × side", "Cuboid: surface area = 2(l × w) + 2(l × h) + 2(w × h)"],
    sections: [
      { name: "Section A – Fluency", note: "Find the surface area.", cols: true, qs: [
        { q: "A cube with sides of 4 cm", a: "96 cm²" },
        { q: "A cube with sides of 9 cm", a: "486 cm²" },
        { q: "A cube with sides of 10 m", a: "600 m²" },
        { q: "A cube with sides of 1.5 cm", a: "13.5 cm²" },
        { q: "A cuboid 3 cm by 2 cm by 1 cm", a: "22 cm²" },
        { q: "A cuboid 5 cm by 5 cm by 2 cm", a: "90 cm²" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Length", "Width", "Height", "Surface area"], rows: [
        { cells: ["6 cm", "4 cm", "2 cm", null], ans: [null, null, null, "88 cm²"] },
        { cells: ["10 cm", "3 cm", "2 cm", null], ans: [null, null, null, "112 cm²"] },
        { cells: ["8 cm", "8 cm", "5 cm", null], ans: [null, null, null, "288 cm²"] },
        { cells: ["7.5 cm", "4 cm", "2 cm", null], ans: [null, null, null, "106 cm²"] }
      ] } },
      { name: "Section C – In context", svg: cuboid(225, 150, 80, { lw: "9 cm", lh: "6 cm", ld: "4 cm" }, "A cuboid 9 cm long, 6 cm high and 4 cm deep."), note: "Use the cuboid for questions 11 and 12.", qs: [
        { q: "Find the total area of the top and bottom faces.", a: "72 cm²", w: ["9 × 4 = 36", "2 × 36"] },
        { q: "Find the surface area of the cuboid.", a: "228 cm²", w: ["2 × 54 + 2 × 36 + 2 × 24"] },
        { q: "A present is in a box 20 cm by 15 cm by 8 cm. What area of paper is needed to cover the box exactly?", a: "1160 cm²", w: ["2 × 300 + 2 × 160 + 2 × 120"] },
        { q: "A cuboid is 14 cm long, 11 cm wide and 6 cm tall. Find its surface area.", a: "608 cm²", w: ["2 × 154 + 2 × 84 + 2 × 66"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "A cube has a surface area of 294 cm². Find the length of its sides.", a: "7 cm", w: ["294 ÷ 6 = 49", "√49 = 7"] },
        { q: "A cuboid is 8 cm by 5 cm by h cm. Its surface area is 236 cm². Find h.", a: "h = 6", w: ["2 × 40 + 2 × 8h + 2 × 5h = 236", "80 + 26h = 236", "26h = 156"] },
        { q: "Which has the bigger surface area: a cube with sides of 6 cm, or a cuboid 9 cm by 4 cm by 6 cm?", a: "The cuboid", w: ["Cube: 6 × 36 = 216 cm²", "Cuboid: 2 × 36 + 2 × 54 + 2 × 24 = 228 cm²"] },
        { q: "A fish tank has no lid. It is 50 cm long, 30 cm wide and 40 cm tall. Find the area of glass needed.", a: "7900 cm²", w: ["Base: 50 × 30 = 1500", "Front and back: 2 × 50 × 40 = 4000", "Ends: 2 × 30 × 40 = 2400"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the surface area of a cube with sides of 3 cm.", lines: ["3 × 6 = 18 cm²"], a: "54 cm²", w: ["Each face is 3 × 3 = 9 cm², not 3", "6 × 9 = 54"] },
        { q: "Find the surface area of a cuboid 4 cm by 3 cm by 2 cm.", lines: ["2 × (4 + 3 + 2)", "= 2 × 9 = 18 cm²"], a: "52 cm²", w: ["The lengths were added, not multiplied in pairs", "2 × 12 + 2 × 8 + 2 × 6 = 52"] }
      ] }
    ],
    ext: { qs: [
      { q: "12 centimetre cubes are joined to make a cuboid. Find all the possible cuboids. Which one has the smallest surface area?", a: "3 cm by 2 cm by 2 cm (32 cm²)", w: ["12 by 1 by 1: 50 cm²", "6 by 2 by 1: 40 cm²", "4 by 3 by 1: 38 cm²", "3 by 2 by 2: 32 cm²"] },
      { q: "A cube has sides of 2 cm. Another cube has sides of 4 cm. How many times bigger is the surface area of the second cube?", a: "4 times bigger", w: ["2 cm cube: 24 cm²", "4 cm cube: 96 cm²", "96 ÷ 24 = 4"] },
      { q: "A room is 5 m long, 4 m wide and 2.5 m high. The four walls and the ceiling are painted. Find the area that is painted.", a: "65 m²", w: ["Walls: 2 × 5 × 2.5 + 2 × 4 × 2.5 = 45", "Ceiling: 5 × 4 = 20"] },
      { q: "A cuboid has a square base with sides of x cm and a height of 10 cm. Its surface area is 250 cm². Find x.", a: "x = 5", w: ["Top and bottom: 2x², four sides: 4 × 10x = 40x", "2x² + 40x = 250", "Try x = 5: 50 + 200 = 250"] }
    ] }
  }
};

NOTES.M661 = {
  notes: [
    { h: "Surface area of a prism" },
    { p: "A prism has two identical ends (the cross-section) and a rectangle for every side of the cross-section." },
    { key: ["Surface area = 2 × area of cross-section + perimeter of cross-section × length"] },
    { h: "Right-angled triangular prism" },
    { svg: triPrism(160, 120, 150, { ap: 1, lb: "8 cm", lh: "6 cm", ls: "10 cm", lL: "15 cm" }, "A triangular prism with right-angled triangle ends with sides 6 cm, 8 cm and 10 cm. Length 15 cm."), cap: "The ends are right-angled triangles." },
    { ex: { q: "Find the surface area of this prism.", w: ["Ends: 2 × ({1/2} × 8 × 6) = 48", "Rectangles: (6 + 8 + 10) × 15 = 360", "Total: **408 cm²**"] } },
    { h: "Isosceles triangular prism" },
    { svg: triPrism(150, 150, 90, { lb: "10 cm", lh: "12 cm", ls: "13 cm", lL: "7 cm" }, "A triangular prism with isosceles triangle ends: base 10 cm, height 12 cm, sloping sides 13 cm. Length 7 cm."), cap: "Use the perpendicular height for the triangle, and the sloping sides for the rectangles." },
    { ex: { q: "Find the surface area of this prism.", w: ["Ends: 2 × ({1/2} × 10 × 12) = 120", "Rectangles: (10 + 13 + 13) × 7 = 252", "Total: **372 cm²**"] } },
    { h: "A regular polygon cross-section" },
    { svg: hexPrism(["65 cm²", "5 cm", "12 cm"], "A hexagonal prism. The regular hexagon end has area 65 cm² and sides of 5 cm. The prism is 12 cm long."), cap: "The end is a regular hexagon with area 65 cm² and sides of 5 cm." },
    { ex: { q: "Find the surface area of this prism.", w: ["Ends: 2 × 65 = 130", "Six rectangles: 6 × (5 × 12) = 360", "Total: **490 cm²**"] } },
    { tip: "The number of rectangles is the same as the number of sides of the cross-section." }
  ],
  sheet: {
    title: "Surface Area of Prisms",
    intro: "Two ends, plus a rectangle for every side.",
    toolkit: ["Surface area = 2 × cross-section area + perimeter of cross-section × length", "Area of triangle = {1/2} × base × perpendicular height"],
    sections: [
      { name: "Section A – Fluency", note: "Each prism has right-angled triangle ends. Find its surface area.", cols: 2, qs: [
        { q: "Triangle sides 3 cm, 4 cm, 5 cm. Length 10 cm.", a: "132 cm²", w: ["2 × 6 + 12 × 10"] },
        { q: "Triangle sides 5 cm, 12 cm, 13 cm. Length 6 cm.", a: "240 cm²", w: ["2 × 30 + 30 × 6"] },
        { q: "Triangle sides 6 cm, 8 cm, 10 cm. Length 5 cm.", a: "168 cm²", w: ["2 × 24 + 24 × 5"] },
        { q: "Triangle sides 9 cm, 12 cm, 15 cm. Length 4 cm.", a: "252 cm²", w: ["2 × 54 + 36 × 4"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Cross-section area", "Perimeter of cross-section", "Length", "Surface area"], rows: [
        { cells: ["24 cm²", "24 cm", "10 cm", null], ans: [null, null, null, "288 cm²"] },
        { cells: ["30 cm²", "30 cm", "5 cm", null], ans: [null, null, null, "210 cm²"] },
        { cells: ["12 cm²", "16 cm", "9 cm", null], ans: [null, null, null, "168 cm²"] },
        { cells: ["40 cm²", "26 cm", "8 cm", null], ans: [null, null, null, "288 cm²"] },
        { cells: ["18.5 cm²", "20 cm", "3 cm", null], ans: [null, null, null, "97 cm²"] }
      ] } },
      { name: "Section C – Diagrams", note: "Find the surface area of each prism.", qs: [
        { q: "Find the surface area of this prism.", svg: triPrism(160, 120, 140, { ap: 1, lb: "8 cm", lh: "6 cm", ls: "10 cm", lL: "12 cm" }, "A triangular prism with right-angled triangle ends of sides 6 cm, 8 cm and 10 cm. Length 12 cm."), a: "336 cm²", w: ["2 × 24 + 24 × 12"] },
        { q: "Find the surface area of this prism.", svg: triPrism(180, 80, 110, { lb: "16 cm", lh: "6 cm", ls: "10 cm", lL: "9 cm" }, "A triangular prism with isosceles triangle ends: base 16 cm, height 6 cm, sloping sides 10 cm. Length 9 cm."), a: "420 cm²", w: ["Ends: 2 × ({1/2} × 16 × 6) = 96", "Rectangles: (16 + 10 + 10) × 9 = 324"] },
        { q: "Find the surface area of this prism.", svg: hexPrism(["94 cm²", "6 cm", "10 cm"], "A hexagonal prism. The regular hexagon end has area 94 cm² and sides of 6 cm. Length 10 cm."), a: "548 cm²", w: ["Ends: 2 × 94 = 188", "Rectangles: 6 × 6 × 10 = 360"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "A prism has a regular pentagon cross-section with sides of 4 cm and area 27.5 cm². It is 10 cm long. Find its surface area.", a: "255 cm²", w: ["Ends: 2 × 27.5 = 55", "Rectangles: 5 × 4 × 10 = 200"] },
        { q: "A prism has right-angled triangle ends with sides 3 cm, 4 cm and 5 cm. Its surface area is 84 cm². Find its length.", a: "6 cm", w: ["Ends: 2 × 6 = 12", "12 × length = 84 − 12 = 72"] },
        { q: "A prism has a trapezium cross-section. The parallel sides are 4 cm and 10 cm, the height is 4 cm and the sloping sides are 5 cm. The prism is 8 cm long. Find its surface area.", a: "248 cm²", w: ["Ends: 2 × ({1/2} × 14 × 4) = 56", "Rectangles: (4 + 10 + 5 + 5) × 8 = 192"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A prism has right-angled triangle ends with sides 3 cm, 4 cm and 5 cm. It is 10 cm long. Find its surface area.", lines: ["Ends: 2 × (3 × 4) = 24", "Rectangles: 12 × 10 = 120", "Total: 144 cm²"], a: "132 cm²", w: ["The triangle area needs a half: {1/2} × 3 × 4 = 6", "2 × 6 + 120 = 132"] },
        { q: "A prism has isosceles triangle ends with base 6 cm, height 4 cm and sloping sides 5 cm. It is 10 cm long. Find its surface area.", lines: ["Ends: 2 × 12 = 24", "Rectangles: 6 × 10 + 5 × 10 = 110", "Total: 134 cm²"], a: "184 cm²", w: ["There are two sloping rectangles, not one", "6 × 10 + 5 × 10 + 5 × 10 = 160", "24 + 160 = 184"] }
      ] }
    ],
    ext: { qs: [
      { q: "A tent is a triangular prism with no floor. The ends are isosceles triangles with base 2 m, height 1.5 m and sloping sides 1.8 m. The tent is 3 m long. Find the area of material needed.", a: "13.8 m²", w: ["Ends: 2 × ({1/2} × 2 × 1.5) = 3", "Two sloping sides: 2 × 1.8 × 3 = 10.8", "No floor"] },
      { q: "Find the surface area of this prism.", svg: lPrism, a: "174 cm²", w: ["L-shape area: 36 − 9 = 27 cm²", "Perimeter of the L: 6 + 6 + 3 + 3 + 3 + 3 = 24 cm", "2 × 27 + 24 × 5 = 54 + 120"] },
      { q: "A triangular prism has equilateral triangle ends with sides of 4 cm and height 3.46 cm. It is 10 cm long. Find its surface area to 1 decimal place.", a: "133.8 cm²", w: ["Ends: 2 × ({1/2} × 4 × 3.46) = 13.84", "Rectangles: 12 × 10 = 120"] },
      { q: "A prism has right-angled triangle ends with sides 6 cm, 8 cm and 10 cm. It is 7 cm long. A cube has the same surface area. Find the length of the sides of the cube.", a: "6 cm", w: ["Prism: 2 × 24 + 24 × 7 = 216 cm²", "Cube face: 216 ÷ 6 = 36", "√36 = 6"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8SA = { rtPrismNet, hexPrism };
NOTES.M884.t = [
  ["Find the surface area of a cube with sides of 6 cm.", 216, "Find the area of one face, then × 6.", ["One face: 6 × 6 = 36 cm²", "6 faces: 6 × 36 = 216 cm²"], { u: "cm²" }],
  ["Find the surface area of this cuboid.", 94, "The faces come in three matching pairs.", ["Front and back: 2 × (5 × 3) = 30", "Top and bottom: 2 × (5 × 4) = 40", "Two sides: 2 × (3 × 4) = 24", "Total: 30 + 40 + 24 = 94 cm²"], { svg: cuboid(150, 90, 120, { lw: "5 cm", lh: "3 cm", ld: "4 cm" }, "A cuboid 5 cm long, 3 cm high and 4 cm deep."), u: "cm²" }],
  ["Find the surface area of the cuboid made from this net.", 198, "Find the three different rectangles, then double each.", ["2 × (9 × 6) = 108", "2 × (9 × 3) = 54", "2 × (6 × 3) = 36", "Total: 198 cm²"], { svg: cuboidNet(150, 100, 50, [[125, 34, "3 cm"], [125, 110, "9 cm"], [56, 110, "6 cm", "end"]], "The net of a cuboid 9 cm by 6 cm by 3 cm."), u: "cm²" }],
  ["Find the surface area of this prism.", 264, "2 triangles and 3 rectangles.", ["Two triangles: 2 × ({1/2} × 8 × 6) = 48", "Rectangles: 8 × 9 + 6 × 9 + 10 × 9 = 216", "Total: 264 cm²"], { svg: triPrism(120, 90, 108, { ap: 1, lb: "8 cm", lh: "6 cm", ls: "10 cm", lL: "9 cm" }, "A triangular prism. The ends are right-angled triangles with sides 6 cm, 8 cm and 10 cm. The prism is 9 cm long."), u: "cm²" }],
  ["Find the surface area of the prism made from this net.", 378, "Two triangles, then the three rectangles.", ["Two triangles: 2 × ({1/2} × 9 × 12) = 108", "Rectangles: 9 × 7.5 + 12 × 7.5 + 15 × 7.5 = 270", "Total: 378 cm²"], { svg: rtPrismNet(90, 120, 150, 75, [[65, 160, "9 cm"], [154, 160, "12 cm"], [289, 160, "15 cm"], [415, 177, "7.5 cm", "start"]], "The net of a triangular prism: rectangles 9 cm, 12 cm and 15 cm wide and 7.5 cm long in a row, with right-angled triangles with legs 9 cm and 12 cm."), u: "cm²" }],
  ["Find the surface area of this prism.", 416, "The two sloping rectangles are the same size.", ["Two triangles: 2 × ({1/2} × 12 × 8) = 96", "Rectangles: 12 × 10 + 10 × 10 + 10 × 10 = 320", "Total: 416 cm²"], { svg: triPrism(150, 100, 125, { lb: "12 cm", lh: "8 cm", ls: "10 cm", lL: "10 cm" }, "A triangular prism with isosceles triangle ends: base 12 cm, height 8 cm, sloping sides 10 cm. The prism is 10 cm long."), u: "cm²" }]
];
NOTES.M884.g = [["Surface area is the total [?area] of all the faces.", "A cuboid has [?6] faces and a triangular prism has [?5]."], null, "List every face."];
NOTES.M534.t = [
  ["Find the surface area of a cube with sides of 7 cm.", 294, "6 × side × side.", ["One face: 7 × 7 = 49", "6 × 49 = 294 cm²"], { u: "cm²" }],
  ["Find the total area of the two end faces of this cuboid.", 16, "One end is 4 cm by 2 cm.", ["One end: 4 × 2 = 8", "Two ends: 16 cm²"], { svg: cuboid(150, 100, 50, { lw: "6 cm", lh: "4 cm", ld: "2 cm" }, "A cuboid 6 cm long, 4 cm high and 2 cm deep."), u: "cm²" }],
  ["Find the surface area of the same cuboid: 6 cm by 4 cm by 2 cm.", 88, "2 × (l × w) + 2 × (l × h) + 2 × (w × h).", ["2 × (6 × 4) = 48", "2 × (6 × 2) = 24", "2 × (4 × 2) = 16", "Total: 88 cm²"], { u: "cm²" }],
  ["A cuboid is 10 cm long, 8 cm wide and 12 cm tall. Find its surface area.", 592, "Work out the three different faces and double each.", ["2 × (10 × 8) = 160", "2 × (10 × 12) = 240", "2 × (8 × 12) = 192", "Total: 592 cm²"], { u: "cm²" }]
];
NOTES.M534.g = [["Opposite faces of a cuboid are [?equal|the same|identical].", "So the surface area is [?2] × (l × w + l × h + w × h)."], null, "The faces come in pairs."];
NOTES.M661.t = [
  ["Find the surface area of this prism.", 132, "Ends: 2 × triangle. Rectangles: perimeter × length.", ["Ends: 2 × ({1/2} × 4 × 3) = 12", "Rectangles: (3 + 4 + 5) × 10 = 120", "Total: 132 cm²"], { svg: triPrism(120, 90, 160, { ap: 1, lb: "4 cm", lh: "3 cm", ls: "5 cm", lL: "10 cm" }, "A triangular prism with right-angled triangle ends with sides 3 cm, 4 cm and 5 cm. Length 10 cm."), u: "cm²" }],
  ["Find the surface area of this prism.", 690, "Use the perpendicular height for the triangle, and the sloping sides for the perimeter.", ["Ends: 2 × ({1/2} × 16 × 15) = 240", "Rectangles: (16 + 17 + 17) × 9 = 450", "Total: 690 cm²"], { svg: triPrism(150, 140, 85, { lb: "16 cm", lh: "15 cm", ls: "17 cm", lL: "9 cm" }, "A triangular prism with isosceles triangle ends: base 16 cm, height 15 cm, sloping sides 17 cm. Length 9 cm."), u: "cm²" }],
  ["Find the surface area of this prism.", 323.2, "2 hexagons + 6 rectangles.", ["Ends: 2 × 41.6 = 83.2", "Six rectangles: 6 × (4 × 10) = 240", "Total: 323.2 cm²"], { svg: hexPrism(["41.6 cm²", "4 cm", "10 cm"], "A hexagonal prism. The regular hexagon end has area 41.6 cm² and sides of 4 cm. The prism is 10 cm long."), u: "cm²" }]
];
NOTES.M661.g = [["Surface area of a prism = 2 × area of the cross-section + [?perimeter] of the cross-section × length.", "A pentagonal prism has [?5] rectangles."], ["perimeter", "area", "5", "2"]];
})();
