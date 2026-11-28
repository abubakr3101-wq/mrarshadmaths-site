// Year 9 Summer: Scatter graphs. Style guide: docs/worksheet-style.md
// All data sets are made up for practice; lines of best fit are drawn from their equations.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { plot, ln, t } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');
const INK = "#17223b", PEN = "#1d4ed8";

// A cross at data point (x, y).
const X = (P, x, y, lab) => { const a = P.x(x), b = P.y(y), r = 4.5; return ln(a - r, b - r, a + r, b + r, { w: 1.8 }) + ln(a - r, b + r, a + r, b - r, { w: 1.8 }) + (lab ? t(a + 8, b - 9, lab, { size: 13, b: true, a: "start" }) : ""); };
const circ = (P, x, y) => `<circle cx="${P.x(x).toFixed(1)}" cy="${P.y(y).toFixed(1)}" r="11" fill="none" stroke="${PEN}" stroke-width="1.8"/>`;
// Scatter graph: o = axes, pts = [[x, y, label?]], line = [m, c, x0, x1], extra = fn(P).
const sc = (o, pts, line, label, extra) => plot(o, P => (line ? P.seg(line[2], line[0] * line[2] + line[1], line[3], line[0] * line[3] + line[1], { c: PEN, w: 2.2 }) : "") + pts.map(p => X(P, ...p)).join("") + (extra ? extra(P) : ""), label);

// ---------- data ----------
const HRS = [[1, 30], [2, 38], [2.5, 35], [3, 46], [3.5, 44], [4, 50], [4.5, 58], [5, 57], [6, 66], [6.5, 64], [7, 72], [8, 80]];
const hAx = { xmin: 0, xmax: 9, ymin: 0, ymax: 100, ux: 32, uy: 2.4, xstep: 1, ystep: 10, xlab: "Hours", ylab: "Score" };
const CARS = [[1, 18], [2, 16], [2, 15], [3, 14], [4, 12], [5, 10], [5, 11], [6, 9], [7, 7], [8, 6], [9, 5], [10, 3]];
const cAx = { xmin: 0, xmax: 11, ymin: 0, ymax: 20, ux: 28, uy: 11, xstep: 1, ystep: 2, xlab: "Age (years)", ylab: "Value (£1000s)" };
const ARMS = [[150, 148, "A"], [156, 158, "B"], [162, 160, "C"], [168, 171, "D"], [174, 170, "E"], [180, 183, "F"]];
const aAx = { xmin: 145, xmax: 185, ymin: 145, ymax: 185, u: 6.5, xstep: 5, ystep: 5, xlab: "Height (cm)", ylab: "Arm span (cm)" };
const ICE = [[14, 20], [17, 28], [19, 35], [22, 41], [25, 50], [28, 58]];
const iAx = { xmin: 10, xmax: 30, ymin: 0, ymax: 70, ux: 15, uy: 3.6, xstep: 2, ystep: 10, xlab: "°C", ylab: "Ice creams" };
const SAM = [[1, 30], [2, 40], [3, 45], [4, 65], [5, 60]];
const sAx = { xmin: 0, xmax: 6, ymin: 0, ymax: 80, ux: 40, uy: 2.6, xstep: 1, ystep: 10, xlab: "Hours", ylab: "Score" };

// Small correlation pictures.
const mini = (pts, label) => plot({ xmin: 0, xmax: 10, ymin: 0, ymax: 10, u: 15, labels: false, xstep: 2, ystep: 2 }, P => pts.map(p => X(P, ...p)).join(""), label);
const POS = [[1, 2], [2, 2.5], [3, 3.5], [4, 4], [5, 5.5], [6, 6], [7, 7.5], [8, 8], [9, 9], [3.5, 4.5], [6.5, 6.8]];
const NEG = POS.map(([x, y]) => [x, 10.5 - y]);
const NONE = [[1, 7], [2, 3], [3, 8], [4, 5], [5, 2], [6, 7.5], [7, 4], [8, 8.5], [9, 3], [2.5, 5.5], [7.5, 6]];
const WPOS = [[1, 3], [2, 1.5], [3, 5], [4, 3], [5, 6.5], [6, 4], [7, 8], [8, 5.5], [9, 8.5], [3, 2], [6.5, 7.5]];
const WNEG = WPOS.map(([x, y]) => [x, 10 - y]);

