// Year 9 Spring: Direct proportion, inverse proportion, currency. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { plot } = window.D;

const petrol = plot({ xmin: 0, xmax: 10, ymin: 0, ymax: 15, ux: 30, uy: 14, xstep: 1, ystep: 3, gy: 1.5, xlab: "Litres", ylab: "Cost (£)" },
  P => P.seg(0, 0, 10, 15), "Graph of cost in pounds against litres of fuel: a straight line from (0, 0) to (10, 15).");
const petrolAns = plot({ xmin: 0, xmax: 10, ymin: 0, ymax: 15, ux: 30, uy: 14, xstep: 1, ystep: 3, gy: 1.5, xlab: "Litres", ylab: "Cost (£)" },
  P => P.seg(0, 0, 10, 15) + P.seg(6, 0, 6, 9, { dash: "5 4", w: 1.6 }) + P.seg(6, 9, 0, 9, { dash: "5 4", w: 1.6 }) + P.seg(0, 12, 8, 12, { dash: "5 4", w: 1.6 }) + P.seg(8, 12, 8, 0, { dash: "5 4", w: 1.6 }),
  "The fuel graph with dashed lines reading 6 litres to £9 and £12 to 8 litres.");
const inverse = plot({ xmin: 0, xmax: 12, ymin: 0, ymax: 24, ux: 26, uy: 8, xstep: 2, ystep: 4, gx: 1, gy: 2, xlab: "Workers", ylab: "Days" },
  P => P.fn(x => 24 / x, 1, 12) + [1, 2, 3, 4, 6, 8, 12].map(x => P.pt(x, 24 / x)).join(""), "Graph of days against workers for 24 worker-days: a curve through (1, 24), (2, 12), (3, 8), (4, 6), (6, 4), (8, 3) and (12, 2).");
const conv = (ans) => plot({ xmin: 0, xmax: 50, ymin: 0, ymax: 60, ux: 8, uy: 4.4, xstep: 10, ystep: 10, gx: 5, gy: 5, xlab: "Pounds (£)", ylab: "Euros (€)" },
  P => P.seg(0, 0, 50, 60) + (ans ? P.seg(30, 0, 30, 36, { dash: "5 4", w: 1.6 }) + P.seg(30, 36, 0, 36, { dash: "5 4", w: 1.6 }) + P.seg(0, 48, 40, 48, { dash: "5 4", w: 1.6 }) + P.seg(40, 48, 40, 0, { dash: "5 4", w: 1.6 }) : ""),
  "Conversion graph from pounds to euros: a straight line from (0, 0) to (50, 60)." + (ans ? " Dashed lines read £30 to €36 and €48 to £40." : ""));

