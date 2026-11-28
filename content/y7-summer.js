// Year 7, Summer term. Our own explanations and questions, following the Sparx Maths order.
window.Y7 = window.Y7 || [];
window.Y7.push(
{
  id: "angles-y7", term: "Summer", unit: "Angles", title: "Angles",
  intro: "Naming, estimating, measuring and drawing angles.",
  topics: [
    { code: "M502", name: "Types of angles", text: "Acute is less than 90°. A right angle is exactly 90°. Obtuse is between 90° and 180°. Reflex is more than 180°.", ex: ["40° is acute", "135° is obtuse", "260° is reflex"] },
    { code: "M541", name: "Estimating angles", text: "Compare with a right angle. Half a right angle is 45°, a straight line is 180°.", ex: ["An angle a bit smaller than half a right angle.", "Estimate: about 40°"] },
    { code: "M780", name: "Measuring angles", text: "Put the centre of the protractor on the corner and line up 0 with one arm. Count up from that 0 to the other arm. Check your answer matches the type of angle.", ex: ["The reading is 50 on one scale and 130 on the other.", "The angle is obtuse, so it's 130°"] },
    { code: "M331", name: "Drawing angles", text: "Draw a line with a ruler. Put the protractor on one end, count round from 0, make a mark, then join it to the end.", ex: ["To draw 70°: line, protractor on the end, mark at 70, join"] }
  ],
  practice: [
    { code: "M502", q: "What type of angle is 135°?", a: "Obtuse" },
    { code: "M502", q: "What type of angle is 260°?", a: "Reflex" },
    { code: "M780", q: "You need to measure a reflex angle. The small angle on the other side measures 75°. What is the reflex angle?", a: "360 − 75 = 285°" },
    { code: "M541", q: "An angle is about a third of a right angle. Estimate its size.", a: "About 30°" }
  ]
},
{
  id: "unknown-angles-y7", term: "Summer", unit: "Angles", title: "Finding unknown angles",
  intro: "Three angle facts let you work out missing angles without measuring.",
  topics: [
    { code: "M818", name: "Angles on a line and around a point", text: "Angles on a straight line add to 180°. Angles around a point add to 360°.", ex: ["Two angles on a line: 65° and x.", "x = 180 − 65 = 115°"] },
    { code: "M163", name: "Vertically opposite angles", text: "Where two straight lines cross, the opposite angles are equal.", ex: ["One angle is 47°. The angle opposite it is also 47°."] },
    { code: "M351", name: "Angles in triangles", text: "The angles in a triangle add to 180°. In an isosceles triangle, the two base angles are equal.", ex: ["An isosceles triangle has a top angle of 40°.", "180 − 40 = 140", "Each base angle = 70°"] }
  ],
  practice: [
    { code: "M818", q: "Angles around a point are 90°, 120°, 85° and x. Find x.", a: "360 − 295 = 65°" },
    { code: "M163", q: "Two lines cross. One angle is 112°. What are the other three?", a: "68°, 112° and 68°" },
    { code: "M351", q: "Two angles in a triangle are 38° and 71°. Find the third.", a: "180 − 109 = 71°" },
    { code: "M351", q: "What is each angle in an equilateral triangle?", a: "180 ÷ 3 = 60°" },
    { code: "M351", q: "An isosceles triangle has base angles of 52°. Find the top angle.", a: "180 − 104 = 76°" }
  ]
},
{
  id: "averages-range", term: "Summer", unit: "Handling data and statistical diagrams", title: "Averages and range",
  intro: "Averages tell you a typical value. The range tells you how spread out the data is.",
  topics: [
    { code: "M328", name: "The range", text: "Range = biggest value − smallest value.", ex: ["3, 7, 4, 9, 7, 6", "9 − 3 = 6"] },
    { code: "M934", name: "The median", text: "Put the values in order and find the middle. If there are two middle values, find halfway between them.", ex: ["3, 4, 6, 7, 7, 9", "Middle two are 6 and 7", "Median = 6.5"] },
    { code: "M841", name: "The mode", text: "The value that appears most often. There can be more than one mode, or none.", ex: ["3, 7, 4, 9, 7, 6", "Mode = 7"] },
    { code: "M940", name: "The mean", text: "Add all the values, then divide by how many there are.", ex: ["3 + 7 + 4 + 9 + 7 + 6 = 36", "36 ÷ 6 = 6"] }
  ],
  practice: [
    { code: "M328", q: "Find the range of 12, 5, 9, 5, 14", a: "14 − 5 = 9" },
    { code: "M934", q: "Find the median of 12, 5, 9, 5, 14", a: "In order: 5, 5, 9, 12, 14. Median = 9" },
    { code: "M841", q: "Find the mode of 12, 5, 9, 5, 14", a: "5" },
    { code: "M940", q: "Find the mean of 12, 5, 9, 5, 14", a: "45 ÷ 5 = 9" },
    { code: "M934", q: "Find the median of 2, 8, 3, 10", a: "In order: 2, 3, 8, 10. Halfway between 3 and 8 is 5.5" },
    { code: "M940", q: "The mean of five numbers is 8. Four of them are 6, 7, 9 and 10. Find the fifth.", a: "Total = 5 × 8 = 40. 40 − 32 = 8" }
  ]
},
{
  id: "tables-charts", term: "Summer", unit: "Handling data and statistical diagrams", title: "Tables and charts",
  intro: "Ways of recording and showing data so it's easy to read.",
  topics: [
    { code: "M899", name: "Frequency tables and two-way tables", text: "A frequency table shows how many of each. A two-way table splits data two ways, with totals for each row and column.", ex: ["30 students: 18 are girls, so 12 are boys.", "If 8 boys chose football, 4 boys didn't."] },
    { code: "M597", name: "Tally charts", text: "Draw tally marks in groups of five: four lines with a fifth crossing them.", ex: ["13 is two groups of five and three more lines."] },
    { code: "M644", name: "Pictograms", text: "Each picture stands for a number shown in the key. Part of a picture means part of that number.", ex: ["Key: one circle = 4 people.", "3{1/2} circles = 14 people"] },
    { code: "M460", name: "Drawing bar charts", text: "Label both axes, use an even scale, make bars the same width and leave gaps between them.", ex: ["Categories along the bottom, frequency up the side."] },
    { code: "M738", name: "Interpreting bar charts", text: "Work out what each square on the scale is worth, then read the top of each bar.", ex: ["The scale goes up 2 per square.", "A bar 7 squares tall shows 14"] }
  ],
  practice: [
    { code: "M644", q: "In a pictogram, one star = 6 cars. How many cars do 2{1/2} stars show?", a: "15" },
    { code: "M899", q: "In a class of 28, 15 are girls. 9 girls and 6 boys walk to school. How many boys don't walk?", a: "Boys = 13, so 13 − 6 = 7" },
    { code: "M460", q: "Why do the bars in a bar chart have gaps between them?", a: "To show they are separate categories" },
    { code: "M738", q: "A bar chart scale goes up in 5s. A bar is halfway between 20 and 25. What does it show?", a: "22.5" }
  ]
},
{
  id: "collecting-data-y7", term: "Summer", unit: "Handling data and statistical diagrams", title: "Collecting and presenting data",
  intro: "Recording data well, and finding averages from a frequency table.",
  topics: [
    { code: "M945", name: "Collecting and recording data", text: "Use a table with a tally column and a frequency column. Groups must not overlap, so every value fits in exactly one place.", ex: ["Bad groups: 0–10, 10–20 (where does 10 go?)", "Good groups: 0–9, 10–19"] },
    { code: "M127", name: "Averages from frequency tables", text: "For the mean, multiply each value by its frequency, add these, then divide by the total frequency.", ex: ["Goals: 0 scored 3 times, 1 scored 5 times, 2 scored twice.", "0 + 5 + 4 = 9 goals in 10 games", "Mean = 0.9"] },
    { code: "M440", name: "Choosing the right average", text: "The mean uses every value. The median ignores extreme values. The mode works for things that aren't numbers.", ex: ["Pocket money: £5, £6, £6, £7, £50", "The £50 drags the mean up, so the median (£6) is fairer"] }
  ],
  practice: [
    { code: "M127", q: "Siblings: 0 (4 people), 1 (7 people), 2 (6 people), 3 (3 people). Find the mean.", a: "(0 + 7 + 12 + 9) ÷ 20 = 28 ÷ 20 = 1.4" },
    { code: "M127", q: "Using the same table, find the mode.", a: "1, because it has the highest frequency" },
    { code: "M945", q: "A survey uses the groups 0–5, 5–10, 10–15. What's wrong?", a: "They overlap: 5 and 10 each fit in two groups" },
    { code: "M440", q: "Which average would you use for the most popular flavour of crisps?", a: "The mode" }
  ]
},
{
  id: "proportion-y7", term: "Summer", unit: "Proportion", title: "Proportion word problems",
  intro: "If you know the cost of some, you can work out the cost of any number.",
  topics: [
    { code: "M478", name: "Solving proportion problems", text: "Find the value of one first (divide), then multiply up to the number you need.", ex: ["3 notebooks cost £4.50.", "1 notebook = £1.50", "7 notebooks = £10.50"] }
  ],
  practice: [
    { code: "M478", q: "4 apples cost 96p. How much do 9 apples cost?", a: "1 apple = 24p, so 9 cost 216p = £2.16" },
    { code: "M478", q: "A recipe for 6 people needs 450 ml of milk. How much for 4 people?", a: "75 ml per person, so 300 ml" },
    { code: "M478", q: "A car uses 6 litres of fuel every 100 km. How much fuel for 250 km?", a: "15 litres" },
    { code: "M478", q: "250 g of flour makes 10 cookies. How much flour for 25 cookies?", a: "25 g per cookie, so 625 g" }
  ]
},
{
  id: "multiplying-fractions", term: "Summer", unit: "Fractions, decimals and percentages", title: "Multiplying and dividing fractions",
  intro: "Multiplying fractions is easier than adding them. Dividing is multiplying with one extra step.",
  topics: [
    { code: "M216", name: "Reciprocals", text: "The reciprocal is the fraction flipped upside down. The reciprocal of 5 is {1/5}.", ex: ["The reciprocal of {2/3} is {3/2}"] },
    { code: "M157", name: "Multiplying fractions", text: "Multiply the tops, multiply the bottoms, then simplify.", ex: ["{2/3} × {4/5} = {8/15}"] },
    { code: "M110", name: "Dividing fractions", text: "Keep the first fraction, change ÷ to ×, and flip the second fraction.", ex: ["{3/4} ÷ {2/5}", "= {3/4} × {5/2}", "= {15/8} = 1{7/8}"] },
    { code: "M197", name: "Multiplying mixed numbers", text: "Change to improper fractions first.", ex: ["1{1/2} × 2{2/3}", "= {3/2} × {8/3}", "= {24/6} = 4"] },
    { code: "M265", name: "Dividing mixed numbers", text: "Change to improper fractions, then keep, change, flip.", ex: ["2{1/4} ÷ 1{1/2}", "= {9/4} × {2/3}", "= {18/12} = 1{1/2}"] }
  ],
  practice: [
    { code: "M216", q: "Write the reciprocal of {7/9}", a: "{9/7}" },
    { code: "M157", q: "Work out {3/5} × {5/6}", a: "{15/30} = {1/2}" },
    { code: "M110", q: "Work out {4/7} ÷ {2/3}", a: "{4/7} × {3/2} = {12/14} = {6/7}" },
    { code: "M197", q: "Work out 2{1/3} × 1{1/2}", a: "{7/3} × {3/2} = {21/6} = 3{1/2}" },
    { code: "M265", q: "Work out 3{1/3} ÷ 1{1/4}", a: "{10/3} × {4/5} = {40/15} = 2{2/3}" }
  ]
},
{
  id: "fractions-of-amounts-y7", term: "Summer", unit: "Fractions, decimals and percentages", title: "Fractions of amounts",
  intro: "Finding a fraction of a number: divide by the bottom, multiply by the top.",
  topics: [
    { code: "M695", name: "Without a calculator", text: "Divide by the bottom number to find one part, then multiply by the top number.", ex: ["{3/5} of 45", "45 ÷ 5 = 9", "9 × 3 = 27"] },
    { code: "M684", name: "With a calculator", text: "Same method, bigger numbers.", ex: ["{7/13} of 312", "312 ÷ 13 × 7 = 168"] }
  ],
  practice: [
    { code: "M695", q: "Find {2/9} of 63", a: "63 ÷ 9 = 7, and 7 × 2 = 14" },
    { code: "M695", q: "Find {5/8} of 360", a: "360 ÷ 8 = 45, and 45 × 5 = 225" },
    { code: "M684", q: "Find {11/17} of 935", a: "935 ÷ 17 × 11 = 605" },
    { code: "M695", q: "A jacket costs £48. It has {1/4} off. What is the new price?", a: "{1/4} of 48 = 12, so £36" }
  ]
},
{
  id: "fdp-y7", term: "Summer", unit: "Fractions, decimals and percentages", title: "Fractions, decimals and percentages",
  intro: "Switching between fractions, decimals and percentages.",
  topics: [
    { code: "M958", name: "Fractions and decimals", text: "Fraction to decimal: divide the top by the bottom. Decimal to fraction: write it over 10, 100 or 1000 and simplify.", ex: ["{3/4} = 0.75", "0.35 = {35/100} = {7/20}"] },
    { code: "M264", name: "Fractions, decimals and percentages", text: "Decimal to percentage: multiply by 100. Percentage to fraction: put it over 100 and simplify.", ex: ["0.6 = 60% = {3/5}"] },
    { code: "M553", name: "Ordering", text: "Change them all to decimals, then compare.", ex: ["Order 0.7, {3/4}, 72%", "0.7, 0.75, 0.72", "0.7, 72%, {3/4}"] },
    { code: "M235", name: "One number as a percentage of another", text: "Write it as a fraction, then change to a percentage.", ex: ["18 out of 40", "{18/40} = 0.45 = 45%"] }
  ],
  practice: [
    { code: "M958", q: "Write 0.45 as a fraction in its simplest form.", a: "{45/100} = {9/20}" },
    { code: "M958", q: "Write {3/8} as a decimal.", a: "0.375" },
    { code: "M264", q: "Write 85% as a fraction in its simplest form.", a: "{85/100} = {17/20}" },
    { code: "M553", q: "Order {2/3}, 0.6, 65% from smallest.", a: "0.6, 65%, {2/3}" },
    { code: "M235", q: "What is 21 out of 60 as a percentage?", a: "{21/60} = 0.35 = 35%" }
  ]
},
{
  id: "probability-y7", term: "Summer", unit: "Probability", title: "Theoretical probability",
  intro: "Probability measures how likely something is, from 0 (impossible) to 1 (certain).",
  topics: [
    { code: "M655", name: "Probability words", text: "Impossible, unlikely, even chance, likely, certain.", ex: ["Rolling a 7 on a normal dice is impossible.", "A coin landing on heads is an even chance."] },
    { code: "M941", name: "Probabilities as fractions", text: "Probability = number of ways it can happen ÷ total number of outcomes.", ex: ["A bag has 3 red and 5 blue counters.", "P(red) = {3/8}"] },
    { code: "M938", name: "Fractions, decimals and percentages", text: "Probabilities can be written in any of the three forms.", ex: ["{1/4} = 0.25 = 25%"] },
    { code: "M755", name: "Mutually exclusive events", text: "Events that can't happen at the same time. Add their probabilities. The probabilities of all outcomes add to 1, so P(not A) = 1 − P(A).", ex: ["P(red) = 0.3, P(blue) = 0.5", "P(red or blue) = 0.8", "P(not red) = 0.7"] },
    { code: "M718", name: "Sample space diagrams", text: "A grid showing every outcome of two events.", ex: ["Two dice give 36 outcomes.", "6 of them total 7", "P(total of 7) = {6/36} = {1/6}"] },
    { code: "M817", name: "Systematic listing", text: "List outcomes in an order so you don't miss any.", ex: ["Starter: soup or melon. Main: fish, pasta or curry.", "SF, SP, SC, MF, MP, MC", "6 choices"] }
  ],
  practice: [
    { code: "M941", q: "A bag has 4 green and 6 yellow sweets. Find P(green).", a: "{4/10} = {2/5}" },
    { code: "M755", q: "The probability it rains tomorrow is 0.35. What is the probability it doesn't rain?", a: "1 − 0.35 = 0.65" },
    { code: "M755", q: "A spinner lands on red with probability 0.2 and blue with 0.45. The only other colour is green. Find P(green).", a: "1 − 0.65 = 0.35" },
    { code: "M817", q: "Two coins are flipped. List the outcomes and find P(one head and one tail).", a: "HH, HT, TH, TT. Two of the four work, so {1/2}" },
    { code: "M718", q: "Two dice are rolled. What is the probability of a double?", a: "6 doubles out of 36, so {1/6}" }
  ]
}
);
