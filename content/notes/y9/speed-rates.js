// Year 9 Spring: Speed and rates. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly } = window.D;

// Formula triangle: top letter, bottom-left, bottom-right.
const tri = (top, bl, br, label) => svg(200, 150, poly([[100, 10], [190, 140], [10, 140]], { fill: "rgba(29,78,216,0.08)" }) +
  ln(40, 96, 160, 96, { w: 2 }) + ln(100, 96, 100, 140, { w: 2 }) +
  t(100, 66, top, { size: 22, b: true }) + t(66, 120, bl, { size: 22, b: true }) + t(134, 120, br, { size: 22, b: true }), label, 180);

NOTES.U151 = {
  notes: [
    { h: "Speed, distance and time" },
    { p: "Speed tells you how far something travels in one unit of time, for example kilometres per hour (km/h) or metres per second (m/s)." },
    { svg: tri("D", "S", "T", "Formula triangle with D on top and S and T on the bottom."), cap: "Cover the one you want. D on top: S = D ÷ T, T = D ÷ S, D = S × T." },
    { key: ["Speed = {distance/time}", "Distance = speed × time", "Time = {distance/speed}"] },
    { ex: { q: "A car travels 150 km in 2.5 hours. Find its average speed.", w: ["150 ÷ 2.5 **= 60 km/h**"] } },
    { h: "Minutes and hours" },
    { p: "If the speed is in km/h, the time must be in **hours**. Divide minutes by 60 to change them into hours." },
    { table: { head: ["Minutes", "15", "20", "30", "45", "12"], rows: [["Hours", "0.25", "{1/3}", "0.5", "0.75", "0.2"]] } },
    { ex: { q: "A car drives at 70 km/h for 2 hours 15 minutes. How far does it go?", w: ["2 hours 15 minutes = 2.25 hours", "70 × 2.25 **= 157.5 km**"] } },
    { ex: { q: "How long does it take to cycle 18 km at 12 km/h?", w: ["18 ÷ 12 = 1.5 hours", "**= 1 hour 30 minutes**"] } },
    { tip: "1.5 hours is 1 hour 30 minutes, not 1 hour 50 minutes. Multiply the decimal part by 60 to get minutes." }
  ],
  sheet: {
    title: "Calculating with Speed",
    intro: "Include units in every answer.",
    toolkit: ["S = D ÷ T      D = S × T      T = D ÷ S", "Minutes → hours: ÷ 60"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "120 km in 2 hours. Find the speed.", a: "60 km/h" },
        { q: "84 km in 1.5 hours. Find the speed.", a: "56 km/h" },
        { q: "50 km/h for 3 hours. Find the distance.", a: "150 km" },
        { q: "70 km/h for 2 hours 15 minutes. Find the distance.", a: "157.5 km", w: ["70 × 2.25"] },
        { q: "18 km at 12 km/h. Find the time.", a: "1 hour 30 minutes", w: ["1.5 hours"] },
        { q: "200 m in 25 seconds. Find the speed.", a: "8 m/s" }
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
        { q: "A train leaves at 09:40 and arrives at 11:10. It travels 135 km. Find its average speed.", a: "90 km/h", w: ["1 hour 30 minutes = 1.5 hours", "135 ÷ 1.5"] },
        { q: "A cyclist leaves at 14:20 and rides 24 km at 16 km/h. What time does she arrive?", a: "15:50", w: ["24 ÷ 16 = 1.5 hours"] },
        { q: "A sprinter runs 100 m in 12.5 seconds. Find his speed in m/s.", a: "8 m/s" },
        { q: "A car travels for 45 minutes at 64 km/h. How far does it go?", a: "48 km", w: ["64 × 0.75"] }
      ] },
      { name: "Section D – Average speed", qs: [
        { q: "A driver goes 60 km in 1 hour, then 90 km in 2 hours. Find the average speed for the whole journey.", a: "50 km/h", w: ["Total distance 150 km, total time 3 hours"] },
        { q: "Mo walks 6 km to a park at 4 km/h and walks back at 6 km/h. Find his average speed for the whole walk.", a: "4.8 km/h", w: ["Times: 1.5 hours and 1 hour", "12 km ÷ 2.5 hours", "Not 5 km/h: you can't average the two speeds"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A car travels 30 km in 45 minutes. Find its speed in km/h.", lines: ["30 ÷ 45 = 0.67 km/h"], a: "40 km/h", w: ["Change 45 minutes into 0.75 hours first: 30 ÷ 0.75"] },
        { q: "How long does 100 km take at 80 km/h?", lines: ["100 ÷ 80 = 1.25 hours", "= 1 hour 25 minutes"], a: "1 hour 15 minutes", w: ["0.25 hours = 0.25 × 60 = 15 minutes"] }
      ] }
    ],
    ext: { qs: [
      { q: "Change 20 m/s into km/h.", a: "72 km/h", w: ["20 × 3600 = 72 000 m per hour", "÷ 1000"] },
      { q: "Two cars are 300 km apart. They drive towards each other at 70 km/h and 80 km/h. How long until they meet?", a: "2 hours", w: ["They close the gap at 150 km/h", "300 ÷ 150"] },
      { q: "Jo runs 400 m in 80 seconds. At the same speed, how long would she take to run 1.5 km? Give your answer in minutes.", a: "5 minutes", w: ["5 m/s", "1500 ÷ 5 = 300 seconds"] }
    ] }
  }
};