NOTES.U721 = {
  notes: [
    { h: "What direct proportion means" },
    { p: "Two amounts are in **direct proportion** when they go up at the same rate: double one and the other doubles, halve one and the other halves." },
    { svg: petrol, cap: "Fuel at £1.50 a litre. A direct proportion graph is a straight line through (0, 0)." },
    { h: "The unitary method" },
    { p: "Find the value of **one**, then multiply." },
    { ex: { q: "6 pens cost £4.20. How much do 9 pens cost?", w: ["1 pen = 4.20 ÷ 6 = £0.70", "9 pens = 9 × 0.70 **= £6.30**"] } },
    { ex: { q: "A recipe for 4 people uses 300 g of flour. How much is needed for 10 people?", w: ["1 person: 300 ÷ 4 = 75 g", "10 people: 75 × 10 **= 750 g**"] } },
    { h: "Best buys" },
    { p: "To compare two deals, find the cost of the **same amount** of each." },
    { ex: { q: "Which is better value: 500 g for £1.80 or 750 g for £2.55?", w: ["Cost of 100 g: 180 ÷ 5 = 36p and 255 ÷ 7.5 = 34p", "**750 g is better value**"] } },
    { tip: "Ask yourself: if I buy more, should the answer be bigger? If yes, it is direct proportion." }
  ],
  sheet: {
    title: "Direct Proportion",
    intro: "Show the value of one each time.",
    toolkit: ["Find one, then multiply", "Direct proportion graph: straight line through (0, 0)"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "5 pens cost £3. How much do 8 pens cost?", a: "£4.80", w: ["1 pen = 60p"] },
        { q: "3 kg of apples cost £4.50. How much do 7 kg cost?", a: "£10.50", w: ["1 kg = £1.50"] },
        { q: "4 tickets cost £26. How much do 10 tickets cost?", a: "£65", w: ["1 ticket = £6.50"] },
        { q: "8 litres of fuel cost £12. How much do 5 litres cost?", a: "£7.50", w: ["1 litre = £1.50"] },
        { q: "A car goes 150 miles on 6 gallons. How far does it go on 10 gallons?", a: "250 miles", w: ["1 gallon = 25 miles"] },
        { q: "6 eggs make 15 pancakes. How many pancakes do 10 eggs make?", a: "25", w: ["1 egg = 2.5 pancakes"] }
      ] },
      { name: "Section B – Recipe", note: "This recipe makes pancakes for 4 people. Complete the table.", table: { head: ["Ingredient", "4 people", "6 people", "10 people"], rows: [
        { cells: ["Flour", "200 g", null, null], ans: [null, null, "300 g", "500 g"] },
        { cells: ["Eggs", "2", null, null], ans: [null, null, "3", "5"] },
        { cells: ["Milk", "300 ml", null, null], ans: [null, null, "450 ml", "750 ml"] },
        { cells: ["Butter", "50 g", null, null], ans: [null, null, "75 g", "125 g"] }
      ] } },
      { name: "Section C – Best buys", note: "Which is better value? Show your working.", qs: [
        { q: "Pack A: 6 rolls for £2.40.   Pack B: 10 rolls for £3.80.", a: "Pack B", w: ["A: 40p per roll. B: 38p per roll"] },
        { q: "Juice: 1.5 litres for £1.20, or 2 litres for £1.70.", a: "1.5 litres", w: ["80p per litre against 85p per litre"] },
        { q: "Rice: 500 g for £1.15, or 2 kg for £4.20.", a: "2 kg", w: ["Cost of 500 g from the 2 kg bag: 4.20 ÷ 4 = £1.05"] }
      ] },
      { name: "Section D – Graphs", qs: [
        { q: "The graph shows the cost of fuel. Use it to find the cost of 6 litres.", svg: petrol, a: "£9", asvg: petrolAns },
        { q: "Use the graph to find how many litres you can buy for £12.", a: "8 litres" },
        { q: "How can you tell from the graph that cost and litres are in direct proportion?", a: "It is a straight line through (0, 0)" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "4 books cost £18. How much do 6 books cost?", lines: ["2 more books, so 18 + 2 = £20"], a: "£27", w: ["Find one book: 18 ÷ 4 = £4.50, then × 6"] },
        { q: "5 m of rope costs £8. How much do 2 m cost?", lines: ["8 ÷ 2 = £4"], a: "£3.20", w: ["1 m = 8 ÷ 5 = £1.60, then × 2"] }
      ] }
    ],
    ext: { qs: [
      { q: "y is directly proportional to x. When x = 4, y = 12. Find a formula for y, then find y when x = 9.", a: "y = 3x, so y = 27" },
      { q: "A machine fills 240 bottles in 8 minutes. How long does it take to fill 1000 bottles? Give your answer in minutes and seconds.", a: "33 minutes 20 seconds", w: ["30 bottles per minute", "1000 ÷ 30 = 33.33… minutes"] },
      { q: "A recipe for 6 people uses 450 g of pasta. You have 1 kg. What is the most people you can feed?", a: "13", w: ["75 g per person", "1000 ÷ 75 = 13.3…, so 13 people"] }
    ] }
  }
};

