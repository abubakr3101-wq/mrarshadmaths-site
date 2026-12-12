// Year 8 Autumn: Term-to-term rules and position-to-term rules. Notes and worksheets by Sparx code,
// following the Sparx learning points in order. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, defs, path } = window.D;
const SH = "rgba(29,78,216,0.28)", INK = "#17223b";

// A row of terms in boxes, with the change written on arrows between them. terms: strings ("?" allowed).
function seqRow(terms, steps, label, o = {}) {
  const bw = o.bw || 58, gap = 30, x0 = 6; let s = defs;
  terms.forEach((v, i) => {
    const x = x0 + i * (bw + gap);
    s += `<rect x="${x}" y="6" width="${bw}" height="40" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>` + t(x + bw / 2, 26, v, { size: 17, b: v !== "?" });
    if (i < terms.length - 1 && steps) {
      s += path(`M${x + bw / 2 + 4},50 Q${x + bw + gap / 2},78 ${x + bw + gap + bw / 2 - 4},50`, { w: 1.6, arrow: true });
      if (steps[i]) s += t(x + bw + gap / 2, 84, steps[i], { size: 14 });
    }
  });
  const W = x0 * 2 + terms.length * (bw + gap) - gap;
  return svg(W, steps ? 96 : 52, s, label, W);
}

// A sequence of patterns, side by side, each labelled "Pattern n". draw(k) returns {s, w, h} drawn at the origin.
function patterns(draw, ks, label, o = {}) {
  const pad = o.pad || 34; let x = 10, s = "", H = 0;
  const parts = ks.map(k => draw(k));
  H = Math.max(...parts.map(p => p.h));
  parts.forEach((p, i) => {
    const slot = Math.max(p.w, 76);
    s += `<g transform="translate(${x + (slot - p.w) / 2},${H - p.h + 6})">${p.s}</g>` + t(x + slot / 2, H + 30, o.names ? o.names[i] : `Pattern ${ks[i]}`, { size: 14 });
    x += slot + pad;
  });
  const W = x - pad + 10;
  return svg(W, H + 44, s, label, Math.min(W, o.max || 520)).replace('class="dg"', 'class="dg big"');
}
const u = 22, r = 8;
const circ = (x, y, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill || "#fff"}" stroke="${INK}" stroke-width="2"/>`;
const sq = (x, y, fill) => `<rect x="${x}" y="${y}" width="${u}" height="${u}" fill="${fill || "#fff"}" stroke="${INK}" stroke-width="1.8"/>`;
// Dots from a list of grid points.
const dots = pts => { const w = Math.max(...pts.map(p => p[0])) + 1, h = Math.max(...pts.map(p => p[1])) + 1; return { s: pts.map(([a, b]) => circ(a * u + u / 2, b * u + u / 2)).join(""), w: w * u, h: h * u }; };
const lShape = k => dots([...Array.from({ length: k + 1 }, (_, i) => [0, i]), ...Array.from({ length: k }, (_, i) => [i + 1, k])]);          // 2k + 1
const tShape = k => dots([...Array.from({ length: 2 * k + 1 }, (_, i) => [i, 0]), ...Array.from({ length: k }, (_, i) => [k, i + 1])]);   // 3k + 1
const cross = k => dots([[k, k], ...[1, 2, 3, 4].flatMap(d => Array.from({ length: k }, (_, i) => d === 1 ? [k, i] : d === 2 ? [k, k + 1 + i] : d === 3 ? [i, k] : [k + 1 + i, k]))]); // 4k + 1
const block = n => { const c = Math.ceil(Math.sqrt(n)); return dots(Array.from({ length: n }, (_, i) => [i % c, Math.floor(i / c)])); };
// Tiles: rows x cols of squares.
const tiles = (rows, cols, shade) => { let s = ""; for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) s += sq(j * u, i * u, shade && shade(i, j) ? SH : "#fff"); return { s, w: cols * u, h: rows * u }; };
const ringTiles = n => tiles(3, n + 2, (i, j) => i === 1 && j > 0 && j <= n);                         // grey n, white 2n + 6
const stairs = k => { let s = ""; for (let i = 0; i < k; i++) for (let j = 0; j <= i; j++) s += sq(j * u, i * u); return { s, w: k * u, h: k * u }; };
// Matchsticks: a row of n squares (3n + 1), triangles (2n + 1), hexagons (5n + 1).
const stick = (x1, y1, x2, y2) => ln(x1, y1, x2, y2, { w: 3 });
const mSquares = n => { const a = 30; let s = ""; for (let i = 0; i <= n; i++) s += stick(i * a + 3, 3, i * a + 3, a + 3); for (let i = 0; i < n; i++) s += stick(i * a + 3, 3, (i + 1) * a + 3, 3) + stick(i * a + 3, a + 3, (i + 1) * a + 3, a + 3); return { s, w: n * a + 6, h: a + 6 }; };
const mTriangles = n => { const a = 34, h = a * 0.866; let s = ""; for (let i = 0; i < n; i++) { const x = i * a / 2 + 3, up = i % 2 === 0; s += up ? stick(x, h + 3, x + a / 2, 3) + stick(x + a / 2, 3, x + a, h + 3) : stick(x, 3, x + a / 2, h + 3) + stick(x + a / 2, h + 3, x + a, 3); s += up ? stick(x, h + 3, x + a, h + 3) : stick(x, 3, x + a, 3); } return { s, w: (n + 1) * a / 2 + 6, h: h + 6 }; };
const mHex = n => { const R = 16, dx = R * Math.sqrt(3); let s = ""; for (let i = 0; i < n; i++) { const cx = 3 + dx / 2 + i * dx, cy = R + 3; const P = [0, 1, 2, 3, 4, 5].map(k => [cx + R * Math.cos((90 + 60 * k) * Math.PI / 180), cy - R * Math.sin((90 + 60 * k) * Math.PI / 180)]); P.forEach((p, k) => { if (i > 0 && k === 1) return; const q = P[(k + 1) % 6]; s += stick(p[0], p[1], q[0], q[1]); }); } return { s, w: n * dx + 6, h: 2 * R + 6 }; };
// Beads (circles) joined by sticks in a line: b beads, b − 1 sticks.
const beads = b => { const a = 34; let s = ""; for (let i = 0; i < b - 1; i++) s += stick(i * a + 10, 12, (i + 1) * a + 10, 12); for (let i = 0; i < b; i++) s += circ(i * a + 10, 12, SH); return { s, w: (b - 1) * a + 20, h: 24 }; };

