// Year 9 Spring: Speed and rates. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, dot, cards, tbl, segBar } = window.D;

// Formula triangle: top letter, bottom-left, bottom-right.
const tri = (top, bl, br, label) => svg(200, 150, poly([[100, 10], [190, 140], [10, 140]], { fill: "rgba(29,78,216,0.08)" }) +
  ln(40, 96, 160, 96, { w: 2 }) + ln(100, 96, 100, 140, { w: 2 }) +
  t(100, 66, top, { size: 22, b: true }) + t(66, 120, bl, { size: 22, b: true }) + t(134, 120, br, { size: 22, b: true }), label, 180);

// A route of straight legs: stops = names, legs = [[above, below]].
function route(stops, legs, label) {
  const gap = 200, x0 = 30, y = 50; let s = "";
  legs.forEach(([a, b], i) => { const xa = x0 + i * gap, xb = xa + gap; s += ln(xa, y, xb, y, { w: 2.5 }) + t((xa + xb) / 2, y - 14, a, { size: 16, b: true }) + t((xa + xb) / 2, y + 26, b, { size: 16 }); });
  stops.forEach((n, i) => { s += dot(x0 + i * gap, y) + t(x0 + i * gap, y + 50, n, { size: 16, b: true }); });
  const W = x0 * 2 + legs.length * gap;
  return svg(W, 112, s, label, W).replace('class="dg"', 'class="dg big"');
}
const meet = svg(460, 110, ln(40, 50, 420, 50, { w: 2.5 }) + dot(40, 50) + dot(420, 50) + t(40, 84, "Car A", { size: 16, b: true }) + t(420, 84, "Car B", { size: 16, b: true }) +
  t(230, 34, "300 km", { size: 16, b: true }) + t(100, 22, "70 km/h →", { size: 15 }) + t(360, 22, "← 80 km/h", { size: 15 }), "Car A and car B are 300 km apart. Car A drives towards B at 70 km/h. Car B drives towards A at 80 km/h.", 460).replace('class="dg"', 'class="dg big"');
const trainTbl = tbl([["Station", "Time", "Distance from start"], ["Leeds", "09:15", "0 km"], ["York", "09:40", "40 km"], ["Newcastle", "10:40", "160 km"]], "Train timetable. Leeds 09:15, 0 km. York 09:40, 40 km. Newcastle 10:40, 160 km.", [130, 100, 200]);

