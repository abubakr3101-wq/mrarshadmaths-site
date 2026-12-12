// Year 7 Summer: Tables and charts. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order. All data sets are made up for practice.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln } = window.D;
const { side } = window.Y7D;
const INK = "#17223b", GRID = "#bccbea";
const FILL = ["#ffffff", "#d9dde4", "#9aa2b0", "#5c6475"];
const big = s => s.replace('class="dg"', 'class="dg big"');
const rect = (x, y, w, h, fill) => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(h, 0).toFixed(1)}" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`;
const vtext = (x, y, s) => `<text transform="translate(${x},${y.toFixed(1)}) rotate(-90)" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="middle" fill="${INK}">${s}</text>`;
const legend = (items, x, y) => items.map(([n, fl], i) => rect(x + i * 110, y - 7, 14, 14, fl) + t(x + i * 110 + 20, y, n, { size: 13, a: "start" })).join("");

// Tally marks drawn at (x, y) = left end of the middle line.
const tallyAt = (x, y, n) => { let d = ""; for (let g = 0; g < Math.floor(n / 5); g++) { for (let i = 0; i < 4; i++) d += `M${x + i * 6},${y - 8}V${y + 8}`; d += `M${x - 3},${y + 5}L${x + 21},${y - 5}`; x += 34; } for (let i = 0; i < n % 5; i++) d += `M${x + i * 6},${y - 8}V${y + 8}`; return `<path d="${d}" stroke="${INK}" stroke-width="2" stroke-linecap="round" fill="none"/>`; };

// A data table drawn as a picture. rows: array of rows; the first row is the heading row.
// A cell "T:7" is drawn as 7 tally marks. cw: one width for every column, or a list.
function tab(rows, label, cw = 90) {
  const rh = 34, cws = Array.isArray(cw) ? cw : rows[0].map((_, j) => j === 0 ? Math.max(cw, 110) : cw);
  let s = "", y = 1;
  rows.forEach((r, i) => { let x = 1; r.forEach((c, j) => {
    s += `<rect x="${x}" y="${y}" width="${cws[j]}" height="${rh}" fill="${i === 0 ? "rgba(29,78,216,0.10)" : "#fff"}" stroke="${INK}" stroke-width="1.2"/>`;
    const str = String(c);
    s += str.startsWith("T:") ? tallyAt(x + 12, y + rh / 2, +str.slice(2)) : t(x + cws[j] / 2, y + rh / 2, str, { size: 15, b: i === 0 || j === 0 });
    x += cws[j]; }); y += rh; });
  const W = cws.reduce((a, b) => a + b) + 2;
  return big(svg(W, y + 1, s, label, W));
}

// Bar chart. o = {cats, series: [[vals]], names, ymax, ystep, yt, xt, stacked, h, label}. A null value leaves that bar out.
function bars(o) {
  const ns = o.series.length, bw = o.bw || (ns > 1 && !o.stacked ? 26 : 40), gap = o.gap ?? 22, H = o.h || 200;
  const per = (o.stacked ? 1 : ns) * bw + gap, x0 = 62, top = o.names ? 34 : 14;
  const W = Math.max(x0 + o.cats.length * per + 16, o.names ? x0 + o.names.length * 110 + 10 : 0), Y = v => top + H - v / o.ymax * H;
  let s = "";
  for (let v = 0; v <= o.ymax + 1e-9; v += o.ystep) s += ln(x0, Y(v), W - 8, Y(v), { c: GRID, w: 1 }) + t(x0 - 7, Y(v), String(v), { size: 12, a: "end" });
  o.cats.forEach((c, i) => {
    const x = x0 + gap / 2 + i * per; let base = 0;
    o.series.forEach((vals, j) => {
      const v = vals[i], fl = ns > 1 ? FILL[j + 1 > 3 ? 3 : j + (o.stacked ? 0 : 1)] : FILL[1];
      if (v == null) return;
      if (o.stacked) { s += rect(x, Y(base + v), bw, Y(base) - Y(base + v), FILL[j]); base += v; }
      else s += rect(x + j * bw, Y(v), bw, Y(0) - Y(v), fl);
    });
    s += t(x + (o.stacked ? 1 : ns) * bw / 2, top + H + 15, c, { size: 12 });
  });
  s += ln(x0, top, x0, top + H, { w: 1.8 }) + ln(x0, top + H, W - 8, top + H, { w: 1.8 });
  if (o.xt) s += t((x0 + W) / 2, top + H + 36, o.xt, { size: 13, b: true });
  s += vtext(14, top + H / 2, o.yt || "Frequency");
  if (o.names) s += legend(o.names.map((n, j) => [n, o.stacked ? FILL[j] : FILL[j + 1]]), x0 + 4, 14);
  return big(svg(W, top + H + (o.xt ? 48 : 30), s, o.label || "A bar chart.", W));
}

// Back-to-back bar chart. o = {rows, L, R, names: [left, right], max, step, label}. A null value leaves that bar out.
function backBars(o) {
  const n = o.rows.length, rh = 32, sc = 140 / o.max, cx = 210, cw = 76, top = 40;
  const lx = cx - cw / 2, rx = cx + cw / 2, H = n * rh, W = 420;
  let s = t(lx - 70, 14, o.names[0], { size: 14, b: true }) + t(rx + 70, 14, o.names[1], { size: 14, b: true });
  for (let v = 0; v <= o.max + 1e-9; v += o.step) { s += ln(lx - v * sc, top, lx - v * sc, top + H, { c: GRID, w: 1 }) + ln(rx + v * sc, top, rx + v * sc, top + H, { c: GRID, w: 1 }); s += t(lx - v * sc, top + H + 14, String(v), { size: 12 }) + t(rx + v * sc, top + H + 14, String(v), { size: 12 }); }
  o.rows.forEach((r, i) => { const y = top + i * rh; if (o.L[i] != null) s += rect(lx - o.L[i] * sc, y + 5, o.L[i] * sc, rh - 10, FILL[1]); if (o.R[i] != null) s += rect(rx, y + 5, o.R[i] * sc, rh - 10, FILL[2]); s += t(cx, y + rh / 2, r, { size: 13, b: true }); });
  s += ln(lx, top, lx, top + H, { w: 1.8 }) + ln(rx, top, rx, top + H, { w: 1.8 });
  s += t(lx - 70, top + H + 34, "Frequency", { size: 12, b: true }) + t(rx + 70, top + H + 34, "Frequency", { size: 12, b: true });
  return big(svg(W, top + H + 44, s, o.label || "A back-to-back bar chart.", W));
}

