// Year 9, Spring term. Our own explanations and questions, following the Sparx Maths order.
window.Y9 = window.Y9 || [];
window.Y9.push(
{
  id: "error-intervals", term: "Spring", unit: "Rounding", strand: "Number",
  title: "Error intervals",
  intro: "When a number has been rounded or truncated, you don't know its exact value. An error interval shows the smallest and largest values it could have been.",
  topics: [
    { code: "U657", name: "Finding error intervals",
      text: "Go half a unit down and half a unit up. The lower bound uses ≤ and the upper bound uses <, because a value exactly on the upper bound would round up.",
      ex: ["A number rounds to 70 to the nearest 10.", "Half of 10 is 5", "65 ≤ x < 75"] },
    { code: "U108", name: "Truncating decimals",
      text: "Truncating means chopping off digits without rounding.",
      ex: ["Truncate 3.7864 to 2 decimal places.", "Keep 3.78 and drop the rest", "3.78"] },
    { code: "U301", name: "Error intervals for truncated numbers",
      text: "A truncated number can only have been bigger, never smaller. So the interval goes from the number up to one whole unit above.",
      ex: ["x truncated to 1 decimal place is 4.2", "4.2 ≤ x < 4.3"] }
  ],
  practice: [
    { code: "U657", q: "A length is 8.6 cm, correct to 1 decimal place. Write its error interval.", a: "8.55 ≤ l < 8.65" },
    { code: "U657", q: "A crowd is 3400 to the nearest 100. Write the error interval.", a: "3350 ≤ n < 3450" },
    { code: "U108", q: "Truncate 12.9876 to 2 decimal places.", a: "12.98" },
    { code: "U301", q: "x truncated to a whole number is 17. Write the error interval.", a: "17 ≤ x < 18" }
  ]
},
{
  id: "plans-elevations", term: "Spring", unit: "3D shapes", strand: "Geometry",
  title: "Representations of 3D shapes",
  intro: "Architects and engineers draw 3D objects as flat views from different directions. Each view shows what you would see looking straight at the shape from that side.",
  topics: [
    { code: "U743", name: "Plans and elevations",
      text: "The plan is the view from directly above. The front elevation is the view from the front. The side elevation is the view from the side. Hidden edges aren't drawn.",
      ex: ["A cylinder standing on its end:", "Plan: a circle", "Front elevation: a rectangle", "Side elevation: a rectangle", "A square-based pyramid:", "Plan: a square with its diagonals drawn", "Front elevation: a triangle"] }
  ],
  practice: [
    { code: "U743", q: "A cone stands on its circular base. Describe its plan and its front elevation.", a: "Plan: a circle with a dot at the centre (the tip). Front elevation: an isosceles triangle" },
    { code: "U743", q: "A cuboid 5 cm long, 3 cm wide and 2 cm high sits on a table. Give the size of its plan and its front elevation.", a: "Plan: a 5 cm by 3 cm rectangle. Front elevation: a 5 cm by 2 cm rectangle" },
    { code: "U743", q: "A solid has a circle for its plan and rectangles for both elevations. What is it?", a: "A cylinder standing on one end" },
    { code: "U743", q: "A triangular prism lies on one of its rectangular faces, with the triangles at each end. What is its side elevation, looking at an end?", a: "A triangle" }
  ]
},
{
  id: "pythagoras", term: "Spring", unit: "Pythagoras' theorem", strand: "Geometry",
  title: "Pythagoras' theorem in 2D",
  intro: "In any right-angled triangle, a² + b² = c², where c is the hypotenuse: the longest side, opposite the right angle.",
  topics: [
    { code: "U385", name: "Using Pythagoras' theorem",
      text: "To find the hypotenuse, square both short sides, add, then square root. To find a shorter side, square both, subtract, then square root.",
      ex: ["Short sides 6 cm and 8 cm.", "6² + 8² = 36 + 64 = 100", "c = √100 = 10 cm", "Hypotenuse 13 cm, one side 5 cm.", "13² − 5² = 169 − 25 = 144", "b = √144 = 12 cm"] },
    { code: "U828", name: "Applying Pythagoras' theorem",
      text: "Look for the hidden right-angled triangle: a ladder against a wall, the diagonal of a rectangle, or the distance between two points on a grid.",
      ex: ["A 5 m ladder leans on a wall with its foot 1.5 m from the wall. How high does it reach?", "5² − 1.5² = 25 − 2.25 = 22.75", "√22.75 ≈ 4.77 m"] }
  ],
  practice: [
    { code: "U385", q: "The short sides of a right-angled triangle are 9 cm and 12 cm. Find the hypotenuse.", a: "81 + 144 = 225, √225 = 15 cm" },
    { code: "U385", q: "The hypotenuse is 17 cm and one side is 8 cm. Find the other side.", a: "289 − 64 = 225, √225 = 15 cm" },
    { code: "U385", q: "The short sides are 4 cm and 7 cm. Find the hypotenuse to 3 significant figures.", a: "16 + 49 = 65, √65 ≈ 8.06 cm" },
    { code: "U828", q: "A rectangle is 10 cm by 24 cm. How long is its diagonal?", a: "100 + 576 = 676, √676 = 26 cm" },
    { code: "U828", q: "Find the distance between (1, 2) and (7, 10).", a: "Across 6, up 8. 36 + 64 = 100, so the distance is 10" }
  ]
},
{
  id: "ratio", term: "Spring", unit: "Ratio and proportion", strand: "Ratio & Proportion",
  title: "Ratio",
  intro: "A ratio compares the sizes of two or more amounts. 2 : 3 means for every 2 of the first, there are 3 of the second.",
  topics: [
    { code: "U687", name: "Writing and simplifying ratios",
      text: "Divide every part by the highest common factor. If there are units, make them the same first.",
      ex: ["Simplify 45 : 60", "Both divide by 15", "3 : 4", "Simplify 40 cm : 2 m", "40 cm : 200 cm", "1 : 5"] },
    { code: "U577", name: "Sharing in a given ratio",
      text: "Add the parts to find the total number of parts. Divide the amount by that to find one part, then multiply.",
      ex: ["Share £150 in the ratio 2 : 3", "2 + 3 = 5 parts", "One part = 150 ÷ 5 = £30", "£60 and £90"] }
  ],
  practice: [
    { code: "U687", q: "Simplify 36 : 84", a: "Divide by 12: 3 : 7" },
    { code: "U687", q: "Simplify 250 g : 1.5 kg", a: "250 : 1500 = 1 : 6" },
    { code: "U577", q: "Share 96 in the ratio 3 : 5", a: "8 parts, one part = 12. Answer: 36 and 60" },
    { code: "U577", q: "Boys to girls in a club is 4 : 5. There are 28 boys. How many girls are there?", a: "4 parts = 28, so 1 part = 7. Girls = 5 × 7 = 35" },
    { code: "U577", q: "Money is shared in the ratio 2 : 7. The larger share is £45 more than the smaller. How much was shared?", a: "The difference is 5 parts = £45, so 1 part = £9. Total = 9 parts = £81" }
  ]
},
{
  id: "proportion", term: "Spring", unit: "Ratio and proportion", strand: "Ratio & Proportion",
  title: "Proportion word problems",
  intro: "Two amounts are in proportion when they change together in a fixed way. The trick is working out whether they go up together or one goes down as the other goes up.",
  topics: [
    { code: "U721", name: "Direct proportion",
      text: "If you double one, the other doubles. Find the value of one, then multiply.",
      ex: ["6 pens cost £4.20. How much do 9 cost?", "1 pen = 4.20 ÷ 6 = £0.70", "9 pens = £6.30"] },
    { code: "U357", name: "Inverse proportion",
      text: "If you double one, the other halves. More workers means less time. Multiply to find the total amount of work, then divide.",
      ex: ["4 painters take 6 days. How long would 3 painters take?", "4 × 6 = 24 painter-days", "24 ÷ 3 = 8 days"] },
    { code: "U610", name: "Currency conversion",
      text: "Multiply by the rate to change pounds into the other currency. Divide to change back.",
      ex: ["£1 = €1.15", "£80 = 80 × 1.15 = €92", "€230 = 230 ÷ 1.15 = £200"] }
  ],
  practice: [
    { code: "U721", q: "5 kg of potatoes cost £3.40. How much do 8 kg cost?", a: "1 kg = £0.68, so 8 kg = £5.44" },
    { code: "U721", q: "A recipe for 4 people uses 300 g of flour. How much is needed for 10 people?", a: "75 g per person, so 750 g" },
    { code: "U357", q: "6 taps fill a tank in 20 minutes. How long would 4 taps take?", a: "6 × 20 = 120 tap-minutes, and 120 ÷ 4 = 30 minutes" },
    { code: "U610", q: "£1 = $1.27. Change £250 into dollars.", a: "250 × 1.27 = $317.50" },
    { code: "U610", q: "£1 = €1.15. Change €69 into pounds.", a: "69 ÷ 1.15 = £60" }
  ]
},
{
  id: "linear-graphs", term: "Spring", unit: "Linear graphs", strand: "Algebra",
  title: "Plotting graphs and finding equations",
  intro: "Every straight line can be written as y = mx + c. The m tells you how steep it is, and the c tells you where it crosses the y-axis.",
  topics: [
    { code: "U741", name: "Plotting straight-line graphs",
      text: "Make a table of values: choose some x values, work out y for each, plot the points and join them with a ruler.",
      ex: ["Plot y = 2x − 1 from x = −1 to 3.", "x: −1, 0, 1, 2, 3", "y: −3, −1, 1, 3, 5", "The points lie in a straight line."] },
    { code: "U315", name: "Finding the equation of a line",
      text: "Gradient m = change in y ÷ change in x. The intercept c is where the line crosses the y-axis.",
      ex: ["A line passes through (0, 3) and (2, 11).", "m = (11 − 3) ÷ (2 − 0) = 4", "It crosses the y-axis at 3", "y = 4x + 3"] },
    { code: "U669", name: "Interpreting equations",
      text: "A positive gradient slopes up from left to right. A negative gradient slopes down. Lines with the same gradient are parallel.",
      ex: ["y = −3x + 5", "Gradient −3: slopes down steeply", "Crosses the y-axis at (0, 5)"] }
  ],
  practice: [
    { code: "U741", q: "Find y when x = −2, 0 and 2 for y = 3x + 2.", a: "−4, 2 and 8" },
    { code: "U669", q: "Give the gradient and y-intercept of y = 5 − 2x.", a: "Gradient −2, y-intercept 5" },
    { code: "U315", q: "Find the equation of the line through (0, −4) and (3, 5).", a: "m = 9 ÷ 3 = 3, so y = 3x − 4" },
    { code: "U315", q: "Find the equation of the line through (1, 7) and (4, 1).", a: "m = −6 ÷ 3 = −2. 7 = −2 + c, so c = 9. y = −2x + 9" },
    { code: "U669", q: "Which line is parallel to y = 4x − 1: y = 4x + 6, y = −4x − 1 or y = x + 4?", a: "y = 4x + 6, because it has the same gradient" }
  ]
},
{
  id: "speed-rates", term: "Spring", unit: "Compound measures", strand: "Ratio & Proportion",
  title: "Speed and rates",
  intro: "A compound measure combines two units, like kilometres per hour or grams per cm³. Each one is a rate: how much of one thing per one of another.",
  topics: [
    { code: "U151", name: "Calculating with speed",
      text: "Speed = distance ÷ time. Rearrange to get distance = speed × time and time = distance ÷ speed. Change minutes to hours by dividing by 60.",
      ex: ["A car travels 150 km in 2.5 hours.", "150 ÷ 2.5 = 60 km/h", "45 minutes = 45 ÷ 60 = 0.75 hours"] },
    { code: "U256", name: "Calculating with rates",
      text: "Any 'per' is a rate: litres per minute, pages per minute, grams per cm³. Density = mass ÷ volume.",
      ex: ["A tap runs at 12 litres per minute. How long to fill 300 litres?", "300 ÷ 12 = 25 minutes", "A metal block has mass 540 g and volume 200 cm³.", "540 ÷ 200 = 2.7 g/cm³"] }
  ],
  practice: [
    { code: "U151", q: "A train travels 84 km in 1.5 hours. Find its average speed.", a: "84 ÷ 1.5 = 56 km/h" },
    { code: "U151", q: "A car drives at 70 km/h for 2 hours 15 minutes. How far does it go?", a: "2 h 15 min = 2.25 h, and 70 × 2.25 = 157.5 km" },
    { code: "U151", q: "How long does it take to cycle 18 km at 12 km/h?", a: "18 ÷ 12 = 1.5 hours = 1 hour 30 minutes" },
    { code: "U256", q: "A printer prints 24 pages per minute. How long does it take to print 360 pages?", a: "360 ÷ 24 = 15 minutes" },
    { code: "U256", q: "A metal has density 8 g/cm³. Find the mass of 35 cm³ of it.", a: "8 × 35 = 280 g" }
  ]
},
{
  id: "distance-time", term: "Spring", unit: "Motion-time graphs", strand: "Algebra",
  title: "Distance-time graphs",
  intro: "A distance-time graph tells the story of a journey. Time goes along the bottom and distance from the start goes up the side.",
  topics: [
    { code: "U403", name: "Plotting distance-time graphs",
      text: "Plot each point of the journey and join them with straight lines. A flat section means the person has stopped.",
      ex: ["Leaves home, walks 2 km in 30 minutes, rests for 15 minutes.", "Plot (0, 0) then (30, 2)", "Rest: plot (45, 2), a flat line"] },
    { code: "U914", name: "Interpreting distance-time graphs",
      text: "Steeper means faster. Flat means stopped. A line going back down means travelling back towards the start.",
      ex: ["A line that drops back to 0 at the end shows the person returning home."] },
    { code: "U462", name: "Speed from a distance-time graph",
      text: "The speed for a section is its gradient: distance travelled ÷ time taken.",
      ex: ["A section goes from 0 km to 12 km in 30 minutes.", "30 minutes = 0.5 hours", "12 ÷ 0.5 = 24 km/h"] },
    { code: "U966", name: "Plotting using speeds",
      text: "Use distance = speed × time to work out where the next point goes.",
      ex: ["Someone walks at 4 km/h for 1.5 hours.", "4 × 1.5 = 6 km", "Plot the point at 1.5 hours, 6 km"] }
  ],
  practice: [
    { code: "U914", q: "What does a horizontal section on a distance-time graph show?", a: "The person is stopped: time passes but distance doesn't change" },
    { code: "U462", q: "A section goes from (0 h, 0 km) to (2 h, 90 km). What is the speed?", a: "90 ÷ 2 = 45 km/h" },
    { code: "U462", q: "Section A covers 10 km in 20 minutes. Section B covers 15 km in 45 minutes. Which is faster?", a: "A is 30 km/h and B is 20 km/h, so A is faster" },
    { code: "U966", q: "A cyclist rides at 18 km/h for 40 minutes. Where should the point be plotted?", a: "40 min = {2/3} hour, so 18 × {2/3} = 12 km. Plot at (40 minutes, 12 km)" },
    { code: "U914", q: "The last section of a graph slopes down to 0 km. What is happening?", a: "The person is travelling back to where they started" }
  ]
}
);
