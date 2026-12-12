// Year 7 Summer: Proportion word problems. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;

// ---------- M478 Solving proportion problems ----------
NOTES.M478 = {
  notes: [
    { h: "Multiplying from one" },
    { ex: { q: "1 minibus seats 8 people. How many people can 5 minibuses seat?", w: ["5 times as many minibuses, so 5 times as many people", "8 × 5 = **40**"] } },
    { h: "Dividing to find one" },
    { ex: { q: "6 pens cost 42p. How much does 1 pen cost?", w: ["42 ÷ 6 = **7p**"] } },
    { h: "Scaling up and down" },
    { ex: { q: "A recipe for 4 people needs 60 g of flour. How much flour is needed for 12 people?", w: ["12 is 3 times 4", "60 × 3 = **180 g**"] } },
    { ex: { q: "40 biscuits need 200 g of sugar. How many biscuits can 50 g of sugar make?", w: ["50 g is 200 g ÷ 4", "40 ÷ 4 = **10 biscuits**"] } },
    { h: "The unitary method" },
    { p: "When there is no easy multiplier, find the value of **one** first, then multiply." },
    { ex: { q: "8 plants cost £56. How much do 5 plants cost?", w: ["1 plant: 56 ÷ 8 = £7", "5 plants: 7 × 5 = **£35**"] } },
    { h: "Recipes" },
    { ex: { q: "Pancakes (makes 10): 200 g flour, 300 ml milk, 2 eggs. Ali uses 750 ml of milk. a) How many pancakes does he make? b) How much flour does he need?", w: ["Milk for 1 pancake: 300 ÷ 10 = 30 ml", "a) 750 ÷ 30 = **25 pancakes**", "b) Flour for 1: 200 ÷ 10 = 20 g, so 20 × 25 = **500 g**"] } },
    { tip: "Write the two things side by side (e.g. pens and cost). Whatever you do to one side, do to the other." }
  ],
  sheet: {
    title: "Proportion Problems",
    toolkit: ["Find one: divide", "Find many: multiply", "Unitary method: find one first, then multiply"],
    sections: [
      { name: "Section A – Fluency", cols: 2, qs: [
        { q: "1 box holds 6 eggs. How many eggs fit in 7 boxes?", a: "42" },
        { q: "1 ticket costs £9. How much do 5 tickets cost?", a: "£45" },
        { q: "4 pens cost 48p. How much does 1 pen cost?", a: "12p" },
        { q: "6 apples cost £1.80. How much does 1 apple cost?", a: "30p", w: ["180p ÷ 6"] },
        { q: "1 car has 4 wheels. How many cars have 36 wheels altogether?", a: "9" },
        { q: "3 bags of rice weigh 1.5 kg. How much does 1 bag weigh?", a: "0.5 kg" }
      ] },
      { name: "Section B – Complete the table", note: "Every book costs the same.", table: { head: ["Number of books", "Total cost"], rows: [
        { cells: ["1", "£4"], ans: [null, null] },
        { cells: ["3", null], ans: [null, "£12"] },
        { cells: ["5", null], ans: [null, "£20"] },
        { cells: [null, "£32"], ans: ["8", null] },
        { cells: ["10", null], ans: [null, "£40"] },
        { cells: [null, "£100"], ans: ["25", null] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A recipe for 4 people needs 300 g of pasta. How much pasta is needed for 12 people?", a: "900 g", w: ["12 ÷ 4 = 3", "300 × 3"] },
        { q: "30 biscuits need 150 g of sugar. How many biscuits can 50 g of sugar make?", a: "10", w: ["150 ÷ 50 = 3", "30 ÷ 3"] },
        { q: "10 plants cost £60. How much would 7 plants cost?", a: "£42", w: ["1 plant: £6", "6 × 7"] },
        { q: "5 litres of paint cover 40 m². How much area do 3 litres cover?", a: "24 m²", w: ["1 litre: 8 m²", "8 × 3"] }
      ] },
      { name: "Section D – Recipes", note: "Pancakes (makes 8): 240 g flour, 400 ml milk, 2 eggs, 40 g butter.", qs: [
        { q: "How much flour is needed for 4 pancakes?", a: "120 g", w: ["4 is half of 8"] },
        { q: "How much milk is needed for 12 pancakes?", a: "600 ml", w: ["1 pancake: 50 ml", "50 × 12"] },
        { q: "Sam uses 1000 ml of milk. How many pancakes does Sam make?", a: "20", w: ["1000 ÷ 50"] },
        { q: "How much butter does Sam need for those pancakes?", a: "100 g", w: ["1 pancake: 5 g", "5 × 20"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "4 pens cost £2. How much do 6 pens cost?", lines: ["6 is 2 more than 4, so add £2", "£2 + £2 = £4"], a: "£3", w: ["Adding does not keep the proportion. Find one pen: 200p ÷ 4 = 50p", "50p × 6 = 300p"] },
        { q: "A recipe for 4 people uses 200 g of rice. How much rice is needed for 6 people?", lines: ["200 + 2 = 202 g"], a: "300 g", w: ["1 person: 200 ÷ 4 = 50 g", "50 × 6"] }
      ] }
    ],
    ext: { qs: [
      { q: "Pack A: 6 rolls for £4.20. Pack B: 10 rolls for £6.50. Which is better value?", a: "Pack B", w: ["A: 420 ÷ 6 = 70p each", "B: 650 ÷ 10 = 65p each"] },
      { q: "12 pencils weigh 96 g. How many pencils weigh 200 g?", a: "25", w: ["1 pencil: 8 g", "200 ÷ 8"] },
      { q: "£1 is worth €1.15. How many euros do you get for £40?", a: "€46", w: ["1.15 × 40"] },
      { q: "A recipe for 6 people needs 450 g of mince. Jo has 1 kg of mince. What is the greatest number of people she can feed?", a: "13", w: ["1 person: 75 g", "1000 ÷ 75 = 13.3...", "She cannot feed 14, so 13"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M478.t = [
  ["1 coach seats 52 people. How many people can 4 coaches seat?", 208, "4 times as many coaches, so 4 times as many people.", ["52 × 4 = 208"]],
  ["5 apples cost 65p. How much does 1 apple cost?", 13, "Divide the cost by 5.", ["65 ÷ 5 = 13p"], { u: "p" }],
  ["A recipe for 3 people needs 90 g of butter. How much butter is needed for 12 people?", 360, "12 is 4 times 3.", ["12 = 3 × 4", "90 × 4 = 360 g"], { u: "g" }],
  ["30 cookies need 240 g of flour. How many cookies can 80 g of flour make?", 10, "80 g is 240 g ÷ 3.", ["240 ÷ 3 = 80", "30 ÷ 3 = 10 cookies"], { u: "cookies" }],
  ["6 tickets cost £54. How much do 4 tickets cost?", 36, "Find the cost of 1 ticket first.", ["1 ticket: 54 ÷ 6 = £9", "4 tickets: 9 × 4 = £36"], { pre: "£" }],
  ["Smoothie (makes 4): 200 ml yoghurt, 8 strawberries, 1 banana. Mia uses 500 ml of yoghurt.", [["a) How many smoothies does she make?", 10], ["b) How many strawberries does she need?", 20]], "Yoghurt for 1 smoothie: 200 ÷ 4 = 50 ml.", ["Yoghurt for 1: 50 ml", "a) 500 ÷ 50 = **10 smoothies**", "b) Strawberries for 1: 2, so 2 × 10 = **20**"]]
];
NOTES.M478.g = [["If 1 book costs £3, then 5 books cost £[?15].", "To find the cost of 1 item, [?divide] the total cost by the number of items."], ["divide", "multiply", "15"]];
})();