NOTES.U151 = {
  notes: [
    { h: "Speed, distance and time" },
    { p: "Speed tells you how far something travels in one unit of time, for example kilometres per hour (km/h), miles per hour (mph) or metres per second (m/s)." },
    { svg: tri("D", "S", "T", "Formula triangle with D on top and S and T on the bottom."), cap: "Cover the one you want. S = D ÷ T, T = D ÷ S, D = S × T." },
    { ex: { q: "A car travels 180 km in 3 hours. Work out its average speed.", w: ["Speed = distance ÷ time", "180 ÷ 3 **= 60 km/h**"] } },
    { ex: { q: "A lorry travels at 45 mph for 4 hours. How far does it go?", w: ["Distance = speed × time", "45 × 4 **= 180 miles**"] } },
    { ex: { q: "A cyclist travels 240 m at 8 m/s. How long does it take?", w: ["Time = distance ÷ speed", "240 ÷ 8 **= 30 seconds**"] } },
    { h: "Hours and minutes" },
    { p: "If the speed is in km/h, the time must be in **hours**. Divide the minutes by 60." },
    { table: { head: ["Minutes", "15", "20", "30", "45", "12"], rows: [["Hours", "0.25", "{1/3}", "0.5", "0.75", "0.2"]] } },
    { ex: { q: "A bus travels 162 km in 2 hours 15 minutes. Work out its average speed.", w: ["15 minutes = 15 ÷ 60 = 0.25 hours, so the time is 2.25 hours", "162 ÷ 2.25 **= 72 km/h**"] } },
    { ex: { q: "A coach leaves at 10:45. It travels 150 km at 60 km/h. What time does it arrive?", w: ["Time = 150 ÷ 60 = 2.5 hours = 2 hours 30 minutes", "10:45 + 2 hours 30 minutes **= 13:15**"] } },
    { h: "Journeys in two parts" },
    { ex: { q: "Sam drives at 50 mph for 2 hours, then at 30 mph for 45 minutes. How far does he drive altogether?", w: ["First part: 50 × 2 = 100 miles", "Second part: 30 × 0.75 = 22.5 miles", "Total **= 122.5 miles**"] } },
    { h: "Metres per second" },
    { ex: { q: "Mia runs 3 km in 12 minutes 30 seconds. Work out her speed in m/s.", w: ["3 km = 3000 m", "12 minutes 30 seconds = 12 × 60 + 30 = 750 seconds", "3000 ÷ 750 **= 4 m/s**"] } },
    { ex: { q: "Change 54 km/h into m/s.", w: ["54 km = 54 000 m and 1 hour = 3600 seconds", "54 000 ÷ 3600 **= 15 m/s**"] } },
    { tip: "1.5 hours is 1 hour 30 minutes, not 1 hour 50 minutes. Multiply the decimal part by 60 to get minutes." }
  ],
  sheet: {
    title: "Calculating with Speed",
    intro: "Include units in every answer.",
    toolkit: ["S = D ÷ T      D = S × T      T = D ÷ S", "Minutes → hours: ÷ 60      km/h → m/s: × 1000 ÷ 3600"],
    sections: [
      { name: "Section A – Fluency", cols: 2, qs: [
        { q: "120 km in 2 hours. Find the speed.", a: "60 km/h", w: ["120 ÷ 2"] },
        { q: "84 km in 1.5 hours. Find the speed.", a: "56 km/h", w: ["84 ÷ 1.5"] },
        { q: "45 mph for 3 hours. Find the distance.", a: "135 miles", w: ["45 × 3"] },
        { q: "7 m/s for 40 seconds. Find the distance.", a: "280 m", w: ["7 × 40"] },
        { q: "200 m at 8 m/s. Find the time.", a: "25 seconds", w: ["200 ÷ 8"] },
        { q: "18 km at 12 km/h. Find the time.", a: "1 hour 30 minutes", w: ["18 ÷ 12 = 1.5 hours"] }
      ] },
      { name: "Section B – Time in hours", table: { head: ["Time", "In hours (decimal)"], rows: [
        { cells: ["30 minutes", null], ans: [null, "0.5"] },
        { cells: ["45 minutes", null], ans: [null, "0.75"] },
        { cells: ["12 minutes", null], ans: [null, "0.2"] },
        { cells: ["1 hour 6 minutes", null], ans: [null, "1.1"] },
        { cells: ["2 hours 15 minutes", null], ans: [null, "2.25"] },
        { cells: [null, "1.4"], ans: ["1 hour 24 minutes", null] }
      ] } },
      { name: "Section C – Problems", qs: [
        { q: "A train leaves at 09:40 and arrives at 11:10. It travels 135 km. Find its average speed.", a: "90 km/h", w: ["09:40 to 11:10 is 1 hour 30 minutes = 1.5 hours", "135 ÷ 1.5"] },
        { q: "A cyclist leaves at 14:20 and rides 24 km at 16 km/h. What time does she arrive?", a: "15:50", w: ["24 ÷ 16 = 1.5 hours = 1 hour 30 minutes", "14:20 + 1 hour 30 minutes"] },
        { q: "A car travels for 45 minutes at 64 km/h. How far does it go?", a: "48 km", w: ["45 minutes = 0.75 hours", "64 × 0.75"] },
        { q: "Ana drives at 60 mph for 2 hours, then at 40 mph for 30 minutes. How far does she drive altogether?", a: "140 miles", w: ["60 × 2 = 120 miles", "40 × 0.5 = 20 miles", "120 + 20"] }
      ] },
      { name: "Section D – Metres per second", qs: [
        { q: "A runner runs 5 km in 20 minutes 50 seconds. Find her speed in m/s.", a: "4 m/s", w: ["5 km = 5000 m", "20 × 60 + 50 = 1250 seconds", "5000 ÷ 1250"] },
        { q: "Change 72 km/h into m/s.", a: "20 m/s", w: ["72 000 m ÷ 3600 s"] },
        { q: "Change 90 km/h into m/s.", a: "25 m/s", w: ["90 000 m ÷ 3600 s"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A car travels 30 km in 45 minutes. Find its speed in km/h.", lines: ["30 ÷ 45 = 0.67 km/h"], a: "40 km/h", w: ["The time must be in hours: 45 minutes = 0.75 hours", "30 ÷ 0.75 = 40"] },
        { q: "How long does 100 km take at 80 km/h?", lines: ["100 ÷ 80 = 1.25 hours", "= 1 hour 25 minutes"], a: "1 hour 15 minutes", w: ["0.25 hours = 0.25 × 60 = 15 minutes"] }
      ] }
    ],
    ext: { qs: [
      { q: "Kat leaves A at 08:50 and drives to C through B. Work out the time she arrives at C and her average speed for the whole journey.", svg: route(["A", "B", "C"], [["48 km", "at 40 km/h"], ["30 km", "at 60 km/h"]], "A route from A to B to C. A to B is 48 km at 40 km/h. B to C is 30 km at 60 km/h."), a: "10:32 and 45.9 km/h", w: ["A to B: 48 ÷ 40 = 1.2 hours = 1 hour 12 minutes", "B to C: 30 ÷ 60 = 0.5 hours = 30 minutes", "Total 1 hour 42 minutes, so 08:50 + 1:42 = 10:32", "78 km ÷ 1.7 hours = 45.88…"] },
      { q: "The two cars start at the same time. How long until they meet?", svg: meet, a: "2 hours", w: ["Together they close the gap by 70 + 80 = 150 km each hour", "300 ÷ 150 = 2"] },
      { q: "Use the timetable. Which part of the journey is faster, and what is the average speed for the whole journey?", svg: trainTbl, a: "York to Newcastle; 112.9 km/h", w: ["Leeds to York: 40 km in 25 minutes, 40 ÷ {25/60} = 96 km/h", "York to Newcastle: 120 km in 1 hour = 120 km/h", "Whole: 160 km in 1 hour 25 minutes, 160 ÷ {85/60} = 112.94…"] }
    ] }
  }
};

const pool = (() => { const x = 40, y = 50, w = 240, h = 60, dx = 60, dy = -36; let s = "";
  s += poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { fill: "rgba(29,78,216,0.10)" }) + poly([[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]], { fill: "rgba(29,78,216,0.05)" }) + poly([[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]], { fill: "rgba(29,78,216,0.05)" });
  s += t(x + w / 2, y + h + 22, "10 m", { size: 16, b: true }) + t(x + w + dx / 2 + 14, y + h + dy / 2 + 14, "5 m", { size: 16, b: true, a: "start" }) + t(x - 8, y + h / 2, "1.2 m", { size: 16, b: true, a: "end" });
  return svg(380, 150, s, "A swimming pool shaped like a cuboid, 10 m long, 5 m wide and 1.2 m deep.", 380).replace('class="dg"', 'class="dg big"'); })();
const taps = cards([{ title: "Tap A", lines: ["fills the sink", "in 6 minutes"] }, { title: "Tap B", lines: ["fills the sink", "in 3 minutes"] }], { bw: 180 }, "Tap A fills the sink in 6 minutes. Tap B fills it in 3 minutes.");
const dl = segBar([{ v: 25, lab: "25%", fill: "rgba(29,78,216,0.28)" }, { v: 75, lab: "" }], { total: "2400 MB" }, "A download bar 25% full after 1 minute. The whole file is 2400 MB.");

NOTES.U256 = {
  notes: [
    { h: "Rates" },
    { p: "A **rate** tells you how much of one thing there is **per** one of another: bricks per hour, pounds per metre, litres per second. Speed is a rate too." },
    { ex: { q: "A builder lays 1380 bricks in 6 hours. How many bricks does he lay per hour?", w: ["Rate = total ÷ time", "1380 ÷ 6 **= 230 bricks per hour**"] } },
    { ex: { q: "Fabric costs £4.75 per metre. How much do 6.4 m cost?", w: ["Cost = rate × amount", "4.75 × 6.4 **= £30.40**"] } },
    { ex: { q: "A tank holds 900 litres. Water flows in at 2.5 litres per second. How long does it take to fill?", w: ["Time = total ÷ rate", "900 ÷ 2.5 = 360 seconds", "**= 6 minutes**"] } },
    { h: "Hours and minutes" },
    { ex: { q: "Jo earns £64.40 for 5 hours 36 minutes of work. What is her rate of pay?", w: ["36 minutes = 36 ÷ 60 = 0.6 hours, so 5.6 hours", "64.40 ÷ 5.6 **= £11.50 per hour**"] } },
    { ex: { q: "A 1800 MB file downloads at 12 MB per second. It starts at 10:58. When does it finish?", w: ["1800 ÷ 12 = 150 seconds", "150 seconds = 2 minutes 30 seconds", "**10:58 + 2 minutes 30 seconds = 11:00 and 30 seconds**"] } },
    { h: "Changing the units of a rate" },
    { ex: { q: "A pipe leaks at 25 ml per second. Write this rate in litres per hour.", w: ["1 hour = 3600 seconds", "25 × 3600 = 90 000 ml per hour", "90 000 ÷ 1000 **= 90 litres per hour**"] } },
    { tip: "The units tell you what to do: 'per hour' means divide by the number of hours." }
  ],
  sheet: {
    title: "Calculating with Rates",
    intro: "Include units in every answer.",
    toolkit: ["Rate = total ÷ time      Total = rate × time      Time = total ÷ rate", "Minutes → hours: ÷ 60      1 hour = 3600 seconds"],
    sections: [
      { name: "Section A – Fluency", cols: 2, qs: [
        { q: "960 leaflets are delivered in 4 hours. Find the rate per hour.", a: "240 leaflets per hour", w: ["960 ÷ 4"] },
        { q: "Rope costs £1.35 per metre. Find the cost of 12 m.", a: "£16.20", w: ["1.35 × 12"] },
        { q: "A bath holds 180 litres. It fills at 0.3 litres per second. How long does it take?", a: "10 minutes", w: ["180 ÷ 0.3 = 600 seconds"] },
        { q: "Ben earns £87 for 7 hours 30 minutes. Find his rate of pay.", a: "£11.60 per hour", w: ["7.5 hours", "87 ÷ 7.5"] },
        { q: "A typist types 3150 words in 45 minutes. Find the rate per minute.", a: "70 words per minute", w: ["3150 ÷ 45"] },
        { q: "Ribbon costs 85p per metre. Find the cost of 3.6 m.", a: "£3.06", w: ["0.85 × 3.6"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Rate", "Total", "Time"], rows: [
        { cells: ["4 litres per second", "600 litres", null], ans: [null, null, "150 seconds"] },
        { cells: ["15 MB per second", "1200 MB", null], ans: [null, null, "80 seconds"] },
        { cells: ["40 pages per minute", null, "6 minutes"], ans: [null, "240 pages", null] },
        { cells: ["£12.40 per hour", null, "3 hours 45 minutes"], ans: [null, "£46.50", null] }
      ] } },
      { name: "Section C – Problems", qs: [
        { q: "A 2700 MB game downloads at 18 MB per second. It starts at 19:57:30. When does it finish?", a: "20:00:00", w: ["2700 ÷ 18 = 150 seconds = 2 minutes 30 seconds", "19:57:30 + 2:30"] },
        { q: "A tap drips at 50 ml per second. Write this rate in litres per hour.", a: "180 litres per hour", w: ["50 × 3600 = 180 000 ml", "÷ 1000"] },
        { q: "A pump moves 120 litres per hour. Write this rate in ml per second.", a: "33.3 ml per second", w: ["120 litres = 120 000 ml", "120 000 ÷ 3600 = 33.33…"] },
        { q: "Fencing costs £18.50 per metre, plus £45 to fit it. How much does 24 m of fencing cost?", a: "£489", w: ["18.50 × 24 = £444", "444 + 45"] }
      ] },
      { name: "Section D – Comparing rates", qs: [
        { q: "Phone A downloads 45 MB in 9 seconds. Phone B downloads 64 MB in 16 seconds. Which is faster?", a: "Phone A", w: ["A: 45 ÷ 9 = 5 MB per second", "B: 64 ÷ 16 = 4 MB per second"] },
        { q: "Sam lays 420 bricks in 3 hours 30 minutes. Ali lays 300 bricks in 2 hours 20 minutes. Who is faster?", a: "Ali", w: ["Sam: 420 ÷ 3.5 = 120 bricks per hour", "Ali: 2 hours 20 minutes = {7/3} hours, 300 ÷ {7/3} = 128.6 bricks per hour"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Kim earns £52.80 for 4 hours 24 minutes. Find her rate of pay.", lines: ["52.80 ÷ 4.24 = £12.45 per hour"], a: "£12 per hour", w: ["24 minutes is not 0.24 hours", "24 ÷ 60 = 0.4, so 4.4 hours", "52.80 ÷ 4.4 = 12"] },
        { q: "A tap runs at 12 litres per minute. How long does it take to fill 300 litres?", lines: ["300 × 12 = 3600 minutes"], a: "25 minutes", w: ["Time = total ÷ rate", "300 ÷ 12 = 25"] }
      ] }
    ],
    ext: { qs: [
      { q: "The pool is filled at 2.5 litres per second. How long does it take to fill? Give your answer in hours and minutes. (1 m³ = 1000 litres)", svg: pool, a: "6 hours 40 minutes", w: ["Volume = 10 × 5 × 1.2 = 60 m³ = 60 000 litres", "60 000 ÷ 2.5 = 24 000 seconds", "24 000 ÷ 3600 = 6.66… hours = 6 hours 40 minutes"] },
      { q: "Both taps are turned on together. How long does it take to fill the sink?", svg: taps, a: "2 minutes", w: ["Each minute, A fills {1/6} and B fills {1/3} of the sink", "{1/6} + {1/3} = {1/2} of the sink each minute", "So 2 minutes"] },
      { q: "After 1 minute the download bar looks like this. At the same rate, how much longer will the download take? What is the rate in MB per second?", svg: dl, a: "3 more minutes; 10 MB per second", w: ["25% takes 1 minute, so 75% takes 3 minutes", "25% of 2400 = 600 MB in 60 seconds", "600 ÷ 60 = 10"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9SR = { route };
NOTES.U151.t = [
  ["A train travels 270 km in 3 hours. Work out its average speed.", 90, "Speed = distance ÷ time.", ["270 ÷ 3 = 90 km/h"], { u: "km/h" }],
  ["A van travels at 55 mph for 3 hours. How far does it go?", 165, "Distance = speed × time.", ["55 × 3 = 165 miles"], { u: "miles" }],
  ["A runner travels 360 m at 6 m/s. How long does it take?", 60, "Time = distance ÷ speed.", ["360 ÷ 6 = 60 seconds"], { u: "seconds" }],
  ["A car travels 207 km in 2 hours 30 minutes. Work out its average speed.", 82.8, "30 minutes = 0.5 hours.", ["Time = 2.5 hours", "207 ÷ 2.5 = 82.8 km/h"], { u: "km/h" }],
  ["A bus leaves at 09:50. It travels 105 km at 70 km/h. What time does it arrive?", "11:20|11.20|1120|11:20am|11:20 am", "Time = 105 ÷ 70 hours.", ["105 ÷ 70 = 1.5 hours = 1 hour 30 minutes", "09:50 + 1 hour 30 minutes = 11:20"], { label: "Time (like 14:05)" }],
  ["Jen drives at 60 mph for 1 hour 30 minutes, then at 40 mph for 15 minutes. How far does she drive altogether?", 100, "15 minutes = 0.25 hours.", ["First part: 60 × 1.5 = 90 miles", "Second part: 40 × 0.25 = 10 miles", "Total = 100 miles"], { u: "miles" }],
  ["Leo swims 400 m in 6 minutes 40 seconds. Work out his speed in m/s.", 1, "6 minutes 40 seconds = 400 seconds.", ["6 × 60 + 40 = 400 seconds", "400 ÷ 400 = 1 m/s"], { u: "m/s" }],
  ["Change 72 km/h into m/s.", 20, "72 km = 72 000 m and 1 hour = 3600 s.", ["72 000 ÷ 3600 = 20 m/s"], { u: "m/s" }]
];
NOTES.U151.g = [["Speed = distance ÷ [?time].", "1.5 hours is 1 hour [?30] minutes."], ["time", "30", "50"]];
NOTES.U256.t = [
  ["A printer prints 2160 pages in 8 minutes. How many pages does it print per minute?", 270, "Rate = total ÷ time.", ["2160 ÷ 8 = 270 pages per minute"], { u: "pages per minute" }],
  ["Carpet costs £12.50 per square metre. How much do 7.2 m² cost?", 90, "Cost = rate × amount.", ["12.50 × 7.2 = £90"], { u: "£" }],
  ["A pool holds 1500 litres. Water flows in at 2.5 litres per second. How long does it take to fill, in minutes?", 10, "Time = total ÷ rate, then change seconds to minutes.", ["1500 ÷ 2.5 = 600 seconds", "= 10 minutes"], { u: "minutes" }],
  ["Ravi earns £47.60 for 3 hours 30 minutes of work. What is his rate of pay?", 13.6, "30 minutes = 0.5 hours.", ["Time = 3.5 hours", "47.60 ÷ 3.5 = £13.60 per hour"], { u: "£" }],
  ["A 2400 MB file downloads at 15 MB per second. It starts at 14:58. When does it finish?", "15:00:40|15:00 and 40 seconds|15:00 40|3:00:40", "2400 ÷ 15 seconds.", ["2400 ÷ 15 = 160 seconds = 2 minutes 40 seconds", "14:58 + 2 minutes 40 seconds = 15:00 and 40 seconds"], { label: "Time (like 10:15:30)" }],
  ["A tap drips at 15 ml per second. Write this rate in litres per hour.", 54, "1 hour = 3600 seconds.", ["15 × 3600 = 54 000 ml per hour", "54 000 ÷ 1000 = 54 litres per hour"], { u: "litres per hour" }]
];
NOTES.U256.g = [["\"Per hour\" means [?divide] by the number of hours."], ["divide", "multiply"]];
})();