NOTES.M381 = {
  notes: [
    { h: "Term-to-term rules" },
    { p: "A **sequence** is a list of numbers (called **terms**) that follow a rule. A **term-to-term rule** tells you how to get from one term to the next." },
    { svg: seqRow(["5", "9", "13", "17", "?"], ["+ 4", "+ 4", "+ 4", "+ 4"], "The sequence 5, 9, 13, 17, with add 4 each time."), cap: "The rule is add 4, so the next term is 21." },
    { p: "If the rule adds or subtracts the same number each time, it is an **arithmetic** sequence." },
    { ex: { q: "Work out the next term of 5, 9, 13, 17, …", w: ["Rule: add 4", "17 + 4 = **21**"] } },
    { ex: { q: "Work out the next two terms of 40, 34, 28, 22, …", w: ["Rule: subtract 6", "22 − 6 = 16, 16 − 6 = 10", "**16, 10**"] } },
    { ex: { q: "The rule is add 7. The sequence is ?, 11, 18, 25. Work out the first term.", w: ["Go backwards: subtract 7", "11 − 7 = **4**"] } },
    { ex: { q: "Find the term-to-term rule for 3, 11, 19, 27, … and for 50, 43, 36, 29, …", w: ["11 − 3 = 8: **add 8**", "43 − 50 = −7: **subtract 7**"] } },
    { ex: { q: "A sequence starts at 25. The rule is subtract 4. Work out the fifth term.", w: ["25, 21, 17, 13, 9", "Fifth term = **9**"] } },
    { h: "Geometric sequences" },
    { p: "If the rule multiplies by the same number each time, it is a **geometric** sequence." },
    { ex: { q: "Work out the next two terms of 2, 6, 18, 54, …", w: ["Rule: multiply by 3", "54 × 3 = 162, 162 × 3 = 486", "**162, 486**"] } },
    { ex: { q: "Find the term-to-term rule for 1000, 500, 250, …", w: ["Each term is half the one before", "**Divide by 2** (or multiply by {1/2})"] } },
    { h: "Two-step rules" },
    { ex: { q: "The rule is multiply by 2, then add 1. The sequence starts 3, 7, 15. Work out the next two terms.", w: ["15 × 2 + 1 = 31", "31 × 2 + 1 = 63", "**31, 63**"] } },
    { tip: "Check the rule works for every pair of terms, not just the first two. 2, 6, 18 is × 3, not + 4." }
  ],
  sheet: {
    title: "Term-to-term Rules",
    intro: "Find the rule, then use it.",
    toolkit: ["Arithmetic: add or subtract the same number each time", "Geometric: multiply or divide by the same number each time"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "Next term: 4, 10, 16, 22, …", a: "28" },
        { q: "Next term: 7, 16, 25, 34, …", a: "43" },
        { q: "Next two terms: 60, 53, 46, …", a: "39, 32" },
        { q: "Next two terms: 15, 11, 7, …", a: "3, −1" },
        { q: "First term: ?, 12, 17, 22", a: "7" },
        { q: "First term: ?, 40, 31, 22", a: "49" },
        { q: "Rule: 6, 14, 22, 30, …", a: "Add 8" },
        { q: "Rule: 45, 39, 33, 27, …", a: "Subtract 6" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["1st term", "Term-to-term rule", "2nd term", "3rd term", "4th term"], rows: [
        { cells: ["3", "add 5", null, null, null], ans: [null, null, "8", "13", "18"] },
        { cells: ["40", "subtract 6", null, null, null], ans: [null, null, "34", "28", "22"] },
        { cells: ["2", "multiply by 3", null, null, null], ans: [null, null, "6", "18", "54"] },
        { cells: ["1", "multiply by 2, then add 1", null, null, null], ans: [null, null, "3", "7", "15"] },
        { cells: [null, "add 4", "11", null, null], ans: ["7", null, null, "15", "19"] }
      ] } },
      { name: "Section C – Geometric and two-step rules", qs: [
        { q: "Fill in the missing terms of this arithmetic sequence.", svg: seqRow(["7", "11", "?", "19", "?"], null, "The sequence 7, 11, blank, 19, blank."), a: "15 and 23", w: ["Rule: add 4"] },
        { q: "Work out the next two terms of 3, 12, 48, …", a: "192, 768", w: ["Rule: multiply by 4"] },
        { q: "Find the rule for 800, 400, 200, … and work out the next term.", a: "Divide by 2; 100" },
        { q: "The rule is multiply by 2, then subtract 3. The sequence starts 5, 7, 11. Work out the next two terms.", a: "19, 35", w: ["11 × 2 − 3 = 19", "19 × 2 − 3 = 35"] },
        { q: "A sequence starts at 4. The rule is subtract 1, then multiply by 2. Write the first four terms.", a: "4, 6, 10, 18", w: ["(4 − 1) × 2 = 6", "(6 − 1) × 2 = 10", "(10 − 1) × 2 = 18"] }
      ] },
      { name: "Section D – Future terms and working backwards", qs: [
        { q: "A sequence starts at 50. The rule is subtract 7. Work out the sixth term.", a: "15", w: ["50, 43, 36, 29, 22, 15"] },
        { q: "A sequence starts at 4. The rule is add 9. Work out the 10th term.", a: "85", w: ["From the 1st to the 10th term is 9 steps", "4 + 9 × 9"] },
        { q: "The sequence 3, 8, 13, 18, … continues. What is the first term that is bigger than 60?", a: "63", w: ["Add 5 each time: … 53, 58, 63"] },
        { q: "In an arithmetic sequence the 3rd term is 20 and the 5th term is 32. Work out the 1st term.", a: "8", w: ["Two steps: 32 − 20 = 12, so the rule is add 6", "20 − 6 − 6"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the next term of 2, 6, 18, …", lines: ["6 − 2 = 4, so the rule is add 4", "18 + 4 = 22"], a: "54", w: ["Add 4 does not work for 6 to 18", "The rule is multiply by 3: 18 × 3"] },
        { q: "Find the next two terms of 30, 26, 22, …", lines: ["The rule is add 4", "26, 30"], a: "18, 14", w: ["The terms are going down, so the rule is subtract 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "In this sequence, each term is the sum of the two terms before it: 1, 1, 2, 3, 5, … Work out the next three terms.", a: "8, 13, 21", w: ["3 + 5 = 8, 5 + 8 = 13, 8 + 13 = 21"] },
      { q: "A sequence starts at 5. The rule is multiply by 3, then subtract 4. What is the first term bigger than 100?", a: "245", w: ["5, 11, 29, 83, 245"] },
      { q: "Sequence A is 2, 7, 12, 17, … and sequence B is 56, 52, 48, 44, … Both sequences continue. At which position do they have the same value? What is the value?", a: "7th term, 32", w: ["A: 2, 7, 12, 17, 22, 27, 32", "B: 56, 52, 48, 44, 40, 36, 32"] },
      { q: "This is a geometric sequence. Find the missing terms.", svg: seqRow(["2", "?", "?", "54"], null, "The sequence 2, blank, blank, 54."), a: "6 and 18", w: ["Three steps of × r: 2 × r × r × r = 54", "r × r × r = 27, so r = 3"] }
    ] }
  }
};

NOTES.M241 = {
  notes: [
    { h: "Sequences of patterns" },
    { p: "A sequence can be made of patterns. Look at what is **added each time**, then draw the next pattern." },
    { svg: patterns(lShape, [1, 2, 3, 4], "L-shaped patterns of 3, 5, 7 and 9 circles."), cap: "Each pattern adds 1 circle to the top and 1 to the side: 3, 5, 7, 9." },
    { ex: { q: "How many circles will Pattern 5 have?", w: ["Add 2 each time: 3, 5, 7, 9, …", "**11 circles**"] } },
    { h: "Two kinds of object" },
    { p: "Count each kind of object separately. Here, one bead and one stick are added each time." },
    { svg: patterns(beads, [2, 3, 4, 5], "Beads joined by sticks: 2 beads and 1 stick, 3 beads and 2 sticks, 4 beads and 3 sticks, then 5 beads and 4 sticks.", { names: ["Pattern 1", "Pattern 2", "Pattern 3", "Pattern 4"] }), cap: "Pattern 4 has 5 beads and 4 sticks." },
    { h: "Geometric patterns" },
    { p: "If the number of objects is **multiplied** each time, the sequence is geometric." },
    { svg: patterns(block, [1, 3, 9], "Patterns of 1, 3 and 9 circles.", { names: ["Pattern 1", "Pattern 2", "Pattern 3"] }), cap: "1, 3, 9: the number of circles is multiplied by 3 each time." },
    { ex: { q: "How many circles are in Pattern 5?", w: ["1, 3, 9, 27, 81", "**81 circles**"] } },
    { tip: "Look at the pattern, not only the numbers. Check that the same amount is added (or multiplied) every time." }
  ],
  sheet: {
    title: "Term-to-term Rules for Patterns",
    intro: "Work out what changes each time, then continue the pattern.",
    toolkit: ["Count the objects in each pattern and look at the change", "Arithmetic: the same number added   Geometric: multiplied by the same number"],
    sections: [
      { name: "Section A – Fluency", note: "Draw Pattern 4 and write how many objects it has.", qs: [
        { q: "Patterns made from tiles.", svg: patterns(k => tiles(2, k), [1, 2, 3], "Tiles in 2 rows: 2, 4, then 6 tiles."), a: "8 tiles", w: ["2 rows of 4 tiles"] },
        { q: "Patterns made from circles.", svg: patterns(tShape, [1, 2, 3], "T-shaped patterns of 4, 7 and 10 circles."), a: "13 circles", w: ["Add 3 each time: 2 on the top row, 1 underneath"] },
        { q: "Patterns made from beads and sticks.", svg: patterns(beads, [3, 5, 7], "Beads and sticks: 3 beads and 2 sticks, 5 beads and 4 sticks, 7 beads and 6 sticks.", { names: ["Pattern 1", "Pattern 2", "Pattern 3"] }), a: "9 beads and 8 sticks", w: ["Add 2 beads and 2 sticks each time"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Pattern 1", "Pattern 2", "Pattern 3", "Pattern 4", "Pattern 5", "Rule"], rows: [
        { cells: ["4", "7", "10", null, null, null], ans: [null, null, null, "13", "16", "add 3"] },
        { cells: ["5", "9", "13", null, null, null], ans: [null, null, null, "17", "21", "add 4"] },
        { cells: ["1", "2", "4", null, null, null], ans: [null, null, null, "8", "16", "× 2"] },
        { cells: ["2", "6", "18", null, null, null], ans: [null, null, null, "54", "162", "× 3"] },
        { cells: [null, "11", "16", null, null, "add 5"], ans: ["6", null, null, "21", "26", null] }
      ] } },
      { name: "Section C – Patterns in context", qs: [
        { q: "These squares are made from matchsticks. Draw Pattern 4. How many matchsticks does it use?", svg: patterns(mSquares, [1, 2, 3], "Rows of 1, 2 and 3 squares made from 4, 7 and 10 matchsticks."), a: "13 matchsticks", w: ["4, 7, 10: add 3 each time"] },
        { q: "The number of circles is multiplied by 4 each time: 1, 4, 16, … How many circles are in Pattern 5?", svg: patterns(block, [1, 4, 16], "Patterns of 1, 4 and 16 circles.", { names: ["Pattern 1", "Pattern 2", "Pattern 3"] }), a: "256", w: ["1, 4, 16, 64, 256"] },
        { q: "These patterns are made from grey and white tiles. How many of each colour are in Pattern 4?", svg: patterns(ringTiles, [1, 2, 3], "Grey tiles in a row surrounded by white tiles: 1 grey and 8 white, 2 grey and 10 white, 3 grey and 12 white."), a: "4 grey, 14 white", w: ["Grey: 1, 2, 3, 4", "White: 8, 10, 12, 14"] }
      ] },
      { name: "Section D – Thinking backwards", qs: [
        { q: "Pattern 1 has 6 tiles, and 4 tiles are added each time. Which pattern has 30 tiles?", a: "Pattern 7", w: ["6, 10, 14, 18, 22, 26, 30"] },
        { q: "A tile pattern has 4, 7, 10, … tiles. Can a pattern have exactly 50 tiles? Explain.", a: "No", w: ["4 + 3 + 3 + … : 46, 49, 52 — 50 is missed", "50 − 4 = 46 is not a multiple of 3"] },
        { q: "A geometric pattern has 3, 6, 12, … circles. Which is the first pattern with more than 100 circles?", a: "Pattern 7 (192 circles)", w: ["3, 6, 12, 24, 48, 96, 192"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Patterns have 2, 4, 8 circles. How many in Pattern 4?", lines: ["Add 2 each time", "8 + 2 = 10"], a: "16", w: ["4 to 8 is not add 2. The rule is × 2", "8 × 2"] },
        { q: "Patterns have 5, 8, 11 tiles. How many in Pattern 6?", lines: ["Pattern 6 is double Pattern 3", "2 × 11 = 22"], a: "20", w: ["Doubling does not work for an add 3 pattern", "5, 8, 11, 14, 17, 20"] }
      ] }
    ],
    ext: { qs: [
      { q: "These hexagons are made from matchsticks. How many matchsticks are in Pattern 10?", svg: patterns(mHex, [1, 2, 3], "Rows of 1, 2 and 3 hexagons made from 6, 11 and 16 matchsticks."), a: "51", w: ["6, 11, 16: add 5 each time", "Pattern 10: 6 + 9 × 5"] },
      { q: "These staircases are made from squares. Describe how the number of squares changes, then find the number in Pattern 6.", svg: patterns(stairs, [1, 2, 3, 4], "Staircases of 1, 3, 6 and 10 squares."), a: "21", w: ["1, 3, 6, 10: add 2, then 3, then 4, …", "10 + 5 = 15, 15 + 6 = 21"] },
      { q: "Look at the grey and white tile patterns in Section C. In one pattern there are 9 grey tiles. How many white tiles are there?", a: "24", w: ["White tiles: 8, 10, 12, … add 2 each time", "Pattern 9: 8 + 8 × 2"] },
      { q: "A pattern has 2 circles. Each pattern has 3 times as many circles as the one before. Which is the first pattern with more than 1000 circles?", a: "Pattern 7 (1458 circles)", w: ["2, 6, 18, 54, 162, 486, 1458"] }
    ] }
  }
};

NOTES.M166 = {
  notes: [
    { h: "Position-to-term rules" },
    { p: "A **position-to-term rule** (the **nth term**) works out any term from its position n. Substitute n = 1 for the 1st term, n = 2 for the 2nd term, and so on." },
    { svg: seqRow(["n = 1", "n = 2", "n = 3"], null, "Positions 1, 2 and 3.", { bw: 74 }) },
    { ex: { q: "The nth term is 7n. Work out the first three terms.", w: ["7 × 1 = 7, 7 × 2 = 14, 7 × 3 = 21", "**7, 14, 21**"] } },
    { ex: { q: "The nth term is 5n + 8. Work out the first three terms.", w: ["5 × 1 + 8 = 13", "5 × 2 + 8 = 18", "5 × 3 + 8 = 23", "**13, 18, 23**"] } },
    { ex: { q: "The nth term is 6n − 5. Work out the first three terms.", w: ["6 − 5 = 1, 12 − 5 = 7, 18 − 5 = 13", "**1, 7, 13**"] } },
    { ex: { q: "The nth term is 4n − 9. Work out the 7th term.", w: ["n = 7: 4 × 7 − 9", "= 28 − 9 = **19**"] } },
    { ex: { q: "The nth term is n² + 3. Work out the first three terms.", w: ["1² + 3 = 4, 2² + 3 = 7, 3² + 3 = 12", "**4, 7, 12**"] } },
    { h: "Working backwards" },
    { p: "To find the **position** of a term, make the rule equal to the term and solve." },
    { ex: { q: "The nth term is 11n + 4. A term has the value 92. What is its position?", w: ["11n + 4 = 92", "11n = 88", "n = 8: it is the **8th term**"] } },
    { tip: "3n means 3 × n. When n = 2, 3n is 6, not 32. And n² means n × n, not n × 2." }
  ],
  sheet: {
    title: "Substituting into Position-to-term Rules",
    intro: "Substitute the position n into the rule.",
    toolkit: ["1st term: n = 1   2nd term: n = 2   10th term: n = 10", "To find a position: make the rule equal to the term and solve"],
    sections: [
      { name: "Section A – Fluency", note: "Write the first three terms.", cols: true, qs: [
        { q: "9n", a: "9, 18, 27" },
        { q: "4n + 7", a: "11, 15, 19" },
        { q: "10n − 3", a: "7, 17, 27" },
        { q: "2n + 15", a: "17, 19, 21" },
        { q: "5n − 8", a: "−3, 2, 7" },
        { q: "n² + 1", a: "2, 5, 10" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["nth term", "1st term", "2nd term", "3rd term", "10th term"], rows: [
        { cells: ["3n + 2", null, null, null, null], ans: [null, "5", "8", "11", "32"] },
        { cells: ["8n − 1", null, null, null, null], ans: [null, "7", "15", "23", "79"] },
        { cells: ["20 − 2n", null, null, null, null], ans: [null, "18", "16", "14", "0"] },
        { cells: ["n² + 5", null, null, null, null], ans: [null, "6", "9", "14", "105"] },
        { cells: ["n² − 1", null, null, null, null], ans: [null, "0", "3", "8", "99"] }
      ] } },
      { name: "Section C – Applying it", qs: [
        { q: "A taxi costs £(2n + 3) for a journey of n miles. How much is an 8 mile journey?", a: "£19", w: ["2 × 8 + 3"] },
        { q: "In a theatre, row n has 4n + 10 seats. How many seats are in row 12?", a: "58", w: ["4 × 12 + 10"] },
        { q: "Work out the 100th term of the sequence with nth term 6n − 4.", a: "596", w: ["600 − 4"] },
        { q: "The nth term is 3n + 2. Is 50 a term of the sequence? Explain.", a: "Yes, the 16th term", w: ["3n + 2 = 50", "3n = 48, n = 16, a whole number"] }
      ] },
      { name: "Section D – Working backwards", note: "Find the position of each term.", cols: true, qs: [
        { q: "9n + 5 has a term 77", a: "8th", w: ["9n = 72"] },
        { q: "7n − 3 has a term 95", a: "14th", w: ["7n = 98"] },
        { q: "12n + 9 has a term 141", a: "11th", w: ["12n = 132"] },
        { q: "n² + 6 has a term 70", a: "8th", w: ["n² = 64"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "The nth term is 3n + 4. Find the 2nd term.", lines: ["3n = 32", "32 + 4 = 36"], a: "10", w: ["3n means 3 × n = 6, not 32", "6 + 4"] },
        { q: "The nth term is n² + 2. Find the 3rd term.", lines: ["3 × 2 + 2 = 8"], a: "11", w: ["n² means n × n = 9, not n × 2", "9 + 2"] }
      ] }
    ],
    ext: { qs: [
      { q: "Sequence A has nth term 5n + 2 and sequence B has nth term 3n + 20. At which position are the terms equal? What is the value?", a: "9th term, 47", w: ["5n + 2 = 3n + 20", "2n = 18, n = 9", "5 × 9 + 2 = 47"] },
      { q: "Show that 100 is not a term of the sequence with nth term 4n + 3.", a: "n = 24.25 is not a whole number", w: ["4n + 3 = 100", "4n = 97, n = 24.25"] },
      { q: "The nth term is 6n − 50. Find the first term that is positive.", a: "4 (the 9th term)", w: ["6n − 50 > 0 when 6n > 50", "n = 9: 54 − 50"] },
      { q: "Which term of the sequence n² + 10 is 410?", a: "20th", w: ["n² + 10 = 410", "n² = 400, n = 20"] }
    ] }
  }
};

NOTES.M991 = {
  notes: [
    { h: "Finding the nth term" },
    { p: "For an arithmetic sequence, the **difference** between terms tells you the number in front of n. Then compare with that times table." },
    { svg: seqRow(["9", "13", "17", "21"], ["+ 4", "+ 4", "+ 4"], "The sequence 9, 13, 17, 21, going up in 4s."), cap: "Going up in 4s, so compare with 4n: 4, 8, 12, 16. Each term is 5 more, so the nth term is 4n + 5." },
    { steps: ["Find the difference between the terms. This is the number in front of n.", "Write out that times table (n = 1, 2, 3, …).", "Work out what to add or subtract to get the sequence."] },
    { ex: { q: "Find the nth term of 7, 14, 21, 28, …", w: ["Difference 7: compare with 7n: 7, 14, 21, 28", "The same, so **7n**"] } },
    { ex: { q: "Find the nth term of 9, 13, 17, 21, …", w: ["Difference 4: 4n is 4, 8, 12, 16", "Each term is 5 more: **4n + 5**"] } },
    { ex: { q: "Find the nth term of 4, 11, 18, 25, …", w: ["Difference 7: 7n is 7, 14, 21, 28", "Each term is 3 less: **7n − 3**"] } },
    { ex: { q: "Find the nth term of −13, −6, 1, 8, …", w: ["Difference 7: 7n is 7, 14, 21, 28", "7 − 20 = −13, so each term is 20 less: **7n − 20**"] } },
    { ex: { q: "By first finding the nth term, work out the 12th term of 5, 11, 17, 23, …", w: ["Difference 6: 6n is 6, 12, 18, 24", "nth term: 6n − 1", "12th term: 6 × 12 − 1 = **71**"] } },
    { tip: "The difference goes in front of n. For 5, 8, 11, 14 the nth term is 3n + 2, not n + 3." }
  ],
  sheet: {
    title: "Finding the nth Term",
    intro: "Use the difference, then compare with the times table.",
    toolkit: ["nth term = (difference)n + or − a number", "e.g. 7, 10, 13, 16: difference 3, 3n = 3, 6, 9, 12, add 4, so 3n + 4"],
    sections: [
      { name: "Section A – Fluency", note: "Find the nth term.", cols: true, qs: [
        { q: "3, 6, 9, 12, …", a: "3n" },
        { q: "11, 22, 33, 44, …", a: "11n" },
        { q: "7, 10, 13, 16, …", a: "3n + 4" },
        { q: "12, 17, 22, 27, …", a: "5n + 7" },
        { q: "1, 5, 9, 13, …", a: "4n − 3" },
        { q: "4, 12, 20, 28, …", a: "8n − 4" },
        { q: "2, 11, 20, 29, …", a: "9n − 7" },
        { q: "−5, 1, 7, 13, …", a: "6n − 11" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Sequence", "Difference", "nth term", "20th term"], rows: [
        { cells: ["5, 9, 13, 17", null, null, null], ans: [null, "4", "4n + 1", "81"] },
        { cells: ["10, 13, 16, 19", null, null, null], ans: [null, "3", "3n + 7", "67"] },
        { cells: ["−2, 4, 10, 16", null, null, null], ans: [null, "6", "6n − 8", "112"] },
        { cells: ["30, 25, 20, 15", null, null, null], ans: [null, "−5", "35 − 5n", "−65"] },
        { cells: ["0.5, 1, 1.5, 2", null, null, null], ans: [null, "0.5", "0.5n", "10"] }
      ] } },
      { name: "Section C – Applying it", qs: [
        { q: "Ana's savings after 1, 2, 3, 4 weeks are £23, £31, £39, £47. Find the nth term, then work out her savings after 26 weeks.", a: "8n + 15; £223", w: ["Difference 8: 8n is 8, 16, 24, 32", "8 × 26 + 15"] },
        { q: "By first finding the nth term, work out the 11th term of 9, 16, 23, 30, …", a: "79", w: ["7n + 2", "77 + 2"] },
        { q: "The rows of a stadium have 18, 22, 26, 30, … seats. How many seats are in row 15?", a: "74", w: ["4n + 14", "60 + 14"] },
        { q: "Is 150 a term of 4, 11, 18, 25, …? Explain.", a: "No", w: ["nth term 7n − 3", "7n − 3 = 150 gives n = 21.86, not a whole number"] }
      ] },
      { name: "Section D – Harder problems", qs: [
        { q: "Find the nth term of −17, −9, −1, 7, …", a: "8n − 25", w: ["8n is 8, 16, 24, 32", "8 − 25 = −17"] },
        { q: "The nth term of a sequence is 5n + b. The 3rd term is 22. Find b.", a: "b = 7", w: ["15 + b = 22"] },
        { q: "In an arithmetic sequence, the 4th term is 23 and the 7th term is 41. Find the nth term.", a: "6n − 1", w: ["Three steps: 41 − 23 = 18, difference 6", "6 × 4 = 24, 24 − 1 = 23"] },
        { q: "Which term of 7, 12, 17, 22, … is 102?", a: "20th", w: ["5n + 2 = 102", "5n = 100"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the nth term of 5, 8, 11, 14, …", lines: ["Add 3 each time, so n + 3"], a: "3n + 2", w: ["The difference goes in front of n: 3n is 3, 6, 9, 12", "Each term is 2 more"] },
        { q: "Find the nth term of 9, 14, 19, 24, …", lines: ["Difference 5, first term 9", "5n + 9"], a: "5n + 4", w: ["5n + 9 gives 14 for n = 1", "Compare with 5n = 5, 10, 15: add 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "Sequence A is 3, 10, 17, 24, … and sequence B is 93, 90, 87, 84, … Show that the 10th terms are the same.", a: "Both are 66", w: ["A: 7n − 4, so 70 − 4 = 66", "B: 96 − 3n, so 96 − 30 = 66"] },
      { q: "The nth term is an + b. The 2nd term is 11 and the 5th term is 26. Find a and b.", a: "a = 5, b = 1", w: ["Three steps: 26 − 11 = 15, so a = 5", "10 + b = 11"] },
      { q: "Find the first term of 6n − 40 that is greater than 100.", a: "104", w: ["6n − 40 > 100 when 6n > 140", "n = 24: 144 − 40"] },
      { q: "These triangles are made from matchsticks. Find the nth term for the number of matchsticks, then work out how many are needed for Pattern 50.", svg: patterns(mTriangles, [1, 2, 3], "Rows of 1, 2 and 3 triangles made from 3, 5 and 7 matchsticks."), a: "2n + 1; 101", w: ["3, 5, 7: difference 2", "2 × 50 + 1"] }
    ] }
  }
};

NOTES.M866 = {
  notes: [
    { h: "Using a rule for a pattern" },
    { p: "A position-to-term rule tells you how many objects are in Pattern n. Substitute the pattern number." },
    { ex: { q: "A pattern of tiles has the rule: number of tiles = 4n + 3. How many tiles are in Pattern 9?", w: ["4 × 9 + 3 = **39 tiles**"] } },
    { h: "Finding the rule from a pattern" },
    { svg: patterns(k => tiles(3, k + 1), [1, 2, 3], "Tiles in 3 rows: 6, 9, then 12 tiles."), cap: "6, 9, 12 tiles: 3 more each time." },
    { ex: { q: "Find the rule for the number of tiles in Pattern n.", w: ["6, 9, 12: difference 3, so compare with 3n: 3, 6, 9", "Each is 3 more: **3n + 3**"] } },
    { svg: patterns(cross, [1, 2, 3], "Cross-shaped patterns of 5, 9 and 13 dots."), cap: "5, 9, 13 dots: 4 more each time, one on each arm." },
    { ex: { q: "By first finding the rule, work out how many dots are in Pattern 15.", w: ["Difference 4: 4n is 4, 8, 12, so the rule is 4n + 1", "4 × 15 + 1 = **61 dots**"] } },
    { tip: "Do not just add on to the last pattern for a far-away pattern. Find the rule, then substitute." }
  ],
  sheet: {
    title: "Position-to-term Rules for Patterns",
    intro: "Find the rule, then use it for any pattern.",
    toolkit: ["Difference between patterns = number in front of n", "Substitute the pattern number into the rule"],
    sections: [
      { name: "Section A – Fluency", note: "Use the rule to find the number of objects.", cols: true, qs: [
        { q: "Dots = 3n + 1. Pattern 10?", a: "31" },
        { q: "Tiles = 6n − 2. Pattern 8?", a: "46" },
        { q: "Sticks = 2n + 5. Pattern 20?", a: "45" },
        { q: "Beads = 5n + 3. Pattern 7?", a: "38" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Pattern 1", "Pattern 2", "Pattern 3", "Rule for Pattern n", "Pattern 10"], rows: [
        { cells: ["5", "8", "11", null, null], ans: [null, null, null, "3n + 2", "32"] },
        { cells: ["7", "11", "15", null, null], ans: [null, null, null, "4n + 3", "43"] },
        { cells: ["2", "7", "12", null, null], ans: [null, null, null, "5n − 3", "47"] },
        { cells: ["9", "15", "21", null, null], ans: [null, null, null, "6n + 3", "63"] },
        { cells: ["10", "12", "14", null, null], ans: [null, null, null, "2n + 8", "28"] }
      ] } },
      { name: "Section C – Patterns", note: "Find the rule for Pattern n, then answer the question.", qs: [
        { q: "How many circles are in Pattern 12?", svg: patterns(lShape, [1, 2, 3], "L-shaped patterns of 3, 5 and 7 circles."), a: "2n + 1; 25", w: ["2 × 12 + 1"] },
        { q: "How many matchsticks are in Pattern 20?", svg: patterns(mSquares, [1, 2, 3], "Rows of 1, 2 and 3 squares made from 4, 7 and 10 matchsticks."), a: "3n + 1; 61", w: ["3 × 20 + 1"] },
        { q: "How many circles are in Pattern 15?", svg: patterns(tShape, [1, 2, 3], "T-shaped patterns of 4, 7 and 10 circles."), a: "3n + 1; 46", w: ["3 × 15 + 1"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "A pattern has rule 4n + 1. Which pattern has 85 tiles?", a: "Pattern 21", w: ["4n + 1 = 85", "4n = 84"] },
        { q: "The matchstick squares in Section C have rule 3n + 1. Which pattern uses exactly 100 matchsticks?", a: "Pattern 33", w: ["3n + 1 = 100", "3n = 99"] },
        { q: "You have 50 matchsticks. What is the biggest pattern of matchstick squares you can make?", a: "Pattern 16 (49 matchsticks)", w: ["3 × 16 + 1 = 49", "3 × 17 + 1 = 52 is too many"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Patterns have 6, 10, 14 tiles. Find the rule.", lines: ["Add 4 each time", "Rule: n + 4"], a: "4n + 2", w: ["The difference goes in front of n: 4n is 4, 8, 12", "Each pattern has 2 more"] },
        { q: "Patterns have 3, 5, 7 circles. How many in Pattern 10?", lines: ["Pattern 1 has 3", "10 × 3 = 30"], a: "21", w: ["You cannot multiply Pattern 1 by 10", "Rule 2n + 1: 2 × 10 + 1"] }
      ] }
    ],
    ext: { qs: [
      { q: "These hexagons are made from matchsticks. Find the rule for Pattern n. Which pattern uses 201 matchsticks?", svg: patterns(mHex, [1, 2, 3], "Rows of 1, 2 and 3 hexagons made from 6, 11 and 16 matchsticks."), a: "5n + 1; Pattern 40", w: ["6, 11, 16: difference 5", "5n + 1 = 201, 5n = 200"] },
      { q: "These patterns use grey and white tiles. Find a rule for the number of white tiles. How many tiles altogether are in Pattern 25?", svg: patterns(ringTiles, [1, 2, 3], "Grey tiles in a row surrounded by white tiles: 1 grey and 8 white, 2 grey and 10 white, 3 grey and 12 white."), a: "2n + 6; 81 tiles", w: ["White: 8, 10, 12, so 2n + 6", "Pattern 25: 25 grey + 56 white"] },
      { q: "These staircases have 1, 3, 6, 10 squares. Explain why the rule is not of the form an + b.", svg: patterns(stairs, [1, 2, 3, 4], "Staircases of 1, 3, 6 and 10 squares."), a: "The difference is not the same each time", w: ["Differences: 2, 3, 4", "an + b needs the same difference every time"] },
      { q: "Pattern A has rule 3n + 4 and Pattern B has rule 5n − 6. Which pattern number has the same number of objects in A and B?", a: "Pattern 5 (19 objects)", w: ["3n + 4 = 5n − 6", "10 = 2n"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8Q = { seqRow, patterns, lShape, tShape, cross, block, dots, circ, sq };
const T3 = (a, b, c) => [["1st term", a], ["2nd term", b], ["3rd term", c]];
NOTES.M381.t = [
  ["Work out the next term of 6, 13, 20, 27, …", 34, "Find what is added each time.", ["Rule: add 7", "27 + 7 = 34"]],
  ["Work out the next two terms of 55, 47, 39, 31, …", [["Next term", 23], ["The term after", 15]], "Find what is subtracted each time.", ["Rule: subtract 8", "31 − 8 = 23, 23 − 8 = 15"]],
  ["The rule is add 9. The sequence is ?, 14, 23, 32. Work out the first term.", 5, "Go backwards: do the opposite of add 9.", ["14 − 9 = 5"]],
  ["Find the term-to-term rule for 4, 10, 16, 22, …", "add 6|+6|+ 6|plus 6", "Work out 10 − 4.", ["10 − 4 = 6", "Add 6"], { label: "Rule (for example: add 5)" }],
  ["A sequence starts at 40. The rule is subtract 6. Work out the fifth term.", 16, "Write out the terms one at a time.", ["40, 34, 28, 22, 16", "Fifth term = 16"]],
  ["Work out the next two terms of 3, 12, 48, …", [["Next term", 192], ["The term after", 768]], "What do you multiply by each time?", ["Rule: multiply by 4", "48 × 4 = 192, 192 × 4 = 768"]],
  ["Find the term-to-term rule for 729, 243, 81, …", "divide by 3|÷3|÷ 3|divide 3", "Each term is a third of the one before.", ["729 ÷ 3 = 243", "Divide by 3"], { label: "Rule (for example: multiply by 2)" }],
  ["The rule is multiply by 3, then subtract 2. The sequence starts 2, 4, 10. Work out the next two terms.", [["Next term", 28], ["The term after", 82]], "10 × 3 − 2.", ["10 × 3 − 2 = 28", "28 × 3 − 2 = 82"]]
];
NOTES.M381.g = [["If the same number is added each time, the sequence is [?arithmetic].", "If you multiply by the same number each time, the sequence is [?geometric].", "To find a term before, do the [?opposite|inverse] of the rule."], ["arithmetic", "geometric", "opposite"]];
NOTES.M241.t = [
  ["How many circles will Pattern 5 have?", 16, "How many circles are added each time?", ["4, 7, 10: add 3 each time", "10, 13, 16", "16 circles"], { svg: patterns(tShape, [1, 2, 3], "T-shaped patterns of 4, 7 and 10 circles."), u: "circles" }],
  ["The number of circles doubles each time. How many circles are in Pattern 6?", 32, "Keep multiplying by 2.", ["1, 2, 4, 8, 16, 32", "32 circles"], { svg: patterns(block, [1, 2, 4], "Patterns of 1, 2 and 4 circles.", { names: ["Pattern 1", "Pattern 2", "Pattern 3"] }), u: "circles" }]
];
NOTES.M241.g = [["Patterns of 5, 8, 11 circles go up by [?3] each time, so Pattern 4 has [?14] circles."], null, "Find the difference between the patterns."];
NOTES.M166.t = [
  ["The nth term is 9n. Work out the first three terms.", T3(9, 18, 27), "Substitute n = 1, 2 and 3.", ["9 × 1 = 9, 9 × 2 = 18, 9 × 3 = 27"]],
  ["The nth term is 4n + 7. Work out the first three terms.", T3(11, 15, 19), "Multiply n by 4, then add 7.", ["4 × 1 + 7 = 11", "4 × 2 + 7 = 15", "4 × 3 + 7 = 19"]],
  ["The nth term is 8n − 3. Work out the first three terms.", T3(5, 13, 21), "Multiply n by 8, then subtract 3.", ["8 − 3 = 5, 16 − 3 = 13, 24 − 3 = 21"]],
  ["The nth term is 6n − 11. Work out the 9th term.", 43, "Substitute n = 9.", ["6 × 9 − 11", "= 54 − 11 = 43"]],
  ["The nth term is n² − 1. Work out the first three terms.", T3(0, 3, 8), "n² means n × n.", ["1² − 1 = 0, 2² − 1 = 3, 3² − 1 = 8"]],
  ["The nth term is 7n + 5. A term has the value 82. What is its position?", 11, "Solve 7n + 5 = 82.", ["7n + 5 = 82", "7n = 77", "n = 11: the 11th term"], { pre: "n =" }]
];
NOTES.M166.g = [["4n means 4 [?×|times] n.", "When n = 3, the term 2n + 1 is [?7]."], ["×", "+", "7", "24"]];
NOTES.M991.t = [
  ["Find the nth term of 6, 12, 18, 24, …", { alg: "6n" }, "The difference is 6. Compare with 6n.", ["Difference 6: 6n is 6, 12, 18, 24", "The same, so 6n"]],
  ["Find the nth term of 8, 11, 14, 17, …", { alg: "3n + 5" }, "The difference is 3. Compare with 3n: 3, 6, 9, 12.", ["Difference 3: 3n is 3, 6, 9, 12", "Each term is 5 more: 3n + 5"]],
  ["Find the nth term of 1, 6, 11, 16, …", { alg: "5n − 4" }, "The difference is 5. Compare with 5n: 5, 10, 15, 20.", ["Difference 5: 5n is 5, 10, 15, 20", "Each term is 4 less: 5n − 4"]],
  ["Find the nth term of −7, −3, 1, 5, …", { alg: "4n − 11" }, "The difference is 4. Compare with 4n: 4, 8, 12, 16.", ["Difference 4: 4n is 4, 8, 12, 16", "4 − 11 = −7, so each term is 11 less: 4n − 11"]],
  ["By first finding the nth term, work out the 15th term of 7, 16, 25, 34, …", 133, "The difference is 9, so compare with 9n.", ["9n is 9, 18, 27, 36", "nth term: 9n − 2", "15th term: 9 × 15 − 2 = 133"]]
];
NOTES.M991.g = [["For 2, 5, 8, 11, … the difference is [?3], so compare with 3n: 3, 6, 9, 12.", "Each term is 1 less, so the nth term is [?3n − 1|3n-1]."], null, "The difference goes in front of n."];
NOTES.M866.t = [
  ["A pattern of tiles has the rule: number of tiles = 5n − 2. How many tiles are in Pattern 12?", 58, "Substitute n = 12.", ["5 × 12 − 2 = 58"], { u: "tiles" }],
  ["Find the rule for the number of tiles in Pattern n.", { alg: "2n + 2" }, "4, 6, 8: compare with 2n.", ["4, 6, 8: difference 2, so compare with 2n: 2, 4, 6", "Each is 2 more: 2n + 2"], { svg: patterns(k => tiles(2, k + 1), [1, 2, 3], "Tiles in 2 rows: 4, 6, then 8 tiles."), pre: "Tiles =" }],
  ["By first finding the rule, work out how many circles are in Pattern 20.", 41, "3, 5, 7: the difference is 2.", ["Difference 2: 2n is 2, 4, 6, so the rule is 2n + 1", "2 × 20 + 1 = 41 circles"], { svg: patterns(lShape, [1, 2, 3], "L-shaped patterns of 3, 5 and 7 circles."), u: "circles" }]
];
NOTES.M866.g = [["For a far-away pattern, find the [?rule|nth term] first, then [?substitute] the pattern number."], ["rule", "substitute", "add"]];
})();
