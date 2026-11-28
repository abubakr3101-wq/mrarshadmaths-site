// Year 8, Spring term. Our own explanations and questions, following the Sparx Maths order.
window.Y8 = window.Y8 || [];
window.Y8.push(
{
  id: "significant-figures", term: "Spring", unit: "Rounding", title: "Significant figures",
  intro: "Rounding to significant figures, and using it to estimate answers quickly.",
  topics: [
    { code: "M994", name: "Rounding integers to significant figures", text: "The first significant figure is the first digit that isn't zero. Round there, then fill with zeros to keep the size.", ex: ["4862 to 1 s.f. is 5000", "4862 to 2 s.f. is 4900"] },
    { code: "M131", name: "Rounding decimals to significant figures", text: "Zeros at the start of a decimal don't count. Start counting at the first non-zero digit.", ex: ["0.004072 to 2 s.f. is 0.0041", "3.1472 to 3 s.f. is 3.15"] },
    { code: "M878", name: "Estimating calculations", text: "Round every number to 1 significant figure, then work it out.", ex: ["48.7 × 3.1", "≈ 50 × 3", "= 150"] }
  ],
  practice: [
    { code: "M994", q: "Round 76 450 to 2 significant figures.", a: "76 000" },
    { code: "M131", q: "Round 0.05863 to 1 significant figure.", a: "0.06" },
    { code: "M131", q: "Round 12.0483 to 3 significant figures.", a: "12.0" },
    { code: "M878", q: "Estimate 612 ÷ 29.4", a: "600 ÷ 30 = 20" },
    { code: "M878", q: "Estimate (4.1 × 19.7) ÷ 0.52", a: "(4 × 20) ÷ 0.5 = 160" }
  ]
},
{
  id: "midpoints", term: "Spring", unit: "Coordinates", title: "Coordinates and midpoints",
  intro: "The midpoint is exactly halfway between two points.",
  topics: [
    { code: "M622", name: "Calculating midpoints", text: "Add the x-coordinates and halve. Add the y-coordinates and halve.", ex: ["Midpoint of (2, 3) and (8, 11)", "x: (2 + 8) ÷ 2 = 5", "y: (3 + 11) ÷ 2 = 7", "(5, 7)"] },
    { code: "M311", name: "Midpoint problems", text: "If you know one end and the midpoint, the other end is the same step again.", ex: ["Midpoint (4, 1), one end (1, −2).", "Step: +3 across, +3 up", "Other end: (7, 4)"] }
  ],
  practice: [
    { code: "M622", q: "Find the midpoint of (−4, 6) and (2, 0).", a: "(−1, 3)" },
    { code: "M622", q: "Find the midpoint of (3, 5) and (10, 8).", a: "(6.5, 6.5)" },
    { code: "M311", q: "M is the midpoint of AB. A is (2, 9) and M is (5, 6). Find B.", a: "Step +3 across, −3 down, so B is (8, 3)" }
  ]
},
{
  id: "area-units", term: "Spring", unit: "Area", title: "Area and units",
  intro: "Areas of parallelograms and trapeziums, and converting between units of area.",
  topics: [
    { code: "M291", name: "Area of parallelograms", text: "Area = base × perpendicular height. Use the height at right angles to the base, not the slanted side.", ex: ["Base 9 cm, height 4 cm", "9 × 4 = 36 cm²"] },
    { code: "M705", name: "Area of trapeziums", text: "Area = {1/2} × (a + b) × h, where a and b are the parallel sides.", ex: ["a = 5, b = 9, h = 6", "{1/2} × 14 × 6 = 42 cm²"] },
    { code: "M728", name: "Converting units of area", text: "1 m = 100 cm, so 1 m² = 100 × 100 = 10 000 cm². And 1 cm² = 100 mm².", ex: ["3.5 m² = 35 000 cm²"] }
  ],
  practice: [
    { code: "M291", q: "Find the area of a parallelogram with base 12 cm and height 7.5 cm.", a: "90 cm²" },
    { code: "M705", q: "Find the area of a trapezium with parallel sides 4 cm and 10 cm and height 5 cm.", a: "{1/2} × 14 × 5 = 35 cm²" },
    { code: "M728", q: "Convert 6 cm² to mm².", a: "600 mm²" },
    { code: "M728", q: "Convert 45 000 cm² to m².", a: "4.5 m²" },
    { code: "M705", q: "A trapezium has area 60 cm² and parallel sides 7 cm and 13 cm. Find its height.", a: "{1/2} × 20 × h = 60, so 10h = 60 and h = 6 cm" }
  ]
},
{
  id: "circles-y8", term: "Spring", unit: "Circles", title: "Area and circumference",
  intro: "The parts of a circle, and how to find its circumference and area using π.",
  topics: [
    { code: "M595", name: "Parts of a circle", text: "Radius: centre to edge. Diameter: edge to edge through the centre (2 × radius). Circumference: the distance round. Also chord, tangent, arc, sector and segment.", ex: ["A circle with radius 5 cm has diameter 10 cm."] },
    { code: "M169", name: "Circumference", text: "Circumference = π × diameter.", ex: ["Diameter 10 cm", "π × 10 ≈ 31.4 cm"] },
    { code: "M231", name: "Area of a circle", text: "Area = π × radius². Square the radius, not the diameter.", ex: ["Radius 6 cm", "π × 36 ≈ 113.1 cm²"] }
  ],
  practice: [
    { code: "M595", q: "A circle has diameter 14 cm. What is its radius?", a: "7 cm" },
    { code: "M169", q: "Find the circumference of a circle with diameter 8 cm.", a: "π × 8 ≈ 25.1 cm" },
    { code: "M169", q: "Find the circumference of a circle with radius 4.5 cm.", a: "Diameter 9, so π × 9 ≈ 28.3 cm" },
    { code: "M231", q: "Find the area of a circle with radius 10 cm.", a: "π × 100 ≈ 314.2 cm²" },
    { code: "M231", q: "Find the area of a circle with diameter 12 cm.", a: "Radius 6, so π × 36 ≈ 113.1 cm²" }
  ]
},
{
  id: "standard-form-y8", term: "Spring", unit: "Standard form", title: "Standard form and ordinary numbers",
  intro: "Standard form writes very big and very small numbers as A × 10ⁿ, where A is at least 1 and less than 10.",
  topics: [
    { code: "M719", name: "Positive indices", text: "For big numbers, the power is how many places the digits move.", ex: ["340 000 = 3.4 × 10⁵", "7.02 × 10⁴ = 70 200"] },
    { code: "M678", name: "Negative indices", text: "For small numbers, the power is negative.", ex: ["0.00058 = 5.8 × 10⁻⁴", "2.1 × 10⁻³ = 0.0021"] }
  ],
  practice: [
    { code: "M719", q: "Write 6 200 000 in standard form.", a: "6.2 × 10⁶" },
    { code: "M719", q: "Write 4.5 × 10³ as an ordinary number.", a: "4500" },
    { code: "M678", q: "Write 0.0307 in standard form.", a: "3.07 × 10⁻²" },
    { code: "M678", q: "Write 9 × 10⁻⁵ as an ordinary number.", a: "0.00009" },
    { code: "M719", q: "Which is bigger: 3 × 10⁴ or 8 × 10³?", a: "3 × 10⁴ = 30 000 is bigger than 8000" }
  ]
},
{
  id: "venn-diagrams", term: "Spring", unit: "Venn diagrams", title: "Venn diagrams",
  intro: "Venn diagrams sort things into overlapping groups.",
  topics: [
    { code: "M829", name: "Venn diagrams", text: "Fill in the overlap first, then each circle, then the outside.", ex: ["30 students: 18 play football, 12 play tennis, 5 play both.", "Football only: 13. Tennis only: 7", "Neither: 30 − 25 = 5"] },
    { code: "M419", name: "Probabilities from Venn diagrams", text: "Probability = number in that region ÷ total.", ex: ["P(tennis only) = {7/30}"] }
  ],
  practice: [
    { code: "M829", q: "40 people: 22 have a cat, 15 have a dog, 6 have both. How many have neither?", a: "Cat only 16, dog only 9, both 6. 40 − 31 = 9" },
    { code: "M419", q: "Using the same data, find P(a person has both).", a: "{6/40} = {3/20}" },
    { code: "M419", q: "Numbers 1 to 10: A is even numbers, B is multiples of 3. Find P(neither).", a: "1, 5 and 7 are in neither, so {3/10}" }
  ]
},
{
  id: "hcf-lcm-primes", term: "Spring", unit: "Venn diagrams", title: "Factors, multiples and primes",
  intro: "Using prime factors to find the HCF and LCM of bigger numbers.",
  topics: [
    { code: "M365", name: "HCF and LCM using prime factors", text: "Write both numbers as products of primes. HCF: multiply the primes they share. LCM: multiply the HCF by everything left over. A Venn diagram helps.", ex: ["24 = 2 × 2 × 2 × 3", "36 = 2 × 2 × 3 × 3", "Shared: 2 × 2 × 3, so HCF = 12", "LCM = 12 × 2 × 3 = 72"] }
  ],
  practice: [
    { code: "M365", q: "Find the HCF and LCM of 30 and 45.", a: "30 = 2 × 3 × 5, 45 = 3 × 3 × 5. HCF = 15, LCM = 90" },
    { code: "M365", q: "Find the HCF and LCM of 40 and 60.", a: "40 = 2³ × 5, 60 = 2² × 3 × 5. HCF = 20, LCM = 120" },
    { code: "M365", q: "Find the HCF of 84 and 126.", a: "84 = 2² × 3 × 7, 126 = 2 × 3² × 7. HCF = 2 × 3 × 7 = 42" }
  ]
},
{
  id: "nets", term: "Spring", unit: "3D shapes", title: "Nets",
  intro: "Faces, edges and vertices of 3D shapes, and the flat nets that fold up to make them.",
  topics: [
    { code: "M767", name: "Properties of 3D shapes", text: "Faces are the flat surfaces, edges are where faces meet, and vertices are the corners.", ex: ["Cube: 6 faces, 12 edges, 8 vertices", "Triangular prism: 5 faces, 9 edges, 6 vertices"] },
    { code: "M518", name: "Nets of 3D shapes", text: "A net is a flat shape that folds up into the solid. Each face of the solid appears once.", ex: ["A cube's net has 6 squares.", "A cylinder's net is 2 circles and a rectangle."] }
  ],
  practice: [
    { code: "M767", q: "How many faces, edges and vertices does a square-based pyramid have?", a: "5 faces, 8 edges, 5 vertices" },
    { code: "M767", q: "How many faces does a pentagonal prism have?", a: "7: two pentagons and five rectangles" },
    { code: "M518", q: "A net has 4 triangles and a square. What solid does it make?", a: "A square-based pyramid" },
    { code: "M518", q: "A net has 4 identical triangles. What solid does it make?", a: "A tetrahedron (triangular-based pyramid)" }
  ]
},
{
  id: "surface-area-y8", term: "Spring", unit: "Surface area and volume", title: "Surface area",
  intro: "Surface area is the total area of all the faces of a 3D shape.",
  topics: [
    { code: "M884", name: "Surface area from a net", text: "Find the area of each face in the net and add them up.", ex: ["A net has two 3 × 4 rectangles, two 3 × 5 and two 4 × 5.", "24 + 30 + 40 = 94 cm²"] },
    { code: "M534", name: "Cubes and cuboids", text: "A cuboid has three pairs of matching faces.", ex: ["Cuboid 5 × 3 × 2", "2 × (15 + 10 + 6) = 62 cm²"] },
    { code: "M661", name: "Prisms", text: "Two cross-sections plus a rectangle for each side.", ex: ["A triangular prism: right-angled triangle with sides 3, 4, 5 cm, length 10 cm.", "Two triangles: 2 × 6 = 12", "Rectangles: 30 + 40 + 50 = 120", "Total 132 cm²"] }
  ],
  practice: [
    { code: "M534", q: "Find the surface area of a cube with side 4 cm.", a: "6 × 16 = 96 cm²" },
    { code: "M534", q: "Find the surface area of a cuboid 6 cm × 4 cm × 3 cm.", a: "2 × (24 + 18 + 12) = 108 cm²" },
    { code: "M661", q: "A triangular prism has a right-angled triangle with sides 6, 8 and 10 cm, and length 12 cm. Find its surface area.", a: "Triangles 2 × 24 = 48. Rectangles (6 + 8 + 10) × 12 = 288. Total 336 cm²" }
  ]
},
{
  id: "volume-y8", term: "Spring", unit: "Surface area and volume", title: "Volume",
  intro: "Volume is the space inside a 3D shape, measured in cubic units like cm³.",
  topics: [
    { code: "M765", name: "Cubes and cuboids", text: "Volume = length × width × height.", ex: ["5 × 3 × 2 = 30 cm³"] },
    { code: "M722", name: "Prisms", text: "Volume = area of the cross-section × length.", ex: ["Cross-section 6 cm², length 10 cm", "6 × 10 = 60 cm³"] },
    { code: "M465", name: "Converting units of volume", text: "1 cm³ = 1000 mm³. 1 m³ = 1 000 000 cm³. 1 litre = 1000 cm³.", ex: ["2.5 litres = 2500 cm³"] }
  ],
  practice: [
    { code: "M765", q: "Find the volume of a cube with side 5 cm.", a: "125 cm³" },
    { code: "M765", q: "A cuboid has volume 72 cm³. Its base is 4 cm by 6 cm. How tall is it?", a: "72 ÷ 24 = 3 cm" },
    { code: "M722", q: "A prism has cross-section 24 cm² and length 15 cm. Find its volume.", a: "360 cm³" },
    { code: "M465", q: "Convert 3 m³ to cm³.", a: "3 000 000 cm³" }
  ]
}
);
