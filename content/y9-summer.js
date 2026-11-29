// Year 9, Summer term. Our own explanations and questions, following the Sparx Maths order.
window.Y9 = window.Y9 || [];
window.Y9.push(
{
  id: "quadratic-graphs", term: "Summer", unit: "Quadratic graphs", strand: "Algebra",
  title: "Plotting and interpreting quadratic graphs",
  intro: "The graph of a quadratic is a smooth U-shaped curve called a parabola. Where it crosses the x-axis tells you the solutions of the equation.",
  topics: [
    { code: "U989", name: "Plotting quadratic graphs",
      text: "Make a table of values, plot the points and join them with a smooth curve, not with a ruler. Square negative numbers carefully: (−2)² = 4.",
      ex: ["y = x² − 2x − 3 for x = −2 to 4", "x: −2, −1, 0, 1, 2, 3, 4", "y: 5, 0, −3, −4, −3, 0, 5"] },
    { code: "U667", name: "Interpreting quadratic graphs",
      text: "Look for the roots (where it crosses the x-axis), the y-intercept, the turning point (the bottom of the U) and the line of symmetry through it.",
      ex: ["For y = x² − 2x − 3:", "Roots: x = −1 and x = 3", "y-intercept: −3", "Turning point: (1, −4)", "Line of symmetry: x = 1"] },
    { code: "U310", name: "Sketching quadratic graphs",
      text: "A sketch shows the shape and key points without plotting. If x² is positive it's a U shape. The y-intercept is the number on the end. Factorise to find the roots.",
      ex: ["Sketch y = x² + 2x − 8", "U shape, crosses the y-axis at −8", "(x + 4)(x − 2) = 0, so it crosses the x-axis at −4 and 2"] },
    { code: "U601", name: "Solving quadratics graphically",
      text: "To solve x² − 2x − 3 = 0, read off where the curve crosses the x-axis. To solve x² − 2x − 3 = 5, draw the line y = 5 and read off where it meets the curve.",
      ex: ["Solve x² − 2x − 3 = 5 using the graph.", "Draw y = 5", "It meets the curve at x = −2 and x = 4"] }
  ],
  practice: [
    { code: "U989", q: "Complete the table for y = x² − 4 with x = −3, −2, −1, 0, 1, 2, 3.", a: "5, 0, −3, −4, −3, 0, 5" },
    { code: "U667", q: "For y = x² − 6x + 5, find the roots, the y-intercept and the line of symmetry.", a: "(x − 1)(x − 5), so roots 1 and 5. y-intercept 5. Line of symmetry x = 3, halfway between the roots" },
    { code: "U667", q: "Use your answer above to find the turning point of y = x² − 6x + 5.", a: "x = 3, and y = 9 − 18 + 5 = −4. Turning point (3, −4)" },
    { code: "U310", q: "Describe the sketch of y = x² − x − 6.", a: "U shape, crosses the y-axis at −6. (x − 3)(x + 2), so it crosses the x-axis at 3 and −2" },
    { code: "U601", q: "Use the graph of y = x² − 4 to solve x² − 4 = 5.", a: "Where y = 5 meets the curve: x = −3 and x = 3" }
  ]
},
{
  id: "angles", term: "Summer", unit: "Angles and bearings", strand: "Geometry",
  title: "Angles",
  intro: "A small set of angle facts unlocks almost every angle problem. Always give a reason for each step, because exam questions ask for them.",
  topics: [
    { code: "U655", name: "Combining angle facts",
      text: "Angles on a straight line add to 180°. Angles round a point add to 360°. Angles in a triangle add to 180°. Vertically opposite angles are equal.",
      ex: ["Two angles in a triangle are 48° and 67°.", "180 − 48 − 67 = 65°", "Reason: angles in a triangle add to 180°"] },
    { code: "U826", name: "Angles on parallel lines",
      text: "Alternate angles (a Z shape) are equal. Corresponding angles (an F shape) are equal. Co-interior angles (a C shape) add to 180°.",
      ex: ["One angle between two parallel lines is 72°.", "Its alternate angle is 72°", "Its co-interior angle is 180 − 72 = 108°"] },
    { code: "U329", name: "Properties of quadrilaterals",
      text: "Angles in a quadrilateral add to 360°. A parallelogram has opposite angles equal. A kite has one pair of equal angles. A rhombus is a parallelogram with all sides equal.",
      ex: ["A parallelogram has one angle of 115°.", "Opposite angle = 115°", "The others = 180 − 115 = 65° each"] },
    { code: "U427", name: "Angles in polygons",
      text: "Interior angles add to (n − 2) × 180°. In a regular polygon each exterior angle is 360 ÷ n, and interior + exterior = 180°.",
      ex: ["A regular hexagon has 6 sides.", "Sum = 4 × 180 = 720°", "Each interior angle = 720 ÷ 6 = 120°", "Each exterior angle = 360 ÷ 6 = 60°"] }
  ],
  practice: [
    { code: "U655", q: "Two angles on a straight line are x and 3x. Find x.", a: "4x = 180, so x = 45°" },
    { code: "U826", q: "A co-interior angle pair: one angle is 64°. Find the other.", a: "180 − 64 = 116°" },
    { code: "U329", q: "A quadrilateral has angles 90°, 85° and 110°. Find the fourth.", a: "360 − 285 = 75°" },
    { code: "U427", q: "Find the sum of the interior angles of a decagon (10 sides).", a: "8 × 180 = 1440°" },
    { code: "U427", q: "A regular polygon has exterior angles of 24°. How many sides does it have?", a: "360 ÷ 24 = 15 sides" },
    { code: "U427", q: "Find each interior angle of a regular octagon.", a: "Exterior = 360 ÷ 8 = 45°, so interior = 135°" }
  ]
},
{
  id: "bearings", term: "Summer", unit: "Angles and bearings", strand: "Geometry",
  title: "Bearings",
  intro: "Bearings give directions as angles, used by ships, planes and walkers. North is 000° and you always turn clockwise.",
  topics: [
    { code: "U525", name: "Measuring and drawing bearings",
      text: "Three rules: measure from north, measure clockwise, and always write three figures. The word 'from' tells you where to put your protractor.",
      ex: ["East is 090°, south is 180°, west is 270°", "Northeast is halfway between north and east: 045°", "The bearing of B from A: stand at A, face north, turn clockwise until you face B"] },
    { code: "U107", name: "Calculating bearings",
      text: "To find the back bearing (A from B when you know B from A), add 180°. If that takes you over 360°, subtract 180° instead.",
      ex: ["The bearing of B from A is 070°.", "070 + 180 = 250°", "The bearing of A from B is 250°"] }
  ],
  practice: [
    { code: "U525", q: "What is the bearing of southwest?", a: "225°" },
    { code: "U107", q: "The bearing of B from A is 125°. Find the bearing of A from B.", a: "125 + 180 = 305°" },
    { code: "U107", q: "The bearing of B from A is 290°. Find the bearing of A from B.", a: "290 − 180 = 110°" },
    { code: "U107", q: "A ship sails on a bearing of 060°, then turns 90° clockwise. What is its new bearing?", a: "060 + 90 = 150°" }
  ]
},
{
  id: "transformations", term: "Summer", unit: "Transformations", strand: "Geometry",
  title: "Transforming shapes",
  intro: "A transformation moves or resizes a shape. To describe one fully you must give every detail, and the details are different for each type.",
  topics: [
    { code: "U196", name: "Translation",
      text: "A translation slides a shape without turning it. It's described by a column vector: the top number is right (+) or left (−), the bottom is up (+) or down (−).",
      ex: ["Translate by {{3,−2}}", "Move every point 3 right and 2 down", "(1, 4) moves to (4, 2)"] },
    { code: "U799", name: "Reflection",
      text: "Each point ends up the same distance from the mirror line but on the other side. Describe it by giving the equation of the mirror line, like x = 2 or y = x.",
      ex: ["Reflect (3, 2) in the x-axis: (3, −2)", "Reflect (3, 2) in the line y = x: (2, 3)"] },
    { code: "U696", name: "Rotation",
      text: "Give the angle, the direction (clockwise or anticlockwise) and the centre of rotation. Tracing paper helps.",
      ex: ["Rotate (2, 5) 90° clockwise about the origin.", "(x, y) becomes (y, −x)", "(2, 5) moves to (5, −2)"] },
    { code: "U519", name: "Enlargement with a positive scale factor",
      text: "Give the scale factor and the centre of enlargement. Every distance from the centre is multiplied by the scale factor, and so is every length.",
      ex: ["Enlarge by scale factor 3 from (0, 0).", "(1, 2) moves to (3, 6)", "A 2 cm side becomes 6 cm"] },
    { code: "M881", name: "Mixed transformations",
      text: "When asked to describe a single transformation, name the type first, then all its details. Missing one detail loses marks.",
      ex: ["Translation: a column vector", "Reflection: the mirror line", "Rotation: angle, direction, centre", "Enlargement: scale factor, centre"] }
  ],
  practice: [
    { code: "U196", q: "Translate the point (4, 1) by the vector {{−5,3}}.", a: "(−1, 4)" },
    { code: "U799", q: "Reflect (−2, 6) in the y-axis.", a: "(2, 6)" },
    { code: "U696", q: "Rotate (2, 5) through 180° about the origin.", a: "(−2, −5)" },
    { code: "U519", q: "A triangle has a side of 4 cm. It is enlarged by scale factor 2.5. How long is that side now?", a: "4 × 2.5 = 10 cm" },
    { code: "M881", q: "What three details do you need to describe a rotation fully?", a: "The angle, the direction and the centre of rotation" }
  ]
},
{
  id: "similarity", term: "Summer", unit: "Similarity and congruence", strand: "Geometry",
  title: "Similarity",
  intro: "Similar shapes are enlargements of each other. They have the same angles, and every side has been multiplied by the same scale factor.",
  topics: [
    { code: "U551", name: "Understanding similarity",
      text: "Two shapes are similar if all their angles are equal and all corresponding sides are in the same ratio.",
      ex: ["A 3 × 5 rectangle and a 6 × 10 rectangle.", "6 ÷ 3 = 2 and 10 ÷ 5 = 2", "Same scale factor, so they are similar"] },
    { code: "U578", name: "Unknown sides in similar shapes",
      text: "Find the scale factor from a pair of matching sides, then multiply (going to the bigger shape) or divide (going to the smaller one).",
      ex: ["Triangle A has sides 4 cm and 6 cm. In similar triangle B, the 4 cm side is 10 cm.", "Scale factor = 10 ÷ 4 = 2.5", "6 × 2.5 = 15 cm"] }
  ],
  practice: [
    { code: "U551", q: "Are a 3 × 5 rectangle and a 5 × 7 rectangle similar?", a: "No. 5 ÷ 3 = 1.67 but 7 ÷ 5 = 1.4" },
    { code: "U551", q: "Are all squares similar? Are all rectangles?", a: "All squares are similar. Rectangles aren't always, because their sides can be in different ratios" },
    { code: "U578", q: "Shape A has sides 8 cm and 10 cm. In similar shape B, the 8 cm side is 12 cm. Find B's other side.", a: "Scale factor 1.5, so 10 × 1.5 = 15 cm" },
    { code: "U578", q: "Shape B has sides 9 cm and 15 cm. In similar shape A, the 9 cm side is 6 cm. Find A's other side.", a: "Scale factor from B to A is {2/3}, so 15 × {2/3} = 10 cm" }
  ]
},
{
  id: "congruence", term: "Summer", unit: "Similarity and congruence", strand: "Geometry",
  title: "Congruence",
  intro: "Congruent shapes are identical: the same shape and the same size. One might be turned over or rotated, but they would fit exactly on top of each other.",
  topics: [
    { code: "U790", name: "Understanding congruence",
      text: "Congruent shapes have equal sides and equal angles. Congruence is similarity with a scale factor of 1.",
      ex: ["A shape and its reflection are congruent.", "A shape and its enlargement are similar, not congruent."] },
    { code: "U866", name: "Congruent triangles",
      text: "Two triangles are congruent if they match one of these: SSS (three sides), SAS (two sides and the angle between them), ASA (two angles and a side), or RHS (right angle, hypotenuse and one side). Three angles alone is not enough.",
      ex: ["Triangle 1 has sides 5, 7, 9. Triangle 2 has sides 9, 5, 7.", "All three sides match", "Congruent by SSS"] },
    { code: "U187", name: "Constructing triangles",
      text: "With three sides, use compasses. With an angle given, use a protractor. Leave your construction lines showing.",
      ex: ["Construct a triangle with sides 6 cm, 8 cm and 11 cm.", "Draw the 11 cm side with a ruler", "From one end draw an arc of radius 6 cm, from the other an arc of radius 8 cm", "Join both ends to where the arcs cross"] }
  ],
  practice: [
    { code: "U866", q: "Two triangles both have angles of 50°, 60° and 70°. Must they be congruent?", a: "No. They are similar, but one could be bigger than the other" },
    { code: "U866", q: "Two triangles share two sides and the angle between them. Which condition proves they are congruent?", a: "SAS" },
    { code: "U866", q: "What does RHS stand for?", a: "Right angle, hypotenuse, side" },
    { code: "U790", q: "A shape is rotated 90°. Is the image congruent to the original?", a: "Yes. Rotations, reflections and translations don't change size or shape" },
    { code: "U187", q: "You're told to construct a triangle with sides 5 cm, 7 cm and 13 cm. What goes wrong?", a: "The arcs won't meet: 5 + 7 = 12 is less than 13, so the triangle can't exist" }
  ]
},
{
  id: "scatter-graphs", term: "Summer", unit: "Handling data and statistical diagrams", strand: "Statistics",
  title: "Scatter graphs",
  intro: "A scatter graph plots pairs of values to see if two things are related, like hours of revision and test scores.",
  topics: [
    { code: "U199", name: "Plotting scatter graphs",
      text: "Each pair of values is one cross. Put one variable on each axis and choose a sensible scale.",
      ex: ["A student revised for 3 hours and scored 52.", "Plot a cross at (3, 52)"] },
    { code: "U277", name: "Interpreting scatter graphs",
      text: "Positive correlation: both go up together. Negative correlation: one goes up as the other goes down. No correlation: no pattern. A point far from the rest is an outlier. Correlation doesn't prove that one thing causes the other.",
      ex: ["Temperature and ice cream sales: positive correlation", "Age of a car and its value: negative correlation"] },
    { code: "U128", name: "Lines of best fit",
      text: "Draw one straight line through the middle of the points, with roughly as many on each side. Use it to estimate values within the data. Estimates far outside the data are unreliable.",
      ex: ["A line of best fit passes through (2, 40) and (6, 72).", "To estimate the score for 4 hours, read up from 4", "Halfway between 40 and 72: about 56"] }
  ],
  practice: [
    { code: "U277", q: "What type of correlation would you expect between shoe size and maths score?", a: "No correlation" },
    { code: "U277", q: "What type of correlation is there between hours of TV watched and hours of sleep, if more TV goes with less sleep?", a: "Negative correlation" },
    { code: "U128", q: "Why is it unreliable to use a line of best fit to estimate far outside the data?", a: "The pattern might not carry on beyond the data you collected" },
    { code: "U128", q: "A line of best fit passes through (10, 25) and (30, 65). Estimate y when x = 20.", a: "Halfway between 25 and 65: 45" }
  ]
},
{
  id: "collecting-data", term: "Summer", unit: "Handling data and statistical diagrams", strand: "Statistics",
  title: "Collecting and presenting data",
  intro: "Statistics starts with the right kind of data and ends with a fair conclusion. This lesson covers both ends.",
  topics: [
    { code: "U322", name: "Types of data",
      text: "Qualitative data is words or categories. Quantitative data is numbers. Discrete data can only take certain values, like a number of people. Continuous data can take any value, like height. Primary data you collect yourself, secondary data someone else collected.",
      ex: ["Favourite colour: qualitative", "Number of siblings: discrete", "Time to run 100 m: continuous"] },
    { code: "U571", name: "Presenting data and conclusions",
      text: "Choose a chart that suits the data: bar charts for categories, pie charts for proportions. A conclusion should use the data and answer the question.",
      ex: ["60 people were surveyed and 15 chose football.", "Pie chart angle = {15/60} × 360 = 90°"] },
    { code: "U520", name: "Comparing populations",
      text: "Always compare one average and one measure of spread, and say what each means in context.",
      ex: ["Class A: mean 64, range 30. Class B: mean 58, range 12.", "Class A scored higher on average.", "Class B's scores were more consistent."] },
    { code: "U717", name: "Choosing a suitable average",
      text: "The mode suits categories. The median isn't affected by extreme values. The mean uses every value but can be pulled by outliers.",
      ex: ["Salaries: £22k, £24k, £25k, £26k, £95k", "The £95k is an outlier, so the median (£25k) is the fairest average"] }
  ],
  practice: [
    { code: "U322", q: "Is the height of a plant discrete or continuous?", a: "Continuous. It can take any value" },
    { code: "U571", q: "In a pie chart for 72 people, 18 chose swimming. What angle is the swimming sector?", a: "{18/72} × 360 = 90°" },
    { code: "U520", q: "Team X: median 12 goals, range 8. Team Y: median 9 goals, range 3. Compare the teams.", a: "Team X scored more on average (higher median). Team Y was more consistent (smaller range)" },
    { code: "U717", q: "Find the mean, median, mode and range of 4, 7, 7, 9, 13.", a: "Mean 8, median 7, mode 7, range 9" },
    { code: "U717", q: "Which average would you use for the most popular shoe colour?", a: "The mode, because colours are categories" }
  ]
},
{
  id: "grouped-data", term: "Summer", unit: "Handling data and statistical diagrams", strand: "Statistics",
  title: "Grouped data",
  intro: "When there is a lot of data, it's grouped into classes. You lose the exact values, so any average you work out is an estimate.",
  topics: [
    { code: "U312", name: "Grouped frequency tables",
      text: "Each row is a class like 10 < t ≤ 20, meaning more than 10 and up to and including 20. Add the frequencies of the classes you need, and compare with the total for a fraction or percentage.",
      ex: ["Times: 0 < t ≤ 10 has 4, 10 < t ≤ 20 has 9, 20 < t ≤ 30 has 7", "20 minutes or less: 4 + 9 = 13 out of 20, which is 65%"] },
    { code: "U877", name: "Averages from grouped data",
      text: "The modal class has the highest frequency. For an estimated mean, multiply each midpoint by its frequency, add these up, and divide by the total frequency.",
      ex: ["Using the table above: midpoints 5, 15, 25", "5×4 + 15×9 + 25×7 = 20 + 135 + 175 = 330", "330 ÷ 20 = 16.5"] },
    { code: "U840", name: "Frequency polygons",
      text: "Plot each frequency above the midpoint of its class, then join the points with straight lines.",
      ex: ["Plot (5, 4), (15, 9) and (25, 7), then join them with a ruler."] }
  ],
  practice: [
    { code: "U312", q: "Heights: 140 < h ≤ 150 has 3, 150 < h ≤ 160 has 8, 160 < h ≤ 170 has 6, 170 < h ≤ 180 has 3. What is the modal class?", a: "150 < h ≤ 160" },
    { code: "U877", q: "Estimate the mean height from the same table.", a: "145×3 + 155×8 + 165×6 + 175×3 = 3190, and 3190 ÷ 20 = 159.5 cm" },
    { code: "U877", q: "Why is the mean only an estimate?", a: "We use midpoints because we don't know the exact heights" },
    { code: "U840", q: "Which points would you plot for a frequency polygon of the height data?", a: "(145, 3), (155, 8), (165, 6), (175, 3)" }
  ]
},
{
  id: "column-vectors", term: "Summer", unit: "Vectors", strand: "Geometry",
  title: "Column vectors",
  intro: "A vector describes a movement with both a size and a direction. In a column vector, the top number is the movement across and the bottom number is the movement up or down.",
  topics: [
    { code: "U632", name: "Understanding column vectors",
      text: "Top: positive means right, negative means left. Bottom: positive means up, negative means down.",
      ex: ["{{4,−3}} means 4 right and 3 down", "{{−2,5}} means 2 left and 5 up"] },
    { code: "U903", name: "Adding and subtracting vectors",
      text: "Add or subtract the top numbers, then the bottom numbers.",
      ex: ["a = {{3,1}} and b = {{−2,4}}", "a + b = {{1,5}}", "a − b = {{5,−3}}"] },
    { code: "U564", name: "Multiplying by a scalar",
      text: "A scalar is just a number. Multiply both parts of the vector by it.",
      ex: ["a = {{3,1}}", "3a = {{9,3}}"] },
    { code: "U660", name: "Parallel vectors",
      text: "Two vectors are parallel if one is a multiple of the other.",
      ex: ["{{2,−3}} and {{−6,9}}", "{{−6,9}} = −3 × {{2,−3}}, so they are parallel (pointing opposite ways)"] }
  ],
  practice: [
    { code: "U632", q: "Describe the movement {{−4,2}} in words.", a: "4 left and 2 up" },
    { code: "U903", q: "p = {{5,−1}} and q = {{−2,3}}. Find p + q and p − q.", a: "p + q = {{3,2}} and p − q = {{7,−4}}" },
    { code: "U564", q: "Using p above, find 4p.", a: "{{20,−4}}" },
    { code: "U903", q: "Find 2p − 3q.", a: "{{10,−2}} − {{−6,9}} = {{16,−11}}" },
    { code: "U660", q: "Is {{6,−4}} parallel to {{−3,2}}?", a: "Yes. {{6,−4}} = −2 × {{−3,2}}" },
    { code: "U660", q: "{{k,10}} is parallel to {{2,5}}. Find k.", a: "10 = 2 × 5, so k = 2 × 2 = 4" }
  ]
}
);
