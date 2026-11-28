// Year 9 Summer: Collecting and presenting data. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, sector, flow } = window.D;
const INK = "#17223b", SHADES = ["rgba(29,78,216,0.45)", "rgba(29,78,216,0.25)", "rgba(29,78,216,0.12)", "#ffffff", "rgba(29,78,216,0.6)"];
const big = s => s.replace('class="dg"', 'class="dg big"');

// Bar chart: categories along the bottom, frequency up the side.
function barChart(cats, vals, o = {}) {
  const ymax = o.ymax, ys = o.ystep || 1, H = 180, bw = 44, gap = 22, x0 = 46, y0 = 16, W = x0 + cats.length * (bw + gap) + 10, Y = v => y0 + H - v / ymax * H;
  let s = "";
  for (let v = 0; v <= ymax + 1e-9; v += ys) { s += ln(x0, Y(v), W - 6, Y(v), { c: "#c9d6f0", w: 1 }) + t(x0 - 8, Y(v), String(v), { size: 12, a: "end" }); }
  cats.forEach((c, i) => { const x = x0 + gap / 2 + i * (bw + gap); s += `<rect x="${x}" y="${Y(vals[i]).toFixed(1)}" width="${bw}" height="${(vals[i] / ymax * H).toFixed(1)}" fill="rgba(29,78,216,0.28)" stroke="${INK}" stroke-width="1.6"/>` + t(x + bw / 2, y0 + H + 16, c, { size: 13 }); });
  s += ln(x0, y0, x0, y0 + H) + ln(x0, y0 + H, W - 6, y0 + H);
  s += t(14, y0 + H / 2, o.ylab || "Frequency", { size: 13 }).replace("<text ", `<text transform="rotate(-90 14 ${y0 + H / 2})" `);
  return svg(W, y0 + H + 34, s, o.label || "A bar chart.", W);
}
// Pie chart from frequencies, with category labels on the slices.
function pieChart(cats, vals, o = {}) {
  const R = o.r || 80, c = R + 70, tot = vals.reduce((a, b) => a + b, 0);
  let s = "", a = 90;
  vals.forEach((v, i) => { const d = v / tot * 360, m = (a - d / 2) * Math.PI / 180; s += sector(c, c, R, a - d, a, { fill: SHADES[i % SHADES.length], w: 1.6 }); const lr = R + 26; s += t(c + lr * Math.cos(m), c - lr * Math.sin(m), cats[i] + (o.angles ? ` ${Math.round(d)}°` : ""), { size: 13 }); a -= d; });
  return svg(2 * c, 2 * c, s, o.label || "A pie chart.", 2 * c);
}
const blankCircle = (R = 80) => svg(2 * R + 20, 2 * R + 20, `<circle cx="${R + 10}" cy="${R + 10}" r="${R}" fill="none" stroke="#000" stroke-width="1.6"/><circle cx="${R + 10}" cy="${R + 10}" r="2.5" fill="#000"/>` + ln(R + 10, R + 10, R + 10, 10, { w: 1.6 }), "A circle with its centre and one radius drawn, ready for a pie chart.", 2 * R + 20);

const tree = flow(520, 230, [
  { x: 200, y: 10, w: 120, h: 40, text: "Data" },
  { x: 40, y: 90, w: 170, h: 40, text: "Qualitative" }, { x: 310, y: 90, w: 170, h: 40, text: "Quantitative" },
  { x: 240, y: 175, w: 130, h: 40, text: "Discrete" }, { x: 385, y: 175, w: 130, h: 40, text: "Continuous" }
], [{ from: [240, 50], to: [140, 88] }, { from: [280, 50], to: [380, 88] }, { from: [370, 130], to: [310, 173] }, { from: [420, 130], to: [445, 173] }], "Data splits into qualitative and quantitative. Quantitative splits into discrete and continuous.");

