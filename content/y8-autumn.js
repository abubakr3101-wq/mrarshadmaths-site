// Year 8, Autumn term. Our own explanations and questions, following the Sparx Maths order.
// Notes, worksheets and answers for each subtopic are in content/notes/y8/, keyed by Sparx code.
window.Y8 = window.Y8 || [];
window.Y8.push(
{
  id: "percentages-of-amounts", term: "Autumn", unit: "Percentages", title: "Percentages of amounts",
  intro: "Finding a percentage of an amount, with and without a calculator.",
  topics: [
    { code: "M437", name: "Without a calculator", text: "Find 10% by dividing by 10, then build up. 5% is half of 10%, and 1% is dividing by 100.", ex: ["40% of 70", "10% = 7", "40% = 4 × 7 = 28"] },
    { code: "M905", name: "With a calculator", text: "Change the percentage to a decimal and multiply.", ex: ["12% of 350", "0.12 × 350 = 42"] }
  ],
  practice: [
    { code: "M437", q: "Find 25% of 84", a: "25% is a quarter: 84 ÷ 4 = 21" },
    { code: "M437", q: "Find 15% of 120", a: "10% = 12 and 5% = 6, so 18" },
    { code: "M905", q: "Find 37% of 250", a: "0.37 × 250 = 92.5" },
    { code: "M905", q: "Find 4.5% of 820", a: "0.045 × 820 = 36.9" }
  ]
},
{
  id: "percentage-change-y8", term: "Autumn", unit: "Percentages", title: "Percentage change",
  intro: "Increasing and decreasing amounts by a percentage.",
  topics: [
    { code: "M476", name: "Without a calculator", text: "Find the percentage, then add it on or take it away.", ex: ["Increase 80 by 25%", "25% of 80 = 20", "80 + 20 = 100"] },
    { code: "M533", name: "With a calculator", text: "Use a multiplier. An 18% decrease leaves 82%, so multiply by 0.82.", ex: ["Decrease 450 by 18%", "450 × 0.82 = 369"] }
  ],
  practice: [
    { code: "M476", q: "Decrease 60 by 30%", a: "30% of 60 = 18, so 42" },
    { code: "M476", q: "A £65 game is reduced by 20%. What is the new price?", a: "20% of 65 = 13, so £52" },
    { code: "M533", q: "Increase £240 by 5%", a: "240 × 1.05 = £252" },
    { code: "M533", q: "Increase 380 by 7.5%", a: "380 × 1.075 = 408.5" }
  ]
},
{
  id: "money", term: "Autumn", unit: "Money", title: "Calculating with money",
  intro: "Working with pounds and pence, and finding the best value.",
  topics: [
    { code: "M222", name: "Operations with money", text: "£1 = 100p. Work in one unit, and always write pounds with two decimal places.", ex: ["£3.45 + 85p", "= £3.45 + £0.85", "= £4.30"] },
    { code: "M681", name: "Value for money", text: "Work out the cost of the same amount for each option, like the price per 100 g. The cheaper one is better value.", ex: ["500 g for £1.80 or 750 g for £2.55?", "£1.80 ÷ 5 = 36p per 100 g", "£2.55 ÷ 7.5 = 34p per 100 g", "The 750 g pack is better value"] }
  ],
  practice: [
    { code: "M222", q: "4 drinks cost £1.35 each. How much change from £10?", a: "4 × £1.35 = £5.40, so £4.60 change" },
    { code: "M222", q: "Split £47.25 equally between 3 people.", a: "£15.75 each" },
    { code: "M681", q: "Which is better value: a 6-pack for £3.30 or a 4-pack for £2.36?", a: "6-pack: 55p each. 4-pack: 59p each. The 6-pack is better" },
    { code: "M681", q: "Which is better value: 2 litres for £1.50 or 500 ml for 40p?", a: "2 litres: 75p per litre. 500 ml: 80p per litre. The 2 litre bottle" }
  ]
},
{
  id: "index-laws", term: "Autumn", unit: "Indices", title: "Index laws",
  intro: "Shortcuts for multiplying and dividing powers of the same number.",
  topics: [
    { code: "M608", name: "Index rules with positive indices", text: "When multiplying, add the powers. When dividing, subtract them. For a power of a power, multiply them.", ex: ["3⁴ × 3⁵ = 3⁹", "7⁸ ÷ 7³ = 7⁵", "(2³)⁴ = 2¹²"] },
    { code: "M150", name: "Negative indices", text: "A negative power means one over that power. Anything to the power 0 is 1.", ex: ["5⁻² = {1/25}", "4³ ÷ 4⁵ = 4⁻²", "9⁰ = 1"] },
    { code: "M120", name: "Simplifying expressions with index laws", text: "Deal with the numbers and the letters separately.", ex: ["3x² × 4x⁵ = 12x⁷", "10y⁶ ÷ 2y² = 5y⁴"] },
    { code: "M568", name: "Cancelling algebraic fractions", text: "Cancel numbers and letters that appear on the top and bottom.", ex: ["{6x²/3x} = 2x", "{12ab/4b} = 3a"] }
  ],
  practice: [
    { code: "M608", q: "Simplify 5³ × 5⁶", a: "5⁹" },
    { code: "M608", q: "Simplify (x⁴)³", a: "x¹²" },
    { code: "M150", q: "Simplify 9⁷ ÷ 9⁹", a: "9⁻²" },
    { code: "M150", q: "Work out 2⁻³", a: "{1/8}" },
    { code: "M120", q: "Simplify 20m⁸ ÷ 4m³", a: "5m⁵" },
    { code: "M568", q: "Simplify {15x³/5x}", a: "3x²" }
  ]
},
{
  id: "solving-equations-y8", term: "Autumn", unit: "Equations", title: "Solving equations",
  intro: "Harder equations: brackets, fractions, and letters on both sides.",
  topics: [
    { code: "M401", name: "Equations like (x + a)/b = c", text: "Multiply both sides by the bottom number first, then solve.", ex: ["{x + 4/3} = 5", "x + 4 = 15", "x = 11"] },
    { code: "M902", name: "Equations with brackets", text: "Expand the bracket, or divide both sides by the number outside.", ex: ["3(x − 2) = 21", "x − 2 = 7", "x = 9"] },
    { code: "M554", name: "Unknown on both sides", text: "Move the smaller x term so all the x's are on one side.", ex: ["5x + 3 = 2x + 18", "3x + 3 = 18", "3x = 15, so x = 5"] },
    { code: "M387", name: "Unknown in the denominator", text: "Multiply both sides by x to get it off the bottom.", ex: ["{20/x} + 1 = 6", "{20/x} = 5", "20 = 5x, so x = 4"] },
    { code: "M957", name: "Constructing and solving equations", text: "Write an equation from the information, then solve it.", ex: ["A triangle's angles are x, 2x and 3x.", "6x = 180", "x = 30°"] }
  ],
  practice: [
    { code: "M401", q: "Solve {x − 3/4} = 2", a: "x − 3 = 8, so x = 11" },
    { code: "M902", q: "Solve 4(2x + 1) = 36", a: "2x + 1 = 9, so x = 4" },
    { code: "M554", q: "Solve 7x − 5 = 3x + 11", a: "4x = 16, so x = 4" },
    { code: "M387", q: "Solve {18/x} = 6", a: "18 = 6x, so x = 3" },
    { code: "M957", q: "A rectangle is (x + 5) cm long and x cm wide. Its perimeter is 34 cm. Find x.", a: "4x + 10 = 34, so x = 6" }
  ]
},
{
  id: "term-to-term", term: "Autumn", unit: "Sequences", title: "Term-to-term rules",
  intro: "A term-to-term rule tells you how to get from one term to the next.",
  topics: [
    { code: "M381", name: "Number sequences", text: "Look at how each term changes: adding, subtracting, multiplying or dividing.", ex: ["5, 8, 11, 14: add 3", "3, 6, 12, 24: double"] },
    { code: "M241", name: "Sequences of patterns", text: "Count how many shapes or sticks are added each time.", ex: ["Matchstick squares in a row use 4, 7, 10 sticks.", "Each new square adds 3 sticks"] }
  ],
  practice: [
    { code: "M381", q: "Find the next two terms: 23, 19, 15, …", a: "11, 7 (subtract 4)" },
    { code: "M381", q: "Find the next two terms: 2, 6, 18, …", a: "54, 162 (multiply by 3)" },
    { code: "M381", q: "The first term is 4 and the rule is 'double and add 1'. Write the first four terms.", a: "4, 9, 19, 39" },
    { code: "M241", q: "A pattern has 5, 9, 13 dots. How many dots are in pattern 6?", a: "Add 4 each time: 13, 17, 21, 25. Pattern 6 has 25" }
  ]
},
{
  id: "position-to-term", term: "Autumn", unit: "Sequences", title: "Position-to-term rules",
  intro: "The nth term is a formula that gives any term from its position, so you can jump straight to the 100th.",
  topics: [
    { code: "M166", name: "Using an nth term", text: "Substitute the position number for n.", ex: ["nth term = 3n + 2", "1st term: 3 × 1 + 2 = 5", "10th term: 3 × 10 + 2 = 32"] },
    { code: "M991", name: "Finding the nth term", text: "Find the difference between terms. That's the number in front of n. Then adjust to get the first term right.", ex: ["7, 11, 15, 19", "Difference 4, so start with 4n", "4n gives 4, need 7, so add 3", "nth term = 4n + 3"] },
    { code: "M866", name: "nth term of patterns", text: "Write the pattern as a number sequence, then find its nth term.", ex: ["Sticks: 4, 7, 10", "nth term = 3n + 1", "Pattern 20 uses 61 sticks"] }
  ],
  practice: [
    { code: "M166", q: "Write the first three terms of 5n − 1", a: "4, 9, 14" },
    { code: "M166", q: "Find the 50th term of 2n + 7", a: "107" },
    { code: "M991", q: "Find the nth term of 3, 8, 13, 18, …", a: "5n − 2" },
    { code: "M991", q: "Find the nth term of 20, 17, 14, …", a: "Difference −3: −3n + 23" },
    { code: "M166", q: "Is 100 a term in the sequence 3n + 1?", a: "3n + 1 = 100 gives n = 33, a whole number, so yes" }
  ]
},
{
  id: "ratio-y8", term: "Autumn", unit: "Ratio", title: "Ratio",
  intro: "Simplifying ratios, linking them to fractions, and sharing in a ratio.",
  topics: [
    { code: "M885", name: "Writing and simplifying ratios", text: "Divide all parts by their highest common factor.", ex: ["24 : 36", "Divide by 12", "= 2 : 3"] },
    { code: "M543", name: "Ratios in the form 1 : n", text: "Divide both parts by the first number.", ex: ["4 : 10", "= 1 : 2.5"] },
    { code: "M267", name: "Ratios, fractions and percentages", text: "Add the parts to get the total. Each part over the total is a fraction.", ex: ["Red to blue is 3 : 5.", "Total 8 parts", "Red is {3/8} = 37.5%"] },
    { code: "M801", name: "Using equivalent ratios", text: "Find what one part is worth, then scale.", ex: ["Cats to dogs is 2 : 7. There are 14 cats.", "2 parts = 14, so 1 part = 7", "Dogs = 49"] },
    { code: "M525", name: "Sharing in a ratio", text: "Add the parts, divide the amount by that, then multiply.", ex: ["Share £84 in the ratio 3 : 4", "7 parts, 1 part = £12", "£36 and £48"] }
  ],
  practice: [
    { code: "M885", q: "Simplify 45 : 75", a: "3 : 5" },
    { code: "M543", q: "Write 5 : 12 in the form 1 : n", a: "1 : 2.4" },
    { code: "M267", q: "Boys to girls is 2 : 3. What fraction are girls?", a: "{3/5}" },
    { code: "M801", q: "Juice to water is 1 : 4. How much juice goes with 300 ml of water?", a: "75 ml" },
    { code: "M525", q: "Share 120 in the ratio 1 : 2 : 3", a: "6 parts, 1 part = 20. Answer: 20, 40, 60" }
  ]
},
{
  id: "scale-diagrams", term: "Autumn", unit: "Ratio", title: "Scale diagrams",
  intro: "Maps and plans are drawn to scale, so real distances can be worked out from them.",
  topics: [
    { code: "M112", name: "Drawing and interpreting scale diagrams", text: "The scale tells you what 1 cm stands for. Multiply to get real lengths, divide to get map lengths.", ex: ["Scale 1 : 50 000 means 1 cm = 50 000 cm = 0.5 km", "6 cm on the map = 3 km", "Scale 1 cm : 2 m. A 5 m room is drawn 2.5 cm long"] }
  ],
  practice: [
    { code: "M112", q: "A map scale is 1 cm : 5 km. Two towns are 7.4 cm apart. How far is that really?", a: "37 km" },
    { code: "M112", q: "A map scale is 1 : 25 000. How far is 8 cm on the map in real life?", a: "200 000 cm = 2 km" },
    { code: "M112", q: "A scale is 1 cm : 3 km. How long is a 12 km road on the map?", a: "4 cm" },
    { code: "M112", q: "A model car is built to a scale of 1 : 20. The model is 21 cm long. How long is the real car?", a: "420 cm = 4.2 m" }
  ]
}
);
