// Year 8 Autumn: Calculating with money. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { cards, tbl, rectDim } = window.D;

const menu = cards([{ title: "Tea", lines: ["£2.35"] }, { title: "Coffee", lines: ["£2.90"] }, { title: "Muffin", lines: ["£1.85"] }, { title: "Toast", lines: ["95p"] }], { bw: 110 }, "Cafe menu: tea £2.35, coffee £2.90, muffin £1.85, toast 95p.");

NOTES.M222 = {
  notes: [
    { h: "Pounds and pence" },
    { key: ["£1 = 100p"] },
    { p: "To change pounds to pence, **multiply by 100**. To change pence to pounds, **divide by 100**. Always write pounds with two decimal places." },
    { ex: { q: "Convert £2.45 into pence. Convert 65p into pounds.", w: ["2.45 × 100 = **245p**", "65 ÷ 100 = **£0.65**"] } },
    { h: "Adding and taking away" },
    { p: "Before you add or subtract, put every amount in the **same unit**. Line up the decimal points." },
    { ex: { q: "Dan bought three items costing £42, £3.75 and 95p. How much did he spend in total?", w: ["£42 = £42.00 and 95p = £0.95", "42.00 + 3.75 + 0.95 = **£46.70**"] } },
    { ex: { q: "Work out the difference between £8.45 and £3.70.", w: ["8.45 − 3.70 = **£4.75**"] } },
    { h: "Change" },
    { p: "Change is the amount you pay take away the total cost." },
    { ex: { q: "Zara buys a pen costing 78p and a notebook costing £1.45. She pays with a £5 note. How much change does she get?", w: ["Total: 0.78 + 1.45 = £2.23", "Change: 5.00 − 2.23 = **£2.77**"] } },
    { h: "Buying more than one" },
    { ex: { q: "In a cafe, sandwiches cost £3.25 and juices cost £1.80. 9 people buy a sandwich and 6 people buy a juice. How much do they pay in total?", w: ["9 × 3.25 = £29.25", "6 × 1.80 = £10.80", "29.25 + 10.80 = **£40.05**"] } },
    { tip: "Never mix pounds and pence in one sum: £3.20 + 75p is not £78.20. Change 75p to £0.75 first." }
  ],
  sheet: {
    title: "Operations with Money",
    intro: "Use the same units, then add, subtract or multiply.",
    toolkit: ["£1 = 100p   Pounds to pence: × 100   Pence to pounds: ÷ 100", "Change = money paid − total cost"],
    sections: [
      { name: "Section A – Fluency", note: "Convert each amount.", cols: true, qs: [
        { q: "£3.60 into pence", a: "360p" },
        { q: "£4.09 into pence", a: "409p" },
        { q: "£0.07 into pence", a: "7p" },
        { q: "£12.50 into pence", a: "1250p" },
        { q: "45p into pounds", a: "£0.45" },
        { q: "8p into pounds", a: "£0.08" },
        { q: "230p into pounds", a: "£2.30" },
        { q: "1065p into pounds", a: "£10.65" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Items bought", "Total cost", "Paid with", "Change"], rows: [
        { cells: ["£2.40 and 85p", null, "£5", null], ans: [null, "£3.25", null, "£1.75"] },
        { cells: ["£6.75 and 99p", null, "£10", null], ans: [null, "£7.74", null, "£2.26"] },
        { cells: ["£12, £3.50 and 45p", null, "£20", null], ans: [null, "£15.95", null, "£4.05"] },
        { cells: ["3 × £1.20", null, "£5", null], ans: [null, "£3.60", null, "£1.40"] },
        { cells: ["65p, 80p and £1.15", null, "£5", null], ans: [null, "£2.60", null, "£2.40"] }
      ] } },
      { name: "Section C – The cafe", note: "Use the menu.", svg: menu, qs: [
        { q: "Ali buys a coffee and a muffin. How much does he spend?", a: "£4.75", w: ["2.90 + 1.85"] },
        { q: "What is the difference between the price of a coffee and a tea?", a: "55p", w: ["2.90 − 2.35 = 0.55"] },
        { q: "Sara buys a tea and some toast. She pays with a £10 note. How much change does she get?", a: "£6.70", w: ["2.35 + 0.95 = £3.30", "10.00 − 3.30"] },
        { q: "A group orders 6 coffees and 4 muffins. How much do they pay in total?", a: "£24.80", w: ["6 × 2.90 = £17.40", "4 × 1.85 = £7.40", "17.40 + 7.40"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "Jo had £20. She bought 3 magazines costing £3.85 each and a pen. She has £6.95 left. How much did the pen cost?", a: "£1.50", w: ["Spent: 20 − 6.95 = £13.05", "Magazines: 3 × 3.85 = £11.55", "Pen: 13.05 − 11.55"] },
        { q: "Adult tickets cost £8.50 and child tickets cost £5.25. A family buys 2 adult and 3 child tickets. They pay with £40. How much change do they get?", a: "£7.25", w: ["2 × 8.50 = £17", "3 × 5.25 = £15.75", "40 − 32.75"] },
        { q: "Stickers cost 45p each. How many stickers can you buy with £5? How much change is left?", a: "11 stickers, 5p change", w: ["£5 = 500p", "500 ÷ 45 = 11 remainder 5"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out £3.20 + 75p.", lines: ["3.20 + 75 = £78.20"], a: "£3.95", w: ["75p was added as £75", "75p = £0.75, so 3.20 + 0.75"] },
        { q: "How much change from £10 when you spend £6.35?", lines: ["10 − 6.35 = £4.75"], a: "£3.65", w: ["The subtraction is wrong: 6.35 + 4.75 = 11.10, not 10", "10.00 − 6.35 = 3.65"] }
      ] }
    ],
    ext: { qs: [
      { q: "25 students go on a school trip. The coach costs £180 in total and entry costs £6.75 per student. The cost is shared equally. How much does each student pay?", a: "£13.95", w: ["Coach per student: 180 ÷ 25 = £7.20", "7.20 + 6.75"] },
      { q: "Show that 4 drinks at £1.65 each and 3 snacks at 85p each cost less than £10.", a: "£9.15, which is less than £10", w: ["4 × 1.65 = £6.60", "3 × 0.85 = £2.55", "6.60 + 2.55 = £9.15"] },
      { q: "The table shows the coins in a money box. How much money is in the box altogether?", svg: tbl([["Coin", "20p", "50p", "£1", "£2"], ["Number", "18", "25", "12", "7"]], "Coins in a money box: 18 twenty pence coins, 25 fifty pence coins, 12 one pound coins and 7 two pound coins.", 80), a: "£42.10", w: ["18 × 0.20 = £3.60", "25 × 0.50 = £12.50", "12 × 1 = £12 and 7 × 2 = £14", "3.60 + 12.50 + 12 + 14"] },
      { q: "Ice creams cost £1.95 and lollies cost 85p. Leah buys 3 ice creams and some lollies. She spends £9.25. How many lollies does she buy?", a: "4 lollies", w: ["3 × 1.95 = £5.85", "9.25 − 5.85 = £3.40", "3.40 ÷ 0.85 = 4"] }
    ] }
  }
};

NOTES.M681 = {
  notes: [
    { h: "The cost of one" },
    { p: "To find the cost of one item, **divide** the total cost by the number of items." },
    { ex: { q: "8 litres of juice cost £13.60. How much does 1 litre cost?", w: ["13.60 ÷ 8 = **£1.70**"] } },
    { h: "Multiplying up and dividing down" },
    { p: "If you can see how the amounts are linked, multiply or divide both the amount and the cost by the same number." },
    { ex: { q: "20 cm of ribbon costs 6p. How much does 100 cm cost?", w: ["100 cm is 5 × 20 cm", "5 × 6p = **30p**"] } },
    { ex: { q: "18 chocolate bars cost £13.50. How much do 3 bars cost?", w: ["3 bars is 18 ÷ 6", "13.50 ÷ 6 = **£2.25**"] } },
    { h: "The unitary method" },
    { steps: ["Divide to find the cost of one.", "Multiply by the number you want."] },
    { ex: { q: "4 boxes of cereal cost £15. How much do 7 boxes cost?", w: ["1 box: 15 ÷ 4 = £3.75", "7 boxes: 7 × 3.75 = **£26.25**"] } },
    { h: "Special offers" },
    { ex: { q: "Notebooks cost £3.40 each. The offer is buy one, get one half price. How much do 2 notebooks cost?", w: ["Second notebook: 3.40 ÷ 2 = £1.70", "3.40 + 1.70 = **£5.10**"] } },
    { ex: { q: "Candles cost £2.65 each. The offer is buy 2, get 1 free. How much do 12 candles cost?", w: ["In every 3 candles you pay for 2", "12 candles: you pay for 8", "8 × 2.65 = **£21.20**"] } },
    { h: "Which is better value?" },
    { p: "Compare the cost of the **same amount**: either the cost of one, or the cost of the number you need." },
    { ex: { q: "Shop A sells 6 pears for 90p. Shop B sells 8 pears for £1.12. Which is better value?", w: ["A: 90 ÷ 6 = 15p each", "B: 112 ÷ 8 = 14p each", "**Shop B** is better value"] } },
    { ex: { q: "You need 10 cereal bars. Shop A sells 5 for £2.10. Shop B sells packs of 2 for 85p. Which is cheaper?", w: ["A: 2 × 2.10 = £4.20", "B: 5 × 0.85 = £4.25", "**Shop A** is cheaper"] } },
    { ex: { q: "You need 12 plants. Shop A sells them for £2.50 each with 20% off. Shop B sells 4 for £8.50. Which is cheaper?", w: ["A: 12 × 2.50 = £30, 20% off: 30 − 6 = £24", "B: 3 × 8.50 = £25.50", "**Shop A** is cheaper"] } },
    { tip: "Better value means cheaper for the same amount, not the lowest price on the label." }
  ],
  sheet: {
    title: "Value for Money",
    intro: "Find the cost of the same amount, then compare.",
    toolkit: ["Cost of one = total cost ÷ number of items", "Better value = cheaper for the same amount"],
    sections: [
      { name: "Section A – Fluency", qs: [
        { q: "6 pens cost £4.50. How much does 1 pen cost?", a: "75p", w: ["4.50 ÷ 6"] },
        { q: "9 kg of rice costs £15.75. How much does 1 kg cost?", a: "£1.75", w: ["15.75 ÷ 9"] },
        { q: "25 cm of ribbon costs 8p. How much does 100 cm cost?", a: "32p", w: ["4 × 8p"] },
        { q: "20 cereal bars cost £14. How much do 5 bars cost?", a: "£3.50", w: ["14 ÷ 4"] },
        { q: "4 tins of beans cost £3.20. How much do 7 tins cost?", a: "£5.60", w: ["1 tin: 3.20 ÷ 4 = 0.80", "7 × 0.80"] },
        { q: "3 m of rope costs £5.40. How much do 8 m cost?", a: "£14.40", w: ["1 m: 5.40 ÷ 3 = 1.80", "8 × 1.80"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Pack of yoghurts", "Price", "Cost of 1 yoghurt"], rows: [
        { cells: ["Pack of 4", "£2.20", null], ans: [null, null, "55p"] },
        { cells: ["Pack of 6", "£3.12", null], ans: [null, null, "52p"] },
        { cells: ["Pack of 8", "£4.40", null], ans: [null, null, "55p"] },
        { cells: ["Pack of 12", "£6.48", null], ans: [null, null, "54p"] }
      ] } },
      { name: "Section C – Offers and comparing", qs: [
        { q: "Use your table. Which pack of yoghurts is the best value?", a: "Pack of 6", w: ["It has the lowest cost for 1 yoghurt: 52p"] },
        { q: "Books cost £6.80 each. The offer is buy one, get one half price. How much do 2 books cost?", a: "£10.20", w: ["6.80 + 3.40"] },
        { q: "Mugs cost £3.75 each. The offer is buy 2, get 1 free. How much do 12 mugs cost?", svg: cards([{ title: "Mugs", lines: ["£3.75 each", "Buy 2, get 1 free"] }], { bw: 210 }, "A sign: mugs £3.75 each, buy 2 get 1 free."), a: "£30", w: ["Pay for 2 in every 3: pay for 8", "8 × 3.75"] },
        { q: "Shop A sells 5 apples for 65p. Shop B sells 8 apples for 96p. Which shop is better value?", a: "Shop B", w: ["A: 65 ÷ 5 = 13p each", "B: 96 ÷ 8 = 12p each"] }
      ] },
      { name: "Section D – Harder comparisons", qs: [
        { q: "You need 12 bottles of water. Shop A sells packs of 4 for £3.40. Shop B sells packs of 6 for £5.25. Which shop is cheaper?", a: "Shop A", w: ["A: 3 × 3.40 = £10.20", "B: 2 × 5.25 = £10.50"] },
        { q: "You need 15 plants. Shop A sells them for £1.80 each, with 10% off the total. Shop B sells 5 plants for £8. Which shop is cheaper?", a: "Shop B", w: ["A: 15 × 1.80 = £27, 10% off: 27 − 2.70 = £24.30", "B: 3 × 8 = £24"] },
        { q: "7 kg of potatoes cost £4.55. How much do 3 kg cost?", a: "£1.95", w: ["1 kg: 4.55 ÷ 7 = 0.65", "3 × 0.65"] },
        { q: "Toothpaste comes in a 75 ml tube for £1.20 or a 125 ml tube for £1.90. Which is better value?", a: "The 125 ml tube", w: ["Cost of 25 ml: 1.20 ÷ 3 = 40p", "Cost of 25 ml: 1.90 ÷ 5 = 38p"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "5 pens cost £3.50. How much do 8 pens cost?", lines: ["8 is 3 more than 5", "3.50 + 3 = £6.50"], a: "£5.60", w: ["Adding 3 does not keep the cost in proportion", "1 pen: 3.50 ÷ 5 = 0.70", "8 × 0.70"] },
        { q: "Bags cost £4.60 each. Buy one, get one half price. How much do 2 bags cost?", lines: ["4.60 ÷ 2 = £2.30"], a: "£6.90", w: ["The first bag is full price. Only the second is half price", "4.60 + 2.30"] }
      ] }
    ],
    ext: { qs: [
      { q: "Juice is sold in three sizes. Which size is the best value? Show your working.", svg: cards([{ title: "Small", lines: ["330 ml", "85p"] }, { title: "Medium", lines: ["500 ml", "£1.20"] }, { title: "Large", lines: ["1.5 litres", "£3.40"] }], { bw: 140 }, "Juice: 330 ml for 85p, 500 ml for £1.20, 1.5 litres for £3.40."), a: "Large", w: ["Cost of 100 ml:", "Small: 85 ÷ 3.3 = 25.8p", "Medium: 120 ÷ 5 = 24p", "Large: 340 ÷ 15 = 22.7p"] },
      { q: "A party needs 30 cupcakes. Shop A sells cupcakes for £1.20 each, with buy 2, get 1 free. Shop B sells boxes of 12 for £9.50. Which shop is cheaper for 30 cupcakes?", a: "Shop A", w: ["A: pay for 20 out of 30: 20 × 1.20 = £24", "B: 3 boxes are needed (36 cupcakes): 3 × 9.50 = £28.50"] },
      { q: "Rice comes in a 500 g bag for 85p or a 2 kg bag for £3.30. The 2 kg bag has 25% off. Show that the 2 kg bag is better value.", a: "2 kg for £2.48 is cheaper than 2 kg in small bags (£3.40)", w: ["2 kg bag: 25% of 3.30 = 0.825, so 3.30 − 0.825 = £2.475 = £2.48", "2 kg in small bags: 4 × 0.85 = £3.40"] },
      { q: "This floor is covered with square tiles 50 cm by 50 cm. Tiles cost £18.50 for a box of 10, or £1.95 each. Find the cheapest way to buy enough tiles.", svg: rectDim({ w: 180, h: 120, top: "3 m", side: "2 m" }, "A rectangular floor 3 m by 2 m."), a: "2 boxes and 4 single tiles: £44.80", w: ["Tiles needed: 6 × 4 = 24", "2 boxes + 4 singles: 37 + 7.80 = £44.80", "3 boxes: £55.50", "24 singles: 24 × 1.95 = £46.80"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
const GBP = { pre: "£" };
NOTES.M222.t = [
  ["Convert:", [["a) £3.68 into pence", 368, { unit: "p" }], ["b) 45p into pounds", 0.45, { pre: "£" }]], "£1 = 100p.", ["3.68 × 100 = **368p**", "45 ÷ 100 = **£0.45**"]],
  ["Ali bought three items costing £27, £5.49 and 85p. How much did he spend in total?", 33.34, "Change 85p to £0.85 first.", ["27.00 + 5.49 + 0.85", "£33.34"], GBP],
  ["Work out the difference between £9.20 and £4.85.", 4.35, "9.20 − 4.85.", ["£4.35"], GBP],
  ["Mo buys a drink costing 89p and a sandwich costing £2.65. He pays with a £10 note. How much change does he get?", 6.46, "Total first: 0.89 + 2.65.", ["Total: £3.54", "10.00 − 3.54 = £6.46"], GBP],
  ["Pizzas cost £6.75 and drinks cost £1.40. 8 people buy a pizza and 5 buy a drink. How much do they pay in total?", 61, "8 × 6.75 and 5 × 1.40.", ["8 × 6.75 = £54.00", "5 × 1.40 = £7.00", "£61.00"], { pre: "£", show: "£61.00" }]
];
NOTES.M222.g = [["£1 = [?100]p", "£4.05 = [?405]p", "Before adding, change pence into [?pounds]."], ["100", "405", "pounds"]];
NOTES.M681.t = [
  ["6 kg of potatoes cost £8.10. How much does 1 kg cost?", 1.35, "8.10 ÷ 6.", ["£1.35"], GBP],
  ["30 g of seeds cost 12p. How much do 150 g cost?", 60, "150 g is 5 × 30 g.", ["5 × 12p = 60p"], { u: "p" }],
  ["24 pens cost £16.80. How much do 4 pens cost?", 2.8, "4 pens is 24 ÷ 6.", ["16.80 ÷ 6 = £2.80"], { pre: "£", show: "£2.80" }],
  ["5 tins of paint cost £32. How much do 8 tins cost?", 51.2, "1 tin: 32 ÷ 5.", ["1 tin: £6.40", "8 × 6.40 = £51.20"], { pre: "£", show: "£51.20" }],
  ["Mugs cost £4.80 each. The offer is buy one, get one half price. How much do 2 mugs cost?", 7.2, "The second mug costs half of £4.80.", ["4.80 + 2.40 = £7.20"], { pre: "£", show: "£7.20" }],
  ["Bulbs cost £1.85 each. The offer is buy 3, get 1 free. How much do 12 bulbs cost?", 16.65, "In every 4 bulbs you pay for 3.", ["12 bulbs: you pay for 9", "9 × 1.85 = £16.65"], GBP],
  ["Shop A sells 5 apples for 95p. Shop B sells 7 apples for £1.26. Which is better value?", { pick: ["Shop A", "Shop B"], i: 1 }, "Find the cost of 1 apple at each shop.", ["A: 95 ÷ 5 = 19p", "B: 126 ÷ 7 = 18p", "Shop B"]],
  ["You need 12 yoghurts. Shop A sells 4 for £1.90. Shop B sells packs of 6 for £2.70. Which is cheaper?", { pick: ["Shop A", "Shop B"], i: 1 }, "Work out the cost of 12 at each shop.", ["A: 3 × 1.90 = £5.70", "B: 2 × 2.70 = £5.40", "Shop B"]],
  ["You need 10 books. Shop A sells them at £4 each with 25% off. Shop B sells 5 for £15.50. Which is cheaper?", { pick: ["Shop A", "Shop B"], i: 0 }, "Work out the cost of 10 at each shop.", ["A: 10 × 4 = £40, 25% off: £30", "B: 2 × 15.50 = £31", "Shop A"]]
];
NOTES.M681.g = [["To compare value, find the cost of the [?same] amount at each shop.", "If 4 pens cost £2, then 1 pen costs [?50]p."], ["same", "50", "25"]];
})();
