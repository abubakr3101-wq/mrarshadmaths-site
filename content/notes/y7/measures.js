// Year 7 Autumn: Measures. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { jug, dial, ruler, side } = window.Y7D;
const J = (max, level, minor = 50) => jug({ max, label: 100, minor, level }, `Measuring jug up to ${max} ml, labelled every 100 ml with divisions of ${minor} ml.`);
const S = (max, reading, label = 100, minor = 10) => dial({ max, label, minor, reading }, `Weighing scale from 0 to ${max} g, labelled every ${label} g with divisions of ${minor} g.`);

// ---------- M828 Estimating and measuring length, mass and capacity ----------
NOTES.M828 = {
  notes: [
    { h: "Reading a scale" },
    { p: "First work out what each **small division** is worth: the gap between two labels ÷ the number of spaces." },
    { ex: { q: "How many millilitres of orange juice are in the jug?", svg: J(1000, 650), w: ["The labels go up in 100 ml, with 2 spaces between them", "Each space is 100 ÷ 2 = 50 ml", "The level is one space above 600: **650 ml**"] } },
    { ex: { q: "What is the mass of the apples?", svg: S(1000, 340), w: ["The labels go up in 100 g, with 10 spaces between them", "Each space is 100 ÷ 10 = 10 g", "The pointer is 4 spaces past 300: **340 g**"] } },
    { ex: { q: "The tape measure shows the end of a desk. How long is the desk?", svg: ruler({ min: 141, max: 145, to: 143.2 }, "Tape measure from 141 to 145 cm. The desk ends at 143.2 cm."), w: ["Each cm has 10 small divisions, so each is 0.1 cm", "The desk ends 2 divisions past 143: **143.2 cm**"] } },
    { h: "Totals and differences" },
    { ex: { q: "How many millilitres of water are there altogether?", svg: side([J(600, 450), J(600, 350)], ["A", "B"], "Jug A shows 450 ml. Jug B shows 350 ml."), w: ["A: 450 ml      B: 350 ml", "450 + 350 = **800 ml**"] } },
    { ex: { q: "The first scale shows an empty bowl. The second shows the bowl with some rice in it. What is the mass of the rice?", svg: side([S(1000, 180), S(1000, 510)], ["Empty bowl", "Bowl and rice"], "First scale reads 180 g. Second scale reads 510 g."), w: ["Bowl: 180 g      Bowl and rice: 510 g", "510 − 180 = **330 g**"] } },
    { h: "Estimating" },
    { table: { head: ["Measure", "Useful facts"], rows: [["Mass", "A bag of sugar is about 1 kg. An apple is about 100 g."], ["Length", "A door is about 2 m tall. A pencil is about 15 cm long."], ["Capacity", "A teaspoon holds 5 ml. A can of drink holds 330 ml."]] } },
    { ex: { q: "Choose from 1 g, 1 kg, 4 kg and 300 kg. Estimate the mass of a pineapple, a cat, a paperclip and a piano.", w: ["Pineapple: **1 kg**      Cat: **4 kg**", "Paperclip: **1 g**      Piano: **300 kg**"] } },
    { tip: "Do not assume each small mark is worth 1. Always count the spaces between two labels." }
  ],
  sheet: {
    title: "Estimating and Measuring",
    intro: "Work out what each small division is worth before you read a scale.",
    toolkit: ["Each small division = gap between labels ÷ number of spaces", "1 kg = 1000 g      1 litre = 1000 ml      1 cm = 10 mm"],
    sections: [
      { name: "Section A – Fluency", note: "Read each scale.", cols: 2, qs: [
        { q: "How much water is in the jug?", svg: J(800, 550), a: "550 ml" },
        { q: "How much milk is in the jug?", svg: J(1000, 750), a: "750 ml" },
        { q: "What is the mass of the flour?", svg: S(500, 270), a: "270 g" },
        { q: "What is the mass of the pears?", svg: S(1000, 630), a: "630 g" },
        { q: "The tape measure shows the end of a ribbon. How long is the ribbon?", svg: ruler({ min: 4, max: 8, to: 6.4 }, "Tape measure from 4 to 8 cm. The ribbon ends at 6.4 cm."), a: "6.4 cm" },
        { q: "The tape measure shows the end of a shelf. How long is the shelf?", svg: ruler({ min: 85, max: 89, to: 87.5 }, "Tape measure from 85 to 89 cm. The shelf ends at 87.5 cm."), a: "87.5 cm" }
      ] },
      { name: "Section B – Complete the table", note: "Choose from: 2 m, 15 cm, 330 ml, 10 litres, 1 kg, 20 g", table: { head: ["Object", "Best estimate"], rows: [
        { cells: ["The height of a door", null], ans: [null, "2 m"] },
        { cells: ["The length of a pencil", null], ans: [null, "15 cm"] },
        { cells: ["The capacity of a can of drink", null], ans: [null, "330 ml"] },
        { cells: ["The capacity of a bucket", null], ans: [null, "10 litres"] },
        { cells: ["The mass of a bag of sugar", null], ans: [null, "1 kg"] },
        { cells: ["The mass of a letter", null], ans: [null, "20 g"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "How many millilitres of water are there altogether?", svg: side([J(600, 350), J(600, 450)], ["A", "B"], "Jug A shows 350 ml. Jug B shows 450 ml."), a: "800 ml", w: ["350 + 450"] },
        { q: "The first scale shows an empty bowl. The second shows the bowl with some flour. What is the mass of the flour?", svg: side([S(1000, 240), S(1000, 610)], ["Empty bowl", "Bowl and flour"], "First scale reads 240 g. Second scale reads 610 g."), a: "370 g", w: ["610 − 240"] },
        { q: "A pencil is 14.6 cm long. A pen is 13.8 cm long. What is the difference in their lengths?", a: "0.8 cm", w: ["14.6 − 13.8"] },
        { q: "Two shelves are 87.5 cm and 64.8 cm long. What is their total length?", a: "152.3 cm", w: ["87.5 + 64.8"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "This scale is labelled every 200 g. What is each small division worth? What is the mass shown, in kilograms?", svg: S(2000, 1340, 200, 20), a: "20 g; 1.34 kg", w: ["200 ÷ 10 = 20 g", "3 divisions past 1200: 1340 g", "1340 ÷ 1000"] },
        { q: "What is each small division on this jug worth? How much water is in the jug?", svg: J(500, 325, 25), a: "25 ml; 325 ml", w: ["4 spaces between labels: 100 ÷ 4 = 25 ml", "1 space past 300"] },
        { q: "A jug holds 750 ml of water. 280 ml is poured out, then 165 ml is added. How much water is in the jug now?", a: "635 ml", w: ["750 − 280 = 470", "470 + 165"] },
        { q: "How long is the nail?", svg: ruler({ max: 10, from: 2.3, to: 9.1 }, "Ruler from 0 to 10 cm. The nail goes from 2.3 cm to 9.1 cm."), a: "6.8 cm", w: ["9.1 − 2.3"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "How much water is in the jug?", svg: J(600, 450), lines: ["There are 405 ml in the jug"], a: "450 ml", w: ["There are 2 spaces between the 100 ml labels, so each space is 50 ml, not 5 ml"] },
        { q: "How long is the key?", svg: ruler({ max: 9, from: 3, to: 7.6 }, "Ruler from 0 to 9 cm. The key goes from 3 cm to 7.6 cm."), lines: ["The key is 7.6 cm long"], a: "4.6 cm", w: ["The key starts at 3 cm, not 0 cm", "7.6 − 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "The scale shows the mass of a bag holding 6 apples. The empty bag has a mass of 30 g. Each apple has the same mass. Find the mass of one apple.", svg: S(1000, 840), a: "135 g", w: ["Scale: 840 g", "840 − 30 = 810", "810 ÷ 6"] },
      { q: "A jug holds 700 ml of juice. It is poured into cups that hold 150 ml each. How many cups can be filled? How much juice is left?", a: "4 cups, 100 ml left", w: ["4 × 150 = 600", "700 − 600"] },
      { q: "Put these in order of mass, lightest first: a car, a cat, an apple, an elephant, a paperclip.", a: "paperclip, apple, cat, car, elephant" },
      { q: "A table is 143.2 cm long. A desk is 0.9 m long. What is the difference in their lengths, in cm?", a: "53.2 cm", w: ["0.9 m = 90 cm", "143.2 − 90"] }
    ] }
  }
};

// ---------- M774 Converting units of length, mass and capacity ----------
NOTES.M774 = {
  notes: [
    { h: "Metric units" },
    { key: ["1 cm = 10 mm      1 m = 100 cm      1 km = 1000 m", "1 kg = 1000 g      1 litre = 1000 ml"] },
    { p: "Changing to a **smaller** unit: multiply. Changing to a **bigger** unit: divide." },
    { h: "mm and cm" },
    { ex: { q: "How many mm are there in 7 cm? Convert 480 mm into cm.", w: ["7 × 10 = **70 mm**", "480 ÷ 10 = **48 cm**"] } },
    { ex: { q: "Convert 8.3 cm into mm, 47 mm into cm and 3.6 mm into cm.", w: ["8.3 × 10 = **83 mm**", "47 ÷ 10 = **4.7 cm**", "3.6 ÷ 10 = **0.36 cm**"] } },
    { h: "cm and m" },
    { ex: { q: "Convert 6 m into cm, 3900 cm into m, 4.7 m into cm and 80 cm into m.", w: ["6 × 100 = **600 cm**", "3900 ÷ 100 = **39 m**", "4.7 × 100 = **470 cm**", "80 ÷ 100 = **0.8 m**"] } },
    { h: "m and km" },
    { ex: { q: "Convert 14 km into m, 38.2 km into m and 65 m into km.", w: ["14 × 1000 = **14 000 m**", "38.2 × 1000 = **38 200 m**", "65 ÷ 1000 = **0.065 km**"] } },
    { ex: { q: "Convert 1574 mm into cm and 15.03 m into cm.", w: ["1574 ÷ 10 = **157.4 cm**", "15.03 × 100 = **1503 cm**"] } },
    { h: "Mass and capacity" },
    { ex: { q: "A sofa has a mass of 42 kg. What is this in grams? A bag weighs 12 600 g. What is this in kilograms?", w: ["42 × 1000 = **42 000 g**", "12 600 ÷ 1000 = **12.6 kg**"] } },
    { ex: { q: "Convert 8 litres into ml and 1500 ml into litres.", w: ["8 × 1000 = **8000 ml**", "1500 ÷ 1000 = **1.5 litres**"] } },
    { tip: "Multiplying a decimal by 100 moves the digits two places: 4.7 × 100 = 470, not 4.700." }
  ],
  sheet: {
    title: "Converting Metric Units",
    intro: "Multiply to change to a smaller unit. Divide to change to a bigger unit.",
    toolkit: ["1 cm = 10 mm      1 m = 100 cm      1 km = 1000 m", "1 kg = 1000 g      1 litre = 1000 ml"],
    sections: [
      { name: "Section A – Fluency", note: "Fill in the box.", cols: true, qs: [
        { q: "~6 cm = □ mm~", a: "60" },
        { q: "~250 mm = □ cm~", a: "25" },
        { q: "~9 m = □ cm~", a: "900" },
        { q: "~7300 cm = □ m~", a: "73" },
        { q: "~5 km = □ m~", a: "5000" },
        { q: "~12 000 m = □ km~", a: "12" },
        { q: "~3 kg = □ g~", a: "3000" },
        { q: "~4000 ml = □ litres~", a: "4" }
      ] },
      { name: "Section B – Complete the table", note: "Each row shows the same length.", table: { head: ["mm", "cm", "m"], rows: [
        { cells: [null, "45", null], ans: ["450", null, "0.45"] },
        { cells: ["3200", null, null], ans: [null, "320", "3.2"] },
        { cells: [null, null, "1.6"], ans: ["1600", "160", null] },
        { cells: [null, "8.5", null], ans: ["85", null, "0.085"] },
        { cells: ["70", null, null], ans: [null, "7", "0.07"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A garden bench has a mass of 27 kg. What is this in grams?", a: "27 000 g" },
        { q: "A suitcase weighs 18 400 g. What is this in kilograms?", a: "18.4 kg" },
        { q: "A café uses 12 litres of milk a day. How many millilitres is this?", a: "12 000 ml" },
        { q: "A bottle holds 750 ml. How many litres is this?", a: "0.75 litres" },
        { q: "A race is 5.6 km long. How many metres is this?", a: "5600 m" }
      ] },
      { name: "Section D – Harder", cols: 2, qs: [
        { q: "~2.35 m = □ cm~", a: "235" },
        { q: "~48 m = □ km~", a: "0.048" },
        { q: "~4.2 mm = □ cm~", a: "0.42" },
        { q: "~19.06 m = □ cm~", a: "1906" },
        { q: "~6083 m = □ km~", a: "6.083" },
        { q: "Put in order, smallest first: 0.4 m, 35 cm, 420 mm, 0.0005 km", a: "35 cm, 0.4 m, 420 mm, 0.0005 km", w: ["In mm: 400, 350, 420, 500"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Convert 3.5 kg into grams.", lines: ["3.5 kg = 3.5000 g"], a: "3500 g", w: ["Adding zeros after a decimal does not change it", "Multiply by 1000: 3.5 × 1000 = 3500"] },
        { q: "Convert 250 cm into metres.", lines: ["250 × 100 = 25 000 m"], a: "2.5 m", w: ["Metres are bigger than centimetres, so divide by 100"] }
      ] }
    ],
    ext: { qs: [
      { q: "A recipe needs 1.2 kg of flour. Sam has three bags of 450 g. Does Sam have enough? How much is spare?", a: "Yes, with 150 g spare", w: ["3 × 450 = 1350 g", "1.2 kg = 1200 g", "1350 − 1200"] },
      { q: "A 2 litre bottle of juice is shared equally into 8 glasses. How many millilitres go in each glass?", a: "250 ml", w: ["2 litres = 2000 ml", "2000 ÷ 8"] },
      { q: "A ribbon 3 m long is cut into pieces 14 cm long. How many pieces can be cut? How much ribbon is left?", a: "21 pieces, 6 cm left", w: ["3 m = 300 cm", "300 ÷ 14 = 21 remainder 6"] },
      { q: "Ali walks 850 m to the bus stop, rides 3.4 km on the bus, then walks 600 m. How far does he travel altogether, in km?", a: "4.85 km", w: ["0.85 + 3.4 + 0.6"] }
    ] }
  }
};

// ---------- M487 Using appropriate units ----------
NOTES.M487 = {
  notes: [
    { h: "Choosing a unit" },
    { p: "Choose the unit that gives a sensible number, not a huge one or a tiny one." },
    { table: { head: ["Measure", "Units, smallest to largest"], rows: [["Mass", "milligrams (mg), grams (g), kilograms (kg)"], ["Length", "millimetres (mm), centimetres (cm), metres (m), kilometres (km)"], ["Capacity", "millilitres (ml), litres"], ["Area", "square centimetres (cm²), square metres (m²), square kilometres (km²)"]] } },
    { ex: { q: "Which of mg, g or kg is the best unit for the mass of a cat, a grain of salt and a pencil?", w: ["Cat: **kg**", "Grain of salt: **mg**", "Pencil: **g**"] } },
    { ex: { q: "Which of mm, cm, m or km is best for a fingernail, a book, a house and the distance between two cities?", w: ["Width of a fingernail: **mm**      Length of a book: **cm**", "Height of a house: **m**      Distance between cities: **km**"] } },
    { ex: { q: "Which of ml or litres is best for a teaspoon and a bath?", w: ["Teaspoon: **ml**      Bath: **litres**"] } },
    { h: "Mixed units" },
    { ex: { q: "Write the most sensible unit for the capacity of a wheelbarrow, the mass of an eraser and the distance of a plane journey.", w: ["Capacity of a wheelbarrow: **litres**", "Mass of an eraser: **grams**", "Distance of a plane journey: **kilometres**"] } },
    { h: "Length and area" },
    { p: "Area is measured in **square** units." },
    { ex: { q: "Write the most sensible unit for the height of a bucket, the area of a football pitch and the area of a phone screen.", w: ["Height of a bucket: **cm**", "Area of a football pitch: **m²**", "Area of a phone screen: **cm²**"] } },
    { tip: "Do not mix up the measures: kg is mass, litres is capacity, m is length and m² is area." }
  ],
  sheet: {
    title: "Using Appropriate Units",
    intro: "Choose the unit that gives a sensible number.",
    toolkit: ["Length: mm  cm  m  km      Mass: mg  g  kg", "Capacity: ml  litres      Area: cm²  m²  km²"],
    sections: [
      { name: "Section A – Fluency", note: "Write the best unit for:", cols: 2, qs: [
        { q: "the mass of a dog", a: "kg" },
        { q: "the mass of an orange", a: "g" },
        { q: "the mass of a grain of sand", a: "mg" },
        { q: "the length of a bee", a: "mm" },
        { q: "the height of a tree", a: "m" },
        { q: "the distance from London to Leeds", a: "km" },
        { q: "the capacity of a mug", a: "ml" },
        { q: "the capacity of a paddling pool", a: "litres" }
      ] },
      { name: "Section B – Complete the table", note: "Write the best unit for each measurement.", table: { head: ["Object", "Length", "Mass"], rows: [
        { cells: ["A pencil", null, null], ans: [null, "cm", "g"] },
        { cells: ["A lorry", null, null], ans: [null, "m", "kg"] },
        { cells: ["A ladybird", null, null], ans: [null, "mm", "mg"] },
        { cells: ["A sofa", null, null], ans: [null, "m or cm", "kg"] },
        { cells: ["A mobile phone", null, null], ans: [null, "cm", "g"] }
      ] } },
      { name: "Section C – Applied", note: "Choose from: millilitres, litres, grams, kilograms, centimetres, metres, kilometres", cols: 2, qs: [
        { q: "the capacity of a wheelbarrow", a: "litres" },
        { q: "the mass of an eraser", a: "grams" },
        { q: "the distance of a plane journey", a: "kilometres" },
        { q: "the mass of a bath", a: "kilograms" },
        { q: "the length of a person's foot", a: "centimetres" },
        { q: "the capacity of a swimming pool", a: "litres" }
      ] },
      { name: "Section D – Length and area", note: "Choose from: cm, m, km, cm², m², km²", cols: 2, qs: [
        { q: "the height of a bucket", a: "cm" },
        { q: "the area of a classroom floor", a: "m²" },
        { q: "the width of a warehouse", a: "m" },
        { q: "the area of a postage stamp", a: "cm²" },
        { q: "the area of a country", a: "km²" },
        { q: "the perimeter of a football pitch", a: "m", w: ["Perimeter is a length, not an area"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Choose a sensible unit for the capacity of a fish tank.", lines: ["kilograms"], a: "litres", w: ["Kilograms measure mass. A fish tank holds a lot of water, so use litres"] },
        { q: "Estimate the height of a classroom door.", lines: ["About 2 cm"], a: "About 2 m", w: ["2 cm is about the width of a thumb. A door is taller than a person"] }
      ] }
    ],
    ext: { qs: [
      { q: "Mo says, \"My school bag weighs 4000 g.\" Write this using a more sensible unit.", a: "4 kg", w: ["4000 ÷ 1000"] },
      { q: "Which is the odd one out: cm², m², ml, km²? Explain why.", a: "ml, because it measures capacity and the others measure area" },
      { q: "A recipe says to add 0.005 litres of vanilla. Write this using a more sensible unit.", a: "5 ml", w: ["0.005 × 1000"] },
      { q: "Match each length to an object: 3 mm, 3 cm, 3 m, 3 km. Objects: a walk to school, the width of a large coin, the height of a classroom, the thickness of a pound coin.", a: "Walk to school: 3 km. Width of a large coin: 3 cm. Height of a classroom: 3 m. Thickness of a pound coin: 3 mm" }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M828.t = [
  ["How many millilitres of water are in the jug?", 450, "Count the spaces between two labels to find what each space is worth.", ["Each space is 100 ÷ 2 = 50 ml", "One space above 400: 450 ml"], { svg: J(1000, 450), u: "ml" }],
  ["What is the mass of the flour?", 570, "There are 10 spaces between 500 and 600, so each space is 10 g.", ["Each space is 10 g", "7 spaces past 500: 570 g"], { svg: S(1000, 570), u: "g" }],
  ["The tape measure shows the end of a shelf. How long is the shelf?", 87.5, "Each cm has 10 small divisions, so each is 0.1 cm.", ["5 divisions past 87", "87.5 cm"], { svg: ruler({ min: 85, max: 89, to: 87.5 }, "Tape measure from 85 to 89 cm. The shelf ends at 87.5 cm."), u: "cm" }],
  ["Jug A has 550 ml of water. Jug B has 300 ml. How many millilitres are there altogether?", 850, "Add the two amounts.", ["550 + 300 = 850 ml"], { u: "ml" }],
  ["An empty box has a mass of 240 g. With books in it, the mass is 790 g. What is the mass of the books?", 550, "Take the box away from the total.", ["790 − 240 = 550 g"], { u: "g" }],
  ["Which is the best estimate for the mass of a bag of sugar?", { pick: ["1 g", "1 kg", "100 kg"], i: 1 }, "A bag of sugar is about the same as a bag of flour.", ["About 1 kg"]]
];
NOTES.M828.g = [["On a scale, first work out what each [?space|division] is worth.", "If the labels go up in 100 and there are 5 spaces, each space is worth [?20]."], ["space", "label", "20", "5"]];
NOTES.M774.t = [
  ["Convert:", [["a) 9 cm into mm", 90, { unit: "mm" }], ["b) 360 mm into cm", 36, { unit: "cm" }]], "1 cm = 10 mm.", ["9 × 10 = **90 mm**", "360 ÷ 10 = **36 cm**"]],
  ["Convert:", [["a) 6.4 cm into mm", 64, { unit: "mm" }], ["b) 58 mm into cm", 5.8, { unit: "cm" }], ["c) 2.7 mm into cm", 0.27, { unit: "cm" }]], "cm to mm: × 10. mm to cm: ÷ 10.", ["6.4 × 10 = **64 mm**", "58 ÷ 10 = **5.8 cm**", "2.7 ÷ 10 = **0.27 cm**"]],
  ["Convert:", [["a) 8 m into cm", 800, { unit: "cm" }], ["b) 4500 cm into m", 45, { unit: "m" }], ["c) 3.2 m into cm", 320, { unit: "cm" }], ["d) 60 cm into m", 0.6, { unit: "m" }]], "1 m = 100 cm.", ["8 × 100 = **800 cm**", "4500 ÷ 100 = **45 m**", "3.2 × 100 = **320 cm**", "60 ÷ 100 = **0.6 m**"]],
  ["Convert:", [["a) 9 km into m", 9000, { unit: "m" }], ["b) 24.5 km into m", 24500, { unit: "m" }], ["c) 82 m into km", 0.082, { unit: "km" }]], "1 km = 1000 m.", ["9 × 1000 = **9000 m**", "24.5 × 1000 = **24 500 m**", "82 ÷ 1000 = **0.082 km**"]],
  ["Convert:", [["a) 2386 mm into cm", 238.6, { unit: "cm" }], ["b) 7.06 m into cm", 706, { unit: "cm" }]], "mm to cm: ÷ 10. m to cm: × 100.", ["2386 ÷ 10 = **238.6 cm**", "7.06 × 100 = **706 cm**"]],
  ["Convert:", [["a) 35 kg into g", 35000, { unit: "g" }], ["b) 8400 g into kg", 8.4, { unit: "kg" }]], "1 kg = 1000 g.", ["35 × 1000 = **35 000 g**", "8400 ÷ 1000 = **8.4 kg**"]],
  ["Convert:", [["a) 6 litres into ml", 6000, { unit: "ml" }], ["b) 2500 ml into litres", 2.5, { unit: "litres" }]], "1 litre = 1000 ml.", ["6 × 1000 = **6000 ml**", "2500 ÷ 1000 = **2.5 litres**"]]
];
NOTES.M774.g = [["1 m = [?100] cm and 1 km = [?1000] m.", "To change kg into g, [?multiply] by 1000.", "1 litre = [?1000] ml."], ["10", "100", "1000", "multiply", "divide"]];
NOTES.M487.t = [
  ["Choose the best unit: mg, g or kg.", [["a) Mass of a dog", { pick: ["mg", "g", "kg"], i: 2 }], ["b) Mass of an ant", { pick: ["mg", "g", "kg"], i: 0 }], ["c) Mass of an apple", { pick: ["mg", "g", "kg"], i: 1 }]], "Very small things: mg. Hand-sized things: g. Heavy things: kg.", ["Dog: **kg**", "Ant: **mg**", "Apple: **g**"]],
  ["Choose the best unit: mm, cm, m or km.", [["a) Length of a pencil", { pick: ["mm", "cm", "m", "km"], i: 1 }], ["b) Length of a bus", { pick: ["mm", "cm", "m", "km"], i: 2 }], ["c) Distance to the next town", { pick: ["mm", "cm", "m", "km"], i: 3 }]], "Think about how big each thing is.", ["Pencil: **cm**", "Bus: **m**", "Next town: **km**"]],
  ["Choose the best unit: ml or litres.", [["a) A cup of tea", { pick: ["ml", "litres"], i: 0 }], ["b) A paddling pool", { pick: ["ml", "litres"], i: 1 }]], "Small amounts: ml. Large amounts: litres.", ["Cup of tea: **ml**", "Paddling pool: **litres**"]],
  ["Choose the most sensible unit.", [["a) Capacity of a bucket", { pick: ["ml", "litres", "kg"], i: 1 }], ["b) Mass of a coin", { pick: ["g", "kg", "litres"], i: 0 }]], "Capacity is measured in ml or litres. Mass is measured in g or kg.", ["Bucket: **litres**", "Coin: **g**"]],
  ["Choose the most sensible unit.", [["a) Area of a classroom floor", { pick: ["cm²", "m²", "km²"], i: 1 }], ["b) Area of a postage stamp", { pick: ["cm²", "m²", "km²"], i: 0 }]], "Area uses square units. Pick the size that fits.", ["Classroom floor: **m²**", "Postage stamp: **cm²**"]]
];
NOTES.M487.g = [["Mass is measured in g and [?kg].", "Capacity is measured in ml and [?litres].", "Area is measured in square units, like [?m²|cm²|m^2|cm^2]."], ["kg", "litres", "m²", "km"]];
})();
