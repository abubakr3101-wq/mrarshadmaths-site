// Year 8 Summer: Drawing and interpreting statistical diagrams. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, plot, pieLab, sector, tbl } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');
const INK = "#17223b";

// Pie chart: secs [[degrees, label]] clockwise from the top.
const pie = (secs, label, o = {}) => pieLab(secs.map(s => ({ deg: s[0], lab: s[1], fill: "#fff" })), { r: o.r || 100, size: o.size || 15, pad: o.pad || 90 }, label);
// Pie split into n equal sections, with a letter in each section.
function equalPie(letters, label) {
  const n = letters.length, R = 100, c = 120; let s = "";
  letters.forEach((L, i) => { const a1 = 90 - i * 360 / n, a2 = a1 - 360 / n; s += sector(c, c, R, a2, a1, { fill: L ? "rgba(29,78,216,0.12)" : "#fff", w: 1.6 }); if (L) { const m = (a1 + a2) / 2 * Math.PI / 180; s += t(c + R * 0.65 * Math.cos(m), c - R * 0.65 * Math.sin(m), L, { size: 16, b: true }); } });
  return big(svg(240, 240, s, label, 240));
}
const blankCircle = big(svg(240, 240, `<circle cx="120" cy="120" r="100" fill="#fff" stroke="${INK}" stroke-width="2"/>` + `<circle cx="120" cy="120" r="3" fill="${INK}"/>` + ln(120, 120, 120, 20), "An empty circle with its centre marked and a line from the centre to the top, ready to draw a pie chart.", 240));

// Line graph. o = {x0,x1,y0,y1,ystep,ux,uy,xf (label function), xl, yl, series:[[[x,y],...], ...], names:[...], zig (false origin)}
function lineG(o, label) {
  return big(plot({ xmin: o.x0, xmax: o.x1, ymin: o.y0, ymax: o.y1, ux: o.ux || 44, uy: o.uy || 12, xstep: 1, ystep: o.ystep, gx: 1, gy: o.gy || o.ystep, xlab: o.xl, ylab: o.yl, xfmt: o.xf, zero: true, maxw: 560 }, P => {
    let s = "";
    (o.series || []).forEach((S, k) => { S.forEach((p, i) => { if (i) s += P.seg(S[i - 1][0], S[i - 1][1], p[0], p[1], { dash: k ? "7 5" : null, c: k ? INK : undefined }); }); S.forEach(p => { s += P.pt(p[0], p[1], "", { c: k ? INK : undefined }); }); });
    (o.names || []).forEach((nm, k) => { const S = o.series[k], p = S[S.length - 1]; s += P.text(p[0] + 0.15, p[1] + (o.nameDy ? o.nameDy[k] : 0), nm, { size: 13, b: true, a: "start" }); });
    if (o.zig) { const x = P.x(o.x0), y = P.y(o.y0); s += `<path d="M${x - 7},${y - 8} l14,-6 l-14,-6 l14,-6" fill="none" stroke="${INK}" stroke-width="2"/>`; }
    return s;
  }, label));
}
const HOURS = ["8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm"];

// Stem-and-leaf diagram. rows: [[stem, leaves]] or, back-to-back, [[left leaves, stem, right leaves]].
function stemLeaf(rows, key, label, o = {}) {
  const lh = 30, b2b = rows[0].length === 3, sx = b2b ? 200 : 50; let s = "";
  rows.forEach((r, i) => {
    const y = 20 + i * lh;
    if (b2b) { [...String(r[0]).replace(/ /g, "")].reverse().forEach((L, j) => { s += t(sx - 34 - j * 22, y, L, { size: 17 }); }); s += t(sx, y, r[1], { size: 17, b: true }); [...String(r[2]).replace(/ /g, "")].forEach((L, j) => { s += t(sx + 34 + j * 22, y, L, { size: 17 }); }); }
    else { s += t(sx, y, r[0], { size: 17, b: true, a: "end" }); [...String(r[1]).replace(/ /g, "")].forEach((L, j) => { s += t(sx + 26 + j * 22, y, L, { size: 17 }); }); }
  });
  const H = 20 + rows.length * lh;
  s += b2b ? ln(sx - 18, 4, sx - 18, H - 12) + ln(sx + 18, 4, sx + 18, H - 12) : ln(sx + 12, 4, sx + 12, H - 12);
  if (o.heads) s = s.replace(/^/, "") + t(sx - 70, H + 4, o.heads[0], { size: 14, b: true }) + t(sx + 70, H + 4, o.heads[1], { size: 14, b: true });
  s += t(10, H + (o.heads ? 30 : 10), "Key: " + key, { size: 15, a: "start" });
  const W = o.W || (b2b ? 400 : 320);
  return big(svg(W, H + (o.heads ? 44 : 24), s, label, W));
}

// ---------- M574 Drawing pie charts ----------
NOTES.M574 = {
  notes: [
    { h: "Pie charts" },
    { p: "A pie chart shows how a total is shared out. The whole circle is 360°, and each sector is a fraction of the circle." },
    { h: "A pie chart split into equal sections" },
    { p: "If the circle is split into the same number of equal sections as there are people, each section is one person." },
    { svg: equalPie(["R", "R", "R", "R", "R", "B", "B", "B", "B", "G", "G", "G"], "A pie chart in 12 equal sections: 5 red, 4 blue and 3 green."), cap: "12 people chose a colour: red 5, blue 4, green 3. Each section is one person." },
    { h: "Working out the angles" },
    { steps: ["Find the total frequency.", "Work out the angle for one item: 360 ÷ total.", "Multiply each frequency by this angle.", "Check that the angles add up to 360°.", "Draw a line from the centre to the top, then measure each angle with a protractor."] },
    { ex: { q: "36 students chose a sport: football 15, rugby 9, tennis 12. Work out the angles for a pie chart.", w: ["One student: 360 ÷ 36 = 10°", "Football: 15 × 10 = 150°", "Rugby: 9 × 10 = 90°", "Tennis: 12 × 10 = 120°", "Check: 150 + 90 + 120 = 360"] } },
    { svg: pie([[150, "Football\n150°"], [90, "Rugby\n90°"], [120, "Tennis\n120°"]], "Pie chart: football 150°, rugby 90°, tennis 120°."), cap: "The finished pie chart." },
    { h: "When the total does not divide 360 exactly" },
    { ex: { q: "48 people chose a pet: cat 20, dog 16, fish 12. Work out the angles.", w: ["One person: 360 ÷ 48 = 7.5°", "Cat: 20 × 7.5 = 150°", "Dog: 16 × 7.5 = 120°", "Fish: 12 × 7.5 = 90°"] } },
    { p: "Another way: the angle is the fraction of the total × 360. Cat: {20/48} × 360 = 150°." },
    { tip: "Always check the angles add up to 360° before you draw." }
  ],
  sheet: {
    title: "Drawing Pie Charts",
    intro: "Angle = frequency × (360 ÷ total).",
    toolkit: ["Angle for one item = 360° ÷ total frequency", "Angle of a sector = frequency × angle for one item", "The angles add up to 360°"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the angle for one item when the total frequency is:", cols: true, qs: [
        { q: "18", a: "20°" },
        { q: "24", a: "15°" },
        { q: "45", a: "8°" },
        { q: "60", a: "6°" },
        { q: "90", a: "4°" },
        { q: "72", a: "5°" },
        { q: "30", a: "12°" },
        { q: "80", a: "4.5°" }
      ] },
      { name: "Section B – Complete the table", note: "30 students chose their favourite fruit.", table: { head: ["Fruit", "Frequency", "Angle"], rows: [
        { cells: ["Apple", "8", null], ans: [null, null, "96°"] },
        { cells: ["Banana", "11", null], ans: [null, null, "132°"] },
        { cells: ["Orange", "6", null], ans: [null, null, "72°"] },
        { cells: ["Grape", "5", null], ans: [null, null, "60°"] },
        { cells: ["Total", "30", null], ans: [null, null, "360°"] }
      ] } },
      { name: "Section C – Draw the pie charts", qs: [
        { q: "10 students chose a subject: maths 4, science 3, art 2, PE 1. Complete the pie chart. Write a letter in each section.", svg: equalPie(Array(10).fill(""), "A blank pie chart split into 10 equal sections."), a: "4 sections M, 3 sections S, 2 sections A, 1 section P" },
        { q: "20 students said how they travel to school: walk 7, bus 6, car 5, bike 2. Work out the angles and draw a pie chart.", svg: blankCircle, a: "Walk 126°, bus 108°, car 90°, bike 36°", w: ["One student: 360 ÷ 20 = 18°"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "48 people chose a colour: red 14, blue 18, green 10, yellow 6. Work out the angles for a pie chart.", a: "Red 105°, blue 135°, green 75°, yellow 45°", w: ["One person: 360 ÷ 48 = 7.5°"] },
        { q: "80 people were asked their favourite season: spring 26, summer 30, autumn 14, winter 10. Work out the angle for summer.", a: "135°", w: ["One person: 360 ÷ 80 = 4.5°", "30 × 4.5"] },
        { q: "A pie chart shows 40 people. The sector for 'cinema' is 99°. How many people chose cinema?", a: "11", w: ["One person: 9°", "99 ÷ 9"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "20 people: 8 chose tea. Find the angle for tea.", lines: ["8 out of 20 is 40%", "So the angle is 40°"], a: "144°", w: ["A whole circle is 360°, not 100°", "{8/20} × 360 = 144"] },
        { q: "45 people: 9 chose rice. Find the angle for rice.", lines: ["45 ÷ 360 = 0.125", "9 × 0.125 = 1.125°"], a: "72°", w: ["The division is the wrong way round", "360 ÷ 45 = 8°, so 9 × 8 = 72"] }
      ] }
    ],
    ext: { qs: [
      { q: "A pie chart shows how 60 people voted. Party A has an angle of 132° and party B has 102°. Party C has the rest. How many people voted for party C?", a: "21", w: ["One person: 360 ÷ 60 = 6°", "C: 360 − 132 − 102 = 126°", "126 ÷ 6 = 21"] },
      { q: "In a pie chart of 80 people, 25% chose swimming. Find the angle for swimming and the number of people who chose it.", a: "90°, 20 people", w: ["25% of 360° = 90°", "25% of 80 = 20"] },
      { q: "The angles in a pie chart are x, 2x, 3x and 90°. Find x.", a: "x = 45°", w: ["6x + 90 = 360", "6x = 270"] },
      { q: "A pie chart for 24 people has a sector for 'dogs' of 100°. Explain why this cannot be right.", a: "100 is not a multiple of 15, so it would not be a whole number of people", w: ["One person = 360 ÷ 24 = 15°", "100 ÷ 15 = 6.66..."] }
    ] }
  }
};