NOTES.U199 = {
  notes: [
    { h: "What is a scatter graph?" },
    { p: "A scatter graph shows **pairs** of data, such as hours of revision and test score for each student. Each pair is plotted as one cross." },
    { svg: sc(hAx, HRS, null, "Scatter graph of hours of revision against test score for 12 students."), cap: "Each cross is one student. The cross at (5, 57) is a student who revised for 5 hours and scored 57." },
    { steps: ["Put one variable on each axis and label both, with units.", "Choose a scale that fits all the data and goes up in equal steps.", "Plot each pair of values as a small cross (×).", "Do not join the crosses."] },
    { ex: { q: "A student revised for 3.5 hours and scored 44. Where is the cross?", w: ["Go along to 3.5 on the Hours axis, then up to 44", "**Halfway between 3 and 4, a little below 45**"] } },
    { tip: "An axis does not have to start at 0, but the steps must be equal: 0, 10, 20, 30, not 0, 10, 20, 40." }
  ],
  sheet: {
    title: "Plotting Scatter Graphs",
    intro: "Plot each point with a small cross.",
    toolkit: ["One cross per pair of values      Equal steps on each axis", "Never join the crosses"],
    sections: [
      { name: "Section A – Read the graph", note: "The graph shows the height and arm span of six students. Write the values for each point.", svg: big(sc(aAx, ARMS, null, "Scatter graph of height against arm span with six points labelled A to F.")), table: { head: ["Point", "Height (cm)", "Arm span (cm)"], rows: [
        { cells: ["A", null, null], ans: [null, "150", "148"] },
        { cells: ["B", null, null], ans: [null, "156", "158"] },
        { cells: ["D", null, null], ans: [null, "168", "171"] },
        { cells: ["F", null, null], ans: [null, "180", "183"] }
      ] } },
      { name: "Section B – Plot the data", qs: [
        { q: "A shop recorded the temperature and the number of ice creams it sold on six days. Plot the data. Temperature (°C): 14, 17, 19, 22, 25, 28. Ice creams sold: 20, 28, 35, 41, 50, 58.", svg: big(plot(iAx, () => "", "Blank axes: temperature from 10 to 30 degrees, ice creams from 0 to 70.")), a: "See the graph", asvg: big(sc(iAx, ICE, null, "The six days plotted as crosses.")) }
      ] },
      { name: "Section C – Using the graph", qs: [
        { q: "Look at your graph in question 5. What do you notice?", a: "On hotter days the shop sells more ice creams" },
        { q: "The cross at (25, 50). Explain what it shows.", a: "On a 25 °C day, 50 ice creams were sold" },
        { q: "Heights in a class go from 142 cm to 188 cm. There are 10 squares across the page. Choose a scale for the axis.", a: "For example: start at 140 and go up 5 cm per square", w: ["140 + 10 × 5 = 190, so all the data fits"] }
      ] },
      { name: "Section D – Find the error", qs: [
        { q: "Sam plotted this data. Hours: 1, 2, 3, 4, 5. Score: 30, 40, 45, 55, 60. Which point is plotted wrongly? Where should it be?", svg: big(sc(sAx, SAM, null, "Five crosses at (1, 30), (2, 40), (3, 45), (4, 65) and (5, 60).")), a: "(4, 65) should be (4, 55)" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then say what to do instead.", qs: [
        { q: "Sam plotted a scatter graph.", lines: ["I joined all the crosses with straight lines."], a: "Do not join the crosses", w: ["A scatter graph shows separate pairs, not a journey from one point to the next"] },
        { q: "Ali numbered the axis of a scatter graph.", lines: ["0, 10, 20, 40, 50, 60"], a: "Use equal steps: 0, 10, 20, 30, 40, 50", w: ["30 is missing, so the steps are not equal"] }
      ] }
    ],
    ext: { qs: [
      { q: "Why might the axes of a scatter graph not start at 0?", a: "All the data is far from 0", w: ["Starting near the smallest value spreads the points out so they are easier to read"] },
      { q: "Explain why a scatter graph shows height and arm span better than two separate bar charts.", a: "It keeps each student's pair of values together", w: ["You can see the relationship between the two"] },
      { q: "Give a pair of variables you would expect to rise together, and a pair where one rises as the other falls.", a: "For example: height and shoe size; car age and value" }
    ] }
  }
};

NOTES.U277 = {
  notes: [
    { h: "Correlation" },
    { p: "Correlation describes the **pattern** in a scatter graph." },
    { svg: mini(POS, "Points rising from bottom left to top right."), cap: "**Positive correlation**: as one goes up, so does the other." },
    { svg: mini(NEG, "Points falling from top left to bottom right."), cap: "**Negative correlation**: as one goes up, the other goes down." },
    { svg: mini(NONE, "Points scattered with no pattern."), cap: "**No correlation**: no pattern." },
    { p: "If the points are close to a straight line the correlation is **strong**. If they are spread out it is **weak**." },
    { h: "Outliers" },
    { p: "An **outlier** is a point that does not fit the pattern. It might be a mistake, or something unusual." },
    { svg: sc(cAx, CARS.concat([[8, 15]]), null, "Car age against value: values fall as cars get older, but one 8-year-old car is worth 15 thousand pounds.", P => circ(P, 8, 15)), cap: "Older cars are worth less: negative correlation. The 8-year-old car worth £15 000 is an outlier." },
    { h: "Correlation is not cause" },
    { ex: { q: "Ice cream sales and sunburn cases have positive correlation. Does ice cream cause sunburn?", w: ["Both go up in hot, sunny weather", "**No**: the weather causes both"] } },
    { tip: "Describe correlation in context: 'the older the car, the lower its value', not just 'negative'." }
  ],
  sheet: {
    title: "Interpreting Scatter Graphs",
    intro: "Describe each correlation as positive, negative or none. Say strong or weak where you can.",
    toolkit: ["Positive: both go up      Negative: one up, one down", "None: no pattern      Outlier: a point that doesn't fit"],
    sections: [
      { name: "Section A – Fluency", note: "What correlation would you expect?", cols: true, qs: [
        { q: "Temperature and ice cream sales", a: "Positive" },
        { q: "Age of a car and its value", a: "Negative" },
        { q: "Shoe size and test score", a: "None" },
        { q: "Height and arm span", a: "Positive" },
        { q: "Outside temperature and heating bills", a: "Negative" },
        { q: "Hair length and maths score", a: "None" }
      ] },
      { name: "Section B – Describe the correlation", cols: true, qs: [
        { q: "", svg: mini(POS, "Scatter graph 7."), a: "Strong positive" },
        { q: "", svg: mini(WNEG, "Scatter graph 8."), a: "Weak negative" },
        { q: "", svg: mini(NONE, "Scatter graph 9."), a: "No correlation" },
        { q: "", svg: mini(WPOS, "Scatter graph 10."), a: "Weak positive" },
        { q: "", svg: mini(NEG, "Scatter graph 11."), a: "Strong negative" }
      ] },
      { name: "Section C – Cars", qs: [
        { q: "The graph shows the age and value of 13 cars. Describe the correlation.", svg: big(sc(cAx, CARS.concat([[8, 15]]), null, "Car age against value with one unusual point at 8 years and 15 thousand pounds.")), a: "Negative", w: ["The older the car, the lower its value"] },
        { q: "Write down the coordinates of the outlier. Suggest a reason for it.", a: "(8, 15)", w: ["For example a rare or classic car, or a car in very good condition"] },
        { q: "Kim says, 'A 4-year-old car is always worth more than a 6-year-old car.' Is Kim right? Explain.", a: "No", w: ["Correlation shows a trend, not a rule for every car", "The outlier is 8 years old but worth more than most"] }
      ] },
      { name: "Section D – Cause or not?", qs: [
        { q: "A newspaper says, 'Eating ice cream causes sunburn', because the two have positive correlation. Explain why this is wrong.", a: "Hot, sunny weather causes both", w: ["Correlation does not prove that one thing causes the other"] },
        { q: "Describe what a scatter graph with strong negative correlation looks like.", a: "Points close to a straight line sloping down from left to right" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A graph shows positive correlation between revision time and score.", lines: ["So everyone who revises more will score higher."], a: "It is a trend, not a rule for every student", w: ["Some students who revised more may still score lower"] },
        { q: "What does 'no correlation' look like?", lines: ["All the points lie on a flat horizontal line."], a: "The points are scattered with no pattern", w: ["Points on a horizontal line would show one value staying the same"] }
      ] }
    ],
    ext: { qs: [
      { q: "The number of fire engines at a fire is positively correlated with the damage done. Explain why sending fewer fire engines would not reduce the damage.", a: "Bigger fires cause both", w: ["A big fire does more damage and needs more fire engines"] },
      { q: "Should an outlier always be removed from a scatter graph? Explain.", a: "No", w: ["Check whether it is a mistake. If it is real data, it should stay"] },
      { q: "Explain the difference between strong and weak positive correlation.", a: "Strong: points close to a line. Weak: points more spread out", w: ["Both slope upwards"] }
    ] }
  }
};

const LINE = [7, 22, 0.5, 8.5];              // score = 7 × hours + 22
const CLINE = [-1.6, 19.5, 0.5, 10.5];        // value = 19.5 − 1.6 × age

NOTES.U128 = {
  notes: [
    { h: "Drawing a line of best fit" },
    { steps: ["Check the graph shows correlation. If there is none, do not draw a line.", "Draw one straight line with a ruler, following the slope of the points.", "Have roughly as many points above the line as below it.", "The line does not have to go through (0, 0), or through any particular point."] },
    { svg: sc(hAx, HRS, LINE, "Hours of revision against score with a line of best fit sloping upwards through the middle of the crosses."), cap: "A line of best fit through the middle of the points." },
    { h: "Using the line" },
    { ex: { q: "Estimate the score of a student who revised for 4.5 hours.", w: ["Go up from 4.5 to the line, then across", "**About 54**"] } },
    { ex: { q: "Estimate how long a student who scored 60 revised for.", w: ["Go across from 60 to the line, then down", "**About 5.4 hours**"] } },
    { p: "Estimates **inside** the data range are reliable. Going **beyond** the data is risky: the pattern might not continue." },
    { tip: "Never join the dots. A line of best fit is one straight line, and it does not have to start at the corner of the graph." }
  ],
  sheet: {
    title: "Lines of Best Fit",
    intro: "Use a ruler. Show your readings on the graph.",
    toolkit: ["One straight line through the middle of the points", "Estimates inside the data are reliable"],
    sections: [
      { name: "Section A – Use the line", note: "Use the line of best fit to complete the table.", svg: big(sc(hAx, HRS, LINE, "Hours of revision against score with a line of best fit.")), table: { head: ["Hours of revision", "Estimated score"], rows: [
        { cells: ["2", null], ans: [null, "about 36"] },
        { cells: ["5", null], ans: [null, "about 57"] },
        { cells: ["7.5", null], ans: [null, "about 74 to 75"] },
        { cells: [null, "50"], ans: ["about 4", null] },
        { cells: [null, "71"], ans: ["about 7", null] }
      ] } },
      { name: "Section B – Draw the line", qs: [
        { q: "Draw a line of best fit on this graph of car age and value.", svg: big(sc(cAx, CARS, null, "Car age against value for 12 cars, falling from 18 thousand at 1 year to 3 thousand at 10 years.")), a: "See the graph", asvg: big(sc(cAx, CARS, CLINE, "The cars with a line of best fit sloping down.")) },
        { q: "Use your line to estimate the value of a 4-year-old car.", a: "About £13 000", w: ["Accept £12 000 to £14 000"] },
        { q: "Use your line to estimate the age of a car worth £8000.", a: "About 7 years", w: ["Accept 6.5 to 8 years"] }
      ] },
      { name: "Section C – How reliable?", qs: [
        { q: "Use the line in Section A to estimate the score for 15 hours of revision. Why is this estimate unreliable?", a: "About 127, which is impossible", w: ["7 × 15 + 22 = 127, more than the maximum of 100", "15 hours is far outside the data"] },
        { q: "Which estimate is more reliable: the score for 5 hours or for 12 hours? Explain.", a: "5 hours", w: ["5 hours is inside the data; 12 hours is outside it"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "A line of best fit passes through (2, 40) and (6, 72). Estimate y when x = 4.", a: "56", w: ["Halfway between 40 and 72"] },
        { q: "For the same line, estimate x when y = 64.", a: "5", w: ["The line rises 8 for each 1 across", "40 + 8 × 3 = 64, so x = 2 + 3"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then say what to do instead.", qs: [
        { q: "Jo drew a line of best fit.", lines: ["I joined the first point to the last point with a ruler."], a: "The line should go through the middle of all the points", w: ["Roughly as many points above as below"] },
        { q: "Max drew a line of best fit.", lines: ["I joined each cross to the next one."], a: "Draw one straight line", w: ["A line of best fit is a single straight line"] }
      ] }
    ],
    ext: { qs: [
      { q: "The line of best fit in Section A passes through (0, 22) and (8, 78). Find its equation.", a: "y = 7x + 22", w: ["Gradient: (78 − 22) ÷ 8 = 7", "y-intercept: 22"] },
      { q: "The mean of the hours in Section A is about 4.4, and the mean score is about 53. Show that the line passes close to (4.4, 53).", a: "7 × 4.4 + 22 = 52.8, close to 53", w: ["A good line of best fit passes near the mean point"] },
      { q: "Why should you not draw a line of best fit when there is no correlation?", a: "There is no pattern for a line to follow" }
    ] }
  }
};
})();
