// Year 9 Spring: Distance-time graphs. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { plot } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');

// Distance-time grid. o: {x1, y1, xs, ys, gx, gy, ux, uy, xl, yl, x0}. lines: [[pts, label, labelAt]]
const DT = (o, lines = [], label, extra) => big(plot({ xmin: o.x0 || 0, xmax: o.x1, ymin: 0, ymax: o.y1, ux: o.ux, uy: o.uy, xstep: o.xs, ystep: o.ys, gx: o.gx, gy: o.gy, xlab: o.xl, ylab: o.yl, zero: true },
  P => lines.map(([pts, lab, at]) => pts.slice(1).map((p, i) => P.seg(...pts[i], ...p)).join("") + (o.dots ? pts.map(p => P.pt(...p)).join("") : "") + (lab ? P.text(at[0], at[1], lab, { size: 13, b: true }) : "")).join("") + (extra ? extra(P) : ""), label));

const walkPts = [[0, 0], [30, 2], [45, 2], [75, 5], [120, 0]];
const walkO = { x1: 120, y1: 6, xs: 15, ys: 1, gx: 5, gy: 0.5, ux: 3.2, uy: 32, xl: "Time (minutes)", yl: "Distance from home (km)" };
const walk = DT(walkO, [[walkPts]], "Distance-time graph: walks 2 km in 30 minutes, rests for 15 minutes, walks to 5 km at 75 minutes, then returns home at 120 minutes.");

const ellaPts = [[0, 0], [20, 8], [35, 8], [55, 14], [65, 14], [95, 0]];
const ellaO = { x1: 100, y1: 16, xs: 10, ys: 2, gx: 5, gy: 1, ux: 3.6, uy: 13, xl: "Time (minutes)", yl: "Distance from home (km)", dots: true };
const ella = DT(ellaO, [[ellaPts]], "Ella's bike ride: (0, 0) to (20, 8), flat to (35, 8), up to (55, 14), flat to (65, 14), then down to (95, 0).",
  P => [["O", 0, 0], ["A", 20, 8], ["B", 35, 8], ["C", 55, 14], ["D", 65, 14], ["E", 95, 0]].map(([l, x, y]) => P.text(x - 2.5, y + 1.1, l, { size: 13, b: true })).join(""));

const carPts = [[0, 0], [1, 40], [1.5, 40], [2.5, 100], [4, 100], [6, 0]];
const carO = { x1: 6, y1: 110, xs: 1, ys: 20, gx: 0.5, gy: 10, ux: 56, uy: 2.4, xl: "Time (hours)", yl: "Distance (km)", dots: true };
const car = DT(carO, [[carPts]], "A car journey: (0, 0) to (1, 40), flat to (1.5, 40), up to (2.5, 100), flat to (4, 100), then back to (6, 0).");

const schoolPts = [[0, 0], [5, 400], [8, 400], [15, 1200]];
const school = DT({ x1: 16, y1: 1200, xs: 2, ys: 200, gx: 1, gy: 100, ux: 20, uy: 0.22, xl: "Time (minutes)", yl: "Distance (m)", dots: true }, [[schoolPts]],
  "Walk to school: (0, 0) to (5, 400), flat to (8, 400), then up to (15, 1200) metres.");

const twoO = { x1: 3, y1: 160, xs: 0.5, ys: 20, gx: 0.25, gy: 10, ux: 100, uy: 1.5, xl: "Time (hours)", yl: "Distance (km)" };
const two = DT(twoO, [[[[0, 0], [2, 90]], "A", [2.15, 92]], [[[0, 0], [3, 150]], "B", [2.85, 155]]], "Two straight lines from the origin: A reaches 90 km at 2 hours, B reaches 150 km at 3 hours.");

const meetO = { x1: 120, y1: 12, xs: 10, ys: 2, gx: 5, gy: 1, ux: 3.4, uy: 18, xl: "Time (minutes)", yl: "Distance from home (km)" };
const meet = (ans) => DT(meetO, [[[[0, 0], [120, 12]], "Ann", [110, 12.6]], [[[30, 12], [70, 0]], "Ben", [36, 12.6]]], "Ann walks from home to town, 12 km in 120 minutes. Ben leaves town at 30 minutes and cycles home, arriving at 70 minutes." + (ans ? " They cross at about 52.5 minutes, 5.25 km from home." : ""),
  ans ? P => P.seg(52.5, 0, 52.5, 5.25, { dash: "5 4", w: 1.5 }) + P.seg(52.5, 5.25, 0, 5.25, { dash: "5 4", w: 1.5 }) + P.pt(52.5, 5.25) : null);

