// Year 9, Autumn term. Our own explanations and questions, following the Sparx Maths order.
// Formatting: {a/b} becomes a stacked fraction, {{x,y}} becomes a column vector.
window.Y9 = window.Y9 || [];
window.Y9.push(
{
  id: "fdp-review", term: "Autumn", unit: "Fractions and percentages", strand: "Number",
  title: "Fractions, decimals and percentages review",
  intro: "Fractions, decimals and percentages are three ways of writing the same amount. Being able to switch between them quickly makes almost every other topic easier.",
  topics: [
    { code: "U888", name: "Converting between fractions, decimals and percentages",
      text: "Per cent means out of 100. To turn a fraction into a decimal, divide the top by the bottom. To turn a decimal into a percentage, multiply by 100.",
      ex: ["Write {3/8} as a decimal and a percentage.", "3 ÷ 8 = 0.375", "0.375 × 100 = 37.5%"] },
    { code: "U594", name: "Ordering fractions, decimals and percentages",
      text: "Convert everything to decimals first, then compare. Write the answer using the original numbers.",
      ex: ["Order 0.65, {5/8}, 61%, {2/3} from smallest.", "0.65, 0.625, 0.61, 0.666…", "61%, {5/8}, 0.65, {2/3}"] },
    { code: "U881", name: "Fractions of amounts without a calculator",
      text: "Divide by the bottom number, then multiply by the top number.",
      ex: ["Find {3/7} of 56.", "56 ÷ 7 = 8", "8 × 3 = 24"] },
    { code: "U916", name: "Fractions of amounts with a calculator",
      text: "The method is the same. The calculator just handles the awkward numbers. Check your answer is sensible: {5/9} of something is a bit more than half.",
      ex: ["Find {5/9} of 247.5.", "247.5 ÷ 9 × 5 = 137.5"] },
    { code: "U554", name: "Percentages of amounts without a calculator",
      text: "Build the percentage from easy pieces: 10% (divide by 10), 5% (half of 10%) and 1% (divide by 100).",
      ex: ["Find 35% of 80.", "10% = 8, so 30% = 24", "5% = 4", "35% = 24 + 4 = 28"] },
    { code: "U349", name: "Percentages of amounts with a calculator",
      text: "Change the percentage to a decimal and multiply. 17.5% is 0.175.",
      ex: ["Find 17.5% of 64.", "0.175 × 64 = 11.2"] }
  ],
  practice: [
    { code: "U888", q: "Write {7/20} as a decimal and as a percentage.", a: "7 ÷ 20 = 0.35, which is 35%" },
    { code: "U594", q: "Put in order, smallest first: 0.43, {3/7}, 42%, {4/9}", a: "{3/7} = 0.428… and {4/9} = 0.444…, so the order is 42%, {3/7}, 0.43, {4/9}" },
    { code: "U881", q: "Without a calculator, find {5/6} of 84.", a: "84 ÷ 6 = 14, and 14 × 5 = 70" },
    { code: "U916", q: "Find {7/12} of 352.8.", a: "352.8 ÷ 12 × 7 = 205.8" },
    { code: "U554", q: "Without a calculator, find 15% of 260.", a: "10% = 26 and 5% = 13, so 15% = 39" },
    { code: "U349", q: "Find 23% of 418.", a: "0.23 × 418 = 96.14" }
  ]
},
{
  id: "percentage-change", term: "Autumn", unit: "Fractions and percentages", strand: "Number",
  title: "Percentage change",
  intro: "Prices go up, sales knock money off, savings earn interest. This lesson is about increasing and decreasing by a percentage, and working backwards.",
  topics: [
    { code: "U773", name: "Percentage change without a calculator",
      text: "Work out the percentage of the amount, then add it on for an increase or take it away for a decrease.",
      ex: ["Increase 60 by 15%.", "10% = 6 and 5% = 3, so 15% = 9", "60 + 9 = 69"] },
    { code: "U671", name: "Percentage change with a calculator",
      text: "Use a multiplier. A 12% decrease leaves 88%, so multiply by 0.88. A 12% increase gives 112%, so multiply by 1.12.",
      ex: ["Decrease £84 by 12%.", "100% − 12% = 88%", "84 × 0.88 = £73.92"] },
    { code: "U286", name: "Finding the original value (reverse percentages)",
      text: "The new amount is a percentage of the original. Find 1%, then 100%. Never take the percentage off the new price.",
      ex: ["After 20% off, a coat costs £56. What was the original price?", "£56 is 80% of the original", "1% = 56 ÷ 80 = 0.7", "100% = £70"] },
    { code: "U278", name: "Working out the percentage change",
      text: "Percentage change = change ÷ original × 100. Always divide by the original amount, not the new one.",
      ex: ["A price rises from £50 to £62.", "Change = £12", "12 ÷ 50 × 100 = 24% increase"] },
    { code: "U533", name: "Simple interest",
      text: "With simple interest you earn the same amount every year, based on the amount you first put in.",
      ex: ["£400 is saved at 3% simple interest for 5 years.", "3% of 400 = £12 per year", "12 × 5 = £60 interest", "Total = £460"] }
  ],
  practice: [
    { code: "U773", q: "Without a calculator, increase 140 by 35%.", a: "10% = 14, 30% = 42, 5% = 7, so 35% = 49. Answer: 189" },
    { code: "U671", q: "Decrease £236 by 17%.", a: "236 × 0.83 = £195.88" },
    { code: "U286", q: "After a 15% price rise, a bike costs £276. What did it cost before?", a: "£276 is 115%, so 276 ÷ 1.15 = £240" },
    { code: "U278", q: "A price falls from £75 to £63. What is the percentage decrease?", a: "Change = 12, and 12 ÷ 75 × 100 = 16%" },
    { code: "U533", q: "£2500 is invested at 4% simple interest for 3 years. How much is there at the end?", a: "4% of 2500 = £100 a year, so £300 interest. Total £2800" }
  ]
},
{
  id: "probability", term: "Autumn", unit: "Probability", strand: "Probability",
  title: "Theoretical and experimental probability",
  intro: "Theoretical probability is what should happen. Experimental probability is what actually happened when you tried it. With enough trials the two get close.",
  topics: [
    { code: "U166", name: "Expected results from repeated experiments",
      text: "Expected number = probability × number of trials. It is what you would get on average, not a guarantee.",
      ex: ["A fair dice is rolled 300 times. How many sixes would you expect?", "{1/6} × 300 = 50"] },
    { code: "U580", name: "Experimental probability",
      text: "Experimental probability = number of times it happened ÷ number of trials. More trials give a more reliable estimate.",
      ex: ["A drawing pin lands point up 37 times in 50 throws.", "P(point up) = {37/50} = 0.74"] },
    { code: "U280", name: "Frequency trees",
      text: "A frequency tree splits a group into smaller groups. The numbers on each pair of branches must add up to the number they came from.",
      ex: ["60 people: 25 own a dog. 10 dog owners also own a cat, and 14 people without a dog own a cat.", "Dog 25 splits into cat 10, no cat 15", "No dog 35 splits into cat 14, no cat 21", "Cat owners = 10 + 14 = 24"] }
  ],
  practice: [
    { code: "U166", q: "A biased spinner lands on red with probability 0.35. It is spun 200 times. How many reds would you expect?", a: "0.35 × 200 = 70" },
    { code: "U580", q: "A coin is flipped 80 times and lands heads 46 times. What is the experimental probability of heads?", a: "{46/80} = 0.575. That isn't enough flips to say the coin is biased." },
    { code: "U280", q: "120 students: 70 are girls. 45 girls and 28 boys walk to school. How many students do not walk?", a: "Girls who don't walk: 70 − 45 = 25. Boys: 50, so 50 − 28 = 22 don't walk. Total 47" }
  ]
},
{
  id: "standard-form", term: "Autumn", unit: "Standard form", strand: "Number",
  title: "Calculations with standard form",
  intro: "Standard form writes very big or very small numbers as A × 10ⁿ, where A is at least 1 and less than 10. Scientists use it for things like the distance to the Sun or the size of a cell.",
  topics: [
    { code: "U264", name: "Multiplying and dividing in standard form",
      text: "Multiply or divide the front numbers. For the powers of 10, add them when multiplying and subtract them when dividing. Then make sure the front number is between 1 and 10.",
      ex: ["(3 × 10⁴) × (4 × 10⁵)", "3 × 4 = 12 and 10⁴ × 10⁵ = 10⁹", "12 × 10⁹ = 1.2 × 10¹⁰"] },
    { code: "U290", name: "Adding and subtracting in standard form",
      text: "You can't just add the front numbers unless the powers match. The safest way is to write both as ordinary numbers, then convert back.",
      ex: ["4.5 × 10⁵ + 3 × 10⁴", "450 000 + 30 000 = 480 000", "= 4.8 × 10⁵"] },
    { code: "U161", name: "Standard form with a calculator",
      text: "Use the ×10ˣ (or EXP) button so the calculator treats each number as one value. Check the answer is written in proper standard form.",
      ex: ["(6.2 × 10⁸) × (3.5 × 10⁻³)", "Calculator gives 2 170 000", "= 2.17 × 10⁶"] }
  ],
  practice: [
    { code: "U264", q: "Work out (5 × 10³) × (7 × 10⁶). Give your answer in standard form.", a: "35 × 10⁹ = 3.5 × 10¹⁰" },
    { code: "U264", q: "Work out (9 × 10⁸) ÷ (3 × 10⁻²).", a: "9 ÷ 3 = 3 and 8 − (−2) = 10, so 3 × 10¹⁰" },
    { code: "U290", q: "Work out 6.1 × 10⁴ − 8 × 10³.", a: "61 000 − 8000 = 53 000 = 5.3 × 10⁴" },
    { code: "U161", q: "Use a calculator: (4.8 × 10⁶) ÷ (1.6 × 10⁻⁴)", a: "3 × 10¹⁰" }
  ]
},
{
  id: "inequalities", term: "Autumn", unit: "Inequalities", strand: "Algebra",
  title: "Linear inequalities",
  intro: "An inequality has a range of answers instead of just one. You solve it almost exactly like an equation.",
  topics: [
    { code: "U738", name: "Inequalities with the unknown on both sides",
      text: "Collect the x terms on one side and the numbers on the other. One rule to remember: if you multiply or divide by a negative number, flip the inequality sign.",
      ex: ["Solve 5x + 3 > 2x + 15", "3x + 3 > 15", "3x > 12", "x > 4"] },
    { code: "U145", name: "Double inequalities",
      text: "Do the same thing to all three parts at once.",
      ex: ["Solve −3 ≤ 2x + 1 < 9", "−4 ≤ 2x < 8", "−2 ≤ x < 4", "Whole number answers: −2, −1, 0, 1, 2, 3"] },
    { code: "U337", name: "Constructing and solving inequalities",
      text: "Turn the words into an inequality. 'At most' means ≤, 'at least' means ≥, 'more than' means >.",
      ex: ["I think of a number, multiply by 3 and subtract 4. The answer is at most 20.", "3n − 4 ≤ 20", "3n ≤ 24", "n ≤ 8"] }
  ],
  practice: [
    { code: "U738", q: "Solve 7x − 2 ≥ 3x + 10", a: "4x ≥ 12, so x ≥ 3" },
    { code: "U738", q: "Solve 4 − 2x > 10", a: "−2x > 6. Dividing by −2 flips the sign: x < −3" },
    { code: "U145", q: "Solve −5 < 3x + 4 ≤ 13 and list the whole numbers that work.", a: "−9 < 3x ≤ 9, so −3 < x ≤ 3. Whole numbers: −2, −1, 0, 1, 2, 3" },
    { code: "U337", q: "A rectangle is x cm long and 5 cm wide. Its perimeter is less than 32 cm. Write and solve an inequality.", a: "2x + 10 < 32, so 2x < 22 and x < 11 (and x must be more than 0)" }
  ]
},
{
  id: "quadratic-equations", term: "Autumn", unit: "Quadratic equations", strand: "Algebra",
  title: "Factorising and solving quadratic equations",
  intro: "A quadratic has an x² term. Factorising means writing it as two brackets multiplied together, which is the quickest way to solve many quadratic equations.",
  topics: [
    { code: "U178", name: "Factorising x² + bx + c",
      text: "Find two numbers that multiply to give c and add to give b. Those numbers go in the brackets. Watch the signs.",
      ex: ["Factorise x² + 7x + 12", "3 × 4 = 12 and 3 + 4 = 7", "(x + 3)(x + 4)", "Factorise x² − 2x − 15", "−5 × 3 = −15 and −5 + 3 = −2", "(x − 5)(x + 3)"] },
    { code: "U963", name: "Difference of two squares",
      text: "Something squared minus something squared always factorises the same way: a² − b² = (a + b)(a − b).",
      ex: ["Factorise x² − 49", "49 = 7²", "(x + 7)(x − 7)"] },
    { code: "U228", name: "Solving x² + bx + c = 0 by factorising",
      text: "Factorise, then set each bracket equal to zero. If two things multiply to make 0, one of them must be 0.",
      ex: ["Solve x² + x − 20 = 0", "(x + 5)(x − 4) = 0", "x + 5 = 0 or x − 4 = 0", "x = −5 or x = 4"] }
  ],
  practice: [
    { code: "U178", q: "Factorise x² + 9x + 20", a: "(x + 4)(x + 5)" },
    { code: "U178", q: "Factorise x² − 8x + 15", a: "(x − 3)(x − 5)" },
    { code: "U178", q: "Factorise x² + 3x − 28", a: "(x + 7)(x − 4)" },
    { code: "U963", q: "Factorise x² − 81", a: "(x + 9)(x − 9)" },
    { code: "U228", q: "Solve x² − 6x + 8 = 0", a: "(x − 2)(x − 4) = 0, so x = 2 or x = 4" },
    { code: "U228", q: "Solve x² + 2x − 24 = 0", a: "(x + 6)(x − 4) = 0, so x = −6 or x = 4" }
  ]
},
{
  id: "rearranging-formulae", term: "Autumn", unit: "Formulae", strand: "Algebra",
  title: "Rearranging formulae",
  intro: "Changing the subject means getting a different letter on its own. You use the same balancing steps as solving an equation.",
  topics: [
    { code: "U675", name: "Changing the subject in one step",
      text: "Do the inverse operation to both sides. The opposite of multiply is divide, and the opposite of add is subtract.",
      ex: ["Make s the subject of P = 4s", "Divide both sides by 4", "s = {P/4}"] },
    { code: "U181", name: "Changing the subject in two or more steps",
      text: "Undo the operations in reverse order: deal with anything added or subtracted first, then multiplying or dividing.",
      ex: ["Make t the subject of v = u + at", "Subtract u: v − u = at", "Divide by a: t = {v − u/a}"] }
  ],
  practice: [
    { code: "U675", q: "Make x the subject of y = x − 9", a: "x = y + 9" },
    { code: "U675", q: "Make r the subject of C = 2πr", a: "r = {C/2π}" },
    { code: "U181", q: "Make x the subject of y = 5x + 2", a: "y − 2 = 5x, so x = {y − 2/5}" },
    { code: "U181", q: "Make h the subject of A = {1/2}bh", a: "2A = bh, so h = {2A/b}" },
    { code: "U181", q: "Make a the subject of v² = u² + 2as", a: "v² − u² = 2as, so a = {v² − u²/2s}" }
  ]
},
{
  id: "constructions", term: "Autumn", unit: "Constructions", strand: "Geometry",
  title: "Constructing bisectors and perpendicular lines",
  intro: "Constructions are accurate drawings made with just a ruler and a pair of compasses. Always leave your construction arcs showing, because they are your working.",
  topics: [
    { code: "U787", name: "Angle bisectors",
      text: "An angle bisector cuts an angle exactly in half.",
      ex: ["Put the compass point on the corner of the angle and draw an arc that crosses both arms.", "From each of those two crossing points, draw an arc with the same radius so the two arcs cross.", "Draw a line from the corner through the point where the arcs cross."] },
    { code: "U245", name: "Perpendicular bisectors and perpendicular lines",
      text: "A perpendicular bisector cuts a line in half at a right angle. Every point on it is the same distance from both ends of the line.",
      ex: ["Open the compasses to more than half the length of AB.", "With the point on A, draw arcs above and below the line. Repeat from B without changing the radius.", "Join the two points where the arcs cross."] }
  ],
  practice: [
    { code: "U787", q: "You bisect an angle of 128°. What size is each half?", a: "64°" },
    { code: "U787", q: "Why must the two arcs in step 2 have the same radius?", a: "So the crossing point is the same distance from both arms. That puts it on the line that splits the angle equally." },
    { code: "U245", q: "Point P is on the perpendicular bisector of AB, and PA = 7 cm. How long is PB?", a: "7 cm, because every point on the bisector is the same distance from A and B" },
    { code: "U245", q: "Why do you open the compasses to more than half of AB?", a: "If the radius is less than half, the arcs from A and B won't meet" }
  ]
},
{
  id: "circles-cylinders", term: "Autumn", unit: "Circles", strand: "Geometry",
  title: "Circles and cylinders",
  intro: "A sector is a slice of a circle, like a slice of pizza. A cylinder is a circle stretched into a tube. Both use π and the circle formulas you already know.",
  topics: [
    { code: "U221", name: "Arc length of sectors",
      text: "Arc length = {θ/360} × 2πr. You are finding a fraction of the full circumference.",
      ex: ["A sector has radius 6 cm and angle 60°.", "{60/360} = {1/6}", "{1/6} × 2π × 6 = 2π ≈ 6.28 cm"] },
    { code: "U373", name: "Area of sectors",
      text: "Sector area = {θ/360} × πr². You are finding a fraction of the full circle's area.",
      ex: ["A sector has radius 10 cm and angle 72°.", "{72/360} = {1/5}", "{1/5} × π × 10² = 20π ≈ 62.8 cm²"] },
    { code: "U464", name: "Surface area of cylinders",
      text: "Two circles plus a rectangle that wraps round. Surface area = 2πr² + 2πrh.",
      ex: ["A cylinder has radius 3 cm and height 8 cm.", "Two ends: 2 × π × 3² = 18π", "Curved side: 2 × π × 3 × 8 = 48π", "Total = 66π ≈ 207.3 cm²"] },
    { code: "U915", name: "Volume of cylinders",
      text: "Volume = area of the circle × height = πr²h.",
      ex: ["A cylinder has radius 4 cm and height 10 cm.", "π × 4² × 10 = 160π ≈ 502.7 cm³"] }
  ],
  practice: [
    { code: "U221", q: "Find the arc length of a sector with radius 9 cm and angle 40°. Give your answer to 3 significant figures.", a: "{40/360} × 2π × 9 = 2π ≈ 6.28 cm" },
    { code: "U373", q: "Find the area of a sector with radius 12 cm and angle 150°.", a: "{150/360} × π × 144 = 60π ≈ 188.5 cm²" },
    { code: "U464", q: "Find the surface area of a cylinder with radius 5 cm and height 12 cm.", a: "50π + 120π = 170π ≈ 534.1 cm²" },
    { code: "U915", q: "A cylinder has diameter 8 cm and height 15 cm. Find its volume.", a: "Radius = 4, so π × 16 × 15 = 240π ≈ 754.0 cm³" }
  ]
}
);
