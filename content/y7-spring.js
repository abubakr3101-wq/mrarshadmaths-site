// Year 7, Spring term. Our own explanations and questions, following the Sparx Maths order.
window.Y7 = window.Y7 || [];
window.Y7.push(
{
  id: "line-shape-properties", term: "Spring", unit: "2D shapes", title: "Line and shape properties",
  intro: "The names and properties of lines, triangles and quadrilaterals, and symmetry.",
  topics: [
    { code: "M814", name: "Line properties", text: "Parallel lines never meet and are marked with arrows. Perpendicular lines meet at a right angle.", ex: ["The opposite sides of a rectangle are parallel.", "Its neighbouring sides are perpendicular."] },
    { code: "M276", name: "Shape properties", text: "Triangles: equilateral (3 equal sides), isosceles (2 equal sides), scalene (none equal). Quadrilaterals include the square, rectangle, rhombus, parallelogram, trapezium and kite.", ex: ["A trapezium has exactly one pair of parallel sides.", "A rhombus has 4 equal sides but its angles needn't be 90°."] },
    { code: "M523", name: "Symmetry", text: "A line of symmetry is where you could fold the shape so the halves match. The order of rotational symmetry is how many times it looks the same in one full turn.", ex: ["A square has 4 lines of symmetry and rotational symmetry of order 4.", "A rectangle has 2 lines and order 2."] }
  ],
  practice: [
    { code: "M814", q: "What does perpendicular mean?", a: "The lines meet at a right angle" },
    { code: "M276", q: "Which quadrilateral has exactly one pair of parallel sides?", a: "A trapezium" },
    { code: "M276", q: "What do you call a triangle with exactly two equal sides?", a: "Isosceles" },
    { code: "M523", q: "How many lines of symmetry does an equilateral triangle have? What is its order of rotational symmetry?", a: "3 lines, order 3" },
    { code: "M523", q: "How many lines of symmetry does a regular hexagon have?", a: "6" }
  ]
},
{
  id: "perimeter", term: "Spring", unit: "Perimeter and area", title: "Perimeter",
  intro: "Perimeter is the total distance around the outside of a shape.",
  topics: [
    { code: "M920", name: "Perimeter on a grid", text: "Count the unit lengths all the way round the outside edge.", ex: ["A 3 by 2 rectangle drawn on a 1 cm grid.", "3 + 2 + 3 + 2 = 10 cm"] },
    { code: "M635", name: "Perimeter of rectangles", text: "Add all four sides, or use 2 × (length + width).", ex: ["A rectangle 8 cm by 5 cm.", "2 × (8 + 5) = 26 cm"] },
    { code: "M690", name: "Perimeter of compound shapes", text: "Work out any missing sides first by adding or subtracting the sides you know. Then add them all.", ex: ["An L-shape has sides 10, 3, 6, 5, 4 and one missing side.", "The missing side = 3 + 5 = 8", "Perimeter = 10 + 3 + 6 + 5 + 4 + 8 = 36"] }
  ],
  practice: [
    { code: "M635", q: "Find the perimeter of a square with side 7 cm.", a: "28 cm" },
    { code: "M635", q: "Find the perimeter of a rectangle 12 cm by 4.5 cm.", a: "2 × 16.5 = 33 cm" },
    { code: "M635", q: "A rectangle has perimeter 30 cm and length 9 cm. Find its width.", a: "Length + width = 15, so width = 6 cm" },
    { code: "M690", q: "An L-shape has sides 12, 4, 7, 6, 5 and one missing side, which runs the full height of the shape. Find the perimeter.", a: "Missing side = 4 + 6 = 10. Perimeter = 12 + 4 + 7 + 6 + 5 + 10 = 44" }
  ]
},
{
  id: "area-y7", term: "Spring", unit: "Perimeter and area", title: "Area",
  intro: "Area is the amount of flat space a shape covers, measured in square units like cm².",
  topics: [
    { code: "M900", name: "Area on a grid", text: "Count the whole squares. Two half squares make one whole.", ex: ["A shape covers 8 whole squares and 2 halves.", "Area = 9 squares"] },
    { code: "M390", name: "Area of rectangles", text: "Area = length × width.", ex: ["A rectangle 9 cm by 4 cm.", "9 × 4 = 36 cm²"] },
    { code: "M269", name: "Area of compound shapes", text: "Split the shape into rectangles, find each area, then add.", ex: ["An L-shape splits into a 10 × 3 rectangle and a 4 × 5 rectangle.", "30 + 20 = 50 cm²"] },
    { code: "M610", name: "Area of triangles", text: "Area = {1/2} × base × perpendicular height. The height must be at right angles to the base.", ex: ["Base 8 cm, height 5 cm.", "{1/2} × 8 × 5 = 20 cm²"] },
    { code: "M996", name: "Compound shapes with triangles", text: "Split into rectangles and triangles, then add the areas.", ex: ["A house shape: a 6 × 4 rectangle with a triangle on top, base 6 and height 3.", "24 + 9 = 33 cm²"] }
  ],
  practice: [
    { code: "M390", q: "Find the area of a rectangle 7.5 cm by 4 cm.", a: "30 cm²" },
    { code: "M390", q: "A square has area 49 cm². How long is each side?", a: "7 cm" },
    { code: "M610", q: "Find the area of a triangle with base 12 cm and height 7 cm.", a: "{1/2} × 12 × 7 = 42 cm²" },
    { code: "M269", q: "An L-shape splits into a 12 × 4 rectangle and a 5 × 6 rectangle. Find its area.", a: "48 + 30 = 78 cm²" },
    { code: "M996", q: "A 10 × 6 rectangle has a triangle on top with base 10 and height 4. Find the total area.", a: "60 + 20 = 80 cm²" }
  ]
},
{
  id: "coordinates-y7", term: "Spring", unit: "Coordinates", title: "Coordinates and shapes",
  intro: "Coordinates give the exact position of a point on a grid.",
  topics: [
    { code: "M618", name: "Reading and plotting coordinates", text: "Write (x, y): go across first, then up or down. Negative x is left, negative y is down.", ex: ["(3, −2) is 3 right and 2 down from the origin."] },
    { code: "M230", name: "Shape problems with coordinates", text: "Use the properties of the shape to find a missing corner.", ex: ["A rectangle has corners A(1, 1), B(5, 1) and C(5, 4).", "D is level with C and above A: D(1, 4)"] }
  ],
  practice: [
    { code: "M618", q: "Write the coordinates of the point 4 left and 3 up from the origin.", a: "(−4, 3)" },
    { code: "M618", q: "Which axis is the point (0, 5) on?", a: "The y-axis" },
    { code: "M230", q: "A square has corners (2, 2), (6, 2) and (6, 6). Find the fourth corner.", a: "(2, 6)" },
    { code: "M230", q: "A rectangle has corners A(−1, 0), B(3, 0) and C(3, 2). Find D and the rectangle's area.", a: "D(−1, 2). Area = 4 × 2 = 8 square units" }
  ]
},
{
  id: "factors-multiples", term: "Spring", unit: "Factors, multiples and primes", title: "Factors and multiples",
  intro: "Multiples are in a number's times table. Factors divide into it exactly.",
  topics: [
    { code: "M752", name: "Multiples", text: "The multiples of a number are its times table.", ex: ["Multiples of 7: 7, 14, 21, 28, 35, …"] },
    { code: "M227", name: "Lowest common multiple", text: "List the multiples of both numbers. The LCM is the smallest number in both lists.", ex: ["6: 6, 12, 18, 24", "8: 8, 16, 24", "LCM = 24"] },
    { code: "M823", name: "Factors and divisibility tests", text: "Find factors in pairs. Quick tests: divisible by 2 if even, by 3 if the digits add to a multiple of 3, by 5 if it ends in 0 or 5.", ex: ["Factor pairs of 36:", "1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6"] },
    { code: "M698", name: "Highest common factor", text: "List the factors of both numbers. The HCF is the biggest number in both lists.", ex: ["18: 1, 2, 3, 6, 9, 18", "24: 1, 2, 3, 4, 6, 8, 12, 24", "HCF = 6"] }
  ],
  practice: [
    { code: "M752", q: "Write the first five multiples of 9.", a: "9, 18, 27, 36, 45" },
    { code: "M227", q: "Find the LCM of 4 and 10.", a: "20" },
    { code: "M823", q: "List all the factors of 30.", a: "1, 2, 3, 5, 6, 10, 15, 30" },
    { code: "M823", q: "Is 471 divisible by 3?", a: "4 + 7 + 1 = 12, which is a multiple of 3, so yes" },
    { code: "M698", q: "Find the HCF of 28 and 42.", a: "14" },
    { code: "M227", q: "One bus leaves every 12 minutes, another every 15. They both leave at 9:00. When do they next leave together?", a: "LCM of 12 and 15 is 60, so at 10:00" }
  ]
},
{
  id: "primes", term: "Spring", unit: "Factors, multiples and primes", title: "Primes",
  intro: "Prime numbers are the building blocks of every whole number.",
  topics: [
    { code: "M322", name: "Finding prime numbers", text: "A prime number has exactly two factors: 1 and itself. 1 is not prime. 2 is the only even prime.", ex: ["Primes under 20:", "2, 3, 5, 7, 11, 13, 17, 19"] },
    { code: "M108", name: "Prime factor decomposition", text: "Use a factor tree to break a number into primes. Write the answer as a product, using powers for repeats.", ex: ["60 = 6 × 10", "= 2 × 3 × 2 × 5", "= 2² × 3 × 5"] }
  ],
  practice: [
    { code: "M322", q: "Is 51 prime?", a: "No. 51 = 3 × 17" },
    { code: "M322", q: "Which numbers between 20 and 30 are prime?", a: "23 and 29" },
    { code: "M108", q: "Write 72 as a product of prime factors.", a: "2³ × 3²" },
    { code: "M108", q: "Write 90 as a product of prime factors.", a: "2 × 3² × 5" }
  ]
},
{
  id: "writing-fractions", term: "Spring", unit: "Fractions", title: "Writing and comparing fractions",
  intro: "What fractions mean, equivalent fractions, and putting fractions in order.",
  topics: [
    { code: "M158", name: "Fractions of shapes", text: "The bottom number is how many equal parts. The top number is how many are shaded.", ex: ["3 of 8 equal parts are shaded.", "{3/8} is shaded"] },
    { code: "M939", name: "Writing fractions", text: "The part goes on top and the whole goes on the bottom.", ex: ["12 out of 30 students wear glasses.", "{12/30} = {2/5}"] },
    { code: "M410", name: "Equivalent fractions", text: "Multiply or divide the top and bottom by the same number.", ex: ["{2/3} = {8/12}", "(both multiplied by 4)"] },
    { code: "M671", name: "Simplifying fractions", text: "Divide the top and bottom by their highest common factor.", ex: ["{18/24}", "Divide both by 6", "= {3/4}"] },
    { code: "M335", name: "Ordering fractions", text: "Change them all to the same denominator, then compare the tops.", ex: ["Order {2/3}, {3/4}, {5/8}", "{16/24}, {18/24}, {15/24}", "{5/8}, {2/3}, {3/4}"] },
    { code: "M601", name: "Mixed numbers and improper fractions", text: "To make an improper fraction: whole × bottom + top. To go back, divide.", ex: ["2{3/4} = {11/4}", "{17/5} = 3{2/5}"] }
  ],
  practice: [
    { code: "M158", q: "4 of 10 equal parts are shaded. Write this as a fraction in its simplest form.", a: "{4/10} = {2/5}" },
    { code: "M410", q: "Fill in the gap: {3/5} = {?/20}", a: "12" },
    { code: "M671", q: "Simplify {35/42}", a: "{5/6}" },
    { code: "M335", q: "Order {1/2}, {3/8}, {2/5} from smallest.", a: "{3/8} = 0.375, {2/5} = 0.4, {1/2} = 0.5. Order: {3/8}, {2/5}, {1/2}" },
    { code: "M601", q: "Write 3{2/7} as an improper fraction.", a: "3 × 7 + 2 = 23, so {23/7}" },
    { code: "M601", q: "Write {29/6} as a mixed number.", a: "29 ÷ 6 = 4 r 5, so 4{5/6}" }
  ]
},
{
  id: "adding-fractions", term: "Spring", unit: "Fractions", title: "Adding and subtracting fractions",
  intro: "You can only add or subtract fractions when the bottom numbers are the same.",
  topics: [
    { code: "M835", name: "Adding and subtracting fractions", text: "Find a common denominator, change both fractions, then add or subtract the tops.", ex: ["{2/3} + {1/4}", "= {8/12} + {3/12}", "= {11/12}"] },
    { code: "M931", name: "Adding and subtracting mixed numbers", text: "Change to improper fractions first, then use the same method. Change back at the end.", ex: ["3{1/4} − 1{2/3}", "= {13/4} − {5/3}", "= {39/12} − {20/12}", "= {19/12} = 1{7/12}"] }
  ],
  practice: [
    { code: "M835", q: "Work out {3/5} + {1/10}", a: "{6/10} + {1/10} = {7/10}" },
    { code: "M835", q: "Work out {7/8} − {1/3}", a: "{21/24} − {8/24} = {13/24}" },
    { code: "M835", q: "Work out {1/2} + {2/3}", a: "{3/6} + {4/6} = {7/6} = 1{1/6}" },
    { code: "M931", q: "Work out 1{2/5} + 2{1/2}", a: "{14/10} + {25/10} = {39/10} = 3{9/10}" },
    { code: "M931", q: "Work out 4{1/6} − 2{3/4}", a: "{50/12} − {33/12} = {17/12} = 1{5/12}" }
  ]
},
{
  id: "single-brackets", term: "Spring", unit: "Brackets", title: "Single brackets",
  intro: "Expanding means multiplying out a bracket. Factorising puts the bracket back in.",
  topics: [
    { code: "M637", name: "The distributive law", text: "Multiplying a sum is the same as multiplying each part and adding. This makes mental maths easier.", ex: ["6 × 23", "= 6 × 20 + 6 × 3", "= 120 + 18 = 138"] },
    { code: "M237", name: "Expanding single brackets", text: "Multiply everything inside the bracket by the term outside.", ex: ["3(x + 4) = 3x + 12", "5(2a − 3) = 10a − 15"] },
    { code: "M792", name: "Expanding and simplifying", text: "Expand each bracket, then collect like terms.", ex: ["2(x + 5) + 3(x − 1)", "= 2x + 10 + 3x − 3", "= 5x + 7"] },
    { code: "M100", name: "Factorising into one bracket", text: "Find the highest common factor of the terms. Put it outside the bracket and work out what goes inside.", ex: ["6x + 9", "HCF is 3", "= 3(2x + 3)"] }
  ],
  practice: [
    { code: "M637", q: "Work out 7 × 18 using the distributive law.", a: "7 × 10 + 7 × 8 = 70 + 56 = 126" },
    { code: "M237", q: "Expand 4(y − 6)", a: "4y − 24" },
    { code: "M237", q: "Expand x(x + 3)", a: "x² + 3x" },
    { code: "M792", q: "Expand and simplify 3(2m + 1) + 2(m − 4)", a: "6m + 3 + 2m − 8 = 8m − 5" },
    { code: "M100", q: "Factorise 10a − 15", a: "5(2a − 3)" },
    { code: "M100", q: "Factorise x² + 7x", a: "x(x + 7)" }
  ]
}
);