const samO = { x1: 80, y1: 10, xs: 10, ys: 1, gx: 5, gy: 0.5, ux: 4.4, uy: 24, xl: "Time (minutes)", yl: "Distance from home (km)" };
const raceO = { x1: 7, y1: 1200, xs: 1, ys: 200, gx: 0.5, gy: 100, ux: 46, uy: 0.2, xl: "Time (minutes)", yl: "Distance (m)" };
const busO = { x1: 12.5, x0: 9, y1: 100, xs: 0.5, ys: 10, gx: 0.25, gy: 5, ux: 80, uy: 2.4, xl: "Time (hours, 9 = 09:00)", yl: "Distance (km)" };
const rajO = { x1: 100, y1: 12, xs: 10, ys: 2, gx: 5, gy: 1, ux: 3.8, uy: 18, xl: "Time (minutes)", yl: "Distance from home (km)" };
const carsO = { x1: 13, x0: 10, y1: 160, xs: 0.5, ys: 20, gx: 0.25, gy: 10, ux: 100, uy: 1.4, xl: "Time (hours, 10 = 10:00)", yl: "Distance (km)" };

NOTES.U403 = {
  notes: [
    { h: "What a distance-time graph shows" },
    { p: "Time goes along the bottom. **Distance from the start** goes up the side. Each point tells you where someone is at that moment." },
    { svg: walk, cap: "Walks 2 km in 30 minutes, rests for 15 minutes, walks on to 5 km, then goes home." },
    { list: ["A line going **up** means moving away from the start.", "A **flat** line means stopped: time passes but distance doesn't change.", "A line going **down** means coming back towards the start."] },
    { h: "Plotting a journey" },
    { steps: ["Work out the time and distance at the end of each part of the journey.", "Plot each point.", "Join the points in order with straight lines, using a ruler."] },
    { ex: { q: "A bus leaves the station at 08:00 and travels 15 km in 30 minutes. It stops for 10 minutes, then travels 10 km more in 20 minutes. List the points to plot.", w: ["(08:00, 0 km)", "(08:30, 15 km)", "(08:40, 15 km): the stop", "(09:00, 25 km)"] } },
    { tip: "The distance is always measured from the start, so on the way back the line comes down, and it reaches 0 when the person gets home." }
  ],
  sheet: {
    title: "Plotting Distance-time Graphs",
    intro: "Use a ruler. Plot the end of each part of the journey first.",
    toolkit: ["Up = moving away      Flat = stopped      Down = coming back", "Join the points in order"],
    sections: [
      { name: "Section A – Draw the graph", qs: [
        { q: "Sam leaves home on his bike. He rides 6 km in 20 minutes, stops for 10 minutes, then rides 4 km further in 20 minutes. He then rides straight home, taking 30 minutes.", svg: DT(samO), a: "Points (0, 0), (20, 6), (30, 6), (50, 10), (80, 0)", asvg: DT({ ...samO, dots: true }, [[[[0, 0], [20, 6], [30, 6], [50, 10], [80, 0]]]], "Sam's journey drawn.") },
        { q: "Ali runs 1200 m at a steady speed in 6 minutes. Ben starts at the same time, waits 1 minute, then runs the 1200 m in 4 minutes. Draw both on the grid. Who finishes first?", svg: DT(raceO), a: "Ben, at 5 minutes", asvg: DT(raceO, [[[[0, 0], [6, 1200]], "Ali", [6.2, 1150]], [[[0, 0], [1, 0], [5, 1200]], "Ben", [4.6, 1200]]], "Ali's line goes from (0, 0) to (6, 1200). Ben's is flat to 1 minute, then reaches 1200 m at 5 minutes.") }
      ] },
      { name: "Section B – Complete the table", note: "A bus leaves the station at 08:00 and travels 15 km in 30 minutes. It stops for 10 minutes, then travels 10 km in 20 minutes.", table: { head: ["Time", "Distance from the station"], rows: [
        { cells: ["08:00", null], ans: [null, "0 km"] },
        { cells: ["08:30", null], ans: [null, "15 km"] },
        { cells: ["08:40", null], ans: [null, "15 km"] },
        { cells: [null, "25 km"], ans: ["09:00", null] }
      ] } },
      { name: "Section C – Describe it", note: "Write a sentence for what each line shows.", cols: true, qs: [
        { q: "A line going up", a: "Moving away from the start" },
        { q: "A flat line", a: "Stopped" },
        { q: "A line going down to 0", a: "Returning to the start" }
      ] },
      { name: "Section D – Spot the mistake", note: "Explain the mistake.", qs: [
        { q: "Mia showed a 10-minute rest on her graph.", lines: ["I drew a vertical line going up."], a: "A rest is a horizontal line", w: ["During a rest time passes but the distance stays the same"] },
        { q: "Leo showed himself walking back home.", lines: ["I carried on drawing the line upwards."], a: "The line must come down", w: ["Distance is measured from home, so it gets smaller on the way back"] }
      ] }
    ],
    ext: { qs: [
      { q: "Can a distance-time graph ever have a vertical line? Explain.", a: "No", w: ["A vertical line would mean moving some distance in no time at all"] },
      { q: "A bus leaves at 08:00 and travels 15 km in 30 minutes, stops for 10 minutes, then travels 10 km in 20 minutes. It then returns to the station without stopping at 30 km/h. At what time does it get back?", a: "09:50", w: ["25 km at 30 km/h = {5/6} hour = 50 minutes", "09:00 + 50 minutes"] }
    ] }
  }
};