NOTES.U322 = {
  notes: [
    { h: "Words or numbers?" },
    { svg: tree, cap: "The types of data." },
    { table: { head: ["Type", "Meaning", "Examples"], rows: [["Qualitative", "words or categories", "eye colour, type of pet"], ["Quantitative", "numbers", "height, number of siblings"], ["Discrete", "counted: only certain values", "number of people, shoe size"], ["Continuous", "measured: any value in a range", "height, time, mass"]] } },
    { h: "Who collected it?" },
    { list: ["**Primary data**: you collect it yourself, for example with a survey or an experiment.", "**Secondary data**: someone else collected it, for example a website or the census."] },
    { ex: { q: "Describe the data 'time taken to run 100 m'.", w: ["It is a number, so quantitative", "It is measured and can take any value, so **quantitative, continuous**"] } },
    { ex: { q: "Is shoe size discrete or continuous?", w: ["Shoe sizes go 5, 5.5, 6, ... with nothing in between", "**Discrete**"] } },
    { h: "Good survey questions" },
    { p: "Response boxes must not overlap and must cover every possible answer. A **sample** should be chosen at random, so it is not **biased**." },
    { tip: "Discrete data can still be a decimal (shoe size 5.5). The test is whether it is counted or measured." }
  ],
  sheet: {
    title: "Types of Data",
    intro: "Give a reason where you are asked.",
    toolkit: ["Qualitative: words      Quantitative: numbers", "Discrete: counted      Continuous: measured"],
    sections: [
      { name: "Section A – Fluency", note: "Qualitative or quantitative?", cols: true, qs: [
        { q: "Eye colour", a: "Qualitative" },
        { q: "Number of pets", a: "Quantitative" },
        { q: "Favourite sport", a: "Qualitative" },
        { q: "Mass of an apple", a: "Quantitative" },
        { q: "Make of car", a: "Qualitative" },
        { q: "Temperature", a: "Quantitative" }
      ] },
      { name: "Section B – Discrete or continuous?", table: { head: ["Data", "Discrete or continuous"], rows: [
        { cells: ["Number of goals scored", null], ans: [null, "Discrete"] },
        { cells: ["Height of a plant", null], ans: [null, "Continuous"] },
        { cells: ["Time to finish a puzzle", null], ans: [null, "Continuous"] },
        { cells: ["Number of cars in a car park", null], ans: [null, "Discrete"] },
        { cells: ["Shoe size", null], ans: [null, "Discrete"] },
        { cells: ["Mass of a parcel", null], ans: [null, "Continuous"] }
      ] } },
      { name: "Section C – Primary or secondary?", qs: [
        { q: "Jen counts the cars passing her school. Is this primary or secondary data?", a: "Primary" },
        { q: "Ben uses a website to find the populations of 10 cities. Is this primary or secondary data?", a: "Secondary" },
        { q: "Give one advantage and one disadvantage of using secondary data.", a: "Quick and cheap; it may be out of date or not quite what you need" }
      ] },
      { name: "Section D – Surveys", qs: [
        { q: "A survey asks, 'How many hours of TV did you watch last week?' The boxes are 0–5, 5–10, 10–15 and 15–20. Give two problems with these boxes.", a: "They overlap, and there is no box for more than 20", w: ["5, 10 and 15 are each in two boxes", "Better: 0 to under 5, 5 to under 10, ..., 20 or more"] },
        { q: "To find out how often people exercise, Lee asks 20 people leaving a gym. Explain why the sample is biased.", a: "People leaving a gym exercise more than most people", w: ["Ask a random sample of the whole population instead"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Is shoe size discrete or continuous?", lines: ["Continuous, because it can be 5.5."], a: "Discrete", w: ["Only certain values are possible: there is no size 5.3"] },
        { q: "Is 'number of siblings' qualitative or quantitative?", lines: ["Qualitative, because it is about your family."], a: "Quantitative (discrete)", w: ["The answer is a number"] }
      ] }
    ],
    ext: { qs: [
      { q: "Is age discrete or continuous? Explain.", a: "Continuous", w: ["Age changes all the time; we usually round it down to whole years, which makes it look discrete"] },
      { q: "Write a survey question, with response boxes, to find how many books students read last month.", a: "For example: 0, 1–2, 3–4, 5 or more", w: ["Boxes must not overlap and must cover every answer"] },
      { q: "A school has 600 students. Describe how to choose a random sample of 30.", a: "Number the students 1 to 600 and pick 30 numbers at random", w: ["For example with a random number generator"] }
    ] }
  }
};

const SPORT = [["Football", 15], ["Rugby", 10], ["Tennis", 20], ["Other", 15]];
const FRUIT = [["Apple", 8], ["Banana", 5], ["Grape", 3], ["Orange", 4]];
const PETS = [["Dog", 12], ["Cat", 9], ["Fish", 6], ["Rabbit", 3], ["Other", 6]];

NOTES.U571 = {
  notes: [
    { h: "Choosing a chart" },
    { table: { head: ["Chart", "Use it to show"], rows: [["Bar chart", "how many are in each category"], ["Pie chart", "how a whole is shared out (proportions)"], ["Dual bar chart", "two groups side by side"], ["Scatter graph", "a relationship between two variables"], ["Line graph", "how something changes over time"]] } },
    { h: "Pie charts" },
    { key: ["Angle = {frequency/total} × 360°"] },
    { ex: { q: "60 people chose their favourite sport: Football 15, Rugby 10, Tennis 20, Other 15. Find the angles for a pie chart.", svg: pieChart(SPORT.map(r => r[0]), SPORT.map(r => r[1]), { angles: true, label: "Pie chart: Football 90, Rugby 60, Tennis 120, Other 90 degrees." }), w: ["360 ÷ 60 = 6° for each person", "Football 15 × 6 = 90°, Rugby 60°, Tennis 120°, Other 90°", "**Check: 90 + 60 + 120 + 90 = 360°**"] } },
    { ex: { q: "In a pie chart of 72 people, the angle for cats is 100°. How many people chose cats?", w: ["{100/360} × 72", "**= 20 people**"] } },
    { h: "Bar charts" },
    { svg: barChart(SPORT.map(r => r[0]), SPORT.map(r => r[1]), { ymax: 20, ystep: 5, label: "Bar chart of the same sports data." }), cap: "The same data as a bar chart. Bars have equal widths and gaps between them." },
    { h: "Writing a conclusion" },
    { p: "Use numbers from the data and answer the question that was asked. For example: 'Tennis was the most popular sport, chosen by 20 of the 60 people (one third).'" },
    { tip: "A pie chart shows proportions, not numbers. Half of a pie for 30 people is fewer people than half of a pie for 60." }
  ],
  sheet: {
    title: "Presenting Data",
    intro: "Use a protractor for pie charts. Check your angles add up to 360°.",
    toolkit: ["Pie chart angle = {frequency/total} × 360°"],
    sections: [
      { name: "Section A – Fluency", note: "Find the pie chart angle.", cols: true, qs: [
        { q: "90 people, 30 chose A", a: "120°" },
        { q: "90 people, 45 chose B", a: "180°" },
        { q: "40 people, 10 chose C", a: "90°" },
        { q: "36 people, 12 chose D", a: "120°" },
        { q: "120 people, 50 chose E", a: "150°" },
        { q: "72 people, 18 chose F", a: "90°" }
      ] },
      { name: "Section B – Complete the table", note: "36 students were asked about their pets. The angles must add up to 360°.", table: { head: ["Pet", "Frequency", "Angle"], rows: [
        { cells: ["Dog", "12", null], ans: [null, null, "120°"] },
        { cells: ["Cat", "9", null], ans: [null, null, "90°"] },
        { cells: ["Fish", null, "60°"], ans: [null, "6", null] },
        { cells: ["Rabbit", "3", null], ans: [null, null, "30°"] },
        { cells: ["Other", null, null], ans: [null, "6", "60°"] }
      ] } },
      { name: "Section C – Draw and read", qs: [
        { q: "Draw a pie chart for the pets in Section B.", svg: big(blankCircle()), a: "See the pie chart", asvg: big(pieChart(PETS.map(r => r[0]), PETS.map(r => r[1]), { angles: true, label: "Pie chart: Dog 120, Cat 90, Fish 60, Rabbit 30, Other 60 degrees." })) },
        { q: "The bar chart shows the favourite fruit of a group. How many people were asked?", svg: big(barChart(FRUIT.map(r => r[0]), FRUIT.map(r => r[1]), { ymax: 10, ystep: 2, label: "Bar chart: Apple 8, Banana 5, Grape 3, Orange 4." })), a: "20", w: ["8 + 5 + 3 + 4"] },
        { q: "What fraction of the group chose apple?", a: "{2/5}", w: ["{8/20} = {2/5}"] }
      ] },
      { name: "Section D – Conclusions", qs: [
        { q: "Class A has 30 students and Class B has 60. Football is half of each class's pie chart. Tom says the same number chose football in each class. Is he right?", a: "No", w: ["Class A: 15 students. Class B: 30 students"] },
        { q: "Which chart would you use to show (a) how a student spends the 24 hours of a day, (b) the temperature every hour for a day, (c) the favourite colours of boys and of girls?", a: "(a) pie chart (b) line graph (c) dual bar chart" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "40 people were asked. 10 chose red. Find the pie chart angle.", lines: ["10 × 360 = 3600°"], a: "90°", w: ["Divide by the total first: {10/40} × 360"] },
        { q: "In a pie chart, the angle for cats is 90°.", lines: ["So 90 people chose cats."], a: "A quarter of the people chose cats", w: ["90° is {1/4} of 360°. You need the total to find the number"] }
      ] }
    ],
    ext: { qs: [
      { q: "In a pie chart, 15 people are shown by an angle of 54°. How many people are in the whole pie chart?", a: "100", w: ["54 ÷ 15 = 3.6° per person", "360 ÷ 3.6"] },
      { q: "The angles in a pie chart are x, 2x, 3x and 4x. Find the largest angle.", a: "144°", w: ["10x = 360, so x = 36", "4 × 36"] },
      { q: "Explain why bar charts can be better than pie charts for comparing two groups of different sizes.", a: "Bars show the actual numbers; pies only show proportions" }
    ] }
  }
};

NOTES.U520 = {
  notes: [
    { h: "Comparing two groups" },
    { p: "To compare two sets of data, compare **an average** (how big the values are) **and a measure of spread** (how consistent they are)." },
    { key: ["Average: mean, median or mode", "Spread: range = largest − smallest", "Write every comparison in context"] },
    { ex: { q: "Class A: mean 64, range 30. Class B: mean 58, range 12. Compare the classes.", w: ["**Class A scored higher on average** (64 is more than 58)", "**Class B's scores were more consistent** (its range is smaller)"] } },
    { ex: { q: "Team X scored 12, 15, 9, 20, 14 goals. Team Y scored 13, 14, 15, 13, 15. Compare the teams.", w: ["Means: X = 70 ÷ 5 = 14, Y = 70 ÷ 5 = 14", "Ranges: X = 20 − 9 = 11, Y = 15 − 13 = 2", "**The same average, but Team Y is far more consistent**"] } },
    { tip: "A smaller range means more consistent, not 'better'. Always say what the numbers mean, not just which is bigger." }
  ],
  sheet: {
    title: "Comparing Data",
    intro: "Compare an average and a spread, and write in context.",
    toolkit: ["Mean = total ÷ how many      Range = largest − smallest", "Smaller range = more consistent"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "3, 5, 7, 9: find the mean and range.", a: "Mean 6, range 6" },
        { q: "10, 12, 12, 18: find the mean and range.", a: "Mean 13, range 8" },
        { q: "4, 4, 5, 7, 10: find the median and range.", a: "Median 5, range 6" },
        { q: "20, 25, 30, 45: find the mean and range.", a: "Mean 30, range 25" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Goals in five games", "Mean", "Range"], rows: [
        { cells: ["Team A: 3, 7, 8, 10, 12", null, null], ans: [null, "8", "9"] },
        { cells: ["Team B: 6, 7, 8, 9, 10", null, null], ans: [null, "8", "4"] },
        { cells: ["Team C: 2, 5, 11, 14, 18", null, null], ans: [null, "10", "16"] }
      ] } },
      { name: "Section C – Compare", qs: [
        { q: "Use the table in Section B. Compare Team A and Team B.", a: "The same average, but Team B is more consistent", w: ["Both means are 8", "B's range (4) is smaller than A's (9)"] },
        { q: "Two machines fill bags of sugar meant to hold 1 kg. Machine P: mean 1.02 kg, range 0.15 kg. Machine Q: mean 1.00 kg, range 0.04 kg. Which machine is better? Explain.", a: "Machine Q", w: ["Its mean is exactly 1 kg", "Its smaller range means the bags are more consistent"] },
        { q: "Boys' heights: median 158 cm, range 24 cm. Girls' heights: median 155 cm, range 18 cm. Write two comparisons.", a: "The boys were taller on average; the girls' heights were less spread out" }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "Group A has mean 12 and range 6. Group B has the same mean but is less consistent. What could B's range be?", a: "Any number more than 6" },
        { q: "Sasha's mean score over 4 tests is 15. Ali's mean score over 5 tests is 14. Who scored more points in total?", a: "Ali", w: ["Sasha: 4 × 15 = 60. Ali: 5 × 14 = 70"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Class A: mean 70, range 20. Class B: mean 65, range 35.", lines: ["Class B did better because its range is bigger."], a: "Class A did better on average; Class B's marks were more spread out", w: ["A bigger range means less consistent, not better"] },
        { q: "Team X has a range of 5. Team Y has a range of 15.", lines: ["Team Y is more consistent."], a: "Team X is more consistent", w: ["The smaller range is more consistent"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write two sets of five numbers with the same mean but different ranges.", a: "For example 5, 5, 5, 5, 5 and 1, 3, 5, 7, 9", w: ["Both have mean 5. Ranges 0 and 8"] },
      { q: "Why might the median be better than the mean for comparing house prices in two towns?", a: "A few very expensive houses would pull the mean up" },
      { q: "Explain why the range can give a misleading picture of the spread.", a: "It depends only on the two extreme values", w: ["One unusual value can make the range very big"] }
    ] }
  }
};

NOTES.U717 = {
  notes: [
    { h: "Which average?" },
    { table: { head: ["Average", "How to find it", "Good because", "Watch out"], rows: [["Mean", "add up, divide by how many", "uses every value", "pulled by extreme values"], ["Median", "middle value, in order", "not affected by extreme values", "ignores most of the values"], ["Mode", "most common", "works for categories", "there may be none, or several"]] } },
    { ex: { q: "Five salaries: £22k, £24k, £25k, £26k, £95k. Which average is fairest?", w: ["Mean = 192 ÷ 5 = £38.4k, higher than four of the five salaries", "Median = £25k", "**The median**, because the £95k is an outlier"] } },
    { ex: { q: "A shoe shop wants to know which size to stock most of. Which average should it use?", w: ["It needs the most common size", "**The mode**"] } },
    { ex: { q: "Test marks: 54, 61, 58, 66, 59, 62. Which average?", w: ["No extreme values", "**The mean** uses every mark: 360 ÷ 6 = 60"] } },
    { tip: "The mode is the only average for words, like favourite colours: you cannot add or order them." }
  ],
  sheet: {
    title: "Choosing an Average",
    intro: "Give a reason for every choice.",
    toolkit: ["Mean: uses every value      Median: ignores extremes", "Mode: works for categories"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "Find the mode of 4, 7, 7, 2, 9.", a: "7" },
        { q: "Find the median of 4, 7, 7, 2, 9.", a: "7", w: ["In order: 2, 4, 7, 7, 9"] },
        { q: "Find the mean of 4, 7, 7, 2, 9.", a: "5.8", w: ["29 ÷ 5"] },
        { q: "Find the median of 3, 8, 1, 6.", a: "4.5", w: ["1, 3, 6, 8: halfway between 3 and 6"] },
        { q: "Find the mean of 10, 20, 30, 40.", a: "25" },
        { q: "Find the mode of red, blue, red, green, blue, red.", a: "Red" }
      ] },
      { name: "Section B – Best average", table: { head: ["Data", "Best average", "Reason"], rows: [
        { cells: ["Favourite colours of 30 students", null, null], ans: [null, "Mode", "categories"] },
        { cells: ["Salaries with one very high salary", null, null], ans: [null, "Median", "ignores the outlier"] },
        { cells: ["Test marks with no extreme values", null, null], ans: [null, "Mean", "uses every value"] },
        { cells: ["Shoe sizes a shop should stock most", null, null], ans: [null, "Mode", "most common"] },
        { cells: ["House prices in a street with one mansion", null, null], ans: [null, "Median", "ignores the outlier"] }
      ] } },
      { name: "Section C – Problems", qs: [
        { q: "Ages at a party: 8, 9, 9, 10, 10, 10, 11, 42. Find the mean and the median. Which better represents the ages?", a: "Mean 13.6 (1 d.p.), median 10: the median", w: ["Total 109, 109 ÷ 8 = 13.625", "The 42-year-old pulls the mean up"] },
        { q: "Five house prices: £180k, £190k, £200k, £210k and £1.2 million. An estate agent says the average price is £396k. Which average was used? Is it fair?", a: "The mean; not fair, the median (£200k) is better", w: ["Total £1980k ÷ 5 = £396k", "Four of the five houses cost much less"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "Five whole numbers have a mode of 4, a median of 5 and a mean of 6. Find a possible set.", a: "For example 4, 4, 5, 8, 9", w: ["Total = 5 × 6 = 30", "4 + 4 + 5 = 13, so the last two add to 17"] },
        { q: "Four numbers have a mean of 7. Three of them are 5, 6 and 9. Find the fourth number.", a: "8", w: ["Total 28", "28 − 20"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the median of 6, 2, 9, 4, 1.", lines: ["The middle number is 9."], a: "4", w: ["Put them in order first: 1, 2, 4, 6, 9"] },
        { q: "Find the mean of 3, 5 and 10.", lines: ["3 + 5 + 10 = 18, 18 ÷ 2 = 9"], a: "6", w: ["There are 3 numbers, so divide by 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "Add one number to the list 3, 5, 7, 9 so that the mean goes up by 1.", a: "11", w: ["The mean is now 6. New mean 7 with 5 numbers: total 35", "35 − 24"] },
      { q: "Explain why the mode is the only average you can use for 'favourite fruit'.", a: "You cannot add up or put words in order" },
      { q: "Three whole numbers have a mean of 5 and a median of 3. Find the set with the biggest possible range.", a: "0, 3, 12 (range 12)", w: ["Total 15. The smallest is at most 3, so make it as small as possible", "If 0 is not allowed: 1, 3, 11"] }
    ] }
  }
};
})();
