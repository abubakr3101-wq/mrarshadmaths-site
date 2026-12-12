// Year 9 Spring: Direct proportion, inverse proportion, currency. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { plot, cards, tbl } = window.D;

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

const big = x => x.replace('class="dg"', 'class="dg big"');
const muffins = cards([{ title: "Muffins (makes 10)", lines: ["250 g flour", "120 g sugar", "200 ml milk", "2 eggs"] }], { bw: 230 }, "Recipe for 10 muffins: 250 g flour, 120 g sugar, 200 ml milk, 2 eggs.");
const flapjack = cards([{ title: "Flapjacks (makes 12)", lines: ["300 g oats", "150 g butter", "90 g syrup", "60 g sugar"] }], { bw: 230 }, "Recipe for 12 flapjacks: 300 g oats, 150 g butter, 90 g syrup, 60 g sugar.");
const bars12 = cards([{ title: "Shop A", lines: ["Pack of 4", "£1.80"] }, { title: "Shop B", lines: ["Pack of 6", "£2.85"] }], { bw: 160 }, "Cereal bars. Shop A: pack of 4 for £1.80. Shop B: pack of 6 for £2.85.");
const plants = cards([{ title: "Shop A", lines: ["£3.20 each", "20% off"] }, { title: "Shop B", lines: ["5 for £14"] }], { bw: 160 }, "Plants. Shop A: £3.20 each with 20% off. Shop B: 5 for £14.");
const water = cards([{ title: "Shop P", lines: ["Pack of 6", "£2.70"] }, { title: "Shop Q", lines: ["Pack of 8", "£3.50"] }], { bw: 160 }, "Water bottles. Shop P: pack of 6 for £2.70. Shop Q: pack of 8 for £3.50.");
const pens = cards([{ title: "Shop X", lines: ["£1.20 each", "25% off"] }, { title: "Shop Y", lines: ["5 for £4.80"] }], { bw: 160 }, "Pens. Shop X: £1.20 each with 25% off. Shop Y: 5 for £4.80.");
const pasta = cards([{ title: "Pasta bake (serves 6)", lines: ["450 g pasta", "300 g sauce", "90 g cheese"] }, { title: "In the cupboard", lines: ["1 kg pasta", "600 g sauce", "200 g cheese"] }], { bw: 230 }, "Pasta bake for 6 people: 450 g pasta, 300 g sauce, 90 g cheese. In the cupboard: 1 kg pasta, 600 g sauce, 200 g cheese.");
const sizes = cards([{ title: "Small", lines: ["250 ml", "£1.10"] }, { title: "Medium", lines: ["400 ml", "£1.68"] }, { title: "Large", lines: ["1 litre", "£4.80", "10% off"] }], { bw: 130 }, "Shampoo. Small: 250 ml for £1.10. Medium: 400 ml for £1.68. Large: 1 litre for £4.80 with 10% off.");