NOTES.U914 = {
  notes: [
    { h: "Reading the story" },
    { svg: ella, cap: "Ella's bike ride." },
    { table: { head: ["Section", "What is happening"], rows: [["OA", "rides 8 km away from home in 20 minutes"], ["AB", "stops for 15 minutes"], ["BC", "rides 6 km further in 20 minutes"], ["CD", "stops for 10 minutes"], ["DE", "rides 14 km back home in 30 minutes"]] } },
    { h: "Steeper means faster" },
    { p: "The **steeper** the line, the **faster** the movement. On Ella's ride the return journey DE is the steepest, so it is the fastest part." },
    { ex: { q: "How far did Ella travel altogether?", w: ["8 + 6 = 14 km out, and 14 km back", "**28 km**"] } },
    { tip: "The furthest point from home is the highest point on the graph, not the last point." }
  ],
  sheet: {
    title: "Interpreting Distance-time Graphs",
    intro: "Read values carefully from the scales.",
    toolkit: ["Steeper = faster", "Flat = stopped      Down = going back"],
    sections: [
      { name: "Section A – Reading values", note: "The graph shows Ella's bike ride.", qs: [
        { q: "How far from home was Ella after 20 minutes?", svg: ella, a: "8 km" },
        { q: "How long did her first stop last?", a: "15 minutes" },
        { q: "What was the furthest she got from home?", a: "14 km" },
        { q: "After how many minutes did she start riding home?", a: "65 minutes" },
        { q: "How far did she ride altogether?", a: "28 km" }
      ] },
      { name: "Section B – What is happening?", table: { head: ["Section", "What is happening?"], rows: [
        { cells: ["OA", null], ans: [null, "Riding away from home: 8 km in 20 minutes"] },
        { cells: ["AB", null], ans: [null, "Stopped for 15 minutes"] },
        { cells: ["BC", null], ans: [null, "Riding further away: 6 km in 20 minutes"] },
        { cells: ["CD", null], ans: [null, "Stopped for 10 minutes"] },
        { cells: ["DE", null], ans: [null, "Riding back home: 14 km in 30 minutes"] }
      ] } },
      { name: "Section C – Comparing sections", qs: [
        { q: "Was Ella faster on section OA or section BC? How can you tell from the graph?", a: "OA", w: ["OA is steeper", "OA: 8 km in 20 minutes. BC: 6 km in 20 minutes"] },
        { q: "Which section was the fastest of all?", a: "DE", w: ["It is the steepest line"] }
      ] },
      { name: "Section D – Spot the mistake", note: "Explain the mistake.", qs: [
        { q: "Describe section DE.", lines: ["The line goes down, so Ella is riding downhill."], a: "She is riding back towards home", w: ["Down means getting closer to the start, not going downhill"] },
        { q: "Describe section AB.", lines: ["The line is flat, so she is riding at a steady speed."], a: "She has stopped", w: ["Her distance from home does not change"] }
      ] }
    ],
    ext: { qs: [
      { q: "Ann walks from home to town, 12 km away. Ben leaves town later and cycles home. Use the graph to estimate when and where they pass each other.", svg: meet(false), a: "At about 52.5 minutes, 5.25 km from home", asvg: meet(true), w: ["Read off where the lines cross"] },
      { q: "Work out Ann's speed and Ben's speed in km/h.", a: "Ann 6 km/h, Ben 18 km/h", w: ["Ann: 12 km in 2 hours", "Ben: 12 km in 40 minutes = {2/3} hour"] }
    ] }
  }
};

