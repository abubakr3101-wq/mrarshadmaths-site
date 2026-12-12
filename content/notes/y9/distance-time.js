// Year 9 Spring: Distance-time graphs. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { plot } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');

// 24-hour clock labels for an axis in minutes after h0 (h0 may be 16.5 for 16:30).
const clock = h0 => m => { const v = Math.round(h0 * 60 + m); return String(Math.floor(v / 60)).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"); };

// Distance-time grid. o: {x1, y1, xs, ys, gx, gy, ux, uy, xl, yl, x0, xf, dots}. lines: [[pts, label, labelAt, style]]
const DT = (o, lines = [], label, extra) => big(plot({ xmin: o.x0 || 0, xmax: o.x1, ymin: 0, ymax: o.y1, ux: o.ux, uy: o.uy, xstep: o.xs, ystep: o.ys, gx: o.gx, gy: o.gy, xlab: o.xl, ylab: o.yl, zero: true, xfmt: o.xf },
  P => lines.map(([pts, lab, at, st]) => pts.slice(1).map((p, i) => P.seg(...pts[i], ...p, st || {})).join("") + (o.dots ? pts.map(p => P.pt(...p)).join("") : "") + (lab ? P.text(at[0], at[1], lab, { size: 13, b: true }) : "")).join("") + (extra ? extra(P) : ""), label));
// Labels next to points: [[text, x, y, dx, dy]] in graph units.
const labs = arr => P => arr.map(([s, x, y, dx = 0, dy = 0]) => P.text(x + dx, y + dy, s, { size: 13, b: true })).join("");
const ptsTxt = pts => pts.map(p => `(${p[0]}, ${p[1]})`).join(", ");

// ---------- U403 diagrams ----------
const walkPts = [[0, 0], [30, 2], [45, 2], [75, 5], [120, 0]];
const walk = DT({ x1: 120, y1: 6, xs: 15, ys: 1, gx: 5, gy: 0.5, ux: 3.6, uy: 32, xl: "Time (minutes)", yl: "Distance from home (km)" }, [[walkPts]], "Distance-time graph: walks 2 km in 30 minutes, rests for 15 minutes, walks to 5 km at 75 minutes, then returns home at 120 minutes.");
const karaO = { x1: 30, y1: 5, xs: 5, ys: 1, gx: 5, gy: 0.5, ux: 13, uy: 36, xl: "Time (minutes)", yl: "Distance (km)", dots: true };
const kara = DT(karaO, [[[[0, 0], [20, 4]]]], "A straight line from (0, 0) to (20 minutes, 4 km).");
const omarO = { x1: 100, y1: 70, xs: 10, ys: 10, gx: 5, gy: 5, ux: 4.6, uy: 3, xl: "Time", yl: "Distance from home (miles)", xf: clock(10), dots: true };
const omar = DT(omarO, [[[[0, 0], [40, 35], [50, 35]]], [[[50, 35], [90, 60]], "final stage", [52, 52], { dash: "7 5" }]], "Omar's journey: 10:00 to 10:40, 0 to 35 miles; stops until 10:50; the final stage (dashed) goes to 60 miles at 11:30.");
const niaO = { x1: 50, y1: 10, xs: 5, ys: 1, gx: 5, gy: 0.5, ux: 8.6, uy: 22, xl: "Time (minutes)", yl: "Distance (km)", dots: true };
const nia = DT(niaO, [[[[0, 0], [20, 5], [30, 5]]], [[[30, 5], [45, 9]], null, null, { dash: "7 5" }]], "Nia's ride: (0, 0) to (20, 5), rest to (30, 5), final stage dashed to (45, 9).");
const ivanO = { x1: 60, y1: 4, xs: 5, ys: 0.5, gx: 5, gy: 0.25, ux: 7.2, uy: 52, xl: "Time (minutes)", yl: "Distance from home (km)", dots: true };
const ivan = DT(ivanO, [[[[0, 0], [25, 2], [40, 2], [60, 3.5]]]], "Ivan's walk: (0, 0), (25, 2), (40, 2), (60, 3.5).");
const shopO = { x1: 90, y1: 7, xs: 10, ys: 1, gx: 5, gy: 0.5, ux: 5, uy: 26, xl: "Time", yl: "Distance from home (miles)", xf: clock(9), dots: true };
const shop = DT(shopO, [[[[0, 0], [20, 6], [50, 6], [80, 0]]]], "Trip to the shop: 09:00 at home, 09:20 at the shop 6 miles away, leaves at 09:50, home at 10:20.");
const cinO = { x1: 150, y1: 12, xs: 30, ys: 2, gx: 10, gy: 1, ux: 3, uy: 16, xl: "Time", yl: "Distance from home (miles)", xf: clock(14), dots: true };
const cin = DT(cinO, [[[[0, 0], [30, 10], [120, 10], [140, 0]]]], "Trip to the cinema: 14:00 at home, 14:30 at the cinema 10 miles away, leaves at 16:00, home at 16:20.");

// ---------- U403 sheet ----------
const tomO = { x1: 50, y1: 10, xs: 10, ys: 2, gx: 5, gy: 1, ux: 7, uy: 18, xl: "Time (minutes)", yl: "Distance (km)" };
const priyaO = { x1: 30, y1: 800, xs: 5, ys: 100, gx: 5, gy: 50, ux: 11, uy: 0.22, xl: "Time (minutes)", yl: "Distance (m)" };
const amirO = { x1: 150, y1: 80, xs: 30, ys: 10, gx: 5, gy: 5, ux: 3, uy: 2.8, xl: "Time", yl: "Distance from home (miles)", xf: clock(11) };
const amirFirst = [[0, 0], [60, 40], [75, 40]];
const zackO = { x1: 60, y1: 16, xs: 5, ys: 2, gx: 5, gy: 1, ux: 7.4, uy: 14, xl: "Time (minutes)", yl: "Distance (km)" };
const graceO = { x1: 150, y1: 6, xs: 10, ys: 1, gx: 5, gy: 0.5, ux: 3, uy: 30, xl: "Time (minutes)", yl: "Distance from home (km)" };
const hassanO = { x1: 150, y1: 14, xs: 30, ys: 2, gx: 5, gy: 1, ux: 3, uy: 16, xl: "Time", yl: "Distance from home (miles)", xf: clock(10) };
const meiO = { x1: 140, y1: 5, xs: 20, ys: 1, gx: 5, gy: 0.5, ux: 3.2, uy: 34, xl: "Time", yl: "Distance from home (miles)", xf: clock(16.5) };
const joO = { x1: 90, y1: 6, xs: 15, ys: 1, gx: 5, gy: 0.5, ux: 4.8, uy: 30, xl: "Time", yl: "Distance from Jo's home (km)", xf: clock(9) };
const lenaO = { x1: 180, y1: 35, xs: 30, ys: 5, gx: 10, gy: 5, ux: 2.6, uy: 7, xl: "Time", yl: "Distance from home (km)", xf: clock(13) };
const lenaFirst = [[0, 0], [30, 30], [120, 30]];

NOTES.U403 = {
  notes: [
    { h: "What a distance-time graph shows" },
    { p: "Time goes along the bottom. **Distance from the start** goes up the side. Each point tells you where someone is at that moment." },
    { svg: walk, cap: "Walks 2 km in 30 minutes, rests for 15 minutes, walks on to 5 km, then goes home." },
    { list: ["A line going **up** means moving away from the start.", "A **flat** line means stopped: time passes but distance doesn't change.", "A line going **down** means coming back towards the start.", "A **constant speed** gives a **straight** line."] },
    { h: "1. A journey in one stage" },
    { ex: { q: "Kara runs 4 km at a constant speed in 20 minutes. Draw the distance-time graph.", svg: kara, w: ["At the start: 0 minutes, 0 km. Plot (0, 0)", "At the end: 20 minutes, 4 km. Plot (20, 4)", "The speed is constant, so join them with a **straight line**"] } },
    { h: "2. Completing the final stage" },
    { ex: { q: "Omar drives from home to the coast, 60 miles away. The graph shows the first part and a stop. He then drives at a steady speed and reaches the coast at 11:30. Complete the graph.", svg: omar, w: ["The stop ends at (10:50, 35 miles)", "He arrives at 11:30, 60 miles from home: plot (11:30, 60)", "Join the two points with a straight line"] } },
    { h: "3. Completing the final stage over a number of minutes" },
    { ex: { q: "Nia cycles 9 km. She cycles the first 5 km in 20 minutes, then rests for 10 minutes. She then cycles the rest of the way in 15 minutes. Find the final point.", svg: nia, w: ["The rest ends at 20 + 10 = 30 minutes", "The final stage ends at 30 + 15 = 45 minutes", "She has then gone the full 9 km: plot **(45, 9)**"] } },
    { h: "4. A journey in several stages" },
    { p: "Keep a **running total**: add each time on to the time so far, and each distance on to the distance so far." },
    { ex: { q: "Ivan walks 2 km in 25 minutes. He rests for 15 minutes, then walks another 1.5 km in 20 minutes. Draw the graph.", table: { head: ["Stage", "Time from start", "Distance from home"], rows: [["Walks 2 km in 25 minutes", "25 minutes", "2 km"], ["Rests for 15 minutes", "25 + 15 = 40 minutes", "2 km"], ["Walks 1.5 km in 20 minutes", "40 + 20 = 60 minutes", "2 + 1.5 = 3.5 km"]] }, svg: ivan } },
    { h: "5. Returning to the start: given the times" },
    { ex: { q: "Jade leaves home at 09:00 and travels at a constant speed to a shop 6 miles away. She arrives at 09:20 and stays until 09:50. She travels home and arrives at 10:20. Draw the graph.", svg: shop, w: ["Plot (09:00, 0), (09:20, 6), (09:50, 6)", "Home means 0 miles: plot (10:20, 0)", "Join the points in order"] } },
    { h: "6. Returning to the start: given the durations" },
    { ex: { q: "Sami leaves home at 14:00 and arrives at a cinema 10 miles away at 14:30. He stays for 1 hour 30 minutes, then travels home in 20 minutes. Draw the graph.", svg: cin, w: ["He leaves the cinema at 14:30 + 1 hour 30 minutes = 16:00", "He gets home at 16:00 + 20 minutes = 16:20", "Plot (14:00, 0), (14:30, 10), (16:00, 10), (16:20, 0)"] } },
    { tip: "Distance is measured from the start, so on the way back the line comes down, and it reaches 0 when the person gets home. Check the scale on each axis before you plot." }
  ],
  sheet: {
    title: "Plotting Distance-time Graphs",
    intro: "Use a ruler. Plot the end of each stage first, then join the points in order.",
    toolkit: ["Up = moving away      Flat = stopped      Down = coming back", "Constant speed = straight line"],
    sections: [
      { name: "Section A – One stage", note: "Each journey is at a constant speed. Draw its graph.", qs: [
        { q: "Tom ran 8 km in 40 minutes.", svg: DT(tomO), a: "Line from (0, 0) to (40, 8)", asvg: DT({ ...tomO, dots: true }, [[[[0, 0], [40, 8]]]], "Line from (0, 0) to (40 minutes, 8 km).") },
        { q: "Priya swam 750 m in 25 minutes.", svg: DT(priyaO), a: "Line from (0, 0) to (25, 750)", asvg: DT({ ...priyaO, dots: true }, [[[[0, 0], [25, 750]]]], "Line from (0, 0) to (25 minutes, 750 m).") }
      ] },
      { name: "Section B – Complete the final stage", qs: [
        { q: "Amir drove from home to an airport 70 miles away. The first part of his journey and a stop at a service station are shown. He then drove at a steady speed and reached the airport at 13:15. Complete the graph.", svg: DT(amirO, [[amirFirst]], "Amir's journey so far: 11:00 to 12:00, 0 to 40 miles, then a stop until 12:15."), a: "Line from (12:15, 40) to (13:15, 70)", asvg: DT({ ...amirO, dots: true }, [[[...amirFirst, [135, 70]]]], "Amir's completed journey ending at (13:15, 70 miles).") },
        { q: "Zack cycled 14 km. He cycled the first 8 km in 25 minutes, then rested for 10 minutes. He cycled the rest of the way in 20 minutes at a constant speed. Complete the graph.", svg: DT(zackO, [[[[0, 0], [25, 8], [35, 8]]]], "Zack's ride so far: (0, 0) to (25, 8), then flat to (35, 8)."), a: "Line from (35, 8) to (55, 14)", w: ["The rest ends at 35 minutes", "35 + 20 = 55 minutes, and he has gone 14 km"], asvg: DT({ ...zackO, dots: true }, [[[[0, 0], [25, 8], [35, 8], [55, 14]]]], "Zack's completed ride ending at (55, 14).") }
      ] },
      { name: "Section C – Complete the table", note: "Grace walks 3 km from home in 40 minutes. She rests for 15 minutes, then walks another 2 km in 25 minutes. She then walks straight home in 1 hour.", table: { head: ["Stage", "Time from start", "Distance from home"], rows: [
        { cells: ["Walks 3 km in 40 minutes", null, null], ans: [null, "40 minutes", "3 km"] },
        { cells: ["Rests for 15 minutes", null, null], ans: [null, "55 minutes", "3 km"] },
        { cells: ["Walks 2 km in 25 minutes", null, null], ans: [null, "80 minutes", "5 km"] },
        { cells: ["Walks home in 1 hour", null, null], ans: [null, "140 minutes", "0 km"] }
      ] } },
      { name: "Section D – Draw the graph", qs: [
        { q: "Draw Grace's walk from Section C.", svg: DT(graceO), a: "Points (0, 0), (40, 3), (55, 3), (80, 5), (140, 0)", asvg: DT({ ...graceO, dots: true }, [[[[0, 0], [40, 3], [55, 3], [80, 5], [140, 0]]]], "Grace's walk: (0, 0), (40, 3), (55, 3), (80, 5), (140, 0).") },
        { q: "Hassan leaves home at 10:00 and travels at a constant speed to a sports centre 12 miles away. He arrives at 10:30 and stays until 11:45. He then travels home at a constant speed and arrives at 12:15.", svg: DT(hassanO), a: "Points (10:00, 0), (10:30, 12), (11:45, 12), (12:15, 0)", asvg: DT({ ...hassanO, dots: true }, [[[[0, 0], [30, 12], [105, 12], [135, 0]]]], "Hassan's journey: 10:00 at home, 10:30 at 12 miles, 11:45 leaves, 12:15 home.") },
        { q: "Mei leaves home at 16:30 and travels at a constant speed to a library 4 miles away, arriving at 16:50. She stays for 45 minutes, then walks home at a constant speed in 1 hour 5 minutes.", svg: DT(meiO), a: "Points (16:30, 0), (16:50, 4), (17:35, 4), (18:40, 0)", w: ["She leaves the library at 16:50 + 45 minutes = 17:35", "She gets home at 17:35 + 1 hour 5 minutes = 18:40"], asvg: DT({ ...meiO, dots: true }, [[[[0, 0], [20, 4], [65, 4], [130, 0]]]], "Mei's journey: 16:30 at home, 16:50 at 4 miles, 17:35 leaves, 18:40 home.") }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake.", qs: [
        { q: "Ella walks 3 km in 30 minutes, then another 2 km in 20 minutes. Where does the second walk end?", lines: ["I plotted the point (20 minutes, 2 km)."], a: "(50 minutes, 5 km)", w: ["Time and distance are measured from the start, so add them on: 30 + 20 and 3 + 2"] },
        { q: "Mia showed a 10-minute rest on her graph.", lines: ["I drew a vertical line going up."], a: "A rest is a horizontal line", w: ["During a rest time passes but the distance stays the same"] },
        { q: "Leo arrives at the park at 11:20 and stays for 40 minutes.", lines: ["I drew the flat line from 11:20 to 11:40."], a: "The flat line should end at 12:00", w: ["11:20 + 40 minutes = 12:00"] }
      ] }
    ],
    ext: { qs: [
      { q: "Jo leaves home at 09:00 and walks at a constant speed to town, 6 km away, arriving at 10:30. Kim leaves town at 09:30 and cycles along the same road towards Jo's home at a constant speed, arriving at 10:00. Draw both journeys. At what time do they pass each other, and how far from Jo's home are they?", svg: DT(joO), a: "09:45, 3 km from Jo's home", w: ["Jo: (09:00, 0) to (10:30, 6)", "Kim: (09:30, 6) to (10:00, 0)", "The lines cross at (09:45, 3)"], asvg: DT(joO, [[[[0, 0], [90, 6]], "Jo", [84, 5.2]], [[[30, 6], [60, 0]], "Kim", [22, 5.5]]], "Jo's line from (09:00, 0) to (10:30, 6). Kim's line from (09:30, 6) to (10:00, 0). They cross at (09:45, 3).", P => P.pt(45, 3)) },
      { q: "Lena drives to her gran's house, 30 km away, and stays there. The graph shows this. She leaves at 15:00 and drives home at the same speed as on the way there, but stops for 10 minutes at a shop 10 km from home. Complete the graph. At what time does she get home?", svg: DT(lenaO, [[lenaFirst]], "Lena's journey so far: 13:00 to 13:30, 0 to 30 km, then flat until 15:00."), a: "15:40", w: ["Speed on the way there: 30 km in 30 minutes, so 1 km every minute", "Gran's to the shop: 20 km takes 20 minutes, so (15:20, 10)", "Stop until 15:30, then 10 km takes 10 minutes: (15:40, 0)"], asvg: DT({ ...lenaO, dots: true }, [[[...lenaFirst, [140, 10], [150, 10], [160, 0]]]], "Lena's completed journey: (15:00, 30), (15:20, 10), (15:30, 10), (15:40, 0).") }
    ] }
  }
};

// ---------- U914 diagrams ----------
const boatO = { x1: 50, y1: 32, xs: 5, ys: 4, gx: 5, gy: 2, ux: 8.4, uy: 7, xl: "Time (minutes)", yl: "Distance (km)" };
const boat = DT(boatO, [[[[0, 0], [15, 12], [25, 12], [45, 30]]]], "A speedboat: (0, 0) to (15, 12), flat to (25, 12), then up to (45, 30).",
  P => P.seg(10, 0, 10, 8, { dash: "5 4", w: 1.5 }) + P.seg(10, 8, 0, 8, { dash: "5 4", w: 1.5 }) + P.pt(10, 8));
const trainO = { x1: 120, y1: 45, xs: 20, ys: 5, gx: 10, gy: 5, ux: 3.9, uy: 5.2, xl: "Time", yl: "Distance from Oakley (miles)", xf: clock(10) };
const train = DT(trainO, [[[[0, 0], [30, 25], [40, 25], [60, 40], [80, 40], [120, 0]]]], "A train from Oakley to Fenton and back: 10:00 at 0, 10:30 at 25 miles, stops until 10:40, 11:00 at 40 miles (Fenton), stops until 11:20, back at Oakley at 12:00.");
const snailO = { x1: 40, y1: 350, xs: 5, ys: 50, gx: 5, gy: 25, ux: 10.4, uy: 0.6, xl: "Time (minutes)", yl: "Distance (cm)" };
const snail = DT(snailO, [[[[0, 0], [40, 320]], "A", [36, 330]], [[[10, 0], [40, 240]], "B", [38.5, 205]]], "Two snails. A goes from (0, 0) to (40, 320). B starts at 10 minutes and goes from (10, 0) to (40, 240).",
  P => P.seg(30, 0, 30, 240, { dash: "5 4", w: 1.5 }) + P.pt(30, 240) + P.pt(30, 160));
const zaraO = { x1: 45, y1: 4, xs: 5, ys: 0.5, gx: 5, gy: 0.5, ux: 9, uy: 44, xl: "Time (minutes)", yl: "Distance from home (km)", dots: true };
const zara = DT(zaraO, [[[[0, 0], [15, 3], [25, 3], [40, 1]]]], "Zara: home (0, 0), shop at (15, 3), leaves at (25, 3), friend's house at (40, 1).", labs([["shop", 20, 3, 0, 0.25], ["friend's", 40, 1, 0, -0.35]]));

// ---------- U914 sheet ----------
const raviO = { x1: 80, y1: 24, xs: 10, ys: 2, gx: 5, gy: 1, ux: 5.6, uy: 9, xl: "Time (minutes)", yl: "Distance (km)" };
const ravi = DT(raviO, [[[[0, 0], [30, 10], [40, 10], [70, 22]]]], "Ravi's ride: (0, 0) to (30, 10), flat to (40, 10), then up to (70, 22).");
const coachO = { x1: 270, y1: 110, xs: 30, ys: 10, gx: 10, gy: 10, ux: 1.75, uy: 2.2, xl: "Time", yl: "Distance from school (km)", xf: clock(8) };
const coach = DT(coachO, [[[[0, 0], [60, 60], [80, 60], [120, 100], [180, 100], [270, 0]]]], "A coach trip from school: 08:00 at 0 km, 09:00 at 60 km, stops until 09:20, 10:00 at 100 km (the zoo), stays until 11:00, back at school at 12:30.");
const bikesO = { x1: 60, y1: 20, xs: 10, ys: 2, gx: 5, gy: 1, ux: 7.4, uy: 11, xl: "Time (minutes)", yl: "Distance (km)" };
const bikes = DT(bikesO, [[[[0, 0], [60, 18]], "P", [56, 18.8]], [[[10, 0], [50, 20]], "Q", [46, 19.8]]], "Two cyclists. P goes from (0, 0) to (60, 18). Q starts at 10 minutes and goes from (10, 0) to (50, 20).");
const owenO = { x1: 60, y1: 5, xs: 10, ys: 1, gx: 5, gy: 0.5, ux: 7.4, uy: 36, xl: "Time (minutes)", yl: "Distance from home (km)" };
const owen = DT(owenO, [[[[0, 0], [20, 4], [30, 4], [50, 1.5]]]], "Owen: home at (0, 0), shop at (20, 4), leaves at (30, 4), friend's house at (50, 1.5).", labs([["shop", 25, 4, 0, 0.3], ["friend's house", 50, 1.5, 0, -0.4]]));
const meetO = { x1: 120, y1: 12, xs: 10, ys: 2, gx: 5, gy: 1, ux: 3.6, uy: 18, xl: "Time (minutes)", yl: "Distance from Ann's home (km)" };
const meet = ans => DT(meetO, [[[[0, 0], [120, 12]], "Ann", [110, 12.6]], [[[30, 12], [70, 0]], "Ben", [36, 12.6]]], "Ann walks from home to town, 12 km in 120 minutes. Ben leaves town at 30 minutes and cycles to Ann's home, arriving at 70 minutes." + (ans ? " They cross at about 52.5 minutes, 5.25 km from Ann's home." : ""),
  ans ? P => P.seg(52.5, 0, 52.5, 5.25, { dash: "5 4", w: 1.5 }) + P.pt(52.5, 5.25) : null);
const droneO = { x1: 20, y1: 1200, xs: 2, ys: 200, gx: 1, gy: 50, ux: 22, uy: 0.19, xl: "Time (minutes)", yl: "Distance from base (m)" };
const drone = DT(droneO, [[[[0, 0], [4, 600], [6, 600], [9, 1050], [10, 1050], [14, 450], [16, 450], [20, 150]]]], "A drone: (0, 0) to (4, 600), hovers to (6, 600), up to (9, 1050), hovers to (10, 1050), back to (14, 450), hovers to (16, 450), then to (20, 150).");

NOTES.U914 = {
  notes: [
    { h: "1. Reading distance and time" },
    { p: "Go **up** from the time to the line, then **across** to read the distance. To find a time, go across from the distance, then down." },
    { ex: { q: "The graph shows a speedboat's journey. (a) How far had it travelled after 10 minutes? (b) How long did it take to travel the first 12 km?", svg: boat, w: ["(a) Up from 10 minutes, across to **8 km**", "(b) Across from 12 km, down to **15 minutes**"] } },
    { h: "2. Distance between two times" },
    { p: "Read the distance at each time and **subtract**." },
    { svg: train, cap: "A train goes from Oakley to Fenton and back." },
    { ex: { q: "How far did the train travel between 10:40 and 11:00?", w: ["At 10:40: 25 miles. At 11:00: 40 miles", "40 − 25 **= 15 miles**"] } },
    { h: "3. How long a stop lasts" },
    { ex: { q: "How long did the train stop for the first time?", w: ["The flat line goes from 10:30 to 10:40", "**10 minutes**"] } },
    { h: "4. Distance to the destination and the total distance" },
    { ex: { q: "(a) How far is Fenton from Oakley? (b) How far did the train travel in total?", w: ["(a) The highest point is 40 miles: **40 miles**", "(b) 40 miles there and 40 miles back: **80 miles**"] } },
    { h: "5. Two journeys on the same axes" },
    { ex: { q: "Two snails crawl in the same direction along a wall. How far apart are they after 30 minutes?", svg: snail, w: ["At 30 minutes: A is at 240 cm, B is at 160 cm", "240 − 160 **= 80 cm**"] } },
    { h: "6. Total distance when the return is not complete" },
    { ex: { q: "Zara walks from home to a shop, then to her friend's house. How far does she walk altogether?", svg: zara, w: ["Home to the shop: 3 km", "Shop to friend's: from 3 km down to 1 km is 2 km", "3 + 2 **= 5 km**"] } },
    { h: "7. Total time stopped" },
    { ex: { q: "For how long altogether was the train stopped?", w: ["10:30 to 10:40 is 10 minutes", "11:00 to 11:20 is 20 minutes", "10 + 20 **= 30 minutes**"] } },
    { tip: "The furthest point from the start is the highest point on the graph, not the last point. Count every part of the journey for the total distance: going up and coming down both count." }
  ],
  sheet: {
    title: "Interpreting Distance-time Graphs",
    intro: "Check the scale on each axis before you read a value.",
    toolkit: ["Flat = stopped      Down = going back", "Distance travelled between two times = later reading − earlier reading"],
    sections: [
      { name: "Section A – Reading values", note: "The graph shows Ravi's bike ride.", qs: [
        { q: "How far had Ravi travelled after 15 minutes?", svg: ravi, a: "5 km" },
        { q: "How long did it take him to travel the first 16 km?", a: "55 minutes", w: ["Across from 16 km, down to 55 minutes"] },
        { q: "How long did he stop for?", a: "10 minutes", w: ["Flat from 30 to 40 minutes"] }
      ] },
      { name: "Section B – A coach trip", note: "The graph shows a coach trip from school to a zoo and back.", qs: [
        { q: "How far did the coach travel between 08:30 and 09:00?", svg: coach, a: "30 km", w: ["60 − 30"] },
        { q: "How far did the coach travel between 09:20 and 10:00?", a: "40 km", w: ["100 − 60"] },
        { q: "How long did the coach stop for on the way to the zoo?", a: "20 minutes", w: ["09:00 to 09:20"] },
        { q: "How far is the zoo from the school?", a: "100 km" },
        { q: "How far did the coach travel in total?", a: "200 km", w: ["100 km there and 100 km back"] },
        { q: "How long was the coach not moving altogether?", a: "80 minutes", w: ["20 minutes + 60 minutes"] }
      ] },
      { name: "Section C – Two journeys", note: "Two cyclists, P and Q, ride the same way along a path from the same start.", qs: [
        { q: "How far apart are they after 40 minutes?", svg: bikes, a: "3 km", w: ["P is at 12 km, Q is at 15 km", "15 − 12"] },
        { q: "Who is ahead after 20 minutes, and by how much?", a: "P, by 1 km", w: ["P is at 6 km, Q is at 5 km"] },
        { q: "After how many minutes does Q overtake P?", a: "25 minutes", w: ["Where the lines cross"] }
      ] },
      { name: "Section D – Not back home", note: "Owen walks from home to the shop, then on to his friend's house.", qs: [
        { q: "How far is the shop from Owen's home?", svg: owen, a: "4 km" },
        { q: "How far is his friend's house from his home?", a: "1.5 km" },
        { q: "How far does Owen walk altogether?", a: "6.5 km", w: ["Home to shop: 4 km", "Shop to friend's: 4 − 1.5 = 2.5 km", "4 + 2.5"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "How far did the coach in Section B travel between 09:20 and 10:00?", lines: ["The line reaches 100 km, so 100 km."], a: "40 km", w: ["Subtract the reading at 09:20: 100 − 60"] },
        { q: "How far did the coach in Section B travel in total?", lines: ["The furthest it got was 100 km, so 100 km."], a: "200 km", w: ["It also travelled 100 km back"] },
        { q: "How far did Owen walk altogether?", lines: ["He finished 1.5 km from home, so 1.5 km."], a: "6.5 km", w: ["Add every part: 4 km out, then 2.5 km back towards home"] }
      ] }
    ],
    ext: { qs: [
      { q: "Ann walks from home to town, 12 km away. Ben leaves town later and cycles along the same road to Ann's home. (a) Use the graph to estimate when and where they pass each other. (b) How far apart are they after 40 minutes?", svg: meet(false), a: "(a) About 52.5 minutes, 5.25 km from Ann's home  (b) 5 km", asvg: meet(true), w: ["(a) Read off where the lines cross", "(b) At 40 minutes Ann is at 4 km and Ben is at 9 km: 9 − 4"] },
      { q: "The graph shows a delivery drone's flight. (a) How far did the drone fly altogether? (b) For how many minutes was it hovering (not moving)? (c) For what fraction of the 20 minutes was it moving?", svg: drone, a: "(a) 1950 m  (b) 5 minutes  (c) {3/4}", w: ["(a) Out: 600 + 450 = 1050 m. Back: 1050 − 150 = 900 m. 1050 + 900", "(b) 2 + 1 + 2 = 5 minutes", "(c) Moving for 15 of the 20 minutes: {15/20} = {3/4}"] }
    ] }
  }
};

// ---------- U462 diagrams ----------
const balloonO = { x1: 40, y1: 1000, xs: 5, ys: 100, gx: 5, gy: 50, ux: 11, uy: 0.24, xl: "Time (minutes)", yl: "Distance (m)" };
const balloon = DT(balloonO, [[[[0, 0], [10, 300], [15, 300], [30, 600], [35, 900]]]], "A balloon: section A from (0, 0) to (10, 300), B flat to (15, 300), C up to (30, 600), D up to (35, 900).",
  labs([["A", 4, 200], ["B", 12.5, 350], ["C", 21, 520], ["D", 31, 800]]));
const runO = { x1: 50, y1: 250, xs: 10, ys: 50, gx: 5, gy: 25, ux: 8.6, uy: 0.9, xl: "Time (seconds)", yl: "Distance (m)" };
const run = DT(runO, [[[[0, 0], [40, 200]]]], "Part of a run: a straight line from (0, 0) to (40 seconds, 200 m).");
const vanO = { x1: 210, y1: 200, xs: 30, ys: 20, gx: 15, gy: 10, ux: 2.2, uy: 1.2, xl: "Time", yl: "Distance (km)", xf: clock(13) };
const van = DT(vanO, [[[[0, 0], [60, 40], [90, 40], [210, 190]]]], "A van: 13:00 at 0 km, 14:00 at 40 km, stops until 14:30, then 16:30 at 190 km.");
const kofiO = { x1: 4.5, y1: 150, xs: 0.5, ys: 10, gx: 0.25, gy: 10, ux: 100, uy: 1.8, xl: "Time (hours)", yl: "Distance (miles)" };
const kofi = DT(kofiO, [[[[0, 0], [1, 50], [1.5, 50], [3.5, 130], [4, 130]]]], "A car: (0, 0) to (1, 50), flat to (1.5, 50), up to (3.5, 130), flat to (4, 130).");
const kartO = { x1: 35, y1: 300, xs: 5, ys: 40, gx: 5, gy: 20, ux: 13, uy: 0.8, xl: "Time (seconds)", yl: "Distance (m)" };
const kart = DT(kartO, [[[[0, 0], [10, 40], [30, 280]]]], "A go-kart: (0, 0) to (10, 40), then up to (30, 280).",
  P => P.pt(5, 20) + P.pt(25, 220) + P.seg(5, 0, 5, 20, { dash: "5 4", w: 1.5 }) + P.seg(25, 0, 25, 220, { dash: "5 4", w: 1.5 }));
const backO = { x1: 60, y1: 20, xs: 10, ys: 2, gx: 5, gy: 1, ux: 7.4, uy: 12, xl: "Time (minutes)", yl: "Distance from start (miles)" };
const back = DT(backO, [[[[10, 18], [55, 0]]]], "Part of a journey back to the start: a line from (10 minutes, 18 miles) down to (55 minutes, 0).");
const swimO = { x1: 110, y1: 70, xs: 10, ys: 10, gx: 5, gy: 5, ux: 4.2, uy: 3.2, xl: "Time (seconds)", yl: "Distance (m)" };
const swim = DT(swimO, [[[[0, 0], [50, 60], [60, 60], [100, 0]]]], "A swim across a pool and back: (0, 0) to (50, 60), rest to (60, 60), back to (100, 0).");

// ---------- U462 sheet ----------
const flyO = { x1: 15, y1: 800, xs: 1, ys: 100, gx: 1, gy: 50, ux: 30, uy: 0.28, xl: "Time (minutes)", yl: "Distance (m)" };
const fly = DT(flyO, [[[[0, 0], [4, 200], [6, 200], [8, 400], [14, 700]]]], "A drone: P from (0, 0) to (4, 200), Q flat to (6, 200), R up to (8, 400), S up to (14, 700).",
  labs([["P", 1.6, 170], ["Q", 5, 240], ["R", 6.6, 340], ["S", 10.6, 600]]));
const sprintO = { x1: 60, y1: 350, xs: 10, ys: 50, gx: 5, gy: 25, ux: 6, uy: 0.6, xl: "Time (seconds)", yl: "Distance (m)" };
const sprint = DT(sprintO, [[[[0, 0], [50, 300]]]], "A runner: a straight line from (0, 0) to (50 seconds, 300 m).");
const rideO = { x1: 40, y1: 10, xs: 10, ys: 2, gx: 5, gy: 1, ux: 9, uy: 18, xl: "Time (minutes)", yl: "Distance (km)" };
const ride = DT(rideO, [[[[0, 0], [30, 9]]]], "A cyclist: a straight line from (0, 0) to (30 minutes, 9 km).");
const lorryO = { x1: 240, y1: 280, xs: 30, ys: 40, gx: 15, gy: 10, ux: 1.9, uy: 0.8, xl: "Time", yl: "Distance (km)", xf: clock(12) };
const lorry = DT(lorryO, [[[[0, 0], [60, 70], [90, 70], [210, 250], [240, 250]]]], "A lorry: 12:00 at 0 km, 13:00 at 70 km, stops until 13:30, 15:30 at 250 km, stops until 16:00.");
const kofi2O = { x1: 4.5, y1: 180, xs: 0.5, ys: 20, gx: 0.25, gy: 10, ux: 100, uy: 1.3, xl: "Time (hours)", yl: "Distance (miles)" };
const kofi2 = DT(kofi2O, [[[[0, 0], [1, 60], [1.5, 60], [4, 160]]]], "Kofi's drive: (0, 0) to (1, 60), flat to (1.5, 60), up to (4, 160).");
const kart2O = { x1: 35, y1: 400, xs: 5, ys: 50, gx: 5, gy: 25, ux: 13, uy: 0.6, xl: "Time (seconds)", yl: "Distance (m)" };
const kart2 = DT(kart2O, [[[[0, 0], [10, 50], [30, 350]]]], "A go-kart: (0, 0) to (10, 50), then up to (30, 350).");
const busO = { x1: 70, y1: 35, xs: 10, ys: 5, gx: 5, gy: 5, ux: 6.2, uy: 6, xl: "Time (minutes)", yl: "Distance from depot (km)" };
const bus = DT(busO, [[[[20, 30], [65, 0]]]], "Part of a bus journey back to the depot: from (20 minutes, 30 km) down to (65 minutes, 0).");
const lakeO = { x1: 80, y1: 60, xs: 10, ys: 10, gx: 5, gy: 5, ux: 5.6, uy: 3.6, xl: "Time (seconds)", yl: "Distance (m)" };
const lake = DT(lakeO, [[[[0, 0], [40, 50], [50, 50], [75, 0]]]], "A swim across a pond and back: (0, 0) to (40, 50), rest to (50, 50), back to (75, 0).");
const avgO = { x1: 160, y1: 18, xs: 20, ys: 3, gx: 10, gy: 1, ux: 2.9, uy: 13, xl: "Time (minutes)", yl: "Distance from home (km)" };
const avgFirst = [[0, 0], [50, 15], [70, 15]];
const gradO = { x1: 40, y1: 12, xs: 4, ys: 1, gx: 2, gy: 1, ux: 11, uy: 16, xl: "Time (minutes)", yl: "Distance (km)", dots: true };
const grad = DT(gradO, [[[[12, 3], [32, 11]]]], "A line from (12 minutes, 3 km) to (32 minutes, 11 km).");

NOTES.U462 = {
  notes: [
    { h: "1. Fastest and at rest" },
    { list: ["The **steeper** the line, the **faster** the speed.", "A **flat** line means **at rest**: the speed is 0."] },
    { ex: { q: "The graph shows a balloon's journey. In which section was it (a) fastest (b) at rest?", svg: balloon, w: ["(a) D is the steepest: **D**", "(b) B is flat: **B**"] } },
    { h: "2. Speed for one stage" },
    { key: ["Speed = {distance travelled/time taken}"] },
    { ex: { q: "The graph shows part of Ben's run. Calculate his speed.", svg: run, w: ["Distance: 200 m. Time: 40 seconds", "200 ÷ 40 **= 5 m/s**"] } },
    { h: "3. Times shown on a 24-hour clock" },
    { ex: { q: "Calculate the speed of the van between 14:30 and 16:30.", svg: van, w: ["Distance: 190 − 40 = 150 km", "Time: 14:30 to 16:30 = 2 hours", "150 ÷ 2 **= 75 km/h**"] } },
    { h: "4. Speed between two distances" },
    { ex: { q: "Calculate the speed of the car from 50 to 130 miles into its journey.", svg: kofi, w: ["Find the times: 50 miles at 1.5 hours (when it sets off again), 130 miles at 3.5 hours", "Distance: 130 − 50 = 80 miles. Time: 2 hours", "80 ÷ 2 **= 40 mph**"] } },
    { h: "5. Average speed over two stages" },
    { p: "Use the total distance and the total time between the two readings, even if the line changes steepness." },
    { ex: { q: "Calculate the average speed of the go-kart between 5 and 25 seconds.", svg: kart, w: ["At 5 seconds: 20 m. At 25 seconds: 220 m", "Distance: 220 − 20 = 200 m. Time: 20 seconds", "200 ÷ 20 **= 10 m/s**"] } },
    { h: "6. Speed on a return journey" },
    { p: "When the line comes **down**, the distance travelled is the drop in the line. Speed is always positive." },
    { ex: { q: "The graph shows part of a jeep's journey back to the start of a trail. Calculate its speed in mph.", svg: back, w: ["Distance: 18 miles. Time: 55 − 10 = 45 minutes = 0.75 hours", "18 ÷ 0.75 **= 24 mph**"] } },
    { h: "7. The fastest stage of a journey that returns" },
    { ex: { q: "Annika swam across a pool and back. What was her fastest speed?", svg: swim, w: ["Across: 60 m in 50 seconds = 1.2 m/s", "Back: 60 m in 40 seconds = 1.5 m/s", "Fastest **= 1.5 m/s** (the steeper line)"] } },
    { tip: "Use the **change** in distance, not the reading at the end. If the time is in minutes and you want km/h or mph, change it into hours first." }
  ],
  sheet: {
    title: "Speed from a Distance-time Graph",
    intro: "Show the distance and the time you used for each speed. Include units.",
    toolkit: ["Speed = distance ÷ time", "Steeper = faster      Flat = at rest", "Minutes → hours: ÷ 60"],
    sections: [
      { name: "Section A – Fastest and at rest", note: "The graph shows a drone's flight.", qs: [
        { q: "In which section was the drone travelling fastest?", svg: fly, a: "R", w: ["R is the steepest"] },
        { q: "In which section was the drone at rest?", a: "Q" },
        { q: "In which two sections was the speed the same?", a: "P and S", w: ["P: 200 m in 4 minutes = 50 m/min", "S: 300 m in 6 minutes = 50 m/min"] }
      ] },
      { name: "Section B – One stage", qs: [
        { q: "Calculate the runner's speed in m/s.", svg: sprint, a: "6 m/s", w: ["300 ÷ 50"] },
        { q: "Calculate the cyclist's speed in km/h.", svg: ride, a: "18 km/h", w: ["30 minutes = 0.5 hours", "9 ÷ 0.5"] }
      ] },
      { name: "Section C – 24-hour clock", note: "The graph shows a lorry's journey.", qs: [
        { q: "Calculate the speed of the lorry between 12:00 and 13:00.", svg: lorry, a: "70 km/h" },
        { q: "Calculate the speed of the lorry between 13:30 and 15:30.", a: "90 km/h", w: ["250 − 70 = 180 km in 2 hours"] }
      ] },
      { name: "Section D – Between two distances", note: "The graph shows Kofi's drive.", qs: [
        { q: "Calculate Kofi's speed for the first 60 miles.", svg: kofi2, a: "60 mph" },
        { q: "Calculate his speed from 60 to 160 miles into the journey.", a: "40 mph", w: ["He leaves 60 miles at 1.5 hours and reaches 160 miles at 4 hours", "100 miles in 2.5 hours"] }
      ] },
      { name: "Section E – Average speed", qs: [
        { q: "Calculate the average speed of the go-kart between 5 and 25 seconds.", svg: kart2, a: "12.5 m/s", w: ["At 5 s: 25 m. At 25 s: 275 m", "250 m in 20 seconds"] }
      ] },
      { name: "Section F – Coming back", qs: [
        { q: "The graph shows part of a bus's journey back to the depot. Calculate its speed in km/h.", svg: bus, a: "40 km/h", w: ["30 km in 45 minutes = 0.75 hours", "30 ÷ 0.75"] },
        { q: "Arthur swam across a pond and back. What was the fastest speed he swam?", svg: lake, a: "2 m/s", w: ["Across: 50 m in 40 s = 1.25 m/s", "Back: 50 m in 25 s = 2 m/s"] }
      ] },
      { name: "Section G – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the lorry's speed between 13:30 and 15:30 (Section C).", lines: ["250 ÷ 2 = 125 km/h"], a: "90 km/h", w: ["Use the change in distance: 250 − 70 = 180 km"] },
        { q: "Find the bus's speed in Section F.", lines: ["The line goes down, so the speed is −40 km/h."], a: "40 km/h", w: ["Speed is always positive. The line going down shows the direction, not a negative speed"] },
        { q: "Find the cyclist's speed in Section B.", lines: ["9 ÷ 30 = 0.3 km/h"], a: "18 km/h", w: ["30 minutes must be changed into 0.5 hours first"] }
      ] }
    ],
    ext: { qs: [
      { q: "Mo cycles from home, rests, then cycles home again. The graph shows the first two stages. His average speed for the whole journey, including the rest, was 12 km/h. Complete the graph, then find his speed on the way home.", svg: DT(avgO, [[avgFirst]], "Mo's ride so far: (0, 0) to (50, 15), then flat to (70, 15)."), a: "11.25 km/h", w: ["Total distance: 15 + 15 = 30 km", "Total time: 30 ÷ 12 = 2.5 hours = 150 minutes", "Way home: 150 − 70 = 80 minutes", "15 ÷ {80/60} = 11.25 km/h"], asvg: DT({ ...avgO, dots: true }, [[[...avgFirst, [150, 0]]]], "Mo's completed ride, home at 150 minutes.") },
      { q: "On this graph time is in minutes and distance is in km. Calculate the speed shown by the line (a) in km/h (b) in m/s, to 2 decimal places.", svg: grad, a: "(a) 24 km/h  (b) 6.67 m/s", w: ["8 km in 20 minutes = {1/3} hour, so 8 × 3 = 24 km/h", "24 km/h = 24 000 m in 3600 s", "24 000 ÷ 3600 = 6.67 m/s"] }
    ] }
  }
};