// ---------- M165 Interpreting pie charts ----------
const travelPie = pie([[120, "Bus\n120°"], [90, "Walk\n90°"], [100, "Car\n100°"], [50, "Bike\n50°"]], "Pie chart of how students travel: bus 120°, walk 90°, car 100°, bike 50°.");

NOTES.M165 = {
  notes: [
    { h: "Most and least popular" },
    { svg: pie([[150, "Chips\n150°"], [90, "Pasta\n90°"], [80, "Salad\n80°"], [40, "Curry\n40°"]], "Pie chart of favourite foods: chips 150°, pasta 90°, salad 80°, curry 40°."), cap: "Favourite foods." },
    { p: "The biggest sector is the most popular: chips. This is the **mode**. The smallest sector is the least popular: curry." },
    { h: "Fractions and percentages" },
    { svg: equalPie(["R", "R", "R", "B", "B", "G", "Y", "Y"], "A pie chart split into 8 equal sections: 3 red, 2 blue, 1 green and 2 yellow."), cap: "8 equal sections: 3 red (R), 2 blue (B), 1 green (G), 2 yellow (Y)." },
    { ex: { q: "What fraction of the pie chart is red? What percentage is this?", w: ["3 sections out of 8: **{3/8}**", "{3/8} = 3 ÷ 8 = 0.375 = **37.5%**"] } },
    { h: "Finding a frequency" },
    { ex: { q: "The pie chart above shows 40 people. How many chose red?", w: ["{3/8} of 40 = 40 ÷ 8 × 3", "= **15 people**"] } },
    { h: "Finding the total" },
    { ex: { q: "In a pie chart, the sector for football is 72° and represents 18 people. How many people are there altogether?", w: ["72° is 18 people, so 1 person is 72 ÷ 18 = 4°", "Total: 360 ÷ 4 = **90 people**"] } },
    { tip: "A pie chart shows proportions, not numbers. Two pie charts can have the same sector size but different numbers of people." }
  ],
  sheet: {
    title: "Interpreting Pie Charts",
    intro: "Each sector is a fraction of 360°.",
    toolkit: ["Fraction = angle ÷ 360     Frequency = fraction × total", "The mode is the category with the biggest sector"],
    sections: [
      { name: "Section A – Fluency", note: "The pie chart shows how 72 students travel to school.", svg: travelPie, cols: 2, qs: [
        { q: "Which way of travelling is the most popular?", a: "Bus" },
        { q: "Which way of travelling is the least popular?", a: "Bike" },
        { q: "What is the mode?", a: "Bus" },
        { q: "What fraction of the students walk?", a: "{90/360} = {1/4}" }
      ] },
      { name: "Section B – Complete the table", note: "Use the pie chart in Section A. There are 72 students.", table: { head: ["Way of travelling", "Angle", "Number of students"], rows: [
        { cells: ["Bus", "120°", null], ans: [null, null, "24"] },
        { cells: ["Walk", "90°", null], ans: [null, null, "18"] },
        { cells: ["Car", "100°", null], ans: [null, null, "20"] },
        { cells: ["Bike", "50°", null], ans: [null, null, "10"] }
      ] } },
      { name: "Section C – Equal sections", note: "The pie chart shows the favourite colours of 50 people. It has 10 equal sections.", svg: equalPie(["R", "R", "R", "R", "B", "B", "B", "G", "G", "Y"], "A pie chart in 10 equal sections: 4 red, 3 blue, 2 green and 1 yellow."), qs: [
        { q: "What fraction of the people chose red?", a: "{4/10} = {2/5}" },
        { q: "What percentage chose blue?", a: "30%" },
        { q: "How many people chose green?", a: "10", w: ["{2/10} of 50"] },
        { q: "How many more people chose red than yellow?", a: "15", w: ["Red 20, yellow 5"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "In a pie chart, 80° represents 24 people. How many people are there in total?", a: "108", w: ["1 person = 80 ÷ 24 = {10/3}°", "Or: 360 ÷ 80 = 4.5, and 4.5 × 24 = 108"] },
        { q: "A pie chart shows 200 people. A sector has an angle of 45°. How many people does it show?", a: "25", w: ["{45/360} = {1/8}", "{1/8} of 200"] },
        { q: "Pie chart A shows 60 people and pie chart B shows 120 people. Both have a 90° sector for football. Did the same number of people choose football? Explain.", a: "No: 15 in A and 30 in B", w: ["90° is a quarter of each total"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A pie chart shows 36 people. The 'swim' sector is 60°. How many chose swimming?", lines: ["The angle is 60°, so 60 people"], a: "6 people", w: ["The angle is not the number of people", "{60/360} × 36 = 6"] },
        { q: "Using Section A, Sam says, 'More students go by car than walk, because 100 is bigger than 90.' Is Sam right?", lines: ["Yes, because the car sector is bigger"], a: "Yes, but only because they are in the same pie chart", w: ["Car: 20 students, walk: 18 students", "Comparing sectors only works within one pie chart"] }
      ] }
    ],
    ext: { qs: [
      { q: "A pie chart shows how 120 people voted. The angle for 'yes' is 3 times the angle for 'no'. There is a 'don't know' sector of 60°. How many people voted yes?", a: "75", w: ["Yes + no = 300°, so no = 75° and yes = 225°", "{225/360} × 120"] },
      { q: "The pie chart shows 40 people. Find the angle for 'other' and the number of people who chose it.", svg: pie([[135, "Football\n135°"], [90, "Tennis\n90°"], [81, "Netball\n81°"], [54, "Other"]], "Pie chart: football 135°, tennis 90°, netball 81°, other unknown."), a: "54°, 6 people", w: ["360 − 135 − 90 − 81 = 54", "1 person = 9°, 54 ÷ 9 = 6"] },
      { q: "In a pie chart, 15% of the circle is shaded. What is the angle?", a: "54°", w: ["15% of 360"] },
      { q: "A pie chart shows 90 people. One sector is {2/9} of the circle. Find its angle and frequency.", a: "80°, 20 people", w: ["{2/9} × 360 = 80", "{2/9} × 90 = 20"] }
    ] }
  }
};

// ---------- M140 Drawing line graphs ----------
const tempData = [[0, 9], [1, 11], [2, 14], [3, 16], [4, 19], [5, 21], [6, 20], [7, 18], [8, 15]];
const tempGraph = lineG({ x0: 0, x1: 8, y0: 0, y1: 25, ystep: 5, gy: 1, uy: 10, ux: 50, xf: x => HOURS[x], xl: "Time", yl: "Temperature (°C)", series: [tempData] }, "Line graph of temperature from 8am to 4pm: 9, 11, 14, 16, 19, 21, 20, 18 and 15 degrees.");

NOTES.M140 = {
  notes: [
    { h: "Choosing the axes" },
    { p: "A line graph shows how something changes over **time**. Time goes on the horizontal (x) axis. The thing being measured goes on the vertical (y) axis." },
    { table: { head: ["Time", "8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm"], rows: [["Temp (°C)", "9", "11", "14", "16", "19", "21", "20", "18", "15"]] } },
    { h: "Choosing a scale" },
    { p: "The scale must go up in **equal steps** and fit the biggest value. Here the biggest temperature is 21°C, so going up in 5s from 0 to 25 works well." },
    { svg: tempGraph, cap: "Plot each point with a small cross or dot, then join the points with straight lines." },
    { h: "Labels" },
    { list: ["Give the graph a title.", "Label both axes, with units.", "Number the lines on each axis, not the spaces."] },
    { h: "A false origin" },
    { p: "If all the values are big, you can start the axis at a number other than 0. Show this with a **zigzag** at the bottom of the axis." },
    { svg: lineG({ x0: 0, x1: 5, y0: 3, y1: 5.5, ystep: 0.5, gy: 0.1, uy: 100, ux: 60, xf: x => "Week " + x, xl: "Age", yl: "Mass (kg)", series: [[[0, 3.4], [1, 3.8], [2, 4.1], [3, 4.5], [4, 4.8], [5, 5.2]]], zig: true }, "Line graph of a baby's mass from week 0 to week 5, with the mass axis starting at 3 kg. Masses: 3.4, 3.8, 4.1, 4.5, 4.8, 5.2 kg."), cap: "A baby's mass. The axis starts at 3 kg, so the changes are easy to see." },
    { tip: "Check your scale: each square must be worth the same amount all the way up." }
  ],
  sheet: {
    title: "Drawing Line Graphs",
    intro: "Time goes along the bottom. Use equal steps on each axis.",
    toolkit: ["Time on the horizontal axis", "Equal steps on each axis, labels with units, a title", "False origin: a zigzag shows the axis does not start at 0"],
    sections: [
      { name: "Section A – Fluency", note: "Questions 1 to 4: which goes on the horizontal axis? Questions 5 to 8: the axis has 10 big squares. Choose a good step for each square.", cols: 2, qs: [
        { q: "Time and temperature", a: "Time" },
        { q: "Rainfall and month", a: "Month" },
        { q: "Day and number of sales", a: "Day" },
        { q: "Height and age", a: "Age" },
        { q: "Biggest value 47", a: "5" },
        { q: "Biggest value 180", a: "20" },
        { q: "Biggest value 9.5", a: "1" },
        { q: "Biggest value 2400", a: "250 or 500 (300 would not fit neatly)" }
      ] },
      { name: "Section B – Complete the table", note: "Fill in the missing numbers on each axis.", table: { head: ["Axis numbers", "Missing numbers"], rows: [
        { cells: ["0, 5, __, 15, __, 25", null], ans: [null, "10 and 20"] },
        { cells: ["0, 20, 40, __, __, 100", null], ans: [null, "60 and 80"] },
        { cells: ["150, 152, __, 156, __", null], ans: [null, "154 and 158"] },
        { cells: ["0, 0.5, __, 1.5, __", null], ans: [null, "1 and 2"] },
        { cells: ["1000, __, 3000, __, 5000", null], ans: [null, "2000 and 4000"] }
      ] } },
      { name: "Section C – Draw a line graph", note: "The table shows the number of people in a café one morning.", svg: tbl([["Time", "8am", "9am", "10am", "11am", "12pm", "1pm"], ["People", "6", "14", "22", "18", "35", "40"]], "Café visitors: 8am 6, 9am 14, 10am 22, 11am 18, 12pm 35, 1pm 40.", 64), qs: [
        { q: "Which variable goes on the horizontal axis?", a: "Time" },
        { q: "Suggest a scale for the vertical axis.", a: "0 to 40 in steps of 5 (or 10)" },
        { q: "Draw the line graph on the grid.", svg: lineG({ x0: 0, x1: 5, y0: 0, y1: 40, ystep: 5, gy: 5, uy: 6, ux: 60, xf: x => HOURS[x], xl: "Time", yl: "People", series: [] }, "Empty axes for the café line graph, time from 8am to 1pm and people from 0 to 40."), a: "Points (8am, 6), (9am, 14), (10am, 22), (11am, 18), (12pm, 35), (1pm, 40) joined with straight lines" }
      ] },
      { name: "Section D – A false origin", qs: [
        { q: "The heights of a sunflower are 152 cm, 156 cm, 161 cm, 163 cm and 168 cm on five days. Why is it sensible to start the height axis at 150 cm?", a: "All the values are between 150 and 170, so the changes would be hard to see if the axis started at 0" },
        { q: "How do you show that an axis does not start at 0?", a: "Draw a zigzag at the bottom of the axis" },
        { q: "Suggest a scale for the sunflower heights if the axis has 10 big squares.", a: "150 to 170 in steps of 2 cm" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake.", qs: [
        { q: "Ali numbers his vertical axis like this:", lines: ["0, 5, 10, 20, 40, 80"], a: "The steps are not equal", w: ["Use equal steps, for example 0, 10, 20, 30, 40, ..."] },
        { q: "Mia draws a line graph of temperature during a day.", lines: ["I put temperature on the horizontal axis", "and time on the vertical axis"], a: "The axes are the wrong way round", w: ["Time should go on the horizontal axis"] }
      ] }
    ],
    ext: { qs: [
      { q: "The table shows the monthly sales of two shops. Explain how you would show both on one line graph.", svg: tbl([["Month", "Jan", "Feb", "Mar", "Apr"], ["Shop A", "120", "150", "140", "180"], ["Shop B", "90", "130", "170", "160"]], "Sales: Shop A 120, 150, 140, 180. Shop B 90, 130, 170, 160, for January to April.", 70), a: "Use the same axes, months along the bottom and sales from 0 (or a false origin at 80) to 200. Use a different line style or colour for each shop and add a key" },
      { q: "A line graph has a vertical axis from 0 to 60 with 12 squares. What is each square worth?", a: "5" },
      { q: "Why do we join the points of a temperature graph with lines, but not the points for 'favourite sports'?", a: "Temperature changes continuously over time; favourite sports are separate categories" },
      { q: "Values range from 3.2 to 4.7. The axis has 8 squares. Suggest a scale.", a: "Start at 3 (false origin), steps of 0.25 up to 5 (or 0.2 from 3.2)" }
    ] }
  }
};

// ---------- M183 Interpreting line graphs ----------
const twoShops = lineG({ x0: 0, x1: 5, y0: 0, y1: 50, ystep: 10, gy: 5, uy: 5, ux: 60, xf: x => ["Jan", "Feb", "Mar", "Apr", "May", "Jun"][x], xl: "Month", yl: "Sales", series: [[[0, 20], [1, 25], [2, 35], [3, 30], [4, 40], [5, 45]], [[0, 30], [1, 35], [2, 30], [3, 25], [4, 20], [5, 25]]], names: ["Shop A", "Shop B"], nameDy: [0, -2] }, "Line graph of monthly sales. Shop A (solid line): 20, 25, 35, 30, 40, 45. Shop B (dashed line): 30, 35, 30, 25, 20, 25.");

NOTES.M183 = {
  notes: [
    { h: "Reading values" },
    { svg: tempGraph, cap: "The temperature from 8am to 4pm." },
    { p: "To read a value, go up from the time to the line, then across to the vertical axis. To find when a value happens, go across from the value to the line, then down." },
    { ex: { q: "What was the temperature at 11am? At what time was it 14°C?", w: ["Up from 11am, across: **16°C**", "Across from 14, down: **10am**"] } },
    { h: "Maximum and minimum" },
    { ex: { q: "What was the highest temperature, and when was it?", w: ["The highest point: **21°C at 1pm**", "The lowest point: 9°C at 8am"] } },
    { h: "Differences and the range" },
    { ex: { q: "How much did the temperature rise between 9am and 12pm? What is the range?", w: ["19 − 11 = **8°C**", "Range = highest − lowest = 21 − 9 = **12°C**"] } },
    { h: "Comparing two line graphs" },
    { svg: twoShops, cap: "Shop A is the solid line and Shop B is the dashed line." },
    { ex: { q: "In which months did Shop B sell more than Shop A?", w: ["The dashed line is higher in **January and February**"] } },
    { tip: "Check what one small square is worth before reading a value." }
  ],
  sheet: {
    title: "Interpreting Line Graphs",
    intro: "Go up to the line, then across. Or across to the line, then down.",
    toolkit: ["Range = highest value − lowest value", "Check what each small square is worth"],
    sections: [
      { name: "Section A – Fluency", note: "The graph shows the temperature during a day.", svg: lineG({ x0: 0, x1: 8, y0: 0, y1: 25, ystep: 5, gy: 1, uy: 10, ux: 50, xf: x => HOURS[x], xl: "Time", yl: "Temperature (°C)", series: [[[0, 7], [1, 8], [2, 12], [3, 15], [4, 17], [5, 18], [6, 16], [7, 13], [8, 10]]] }, "Line graph of temperature from 8am to 4pm: 7, 8, 12, 15, 17, 18, 16, 13 and 10 degrees."), cols: 2, qs: [
        { q: "What was the temperature at 10am?", a: "12°C" },
        { q: "What was the temperature at 3pm?", a: "13°C" },
        { q: "At what time was it 17°C?", a: "12pm" },
        { q: "What was the highest temperature?", a: "18°C at 1pm" },
        { q: "What was the lowest temperature?", a: "7°C at 8am" },
        { q: "Find the range of the temperatures.", a: "11°C", w: ["18 − 7"] }
      ] },
      { name: "Section B – Complete the table", note: "Use the graph in Section A.", table: { head: ["From", "To", "Change in temperature"], rows: [
        { cells: ["8am", "11am", null], ans: [null, null, "rose 8°C"] },
        { cells: ["11am", "1pm", null], ans: [null, null, "rose 3°C"] },
        { cells: ["1pm", "4pm", null], ans: [null, null, "fell 8°C"] },
        { cells: ["9am", "3pm", null], ans: [null, null, "rose 5°C"] }
      ] } },
      { name: "Section C – Comparing two graphs", note: "The graph shows the sales of two shops. Shop A is the solid line.", svg: twoShops, qs: [
        { q: "How many sales did Shop A make in March?", a: "35" },
        { q: "In which month did Shop B make the most sales?", a: "February" },
        { q: "In which month did both shops make the same number of sales?", a: "None exactly: the lines cross between February and March" },
        { q: "Find the difference between the two shops' sales in June.", a: "20", w: ["45 − 25"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Using Section C, between which two months did Shop A's sales fall?", a: "March to April" },
        { q: "Using Section C, find the range of Shop B's sales.", a: "15", w: ["35 − 20"] },
        { q: "Using Section C, describe the trend in each shop's sales.", a: "Shop A's sales mostly went up. Shop B's sales mostly went down" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Using Section A: what was the temperature at 2pm?", lines: ["14°C"], a: "16°C", w: ["Go up from 2pm to the line, then across"] },
        { q: "Using Section A: find the range.", lines: ["Range = 18 − 10 = 8°C", "(highest minus the last value)"], a: "11°C", w: ["Range = highest − lowest = 18 − 7"] }
      ] }
    ],
    ext: { qs: [
      { q: "Using Section A, estimate the temperature at 9:30am. Why is this only an estimate?", a: "About 10°C", w: ["Halfway between 8 and 12", "We do not know what happened between the readings"] },
      { q: "Using Section C, find the total sales of each shop from January to June. Which shop sold more?", a: "Shop A 195, Shop B 165: Shop A", w: ["A: 20 + 25 + 35 + 30 + 40 + 45", "B: 30 + 35 + 30 + 25 + 20 + 25"] },
      { q: "Using Section C, find the mean monthly sales of Shop B.", a: "27.5", w: ["165 ÷ 6"] },
      { q: "A line graph's vertical axis goes up 10 for every 5 small squares. What is one small square worth?", a: "2" }
    ] }
  }
};

// ---------- M648 Drawing stem-and-leaf diagrams ----------
NOTES.M648 = {
  notes: [
    { h: "Stem-and-leaf diagrams" },
    { p: "A stem-and-leaf diagram shows every value, in order. For two-digit numbers, the **stem** is the tens digit and the **leaf** is the units digit." },
    { ex: { q: "Draw a stem-and-leaf diagram for: 23, 31, 17, 25, 38, 42, 29, 31, 15, 36", w: ["Stems: 1, 2, 3, 4", "Write each units digit next to its stem, then put each row in order"] } },
    { svg: stemLeaf([["1", "57"], ["2", "359"], ["3", "1168"], ["4", "2"]], "2 | 3 means 23", "Stem-and-leaf diagram. 1: 5 7. 2: 3 5 9. 3: 1 1 6 8. 4: 2. Key 2 | 3 means 23."), cap: "Leaves in order, lined up in columns, with a key." },
    { key: ["Put the leaves in order", "Line the leaves up neatly", "Always include a key"] },
    { h: "Decimals" },
    { ex: { q: "Draw a stem-and-leaf diagram for: 4.2, 5.7, 4.8, 6.1, 5.3, 4.5, 5.9", w: ["Stem: the whole number. Leaf: the tenths"] } },
    { svg: stemLeaf([["4", "258"], ["5", "379"], ["6", "1"]], "4 | 2 means 4.2", "Stem-and-leaf diagram. 4: 2 5 8. 5: 3 7 9. 6: 1. Key 4 | 2 means 4.2."), cap: "The key shows the values are decimals." },
    { h: "Back-to-back stem-and-leaf diagrams" },
    { p: "A back-to-back diagram compares two sets of data. The stems are in the middle. The leaves on the left are read from the middle outwards, so the smallest leaf is next to the stem." },
    { ex: { q: "Times in seconds. Boys: 12, 15, 21, 24, 27, 33. Girls: 14, 18, 19, 22, 25, 31, 36.", w: ["Boys' leaves go on the left, girls' on the right"] } },
    { svg: stemLeaf([["52", "1", "489"], ["741", "2", "25"], ["3", "3", "16"]], "2 | 1 | 4 means 12 for boys and 14 for girls", "Back-to-back stem-and-leaf diagram. Boys on the left: 12, 15, 21, 24, 27, 33. Girls on the right: 14, 18, 19, 22, 25, 31, 36.", { heads: ["Boys", "Girls"], W: 420 }), cap: "Boys on the left, girls on the right." },
    { tip: "Count your leaves at the end. There must be one leaf for every value." }
  ],
  sheet: {
    title: "Drawing Stem-and-Leaf Diagrams",
    intro: "Order the leaves and always give a key.",
    toolkit: ["Stem = tens digit, leaf = units digit (for decimals: stem = whole number, leaf = tenths)", "Leaves in order, lined up, with a key"],
    sections: [
      { name: "Section A – Fluency", note: "Write the stem and the leaf for each value.", cols: true, qs: [
        { q: "47", a: "Stem 4, leaf 7" },
        { q: "82", a: "Stem 8, leaf 2" },
        { q: "30", a: "Stem 3, leaf 0" },
        { q: "105", a: "Stem 10, leaf 5" },
        { q: "6.8 (key 6 | 8 = 6.8)", a: "Stem 6, leaf 8" },
        { q: "12.3 (key 12 | 3 = 12.3)", a: "Stem 12, leaf 3" }
      ] },
      { name: "Section B – Complete the table", note: "Data: 34, 52, 41, 38, 47, 55, 31, 49, 50, 43. Write the leaves in order.", table: { head: ["Stem", "Leaves"], rows: [
        { cells: ["3", null], ans: [null, "1 4 8"] },
        { cells: ["4", null], ans: [null, "1 3 7 9"] },
        { cells: ["5", null], ans: [null, "0 2 5"] }
      ] } },
      { name: "Section C – Drawing", qs: [
        { q: "Draw a stem-and-leaf diagram for these test marks: 18, 25, 32, 21, 19, 34, 27, 25, 30, 16, 23", a: "1 | 6 8 9; 2 | 1 3 5 5 7; 3 | 0 2 4. Key 1 | 6 = 16" },
        { q: "Draw a stem-and-leaf diagram for these lengths in cm: 3.4, 2.8, 4.1, 3.9, 2.5, 3.1, 4.6, 3.4", a: "2 | 5 8; 3 | 1 4 4 9; 4 | 1 6. Key 2 | 5 = 2.5 cm" }
      ] },
      { name: "Section D – Back-to-back", qs: [
        { q: "Draw a back-to-back stem-and-leaf diagram. Class A: 42, 55, 61, 48, 57, 63, 50. Class B: 39, 44, 47, 51, 58, 46, 62.", a: "Class A on the left: 4 | 8 2 ... stems 3, 4, 5, 6. A leaves: 4: 2 8, 5: 0 5 7, 6: 1 3. B leaves: 3: 9, 4: 4 6 7, 5: 1 8, 6: 2. Key needed", w: ["On the left the leaves are written from the stem outwards: 8 2 | 4 means 42 and 48"] },
        { q: "Why must a stem-and-leaf diagram have a key?", a: "So the reader knows what the stem and leaf mean, e.g. 4 | 2 could be 42 or 4.2" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake.", qs: [
        { q: "Data: 15, 12, 18, 23, 21", lines: ["1 | 5 2 8", "2 | 3 1", "Key 1 | 5 = 15"], a: "The leaves are not in order", w: ["1 | 2 5 8", "2 | 1 3"] },
        { q: "Data: 98, 103, 107", lines: ["9 | 8", "1 | 0 3 0 7"], a: "The stems are wrong: 103 has stem 10 and leaf 3", w: ["9 | 8, 10 | 3 7. Key 10 | 3 = 103"] }
      ] }
    ],
    ext: { qs: [
      { q: "Draw a stem-and-leaf diagram for these heights in cm: 152, 147, 160, 155, 149, 158, 163, 151. Use stems 14, 15 and 16.", a: "14 | 7 9; 15 | 1 2 5 8; 16 | 0 3. Key 15 | 1 = 151 cm" },
      { q: "A stem-and-leaf diagram has 3 | 0 0 4 7 9. Key 3 | 0 = 30. Write the five values.", a: "30, 30, 34, 37, 39" },
      { q: "Why is a stem-and-leaf diagram more useful than a list of numbers?", a: "It puts the values in order and shows the shape of the data, while keeping every value" },
      { q: "Write a set of 6 values that would make this diagram: 2 | 4 4 9, 3 | 1 5, 4 | 0", a: "24, 24, 29, 31, 35, 40 (key 2 | 4 = 24)" }
    ] }
  }
};

// ---------- M210 Interpreting stem-and-leaf diagrams ----------
const marksSL = stemLeaf([["1", "268"], ["2", "03557"], ["3", "1148"], ["4", "06"]], "2 | 3 means 23", "Stem-and-leaf diagram of marks. 1: 2 6 8. 2: 0 3 5 5 7. 3: 1 1 4 8. 4: 0 6. Key 2 | 3 means 23.");
// Vertical line chart.
const lineChart = big(plot({ xmin: 0, xmax: 6, ymin: 0, ymax: 10, ux: 46, uy: 16, xstep: 1, ystep: 2, gy: 1, xlab: "Goals", ylab: "Frequency", xfmt: x => String(x), zero: true }, P => [[0, 3], [1, 7], [2, 9], [3, 5], [4, 2], [5, 0], [6, 1]].map(p => p[1] ? P.seg(p[0], 0, p[0], p[1], { w: 4 }) : "").join(""), "Vertical line chart of goals scored in matches. 0 goals: 3, 1 goal: 7, 2 goals: 9, 3 goals: 5, 4 goals: 2, 5 goals: 0, 6 goals: 1."));
// Bar chart. data: [[category, frequency]]
function bars(data, xl, label) {
  const top = Math.ceil(Math.max(...data.map(d => d[1])) / 2) * 2 + 2;
  return big(plot({ xmin: 0, xmax: data.length + 1, ymin: 0, ymax: top, ux: 56, uy: 14, xstep: 1, ystep: 2, gy: 1, xlab: xl, ylab: "Frequency", xfmt: x => (x >= 1 && x <= data.length) ? String(data[x - 1][0]) : "", zero: true }, P => data.map((d, i) => P.poly([[i + 0.7, 0], [i + 1.3, 0], [i + 1.3, d[1]], [i + 0.7, d[1]]], { fill: "rgba(29,78,216,0.18)", c: INK })).join(""), label));
}
const barChart = bars([[0, 6], [1, 10], [2, 8], [3, 4]], "Pets", "Bar chart of number of pets: 0 pets 6 people, 1 pet 10 people, 2 pets 8 people, 3 pets 4 people.");
const booksChart = bars([[0, 4], [1, 7], [2, 5], [3, 3], [4, 1]], "Books read", "Bar chart of books read last month: 0 books 4 people, 1 book 7 people, 2 books 5 people, 3 books 3 people, 4 books 1 person.");
const holidayPie = pie([[130, "England\n130°"], [100, "Spain\n100°"], [70, "France\n70°"], [60, "Portugal\n60°"]], "Pie chart of holiday destinations: England 130°, Spain 100°, France 70°, Portugal 60°.");
const agesSL = stemLeaf([["1", "4799"], ["2", "0256"], ["3", "1338"], ["4", "25"]], "3 | 1 means 31", "Stem-and-leaf diagram of ages. 1: 4 7 9 9. 2: 0 2 5 6. 3: 1 3 3 8. 4: 2 5. Key 3 | 1 means 31.");
const goalsSL = stemLeaf([["2", "58"], ["3", "147"], ["4", "02269"], ["5", "358"], ["6", "147"], ["7", "069"], ["8", "2"]], "4 | 2 means 42 goals", "Stem-and-leaf diagram of goals scored by 20 teams. 2: 5 8. 3: 1 4 7. 4: 0 2 2 6 9. 5: 3 5 8. 6: 1 4 7. 7: 0 6 9. 8: 2. Key 4 | 2 means 42 goals.");
const timesSL = stemLeaf([["4", "258"], ["5", "0337"], ["6", "149"]], "4 | 2 means 4.2 seconds", "Stem-and-leaf diagram of times. 4: 2 5 8. 5: 0 3 3 7. 6: 1 4 9. Key 4 | 2 means 4.2 seconds.");
const classSL = stemLeaf([["86", "4", "57"], ["9520", "5", "0348"], ["731", "6", "26"]], "0 | 5 | 3 means 50 for class A and 53 for class B", "Back-to-back stem-and-leaf diagram of test marks. Class A on the left: 46, 48, 50, 52, 55, 59, 61, 63, 67. Class B on the right: 45, 47, 50, 53, 54, 58, 62, 66.", { heads: ["Class A", "Class B"], W: 420 });

NOTES.M210 = {
  notes: [
    { h: "Reading a stem-and-leaf diagram" },
    { p: "Every leaf is one value. Use the key to turn a stem and a leaf back into a number. The values are already in order, smallest first." },
    { svg: marksSL, cap: "The marks of 14 students in a test." },
    { list: ["**Maximum**: the last leaf of the last row: 46.", "**Minimum**: the first leaf of the first row: 12.", "**How often a value appears**: 25 appears twice, 31 appears twice."] },
    { h: "The total number of values" },
    { ex: { q: "How many students took the test?", w: ["Count the leaves: 3 + 5 + 4 + 2", "= **14 students**"] } },
    { h: "Greater than or less than a value" },
    { ex: { q: "How many students scored more than 30? How many scored less than 20?", w: ["More than 30: 31, 31, 34, 38, 40, 46: **6 students**", "Less than 20: 12, 16, 18: **3 students**"] } },
    { h: "Values in a given range" },
    { ex: { q: "How many students scored from 20 to 35?", w: ["20, 23, 25, 25, 27, 31, 31, 34", "= **8 students**"] } },
    { tip: "Read the question carefully: \"more than 30\" does not include 30, but \"from 20 to 35\" includes both 20 and 35." }
  ],
  sheet: {
    title: "Interpreting Stem-and-Leaf Diagrams",
    intro: "Every leaf is one value. Use the key.",
    toolkit: ["Maximum: last leaf of the last row     Minimum: first leaf of the first row", "Total number of values = number of leaves"],
    sections: [
      { name: "Section A – Fluency", note: "The diagram shows the ages of people at a party.", svg: agesSL, cols: 2, qs: [
        { q: "How old is the oldest person?", a: "45" },
        { q: "How old is the youngest person?", a: "14" },
        { q: "How many people are at the party?", a: "14" },
        { q: "How many people are 33?", a: "2" },
        { q: "How many people are 19?", a: "2" },
        { q: "How many people are older than 30?", a: "6" }
      ] },
      { name: "Section B – Complete the table", note: "Use the diagram in Section A.", table: { head: ["Ages", "Number of people"], rows: [
        { cells: ["Less than 20", null], ans: [null, "4"] },
        { cells: ["Less than 25", null], ans: [null, "6"] },
        { cells: ["More than 35", null], ans: [null, "3"] },
        { cells: ["From 20 to 35", null], ans: [null, "7"] }
      ] } },
      { name: "Section C – Applied", note: "The diagram shows the number of goals scored by each team in a football league.", svg: goalsSL, cols: 2, qs: [
        { q: "How many teams are in the league?", a: "20" },
        { q: "How many teams scored less than 40 goals?", a: "5", w: ["25, 28, 31, 34, 37"] },
        { q: "How many teams scored more than 65 goals?", a: "5", w: ["67, 70, 76, 79, 82"] },
        { q: "How many teams scored from 40 to 60 goals?", a: "8", w: ["40, 42, 42, 46, 49, 53, 55, 58"] }
      ] },
      { name: "Section D – Harder", note: "The diagram shows the times, in seconds, of some runners.", svg: timesSL, qs: [
        { q: "How many runners took less than 5.5 seconds?", a: "6", w: ["4.2, 4.5, 4.8, 5.0, 5.3, 5.3"] },
        { q: "What percentage of the runners took more than 6 seconds?", a: "30%", w: ["3 out of 10 runners", "{3/10} = 30%"] },
        { q: "Two more runners take 5.1 seconds and 6.6 seconds. How many runners now took from 5 to 6 seconds?", a: "5", w: ["5.0, 5.1, 5.3, 5.3, 5.7"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Use the diagram in Section C. Explain the mistake, then write the correct answer.", qs: [
        { q: "How many teams scored less than 40 goals?", lines: ["31, 34, 37", "3 teams"], a: "5 teams", w: ["The row for stem 2 has been missed: 25 and 28 are also less than 40"] },
        { q: "Write the value shown by 5 | 3.", lines: ["5.3 goals"], a: "53 goals", w: ["The key says 4 | 2 means 42, so 5 | 3 means 53"] }
      ] }
    ],
    ext: { qs: [
      { q: "Use the diagram. How many students in class A scored more than 55? How many more students are in class A than in class B?", svg: classSL, a: "4 students; 1 more", w: ["Class A more than 55: 59, 61, 63, 67", "Class A has 9 students, class B has 8"] },
      { q: "Use the diagram in Section C. What percentage of the teams scored 60 goals or more?", a: "35%", w: ["61, 64, 67, 70, 76, 79, 82: 7 teams", "{7/20} = 35%"] },
      { q: "A stem-and-leaf diagram shows 30 values. 12 values are less than 40 and 7 values are more than 60. How many values are from 40 to 60?", a: "11", w: ["30 − 12 − 7 = 11"] },
      { q: "Draw a stem-and-leaf diagram with 8 values, where the minimum is 21, the maximum is 57 and 3 values are more than 50.", a: "For example: 2 | 1 4, 3 | 0 6, 4 | 8, 5 | 2 5 7 (key 2 | 1 = 21)" }
    ] }
  }
};

// ---------- U854 Finding averages from diagrams ----------
NOTES.U854 = {
  notes: [
    { h: "The averages and the range" },
    { list: ["**Mode**: the value that appears most often.", "**Median**: the middle value when the values are in order.", "**Mean**: add up all the values and divide by how many there are.", "**Range**: highest − lowest."] },
    { h: "Mode from a pie chart" },
    { svg: travelPie, cap: "How some students travel to school." },
    { ex: { q: "What is the modal way to travel?", w: ["The mode is the biggest sector: 120°", "Mode = **bus**"] } },
    { h: "Range from a line graph" },
    { svg: tempGraph, cap: "The temperature from 8am to 4pm." },
    { ex: { q: "Find the range of the temperatures.", w: ["Highest: 21°C. Lowest: 9°C", "Range = 21 − 9 = **12°C**"] } },
    { h: "Mode and range from a vertical line chart" },
    { svg: lineChart, cap: "Goals scored in 27 matches." },
    { ex: { q: "Find the mode and the range of the number of goals.", w: ["The tallest line is at 2: **mode = 2 goals**", "Range: 6 − 0 = **6 goals**"] } },
    { h: "Averages from a stem-and-leaf diagram" },
    { svg: marksSL, cap: "The marks of 14 students in a test." },
    { ex: { q: "Find the mode and the range of the marks.", w: ["25 and 31 both appear twice, so there are **two modes: 25 and 31**", "Range: 46 − 12 = **34**"] } },
    { ex: { q: "Find the median mark.", w: ["14 values: the median is halfway between the 7th and 8th", "7th = 25, 8th = 27", "Median = (25 + 27) ÷ 2 = **26**"] } },
    { ex: { q: "Find the mean mark.", w: ["Total: 12 + 16 + 18 + 20 + 23 + 25 + 25 + 27 + 31 + 31 + 34 + 38 + 40 + 46 = 386", "Mean = 386 ÷ 14 = **27.6** (1 d.p.)"] } },
    { h: "Mean from a bar chart" },
    { svg: barChart, cap: "The number of pets owned by 28 people." },
    { ex: { q: "Find the mean number of pets.", w: ["Total pets: 0 × 6 + 1 × 10 + 2 × 8 + 3 × 4 = 38", "People: 6 + 10 + 8 + 4 = 28", "Mean = 38 ÷ 28 = **1.36** (2 d.p.)"] } },
    { tip: "On a bar chart or line chart, the mode is the category with the tallest bar, not the height of the bar." }
  ],
  sheet: {
    title: "Finding Averages from Diagrams",
    intro: "Read the diagram carefully, then use the right method.",
    toolkit: ["Mode: most common     Median: middle value     Mean: total ÷ how many", "Range = highest − lowest"],
    sections: [
      { name: "Section A – Fluency", note: "The vertical line chart shows the goals scored in 27 matches.", svg: lineChart, cols: 2, qs: [
        { q: "What is the modal number of goals?", a: "2" },
        { q: "Find the range of the number of goals.", a: "6", w: ["6 − 0"] },
        { q: "In how many matches were no goals scored?", a: "3" },
        { q: "In how many matches were 4 or more goals scored?", a: "3", w: ["2 + 0 + 1"] }
      ] },
      { name: "Section B – Complete the table", note: "The diagram shows the ages of people at a party.", svg: agesSL, table: { head: ["Measure", "Value"], rows: [
        { cells: ["Range", null], ans: [null, "31"] },
        { cells: ["Mode", null], ans: [null, "19 and 33"] },
        { cells: ["Median", null], ans: [null, "25.5"] },
        { cells: ["Mean (1 d.p.)", null], ans: [null, "27.4"] }
      ] } },
      { name: "Section C – Other diagrams", qs: [
        { q: "The pie chart shows where some people went on holiday. What was the modal destination?", svg: holidayPie, a: "England", w: ["England has the biggest sector: 130°"] },
        { q: "Use the line graph. Find the range of the temperatures from 10am to 3pm.", svg: tempGraph, a: "7°C", w: ["Highest: 21°C at 1pm. Lowest: 14°C at 10am", "21 − 14 = 7"] },
        { q: "The bar chart shows the number of books some people read last month. Find the mode and the mean.", svg: booksChart, a: "Mode 1 book, mean 1.5 books", w: ["People: 4 + 7 + 5 + 3 + 1 = 20", "Books: 0 + 7 + 10 + 9 + 4 = 30", "30 ÷ 20 = 1.5"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Use the diagram in Section B. Two more people arrive, aged 16 and 50. Find the new median.", a: "25.5", w: ["16 values: halfway between the 8th and 9th", "8th = 25, 9th = 26", "(25 + 26) ÷ 2 = 25.5"] },
        { q: "Use the chart in Section A. Find the mean number of goals.", a: "2 goals", w: ["Total: 0 × 3 + 1 × 7 + 2 × 9 + 3 × 5 + 4 × 2 + 5 × 0 + 6 × 1 = 54", "54 ÷ 27 = 2"] },
        { q: "The mean of 5 numbers is 12. Four of the numbers are 8, 10, 14 and 15. Find the fifth number.", a: "13", w: ["Total: 5 × 12 = 60", "60 − 47 = 13"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the median of: 1 | 3 5 8, 2 | 2 4 7 (key 1 | 3 = 13).", lines: ["6 values, so the median is the 3rd: 18"], a: "20", w: ["With 6 values the median is halfway between the 3rd and 4th", "(18 + 22) ÷ 2 = 20"] },
        { q: "Use the bar chart of pets. Find the mode.", svg: barChart, lines: ["The tallest bar is 10, so the mode is 10"], a: "1 pet", w: ["The mode is the category of the tallest bar, not its height"] }
      ] }
    ],
    ext: { qs: [
      { q: "Compare the two classes using the median and the range.", svg: classSL, a: "A: median 55, range 21. B: median 53.5, range 21. Class A did slightly better on average; the spread is the same", w: ["A: 46, 48, 50, 52, 55, 59, 61, 63, 67", "B: 45, 47, 50, 53, 54, 58, 62, 66"] },
      { q: "Use the diagram in Section B. One more person aged 60 arrives. Find the new mean age.", a: "29.6", w: ["Old total: 384", "(384 + 60) ÷ 15 = 29.6"] },
      { q: "Write 5 values with mode 7, median 8 and range 6.", a: "For example: 7, 7, 8, 10, 13", w: ["Range: 13 − 7 = 6"] },
      { q: "Why might the median be a better average than the mean for these salaries: £18 000, £20 000, £21 000, £22 000, £150 000?", a: "The one very large salary pulls the mean up, but the median (£21 000) is typical" }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8ST = { pie, equalPie, lineG, stemLeaf, blankCircle, bars };
const DGS = { u: "°" };
const LV = s => [s.split("").join(" "), s, s.split("").join(", ")].join("|");
const tempB = lineG({ x0: 0, x1: 8, y0: 0, y1: 25, ystep: 5, gy: 1, uy: 10, ux: 50, xf: x => HOURS[x], xl: "Time", yl: "Temperature (°C)", series: [[[0, 12], [1, 13], [2, 15], [3, 18], [4, 20], [5, 19], [6, 17], [7, 14], [8, 11]]] }, "Line graph of temperature from 8am to 4pm: 12, 13, 15, 18, 20, 19, 17, 14 and 11 degrees.");
const twoCafes = lineG({ x0: 0, x1: 5, y0: 0, y1: 50, ystep: 10, gy: 5, uy: 5, ux: 60, xf: x => ["Jan", "Feb", "Mar", "Apr", "May", "Jun"][x], xl: "Month", yl: "Sales", series: [[[0, 15], [1, 25], [2, 30], [3, 20], [4, 35], [5, 40]], [[0, 20], [1, 20], [2, 25], [3, 30], [4, 30], [5, 35]]], names: ["Cafe A", "Cafe B"], nameDy: [0, -2] }, "Line graph of monthly sales. Cafe A (solid line): 15, 25, 30, 20, 35, 40. Cafe B (dashed line): 20, 20, 25, 30, 30, 35.");
NOTES.M574.t = [
  ["30 students chose a drink: juice 14, water 10, milk 6. Work out the angles for a pie chart.", [["Juice", 168, DGS], ["Water", 120, DGS], ["Milk", 72, DGS]], "One student: 360 ÷ 30.", ["One student: 360 ÷ 30 = 12°", "Juice: 14 × 12 = 168°", "Water: 10 × 12 = 120°", "Milk: 6 × 12 = 72°", "Check: 168 + 120 + 72 = 360"]],
  ["80 people chose a fruit: apple 30, banana 34, grape 16. Work out the angles.", [["Apple", 135, DGS], ["Banana", 153, DGS], ["Grape", 72, DGS]], "One person: 360 ÷ 80 = 4.5°.", ["One person: 360 ÷ 80 = 4.5°", "Apple: 30 × 4.5 = 135°", "Banana: 34 × 4.5 = 153°", "Grape: 16 × 4.5 = 72°"]]
];
NOTES.M574.g = [["The angles in a pie chart add up to [?360]°.", "If 20 people are shown, one person is 360 ÷ 20 = [?18]°."], null, "A full turn is 360°."];
NOTES.M165.t = [
  ["What fraction of the pie chart is blue? What percentage is this?", [["Fraction", "3/10"], ["Percentage", 30, { u: "%" }]], "Count the blue sections out of all the sections.", ["3 sections out of 10: {3/10}", "{3/10} = 30%"], { svg: equalPie(["R", "R", "B", "B", "B", "G", "G", "Y", "Y", "Y"], "A pie chart split into 10 equal sections: 2 red, 3 blue, 2 green and 3 yellow.") }],
  ["The pie chart above shows 50 people. How many chose blue?", 15, "Find {3/10} of 50.", ["{3/10} of 50 = 50 ÷ 10 × 3", "= 15 people"], { u: "people" }],
  ["In a pie chart, the sector for swimming is 54° and represents 12 people. How many people are there altogether?", 80, "Find the angle for 1 person first.", ["54° is 12 people, so 1 person is 54 ÷ 12 = 4.5°", "Total: 360 ÷ 4.5 = 80 people"], { u: "people" }]
];
NOTES.M165.g = [["A sector of 90° is [?1/4|a quarter] of the pie chart.", "A sector of 180° is [?1/2|a half] of the pie chart."], null, "Compare the angle with 360°."];
NOTES.M183.t = [
  ["What was the temperature at 10am? At what time was it 18°C?", [["Temperature at 10am", 15, { u: "°C" }], ["Time when it was 18°C", "11am|11 am|11:00|11"]], "Go up from the time, then across. For the second part go across from 18, then down.", ["Up from 10am, across: 15°C", "Across from 18, down: 11am"], { svg: tempB }],
  ["What was the highest temperature, and when was it?", [["Highest temperature", 20, { u: "°C" }], ["Time", "12pm|12 pm|12:00|12|noon|midday"]], "Find the highest point on the graph.", ["The highest point: 20°C at 12pm"], { svg: tempB }],
  ["Using the same graph, how much did the temperature rise between 8am and 11am? How much did it fall between 12pm and 4pm?", [["Rise", 6, { u: "°C" }], ["Fall", 9, { u: "°C" }]], "Read both values, then subtract.", ["Rise: 18 − 12 = 6°C", "Fall: 20 − 11 = 9°C"]],
  ["In how many months did Cafe A sell more than Cafe B?", 4, "Find the months where the solid line is higher.", ["The solid line is higher in Feb, Mar, May and Jun", "4 months"], { svg: twoCafes, u: "months" }]
];
NOTES.M183.g = [["To read a value, go [?up] from the time, then across to the axis."], ["up", "down"]];
NOTES.M648.t = [
  ["Draw a stem-and-leaf diagram for: 34, 21, 45, 38, 27, 23, 41, 36, 29, 45. Write the leaves for each stem, in order.", [["Stem 2", LV("1379")], ["Stem 3", LV("468")], ["Stem 4", LV("155")]], "The stem is the tens digit. Put each row in order.", ["2 | 1 3 7 9", "3 | 4 6 8", "4 | 1 5 5", "Key: 2 | 1 means 21"], { label: "Leaves (like 2 5 8)" }],
  ["Draw a stem-and-leaf diagram for: 3.6, 2.9, 3.1, 2.4, 3.8, 2.7, 4.0. Write the leaves for each stem, in order.", [["Stem 2", LV("479")], ["Stem 3", LV("168")], ["Stem 4", LV("0")]], "Stem: the whole number. Leaf: the tenths.", ["2 | 4 7 9", "3 | 1 6 8", "4 | 0", "Key: 2 | 4 means 2.4"]],
  ["Times in seconds. Boys: 13, 18, 22, 26, 31. Girls: 11, 17, 24, 25, 29, 34. In a back-to-back diagram, which leaves go on the girls' side of stem 2? How many leaves are on the boys' side altogether?", [["Girls, stem 2", LV("459")], ["Boys' leaves altogether", 5]], "Girls' leaves go on the right. Every value has one leaf.", ["Girls, stem 2: 4 5 9", "Boys: 13, 18, 22, 26, 31 is 5 leaves"]]
];
NOTES.M648.g = [["In a stem-and-leaf diagram the [?leaves] must be in order.", "Always include a [?key]."], ["leaves", "key", "stems"]];
NOTES.M210.t = [
  ["How many people are shown in the diagram?", 14, "Count the leaves.", ["4 + 4 + 4 + 2", "= 14 people"], { svg: agesSL, u: "people" }],
  ["How many people are older than 30? How many are younger than 20?", [["Older than 30", 6], ["Younger than 20", 4]], "Older than 30 does not include 30.", ["Older than 30: 31, 33, 33, 38, 42, 45: 6 people", "Younger than 20: 14, 17, 19, 19: 4 people"], { svg: agesSL }],
  ["How many people are aged from 20 to 33?", 7, "From 20 to 33 includes both 20 and 33.", ["20, 22, 25, 26, 31, 33, 33", "= 7 people"], { svg: agesSL, u: "people" }]
];
NOTES.M210.g = [["With the key 3 | 1 means 31, the stem 4 with leaf 5 means [?45]."], null, "The stem is the tens digit."];
NOTES.U854.t = [
  ["What is the modal holiday destination?", "England", "The mode is the biggest sector.", ["The biggest sector is 130°", "Mode = England"], { svg: holidayPie }],
  ["Find the range of the temperatures.", 9, "Range = highest − lowest.", ["Highest: 20°C. Lowest: 11°C", "Range = 20 − 11 = 9°C"], { svg: tempB, u: "°C" }],
  ["Find the mode and the range of the number of books read.", [["Mode", 1, { u: "books" }], ["Range", 4, { u: "books" }]], "The mode is the tallest bar's category, not its height.", ["The tallest bar is at 1: mode = 1 book", "Range: 4 − 0 = 4 books"], { svg: booksChart }],
  ["Find the mode and the range of the ages.", [["Mode(s)", { set: "19, 33" }], ["Range", 31]], "Look for leaves that appear twice in the same row.", ["19 and 33 both appear twice: two modes, 19 and 33", "Range: 45 − 14 = 31"], { svg: agesSL }],
  ["Find the median age.", 25.5, "14 values: the median is halfway between the 7th and 8th.", ["7th = 25, 8th = 26", "Median = (25 + 26) ÷ 2 = 25.5"], { svg: agesSL }],
  ["Find the mean age, to 1 decimal place.", 27.4, "Add all 14 ages, then divide by 14.", ["Total: 14 + 17 + 19 + 19 + 20 + 22 + 25 + 26 + 31 + 33 + 33 + 38 + 42 + 45 = 384", "Mean = 384 ÷ 14 = 27.4 (1 d.p.)"], { svg: agesSL }],
  ["Find the mean number of books read.", 1.5, "Total books ÷ total people.", ["Total books: 0 × 4 + 1 × 7 + 2 × 5 + 3 × 3 + 4 × 1 = 30", "People: 4 + 7 + 5 + 3 + 1 = 20", "Mean = 30 ÷ 20 = 1.5"], { svg: booksChart, u: "books" }]
];
NOTES.U854.g = [["The [?mode] is the value that appears most often.", "The [?range] is the highest value − the lowest value."], ["mode", "range", "median", "mean"]];
NOTES.M140.g = [["On a line graph, each square on an axis must be worth the [?same] amount.", "Plot each point, then join the points with straight [?lines]."], ["same", "lines", "curves"]];
})();
