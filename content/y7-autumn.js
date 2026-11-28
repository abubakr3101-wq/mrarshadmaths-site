// Year 7, Autumn term. Our own explanations and questions, following the Sparx Maths order.
// Formatting: {a/b} becomes a stacked fraction, {{x,y}} becomes a column vector.
window.Y7 = window.Y7 || [];
window.Y7.push(
{
  id: "number-sense", term: "Autumn", unit: "Number sense and calculations", title: "Number sense",
  intro: "Place value, negative numbers and rounding. These ideas come up in almost every maths lesson.",
  topics: [
    { code: "M763", name: "Using number lines", text: "The marks on a number line are equally spaced. To find what each step is worth, divide the gap by the number of spaces.", ex: ["A line goes from 0 to 1 with 5 spaces.", "1 ÷ 5 = 0.2, so each step is 0.2", "The third mark is 0.6"] },
    { code: "M704", name: "Integer place value", text: "The value of a digit depends on its position: ones, tens, hundreds, thousands and so on.", ex: ["In 4 572 309, the 5 is in the hundred thousands column.", "It is worth 500 000"] },
    { code: "M522", name: "Decimal place value", text: "After the decimal point come tenths, hundredths, then thousandths.", ex: ["In 3.472, the 7 is in the hundredths column.", "It is worth 0.07"] },
    { code: "M527", name: "Ordering negative numbers", text: "The further left on the number line, the smaller the number. So −8 is smaller than −3.", ex: ["Order −2, 5, −7, 0 from smallest.", "−7, −2, 0, 5"] },
    { code: "M111", name: "Rounding integers", text: "Look at the digit after the one you're rounding to. If it's 5 or more, round up. If it's 4 or less, round down.", ex: ["Round 3486 to the nearest hundred.", "The tens digit is 8, so round up", "3500"] },
    { code: "M431", name: "Rounding decimals", text: "The same rule works after the decimal point.", ex: ["4.367 to 1 decimal place is 4.4", "4.367 to 2 decimal places is 4.37"] }
  ],
  practice: [
    { code: "M704", q: "What is the 6 worth in 3 641 205?", a: "600 000" },
    { code: "M522", q: "What is the 4 worth in 0.348?", a: "4 hundredths, which is 0.04" },
    { code: "M527", q: "Put in order, smallest first: −4, 3, −9, −1, 0", a: "−9, −4, −1, 0, 3" },
    { code: "M111", q: "Round 7649 to the nearest 100.", a: "7600" },
    { code: "M431", q: "Round 12.857 to 1 decimal place.", a: "12.9" },
    { code: "M763", q: "A number line goes from 0 to 10 with 4 equal spaces. What is the second mark?", a: "Each step is 10 ÷ 4 = 2.5, so the second mark is 5" }
  ]
},
{
  id: "adding-subtracting", term: "Autumn", unit: "Number sense and calculations", title: "Adding and subtracting",
  intro: "Column methods for adding and subtracting whole numbers and decimals.",
  topics: [
    { code: "M928", name: "Adding integers", text: "Line up the ones, tens and hundreds. Add each column from the right, carrying when a column makes 10 or more.", ex: ["2487 + 3856", "Ones: 7 + 6 = 13, write 3 carry 1", "Carry on column by column", "= 6343"] },
    { code: "M429", name: "Adding decimals", text: "Line up the decimal points. Fill any gaps with zeros so every number has the same number of decimal places.", ex: ["4.75 + 12.6", "4.75 + 12.60", "= 17.35"] },
    { code: "M347", name: "Subtracting integers", text: "Put the bigger number on top. If a top digit is too small, exchange 1 from the column to its left.", ex: ["5003 − 1647", "Exchange across the zeros", "= 3356"] },
    { code: "M152", name: "Subtracting decimals", text: "Line up the decimal points and add zeros so both numbers have the same decimal places.", ex: ["8 − 2.46", "8.00 − 2.46", "= 5.54"] }
  ],
  practice: [
    { code: "M928", q: "Work out 6758 + 2965", a: "9723" },
    { code: "M429", q: "Work out 3.8 + 0.47 + 12", a: "3.80 + 0.47 + 12.00 = 16.27" },
    { code: "M347", q: "Work out 7020 − 3486", a: "3534" },
    { code: "M152", q: "Work out 15.3 − 6.75", a: "15.30 − 6.75 = 8.55" }
  ]
},
{
  id: "multiplying", term: "Autumn", unit: "Number sense and calculations", title: "Multiplying",
  intro: "Multiplying by powers of 10, using facts you know, and written methods for bigger numbers.",
  topics: [
    { code: "M113", name: "Multiplying and dividing by 10, 100 and 1000", text: "Multiplying moves the digits to the left, making the number bigger. Dividing moves them to the right.", ex: ["3.7 × 100 = 370", "45 ÷ 1000 = 0.045"] },
    { code: "M911", name: "Multiplying using place value", text: "Use a fact you know, then adjust for the place value.", ex: ["3 × 4 = 12", "So 0.3 × 4 = 1.2", "And 30 × 40 = 1200"] },
    { code: "M187", name: "Written method to multiply integers", text: "Multiply by the ones digit, then by the tens digit (remember the zero), then add.", ex: ["346 × 27", "346 × 7 = 2422", "346 × 20 = 6920", "2422 + 6920 = 9342"] },
    { code: "M803", name: "Written method to multiply decimals", text: "Ignore the decimal points and multiply. Then count the decimal places in the question and put that many in the answer.", ex: ["2.4 × 1.3", "24 × 13 = 312", "2 decimal places in the question", "= 3.12"] }
  ],
  practice: [
    { code: "M113", q: "Work out 0.62 × 1000", a: "620" },
    { code: "M113", q: "Work out 7 ÷ 100", a: "0.07" },
    { code: "M911", q: "Work out 0.6 × 0.3", a: "6 × 3 = 18, and 2 decimal places gives 0.18" },
    { code: "M187", q: "Work out 235 × 46", a: "235 × 6 = 1410, 235 × 40 = 9400, total 10 810" },
    { code: "M803", q: "Work out 3.6 × 2.5", a: "36 × 25 = 900, with 2 decimal places: 9.00 = 9" }
  ]
},
{
  id: "dividing", term: "Autumn", unit: "Number sense and calculations", title: "Dividing",
  intro: "Sharing, short division, remainders, and dividing to get decimal answers.",
  topics: [
    { code: "M462", name: "Dividing into equal groups", text: "Division means sharing equally, or finding how many groups fit.", ex: ["24 sweets shared between 6 people.", "24 ÷ 6 = 4 each"] },
    { code: "M354", name: "Written method to divide integers", text: "Short division (the bus stop method): divide each digit from the left, carrying any remainder to the next digit.", ex: ["852 ÷ 4", "8 ÷ 4 = 2, 5 ÷ 4 = 1 r 1, 12 ÷ 4 = 3", "= 213"] },
    { code: "M873", name: "Dividing with remainders", text: "Sometimes it doesn't go exactly. In a word problem, think about whether to round up or down.", ex: ["59 people travel in cars that seat 7.", "59 ÷ 7 = 8 r 3", "8 cars isn't enough, so you need 9"] },
    { code: "M262", name: "Dividing to get a decimal answer", text: "Instead of a remainder, put a decimal point and zeros after the number and keep dividing.", ex: ["23 ÷ 4", "23.00 ÷ 4", "= 5.75"] },
    { code: "M491", name: "Dividing by decimals", text: "Multiply both numbers by 10 (or 100) until you are dividing by a whole number. The answer stays the same.", ex: ["7.2 ÷ 0.3", "= 72 ÷ 3", "= 24"] }
  ],
  practice: [
    { code: "M354", q: "Work out 936 ÷ 6", a: "156" },
    { code: "M873", q: "100 eggs are packed in boxes of 8. How many full boxes are there?", a: "100 ÷ 8 = 12 r 4, so 12 full boxes with 4 eggs left over" },
    { code: "M262", q: "Work out 47 ÷ 5 as a decimal.", a: "9.4" },
    { code: "M491", q: "Work out 4.8 ÷ 0.4", a: "48 ÷ 4 = 12" },
    { code: "M491", q: "Work out 6.3 ÷ 0.07", a: "630 ÷ 7 = 90" }
  ]
},
{
  id: "negative-numbers", term: "Autumn", unit: "Number sense and calculations", title: "Calculating with negative numbers",
  intro: "Adding, subtracting, multiplying and dividing when negative numbers are involved.",
  topics: [
    { code: "M106", name: "Adding and subtracting with negatives", text: "Adding a negative is the same as subtracting. Subtracting a negative is the same as adding. Use a number line if you're unsure.", ex: ["−3 + 8 = 5", "4 − (−6) = 4 + 6 = 10", "−2 − 5 = −7"] },
    { code: "M288", name: "Multiplying and dividing with negatives", text: "Same signs give a positive answer. Different signs give a negative answer.", ex: ["−4 × 6 = −24", "−20 ÷ −5 = 4"] }
  ],
  practice: [
    { code: "M106", q: "Work out −7 + 3", a: "−4" },
    { code: "M106", q: "Work out 5 − (−2)", a: "7" },
    { code: "M106", q: "Work out −6 − 4", a: "−10" },
    { code: "M288", q: "Work out −3 × −8", a: "24" },
    { code: "M288", q: "Work out 36 ÷ −9", a: "−4" },
    { code: "M106", q: "The temperature is −5°C and rises by 12 degrees. What is it now?", a: "7°C" }
  ]
},
{
  id: "order-of-operations", term: "Autumn", unit: "Number sense and calculations", title: "Order of operations",
  intro: "Powers, roots, and the order you do calculations in, so everyone gets the same answer.",
  topics: [
    { code: "M135", name: "Roots and powers", text: "5² means 5 × 5. 2³ means 2 × 2 × 2. A square root undoes squaring.", ex: ["5² = 25", "2³ = 8", "√49 = 7", "∛27 = 3"] },
    { code: "M521", name: "The correct order of operations", text: "Brackets first, then powers (indices), then divide and multiply, then add and subtract. This is BIDMAS.", ex: ["3 + 4 × 2 = 3 + 8 = 11", "(3 + 4) × 2 = 14", "20 − 3² = 20 − 9 = 11"] },
    { code: "M952", name: "The commutative laws", text: "You can add or multiply in any order: 3 + 5 = 5 + 3. This doesn't work for subtracting or dividing.", ex: ["25 × 7 × 4", "= 25 × 4 × 7", "= 100 × 7 = 700"] },
    { code: "M409", name: "The associative laws", text: "When adding or multiplying, you can group numbers however you like. Pick the grouping that makes it easy.", ex: ["17 + 38 + 62", "= 17 + (38 + 62)", "= 17 + 100 = 117"] }
  ],
  practice: [
    { code: "M135", q: "Work out 4³", a: "4 × 4 × 4 = 64" },
    { code: "M135", q: "Work out √81 + 2²", a: "9 + 4 = 13" },
    { code: "M521", q: "Work out 6 + 12 ÷ 3", a: "6 + 4 = 10" },
    { code: "M521", q: "Work out (8 − 2) × 5 − 4", a: "6 × 5 − 4 = 26" },
    { code: "M952", q: "Is 10 − 4 the same as 4 − 10?", a: "No. 10 − 4 = 6 but 4 − 10 = −6. Subtraction isn't commutative" },
    { code: "M409", q: "Work out 4 × 13 × 25 the easy way.", a: "4 × 25 = 100, then 100 × 13 = 1300" }
  ]
},
{
  id: "expressions", term: "Autumn", unit: "Expressions and equations", title: "Expressions",
  intro: "Using letters to stand for numbers, the words we use in algebra, and simplifying.",
  topics: [
    { code: "M813", name: "Algebraic notation", text: "We leave out the × sign. 3a means 3 × a, ab means a × b, and a² means a × a. Division is written as a fraction.", ex: ["3a = 3 × a", "a² = a × a", "{a/4} = a ÷ 4"] },
    { code: "M830", name: "Algebraic terminology", text: "A term is a single part like 3x. An expression is a group of terms with no equals sign. An equation has an equals sign and can be solved. A formula links different quantities.", ex: ["3x + 2 is an expression", "3x + 2 = 11 is an equation", "A = lw is a formula"] },
    { code: "M795", name: "Simplifying with one letter", text: "Collect like terms by adding and subtracting the numbers in front.", ex: ["4x + 3x − 2x = 5x"] },
    { code: "M531", name: "Simplifying with several letters", text: "Only collect terms with exactly the same letters. Keep the sign in front of each term with it.", ex: ["3a + 2b + 5a − b", "= 8a + b"] },
    { code: "M949", name: "Simplifying with powers", text: "x² and x are different terms, so they can't be combined.", ex: ["3x² + 2x + x² − 5x", "= 4x² − 3x"] }
  ],
  practice: [
    { code: "M813", q: "Write an expression for: n multiplied by 5, then add 3.", a: "5n + 3" },
    { code: "M830", q: "Is 2x + 5 = 11 an expression or an equation?", a: "An equation, because it has an equals sign" },
    { code: "M795", q: "Simplify 7y − 3y + y", a: "5y" },
    { code: "M531", q: "Simplify 5p + 2q − 3p + 4q", a: "2p + 6q" },
    { code: "M949", q: "Simplify 2a² + 3a − a² + 4a", a: "a² + 7a" }
  ]
},
{
  id: "substitution", term: "Autumn", unit: "Expressions and equations", title: "Substitution",
  intro: "Substituting means replacing the letters with numbers and working out the value.",
  topics: [
    { code: "M417", name: "Substituting with one operation", text: "Swap the letter for its value. Remember 4a means 4 × a.", ex: ["a = 6", "a + 9 = 15", "4a = 24"] },
    { code: "M327", name: "Substituting with several operations", text: "Substitute, then follow BIDMAS.", ex: ["a = 3, b = 5", "2a + 3b = 6 + 15 = 21", "a² − b = 9 − 5 = 4"] },
    { code: "M208", name: "Substituting into formulae", text: "A formula works the same way: put each value in and calculate.", ex: ["v = u + at", "u = 4, a = 2, t = 5", "v = 4 + 2 × 5 = 14"] },
    { code: "M979", name: "Substituting into real-life formulae", text: "Real formulae work out things like costs and times. Include units in your answer.", ex: ["A taxi costs C = 3 + 2m pounds for m miles.", "For 8 miles: C = 3 + 16 = £19"] }
  ],
  practice: [
    { code: "M417", q: "Find 3x − 4 when x = 7", a: "21 − 4 = 17" },
    { code: "M327", q: "Find 5p + 12 when p = −2", a: "−10 + 12 = 2" },
    { code: "M327", q: "Find ab + a² when a = 4 and b = −3", a: "−12 + 16 = 4" },
    { code: "M208", q: "P = 2l + 2w. Find P when l = 9 and w = 4.", a: "18 + 8 = 26" },
    { code: "M979", q: "A phone plan costs C = 10 + 0.05m pounds, where m is minutes used. Find the cost for 200 minutes.", a: "10 + 0.05 × 200 = £20" }
  ]
},
{
  id: "solving-equations-y7", term: "Autumn", unit: "Expressions and equations", title: "Solving equations",
  intro: "Solving an equation means finding the value of the letter. Whatever you do to one side, do to the other.",
  topics: [
    { code: "M707", name: "One-step equations", text: "Do the opposite operation to get the letter on its own.", ex: ["x + 7 = 12, so x = 5", "4x = 28, so x = 7", "{x/3} = 6, so x = 18"] },
    { code: "M634", name: "Equations like ax + b = c", text: "Undo the adding or subtracting first, then the multiplying.", ex: ["3x + 5 = 23", "3x = 18", "x = 6"] },
    { code: "M647", name: "Equations like x/a + b = c", text: "Undo the adding first, then multiply to undo the division.", ex: ["{x/4} + 3 = 8", "{x/4} = 5", "x = 20"] }
  ],
  practice: [
    { code: "M707", q: "Solve y − 9 = 14", a: "y = 23" },
    { code: "M707", q: "Solve 6m = 42", a: "m = 7" },
    { code: "M634", q: "Solve 5x − 7 = 18", a: "5x = 25, so x = 5" },
    { code: "M634", q: "Solve 2x + 11 = 3", a: "2x = −8, so x = −4" },
    { code: "M647", q: "Solve {x/5} − 2 = 4", a: "{x/5} = 6, so x = 30" }
  ]
},
{
  id: "time", term: "Autumn", unit: "Measures", title: "Time",
  intro: "Converting units of time, reading clocks, and working with timetables and calendars.",
  topics: [
    { code: "M515", name: "Converting units of time", text: "60 seconds = 1 minute, 60 minutes = 1 hour, 24 hours = 1 day. Time isn't decimal: 2.5 hours is 2 hours 30 minutes.", ex: ["2.5 hours = 2 h 30 min", "= 150 minutes"] },
    { code: "M892", name: "Using clocks", text: "On a 24-hour clock, add 12 to pm hours. Midnight is 00:00.", ex: ["3:45 pm = 15:45", "00:20 = 12:20 am"] },
    { code: "M627", name: "Calculating with time", text: "Count on in steps: to the next hour, then whole hours, then the minutes left.", ex: ["From 09:45 to 13:20", "15 min to 10:00, 3 hours to 13:00, 20 min more", "= 3 hours 35 minutes"] },
    { code: "M963", name: "Using timetables", text: "Each column is one journey. Read down to find when it reaches each stop.", ex: ["A bus leaves at 08:12 and arrives at 08:47.", "The journey takes 35 minutes"] },
    { code: "M747", name: "Using calendars", text: "April, June, September and November have 30 days. February has 28, or 29 in a leap year. The rest have 31.", ex: ["What date is 14 days after 25 March?", "6 days takes you to 31 March", "8 more days: 8 April"] }
  ],
  practice: [
    { code: "M515", q: "How many minutes are in 3 hours 20 minutes?", a: "180 + 20 = 200 minutes" },
    { code: "M892", q: "Write 19:05 as a 12-hour time.", a: "7:05 pm" },
    { code: "M627", q: "A film starts at 18:50 and lasts 2 hours 25 minutes. When does it end?", a: "21:15" },
    { code: "M627", q: "How long is it from 08:35 to 11:10?", a: "2 hours 35 minutes" },
    { code: "M747", q: "What date is 10 days after 26 June?", a: "June has 30 days, so 4 days takes you to 30 June, then 6 more: 6 July" }
  ]
},
{
  id: "measures", term: "Autumn", unit: "Measures", title: "Measures",
  intro: "Estimating and measuring length, mass and capacity, and converting between metric units.",
  topics: [
    { code: "M828", name: "Estimating and measuring", text: "Use things you know: a door is about 2 m tall, a bag of sugar is 1 kg, a can of drink is 330 ml. On a scale, work out what each small mark is worth first.", ex: ["A scale goes from 0 to 100 in 5 spaces.", "Each mark is worth 20"] },
    { code: "M774", name: "Converting metric units", text: "1 cm = 10 mm, 1 m = 100 cm, 1 km = 1000 m, 1 kg = 1000 g, 1 litre = 1000 ml. Going to a smaller unit, multiply. Going to a bigger unit, divide.", ex: ["3.4 km = 3400 m", "750 g = 0.75 kg"] },
    { code: "M487", name: "Using appropriate units", text: "Choose a unit that gives a sensible number.", ex: ["A pencil: cm", "London to Paris: km", "A spoonful of medicine: ml"] }
  ],
  practice: [
    { code: "M774", q: "Convert 2.5 m to centimetres.", a: "250 cm" },
    { code: "M774", q: "Convert 4500 ml to litres.", a: "4.5 litres" },
    { code: "M774", q: "Convert 0.8 kg to grams.", a: "800 g" },
    { code: "M487", q: "What unit would you use for the mass of an apple?", a: "Grams" },
    { code: "M828", q: "A jug's scale goes from 0 to 1 litre with 10 spaces. What is each mark worth?", a: "100 ml" }
  ]
}
);