// ---------- U966 diagrams ----------
const carO = { x1: 5, y1: 200, xs: 1, ys: 20, gx: 0.5, gy: 10, ux: 80, uy: 1.2, xl: "Time (hours)", yl: "Distance (km)", dots: true };
const car = DT(carO, [[[[0, 0], [4, 180]]]], "A straight line from (0, 0) to (4 hours, 180 km).");
const raceO = { x1: 45, y1: 220, xs: 5, ys: 20, gx: 5, gy: 10, ux: 9.6, uy: 1.1, xl: "Time (seconds)", yl: "Distance (m)", dots: true };
const race = DT(raceO, [[[[0, 0], [20, 120]]], [[[20, 120], [40, 200]], null, null, { dash: "7 5" }]], "Mia's race: (0, 0) to (20, 120), final stage dashed to (40, 200).");
const holO = { x1: 7, y1: 300, xs: 1, ys: 50, gx: 0.5, gy: 10, ux: 62, uy: 0.8, xl: "Time (hours)", yl: "Distance (km)", dots: true };
const hol = DT(holO, [[[[0, 0], [2, 120], [3, 120]]], [[[3, 120], [6, 270]], null, null, { dash: "7 5" }]], "Toby's journey: (0, 0) to (2, 120), stop to (3, 120), final stage dashed to (6, 270).");
const gymO = { x1: 150, y1: 16, xs: 15, ys: 2, gx: 5, gy: 1, ux: 3, uy: 14, xl: "Time (minutes)", yl: "Distance from home (miles)", dots: true };
const gym = DT(gymO, [[[[0, 0], [60, 15], [90, 15]]], [[[90, 15], [135, 0]], null, null, { dash: "7 5" }]], "Yaz's journey: (0, 0) to (60, 15), stays to (90, 15), way home dashed to (135, 0).");
const jakO = { x1: 80, y1: 550, xs: 10, ys: 50, gx: 5, gy: 25, ux: 5.6, uy: 0.45, xl: "Time (seconds)", yl: "Distance (m)", dots: true };
const jak = DT(jakO, [[[[0, 0], [40, 320], [70, 500]]]], "Jakub's ride: (0, 0) to (40, 320), then to (70, 500).");
const rowO = { x1: 240, y1: 900, xs: 20, ys: 100, gx: 10, gy: 20, ux: 1.9, uy: 0.3, xl: "Time (seconds)", yl: "Distance (m)", dots: true };
const row = DT(rowO, [[[[0, 0], [120, 480], [220, 800]]]], "The rowing race: (0, 0) to (120, 480), then to (220, 800).");
const beachO = { x1: 5.5, y1: 7, xs: 0.5, ys: 1, gx: 0.25, gy: 0.5, ux: 80, uy: 30, xl: "Time (hours)", yl: "Distance from home (miles)", dots: true };
const beach = DT(beachO, [[[[0, 0], [2, 6], [3.5, 6], [5, 0]]]], "Ashleigh's walk: (0, 0) to (2, 6), stays to (3.5, 6), home at (5, 0).");