NOTES.U357 = {
  notes: [
    { h: "What inverse proportion means" },
    { p: "Two amounts are in **inverse proportion** when one goes up as the other goes down at the same rate: double one and the other halves." },
    { p: "More workers means less time. A faster speed means less time for the same journey. Multiplying the two amounts always gives the same total." },
    { svg: inverse, cap: "24 days of work: 1 worker takes 24 days, 2 workers 12 days, 3 workers 8 days. Workers × days = 24 every time." },
    { h: "Method: find the total, then divide" },
    { ex: { q: "4 painters take 6 days to paint a house. How long would 3 painters take?", w: ["Total work: 4 × 6 = 24 painter-days", "3 painters: 24 ÷ 3 **= 8 days**"] } },
    { ex: { q: "A journey takes 3 hours at 40 mph. How long does it take at 60 mph?", w: ["Distance = 40 × 3 = 120 miles", "120 ÷ 60 **= 2 hours**"] } },
    { h: "Direct or inverse?" },
    { table: { head: ["Situation", "Type"], rows: [["Number of items and total cost", "direct"], ["Number of workers and time taken", "inverse"], ["Speed and time for the same journey", "inverse"], ["Time and distance at a steady speed", "direct"]] } },
    { tip: "Check your answer makes sense: fewer painters must take longer, so the answer should be more than 6 days." }
  ],
  sheet: {
    title: "Inverse Proportion",
    intro: "Find the total first, then divide.",
    toolkit: ["One doubles → the other halves", "Total = first × second, and it never changes"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "4 painters take 6 days. How long would 3 painters take?", a: "8 days", w: ["24 ÷ 3"] },
        { q: "6 taps fill a tank in 20 minutes. How long would 4 taps take?", a: "30 minutes", w: ["120 ÷ 4"] },
        { q: "5 workers build a wall in 12 hours. How long would 10 workers take?", a: "6 hours", w: ["60 ÷ 10"] },
        { q: "A journey takes 3 hours at 40 mph. How long does it take at 60 mph?", a: "2 hours", w: ["120 ÷ 60"] },
        { q: "Food for 8 dogs lasts 15 days. How long would it last 12 dogs?", a: "10 days", w: ["120 ÷ 12"] },
        { q: "2 pumps empty a pool in 9 hours. How long would 3 pumps take?", a: "6 hours", w: ["18 ÷ 3"] }
      ] },
      { name: "Section B – Complete the table", note: "A job takes 36 worker-days.", table: { head: ["Workers", "Days"], rows: [
        { cells: ["1", null], ans: [null, "36"] },
        { cells: ["2", null], ans: [null, "18"] },
        { cells: ["3", null], ans: [null, "12"] },
        { cells: [null, "6"], ans: ["6", null] },
        { cells: ["9", null], ans: [null, "4"] },
        { cells: [null, "3"], ans: ["12", null] }
      ] } },
      { name: "Section C – Direct or inverse?", cols: true, qs: [
        { q: "Number of pens and their total cost", a: "Direct" },
        { q: "Number of people sharing a pizza and the size of each share", a: "Inverse" },
        { q: "Speed and time taken for the same journey", a: "Inverse" },
        { q: "Distance travelled and time, at a steady speed", a: "Direct" },
        { q: "Number of builders and time to build a house", a: "Inverse" },
        { q: "Mass of potatoes and their cost", a: "Direct" }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "12 people share a prize and each gets £150. How much would each person get if 15 people shared it?", a: "£120", w: ["Prize = 12 × 150 = £1800", "1800 ÷ 15"] },
        { q: "Rice is packed into 24 bags of 250 g. How many 200 g bags could it fill instead?", a: "30 bags", w: ["24 × 250 = 6000 g", "6000 ÷ 200"] },
        { q: "3 machines can complete an order in 10 hours. After 4 hours, one machine breaks down. How much longer will the other two take to finish?", a: "9 hours", w: ["Work left: 3 machines × 6 hours = 18 machine-hours", "18 ÷ 2"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "4 builders take 6 days. How long would 8 builders take?", lines: ["Double the builders, so double the days: 12 days"], a: "3 days", w: ["More builders means less time. 24 ÷ 8 = 3"] },
        { q: "3 pipes fill a tank in 12 minutes. How long would 4 pipes take?", lines: ["12 ÷ 3 = 4", "4 × 4 = 16 minutes"], a: "9 minutes", w: ["That is direct proportion. Total = 3 × 12 = 36, then 36 ÷ 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "y is inversely proportional to x. When x = 4, y = 6. Find y when x = 3, and x when y = 2.", a: "y = 8 and x = 12", w: ["xy = 24"] },
      { q: "A journey takes 3 hours 12 minutes at 50 mph. How long does it take at 64 mph?", a: "2 hours 30 minutes", w: ["3.2 × 50 = 160 miles", "160 ÷ 64 = 2.5 hours"] },
      { q: "10 workers start a job that should take 12 days. After 4 days, 2 workers leave. How many days does the whole job take?", a: "14 days", w: ["Work left: 10 × 8 = 80 worker-days", "80 ÷ 8 = 10 more days", "4 + 10"] }
    ] }
  }
};