NOTES.U256 = {
  notes: [
    { h: "Rates" },
    { p: "A **rate** tells you how much of one thing there is **per** one of another: litres per minute, pages per minute, pounds per hour. Speed is a rate too." },
    { ex: { q: "A tap runs at 12 litres per minute. How long does it take to fill 300 litres?", w: ["300 ÷ 12 **= 25 minutes**"] } },
    { h: "Density" },
    { p: "Density is the mass of 1 cm³ of a material, measured in g/cm³." },
    { svg: tri("M", "D", "V", "Formula triangle with M on top and D and V on the bottom."), cap: "Density = mass ÷ volume. Mass = density × volume. Volume = mass ÷ density." },
    { ex: { q: "A metal block has mass 540 g and volume 200 cm³. Find its density.", w: ["540 ÷ 200 **= 2.7 g/cm³**"] } },
    { ex: { q: "Wood has density 0.6 g/cm³. Find the mass of 250 cm³ of wood.", w: ["0.6 × 250 **= 150 g**"] } },
    { h: "Pressure" },
    { p: "Pressure = {force/area}, measured in newtons per square metre (N/m²)." },
    { ex: { q: "A force of 600 N acts on an area of 2 m². Find the pressure.", w: ["600 ÷ 2 **= 300 N/m²**"] } },
    { tip: "The units tell you the formula: g/cm³ means grams ÷ cm³, so density = mass ÷ volume." }
  ],
  sheet: {
    title: "Calculating with Rates",
    intro: "Include units in every answer.",
    toolkit: ["Density = mass ÷ volume", "Pressure = force ÷ area      Rate = amount per one unit"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "A printer prints 24 pages a minute. How long does it take to print 360 pages?", a: "15 minutes" },
        { q: "A tap runs at 8 litres a minute. How much water flows in 10 minutes?", a: "80 litres" },
        { q: "Mass 540 g, volume 200 cm³. Find the density.", a: "2.7 g/cm³" },
        { q: "Density 8 g/cm³, volume 35 cm³. Find the mass.", a: "280 g" },
        { q: "Density 0.9 g/cm³, mass 450 g. Find the volume.", a: "500 cm³" },
        { q: "Force 600 N, area 2 m². Find the pressure.", a: "300 N/m²" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Mass", "Volume", "Density"], rows: [
        { cells: ["120 g", "15 cm³", null], ans: [null, null, "8 g/cm³"] },
        { cells: ["1000 g", null, "2.5 g/cm³"], ans: [null, "400 cm³", null] },
        { cells: [null, "30 cm³", "11.3 g/cm³"], ans: ["339 g", null, null] },
        { cells: ["63 g", "7 cm³", null], ans: [null, null, "9 g/cm³"] }
      ] } },
      { name: "Section C – Problems", qs: [
        { q: "A pool holds 45 000 litres. It is filled at 150 litres per minute. How many hours does it take to fill?", a: "5 hours", w: ["45 000 ÷ 150 = 300 minutes"] },
        { q: "Kim is paid £11.50 per hour. How much does she earn for 37.5 hours?", a: "£431.25" },
        { q: "One roll of wallpaper covers 5 m². A wall is 3 m high and 4.5 m wide. How many rolls are needed?", a: "3 rolls", w: ["13.5 ÷ 5 = 2.7, so round up"] },
        { q: "Gold has density 19.3 g/cm³. Find the mass of a gold cube with sides of 2 cm.", a: "154.4 g", w: ["Volume = 8 cm³", "19.3 × 8"] },
        { q: "A car uses 6 litres of fuel per 100 km. How much fuel does it use for 350 km?", a: "21 litres", w: ["3.5 × 6"] }
      ] },
      { name: "Section D – Comparing rates", qs: [
        { q: "Phone A downloads 45 MB in 9 seconds. Phone B downloads 64 MB in 16 seconds. Which is faster?", a: "Phone A", w: ["A: 5 MB/s. B: 4 MB/s"] },
        { q: "Block P has mass 300 g and volume 120 cm³. Block Q has mass 450 g and volume 200 cm³. Which is denser?", a: "Block P", w: ["P: 2.5 g/cm³. Q: 2.25 g/cm³"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A block has mass 540 g and volume 200 cm³. Find its density.", lines: ["200 ÷ 540 = 0.37 g/cm³"], a: "2.7 g/cm³", w: ["Density = mass ÷ volume: 540 ÷ 200"] },
        { q: "A tap runs at 12 litres per minute. How long does it take to fill 300 litres?", lines: ["300 × 12 = 3600 minutes"], a: "25 minutes", w: ["Divide by the rate: 300 ÷ 12"] }
      ] }
    ],
    ext: { qs: [
      { q: "200 cm³ of metal A (density 8 g/cm³) is mixed with 300 cm³ of metal B (density 3 g/cm³). Find the density of the mixture.", a: "5 g/cm³", w: ["Mass: 1600 + 900 = 2500 g", "Volume: 500 cm³"] },
      { q: "Tap A fills a sink in 6 minutes. Tap B fills it in 3 minutes. How long do both taps take together?", a: "2 minutes", w: ["Each minute: {1/6} + {1/3} = {1/2} of the sink"] },
      { q: "Change a density of 1.2 g/cm³ into kg/m³.", a: "1200 kg/m³", w: ["1 m³ = 1 000 000 cm³", "1.2 × 1 000 000 = 1 200 000 g = 1200 kg"] }
    ] }
  }
};
})();