// ---------- U966 sheet ----------
const benO = { x1: 80, y1: 450, xs: 10, ys: 50, gx: 5, gy: 25, ux: 5.6, uy: 0.5, xl: "Time (seconds)", yl: "Distance (m)" };
const rubyO = { x1: 4.5, y1: 240, xs: 0.5, ys: 20, gx: 0.25, gy: 10, ux: 100, uy: 1, xl: "Time (hours)", yl: "Distance (km)" };
const rubyFirst = [[0, 0], [1.5, 90], [2, 90]];
const yusO = { x1: 120, y1: 12, xs: 15, ys: 2, gx: 5, gy: 1, ux: 3.8, uy: 18, xl: "Time (minutes)", yl: "Distance from home (miles)" };
const yusFirst = [[0, 0], [45, 10], [75, 10]];
const coachO2 = { x1: 180, y1: 100, xs: 30, ys: 10, gx: 10, gy: 5, ux: 2.6, uy: 2.4, xl: "Time", yl: "Distance (km)", xf: clock(9) };
const lorry2O = { x1: 4, y1: 200, xs: 0.5, ys: 20, gx: 0.25, gy: 10, ux: 100, uy: 1.1, xl: "Time (hours)", yl: "Distance (km)" };
const cyc2O = { x1: 60, y1: 450, xs: 10, ys: 50, gx: 5, gy: 25, ux: 7, uy: 0.5, xl: "Time (seconds)", yl: "Distance (m)" };
const row2O = { x1: 250, y1: 1000, xs: 50, ys: 100, gx: 10, gy: 50, ux: 1.8, uy: 0.22, xl: "Time (seconds)", yl: "Distance (m)" };
const lakeWalkO = { x1: 5, y1: 7, xs: 0.5, ys: 1, gx: 0.25, gy: 0.5, ux: 90, uy: 30, xl: "Time (hours)", yl: "Distance from home (km)" };
const carsO = { x1: 150, y1: 160, xs: 30, ys: 20, gx: 10, gy: 10, ux: 3, uy: 1.4, xl: "Time", yl: "Distance from the start (km)", xf: clock(10) };
const saraO = { x1: 120, y1: 28, xs: 15, ys: 4, gx: 5, gy: 2, ux: 3.8, uy: 8, xl: "Time", yl: "Distance from home (km)", xf: clock(16) };
const saraFirst = [[0, 0], [30, 24], [75, 24]];