NOTES.U462 = {
  notes: [
    { h: "Speed is the gradient" },
    { p: "On a distance-time graph, the speed for a section is how much the distance changes divided by how much time passes." },
    { key: ["Speed = {distance travelled/time taken}"] },
    { svg: car, cap: "A car journey. The steeper the line, the faster the car." },
    { ex: { q: "Find the speed of the car between 1.5 and 2.5 hours.", w: ["Distance: 100 − 40 = 60 km", "Time: 2.5 − 1.5 = 1 hour", "Speed **= 60 km/h**"] } },
    { ex: { q: "A section goes from 0 km to 12 km in 30 minutes. Find the speed in km/h.", w: ["30 minutes = 0.5 hours", "12 ÷ 0.5 **= 24 km/h**"] } },
    { h: "Average speed" },
    { p: "For the whole journey, average speed = {total distance/total time}, including the stops." },
    { tip: "Use the change in distance, not the reading at the end. And if the time is in minutes, change it into hours to get km/h." }
  ],
  sheet: {
    title: "Speed from a Distance-time Graph",
    intro: "Show the distance and the time for each section.",
    toolkit: ["Speed = distance ÷ time", "Minutes → hours: ÷ 60"],
    sections: [
      { name: "Section A – A car journey", qs: [
        { q: "Find the speed of the car in the first hour.", svg: car, a: "40 km/h" },
        { q: "Find its speed between 1.5 and 2.5 hours.", a: "60 km/h", w: ["60 km in 1 hour"] },
        { q: "Find its speed on the way back.", a: "50 km/h", w: ["100 km in 2 hours"] },
        { q: "Find its average speed for the whole journey.", a: "33.3 km/h", w: ["200 km ÷ 6 hours"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Distance", "Time", "Speed (km/h)"], rows: [
        { cells: ["12 km", "30 minutes", null], ans: [null, null, "24"] },
        { cells: ["10 km", "20 minutes", null], ans: [null, null, "30"] },
        { cells: ["15 km", "45 minutes", null], ans: [null, null, "20"] },
        { cells: ["3 km", "12 minutes", null], ans: [null, null, "15"] },
        { cells: ["800 m", "2 minutes", null], ans: [null, null, "24"] }
      ] } },
      { name: "Section C – Walking to school", qs: [
        { q: "Find Kai's speed in the first 5 minutes, in metres per minute.", svg: school, a: "80 m/min" },
        { q: "Find his speed in the last section, in metres per minute, to 1 decimal place.", a: "114.3 m/min", w: ["800 m in 7 minutes"] },
        { q: "Change 80 m/min into km/h.", a: "4.8 km/h", w: ["80 × 60 = 4800 m per hour"] }
      ] },
      { name: "Section D – Comparing", qs: [
        { q: "Which vehicle is faster, A or B? Show your working.", svg: two, a: "B", w: ["A: 90 ÷ 2 = 45 km/h", "B: 150 ÷ 3 = 50 km/h"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A section covers 12 km in 30 minutes. Find the speed in km/h.", lines: ["12 ÷ 30 = 0.4 km/h"], a: "24 km/h", w: ["30 minutes is 0.5 hours: 12 ÷ 0.5"] },
        { q: "Find the car's speed between 1.5 and 2.5 hours on the graph in Section A.", lines: ["100 ÷ 2.5 = 40 km/h"], a: "60 km/h", w: ["Use the change: 60 km in 1 hour, not the readings at the end"] }
      ] }
    ],
    ext: { qs: [
      { q: "On a distance-time graph, time is in minutes and distance is in km. A line has a gradient of 0.5. What speed is this in km/h?", a: "30 km/h", w: ["0.5 km per minute × 60"] },
      { q: "Explain why the average speed for the car journey is less than the speed of every moving section.", a: "The average includes the time spent stopped", w: ["2 hours of the 6 were stops"] }
    ] }
  }
};

NOTES.U966 = {
  notes: [
    { h: "Using speeds to plot" },
    { p: "If you know the speed and how long each part takes, use **distance = speed × time** to find each point." },
    { ex: { q: "Ayesha walks at 4 km/h for 1.5 hours, rests for 30 minutes, then gets a lift home at 12 km/h. List the points to plot.", w: ["Walk: 4 × 1.5 = 6 km. Point (1.5 h, 6 km)", "Rest: point (2 h, 6 km)", "Home: 6 ÷ 12 = 0.5 hours. Point (2.5 h, 0 km)"] } },
    { svg: DT({ x1: 3, y1: 8, xs: 0.5, ys: 1, gx: 0.25, gy: 0.5, ux: 100, uy: 24, xl: "Time (hours)", yl: "Distance from home (km)", dots: true }, [[[[0, 0], [1.5, 6], [2, 6], [2.5, 0]]]], "Ayesha's journey: (0, 0) to (1.5, 6), flat to (2, 6), then down to (2.5, 0)."), cap: "Ayesha's journey." },
    { tip: "Change minutes into hours before multiplying by a speed in km/h: 40 minutes = {40/60} = {2/3} hour." }
  ],
  sheet: {
    title: "Plotting Using Speeds",
    intro: "Use distance = speed × time for each part.",
    toolkit: ["D = S × T      T = D ÷ S", "Minutes → hours: ÷ 60"],
    sections: [
      { name: "Section A – Fluency", note: "How far is travelled?", cols: true, qs: [
        { q: "4 km/h for 1.5 hours", a: "6 km" }, { q: "60 km/h for 20 minutes", a: "20 km" },
        { q: "18 km/h for 40 minutes", a: "12 km", w: ["18 × {2/3}"] }, { q: "5 m/s for 2 minutes", a: "600 m", w: ["5 × 120"] }
      ] },
      { name: "Section B – Complete the table", note: "A coach leaves at 09:00 and travels at 30 km/h for 1 hour. It stops for 30 minutes, then travels at 40 km/h for 1.5 hours.", table: { head: ["Time", "Distance from the start"], rows: [
        { cells: ["09:00", null], ans: [null, "0 km"] },
        { cells: ["10:00", null], ans: [null, "30 km"] },
        { cells: ["10:30", null], ans: [null, "30 km"] },
        { cells: ["12:00", null], ans: [null, "90 km"] }
      ] } },
      { name: "Section C – Draw the graphs", qs: [
        { q: "Draw the coach's journey from Section B.", svg: DT(busO), a: "See the graph", asvg: DT({ ...busO, dots: true }, [[[[9, 0], [10, 30], [10.5, 30], [12, 90]]]], "The coach journey drawn: (9, 0), (10, 30), (10.5, 30), (12, 90).") },
        { q: "Raj cycles from home at 15 km/h for 40 minutes. He rests for 20 minutes, then cycles home at 20 km/h. Draw his journey. At what time (in minutes) does he get home?", svg: DT(rajO), a: "90 minutes", w: ["15 × {2/3} = 10 km", "Back: 10 ÷ 20 = 0.5 hours = 30 minutes"], asvg: DT({ ...rajO, dots: true }, [[[[0, 0], [40, 10], [60, 10], [90, 0]]]], "Raj's journey: (0, 0), (40, 10), (60, 10), (90, 0).") }
      ] },
      { name: "Section D – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Show 20 km/h for 30 minutes on a graph.", lines: ["I plotted the point at 30 minutes, 20 km."], a: "30 minutes, 10 km", w: ["In half an hour you go half of 20 km"] }
      ] }
    ],
    ext: { qs: [
      { q: "Car A leaves at 10:00 at 60 km/h. Car B leaves the same place at 10:30 at 90 km/h on the same road. Draw both journeys. When and where does B catch up with A?", svg: DT(carsO), a: "11:30, 90 km from the start", w: ["At 10:30, A is 30 km ahead", "B gains 30 km every hour, so 1 hour later"], asvg: DT(carsO, [[[[10, 0], [12.5, 150]], "A", [12.6, 145]], [[[10.5, 0], [12, 135]], "B", [12.1, 145]]], "Car A from (10, 0) to (12.5, 150). Car B from (10.5, 0) to (12, 135). They cross at (11.5, 90).", P => P.pt(11.5, 90)) }
    ] }
  }
};
})();