NOTES.U610 = {
  notes: [
    { h: "Exchange rates" },
    { p: "An **exchange rate** tells you how much of one currency you get for one unit of another, for example **£1 = €1.15**." },
    { key: ["Pounds → other currency: multiply by the rate", "Other currency → pounds: divide by the rate"] },
    { ex: { q: "£1 = €1.15. Change £80 into euros.", w: ["80 × 1.15 **= €92**"] } },
    { ex: { q: "£1 = €1.15. Change €230 into pounds.", w: ["230 ÷ 1.15 **= £200**"] } },
    { ex: { q: "£1 = 4.6 AED (UAE dirhams). A phone costs 1150 AED in Dubai and £260 in the UK. Where is it cheaper?", w: ["1150 ÷ 4.6 = £250", "**Dubai is cheaper by £10**"] } },
    { h: "Conversion graphs" },
    { svg: conv(false), cap: "£1 = €1.20. Go up from pounds to the line, then across to read euros." },
    { tip: "Check the size of your answer. If £1 buys more than one euro, you should have more euros than pounds." }
  ],
  sheet: {
    title: "Currency Conversion",
    intro: "Give money answers to 2 decimal places.",
    toolkit: ["£ → other: × rate", "Other → £: ÷ rate"],
    sections: [
      { name: "Section A – Fluency", note: "£1 = €1.15 and £1 = $1.25.", cols: true, qs: [
        { q: "Change £50 into euros.", a: "€57.50" }, { q: "Change £120 into euros.", a: "€138" }, { q: "Change £75 into dollars.", a: "$93.75" },
        { q: "Change €69 into pounds.", a: "£60" }, { q: "Change $500 into pounds.", a: "£400" }, { q: "Change €23 into pounds.", a: "£20" }
      ] },
      { name: "Section B – Complete the table", note: "£1 = 4.6 AED", table: { head: ["Pounds (£)", "Dirhams (AED)"], rows: [
        { cells: ["10", null], ans: [null, "46"] },
        { cells: ["250", null], ans: [null, "1150"] },
        { cells: [null, "92"], ans: ["20", null] },
        { cells: ["75", null], ans: [null, "345"] },
        { cells: [null, "1380"], ans: ["300", null] }
      ] } },
      { name: "Section C – Conversion graph", qs: [
        { q: "Use the graph to change £30 into euros.", svg: conv(false), a: "€36", asvg: conv(true) },
        { q: "Use the graph to change €48 into pounds.", a: "£40" },
        { q: "Use the graph to change £150 into euros.", a: "€180", w: ["£150 = 5 × £30"] }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "A jacket costs £64 in the UK and €78 in Spain. £1 = €1.15. Where is it cheaper, and by how much in pounds?", a: "UK, by £3.83", w: ["78 ÷ 1.15 = £67.826…", "67.83 − 64"] },
        { q: "Lena changes £400 into dollars at £1 = $1.25. She spends $380. She changes the rest back at £1 = $1.30. How many pounds does she get back?", a: "£92.31", w: ["400 × 1.25 = $500", "500 − 380 = $120", "120 ÷ 1.30 = 92.307…"] },
        { q: "A tablet costs 1250 AED in Dubai and £280 in the UK. £1 = 4.6 AED. Where is it cheaper, and by how much in pounds?", a: "Dubai, by £8.26", w: ["1250 ÷ 4.6 = £271.739…", "280 − 271.74"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "£1 = €1.15. Change €92 into pounds.", lines: ["92 × 1.15 = £105.80"], a: "£80", w: ["Changing into pounds means dividing: 92 ÷ 1.15"] },
        { q: "£1 = ¥190. Change £40 into yen.", lines: ["40 ÷ 190 = ¥0.21"], a: "¥7600", w: ["Changing from pounds means multiplying: 40 × 190"] }
      ] }
    ],
    ext: { qs: [
      { q: "£1 = €1.15 and €1 = $1.10. Change £200 into dollars.", a: "$253", w: ["200 × 1.15 = €230", "230 × 1.10"] },
      { q: "A bank takes 2% commission, then changes the rest at £1 = €1.15. How many euros do you get for £500?", a: "€563.50", w: ["98% of 500 = £490", "490 × 1.15"] },
      { q: "£1 = $1.25. How many pounds is $1 worth?", a: "£0.80", w: ["1 ÷ 1.25"] }
    ] }
  }
};
})();
