// Year 8 Spring: Volume. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, path } = window.D;
const { cuboid, triPrism, prismBody, big } = window.Y8S;

// Prism from a front face, with labels [[x, y, text, anchor]].
const P = (pts, dx, dy, labs, label, W, H) => big(svg(W, H, prismBody(pts, dx, dy) + labs.map(l => t(l[0], l[1], l[2], { size: 15, a: l[3] || "middle", b: l[4] })).join(""), label, W));
// Prism standing on its triangular end: triangle on top, vertical sides.
function standPrism(labs, label) {
  const A = [40, 70], B = [170, 70], C = [120, 22], h = 130;
  let s = ln(C[0], C[1] + h, C[0], C[1], { dash: "5 5", w: 1.4 }) + ln(A[0], A[1] + h, C[0], C[1] + h, { dash: "5 5", w: 1.4 }) + ln(C[0], C[1] + h, B[0], B[1] + h, { dash: "5 5", w: 1.4 });
  s += poly([A, B, C], { fill: "#fff" }) + ln(A[0], A[1], A[0], A[1] + h) + ln(B[0], B[1], B[0], B[1] + h) + ln(A[0], A[1] + h, B[0], B[1] + h);
  s += ln(C[0], C[1], C[0], A[1], { dash: "4 4", w: 1.3, c: "#1d4ed8" });
  labs.forEach(l => { s += t(l[0], l[1], l[2], { size: 15, a: l[3] || "middle" }); });
  return big(svg(250, 230, s, label, 250));
}
const trapPrism = (a, b, h, L, label) => P([[40, 170], [220, 170], [170, 90], [90, 90]], 130, -70, [[130, 186, b], [130, 82, a], [96, 130, h, "start"], [270, 140, L, "start"]], label, 380, 200).replace("</svg>", `<line x1="90" y1="90" x2="90" y2="170" stroke="#17223b" stroke-width="1.4" stroke-dasharray="5 5"/></svg>`);
const paraPrism = (b, h, L, label) => P([[40, 170], [180, 170], [220, 100], [80, 100]], 120, -60, [[110, 186, b], [86, 135, h, "start"], [260, 150, L, "start"]], label, 380, 200).replace("</svg>", `<line x1="80" y1="100" x2="80" y2="170" stroke="#17223b" stroke-width="1.4" stroke-dasharray="5 5"/></svg>`);
// Drawn 70 down so the back edges stay inside the picture; callers give labels for the old position.
const lPrism = (labs, label) => P([[40, 270], [180, 270], [180, 210], [110, 210], [110, 130], [40, 130]], 130, -70, labs.map(l => [l[0], l[1] + 70, ...l.slice(2)]), label, 360, 296);
// Cuboid with a dashed diagonal across the front face (an extra measurement).
const cuboidDiag = (w, h, d, o, diag, label) => { const Y = 16 + d * 0.45; return cuboid(w, h, d, o, label).replace("</svg>", `<line x1="60" y1="${Y + h}" x2="${60 + w}" y2="${Y}" stroke="#17223b" stroke-width="1.5" stroke-dasharray="6 5"/><text x="${60 + w / 2 - 6}" y="${Y + h / 2 - 8}" font-size="15" text-anchor="end" fill="#17223b" dominant-baseline="middle">${diag}</text></svg>`); };