NOTES.U966 = {
  notes: [
    { h: "Using speeds to plot" },
    { p: "When you know the speed, find each missing distance or time first. Then plot the end of each stage." },
    { key: ["Distance = speed × time", "Time = {distance/speed}"] },
    { h: "1. Work out the distance, then plot" },
    { ex: { q: "A car travels for 4 hours at a constant 45 km/h. (a) How far does it travel? (b) Draw the graph.", svg: car, w: ["(a) 45 × 4 **= 180 km**", "(b) Plot (0, 0) and (4, 180), then join them"] } },
    { h: "2. Complete the final stage" },
    { ex: { q: "The first part of Mia's 200 m race is shown. She runs the remaining 80 m at 4 m/s. Complete the graph.", svg: race, w: ["Time = 80 ÷ 4 = 20 seconds", "20 + 20 = 40 seconds, and she has run 200 m", "Plot **(40, 200)**"] } },
    { h: "3. Work out the distance for the final stage" },
    { ex: { q: "Toby's journey is shown. He travels the final 3 hours at 50 km/h. Complete the graph.", svg: hol, w: ["Distance = 50 × 3 = 150 km", "120 + 150 = 270 km, at 3 + 3 = 6 hours", "Plot **(6, 270)**"] } },
    { h: "4. Return to the start: work out the time" },
    { ex: { q: "Yaz cycles to a gym and back. She cycles home at 20 mph. Complete the graph.", svg: gym, w: ["Time = 15 ÷ 20 = 0.75 hours = 45 minutes", "90 + 45 = 135 minutes", "Plot **(135, 0)**: home is 0 miles"] } },
    { h: "5. Two stages: distance first, then time" },
    { ex: { q: "Jakub cycles for 40 seconds at 8 m/s, then cycles another 180 m at 6 m/s. Draw the graph.", svg: jak, w: ["Stage 1: 8 × 40 = 320 m. Plot (40, 320)", "Stage 2: 180 ÷ 6 = 30 seconds", "40 + 30 = 70 s and 320 + 180 = 500 m. Plot (70, 500)"] } },
    { h: "6. Two stages: use the total distance" },
    { ex: { q: "A team rows 800 m. For the first 120 seconds they row at 4 m/s. They row the rest at 3.2 m/s. Draw the graph.", svg: row, w: ["Stage 1: 4 × 120 = 480 m. Plot (120, 480)", "The rest: 800 − 480 = 320 m", "Time: 320 ÷ 3.2 = 100 seconds. Plot (220, 800)"] } },
    { h: "7. Return to the start: work out each stage" },
    { ex: { q: "Ashleigh walks to a beach at 3 mph. It takes her 2 hours. She stays for 1.5 hours, then walks home at 4 mph. Draw the graph.", svg: beach, w: ["Out: 3 × 2 = 6 miles. Plot (2, 6)", "Stay: 2 + 1.5 = 3.5 hours. Plot (3.5, 6)", "Home: 6 ÷ 4 = 1.5 hours, so 3.5 + 1.5 = 5. Plot (5, 0)"] } },
    { tip: "Change minutes into hours before multiplying by a speed in km/h or mph: 40 minutes = {40/60} = {2/3} hour. Keep a running total of the time and the distance." }
  ],
  sheet: {
    title: "Plotting Using Speeds",
    intro: "Work out each missing distance or time first. Then plot and join.",
    toolkit: ["D = S × T      T = D ÷ S", "Minutes → hours: ÷ 60"],
    sections: [
      { name: "Section A – Fluency", cols: 2, qs: [
        { q: "3 hours at 55 km/h. Find the distance.", a: "165 km" },
        { q: "25 seconds at 12 m/s. Find the distance.", a: "300 m" },
        { q: "40 minutes at 18 km/h. Find the distance.", a: "12 km", w: ["18 × {2/3}"] },
        { q: "1.5 hours at 4 mph. Find the distance.", a: "6 miles" },
        { q: "150 m at 5 m/s. Find the time.", a: "30 seconds" },
        { q: "9 miles at 12 mph. Find the time.", a: "45 minutes", w: ["9 ÷ 12 = 0.75 hours"] }
      ] },
      { name: "Section B – Complete the table", note: "A coach leaves at 09:00 and travels at 30 km/h for 1 hour. It stops for 30 minutes, then travels at 40 km/h for 1.5 hours.", table: { head: ["Time", "Distance from the start"], rows: [
        { cells: ["09:00", null], ans: [null, "0 km"] },
        { cells: ["10:00", null], ans: [null, "30 km"] },
        { cells: ["10:30", null], ans: [null, "30 km"] },
        { cells: ["12:00", null], ans: [null, "90 km"] }
      ] } },
      { name: "Section C – Complete the graph", qs: [
        { q: "The first part of Ben's 400 m race is shown. He runs the remaining 150 m at 5 m/s. Complete the graph.", svg: DT(benO, [[[[0, 0], [40, 250]]]], "Ben's race so far: (0, 0) to (40, 250)."), a: "Line from (40, 250) to (70, 400)", w: ["150 ÷ 5 = 30 seconds"], asvg: DT({ ...benO, dots: true }, [[[[0, 0], [40, 250], [70, 400]]]], "Ben's completed race ending at (70, 400).") },
        { q: "Ruby's journey is shown. She travels the final 2 hours at 65 km/h. Complete the graph.", svg: DT(rubyO, [[rubyFirst]], "Ruby's journey so far: (0, 0) to (1.5, 90), stop to (2, 90)."), a: "Line from (2, 90) to (4, 220)", w: ["65 × 2 = 130 km", "90 + 130 = 220 km"], asvg: DT({ ...rubyO, dots: true }, [[[...rubyFirst, [4, 220]]]], "Ruby's completed journey ending at (4, 220).") },
        { q: "Yusuf cycles to a gym and back. He cycles home at 15 mph. Complete the graph.", svg: DT(yusO, [[yusFirst]], "Yusuf's journey so far: (0, 0) to (45, 10), stays to (75, 10)."), a: "Line from (75, 10) to (115, 0)", w: ["10 ÷ 15 = {2/3} hour = 40 minutes", "75 + 40 = 115 minutes"], asvg: DT({ ...yusO, dots: true }, [[[...yusFirst, [115, 0]]]], "Yusuf's completed journey, home at 115 minutes.") }
      ] },
      { name: "Section D – Draw the graph", qs: [
        { q: "Draw the coach's journey from Section B.", svg: DT(coachO2), a: "Points (09:00, 0), (10:00, 30), (10:30, 30), (12:00, 90)", asvg: DT({ ...coachO2, dots: true }, [[[[0, 0], [60, 30], [90, 30], [180, 90]]]], "The coach journey: 09:00 at 0, 10:00 at 30 km, 10:30 at 30 km, 12:00 at 90 km.") },
        { q: "A lorry travels at a constant 55 km/h for 3 hours. Work out how far it travels, then draw the graph.", svg: DT(lorry2O), a: "165 km. Line from (0, 0) to (3, 165)", asvg: DT({ ...lorry2O, dots: true }, [[[[0, 0], [3, 165]]]], "Line from (0, 0) to (3 hours, 165 km).") },
        { q: "Billie cycles for 25 seconds at 10 m/s. She then cycles another 150 m at 6 m/s.", svg: DT(cyc2O), a: "Points (0, 0), (25, 250), (50, 400)", w: ["10 × 25 = 250 m", "150 ÷ 6 = 25 seconds"], asvg: DT({ ...cyc2O, dots: true }, [[[[0, 0], [25, 250], [50, 400]]]], "Billie's ride: (0, 0), (25, 250), (50, 400).") },
        { q: "A team rows 1000 m. For the first 150 seconds they row at 4 m/s. They row the rest of the race at 5 m/s.", svg: DT(row2O), a: "Points (0, 0), (150, 600), (230, 1000)", w: ["4 × 150 = 600 m", "1000 − 600 = 400 m", "400 ÷ 5 = 80 seconds"], asvg: DT({ ...row2O, dots: true }, [[[[0, 0], [150, 600], [230, 1000]]]], "The race: (0, 0), (150, 600), (230, 1000).") },
        { q: "Theo walks from home to a lake at 4 km/h. It takes him 1.5 hours. He stays for 1 hour, then walks home at 3 km/h.", svg: DT(lakeWalkO), a: "Points (0, 0), (1.5, 6), (2.5, 6), (4.5, 0)", w: ["4 × 1.5 = 6 km", "6 ÷ 3 = 2 hours home"], asvg: DT({ ...lakeWalkO, dots: true }, [[[[0, 0], [1.5, 6], [2.5, 6], [4.5, 0]]]], "Theo's walk: (0, 0), (1.5, 6), (2.5, 6), (4.5, 0).") }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Show 20 km/h for 30 minutes on a graph.", lines: ["I plotted the point at 30 minutes, 20 km."], a: "30 minutes, 10 km", w: ["In half an hour you go half of 20 km"] },
        { q: "Sam cycles home 6 miles at 12 mph.", lines: ["12 ÷ 6 = 2, so I drew the line reaching home 2 hours later."], a: "30 minutes later", w: ["Time = distance ÷ speed = 6 ÷ 12 = 0.5 hours"] }
      ] }
    ],
    ext: { qs: [
      { q: "Car A leaves at 10:00 at 60 km/h. Car B leaves the same place at 10:30 at 90 km/h on the same road. Draw both journeys until 12:30. When and where does B catch up with A?", svg: DT(carsO), a: "11:30, 90 km from the start", w: ["At 10:30, A is 30 km ahead", "B gains 30 km every hour, so it catches up 1 hour later"], asvg: DT(carsO, [[[[0, 0], [150, 150]], "A", [140, 155]], [[[30, 0], [120, 135]], "B", [112, 148]]], "Car A from (10:00, 0) to (12:30, 150). Car B from (10:30, 0) to (12:00, 135). They cross at (11:30, 90).", P => P.pt(90, 90)) },
      { q: "Sara drives to the gym and stays there, as shown. She must be home by 18:00. On the way home she will stop for 15 minutes at a shop exactly halfway. What constant speed must she drive at? Complete the graph.", svg: DT(saraO, [[saraFirst]], "Sara's journey so far: 16:00 at home, 16:30 at 24 km, stays until 17:15."), a: "48 km/h", w: ["17:15 to 18:00 is 45 minutes. Take off the 15-minute stop: 30 minutes driving", "24 km in 0.5 hours: 24 ÷ 0.5 = 48 km/h", "Each 12 km half takes 15 minutes: (17:30, 12), (17:45, 12), (18:00, 0)"], asvg: DT({ ...saraO, dots: true }, [[[...saraFirst, [90, 12], [105, 12], [120, 0]]]], "Sara's completed journey: (17:15, 24), (17:30, 12), (17:45, 12), (18:00, 0).") }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9DT = { DT, clock, labs };
const PT = (x, y, lab) => ({ kind: "pts", ans: [[x, y]], label: lab || "Point (like (20, 5))" });
const TIME = { label: "Time (like 14:05)" };
const leah = DT({ x1: 40, y1: 7, xs: 5, ys: 1, gx: 5, gy: 0.5, ux: 10, uy: 30, xl: "Time (minutes)", yl: "Distance (km)", dots: true }, [[[[0, 0], [30, 6]]]], "A straight line from (0, 0) to (30 minutes, 6 km).");
const fin = DT({ x1: 50, y1: 12, xs: 5, ys: 2, gx: 5, gy: 1, ux: 8.6, uy: 18, xl: "Time (minutes)", yl: "Distance (km)", dots: true }, [[[[0, 0], [15, 6], [25, 6]]], [[[25, 6], [45, 11]], null, null, { dash: "7 5" }]], "Finn's ride: (0, 0) to (15, 6), rest to (25, 6), final stage dashed to (45, 11).");
const ferry = DT({ x1: 50, y1: 25, xs: 5, ys: 5, gx: 5, gy: 1, ux: 8.4, uy: 9, xl: "Time (minutes)", yl: "Distance (km)" }, [[[[0, 0], [20, 10], [30, 10], [45, 22]]]], "A ferry: (0, 0) to (20, 10), flat to (30, 10), then up to (45, 22).");
const bus2 = DT({ x1: 120, y1: 45, xs: 20, ys: 5, gx: 10, gy: 5, ux: 3.9, uy: 5.2, xl: "Time", yl: "Distance from Ashby (miles)", xf: clock(9) }, [[[[0, 0], [20, 15], [40, 15], [70, 35], [90, 35], [120, 0]]]], "A bus from Ashby to Brook and back: 09:00 at 0, 09:20 at 15 miles, stops until 09:40, 10:10 at 35 miles (Brook), stops until 10:30, back at Ashby at 11:00.");
const ants = DT({ x1: 40, y1: 350, xs: 5, ys: 50, gx: 5, gy: 25, ux: 10.4, uy: 0.6, xl: "Time (minutes)", yl: "Distance (cm)" }, [[[[0, 0], [40, 300]], "P", [36, 310]], [[[10, 0], [40, 180]], "Q", [38.5, 150]]], "Two ants. P goes from (0, 0) to (40, 300). Q starts at 10 minutes and goes from (10, 0) to (40, 180).");
NOTES.U403.t = [
  ["Leah walks 6 km at a constant speed in 30 minutes. Which two points do you join to draw the graph?", [["Start", PT(0, 0)], ["End", PT(30, 6)]], "Start: 0 minutes, 0 km.", ["Plot (0, 0) and (30, 6)", "Join them with a straight line"]],
  ["Ola drives 50 miles to a lake. She drives 30 miles from 08:00 to 08:30, then stops for 15 minutes, then drives at a steady speed and arrives at 09:15. Which point does the final stage end at?", { kind: "pts", ans: [[75, 50]], label: "Point (minutes after 08:00, miles)" }, "09:15 is 75 minutes after 08:00.", ["The stop ends at (45 minutes, 30 miles)", "She arrives at 09:15 = 75 minutes, 50 miles from home: (75, 50)"]],
  ["Finn cycles 11 km. He cycles the first 6 km in 15 minutes, then rests for 10 minutes. He then cycles the rest of the way in 20 minutes. Find the final point.", PT(45, 11), "The rest ends at 25 minutes.", ["The rest ends at 15 + 10 = 25 minutes", "The final stage ends at 25 + 20 = 45 minutes", "(45, 11)"], { svg: fin }],
  ["Ali walks 3 km in 30 minutes. He rests for 10 minutes, then walks another 1.5 km in 15 minutes. Which points do you plot?", [["After walking", PT(30, 3)], ["After resting", PT(40, 3)], ["At the end", PT(55, 4.5)]], "Add the times and the distances as you go.", ["(30, 3)", "30 + 10 = 40 minutes: (40, 3)", "40 + 15 = 55 minutes, 3 + 1.5 = 4.5 km: (55, 4.5)"]],
  ["Kai leaves home at 10:00 and cycles to a park 8 miles away. He arrives at 10:40 and stays until 11:10. He cycles home and arrives at 11:50. When is he back at 0 miles?", "11:50|11.50|1150", "Home means 0 miles.", ["Plot (10:00, 0), (10:40, 8), (11:10, 8)", "Home: (11:50, 0)"], TIME],
  ["Ruby leaves home at 13:00 and arrives at a museum 12 miles away at 13:45. She stays for 2 hours 15 minutes, then travels home in 30 minutes. When does she leave the museum, and when does she get home?", [["Leaves the museum", "16:00|16.00|1600|4pm|4:00"], ["Gets home", "16:30|16.30|1630|4:30|4:30pm"]], "13:45 + 2 hours 15 minutes.", ["She leaves at 13:45 + 2 h 15 min = 16:00", "Home at 16:00 + 30 minutes = 16:30", "Plot (13:00, 0), (13:45, 12), (16:00, 12), (16:30, 0)"]]
];
NOTES.U403.t[0][4] = { svg: leah };
NOTES.U403.g = [["On a distance-time graph, a [?flat|horizontal] line means the person has stopped.", "On the way back the line goes [?down]."], ["flat", "down", "up"]];
NOTES.U914.t = [
  ["The graph shows a ferry's journey. (a) How far had it travelled after 10 minutes? (b) How long did it take to travel the first 10 km?", [["(a)", 5, { u: "km" }], ["(b)", 20, { u: "minutes" }]], "(a) Up from 10 minutes, then across.", ["(a) 5 km", "(b) Across from 10 km, down to 20 minutes"], { svg: ferry }],
  ["How far did the bus travel between 09:40 and 10:10?", 20, "Read both distances.", ["At 09:40: 15 miles. At 10:10: 35 miles", "35 − 15 = 20 miles"], { svg: bus2, u: "miles" }],
  ["How long did the bus stop for the first time?", 20, "Find the first flat line.", ["The flat line goes from 09:20 to 09:40", "20 minutes"], { svg: bus2, u: "minutes" }],
  ["(a) How far is Brook from Ashby? (b) How far did the bus travel in total?", [["(a)", 35, { u: "miles" }], ["(b)", 70, { u: "miles" }]], "The highest point is Brook.", ["(a) 35 miles", "(b) 35 there and 35 back: 70 miles"], { svg: bus2 }],
  ["Two ants walk in the same direction along a wall. How far apart are they after 30 minutes?", 105, "Read both lines at 30 minutes.", ["At 30 minutes: P is at 225 cm, Q is at 120 cm", "225 − 120 = 105 cm"], { svg: ants, u: "cm" }],
  ["Owen walks from home to a shop, then to his friend's house. How far does he walk altogether?", 6.5, "Home to the shop, then shop to friend's.", ["Home to the shop: 4 km", "Shop to friend's: 4 − 1.5 = 2.5 km", "4 + 2.5 = 6.5 km"], { svg: owen, u: "km" }],
  ["For how long altogether was the bus stopped?", 40, "Add both flat parts.", ["09:20 to 09:40 is 20 minutes", "10:10 to 10:30 is 20 minutes", "40 minutes"], { svg: bus2, u: "minutes" }]
];
NOTES.U914.g = [["The furthest point from the start is the [?highest] point on the graph."], ["highest", "last"]];
const sw = DT({ x1: 90, y1: 60, xs: 10, ys: 10, gx: 5, gy: 5, ux: 4.6, uy: 3.6, xl: "Time (seconds)", yl: "Distance (m)" }, [[[[0, 0], [40, 50], [50, 50], [75, 0]]]], "A swim across a pool and back: (0, 0) to (40, 50), rest to (50, 50), back to (75, 0).");
NOTES.U462.t = [
  ["The graph shows a drone's flight. In which section was it (a) fastest (b) at rest?", [["(a) Fastest", "R"], ["(b) At rest", "Q"]], "The steepest line is the fastest.", ["(a) R is the steepest: 200 m in 2 minutes", "(b) Q is flat"], { svg: fly }],
  ["The graph shows part of a sprint. Calculate the runner's speed.", 6, "Distance ÷ time.", ["Distance: 300 m. Time: 50 seconds", "300 ÷ 50 = 6 m/s"], { svg: sprint, u: "m/s" }],
  ["Calculate the speed of the lorry between 13:30 and 15:30.", 90, "Use the change in distance.", ["Distance: 250 − 70 = 180 km", "Time: 2 hours", "180 ÷ 2 = 90 km/h"], { svg: lorry, u: "km/h" }],
  ["Calculate the speed of the car from 60 to 160 miles into its journey.", 40, "Find the times at 60 miles (setting off again) and 160 miles.", ["60 miles at 1.5 hours, 160 miles at 4 hours", "Distance: 100 miles. Time: 2.5 hours", "100 ÷ 2.5 = 40 mph"], { svg: kofi2, u: "mph" }],
  ["Calculate the average speed of the go-kart between 5 and 25 seconds.", 12.5, "Read the distances at 5 and 25 seconds.", ["At 5 seconds: 25 m. At 25 seconds: 275 m", "Distance: 250 m. Time: 20 seconds", "250 ÷ 20 = 12.5 m/s"], { svg: kart2, u: "m/s" }],
  ["The graph shows part of a bus journey back to the depot. Calculate its speed in km/h.", 40, "45 minutes = 0.75 hours.", ["Distance: 30 km. Time: 65 − 20 = 45 minutes = 0.75 hours", "30 ÷ 0.75 = 40 km/h"], { svg: bus, u: "km/h" }],
  ["A swimmer went across a pool and back. What was her fastest speed?", 2, "Work out the speed for each length.", ["Across: 50 m in 40 seconds = 1.25 m/s", "Back: 50 m in 25 seconds = 2 m/s", "Fastest = 2 m/s"], { svg: sw, u: "m/s" }]
];
NOTES.U462.g = [["On a distance-time graph, the [?steeper] the line, the faster the speed.", "Speed = distance ÷ [?time]."], ["steeper", "flatter", "time"]];
NOTES.U966.t = [
  ["A cyclist travels for 3 hours at a constant 25 km/h. (a) How far does she travel? (b) Which point does the line end at?", [["(a) Distance", 75, { u: "km" }], ["(b) End point", PT(3, 75, "Point (hours, km)")]], "Distance = speed × time.", ["(a) 25 × 3 = 75 km", "(b) Plot (0, 0) and (3, 75), then join them"]],
  ["Lee runs a 300 m race. He runs the first 180 m in 30 seconds and the remaining 120 m at 6 m/s. Where does the graph end?", PT(50, 300, "Point (seconds, m)"), "Time = 120 ÷ 6.", ["Time = 120 ÷ 6 = 20 seconds", "30 + 20 = 50 seconds: (50, 300)"]],
  ["Ruth drives 90 km in 1.5 hours, stops for 30 minutes, then drives the final 2 hours at 60 km/h. Where does the graph end?", PT(4, 210, "Point (hours, km)"), "Distance = 60 × 2.", ["Distance = 60 × 2 = 120 km", "90 + 120 = 210 km, at 1.5 + 0.5 + 2 = 4 hours: (4, 210)"]],
  ["Yusuf cycles to a park 10 miles away, arriving after 45 minutes. He stays until 75 minutes, then cycles home at 15 mph. Where does the graph end?", PT(115, 0, "Point (minutes, miles)"), "Time = 10 ÷ 15 hours.", ["Time = 10 ÷ 15 = {2/3} hour = 40 minutes", "75 + 40 = 115 minutes, home: (115, 0)"]],
  ["Ella cycles for 30 seconds at 7 m/s, then cycles another 200 m at 5 m/s. Which two points do you plot after the start?", [["End of stage 1", PT(30, 210, "Point (s, m)")], ["End of stage 2", PT(70, 410, "Point (s, m)")]], "Stage 2 time = 200 ÷ 5.", ["Stage 1: 7 × 30 = 210 m: (30, 210)", "Stage 2: 200 ÷ 5 = 40 s: (70, 410)"]],
  ["A team rows 1000 m. For the first 150 seconds they row at 4 m/s. They row the rest at 2.5 m/s. Where does the graph end?", PT(310, 1000, "Point (s, m)"), "Find the distance left, then the time.", ["Stage 1: 4 × 150 = 600 m", "The rest: 400 m. Time: 400 ÷ 2.5 = 160 s", "150 + 160 = 310: (310, 1000)"]],
  ["Sara walks to a lake at 4 km/h. It takes her 1.5 hours. She stays for 1 hour, then walks home at 3 km/h. When does she get home (hours after she left)?", 4.5, "Distance to the lake = 4 × 1.5.", ["Out: 4 × 1.5 = 6 km", "Stay until 2.5 hours", "Home: 6 ÷ 3 = 2 hours, so 2.5 + 2 = 4.5 hours"], { u: "hours" }]
];
NOTES.U966.g = [["Distance = speed × [?time].", "40 minutes is [?2/3] of an hour."], ["time", "2/3", "0.4"]];
})();
