// Year 8, Summer term. Our own explanations and questions, following the Sparx Maths order.
window.Y8 = window.Y8 || [];
window.Y8.push(
{
  id: "linear-graphs-y8", term: "Summer", unit: "Linear graphs", title: "Plotting graphs and finding equations",
  intro: "Straight-line graphs: special lines, plotting from a table, and finding the equation.",
  topics: [
    { code: "M797", name: "Horizontal, vertical and diagonal lines", text: "y = 3 is a horizontal line through 3 on the y-axis. x = −2 is a vertical line through −2 on the x-axis. y = x goes diagonally through (1, 1), (2, 2) and so on.", ex: ["Every point on y = 3 has a y-coordinate of 3."] },
    { code: "M932", name: "Plotting straight-line graphs", text: "Make a table of values, plot the points, and join them with a ruler.", ex: ["y = 2x + 1", "x: 0, 1, 2, 3", "y: 1, 3, 5, 7"] },
    { code: "M544", name: "Finding the equation of a line", text: "y = mx + c. The gradient m is how far up for each 1 across. c is where it crosses the y-axis.", ex: ["A line goes through (0, 1) and (3, 7).", "Up 6 for 3 across: m = 2", "c = 1, so y = 2x + 1"] }
  ],
  practice: [
    { code: "M797", q: "Which line is horizontal: x = 4 or y = 4?", a: "y = 4" },
    { code: "M797", q: "Does the point (3, 3) lie on the line y = x?", a: "Yes, because the x and y values are equal" },
    { code: "M932", q: "Find y when x = −1, 0, 1 and 2 for y = 3x − 2.", a: "−5, −2, 1, 4" },
    { code: "M544", q: "Find the equation of the line through (0, 5) and (2, 1).", a: "Down 4 for 2 across: m = −2. y = −2x + 5" },
    { code: "M544", q: "What is the gradient of y = 7x − 3?", a: "7" }
  ]
},
{
  id: "transformations-y8", term: "Summer", unit: "Transformations", title: "Transforming shapes",
  intro: "Translations slide a shape. Reflections flip it in a mirror line.",
  topics: [
    { code: "M139", name: "Translation", text: "Every point moves the same distance in the same direction. A column vector shows the move: top number across, bottom number up or down.", ex: ["Translate by {{5,−2}}", "5 right, 2 down", "(1, 1) moves to (6, −1)"] },
    { code: "M290", name: "Reflection", text: "Each point ends up the same distance from the mirror line, on the other side.", ex: ["Reflect (4, 1) in the y-axis: (−4, 1)", "Reflect (2, 5) in the line x = 3: (4, 5)"] }
  ],
  practice: [
    { code: "M139", q: "Translate (2, 3) by 4 left and 1 up.", a: "(−2, 4)" },
    { code: "M139", q: "Translate (−3, 2) by {{4,−5}}.", a: "(1, −3)" },
    { code: "M290", q: "Reflect (−1, 2) in the x-axis.", a: "(−1, −2)" },
    { code: "M290", q: "Reflect (6, 3) in the line x = 4.", a: "(2, 3)" }
  ]
},
{
  id: "unknown-angles-y8", term: "Summer", unit: "Angles", title: "Finding unknown angles",
  intro: "Angles in quadrilaterals, on parallel lines and in polygons. Give a reason for each step.",
  topics: [
    { code: "M679", name: "Angles in quadrilaterals", text: "The angles in a quadrilateral add to 360°.", ex: ["Angles 100°, 85°, 70° and x", "x = 360 − 255 = 105°"] },
    { code: "M319", name: "Combining angle facts", text: "Chain facts together: straight line 180°, around a point 360°, triangle 180°, vertically opposite angles equal.", ex: ["A triangle sits on a straight line. The outside angle is 130°.", "Inside angle = 180 − 130 = 50°"] },
    { code: "M606", name: "Angles on parallel lines", text: "Alternate angles (Z shape) are equal. Corresponding angles (F shape) are equal. Co-interior angles (C shape) add to 180°.", ex: ["Corresponding to 58°: 58°", "Co-interior with 58°: 122°"] },
    { code: "M393", name: "Using quadrilateral properties", text: "A parallelogram has equal opposite angles. A kite has one pair of equal angles. An isosceles trapezium has two pairs of equal angles.", ex: ["A parallelogram has an angle of 70°.", "The others are 110°, 70°, 110°"] },
    { code: "M653", name: "Angles in polygons", text: "Interior angles add to (n − 2) × 180°. In a regular polygon, each exterior angle is 360° ÷ n.", ex: ["A pentagon: 3 × 180 = 540°", "Regular pentagon: each angle 108°"] }
  ],
  practice: [
    { code: "M679", q: "A quadrilateral has angles 95°, 110° and 72°. Find the fourth.", a: "360 − 277 = 83°" },
    { code: "M606", q: "An angle is co-interior with 123°. Find it.", a: "57°" },
    { code: "M393", q: "A kite has two equal angles of 110° and one of 70°. Find the fourth.", a: "360 − 290 = 70°" },
    { code: "M653", q: "Find the sum of the interior angles of a hexagon.", a: "4 × 180 = 720°" },
    { code: "M653", q: "A regular polygon has exterior angles of 40°. How many sides does it have?", a: "360 ÷ 40 = 9" }
  ]
},
{
  id: "statistical-diagrams", term: "Summer", unit: "Statistical diagrams", title: "Drawing and interpreting statistical diagrams",
  intro: "Pie charts, line graphs and stem-and-leaf diagrams.",
  topics: [
    { code: "M574", name: "Drawing pie charts", text: "Angle = frequency ÷ total × 360°.", ex: ["36 pets, 9 are dogs", "{9/36} × 360 = 90°"] },
    { code: "M165", name: "Interpreting pie charts", text: "Work backwards: frequency = angle ÷ 360 × total.", ex: ["200 people, a 90° sector", "{90/360} × 200 = 50 people"] },
    { code: "M140", name: "Drawing line graphs", text: "Time goes along the bottom. Plot each point and join them with straight lines.", ex: ["Temperature every hour from 9 am to 1 pm."] },
    { code: "M183", name: "Interpreting line graphs", text: "Look for where the line goes up, goes down or stays level.", ex: ["8°C at 9 am to 14°C at 1 pm", "A rise of 6°C"] },
    { code: "M648", name: "Drawing stem-and-leaf diagrams", text: "The stem is the tens and the leaves are the units. Put the leaves in order and include a key.", ex: ["Key: 2 | 5 means 25", "2 | 0 3 3 7"] },
    { code: "M210", name: "Interpreting stem-and-leaf diagrams", text: "The data is already in order, so the median and range are quick to find.", ex: ["1 | 2 5 8,  2 | 0 3 3 7,  3 | 1 4", "9 values, so the median is the 5th: 23"] },
    { code: "U854", name: "Averages from diagrams", text: "Read the frequencies off the chart. The mode is the tallest bar. For the mean, multiply each value by its frequency, add, and divide by the total.", ex: ["Shoe sizes: 4 (2), 5 (6), 6 (5), 7 (3)", "Mode = 5", "Mean = 89 ÷ 16 ≈ 5.6"] }
  ],
  practice: [
    { code: "M574", q: "60 students chose a sport. 15 chose tennis. What angle is the tennis sector?", a: "{15/60} × 360 = 90°" },
    { code: "M165", q: "A pie chart shows 60 people. A sector is 120°. How many people does it show?", a: "{120/360} × 60 = 20" },
    { code: "M210", q: "Stem-and-leaf: 1 | 2 5 8,  2 | 0 3 3 7,  3 | 1 4. Find the range and the mode.", a: "Range = 34 − 12 = 22. Mode = 23" },
    { code: "U854", q: "A bar chart shows goals: 0 (3 games), 1 (4 games), 2 (2 games), 3 (1 game). Find the mean.", a: "(0 + 4 + 4 + 3) ÷ 10 = 1.1" }
  ]
},
{
  id: "inequalities-y8", term: "Summer", unit: "Inequalities", title: "Linear inequalities",
  intro: "Inequalities show a range of values, on a number line or as an answer.",
  topics: [
    { code: "M384", name: "Inequalities on number lines", text: "An open circle means the number isn't included (< or >). A filled circle means it is (≤ or ≥).", ex: ["x ≥ −1: filled circle at −1, arrow to the right", "−2 < x ≤ 3: open circle at −2, filled at 3, line between"] },
    { code: "M118", name: "Solving single inequalities", text: "Solve it just like an equation.", ex: ["3x − 4 < 11", "3x < 15", "x < 5"] }
  ],
  practice: [
    { code: "M384", q: "Would you use an open or filled circle for x > 2?", a: "Open, because 2 isn't included" },
    { code: "M384", q: "List the whole numbers that satisfy −1 ≤ x < 3.", a: "−1, 0, 1, 2" },
    { code: "M118", q: "Solve 2x + 7 ≥ 15", a: "2x ≥ 8, so x ≥ 4" },
    { code: "M118", q: "Solve {x/3} − 1 > 2", a: "{x/3} > 3, so x > 9" }
  ]
},
{
  id: "double-brackets", term: "Summer", unit: "Brackets", title: "Double brackets",
  intro: "Multiplying two brackets together.",
  topics: [
    { code: "M960", name: "Expanding double brackets", text: "Multiply each term in the first bracket by each term in the second. A grid helps. Then collect like terms.", ex: ["(x + 3)(x + 5)", "= x² + 5x + 3x + 15", "= x² + 8x + 15"] }
  ],
  practice: [
    { code: "M960", q: "Expand (x + 2)(x + 7)", a: "x² + 9x + 14" },
    { code: "M960", q: "Expand (x − 3)(x − 6)", a: "x² − 9x + 18" },
    { code: "M960", q: "Expand (x + 5)(x − 1)", a: "x² + 4x − 5" },
    { code: "M960", q: "Expand (x − 4)²", a: "(x − 4)(x − 4) = x² − 8x + 16" },
    { code: "M960", q: "Expand (2x + 1)(x + 3)", a: "2x² + 7x + 3" }
  ]
},
{
  id: "fractions-review", term: "Summer", unit: "Algebraic fractions", title: "Fractions review",
  intro: "A recap of all four operations with fractions and mixed numbers.",
  topics: [
    { code: "M645", name: "Calculating with fractions", text: "Adding and subtracting: common denominator first. Multiplying: tops times tops, bottoms times bottoms. Dividing: flip the second and multiply.", ex: ["{3/4} + {1/6} = {9/12} + {2/12} = {11/12}", "{5/6} × {3/10} = {15/60} = {1/4}"] },
    { code: "M619", name: "Calculating with mixed numbers", text: "Change to improper fractions first.", ex: ["2{1/2} ÷ 1{1/4}", "= {5/2} × {4/5}", "= 2"] }
  ],
  practice: [
    { code: "M645", q: "Work out {2/5} + {1/3}", a: "{6/15} + {5/15} = {11/15}" },
    { code: "M645", q: "Work out {4/9} × {3/8}", a: "{12/72} = {1/6}" },
    { code: "M645", q: "Work out {5/7} ÷ {10/21}", a: "{5/7} × {21/10} = {105/70} = 1{1/2}" },
    { code: "M619", q: "Work out 1{3/4} + 2{2/3}", a: "{21/12} + {32/12} = {53/12} = 4{5/12}" },
    { code: "M619", q: "Work out 3{1/5} × 1{1/4}", a: "{16/5} × {5/4} = 4" }
  ]
},
{
  id: "algebraic-fractions", term: "Summer", unit: "Algebraic fractions", title: "Algebraic fractions",
  intro: "Fractions with letters in them work just like number fractions.",
  topics: [
    { code: "M754", name: "Simplifying by factorising", text: "Factorise the top (or bottom), then cancel anything that matches.", ex: ["{3x + 6/3}", "= {3(x + 2)/3}", "= x + 2"] },
    { code: "M336", name: "Adding and subtracting", text: "Find a common denominator, just like with numbers.", ex: ["{x/3} + {x/4}", "= {4x/12} + {3x/12}", "= {7x/12}"] }
  ],
  practice: [
    { code: "M754", q: "Simplify {5x − 10/5}", a: "{5(x − 2)/5} = x − 2" },
    { code: "M754", q: "Simplify {x² − 3x/x}", a: "{x(x − 3)/x} = x − 3" },
    { code: "M754", q: "Simplify {6x + 9/2x + 3}", a: "{3(2x + 3)/2x + 3} = 3" },
    { code: "M336", q: "Work out {x/4} + {x/6}", a: "{3x/12} + {2x/12} = {5x/12}" },
    { code: "M336", q: "Work out {2x/3} − {x/2}", a: "{4x/6} − {3x/6} = {x/6}" }
  ]
},
{
  id: "recurring-decimals", term: "Summer", unit: "Recurring decimals", title: "Fractions and recurring decimals",
  intro: "Some fractions give decimals that go on forever in a repeating pattern.",
  topics: [
    { code: "M701", name: "Recurring decimal notation", text: "A dot over a digit means it repeats forever. Dots over two digits mean everything from the first dot to the second repeats.", ex: ["0.333… = 0.3̇", "0.272727… = 0.2̇7̇"] },
    { code: "M922", name: "Fractions to recurring decimals", text: "Divide the top by the bottom and keep going until you spot the repeat.", ex: ["{1/3} = 0.333… = 0.3̇", "{5/6} = 0.8333… = 0.83̇"] }
  ],
  practice: [
    { code: "M701", q: "Write 0.777… using dot notation.", a: "0.7̇" },
    { code: "M922", q: "Write {4/9} as a recurring decimal.", a: "0.444… = 0.4̇" },
    { code: "M922", q: "Write {1/6} as a recurring decimal.", a: "0.1666… = 0.16̇" },
    { code: "M922", q: "Write {3/11} as a recurring decimal.", a: "0.2727… = 0.2̇7̇" },
    { code: "M922", q: "Which of these is a recurring decimal: {3/8} or {2/3}?", a: "{2/3} = 0.666… recurs. {3/8} = 0.375 stops" }
  ]
}
);