// Pictogram. rows: [[label, value or null]]; key: what one circle stands for; what: e.g. "people".
function picto(rows, key, what, label, slots = 6) {
  const lw = 110, sp = 36, r = 14, rh = 40, W = lw + slots * sp + 16, H = rows.length * rh;
  const part = (cx, cy, f) => { if (f >= 0.999) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${FILL[2]}" stroke="${INK}" stroke-width="1.5"/>`; const a = 2 * Math.PI * f, ex = cx + r * Math.sin(a), ey = cy - r * Math.cos(a); return `<path d="M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 ${f > 0.5 ? 1 : 0} 1 ${ex.toFixed(1)},${ey.toFixed(1)} Z" fill="${FILL[2]}" stroke="${INK}" stroke-width="1.5"/>`; };
  let s = "";
  rows.forEach(([lab, v], i) => {
    const y = i * rh; s += `<rect x="1" y="${y + 1}" width="${W - 2}" height="${rh}" fill="#fff" stroke="${INK}" stroke-width="1.2"/>` + ln(lw, y + 1, lw, y + rh + 1, { w: 1.2 }) + t(lw / 2, y + rh / 2 + 1, lab, { size: 14, b: true });
    if (v == null) return; let k = v / key, j = 0;
    while (k > 1e-9) { s += part(lw + 20 + j * sp, y + rh / 2 + 1, Math.min(k, 1)); k -= 1; j++; }
  });
  s += part(24, H + 30, 1) + t(42, H + 30, `stands for ${key} ${what}`, { size: 14, a: "start" });
  return big(svg(W, H + 48, s, label || `A pictogram. Each circle stands for ${key} ${what}.`, W));
}

// ---------- M899 Frequency tables and two-way tables ----------
const PETS = tab([["Pet", "Frequency"], ["Dog", "12"], ["Cat", "9"], ["Rabbit", "4"], ["Fish", "7"], ["Hamster", "3"]], "Frequency table of favourite pets: dog 12, cat 9, rabbit 4, fish 7, hamster 3.");
NOTES.M899 = {
  notes: [
    { h: "Frequency tables" },
    { p: "**Frequency** means how many times something happens. A frequency table shows how many there are of each thing." },
    { ex: { q: "The table shows the number of hats a shop sold each day. a) How many hats were sold on Thursday? b) On which day were 9 hats sold?", table: { head: ["Day", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], rows: [["Hats", "6", "8", "5", "11", "7", "12", "9"]] }, w: ["a) **11**", "b) **Sunday**"] } },
    { ex: { q: "The table shows the scores of some children in a game. a) How many children scored 5? b) Which score did only 1 child get? c) How many children played?", table: { head: ["Score", "1", "2", "3", "4", "5", "6"], rows: [["Frequency", "4", "6", "1", "3", "8", "2"]] }, w: ["a) **8**", "b) **3**", "c) Add the frequencies: 4 + 6 + 1 + 3 + 8 + 2 = **24**"] } },
    { h: "Two-way tables" },
    { p: "A two-way table splits the data two ways at once. The **Total** row and column add up each row and column." },
    { ex: { q: "The table shows medals won by two countries. a) How many gold medals did Spain win? b) How many silver medals were won altogether? c) How many medals did Kenya win?", table: { head: ["", "Gold", "Silver", "Bronze", "Total"], rows: [["Spain", "8", "12", "15", "35"], ["Kenya", "11", "9", "6", "26"], ["Total", "19", "21", "21", "61"]] }, w: ["a) **8**", "b) **21**", "c) **26**"] } },
    { ex: { q: "Find the missing values.", table: { head: ["", "Won", "Lost", "Total"], rows: [["Lions", "9", "□", "14"], ["Tigers", "□", "6", "□"], ["Total", "16", "□", "□"]] }, w: ["Lions lost: 14 − 9 = **5**", "Tigers won: 16 − 9 = **7**", "Tigers total: 7 + 6 = **13**", "Lost total: 5 + 6 = **11**", "Grand total: 14 + 13 = **27**"] } },
    { tip: "Check a two-way table: the totals across and the totals down must both reach the same grand total." }
  ],
  sheet: {
    title: "Frequency Tables and Two-Way Tables",
    toolkit: ["Frequency = how many", "Total = add up the frequencies", "In a two-way table, each row and column adds up to its total"],
    sections: [
      { name: "Section A – Fluency", note: "The table shows the favourite pets of a class.", svg: PETS, cols: 2, qs: [
        { q: "How many chose cat?", a: "9" },
        { q: "Which pet did 4 people choose?", a: "Rabbit" },
        { q: "Which pet was the most popular?", a: "Dog" },
        { q: "Which pet was the least popular?", a: "Hamster" },
        { q: "How many people were asked?", a: "35", w: ["12 + 9 + 4 + 7 + 3"] },
        { q: "How many more chose dog than cat?", a: "3", w: ["12 − 9"] }
      ] },
      { name: "Section B – Complete the two-way table", note: "Games won and lost by two teams.", table: { head: ["Team", "Won", "Lost", "Total"], rows: [
        { cells: ["Team A", "8", null, "15"], ans: [null, null, "7", null] },
        { cells: ["Team B", null, "4", "13"], ans: [null, "9", null, null] },
        { cells: ["Total", null, null, null], ans: [null, "17", "11", "28"] }
      ] } },
      { name: "Section C – Applied", note: "The table shows how many goals a team scored in each match.", svg: tab([["Goals", "0", "1", "2", "3", "4"], ["Matches", "3", "7", "5", "2", "1"]], "Frequency table: 0 goals in 3 matches, 1 goal in 7, 2 goals in 5, 3 goals in 2, 4 goals in 1.", 60), qs: [
        { q: "In how many matches did the team score 2 goals?", a: "5" },
        { q: "How many matches did the team play?", a: "18", w: ["3 + 7 + 5 + 2 + 1"] },
        { q: "In how many matches did the team score more than 2 goals?", a: "3", w: ["2 + 1"] },
        { q: "How many goals did the team score altogether?", a: "27", w: ["0 × 3 + 1 × 7 + 2 × 5 + 3 × 2 + 4 × 1", "0 + 7 + 10 + 6 + 4"] }
      ] },
      { name: "Section D – Harder", svg: tab([["", "Walk", "Bus", "Car", "Total"], ["Boys", "14", "9", "7", "30"], ["Girls", "11", "12", "5", "28"], ["Total", "25", "21", "12", "58"]], "Two-way table of how Year 7 pupils travel to school.", 70), note: "The two-way table shows how some Year 7 pupils travel to school.", qs: [
        { q: "How many girls get the bus?", a: "12" },
        { q: "How many pupils walk?", a: "25" },
        { q: "What fraction of the boys travel by car?", a: "{7/30}" },
        { q: "There are 60 pupils in a club. 32 are girls. 18 of the boys have a pet. 15 of the girls do not have a pet. Draw a two-way table and find how many pupils have a pet.", a: "35", w: ["Boys: 60 − 32 = 28", "Girls with a pet: 32 − 15 = 17", "18 + 17"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "The frequency table shows the scores of some children. How many children are there?", svg: tab([["Score", "1", "2", "3", "4"], ["Frequency", "5", "8", "6", "3"]], "Scores 1 to 4 with frequencies 5, 8, 6 and 3.", 60), lines: ["1 + 2 + 3 + 4 = 10 children"], a: "22", w: ["Add the frequencies, not the scores", "5 + 8 + 6 + 3"] },
        { q: "Use the pets table in Section A. Which pet was the most popular?", lines: ["12"], a: "Dog", w: ["12 is the frequency. The question asks for the pet"] }
      ] }
    ],
    ext: { qs: [
      { q: "25 people were asked their shoe size. Find the missing frequency.", svg: tab([["Shoe size", "3", "4", "5", "6", "7"], ["Frequency", "2", "5", "?", "6", "3"]], "Shoe sizes 3 to 7 with frequencies 2, 5, missing, 6 and 3.", 56), a: "9", w: ["25 − (2 + 5 + 6 + 3) = 25 − 16"] },
      { q: "In a class of 30, 18 are girls. 7 boys wear glasses. 20 pupils do not wear glasses. How many girls wear glasses?", a: "3", w: ["Boys: 12, so 5 boys have no glasses", "Glasses total: 30 − 20 = 10", "Girls with glasses: 10 − 7"] },
      { q: "Use the medals table from the notes. What fraction of Spain's medals were gold?", a: "{8/35}" },
      { q: "Make up your own two-way table with a grand total of 40. Swap with a partner and ask them two questions.", a: "Answers will vary" }
    ] }
  }
};

// ---------- M597 Tally charts ----------
const CARS = "Red, Blue, Silver, Red, Black, Silver, Silver, Red, Blue, Silver, White, Silver, Red, Black, Silver";
const LUNCH = tab([["Lunch", "Tally"], ["Pizza", "T:9"], ["Pasta", "T:6"], ["Salad", "T:4"], ["Curry", "T:11"]], "Tally chart of lunch choices: pizza 9, pasta 6, salad 4, curry 11.", [110, 130]);
NOTES.M597 = {
  notes: [
    { h: "Tally marks" },
    { key: ["Each line stands for 1", "The 5th line goes across the other four: [tally:5]", "Count the gates in fives, then add the single lines"] },
    { ex: { q: "What number does [tally:13] show?", w: ["Two gates: 5 + 5 = 10", "Three single lines: 10 + 3 = **13**"] } },
    { h: "Making a tally chart" },
    { ex: { q: "Here are the fruits in a bowl: Apple, Banana, Apple, Pear, Apple, Banana, Apple, Orange, Apple, Banana, Pear, Apple. Make a tally chart.", table: { head: ["Fruit", "Tally", "Frequency"], rows: [["Apple", "[tally:6]", "6"], ["Banana", "[tally:3]", "3"], ["Pear", "[tally:2]", "2"], ["Orange", "[tally:1]", "1"]] }, w: ["Go through the list once, making one mark for each fruit", "Cross off each fruit as you tally it", "Check: 6 + 3 + 2 + 1 = 12 fruits"] } },
    { h: "Reading a tally chart" },
    { ex: { q: "The tally chart shows the number of houses on three streets. a) How many houses are on Roman Street? b) How many houses are there altogether?", table: { head: ["Street", "Tally"], rows: [["Roman Street", "[tally:7]"], ["Mill Lane", "[tally:11]"], ["Park Road", "[tally:7]"]] }, w: ["a) **7**", "b) 7 + 11 + 7 = **25**"] } },
    { ex: { q: "Complete the table.", table: { head: ["Colour", "Tally", "Frequency"], rows: [["Red", "[tally:9]", "□"], ["Blue", "□", "6"]] }, w: ["Red: **9**", "Blue: **[tally:6]**"] } },
    { tip: "Always cross through the fifth line. It makes counting much quicker." }
  ],
  sheet: {
    title: "Tally Charts",
    toolkit: ["One line = 1, a gate [tally:5] = 5", "Count gates in fives, then add single lines", "Frequency = the number the tally shows"],
    sections: [
      { name: "Section A – Fluency", note: "Write the number each tally shows.", cols: true, qs: [
        { q: "[tally:3]", a: "3" },
        { q: "[tally:5]", a: "5" },
        { q: "[tally:8]", a: "8" },
        { q: "[tally:12]", a: "12" },
        { q: "[tally:15]", a: "15" },
        { q: "[tally:19]", a: "19" }
      ] },
      { name: "Section B – Complete the tally chart", note: "The colours of 15 cars: " + CARS + ".", table: { head: ["Colour", "Tally", "Frequency"], rows: [
        { cells: ["Red", null, null], ans: [null, "[tally:4]", "4"] },
        { cells: ["Blue", null, null], ans: [null, "[tally:2]", "2"] },
        { cells: ["Silver", null, null], ans: [null, "[tally:6]", "6"] },
        { cells: ["Black", null, null], ans: [null, "[tally:2]", "2"] },
        { cells: ["White", null, null], ans: [null, "[tally:1]", "1"] }
      ] } },
      { name: "Section C – Applied", note: "The tally chart shows what some pupils chose for lunch.", svg: LUNCH, cols: 2, qs: [
        { q: "How many chose pasta?", a: "6" },
        { q: "Which lunch was the most popular?", a: "Curry" },
        { q: "How many pupils chose lunch altogether?", a: "30", w: ["9 + 6 + 4 + 11"] },
        { q: "How many more chose curry than salad?", a: "7", w: ["11 − 4"] }
      ] },
      { name: "Section D – Missing values", note: "25 people chose their favourite sport.", table: { head: ["Sport", "Tally", "Frequency"], rows: [
        { cells: ["Football", "[tally:8]", null], ans: [null, null, "8"] },
        { cells: ["Tennis", null, "5"], ans: [null, "[tally:5]", null] },
        { cells: ["Swimming", "[tally:6]", null], ans: [null, null, "6"] },
        { cells: ["Netball", null, null], ans: [null, "[tally:6]", "6"] }
      ] } },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Show the number 6 using tally marks.", lines: ["[tally:6!]"], a: "[tally:6]", w: ["The fifth line should go across the first four to make a gate"] },
        { q: "What number does [tally:12] show?", lines: ["4 + 4 + 2 = 10"], a: "12", w: ["Each gate is 5, not 4", "5 + 5 + 2"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write 23 in tally marks. How many gates do you need?", a: "[tally:23], 4 gates" },
      { q: "Why do we group tally marks in fives?", a: "So we can count them quickly in fives" },
      { q: "A tally has 3 gates and some single lines. The total is between 15 and 20. What could it be?", a: "16, 17, 18 or 19", w: ["3 gates = 15", "Up to 4 single lines can be added"] },
      { q: "Red has [tally:14]. Blue has twice as many. Draw Blue's tally.", a: "[tally:28]", w: ["14 × 2 = 28"] }
    ] }
  }
};

// ---------- M644 Pictograms ----------
const TRAVEL = picto([["Walk", 14], ["Bus", 9], ["Car", 6], ["Cycle", 3]], 4, "people", "Pictogram of how people travel to school. Walk 3 and a half circles, bus 2 and a quarter, car 1 and a half, cycle three quarters. Each circle stands for 4 people.");
const FRUIT = picto([["Apple", 12], ["Banana", 10], ["Orange", 5], ["Grapes", 19], ["Pear", 3]], 4, "people", "Pictogram of favourite fruit. Apple 3 circles, banana 2 and a half, orange 1 and a quarter, grapes 4 and three quarters, pear three quarters. Each circle stands for 4 people.");
const PETP = v => picto([["Dog", 8], ["Cat", 6], ["Goldfish", v ? 10 : null], ["Rabbit", v ? 5 : null], ["Hamster", v ? 7 : null]], 2, "pets", v ? "Completed pictogram of pets." : "Pictogram of pets with the goldfish, rabbit and hamster rows empty. Each circle stands for 2 pets.");
NOTES.M644 = {
  notes: [
    { h: "Reading a pictogram" },
    { p: "A pictogram uses symbols to show data. The **key** tells you what one symbol stands for. Parts of a symbol stand for parts of that number." },
    { ex: { q: "The pictogram shows how people travel to school. a) How many people walk? b) How many people get the bus?", svg: TRAVEL, w: ["One circle = 4 people, so half a circle = 2 and a quarter circle = 1", "a) 3 circles and a half: 12 + 2 = **14**", "b) 2 circles and a quarter: 8 + 1 = **9**"] } },
    { h: "Drawing a pictogram" },
    { ex: { q: "One circle stands for 2 pets. 10 people have a goldfish and 5 have a rabbit. Show this on the pictogram.", svg: picto([["Goldfish", 10], ["Rabbit", 5]], 2, "pets"), w: ["Goldfish: 10 ÷ 2 = 5 circles", "Rabbit: 5 ÷ 2 = 2{1/2} circles"] } },
    { tip: "Always read the key first. One symbol is rarely just 1." }
  ],
  sheet: {
    title: "Pictograms",
    toolkit: ["Read the key: what one symbol stands for", "Half a symbol = half the key", "Number of symbols = number ÷ key"],
    sections: [
      { name: "Section A – Fluency", note: "The pictogram shows the favourite fruit of some pupils.", svg: FRUIT, cols: 2, qs: [
        { q: "How many chose apple?", a: "12" },
        { q: "How many chose banana?", a: "10", w: ["2 × 4 + 2"] },
        { q: "How many chose orange?", a: "5", w: ["4 + 1"] },
        { q: "How many chose grapes?", a: "19", w: ["4 × 4 + 3"] },
        { q: "How many chose pear?", a: "3" },
        { q: "How many pupils were asked?", a: "49", w: ["12 + 10 + 5 + 19 + 3"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["One symbol stands for", "Number of symbols", "Number shown"], rows: [
        { cells: ["4", "3", null], ans: [null, null, "12"] },
        { cells: ["4", "2{1/2}", null], ans: [null, null, "10"] },
        { cells: ["6", null, "18"], ans: [null, "3", null] },
        { cells: ["10", "{1/2}", null], ans: [null, null, "5"] },
        { cells: ["8", "3{3/4}", null], ans: [null, null, "30"] }
      ] } },
      { name: "Section C – Draw a pictogram", qs: [
        { q: "10 people have a goldfish, 5 have a rabbit and 7 have a hamster. Complete the pictogram.", svg: PETP(false), a: "Goldfish 5 circles, rabbit 2{1/2} circles, hamster 3{1/2} circles", asvg: PETP(true) },
        { q: "How many more people have a dog than a rabbit?", a: "3", w: ["8 − 5"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "In a pictogram, 4 symbols stand for 24 books. What does one symbol stand for?", a: "6 books", w: ["24 ÷ 4"] },
        { q: "With the same key, how many symbols show 15 books?", a: "2{1/2} symbols", w: ["15 ÷ 6 = 2{1/2}"] },
        { q: "In a pictogram, one circle stands for 8 cars. How would you show 6 cars?", a: "{3/4} of a circle", w: ["6 is {3/4} of 8"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Use the travel pictogram: one circle stands for 4 people. How many people travel by car?", svg: TRAVEL, lines: ["There are 1{1/2} circles, so 1{1/2} people travel by car"], a: "6", w: ["Use the key: each circle is 4 people", "4 + 2"] },
        { q: "One circle stands for 6 people. Show 9 people.", lines: ["I drew 1 circle and a quarter of a circle"], a: "1{1/2} circles", w: ["A quarter of 6 is 1.5, not 3", "9 = 6 + 3, and 3 is half of 6"] }
      ] }
    ],
    ext: { qs: [
      { q: "In a pictogram, one circle stands for 12 people. What does a quarter of a circle stand for?", a: "3 people" },
      { q: "Choose a key so that 15, 25 and 35 can all be shown with whole symbols only.", a: "One symbol = 5", w: ["15, 25 and 35 are all multiples of 5"] },
      { q: "Row A has 2{1/2} symbols. Row B has 4 symbols. Row B shows 12 more than row A. What does one symbol stand for?", a: "8", w: ["B has 1{1/2} more symbols than A", "1{1/2} symbols = 12, so 1 symbol = 8"] },
      { q: "Explain why a pictogram with one symbol = 10 is hard to use for the numbers 7, 13 and 21.", a: "None of them are multiples of 10 or easy parts of 10, so you would need awkward parts of a symbol" }
    ] }
  }
};

// ---------- M460 Drawing bar charts ----------
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const shop = (vals, lab) => bars({ cats: DAYS, series: [vals], ymax: 12, ystep: 2, yt: "Number sold", xt: "Day", label: lab });
const fruit2 = v => bars({ cats: ["Apple", "Banana", "Orange", "Grapes"], series: [[6, 8, v ? 3 : null, v ? 7 : null], [4, 9, v ? 5 : null, v ? 6 : null]], names: ["Year 7", "Year 8"], ymax: 10, ystep: 2, xt: "Fruit", label: v ? "Completed dual bar chart of favourite fruit." : "Dual bar chart of favourite fruit with orange and grapes missing." });
const sport2 = v => backBars({ rows: ["Football", "Netball", "Tennis", "Swimming"], L: [9, 2, v ? 4 : null, v ? 6 : null], R: [5, 8, v ? 6 : null, v ? 7 : null], names: ["Boys", "Girls"], max: 10, step: 2, label: v ? "Completed back-to-back bar chart of favourite sports." : "Back-to-back bar chart of favourite sports with tennis and swimming missing." });
const travel3 = v => bars({ cats: ["7A", "7B", "7C"], series: [[10, 8, v ? 12 : null], [12, 14, v ? 9 : null], [6, 7, v ? 8 : null]], names: ["Walk", "Bus", "Car"], stacked: true, ymax: 30, ystep: 5, xt: "Class", label: v ? "Completed stacked bar chart of how pupils travel." : "Stacked bar chart of how pupils travel with class 7C missing." });
NOTES.M460 = {
  notes: [
    { h: "Drawing a bar chart" },
    { key: ["Label both axes", "Use an even scale on the frequency axis", "Make every bar the same width with equal gaps", "Use a ruler"] },
    { ex: { q: "A garage sold 5, 8, 3, 6 and 9 cars from Monday to Friday. Draw a bar chart.", svg: bars({ cats: DAYS, series: [[5, 8, 3, 6, 9]], ymax: 10, ystep: 1, yt: "Cars sold", xt: "Day" }), w: ["Each bar goes up to the number sold", "Odd numbers sit on a line here, because the scale goes up in 1s"] } },
    { h: "Dual bar charts" },
    { p: "A **dual bar chart** puts two bars side by side for each category, with a key to show which is which." },
    { ex: { q: "Draw a dual bar chart: Year 7 chose apple 6, banana 8, orange 3, grapes 7. Year 8 chose 4, 9, 5, 6.", svg: fruit2(true), w: ["Draw each pair of bars touching, with a gap between pairs", "Shade using the key"] } },
    { h: "Back-to-back bar charts" },
    { ex: { q: "Boys and girls chose their favourite sport. Show this on a back-to-back bar chart.", table: { head: ["", "Football", "Netball", "Tennis", "Swimming"], rows: [["Boys", "9", "2", "4", "6"], ["Girls", "5", "8", "6", "7"]] }, svg: sport2(true), w: ["Boys' bars go to the left, girls' bars go to the right", "Both sides use the same scale"] } },
    { h: "Stacked bar charts" },
    { ex: { q: "Show how pupils in three classes travel to school on a stacked bar chart.", table: { head: ["", "7A", "7B", "7C"], rows: [["Walk", "10", "8", "12"], ["Bus", "12", "14", "9"], ["Car", "6", "7", "8"]] }, svg: travel3(true), w: ["Each part sits on top of the part below", "7A: walk 0 to 10, bus 10 to 22, car 22 to 28", "The top of each bar is the class total"] } },
    { tip: "On a stacked bar, each section starts where the one below it ends." }
  ],
  sheet: {
    title: "Drawing Bar Charts",
    intro: "Use a ruler and a pencil.",
    toolkit: ["Same width bars, equal gaps", "Dual: bars side by side with a key", "Back-to-back: one group each side", "Stacked: each part sits on top of the last"],
    sections: [
      { name: "Section A – Bar charts", qs: [
        { q: "A shop sold 6, 9, 4, 11 and 7 hats from Monday to Friday. Complete the bar chart.", svg: shop([6, 9, null, null, null], "Bar chart of hats sold with Monday and Tuesday drawn."), a: "Bars: Wed 4, Thu 11, Fri 7", asvg: shop([6, 9, 4, 11, 7], "Completed bar chart of hats sold.") },
        { q: "Pupils chose their favourite pet: dog 7, cat 5, fish 3, rabbit 4. Complete the bar chart.", svg: bars({ cats: ["Dog", "Cat", "Fish", "Rabbit"], series: [[7, null, null, null]], ymax: 8, ystep: 1, xt: "Pet", label: "Bar chart of pets with only dog drawn." }), a: "Bars: cat 5, fish 3, rabbit 4", asvg: bars({ cats: ["Dog", "Cat", "Fish", "Rabbit"], series: [[7, 5, 3, 4]], ymax: 8, ystep: 1, xt: "Pet", label: "Completed bar chart of pets." }) }
      ] },
      { name: "Section B – Read the bar chart", note: "Use the bar chart to complete the table.", svg: bars({ cats: ["Football", "Tennis", "Swimming", "Netball", "Rugby"], series: [[12, 5, 8, 9, 3]], ymax: 14, ystep: 2, xt: "Sport", label: "Bar chart of favourite sports." }), table: { head: ["Sport", "Frequency"], rows: [
        { cells: ["Football", null], ans: [null, "12"] },
        { cells: ["Tennis", null], ans: [null, "5"] },
        { cells: ["Swimming", null], ans: [null, "8"] },
        { cells: ["Netball", null], ans: [null, "9"] },
        { cells: ["Rugby", null], ans: [null, "3"] }
      ] } },
      { name: "Section C – Dual bar charts", qs: [
        { q: "Year 7 chose orange 3 and grapes 7. Year 8 chose orange 5 and grapes 6. Complete the dual bar chart.", svg: fruit2(false), a: "Orange: 3 and 5. Grapes: 7 and 6", asvg: fruit2(true) }
      ] },
      { name: "Section D – Back-to-back and stacked", qs: [
        { q: "Tennis: boys 4, girls 6. Swimming: boys 6, girls 7. Complete the back-to-back bar chart.", svg: sport2(false), a: "Tennis 4 and 6, swimming 6 and 7", asvg: sport2(true) },
        { q: "In class 7C, 12 pupils walk, 9 get the bus and 8 come by car. Complete the stacked bar chart.", svg: travel3(false), a: "Walk 0 to 12, bus 12 to 21, car 21 to 29", asvg: travel3(true) }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake.", qs: [
        { q: "The table says 11 hats were sold on Thursday. Sam drew this bar chart.", svg: shop([6, 9, 4, 10, 7], "Sam's bar chart. The Thursday bar reaches 10."), lines: ["The lines go up in 2s, so I drew Thursday up to 10"], a: "The Thursday bar should reach 11, halfway between 10 and 12" },
        { q: "Ali drew a dual bar chart for Year 7 and Year 8 with no key.", lines: ["I don't need a key, the bars are different shades"], a: "Without a key nobody can tell which shade is Year 7 and which is Year 8" }
      ] }
    ],
    ext: { qs: [
      { q: "You want to draw a bar chart for the numbers 35, 50, 20 and 45. What would be a good scale for the frequency axis?", a: "Go up in 5s (or 10s) from 0 to 50" },
      { q: "Use the stacked bar chart. Which class has the fewest pupils? How many?", svg: travel3(true), a: "7A, 28 pupils", w: ["7A: 28, 7B: 29, 7C: 29"] },
      { q: "Why must the frequency axis start at 0?", a: "If it does not, the bars' heights do not compare fairly" },
      { q: "Collect some data from your class (for example, months of birthdays). Draw a bar chart of it.", a: "Answers will vary" }
    ] }
  }
};

// ---------- M738 Interpreting bar charts ----------
const SUBJ = bars({ cats: ["Maths", "English", "Science", "Art", "PE"], series: [[9, 6, 7, 4, 10]], ymax: 10, ystep: 2, xt: "Subject", label: "Bar chart of favourite subjects." });
const SALES = bars({ cats: ["Mon", "Tue", "Wed", "Thu"], series: [[8, 12, 6, 10], [10, 7, 9, 14]], names: ["Ice creams", "Drinks"], ymax: 14, ystep: 2, xt: "Day", label: "Dual bar chart of ice creams and drinks sold." });
const CLUBS = backBars({ rows: ["Chess", "Drama", "Football", "Choir"], L: [6, 4, 12, 3], R: [5, 9, 7, 10], names: ["Boys", "Girls"], max: 12, step: 2, label: "Back-to-back bar chart of pupils in clubs." });
const FRUITS = bars({ cats: ["Sat", "Sun", "Mon"], series: [[15, 8, 12], [10, 12, 6]], names: ["Apples", "Pears"], stacked: true, ymax: 30, ystep: 5, xt: "Day", yt: "Number sold", label: "Stacked bar chart of apples and pears sold." });
NOTES.M738 = {
  notes: [
    { h: "Reading a bar chart" },
    { p: "Read across from the top of the bar to the frequency axis. Check what each line on the scale is worth." },
    { ex: { q: "How many pupils chose maths? Which subject was the most popular?", svg: SUBJ, w: ["The scale goes up in 2s. The maths bar is halfway between 8 and 10: **9**", "The tallest bar is **PE**"] } },
    { h: "Dual bar charts" },
    { ex: { q: "How many drinks were sold on Thursday? On which day were more ice creams sold than drinks?", svg: SALES, w: ["Use the key: drinks are the darker bars", "Thursday drinks: **14**", "Tuesday: 12 ice creams, 7 drinks. **Tuesday**"] } },
    { h: "Back-to-back bar charts" },
    { ex: { q: "How many girls are in the drama club? How many pupils are in the chess club?", svg: CLUBS, w: ["Girls are on the right: drama **9**", "Chess: 6 boys + 5 girls = **11**"] } },
    { h: "Stacked bar charts" },
    { ex: { q: "How many pears were sold on Sunday?", svg: FRUITS, w: ["Pears go from 8 to 20", "20 − 8 = **12**"] } },
    { tip: "For a stacked bar, the size of a section is top − bottom, not the number at the top." }
  ],
  sheet: {
    title: "Interpreting Bar Charts",
    toolkit: ["Check the scale: what is each line worth?", "Dual and stacked charts: use the key", "Stacked section = top − bottom"],
    sections: [
      { name: "Section A – Bar charts", note: "The bar chart shows the favourite subjects of some pupils.", svg: SUBJ, cols: 2, qs: [
        { q: "How many chose science?", a: "7" },
        { q: "Which subject was the least popular?", a: "Art" },
        { q: "How many more chose PE than English?", a: "4", w: ["10 − 6"] },
        { q: "How many pupils were asked?", a: "36", w: ["9 + 6 + 7 + 4 + 10"] }
      ] },
      { name: "Section B – Dual bar chart", note: "Use the dual bar chart of a café's sales to complete the table.", svg: SALES, table: { head: ["Day", "Ice creams", "Drinks"], rows: [
        { cells: ["Monday", null, null], ans: [null, "8", "10"] },
        { cells: ["Tuesday", null, null], ans: [null, "12", "7"] },
        { cells: ["Wednesday", null, null], ans: [null, "6", "9"] },
        { cells: ["Thursday", null, null], ans: [null, "10", "14"] }
      ] } },
      { name: "Section C – Back-to-back bar chart", note: "The chart shows the number of boys and girls in some clubs.", svg: CLUBS, cols: 2, qs: [
        { q: "How many boys are in the football club?", a: "12" },
        { q: "How many girls are in the choir?", a: "10" },
        { q: "Which club has the most pupils altogether?", a: "Football (19)", w: ["Chess 11, drama 13, football 19, choir 13"] },
        { q: "How many more girls than boys are in the choir?", a: "7", w: ["10 − 3"] }
      ] },
      { name: "Section D – Stacked bar chart", note: "The chart shows apples and pears sold by a shop.", svg: FRUITS, cols: 2, qs: [
        { q: "How many apples were sold on Saturday?", a: "15" },
        { q: "How many pears were sold on Saturday?", a: "10", w: ["25 − 15"] },
        { q: "How many pieces of fruit were sold on Sunday?", a: "20" },
        { q: "How many pears were sold over the three days?", a: "28", w: ["10 + 12 + 6"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Use the stacked bar chart. How many pears were sold on Monday?", lines: ["The top of the bar is at 18, so 18 pears"], a: "6", w: ["The pears section starts at 12", "18 − 12"] },
        { q: "Use the back-to-back bar chart. How many pupils are in the chess club?", lines: ["The longest chess bar is 6, so 6 pupils"], a: "11", w: ["Add both sides", "6 + 5"] }
      ] }
    ],
    ext: { qs: [
      { q: "What fraction of the fruit sold on Saturday was apples? Simplify your answer.", a: "{3/5}", w: ["{15/25} = {3/5}"] },
      { q: "On which day did the café sell the most drinks compared with ice creams? By how many?", a: "Thursday, by 4", w: ["Mon 2, Wed 3, Thu 4 more drinks"] },
      { q: "What fraction of the drama club are girls?", a: "{9/13}" },
      { q: "Why might a stacked bar chart be better than a dual bar chart for comparing totals?", a: "The top of each stacked bar shows the total straight away" }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y7C = { tab, bars, backBars, picto };

// ---------- Your turn and Fill in the gaps ----------
const TB = window.D.tbl;
NOTES.M899.t = [
  ["Use the hats table above. a) How many hats were sold on Saturday? b) On which day were 5 hats sold?", [["a)", 12], ["b)", { pick: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], i: 2 }]], "Find the day, then read across to its number.", ["a) **12**", "b) **Wednesday**"]],
  ["Use the game scores table above. a) How many children scored 2? b) Which score did 2 children get? c) How many children scored 4 or more?", [["a)", 6], ["b)", 6], ["c)", 13]], "For c), add the frequencies for 4, 5 and 6.", ["a) **6**", "b) **6**", "c) 3 + 8 + 2 = **13**"]],
  ["Use the medals table above. a) How many bronze medals did Kenya win? b) How many gold medals were won altogether? c) How many medals were won altogether?", [["a)", 6], ["b)", 19], ["c)", 61]], "Read across the row and down the column.", ["a) **6**", "b) **19**", "c) **61**"]],
  ["Find the missing values in this two-way table.", [["Cats who are female", 8], ["Total dogs", 15], ["Total female", 14], ["Grand total", 27]], "Each row and each column must add up to its total.", ["Cats female: 12 − 4 = **8**", "Dogs total: 9 + 6 = **15**", "Female total: 8 + 6 = **14**", "Grand total: 12 + 15 = **27**"], { svg: TB([["", "Male", "Female", "Total"], ["Cats", "4", "□", "12"], ["Dogs", "9", "6", "□"], ["Total", "13", "□", "□"]], "Two-way table of cats and dogs. Cats: male 4, female missing, total 12. Dogs: male 9, female 6, total missing. Totals: male 13, female missing, grand total missing.", 84) }]
];
NOTES.M899.g = [["In a two-way table, the totals across and down must reach the same [?grand total|total].", "A frequency tells you how [?many] times something happens."], ["grand total", "many"]];
NOTES.M597.t = [
  ["What number does [tally:17] show?", 17, "Count the gates in fives, then add the single lines.", ["Three gates: 15", "Two single lines: 15 + 2 = 17"]],
  ["Here are some colours: Red, Blue, Red, Green, Red, Blue, Red, Red, Green, Blue. How many tally marks go next to each colour?", [["Red", 5], ["Blue", 3], ["Green", 2]], "Go through the list once, crossing off each colour as you go.", ["Red: **5**", "Blue: **3**", "Green: **2**", "Check: 5 + 3 + 2 = 10"]],
  ["The tally chart shows the number of houses above. How many more houses are on Mill Lane than on Park Road?", 4, "Mill Lane has 11, Park Road has 7.", ["11 − 7 = 4"]],
  ["A tally shows [tally:8]. What number goes in the frequency column?", 8, "One gate is 5.", ["5 + 3 = 8"]]
];
NOTES.M597.g = [["Each tally line stands for [?1|one].", "The [?5th|fifth|5] line goes across the other four to make a gate.", "[tally:12] shows [?12]."], ["1", "5th", "12"]];
NOTES.M644.t = [
  ["Use the travel pictogram above. a) How many people come by car? b) How many people cycle?", [["a) Car", 6], ["b) Cycle", 3]], "One circle = 4 people. Half a circle = 2. Three quarters = 3.", ["a) 1 circle and a half: 4 + 2 = **6**", "b) three quarters of a circle: **3**"]],
  ["One circle stands for 4 sweets. How many circles do you draw for 18 sweets?", "4 1/2", "18 ÷ 4.", ["18 ÷ 4 = 4.5", "4{1/2} circles"], { dec: true, label: "Circles" }]
];
NOTES.M644.g = [["Always read the [?key] first.", "If one circle stands for 6 people, half a circle stands for [?3] people."], ["key", "title", "3", "6"]];
NOTES.M460.t = [
  ["A shop sold 7, 4, 10, 6 and 9 drinks from Monday to Friday. On a bar chart, which day has the tallest bar?", { pick: ["Mon", "Tue", "Wed", "Thu", "Fri"], i: 2 }, "The tallest bar shows the biggest number.", ["10 is the biggest: Wednesday"]],
  ["On a dual bar chart, how should each pair of bars be drawn?", { pick: ["With a gap between them", "Touching each other", "On top of each other"], i: 1 }, "Look at the dual bar chart above.", ["Each pair of bars touches, with a gap between pairs"]],
  ["On a back-to-back bar chart, which side do the girls' bars go?", { pick: ["Left", "Right"], i: 1 }, "Look at the key of the chart above.", ["Girls' bars go to the right"]],
  ["Use the stacked bar chart above. For class 7B, where does the bus section start and finish?", [["Starts at", 8], ["Finishes at", 22]], "7B: walk 8, bus 14. The bus section sits on top of the walk section.", ["Bus starts at the top of walk: **8**", "8 + 14 = **22**"]]
];
NOTES.M460.g = [["Every bar must be the same [?width].", "The frequency axis needs an [?even] scale.", "On a stacked bar chart, the top of each bar is the [?total]."], ["width", "even", "total"]];
NOTES.M738.t = [
  ["Use the subjects bar chart above. How many pupils chose science? Which subject was the least popular?", [["Science", 7], ["Least popular", { pick: ["Maths", "English", "Science", "Art", "PE"], i: 3 }]], "The scale goes up in 2s.", ["Science: halfway between 6 and 8: **7**", "The shortest bar is **Art**"]],
  ["Use the ice creams and drinks chart above. How many ice creams were sold on Monday? On which day were the most ice creams sold?", [["Monday", 8], ["Most", { pick: ["Mon", "Tue", "Wed", "Thu"], i: 1 }]], "Ice creams are the lighter bars.", ["Monday ice creams: **8**", "Most ice creams: **Tuesday** (12)"]],
  ["Use the clubs chart above. How many boys are in the football club? How many pupils are in the choir?", [["Boys in football", 12], ["Pupils in choir", 13]], "Boys are on the left. Add both sides for the choir.", ["Football boys: **12**", "Choir: 3 + 10 = **13**"]],
  ["Use the stacked bar chart above. How many pears were sold on Saturday?", 10, "Pears go from 15 to 25.", ["25 − 15 = 10"]]
];
NOTES.M738.g = [["Always check the [?scale] before reading a bar.", "On a stacked bar, a section's size is top [?−|-|minus] bottom."], ["scale", "key", "−", "+"]];
})();
