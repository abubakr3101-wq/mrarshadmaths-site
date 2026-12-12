// Year 8 Autumn: Scale diagrams. Notes and worksheet for Sparx M112, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, dot, rectDim } = window.D;
const INK = "#17223b", SH = "rgba(29,78,216,0.28)", CM = 30; // 30 px drawn per "cm"

// A centimetre ruler under a drawing. body(x0, y) draws the object from x0 with length len cm.
function onRuler(len, body, label, o = {}) {
  const x0 = 20, n = Math.ceil(len) + 1, top = o.top || 70;
  let s = body(x0, top);
  s += `<rect x="${x0 - 8}" y="${top + 8}" width="${n * CM + 16}" height="34" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
  for (let i = 0; i <= n * 10; i++) { const x = x0 + i * CM / 10, h = i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 5; s += ln(x, top + 8, x, top + 8 + h, { w: 1 }); if (i % 10 === 0) s += t(x, top + 32, String(i / 10), { size: 11 }); }
  s += t(x0 + n * CM + 4, top + 32, "cm", { size: 11, a: "start" });
  const W = x0 + n * CM + 34;
  return svg(W, top + 48, s, label, W).replace('class="dg"', 'class="dg big"');
}
// Simple side views drawn len cm long.
const bus = len => (x0, y) => { const L = len * CM; return `<rect x="${x0}" y="${y - 44}" width="${L}" height="36" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>` + Array.from({ length: Math.floor(len) }, (_, i) => `<rect x="${x0 + 8 + i * (L - 16) / Math.floor(len)}" y="${y - 38}" width="${(L - 16) / Math.floor(len) - 6}" height="12" fill="${SH}" stroke="${INK}" stroke-width="1.2"/>`).join("") + `<circle cx="${x0 + L * 0.2}" cy="${y - 6}" r="7" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="${x0 + L * 0.8}" cy="${y - 6}" r="7" fill="#fff" stroke="${INK}" stroke-width="2"/>`; };
const lorry = len => (x0, y) => { const L = len * CM; return `<rect x="${x0}" y="${y - 50}" width="${L * 0.72}" height="40" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="${x0 + L * 0.74}" y="${y - 38}" width="${L * 0.26}" height="28" rx="4" fill="${SH}" stroke="${INK}" stroke-width="2"/>` + [0.15, 0.55, 0.88].map(f => `<circle cx="${x0 + L * f}" cy="${y - 6}" r="7" fill="#fff" stroke="${INK}" stroke-width="2"/>`).join(""); };
const boat = len => (x0, y) => { const L = len * CM; return `<path d="M${x0},${y - 30} L${x0 + L},${y - 30} L${x0 + L - 16},${y - 4} L${x0 + 14},${y - 4} Z" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="${x0 + L * 0.35}" y="${y - 50}" width="${L * 0.3}" height="20" fill="${SH}" stroke="${INK}" stroke-width="1.8"/>`; };

// A map with two or three towns and the measured map distances written on the dashed lines.
function map(towns, legs, label, o = {}) {
  let s = `<rect x="2" y="2" width="${o.W - 4}" height="${o.H - 4}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
  legs.forEach(([a, b, d]) => { const A = towns[a], B = towns[b]; s += ln(A[0], A[1], B[0], B[1], { dash: "6 5", w: 1.8 }); s += t((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - 12, d, { size: 14, b: true }); });
  Object.entries(towns).forEach(([n, p]) => { s += dot(p[0], p[1], { r: 5 }) + t(p[0], p[1] + 18, n, { size: 14 }); });
  if (o.scale) s += t(o.W - 10, o.H - 14, o.scale, { size: 13, a: "end" });
  return svg(o.W, o.H, s, label, o.W).replace('class="dg"', 'class="dg big"');
}

// Centimetre squared paper for drawing on (each square = 1 cm on the page).
function squared(cols, rows) {
  const u = 24; let s = "";
  for (let i = 0; i <= cols; i++) s += ln(4 + i * u, 4, 4 + i * u, 4 + rows * u, { w: 0.8, c: "#9aa6bf" });
  for (let j = 0; j <= rows; j++) s += ln(4, 4 + j * u, 4 + cols * u, 4 + j * u, { w: 0.8, c: "#9aa6bf" });
  return svg(cols * u + 8, rows * u + 8, s, `Squared paper, ${cols} by ${rows} squares, for drawing on.`, cols * u + 8).replace('class="dg"', 'class="dg big"');
}

NOTES.M112 = {
  notes: [
    { h: "What a scale means" },
    { p: "A **scale drawing** is an accurate drawing of something real, made smaller (or bigger). The **scale** tells you how a length on the drawing compares with the real length." },
    { svg: onRuler(6, bus(6), "A drawing of a bus 6 cm long on a centimetre ruler."), cap: "The bus is 6 cm long on the drawing." },
    { ex: { q: "In the drawing above, 1 cm represents 2 m. How long is the real bus?", w: ["6 × 2 = **12 m**"] } },
    { ex: { q: "On a map, 1 cm represents 15 km. Two towns are 7 cm apart on the map. How far apart are they in real life?", w: ["7 × 15 = **105 km**"] } },
    { h: "Drawing to scale" },
    { p: "To draw a scale diagram, **divide** each real length by the scale." },
    { ex: { q: "A room is 12 m long and 8 m wide. Draw it using 1 cm represents 2 m.", w: ["12 ÷ 2 = 6 cm and 8 ÷ 2 = 4 cm", "Draw a rectangle **6 cm by 4 cm**"] } },
    { svg: rectDim({ w: 6 * 24, h: 4 * 24, top: "6 cm", side: "4 cm" }, "A rectangle 6 cm by 4 cm, the scale drawing of the room."), cap: "The scale drawing of the 12 m by 8 m room." },
    { ex: { q: "On a map, 5 cm represents 40 km. What does 1 cm represent?", w: ["40 ÷ 5 = 8", "1 cm represents **8 km**"] } },
    { h: "Scales written as ratios" },
    { p: "A scale of **1 : 50** means every real length is 50 times the length on the drawing. Both parts use the **same units**." },
    { key: ["1 m = 100 cm", "1 km = 1000 m = 100 000 cm"] },
    { ex: { q: "A tree is drawn 6 cm tall using the scale 1 : 50. How tall is the real tree?", w: ["6 × 50 = 300 cm", "= **3 m**"] } },
    { ex: { q: "A ship is drawn 8 cm long using the scale 1 : 1500. How long is the real ship in metres?", w: ["8 × 1500 = 12 000 cm", "12 000 ÷ 100 = **120 m**"] } },
    { ex: { q: "A map has a scale of 1 : 250 000. A road on the map is 9 cm long. How long is the real road in km?", w: ["9 × 250 000 = 2 250 000 cm", "÷ 100 = 22 500 m, ÷ 1000 = **22.5 km**"] } },
    { ex: { q: "A path is 20 cm long on a map and 5 km long in real life. Write the scale of the map as a ratio.", w: ["5 km = 500 000 cm", "20 : 500 000", "÷ 20: **1 : 25 000**"] } },
    { tip: "With a ratio scale, the answer comes out in the same units as the drawing (usually cm). Convert to m or km at the end." }
  ],
  sheet: {
    title: "Scale Diagrams",
    intro: "Multiply by the scale to get real lengths. Divide to get drawing lengths.",
    toolkit: ["Real length = drawing length × scale   Drawing length = real length ÷ scale", "1 m = 100 cm   1 km = 100 000 cm"],
    sections: [
      { name: "Section A – Fluency", note: "Find the real length.", cols: true, qs: [
        { q: "1 cm represents 5 m. Drawing: 4 cm", a: "20 m" },
        { q: "1 cm represents 3 km. Map: 8 cm", a: "24 km" },
        { q: "1 cm represents 10 m. Drawing: 3.5 cm", a: "35 m" },
        { q: "1 cm represents 20 km. Map: 6.5 cm", a: "130 km" },
        { q: "Scale 1 : 20. Drawing: 7 cm", a: "140 cm" },
        { q: "Scale 1 : 100. Drawing: 4.5 cm", a: "4.5 m", w: ["450 cm"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Map distance", "Scale", "Real distance"], rows: [
        { cells: ["3 cm", "1 cm represents 4 km", null], ans: [null, null, "12 km"] },
        { cells: [null, "1 cm represents 5 km", "35 km"], ans: ["7 cm", null, null] },
        { cells: ["6 cm", "1 : 1000", null], ans: [null, null, "60 m"] },
        { cells: ["12 cm", "1 : 50 000", null], ans: [null, null, "6 km"] },
        { cells: ["8 cm", null, "40 km"], ans: [null, "1 cm represents 5 km", null] }
      ] } },
      { name: "Section C – Drawings and maps", qs: [
        { q: "This lorry is drawn using the scale 1 cm represents 3 m. How long is the real lorry?", svg: onRuler(5, lorry(5), "A drawing of a lorry 5 cm long on a centimetre ruler."), a: "15 m", w: ["5 cm × 3"] },
        { q: "The map scale is 1 cm represents 20 km. How far is Ayton from Beeford in real life?", svg: map({ Ayton: [50, 50], Beeford: [290, 110] }, [["Ayton", "Beeford", "4.5 cm"]], "A map with Ayton and Beeford 4.5 cm apart.", { W: 340, H: 150, scale: "1 cm represents 20 km" }), a: "90 km", w: ["4.5 × 20"] },
        { q: "A garden is 15 m long and 9 m wide. On the squared paper, draw a scale diagram of the garden using 1 cm represents 3 m.", svg: squared(10, 6), a: "A rectangle 5 cm by 3 cm", w: ["15 ÷ 3 = 5 cm", "9 ÷ 3 = 3 cm"] },
        { q: "A plant is drawn 6 cm tall using the scale 1 : 8. What is the real height of the plant?", a: "48 cm", w: ["6 × 8"] }
      ] },
      { name: "Section D – Ratio scales and working backwards", qs: [
        { q: "A map has a scale of 1 : 200 000. A river on the map is 15 cm long. How long is the real river in km?", a: "30 km", w: ["15 × 200 000 = 3 000 000 cm", "= 30 000 m = 30 km"] },
        { q: "A boat is drawn 5 cm long using the scale 1 : 300. How long is the real boat in metres?", svg: onRuler(5, boat(5), "A drawing of a boat 5 cm long on a centimetre ruler."), a: "15 m", w: ["5 × 300 = 1500 cm"] },
        { q: "On a map, 4 cm represents 2 km. Write the scale as a ratio in its simplest form.", a: "1 : 50 000", w: ["2 km = 200 000 cm", "4 : 200 000, ÷ 4"] },
        { q: "Two towns are 36 km apart. On a map they are 9 cm apart. Complete: 1 cm represents … km.", a: "4 km", w: ["36 ÷ 9"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A map scale is 1 : 50 000. A road is 6 cm long on the map. How long is the real road?", lines: ["6 × 50 000 = 300 000 km"], a: "3 km", w: ["The answer is in cm, not km", "300 000 cm = 3000 m = 3 km"] },
        { q: "Using 1 cm represents 4 m, how long should a 20 m wall be on the drawing?", lines: ["20 × 4 = 80 cm"], a: "5 cm", w: ["To go from real to drawing, divide by the scale", "20 ÷ 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "This is a plan of a room using the scale 1 : 50. Find the real area of the floor in m².", svg: rectDim({ w: 8 * 24, h: 6 * 24, top: "8 cm", side: "6 cm" }, "A plan of a room, 8 cm by 6 cm."), a: "12 m²", w: ["8 × 50 = 400 cm = 4 m", "6 × 50 = 300 cm = 3 m", "4 × 3"] },
      { q: "Map A has a scale of 1 : 25 000. Map B has a scale of 1 : 40 000. A road is 10 km long. How much longer is it on map A than on map B?", a: "15 cm", w: ["10 km = 1 000 000 cm", "A: 1 000 000 ÷ 25 000 = 40 cm", "B: 1 000 000 ÷ 40 000 = 25 cm"] },
      { q: "A real bus is 12 m long. A model of the bus is 30 cm long. Write the scale of the model as a ratio.", a: "1 : 40", w: ["12 m = 1200 cm", "30 : 1200, ÷ 30"] },
      { q: "The map has a scale of 1 : 100 000. Mia walks from P to Q to R and back to P. She walks at 4 km/h. How long does the walk take?", svg: map({ P: [50, 150], Q: [180, 40], R: [320, 150] }, [["P", "Q", "5 cm"], ["Q", "R", "7 cm"], ["R", "P", "6 cm"]], "A map: P to Q 5 cm, Q to R 7 cm, R to P 6 cm.", { W: 370, H: 190, scale: "1 : 100 000" }), a: "4.5 hours", w: ["1 cm represents 100 000 cm = 1 km", "Total: 5 + 7 + 6 = 18 cm = 18 km", "18 ÷ 4"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8M = { onRuler, bus, lorry, boat, map, squared };
NOTES.M112.t = [
  ["In this drawing, 1 cm represents 3 m. How long is the real bus?", 24, "Multiply the length on the drawing by 3.", ["8 × 3 = 24 m"], { svg: onRuler(8, bus(8), "A drawing of a bus 8 cm long on a centimetre ruler."), u: "m" }],
  ["On a map, 1 cm represents 20 km. Two cities are 6.5 cm apart on the map. How far apart are they in real life?", 130, "Multiply by 20.", ["6.5 × 20 = 130 km"], { u: "km" }],
  ["A garden is 15 m long and 9 m wide. It is drawn using 1 cm represents 3 m. What are the length and width of the drawing?", [["Length", 5, { u: "cm" }], ["Width", 3, { u: "cm" }]], "Divide the real lengths by 3.", ["15 ÷ 3 = 5 cm", "9 ÷ 3 = 3 cm", "A rectangle 5 cm by 3 cm"]],
  ["On a map, 4 cm represents 36 km. What does 1 cm represent?", 9, "Divide 36 by 4.", ["36 ÷ 4 = 9", "1 cm represents 9 km"], { u: "km" }],
  ["A door is drawn 5 cm tall using the scale 1 : 40. How tall is the real door in metres?", 2, "5 × 40 gives centimetres.", ["5 × 40 = 200 cm", "= 2 m"], { u: "m" }],
  ["A plane is drawn 6 cm long using the scale 1 : 600. How long is the real plane in metres?", 36, "6 × 600 gives centimetres. Then ÷ 100.", ["6 × 600 = 3600 cm", "3600 ÷ 100 = 36 m"], { u: "m" }],
  ["A map has a scale of 1 : 50 000. A river on the map is 14 cm long. How long is the real river in km?", 7, "14 × 50 000 cm, then ÷ 100 and ÷ 1000.", ["14 × 50 000 = 700 000 cm", "÷ 100 = 7000 m, ÷ 1000 = 7 km"], { u: "km" }],
  ["A road is 8 cm long on a map and 2 km long in real life. Write the scale of the map as a ratio 1 : n.", "1 : 25000|1:25 000|1 : 25 000", "Change 2 km into cm first.", ["2 km = 200 000 cm", "8 : 200 000", "÷ 8: 1 : 25 000"], { label: "Scale (like 1 : 500)" }]
];
NOTES.M112.g = [["1 m = [?100] cm and 1 km = [?1000] m.", "With the scale 1 : 200, 1 cm on the drawing is [?200] cm in real life."], null, "A ratio scale has the same units on both sides."];
})();