NOTES.U721 = {
  notes: [
    { h: "Direct proportion" },
    { p: "Two amounts are in **direct proportion** when they go up at the same rate: double one and the other doubles, halve one and the other halves." },
    { h: "Multiplying and dividing" },
    { ex: { q: "A recipe for 4 people needs 60 g of flour. How much flour is needed for 12 people?", w: ["12 people is 4 people × 3", "60 × 3 **= 180 g**"] } },
    { ex: { q: "A recipe for 24 biscuits needs 180 g of sugar. How many biscuits can 45 g of sugar make?", w: ["45 g is 180 g ÷ 4", "24 ÷ 4 **= 6 biscuits**"] } },
    { h: "The unitary method" },
    { p: "When the numbers do not divide neatly, find the value of **one**, then multiply." },
    { ex: { q: "8 identical mugs cost £36. How much would 5 mugs cost?", w: ["1 mug = 36 ÷ 8 = £4.50", "5 mugs = 5 × 4.50 **= £22.50**"] } },
    { ex: { q: "Sam makes more than 10 muffins and uses 300 ml of milk. a) How many muffins does he make? b) How much sugar does he use?", svg: muffins, w: ["a) 300 ml is 200 ml × 1.5, so 10 × 1.5 **= 15 muffins**", "b) 120 × 1.5 **= 180 g**"] } },
    { h: "Best buys" },
    { p: "Find the cost of **one** item (the unit cost), or work out the cost of the **same number** of items at each shop." },
    { ex: { q: "6 rolls cost 90p at shop A. 8 rolls cost £1.12 at shop B. Which shop is better value?", w: ["Shop A: 90 ÷ 6 = 15p per roll", "Shop B: 112 ÷ 8 = 14p per roll", "**Shop B is better value**"] } },
    { ex: { q: "Which shop is cheaper for buying 12 cereal bars?", svg: bars12, w: ["Shop A: 12 ÷ 4 = 3 packs, 3 × 1.80 = £5.40", "Shop B: 12 ÷ 6 = 2 packs, 2 × 2.85 = £5.70", "**Shop A is cheaper**"] } },
    { ex: { q: "Is it cheaper to buy 10 plants from shop A or shop B?", svg: plants, w: ["Shop A: 10 × 3.20 = £32, then 20% off: 32 × 0.8 = £25.60", "Shop B: 10 is 2 lots of 5, 2 × 14 = £28", "**Shop A is cheaper**"] } },
    { tip: "Ask yourself: if I buy more, should the answer be bigger? If yes, it is direct proportion." }
  ],
  sheet: {
    title: "Direct Proportion",
    intro: "Show the value of one, or the multiplier, each time.",
    toolkit: ["Multiply or divide both amounts by the same number", "Unitary method: find one, then multiply"],
    sections: [
      { name: "Section A – Fluency", cols: 2, qs: [
        { q: "A recipe for 3 people uses 75 g of butter. How much butter is needed for 9 people?", a: "225 g", w: ["9 = 3 × 3", "75 × 3"] },
        { q: "30 biscuits need 240 g of flour. How many biscuits can 80 g of flour make?", a: "10", w: ["80 = 240 ÷ 3", "30 ÷ 3"] },
        { q: "7 notebooks cost £10.50. How much do 4 notebooks cost?", a: "£6", w: ["1 notebook = 10.50 ÷ 7 = £1.50", "4 × 1.50"] },
        { q: "5 m of fabric costs £18. How much do 8 m cost?", a: "£28.80", w: ["1 m = 18 ÷ 5 = £3.60", "8 × 3.60"] },
        { q: "A car goes 150 miles on 6 gallons. How far does it go on 10 gallons?", a: "250 miles", w: ["1 gallon = 25 miles", "10 × 25"] },
        { q: "6 eggs make 15 pancakes. How many pancakes do 10 eggs make?", a: "25", w: ["1 egg = 2.5 pancakes", "10 × 2.5"] }
      ] },
      { name: "Section B – Recipe", note: "This recipe makes pancakes for 4 people. Complete the table.", table: { head: ["Ingredient", "4 people", "6 people", "10 people"], rows: [
        { cells: ["Flour", "200 g", null, null], ans: [null, null, "300 g", "500 g"] },
        { cells: ["Eggs", "2", null, null], ans: [null, null, "3", "5"] },
        { cells: ["Milk", "300 ml", null, null], ans: [null, null, "450 ml", "750 ml"] },
        { cells: ["Butter", "50 g", null, null], ans: [null, null, "75 g", "125 g"] }
      ] } },
      { name: "Section C – Using a recipe", qs: [
        { q: "Ella makes more than 12 flapjacks and uses 450 g of oats. a) How many flapjacks does she make? b) How much syrup does she use?", svg: flapjack, a: "a) 18   b) 135 g", w: ["450 g is 300 g × 1.5", "a) 12 × 1.5 = 18", "b) 90 × 1.5 = 135"] }
      ] },
      { name: "Section D – Best buys", note: "Show your working.", qs: [
        { q: "Pack A has 6 rolls for £2.40. Pack B has 10 rolls for £3.80. Which pack is better value?", a: "Pack B", w: ["A: 240 ÷ 6 = 40p per roll", "B: 380 ÷ 10 = 38p per roll"] },
        { q: "Juice costs £1.20 for 1.5 litres, or £1.70 for 2 litres. Which is better value?", a: "1.5 litres", w: ["1.20 ÷ 1.5 = 80p per litre", "1.70 ÷ 2 = 85p per litre"] },
        { q: "Which shop is cheaper for buying 24 bottles of water?", svg: water, a: "Shop Q", w: ["P: 24 ÷ 6 = 4 packs, 4 × 2.70 = £10.80", "Q: 24 ÷ 8 = 3 packs, 3 × 3.50 = £10.50"] },
        { q: "Is it cheaper to buy 15 pens from shop X or shop Y?", svg: pens, a: "Shop X", w: ["X: 15 × 1.20 = £18, then 25% off: 18 × 0.75 = £13.50", "Y: 15 ÷ 5 = 3 lots, 3 × 4.80 = £14.40"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "4 books cost £18. How much do 6 books cost?", lines: ["2 more books, so 18 + 2 = £20"], a: "£27", w: ["Direct proportion means multiplying, not adding", "1 book = 18 ÷ 4 = £4.50", "6 × 4.50 = £27"] },
        { q: "5 m of rope costs £8. How much do 2 m cost?", lines: ["8 ÷ 2 = £4"], a: "£3.20", w: ["Find the cost of 1 m first", "1 m = 8 ÷ 5 = £1.60", "2 × 1.60 = £3.20"] }
      ] }
    ],
    ext: { qs: [
      { q: "The graph shows the cost of fuel. Find the cost of 1 litre, then the cost of 40 litres.", svg: big(petrol), a: "£1.50 and £60", w: ["10 litres cost £15", "1 litre = 15 ÷ 10 = £1.50", "40 × 1.50 = £60"] },
      { q: "What is the greatest number of people Jay can make the pasta bake for?", svg: pasta, a: "12 people", w: ["Per person: 75 g pasta, 50 g sauce, 15 g cheese", "Pasta: 1000 ÷ 75 = 13.3…   Sauce: 600 ÷ 50 = 12   Cheese: 200 ÷ 15 = 13.3…", "The sauce runs out first"] },
      { q: "Which size of shampoo is the best value?", svg: sizes, a: "Medium", w: ["Small: 110 ÷ 2.5 = 44p per 100 ml", "Medium: 168 ÷ 4 = 42p per 100 ml", "Large: 4.80 × 0.9 = £4.32, so 43.2p per 100 ml"] }
    ] }
  }
};

const shareTbl = tbl([["x", "4", "3", "?"], ["y", "6", "?", "2"]], "Table: when x = 4, y = 6. When x = 3, y is unknown. When y = 2, x is unknown.", [70, 80, 80, 80]);
const crew = cards([{ title: "Days 1 to 4", lines: ["10 workers"] }, { title: "From day 5", lines: ["8 workers"] }], { bw: 170 }, "A job planned for 10 workers over 12 days. 10 workers for days 1 to 4, then 8 workers from day 5.");
const printers = cards([{ title: "Old printers", lines: ["5 printers", "24 minutes"] }, { title: "New printers", lines: ["3 printers", "16 minutes"] }], { bw: 180 }, "5 old printers take 24 minutes. 3 new printers take 16 minutes.");

NOTES.U357 = {
  notes: [
    { h: "Inverse proportion" },
    { p: "Two amounts are in **inverse proportion** when one goes up as the other goes down at the same rate: double one and the other halves." },
    { p: "More workers means less time. Multiplying the two amounts always gives the same total." },
    { svg: inverse, cap: "A job takes 24 worker-days: 1 worker takes 24 days, 2 workers 12 days, 3 workers 8 days." },
    { h: "Using one" },
    { ex: { q: "It takes 1 printer 12 minutes to print some leaflets. How long would 4 identical printers take?", w: ["4 times as many printers, so a quarter of the time", "12 ÷ 4 **= 3 minutes**"] } },
    { ex: { q: "a) It takes 6 people 4 hours to paint a fence. How long would 1 person take? b) State one assumption you made.", w: ["a) 1 person does all the work alone: 6 × 4 **= 24 hours**", "b) **All the people paint at the same rate**"] } },
    { h: "When one amount goes up or down" },
    { ex: { q: "If 6 people share a box of chocolates, they get 10 each. How many would each get if 12 people shared the same box?", w: ["Twice as many people, so half as many each", "10 ÷ 2 **= 5 chocolates**"] } },
    { ex: { q: "If 4 people share a bag of sweets, they get 9 each. How many would each get if only 3 people shared it?", w: ["Total sweets: 4 × 9 = 36", "36 ÷ 3 **= 12 sweets**"] } },
    { h: "The unitary method" },
    { p: "Find the **total** (the time for one worker), then divide." },
    { ex: { q: "It takes 6 people 40 minutes to clean a café. How long would 8 people take?", w: ["1 person: 6 × 40 = 240 minutes", "8 people: 240 ÷ 8 **= 30 minutes**"] } },
    { h: "Comparing" },
    { ex: { q: "Would it be quicker to use 3 old printers or 2 new printers?", svg: printers, w: ["Old: 1 printer takes 5 × 24 = 120 minutes, so 3 take 120 ÷ 3 = 40 minutes", "New: 1 printer takes 3 × 16 = 48 minutes, so 2 take 48 ÷ 2 = 24 minutes", "**2 new printers are quicker**"] } },
    { tip: "Check your answer makes sense: fewer workers must take longer." }
  ],
  sheet: {
    title: "Inverse Proportion",
    intro: "Find the total first, then divide.",
    toolkit: ["One doubles → the other halves", "Total = first × second, and it stays the same"],
    sections: [
      { name: "Section A – Fluency", cols: 2, qs: [
        { q: "It takes 1 printer 20 minutes to print a batch of posters. How long would 5 identical printers take?", a: "4 minutes", w: ["20 ÷ 5"] },
        { q: "4 painters take 6 days. How long would 3 painters take?", a: "8 days", w: ["1 painter: 4 × 6 = 24 days", "24 ÷ 3"] },
        { q: "If 5 people share a pizza, they get 4 slices each. How many slices each if 10 people share it?", a: "2 slices", w: ["Total: 5 × 4 = 20 slices", "20 ÷ 10"] },
        { q: "If 6 people share some money, they get £15 each. How much each if 9 people share it?", a: "£10", w: ["Total: 6 × 15 = £90", "90 ÷ 9"] },
        { q: "Food for 8 dogs lasts 15 days. How long would it last 12 dogs?", a: "10 days", w: ["1 dog: 8 × 15 = 120 days", "120 ÷ 12"] },
        { q: "2 pumps empty a pool in 9 hours. How long would 3 pumps take?", a: "6 hours", w: ["1 pump: 2 × 9 = 18 hours", "18 ÷ 3"] }
      ] },
      { name: "Section B – Complete the table", note: "A job takes 36 worker-days.", table: { head: ["Workers", "Days"], rows: [
        { cells: ["1", null], ans: [null, "36"] },
        { cells: ["2", null], ans: [null, "18"] },
        { cells: ["3", null], ans: [null, "12"] },
        { cells: [null, "6"], ans: ["6", null] },
        { cells: ["9", null], ans: [null, "4"] },
        { cells: [null, "3"], ans: ["12", null] }
      ] } },
      { name: "Section C – Direct or inverse?", cols: 2, qs: [
        { q: "Number of pens and their total cost", a: "Direct" },
        { q: "Number of people sharing a pizza and the size of each share", a: "Inverse" },
        { q: "Speed and time taken for the same journey", a: "Inverse" },
        { q: "Distance travelled and time, at a steady speed", a: "Direct" },
        { q: "Number of builders and time to build a house", a: "Inverse" },
        { q: "Mass of potatoes and their cost", a: "Direct" }
      ] },
      { name: "Section D – Problems", qs: [
        { q: "a) It takes 3 people 8 hours to paint a hall. How long would it take 1 person? b) State one assumption you made.", a: "a) 24 hours   b) They all paint at the same rate", w: ["3 × 8 = 24"] },
        { q: "It takes 12 people 15 days to lay a road. How long would it take 9 people to do the same job?", a: "20 days", w: ["1 person: 12 × 15 = 180 days", "180 ÷ 9"] },
        { q: "Team A has 4 people and picks an orchard in 9 hours. Team B has 6 people and picks the same orchard in 5 hours. Which team would be quicker with 3 people?", a: "Team B", w: ["A: 1 person takes 4 × 9 = 36 hours, so 3 people take 12 hours", "B: 1 person takes 6 × 5 = 30 hours, so 3 people take 10 hours"] },
        { q: "3 machines can complete an order in 10 hours. After 4 hours, one machine breaks down. How much longer will the other two take to finish?", a: "9 hours", w: ["Work left: 3 machines × 6 hours = 18 machine-hours", "18 ÷ 2"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "4 builders take 6 days. How long would 8 builders take?", lines: ["Double the builders, so double the days: 12 days"], a: "3 days", w: ["More builders means less time", "1 builder: 4 × 6 = 24 days", "24 ÷ 8 = 3"] },
        { q: "3 pipes fill a tank in 12 minutes. How long would 4 pipes take?", lines: ["12 ÷ 3 = 4", "4 × 4 = 16 minutes"], a: "9 minutes", w: ["That treats it as direct proportion", "1 pipe: 3 × 12 = 36 minutes", "36 ÷ 4 = 9"] }
      ] }
    ],
    ext: { qs: [
      { q: "The graph shows how many days a job takes for different numbers of workers. a) How long do 4 workers take? b) How many workers are needed to finish in 3 days?", svg: big(inverse), a: "a) 6 days   b) 8 workers", w: ["1 worker takes 24 days", "a) 24 ÷ 4 = 6", "b) 24 ÷ 3 = 8"] },
      { q: "y is inversely proportional to x. Complete the table.", svg: shareTbl, a: "y = 8 and x = 12", w: ["x × y = 4 × 6 = 24", "24 ÷ 3 = 8", "24 ÷ 2 = 12"] },
      { q: "A job should take 10 workers 12 days. After 4 days, 2 workers leave. How many days does the whole job take?", svg: crew, a: "14 days", w: ["Total work: 10 × 12 = 120 worker-days", "After 4 days: 120 − 40 = 80 worker-days left", "80 ÷ 8 = 10 more days", "4 + 10 = 14"] }
    ] }
  }
};

const yenRates = cards([{ title: "Bank", lines: ["£1 = ¥188"] }, { title: "Airport", lines: ["£1 = ¥182"] }], { bw: 170 }, "Bank: £1 = 188 yen. Airport: £1 = 182 yen.");
const dollarRates = cards([{ title: "Shop A", lines: ["£1 = $1.20"] }, { title: "Shop B", lines: ["£1 = $1.25"] }], { bw: 170 }, "Shop A: £1 = $1.20. Shop B: £1 = $1.25.");
const euroRates = cards([{ title: "Shop C", lines: ["£1 = €1.10"] }, { title: "Shop D", lines: ["£1 = €1.16"] }], { bw: 170 }, "Shop C: £1 = €1.10. Shop D: £1 = €1.16.");
const dirhamRates = cards([{ title: "Exchange A", lines: ["£1 = 4.62 AED"] }, { title: "Exchange B", lines: ["£1 = 4.55 AED"] }], { bw: 180 }, "Exchange A: £1 = 4.62 AED. Exchange B: £1 = 4.55 AED.");
const commission = cards([{ title: "Shop E", lines: ["£1 = €1.18", "3% commission"] }, { title: "Shop F", lines: ["£1 = €1.15", "No commission"] }], { bw: 180 }, "Shop E: £1 = €1.18, and it takes 3% commission. Shop F: £1 = €1.15 with no commission.");
const chain = cards([{ title: "Pounds to euros", lines: ["£1 = €1.15"] }, { title: "Euros to dollars", lines: ["€1 = $1.10"] }], { bw: 190 }, "£1 = €1.15 and €1 = $1.10.");

NOTES.U610 = {
  notes: [
    { h: "Exchange rates" },
    { p: "An **exchange rate** tells you how much of one currency you get for one unit of another, for example **£1 = €1.14**." },
    { key: ["Pounds → other currency: multiply by the rate", "Other currency → pounds: divide by the rate"] },
    { ex: { q: "Use £1 = €1.14 to work out a) how much £60 is worth in euros, b) how much €91.20 is worth in pounds.", w: ["a) 60 × 1.14 **= €68.40**", "b) 91.20 ÷ 1.14 **= £80**"] } },
    { h: "Finding the rate" },
    { p: "Divide to find how much **one** unit is worth." },
    { ex: { q: "Ali changed $240 into €216. Complete the rate he used: $1 = €?", w: ["216 ÷ 240 = 0.9", "**$1 = €0.90**"] } },
    { h: "Comparing prices" },
    { ex: { q: "Headphones cost £52 on a British website and €61 on a German website. £1 = €1.16. Which website is cheaper?", w: ["Change £52 into euros: 52 × 1.16 = €60.32", "€60.32 is less than €61", "**The British website is cheaper**"] } },
    { h: "Comparing exchange rates" },
    { ex: { q: "Mo wants to change £200 into yen. How many more yen would he get at the bank than at the airport?", svg: yenRates, w: ["Bank: 200 × 188 = ¥37 600", "Airport: 200 × 182 = ¥36 400", "**¥1200 more**"] } },
    { ex: { q: "Ava wants $150. How much does this cost her in the cheaper shop?", svg: dollarRates, w: ["Shop A: 150 ÷ 1.20 = £125", "Shop B: 150 ÷ 1.25 = £120", "**£120 in shop B**"] } },
    { h: "Conversion graphs" },
    { svg: conv(false), cap: "£1 = €1.20. Go up from pounds to the line, then across to read euros." },
    { tip: "Check the size of your answer. If £1 buys more than one euro, you should have more euros than pounds." }
  ],
  sheet: {
    title: "Currency Conversion",
    intro: "Give money answers to 2 decimal places.",
    toolkit: ["£ → other: × rate", "Other → £: ÷ rate"],
    sections: [
      { name: "Section A – Fluency", note: "£1 = €1.15 and £1 = $1.25.", cols: 2, qs: [
        { q: "Change £50 into euros.", a: "€57.50", w: ["50 × 1.15"] }, { q: "Change £120 into euros.", a: "€138", w: ["120 × 1.15"] }, { q: "Change £75 into dollars.", a: "$93.75", w: ["75 × 1.25"] },
        { q: "Change €69 into pounds.", a: "£60", w: ["69 ÷ 1.15"] }, { q: "Change $500 into pounds.", a: "£400", w: ["500 ÷ 1.25"] }, { q: "Change €23 into pounds.", a: "£20", w: ["23 ÷ 1.15"] }
      ] },
      { name: "Section B – Complete the table", note: "£1 = 4.6 AED", table: { head: ["Pounds (£)", "Dirhams (AED)"], rows: [
        { cells: ["10", null], ans: [null, "46"] },
        { cells: ["250", null], ans: [null, "1150"] },
        { cells: [null, "92"], ans: ["20", null] },
        { cells: ["75", null], ans: [null, "345"] },
        { cells: [null, "1380"], ans: ["300", null] }
      ] } },
      { name: "Section C – Find the rate", cols: 2, qs: [
        { q: "£50 was changed into €58. Complete: £1 = €?", a: "£1 = €1.16", w: ["58 ÷ 50"] },
        { q: "$400 was changed into €372. Complete: $1 = €?", a: "$1 = €0.93", w: ["372 ÷ 400"] },
        { q: "£80 was changed into 368 AED. Complete: £1 = ? AED", a: "£1 = 4.6 AED", w: ["368 ÷ 80"] },
        { q: "£250 was changed into $315. Complete: £1 = $?", a: "£1 = $1.26", w: ["315 ÷ 250"] }
      ] },
      { name: "Section D – Conversion graph", qs: [
        { q: "Use the graph to change £30 into euros.", svg: big(conv(false)), a: "€36", asvg: big(conv(true)) },
        { q: "Use the graph to change €48 into pounds.", a: "£40" },
        { q: "Use the graph to change £150 into euros.", a: "€180", w: ["£150 = 5 × £30", "5 × 36"] }
      ] },
      { name: "Section E – Comparing", qs: [
        { q: "A jacket costs £64 in the UK and €78 in Spain. £1 = €1.15. Where is it cheaper?", a: "UK", w: ["64 × 1.15 = €73.60", "€73.60 is less than €78"] },
        { q: "A tablet costs 1250 AED in Dubai and £280 in the UK. £1 = 4.6 AED. Where is it cheaper, and by how much in pounds?", a: "Dubai, by £8.26", w: ["1250 ÷ 4.6 = £271.739…", "280 − 271.74 = 8.26"] },
        { q: "Zara changes £150 into dirhams. How many more dirhams does she get at exchange A than at exchange B?", svg: dirhamRates, a: "10.50 AED", w: ["A: 150 × 4.62 = 693 AED", "B: 150 × 4.55 = 682.50 AED", "693 − 682.50"] },
        { q: "Leo wants €330. How much does this cost him in the cheaper shop?", svg: euroRates, a: "£284.48 in shop D", w: ["C: 330 ÷ 1.10 = £300", "D: 330 ÷ 1.16 = £284.482…"] }
      ] },
      { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "£1 = €1.15. Change €92 into pounds.", lines: ["92 × 1.15 = £105.80"], a: "£80", w: ["Changing into pounds means dividing", "92 ÷ 1.15 = 80"] },
        { q: "£1 = ¥190. Change £40 into yen.", lines: ["40 ÷ 190 = ¥0.21"], a: "¥7600", w: ["Changing from pounds means multiplying", "40 × 190 = 7600"] }
      ] }
    ],
    ext: { qs: [
      { q: "Change £200 into dollars.", svg: chain, a: "$253", w: ["200 × 1.15 = €230", "230 × 1.10 = $253"] },
      { q: "Kai changes £500 into euros. Which shop gives him more euros, and how many more?", svg: commission, a: "Shop F, €2.70 more", w: ["E: 3% of £500 = £15, so he changes £485", "485 × 1.18 = €572.30", "F: 500 × 1.15 = €575", "575 − 572.30 = 2.70"] },
      { q: "Use the graph to find the exchange rate £1 = €?. Then change €300 into pounds.", svg: big(conv(false)), a: "£1 = €1.20 and £250", w: ["£50 = €60, so £1 = 60 ÷ 50 = €1.20", "300 ÷ 1.20 = £250"] }
    ] }
  }
};
const GBP = { u: "£" };
NOTES.U721.t = [
  ["A recipe for 3 people needs 75 g of rice. How much rice is needed for 12 people?", 300, "12 people is 3 people × 4.", ["12 = 3 × 4", "75 × 4 = 300 g"], { u: "g" }],
  ["A recipe for 30 cookies needs 240 g of flour. How many cookies can 80 g of flour make?", 10, "80 g is 240 g ÷ 3.", ["80 = 240 ÷ 3", "30 ÷ 3 = 10 cookies"], { u: "cookies" }],
  ["6 identical notebooks cost £10.50. How much would 4 notebooks cost?", 7, "Find the cost of 1 notebook.", ["1 notebook = 10.50 ÷ 6 = £1.75", "4 notebooks = 4 × 1.75 = £7"], GBP],
  ["Jo makes flapjacks using 450 g of oats. a) How many flapjacks does she make? b) How much butter does she use?", [["a) Flapjacks", 18], ["b) Butter", 225, { u: "g" }]], "450 g is 300 g × 1.5.", ["a) 450 ÷ 300 = 1.5, so 12 × 1.5 = 18 flapjacks", "b) 150 × 1.5 = 225 g"], { svg: flapjack }],
  ["5 apples cost 80p at shop A. 7 apples cost £1.19 at shop B. Which shop is better value?", { pick: ["Shop A", "Shop B"], i: 1 }, "Find the cost of 1 apple at each shop.", ["Shop A: 80 ÷ 5 = 16p each", "Shop B: 119 ÷ 7 = 17p each", "Shop A is better value"]],
  ["Which shop is cheaper for buying 24 bottles of water?", { pick: ["Shop P", "Shop Q"], i: 1 }, "How many packs do you need at each shop?", ["Shop P: 24 ÷ 6 = 4 packs, 4 × 2.70 = £10.80", "Shop Q: 24 ÷ 8 = 3 packs, 3 × 3.50 = £10.50", "Shop Q is cheaper"], { svg: water }],
  ["Is it cheaper to buy 10 pens from shop X or shop Y?", { pick: ["Shop X", "Shop Y"], i: 0 }, "Shop X: 10 × £1.20, then 25% off.", ["Shop X: 10 × 1.20 = £12, then 25% off: 12 × 0.75 = £9", "Shop Y: 2 lots of 5: 2 × 4.80 = £9.60", "Shop X is cheaper"], { svg: pens }]
];
NOTES.U721.t[4] = ["5 apples cost 80p at shop A. 7 apples cost £1.19 at shop B. Which shop is better value?", { pick: ["Shop A", "Shop B"], i: 0 }, "Find the cost of 1 apple at each shop.", ["Shop A: 80 ÷ 5 = 16p each", "Shop B: 119 ÷ 7 = 17p each", "Shop A is better value"]];
NOTES.U721.g = [["In direct proportion, if one amount doubles, the other [?doubles].", "To compare value for money, find the cost of [?one|1] item."], ["doubles", "halves", "one"]];
NOTES.U357.t = [
  ["It takes 1 pump 20 minutes to empty a pool. How long would 5 identical pumps take?", 4, "5 times as many pumps, so a fifth of the time.", ["20 ÷ 5 = 4 minutes"], { u: "minutes" }],
  ["It takes 5 people 6 hours to clear a garden. How long would 1 person take?", 30, "1 person does all the work alone.", ["5 × 6 = 30 hours", "Assumption: everyone works at the same rate"], { u: "hours" }],
  ["If 4 people share a pizza, they get 6 slices each. How many would each get if 8 people shared the same pizza?", 3, "Twice as many people, so half as many each.", ["6 ÷ 2 = 3 slices"], { u: "slices" }],
  ["If 5 people share a bag of marbles, they get 12 each. How many would each get if only 4 people shared it?", 15, "Find the total first.", ["Total: 5 × 12 = 60", "60 ÷ 4 = 15 marbles"], { u: "marbles" }],
  ["It takes 4 people 45 minutes to set up a hall. How long would 6 people take?", 30, "Find how long 1 person would take.", ["1 person: 4 × 45 = 180 minutes", "6 people: 180 ÷ 6 = 30 minutes"], { u: "minutes" }],
  ["4 old printers take 30 minutes. 2 new printers take 36 minutes. Would it be quicker to use 3 old printers or 3 new printers?", { pick: ["3 old printers", "3 new printers"], i: 0 }, "Find how long 1 printer of each kind takes.", ["Old: 1 takes 4 × 30 = 120 min, so 3 take 40 min", "New: 1 takes 2 × 36 = 72 min, so 3 take 24 min", "3 new printers are quicker"]]
];
NOTES.U357.t[5][1] = { pick: ["3 old printers", "3 new printers"], i: 1 };
NOTES.U357.g = [["In inverse proportion, if one amount doubles, the other [?halves].", "More workers means [?less] time."], ["halves", "doubles", "less", "more"]];
NOTES.U610.t = [
  ["Use £1 = €1.15 to work out a) how much £80 is worth in euros, b) how much €69 is worth in pounds.", [["a) Euros", 92, { u: "€" }], ["b) Pounds", 60, { u: "£" }]], "Pounds to euros: × 1.15. Euros to pounds: ÷ 1.15.", ["a) 80 × 1.15 = €92", "b) 69 ÷ 1.15 = £60"]],
  ["Zoe changed $300 into €285. Complete the rate she used: $1 = €?", 0.95, "285 ÷ 300.", ["285 ÷ 300 = 0.95", "$1 = €0.95"], { pre: "$1 = €" }],
  ["A game costs £45 on a British website and €54 on a French website. £1 = €1.18. Which website is cheaper?", { pick: ["British", "French"], i: 0 }, "Change £45 into euros.", ["45 × 1.18 = €53.10", "€53.10 is less than €54", "The British website is cheaper"]],
  ["Kim wants to change £300 into dirhams. How many more dirhams would she get at Exchange A than at Exchange B?", 21, "Work out both amounts.", ["A: 300 × 4.62 = 1386 AED", "B: 300 × 4.55 = 1365 AED", "21 AED more"], { svg: dirhamRates, u: "AED" }],
  ["Ben wants €230. How much does this cost him in the cheaper shop?", 198.28, "Divide by each rate.", ["Shop C: 230 ÷ 1.10 = £209.09", "Shop D: 230 ÷ 1.16 = £198.28", "£198.28 in shop D"], { svg: euroRates, u: "£" }]
];
NOTES.U610.g = [["To change pounds into another currency, [?multiply] by the rate.", "To change back into pounds, [?divide] by the rate."], ["multiply", "divide"]];
})();