NOTES.M765 = {
  notes: [
    { h: "Volume" },
    { p: "**Volume** is the amount of space inside a 3D shape. It is measured in cubic units such as cm³ and m³. A 1 cm cube has a volume of 1 cm³." },
    { key: ["Volume of a cuboid = length × width × height"] },
    { h: "Three lengths" },
    { svg: cuboid(180, 90, 70, { lw: "6 cm", lh: "3 cm", ld: "4 cm" }, "A cuboid 6 cm long, 3 cm high and 4 cm deep."), cap: "6 cubes along, 4 back and 3 layers high." },
    { ex: { q: "Find the volume of this cuboid.", w: ["6 × 4 × 3 = **72 cm³**"] } },
    { h: "A different way round" },
    { svg: cuboid(60, 180, 70, { lw: "2 cm", lh: "8 cm", ld: "3 cm" }, "A tall cuboid 2 cm wide, 8 cm tall and 3 cm deep."), cap: "Standing up, it is still length × width × height." },
    { ex: { q: "Find the volume of this cuboid.", w: ["2 × 3 × 8 = **48 cm³**"] } },
    { h: "Ignore measurements you don't need" },
    { svg: cuboidDiag(160, 120, 60, { lw: "4 cm", lh: "3 cm", ld: "10 cm" }, "5 cm", "A cuboid 4 cm by 3 cm by 10 cm. The diagonal of the front face, 5 cm, is also marked."), cap: "The diagonal, 5 cm, is not one of the edges, so it is not needed." },
    { ex: { q: "Find the volume of this cuboid.", w: ["4 × 3 × 10 = **120 cm³**"] } },
    { h: "Cubes" },
    { ex: { q: "Find the volume of a cube with sides of 5 cm.", w: ["5 × 5 × 5 = 5³ = **125 cm³**"] } },
    { h: "Working backwards" },
    { ex: { q: "A cuboid has a volume of 240 cm³. It is 10 cm long and 6 cm wide. Find its height.", w: ["10 × 6 × h = 240", "60h = 240", "h = **4 cm**"] } },
    { tip: "Volume is in cubic units (cm³). Area is in square units (cm²). Check your units." }
  ],
  sheet: {
    title: "Volume of Cubes and Cuboids",
    intro: "Multiply the length, the width and the height.",
    toolkit: ["Volume of a cuboid = length × width × height", "Volume of a cube = side × side × side", "Units: cm³, m³, mm³"],
    sections: [
      { name: "Section A – Fluency", note: "Find the volume.", cols: true, qs: [
        { q: "A cuboid 5 cm by 4 cm by 3 cm", a: "60 cm³" },
        { q: "A cuboid 7 cm by 2 cm by 6 cm", a: "84 cm³" },
        { q: "A cuboid 10 m by 10 m by 4 m", a: "400 m³" },
        { q: "A cube with sides of 3 cm", a: "27 cm³" },
        { q: "A cube with sides of 6 cm", a: "216 cm³" },
        { q: "A cuboid 2.5 cm by 4 cm by 6 cm", a: "60 cm³" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Length", "Width", "Height", "Volume"], rows: [
        { cells: ["8 cm", "5 cm", "2 cm", null], ans: [null, null, null, "80 cm³"] },
        { cells: ["9 cm", null, "4 cm", "108 cm³"], ans: [null, "3 cm", null, null] },
        { cells: [null, "6 cm", "5 cm", "150 cm³"], ans: ["5 cm", null, null, null] },
        { cells: ["12 cm", "2.5 cm", "3 cm", null], ans: [null, null, null, "90 cm³"] },
        { cells: ["7 cm", "7 cm", "7 cm", null], ans: [null, null, null, "343 cm³"] }
      ] } },
      { name: "Section C – Diagrams", note: "Find the volume of each cuboid. Not all the measurements are needed.", qs: [
        { q: "Find the volume of this cuboid.", svg: cuboid(180, 90, 50, { lw: "6 cm", lh: "3 cm", ld: "2 cm" }, "A cuboid 6 cm by 3 cm by 2 cm."), a: "36 cm³" },
        { q: "Find the volume of this cuboid.", svg: cuboid(50, 200, 70, { lw: "2 cm", lh: "9 cm", ld: "3 cm" }, "A tall cuboid 2 cm wide, 9 cm tall and 3 cm deep."), a: "54 cm³" },
        { q: "Find the volume of this cuboid.", svg: cuboidDiag(220, 95, 70, { lw: "12 cm", lh: "5 cm", ld: "4 cm" }, "13 cm", "A cuboid 12 cm by 5 cm by 4 cm, with the diagonal of the front face, 13 cm, marked."), a: "240 cm³", w: ["12 × 5 × 4. The 13 cm diagonal is not needed"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "A cuboid has volume 240 cm³. It is 10 cm long and 6 cm wide. Find its height.", a: "4 cm", w: ["240 ÷ 60"] },
        { q: "A cube has volume 64 cm³. Find the length of its sides.", a: "4 cm", w: ["4 × 4 × 4 = 64"] },
        { q: "How many 2 cm cubes fit exactly inside a box 10 cm by 6 cm by 4 cm?", a: "30", w: ["5 along, 3 across, 2 up", "5 × 3 × 2"] },
        { q: "A fish tank is 50 cm by 30 cm by 40 cm. 1 litre = 1000 cm³. How many litres does it hold?", a: "60 litres", w: ["50 × 30 × 40 = 60 000 cm³", "60 000 ÷ 1000"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the volume of a cuboid 5 cm by 4 cm by 3 cm.", lines: ["5 + 4 + 3 = 12 cm³"], a: "60 cm³", w: ["The lengths must be multiplied, not added", "5 × 4 × 3 = 60"] },
        { q: "Find the volume of a cube with sides of 4 cm.", lines: ["4³ = 4 × 3 = 12 cm³"], a: "64 cm³", w: ["4³ means 4 × 4 × 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "This shape is made from two cuboids. Find its volume.", svg: big(svg(330, 200, prismBody([[40, 180], [200, 180], [200, 120], [120, 120], [120, 60], [40, 60]], 90, -45) + t(120, 196, "8 cm", { size: 15 }) + t(32, 120, "6 cm", { size: 15, a: "end" }) + t(165, 108, "4 cm", { size: 15 }) + t(194, 150, "3 cm", { size: 15, a: "end" }) + t(248, 160, "4 cm", { size: 15, a: "start" }), "An L-shaped solid 4 cm deep. The front is 8 cm wide at the bottom and 6 cm tall on the left. The lower right part is 4 cm wide and 3 cm tall.", 330)), a: "144 cm³", w: ["Split the front into two rectangles: 4 × 6 = 24 and 4 × 3 = 12", "Front area: 36 cm²", "36 × 4 = 144"] },
      { q: "A cube has a volume of 1000 cm³. Find its surface area.", a: "600 cm²", w: ["Side: 10 cm (10 × 10 × 10 = 1000)", "6 × 100 = 600"] },
      { q: "How many 2.5 cm cubes fit exactly into a box 30 cm by 20 cm by 15 cm?", a: "576", w: ["30 ÷ 2.5 = 12, 20 ÷ 2.5 = 8, 15 ÷ 2.5 = 6", "12 × 8 × 6"] },
      { q: "A cuboid is twice as long as it is wide. Its height is 3 cm and its volume is 96 cm³. Find its length and width.", a: "Length 8 cm, width 4 cm", w: ["2w × w × 3 = 96", "6w² = 96, so w² = 16", "w = 4"] }
    ] }
  }
};

NOTES.M722 = {
  notes: [
    { h: "Volume of a prism" },
    { p: "A prism has the same cross-section all the way through. Its volume is the area of the cross-section times the length." },
    { key: ["Volume of a prism = area of cross-section × length"] },
    { ex: { q: "A prism has a cross-section with area 15 cm² and length 8 cm. Find its volume.", w: ["15 × 8 = **120 cm³**"] } },
    { h: "Triangular prisms" },
    { svg: triPrism(160, 120, 150, { ap: 1, lb: "8 cm", lh: "6 cm", ls: "10 cm", lL: "12 cm" }, "A triangular prism with right-angled triangle ends of sides 6 cm, 8 cm and 10 cm. Length 12 cm."), cap: "The sloping side, 10 cm, is not needed for the volume." },
    { ex: { q: "Find the volume of this prism.", w: ["Cross-section: {1/2} × 8 × 6 = 24 cm²", "Volume: 24 × 12 = **288 cm³**"] } },
    { h: "Standing on its end" },
    { svg: standPrism([[80, 86, "5 cm"], [128, 48, "4 cm", "start"], [176, 140, "10 cm", "start"]], "A triangular prism standing on its end. The triangle has base 5 cm and height 4 cm. The prism is 10 cm tall."), cap: "Now the length of the prism is its height, 10 cm." },
    { ex: { q: "Find the volume of this prism.", w: ["Cross-section: {1/2} × 5 × 4 = 10 cm²", "Volume: 10 × 10 = **100 cm³**"] } },
    { h: "Compound cross-sections" },
    { svg: lPrism([[110, 216, "8 cm"], [32, 130, "6 cm", "end"], [145, 154, "4 cm"], [104, 100, "3 cm", "end"], [250, 170, "10 cm", "start"]], "A prism with an L-shaped cross-section. The L is 8 cm by 6 cm with a 4 cm by 3 cm rectangle missing from the top right. The prism is 10 cm long."), cap: "Find the area of the L-shape first." },
    { ex: { q: "Find the volume of this prism.", w: ["Cross-section: 8 × 6 − 4 × 3 = 36 cm²", "Volume: 36 × 10 = **360 cm³**"] } },
    { h: "Parallelograms and trapeziums" },
    { svg: paraPrism("6 cm", "4 cm", "9 cm", "A prism with a parallelogram cross-section of base 6 cm and height 4 cm. Length 9 cm."), cap: "A parallelogram cross-section." },
    { ex: { q: "Find the volume of this prism.", w: ["Cross-section: 6 × 4 = 24 cm²", "Volume: 24 × 9 = **216 cm³**"] } },
    { svg: trapPrism("4 cm", "10 cm", "5 cm", "6 cm", "A prism with a trapezium cross-section. Parallel sides 4 cm and 10 cm, height 5 cm. Length 6 cm."), cap: "A trapezium cross-section." },
    { ex: { q: "Find the volume of this prism.", w: ["Cross-section: {1/2} × (4 + 10) × 5 = 35 cm²", "Volume: 35 × 6 = **210 cm³**"] } },
    { tip: "First find the area of the end face. Then multiply by the length." }
  ],
  sheet: {
    title: "Volume of Prisms",
    intro: "Find the area of the cross-section, then multiply by the length.",
    toolkit: ["Volume of a prism = area of cross-section × length", "Triangle = {1/2} × b × h     Parallelogram = b × h     Trapezium = {1/2} × (a + b) × h"],
    sections: [
      { name: "Section A – Fluency", note: "Find the volume of each prism.", cols: 2, qs: [
        { q: "Cross-section 12 cm², length 5 cm", a: "60 cm³" },
        { q: "Cross-section 20 cm², length 7 cm", a: "140 cm³" },
        { q: "Cross-section 8.5 cm², length 4 cm", a: "34 cm³" },
        { q: "Cross-section 30 m², length 2.5 m", a: "75 m³" },
        { q: "Right-angled triangle with sides 3 cm and 4 cm around the right angle, length 10 cm", a: "60 cm³", w: ["{1/2} × 3 × 4 = 6", "6 × 10"] },
        { q: "Triangle with base 6 cm and height 5 cm, length 8 cm", a: "120 cm³", w: ["{1/2} × 6 × 5 = 15", "15 × 8"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Cross-section", "Area of cross-section", "Length", "Volume"], rows: [
        { cells: ["Rectangle 4 cm by 3 cm", null, "10 cm", null], ans: [null, "12 cm²", null, "120 cm³"] },
        { cells: ["Triangle, base 8 cm, height 5 cm", null, "6 cm", null], ans: [null, "20 cm²", null, "120 cm³"] },
        { cells: ["Parallelogram, base 7 cm, height 4 cm", null, "5 cm", null], ans: [null, "28 cm²", null, "140 cm³"] },
        { cells: ["Trapezium, a = 3 cm, b = 7 cm, h = 4 cm", null, "9 cm", null], ans: [null, "20 cm²", null, "180 cm³"] },
        { cells: ["Triangle, base 10 cm, height 3 cm", null, null, "75 cm³"], ans: [null, "15 cm²", "5 cm", null] }
      ] } },
      { name: "Section C – Diagrams", note: "Find the volume of each prism. Not all the measurements are needed.", qs: [
        { q: "Find the volume of this prism.", svg: triPrism(120, 150, 140, { ap: 1, lb: "5 cm", lh: "12 cm", ls: "13 cm", lL: "10 cm" }, "A triangular prism with right-angled triangle ends of sides 5 cm, 12 cm and 13 cm. Length 10 cm."), a: "300 cm³", w: ["{1/2} × 5 × 12 = 30", "30 × 10"] },
        { q: "Find the volume of this prism.", svg: standPrism([[80, 86, "6 cm"], [128, 48, "4 cm", "start"], [176, 140, "9 cm", "start"]], "A triangular prism standing on its end. The triangle has base 6 cm and height 4 cm. The prism is 9 cm tall."), a: "108 cm³", w: ["{1/2} × 6 × 4 = 12", "12 × 9"] },
        { q: "Find the volume of this prism.", svg: trapPrism("5 cm", "9 cm", "4 cm", "10 cm", "A prism with a trapezium cross-section. Parallel sides 5 cm and 9 cm, height 4 cm. Length 10 cm."), a: "280 cm³", w: ["{1/2} × 14 × 4 = 28", "28 × 10"] },
        { q: "Find the volume of this prism.", svg: paraPrism("8 cm", "3 cm", "6 cm", "A prism with a parallelogram cross-section of base 8 cm and height 3 cm. Length 6 cm."), a: "144 cm³", w: ["8 × 3 = 24", "24 × 6"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Find the volume of this prism.", svg: lPrism([[110, 216, "6 cm"], [32, 130, "6 cm", "end"], [145, 154, "3 cm"], [104, 100, "3 cm", "end"], [250, 170, "5 cm", "start"]], "A prism with an L-shaped cross-section: a 6 cm by 6 cm square with a 3 cm by 3 cm square missing from the top right. Length 5 cm."), a: "135 cm³", w: ["Cross-section: 36 − 9 = 27 cm²", "27 × 5"] },
        { q: "A prism has a volume of 180 cm³ and a cross-section area of 15 cm². Find its length.", a: "12 cm", w: ["180 ÷ 15"] },
        { q: "A triangular prism has a volume of 240 cm³ and is 10 cm long. The triangle has a base of 8 cm. Find the height of the triangle.", a: "6 cm", w: ["Cross-section: 240 ÷ 10 = 24 cm²", "{1/2} × 8 × h = 24, so 4h = 24"] },
        { q: "A water trough is a prism with a trapezium cross-section. The parallel sides are 40 cm and 60 cm and the depth is 30 cm. It is 200 cm long. How many litres does it hold? (1 litre = 1000 cm³)", a: "300 litres", w: ["Cross-section: {1/2} × 100 × 30 = 1500 cm²", "1500 × 200 = 300 000 cm³", "300 000 ÷ 1000"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A prism has right-angled triangle ends with sides 6 cm and 8 cm around the right angle. It is 5 cm long. Find its volume.", lines: ["6 × 8 × 5 = 240 cm³"], a: "120 cm³", w: ["The cross-section is a triangle, so its area needs a half", "{1/2} × 6 × 8 × 5 = 120"] },
        { q: "A prism has isosceles triangle ends with base 6 cm, height 4 cm and sloping sides 5 cm. It is 10 cm long. Find its volume.", lines: ["{1/2} × 6 × 5 × 10 = 150 cm³"], a: "120 cm³", w: ["The sloping side was used instead of the perpendicular height", "{1/2} × 6 × 4 × 10 = 120"] }
      ] }
    ],
    ext: { qs: [
      { q: "A swimming pool is 25 m long and 10 m wide. It is 1 m deep at one end and 3 m deep at the other, sloping evenly. Find the volume of water it holds when full.", svg: P([[40, 70], [300, 70], [300, 160], [40, 100]], 70, -40, [[170, 62, "25 m"], [34, 85, "1 m", "end"], [306, 115, "3 m", "start"], [345, 60, "10 m", "start"]], "A pool seen from the side: a trapezium 25 m long, 1 m deep at one end and 3 m deep at the other. The pool is 10 m wide.", 400, 180), a: "500 m³", w: ["Cross-section is a trapezium: {1/2} × (1 + 3) × 25 = 50 m²", "50 × 10"] },
      { q: "A tent is a triangular prism. The ends have base 2 m and height 1.5 m. The tent is 3 m long. Find the volume of the tent.", a: "4.5 m³", w: ["{1/2} × 2 × 1.5 = 1.5", "1.5 × 3"] },
      { q: "A hexagonal prism has cross-section area 60 cm² and length 8 cm. A cuboid with the same volume is 10 cm long and 8 cm wide. Find the height of the cuboid.", a: "6 cm", w: ["Prism: 60 × 8 = 480 cm³", "480 ÷ 80 = 6"] },
      { q: "A triangular prism has a triangle with base 3 cm and height 4 cm, and length 5 cm. All the lengths are doubled. How many times bigger is the volume?", a: "8 times bigger", w: ["First: {1/2} × 3 × 4 × 5 = 30 cm³", "Doubled: {1/2} × 6 × 8 × 10 = 240 cm³", "240 ÷ 30 = 8"] }
    ] }
  }
};

NOTES.M465 = {
  notes: [
    { h: "Choosing a unit of volume" },
    { table: { head: ["Unit", "Good for"], rows: [["mm³", "a grain of rice"], ["cm³", "a sugar cube, a phone"], ["m³", "a room, a swimming pool"], ["km³", "a lake, a mountain"]] } },
    { h: "Cubic millimetres and cubic centimetres" },
    { p: "1 cm = 10 mm, so a 1 cm cube is 10 mm × 10 mm × 10 mm. So **1 cm³ = 1000 mm³**." },
    { svg: cuboid(120, 120, 120, { lw: "1 cm = 10 mm", lh: "10 mm", ld: "10 mm" }, "A 1 cm cube. Each edge is 10 mm."), cap: "10 × 10 × 10 = 1000 small cubes of 1 mm³." },
    { key: ["cm³ to mm³: × 1000", "mm³ to cm³: ÷ 1000"] },
    { ex: { q: "Convert 4 cm³ into mm³.", w: ["4 × 1000 = **4000 mm³**"] } },
    { ex: { q: "Convert 2500 mm³ into cm³.", w: ["2500 ÷ 1000 = **2.5 cm³**"] } },
    { h: "Cubic centimetres and cubic metres" },
    { p: "1 m = 100 cm, so **1 m³ = 100 × 100 × 100 = 1 000 000 cm³**." },
    { key: ["m³ to cm³: × 1 000 000", "cm³ to m³: ÷ 1 000 000"] },
    { ex: { q: "Convert 3.2 m³ into cm³.", w: ["3.2 × 1 000 000 = **3 200 000 cm³**"] } },
    { ex: { q: "Convert 450 000 cm³ into m³.", w: ["450 000 ÷ 1 000 000 = **0.45 m³**"] } },
    { h: "Mixed units" },
    { ex: { q: "Work out 0.6 m³ + 150 000 cm³. Give your answer in m³.", w: ["150 000 cm³ = 0.15 m³", "0.6 + 0.15 = **0.75 m³**"] } },
    { ex: { q: "A box is 80 cm long, 50 cm wide and 40 cm tall. Find its volume in m³.", w: ["80 × 50 × 40 = 160 000 cm³", "160 000 ÷ 1 000 000 = **0.16 m³**", "Or: 0.8 × 0.5 × 0.4 = 0.16 m³"] } },
    { h: "Cubic metres and cubic kilometres" },
    { p: "1 km = 1000 m, so **1 km³ = 1000 × 1000 × 1000 = 1 000 000 000 m³**." },
    { ex: { q: "Convert 2 km³ into m³.", w: ["2 × 1 000 000 000 = **2 000 000 000 m³**"] } },
    { tip: "1 litre = 1000 cm³. So 1 m³ holds 1000 litres." }
  ],
  sheet: {
    title: "Converting Units of Volume",
    intro: "Cube the length conversion to get the volume conversion.",
    toolkit: ["1 cm³ = 1000 mm³     1 m³ = 1 000 000 cm³     1 km³ = 1 000 000 000 m³", "1 litre = 1000 cm³"],
    sections: [
      { name: "Section A – Fluency", note: "Convert each volume.", cols: true, qs: [
        { q: "6 cm³ into mm³", a: "6000 mm³" },
        { q: "2.5 cm³ into mm³", a: "2500 mm³" },
        { q: "9000 mm³ into cm³", a: "9 cm³" },
        { q: "750 mm³ into cm³", a: "0.75 cm³" },
        { q: "3 m³ into cm³", a: "3 000 000 cm³" },
        { q: "0.4 m³ into cm³", a: "400 000 cm³" },
        { q: "2 500 000 cm³ into m³", a: "2.5 m³" },
        { q: "5 km³ into m³", a: "5 000 000 000 m³" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Volume", "Convert into", "Answer"], rows: [
        { cells: ["0.8 cm³", "mm³", null], ans: [null, null, "800 mm³"] },
        { cells: ["12 500 mm³", "cm³", null], ans: [null, null, "12.5 cm³"] },
        { cells: ["1.25 m³", "cm³", null], ans: [null, null, "1 250 000 cm³"] },
        { cells: ["80 000 cm³", "m³", null], ans: [null, null, "0.08 m³"] },
        { cells: ["3 000 000 000 m³", "km³", null], ans: [null, null, "3 km³"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "Choose the best unit (mm³, cm³, m³ or km³) for the volume of: (a) a sugar cube (b) a grain of rice (c) a swimming pool (d) a lake.", a: "(a) cm³  (b) mm³  (c) m³  (d) km³" },
        { q: "A box is 60 cm by 40 cm by 50 cm. Find its volume in m³.", a: "0.12 m³", w: ["60 × 40 × 50 = 120 000 cm³", "120 000 ÷ 1 000 000"] },
        { q: "A triangular prism has ends with base 2 m and height 1.5 m. It is 80 cm long. Find its volume in m³.", a: "1.2 m³", w: ["80 cm = 0.8 m", "{1/2} × 2 × 1.5 = 1.5 m²", "1.5 × 0.8"] },
        { q: "How many 1 cm cubes would fill a 1 m cube?", a: "1 000 000", w: ["100 × 100 × 100"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Write in order, smallest first: ~0.002 m³~, ~1500 cm³~, ~2 100 000 mm³~", a: "1500 cm³, 0.002 m³, 2 100 000 mm³", w: ["In cm³: 2000, 1500, 2100"] },
        { q: "Work out 0.3 m³ + 45 000 cm³. Give your answer in m³.", a: "0.345 m³", w: ["45 000 cm³ = 0.045 m³"] },
        { q: "A tank is 2 m by 1.5 m by 1 m. How many litres does it hold?", a: "3000 litres", w: ["3 m³ = 3 000 000 cm³", "3 000 000 ÷ 1000"] },
        { q: "A cube has sides of 4 mm. Find its volume in cm³.", a: "0.064 cm³", w: ["4 × 4 × 4 = 64 mm³", "64 ÷ 1000"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Convert 5 m³ into cm³.", lines: ["1 m = 100 cm", "5 × 100 = 500 cm³"], a: "5 000 000 cm³", w: ["For volume the conversion is 100 × 100 × 100 = 1 000 000"] },
        { q: "Convert 4000 mm³ into cm³.", lines: ["4000 ÷ 100 = 40 cm³"], a: "4 cm³", w: ["For volume the conversion is 10 × 10 × 10 = 1000", "4000 ÷ 1000 = 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that 1 m³ = 1 000 000 000 mm³.", a: "1000 × 1000 × 1000", w: ["1 m = 1000 mm", "1 m³ = 1000 mm × 1000 mm × 1000 mm"] },
      { q: "A concrete path is 20 m long, 1.2 m wide and 10 cm deep. Find the volume of concrete in m³.", a: "2.4 m³", w: ["10 cm = 0.1 m", "20 × 1.2 × 0.1"] },
      { q: "A lake holds 0.05 km³ of water. Write this in m³.", a: "50 000 000 m³", w: ["0.05 × 1 000 000 000"] },
      { q: "A dropper gives drops of 50 mm³. How many drops are in a 0.1 litre bottle?", a: "2000 drops", w: ["0.1 litre = 100 cm³ = 100 000 mm³", "100 000 ÷ 50"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8VOL = { P, standPrism, trapPrism, paraPrism, lPrism, cuboidDiag };
NOTES.M765.t = [
  ["Find the volume of this cuboid.", 42, "length × width × height.", ["7 × 2 × 3 = 42 cm³"], { svg: cuboid(175, 75, 50, { lw: "7 cm", lh: "3 cm", ld: "2 cm" }, "A cuboid 7 cm long, 3 cm high and 2 cm deep."), u: "cm³" }],
  ["Find the volume of this cuboid.", 84, "Standing up, it is still length × width × height.", ["3 × 7 × 4 = 84 cm³"], { svg: cuboid(75, 175, 100, { lw: "3 cm", lh: "7 cm", ld: "4 cm" }, "A tall cuboid 3 cm wide, 7 cm tall and 4 cm deep."), u: "cm³" }],
  ["Find the volume of this cuboid.", 240, "The diagonal is not an edge, so you don't need it.", ["8 × 6 × 5 = 240 cm³"], { svg: cuboidDiag(160, 120, 40, { lw: "8 cm", lh: "6 cm", ld: "5 cm" }, "10 cm", "A cuboid 8 cm by 6 cm by 5 cm. The diagonal of the front face, 10 cm, is also marked."), u: "cm³" }],
  ["Find the volume of a cube with sides of 6 cm.", 216, "6 × 6 × 6.", ["6 × 6 × 6 = 6³ = 216 cm³"], { u: "cm³" }],
  ["A cuboid has a volume of 360 cm³. It is 12 cm long and 5 cm wide. Find its height.", 6, "12 × 5 × h = 360.", ["12 × 5 × h = 360", "60h = 360", "h = 6 cm"], { u: "cm" }]
];
NOTES.M765.g = [["Volume of a cuboid = length × width × [?height].", "Volume is measured in [?cubic] units, like cm³."], ["height", "cubic", "square"]];
NOTES.M722.t = [
  ["A prism has a cross-section with area 18 cm² and length 7 cm. Find its volume.", 126, "Area of cross-section × length.", ["18 × 7 = 126 cm³"], { u: "cm³" }],
  ["Find the volume of this prism.", 192, "Find the area of the triangle first.", ["Cross-section: {1/2} × 8 × 6 = 24 cm²", "Volume: 24 × 8 = 192 cm³"], { svg: triPrism(160, 120, 120, { ap: 1, lb: "8 cm", lh: "6 cm", ls: "10 cm", lL: "8 cm" }, "A triangular prism with right-angled triangle ends of sides 6 cm, 8 cm and 10 cm. Length 8 cm."), u: "cm³" }],
  ["Find the volume of this prism.", 132, "The length of the prism is its height here.", ["Cross-section: {1/2} × 6 × 4 = 12 cm²", "Volume: 12 × 11 = 132 cm³"], { svg: standPrism([[80, 86, "6 cm"], [128, 48, "4 cm", "start"], [176, 140, "11 cm", "start"]], "A triangular prism standing on its end. The triangle has base 6 cm and height 4 cm. The prism is 11 cm tall."), u: "cm³" }],
  ["A prism has an L-shaped cross-section: a 9 cm by 7 cm rectangle with a 5 cm by 3 cm rectangle cut from one corner. The prism is 8 cm long. Find its volume.", 384, "Area of the L = big rectangle − missing rectangle.", ["Cross-section: 9 × 7 − 5 × 3 = 48 cm²", "Volume: 48 × 8 = 384 cm³"], { u: "cm³" }],
  ["Find the volume of this prism.", 320, "The cross-section is a parallelogram: base × height.", ["Cross-section: 8 × 4 = 32 cm²", "Volume: 32 × 10 = 320 cm³"], { svg: paraPrism("8 cm", "4 cm", "10 cm", "A prism with a parallelogram cross-section of base 8 cm and height 4 cm. Length 10 cm."), u: "cm³" }],
  ["Find the volume of this prism.", 224, "The cross-section is a trapezium.", ["Cross-section: {1/2} × (5 + 9) × 4 = 28 cm²", "Volume: 28 × 8 = 224 cm³"], { svg: trapPrism("5 cm", "9 cm", "4 cm", "8 cm", "A prism with a trapezium cross-section. Parallel sides 5 cm and 9 cm, height 4 cm. Length 8 cm."), u: "cm³" }]
];
NOTES.M722.g = [["Volume of a prism = area of the [?cross-section|cross section] × length."], null, "Find the area of the end face first."];
NOTES.M465.t = [
  ["Convert 7 cm³ into mm³.", 7000, "1 cm³ = 1000 mm³.", ["7 × 1000 = 7000 mm³"], { u: "mm³" }],
  ["Convert 3600 mm³ into cm³.", 3.6, "Divide by 1000.", ["3600 ÷ 1000 = 3.6 cm³"], { u: "cm³" }],
  ["Convert 1.8 m³ into cm³.", 1800000, "1 m³ = 1 000 000 cm³.", ["1.8 × 1 000 000 = 1 800 000 cm³"], { u: "cm³" }],
  ["Convert 270 000 cm³ into m³.", 0.27, "Divide by 1 000 000.", ["270 000 ÷ 1 000 000 = 0.27 m³"], { u: "m³" }],
  ["Work out 1.4 m³ + 350 000 cm³. Give your answer in m³.", 1.75, "Change 350 000 cm³ into m³ first.", ["350 000 cm³ = 0.35 m³", "1.4 + 0.35 = 1.75 m³"], { u: "m³" }],
  ["A tank is 60 cm long, 50 cm wide and 30 cm tall. Find its volume in m³.", 0.09, "Find the volume in cm³, then ÷ 1 000 000.", ["60 × 50 × 30 = 90 000 cm³", "90 000 ÷ 1 000 000 = 0.09 m³"], { u: "m³" }],
  ["Convert 5 km³ into m³.", 5000000000, "1 km³ = 1000 × 1000 × 1000 m³.", ["5 × 1 000 000 000 = 5 000 000 000 m³"], { u: "m³" }]
];
NOTES.M465.g = [["1 cm = 10 mm, so 1 cm³ = [?1000] mm³.", "1 m = 100 cm, so 1 m³ = [?1000000|1 000 000] cm³."], null, "Cube the length conversion."];
})();
