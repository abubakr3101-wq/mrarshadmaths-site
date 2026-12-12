// Year 9 Spring: Ratio. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, rectDim, pieLab, cards, tbl } = window.D;

// Bar model: rows = [[name, parts]], each part a box. val = text inside every box (optional). note = text to the right of each row.
function bars(rows, o = {}) {
  const bw = o.bw || 46, bh = 34, x0 = 80, y0 = 10, gap = 14;
  let s = "", maxP = Math.max(...rows.map(r => r[1]));
  rows.forEach(([name, n, note], i) => {
    const y = y0 + i * (bh + gap);
    s += t(x0 - 10, y + bh / 2, name, { size: 15, a: "end", b: true });
    for (let k = 0; k < n; k++) s += `<rect x="${x0 + k * bw}" y="${y}" width="${bw}" height="${bh}" fill="${i ? "#fff" : "rgba(29,78,216,0.14)"}" stroke="#17223b" stroke-width="2"/>` + (o.val ? t(x0 + k * bw + bw / 2, y + bh / 2, o.val, { size: 13 }) : "");
    if (note) s += t(x0 + n * bw + 10, y + bh / 2, note, { size: 14, a: "start", b: true });
  });
  if (o.diff) { // bracket over the extra parts of row 0
    const [a, b] = o.diff, y = y0 + rows.length * (bh + gap) - 4;
    s += ln(x0 + b * bw, y0 - 2, x0 + b * bw, y, { dash: "4 4", w: 1.4 });
    s += t(x0 + (a + b) / 2 * bw, y + 6, o.diffLab, { size: 13, b: true });
  }
  const W = x0 + maxP * bw + (o.noteW || 110), H = y0 + rows.length * (bh + gap) + (o.diff ? 16 : 0);
  return svg(W, H, s, o.label || "Bar model: " + rows.map(r => `${r[0]} has ${r[1]} equal parts`).join(", ") + ".", Math.min(W, 460)).replace('class="dg"', 'class="dg big"');
}
// Counters: red filled, blue open.
function counters(r, b) {
  let s = ""; const per = 10, u = 26;
  for (let i = 0; i < r + b; i++) { const x = 18 + (i % per) * u, y = 18 + Math.floor(i / per) * u;
    s += `<circle cx="${x}" cy="${y}" r="9" fill="${i < r ? "#17223b" : "#fff"}" stroke="#17223b" stroke-width="2"/>`; }
  return svg(per * u + 10, Math.ceil((r + b) / per) * u + 10, s, `${r} filled counters and ${b} empty counters.`, 270);
}

// Triangle with labelled sides or angles (screen points).
function triLab(P, labs, label, o = {}) {
  const cx = (P[0][0] + P[1][0] + P[2][0]) / 3, cy = (P[0][1] + P[1][1] + P[2][1]) / 3;
  let s = poly(P, { fill: "rgba(29,78,216,0.08)" });
  labs.forEach((L, i) => { if (!L) return; let x, y;
    if (o.angles) { const p = P[i]; x = p[0] + (cx - p[0]) * 0.42; y = p[1] + (cy - p[1]) * 0.42 + 5; }
    else { const a = P[i], b = P[(i + 1) % 3], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = Math.hypot(m[0] - cx, m[1] - cy); const ux = (m[0] - cx) / d, uy = (m[1] - cy) / d, off = 22 + 26 * Math.abs(ux); x = m[0] + ux * off; y = m[1] + uy * 22 + 5; }
    s += t(x, y, L, { size: 17, b: true }); });
  return svg(o.w || 320, o.h || 200, s, label, o.w || 320).replace('class="dg"', 'class="dg big"');
}
const juice = cards([{ title: "Orange", lines: ["0.6 litres"] }, { title: "Apple", lines: ["1.5 litres"] }, { title: "Water", lines: ["0.9 litres"] }], { bw: 130 }, "A juice drink is made from 0.6 litres of orange, 1.5 litres of apple and 0.9 litres of water.");
const paintC = cards([{ title: "Red", lines: ["1.2 litres"] }, { title: "Blue", lines: ["0.8 litres"] }, { title: "White", lines: ["2 litres"] }], { bw: 130 }, "Paint mix: 1.2 litres of red, 0.8 litres of blue and 2 litres of white.");
const classes = tbl([["Class", "Boys : girls", "1 : n"], ["A", "12 : 15", ""], ["B", "10 : 14", ""], ["C", "16 : 18", ""]], "Table of three classes. Class A boys to girls 12 : 15, class B 10 : 14, class C 16 : 18.", [104, 130, 110]);
const schools = tbl([["School", "Staff : students"], ["P", "12 : 210"], ["Q", "15 : 240"], ["R", "9 : 171"]], "Table of three schools. School P staff to students 12 : 210, school Q 15 : 240, school R 9 : 171.", [104, 170]);

NOTES.U687 = {
  notes: [
    { h: "Writing and simplifying a ratio" },
    { p: "A ratio compares amounts. **2 : 3** means for every 2 of the first, there are 3 of the second. The order matters: write the amounts in the order the question asks." },
    { p: "To simplify, divide every part by the **highest common factor** (HCF). It is in its simplest form when the parts are whole numbers with no common factor." },
    { ex: { q: "A pencil case has 24 pens and 40 pencils. Write the ratio of pens to pencils in its simplest form.", w: ["pens : pencils = 24 : 40", "The HCF of 24 and 40 is 8", "24 ÷ 8 : 40 ÷ 8 **= 3 : 5**"] } },
    { h: "Three-part ratios" },
    { ex: { q: "A farm has 90 animals. 30 are cows, 24 are sheep and the rest are goats. Write the ratio cows : sheep : goats in its simplest form.", w: ["Goats: 90 − 30 − 24 = 36", "30 : 24 : 36", "Every part divides by 6: **5 : 4 : 6**"] } },
    { h: "Decimals" },
    { p: "Multiply every part by 10 (or 100) to make whole numbers, then simplify." },
    { ex: { q: "Write the ratio red : blue : white in its simplest form.", svg: paintC, w: ["1.2 : 0.8 : 2", "× 10: 12 : 8 : 20", "÷ 4: **3 : 2 : 5**"] } },
    { h: "Units" },
    { p: "Change to the **same units** first, then leave the units out." },
    { ex: { q: "A bread recipe uses 2 kg of flour and 150 g of sugar. Write the ratio flour : sugar in its simplest form.", w: ["2 kg = 2000 g", "2000 : 150", "÷ 50: **40 : 3**"] } },
    { h: "The forms 1 : n and n : 1" },
    { p: "For **1 : n**, divide both parts by the first part. For **n : 1**, divide both parts by the second part. n can be a decimal." },
    { ex: { q: "Write 6 : 15 in the form 1 : n.", w: ["Divide both parts by 6", "6 ÷ 6 : 15 ÷ 6 **= 1 : 2.5**"] } },
    { ex: { q: "A shop sold 40 cakes and 58 pies. Write the ratio cakes : pies in the form 1 : n.", w: ["40 : 58", "÷ 40: **1 : 1.45**"] } },
    { ex: { q: "Write 185 : 43 in the form n : 1. Give n to 2 decimal places.", w: ["Divide both parts by 43", "185 ÷ 43 = 4.3023…", "**4.30 : 1**"] } },
    { ex: { q: "Write 9 : 14 : 25 in the form 1 : m : n. Give m and n to 2 d.p.", w: ["Divide every part by 9", "14 ÷ 9 = 1.555… and 25 ÷ 9 = 2.777…", "**1 : 1.56 : 2.78**"] } },
    { h: "Comparing ratios" },
    { p: "To compare ratios, write them all in the form 1 : n. Then compare the values of n." },
    { ex: { q: "Put the classes in order of the proportion of girls, smallest first.", svg: classes, w: ["A: 12 : 15 = 1 : 1.25", "B: 10 : 14 = 1 : 1.4", "C: 16 : 18 = 1 : 1.125", "Smallest n has the smallest proportion of girls: **C, A, B**"] } },
    { tip: "A ratio is not a fraction of the total. In red : blue = 2 : 3 there are 5 parts, so {2/5} are red, not {2/3}." }
  ],
  sheet: {
    title: "Writing and Simplifying Ratios",
    intro: "Write every ratio in its simplest form unless the question asks for another form.",
    toolkit: ["Divide every part by the HCF", "Same units first      No decimals in a simplest form", "1 : n: divide by the first part      n : 1: divide by the second part"],
    sections: [
      { name: "Section A – Fluency", note: "Simplify:", cols: true, qs: [
        { q: "12 : 20", a: "3 : 5", w: ["÷ 4"] }, { q: "36 : 84", a: "3 : 7", w: ["÷ 12"] }, { q: "45 : 75", a: "3 : 5", w: ["÷ 15"] },
        { q: "64 : 16", a: "4 : 1", w: ["÷ 16"] }, { q: "18 : 27 : 45", a: "2 : 3 : 5", w: ["÷ 9"] }, { q: "100 : 250", a: "2 : 5", w: ["÷ 50"] },
        { q: "1.5 : 4.5", a: "1 : 3", w: ["× 10: 15 : 45", "÷ 15"] }, { q: "0.4 : 1", a: "2 : 5", w: ["× 10: 4 : 10", "÷ 2"] }, { q: "2.4 : 3.6 : 1.2", a: "2 : 3 : 1", w: ["× 10: 24 : 36 : 12", "÷ 12"] }
      ] },
      { name: "Section B – Units", note: "Write each ratio in its simplest form.", table: { head: ["Ratio", "Simplest form"], rows: [
        { cells: ["50 cm : 2 m", null], ans: [null, "1 : 4"] },
        { cells: ["250 g : 1.5 kg", null], ans: [null, "1 : 6"] },
        { cells: ["45 minutes : 2 hours", null], ans: [null, "3 : 8"] },
        { cells: ["300 ml : 1.2 litres", null], ans: [null, "1 : 4"] },
        { cells: ["£1.20 : 80p", null], ans: [null, "3 : 2"] },
        { cells: ["1.5 kg : 25 g", null], ans: [null, "60 : 1"] }
      ] } },
      { name: "Section C – Writing ratios", qs: [
        { q: "A box has 48 chocolates. 20 are milk, 12 are white and the rest are dark. Write the ratio milk : white : dark in its simplest form.", a: "5 : 3 : 4", w: ["Dark: 48 − 20 − 12 = 16", "20 : 12 : 16", "÷ 4"] },
        { q: "A car park has 120 cars. 45 are silver, 30 are black and the rest are red. Write the ratio silver : black : red in its simplest form.", a: "3 : 2 : 3", w: ["Red: 120 − 45 − 30 = 45", "45 : 30 : 45", "÷ 15"] },
        { q: "Write the ratio orange : apple : water in its simplest form.", svg: juice, a: "2 : 5 : 3", w: ["0.6 : 1.5 : 0.9", "× 10: 6 : 15 : 9", "÷ 3"] }
      ] },
      { name: "Section D – The forms 1 : n and n : 1", note: "Give any decimals to 2 d.p. where needed.", table: { head: ["Ratio", "Write in the form", "Answer"], rows: [
        { cells: ["5 : 20", "1 : n", null], ans: [null, null, "1 : 4"] },
        { cells: ["8 : 12", "1 : n", null], ans: [null, null, "1 : 1.5"] },
        { cells: ["20 : 16", "1 : n", null], ans: [null, null, "1 : 0.8"] },
        { cells: ["95 : 23", "n : 1", null], ans: [null, null, "4.13 : 1"] },
        { cells: ["7 : 10 : 19", "1 : m : n", null], ans: [null, null, "1 : 1.43 : 2.71"] }
      ] } },
      { name: "Section E – Applying ratios", qs: [
        { q: "A café sold 64 teas and 80 coffees. Write the ratio teas : coffees in the form 1 : n.", a: "1 : 1.25", w: ["64 : 80", "÷ 64: 80 ÷ 64 = 1.25"] },
        { q: "Put the schools in order of the number of students for each member of staff, smallest first.", svg: schools, a: "Q, P, R", w: ["P: 12 : 210 = 1 : 17.5", "Q: 15 : 240 = 1 : 16", "R: 9 : 171 = 1 : 19"] }
      ] },
      { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Simplify 20 : 45.", lines: ["÷ 10: 2 : 4.5"], a: "4 : 9", w: ["Divide by the HCF, 5, so the parts stay whole numbers", "20 ÷ 5 : 45 ÷ 5"] },
        { q: "Simplify 30 cm : 1.5 m.", lines: ["30 : 1.5", "= 20 : 1"], a: "1 : 5", w: ["Change to the same units first: 1.5 m = 150 cm", "30 : 150 = 1 : 5"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write the ratio length : width in its simplest form. Then write length : perimeter in its simplest form.", svg: rectDim({ w: 240, h: 90, top: "1.2 m", side: "45 cm" }, "A rectangle 1.2 m long and 45 cm wide."), a: "8 : 3 and 4 : 11", w: ["1.2 m = 120 cm", "120 : 45 = 8 : 3", "Perimeter = 2 × (120 + 45) = 330 cm", "120 : 330 = 4 : 11"] },
      { q: "The pie chart shows how a class travels to school. Write walk : bus : car in its simplest form, then in the form 1 : m : n.", svg: pieLab([{ deg: 150, lab: "Walk\n150°" }, { deg: 90, lab: "Bus\n90°" }, { deg: 120, lab: "Car\n120°" }], {}, "Pie chart: walk 150 degrees, bus 90 degrees, car 120 degrees.").replace('class="dg"', 'class="dg big"'), a: "5 : 3 : 4 and 1 : 0.6 : 0.8", w: ["150 : 90 : 120", "÷ 30: 5 : 3 : 4", "÷ 5: 1 : 0.6 : 0.8"] },
      { q: "The bar model shows a : b. Also b : c = 4 : 5. Write a : b : c in its simplest form.", svg: bars([["a", 2], ["b", 3]], { label: "Bar model: a has 2 equal parts, b has 3 equal parts." }), a: "8 : 12 : 15", w: ["a : b = 2 : 3 = 8 : 12", "b : c = 4 : 5 = 12 : 15", "Now b is 12 in both"] }
    ] }
  }
};

NOTES.U577 = {
  notes: [
    { h: "Sharing money in a ratio" },
    { steps: ["Add the parts to find the total number of parts.", "Divide the amount by the total parts to find **one part**.", "Multiply each part of the ratio by one part."] },
    { ex: { q: "Ali and Ben share £45 in the ratio 4 : 5. How much do they each get?", svg: bars([["Ali", 4, "£20"], ["Ben", 5, "£25"]], { val: "£5" }), w: ["4 + 5 = 9 parts", "One part = 45 ÷ 9 = £5", "Ali: 4 × 5 = £20. Ben: 5 × 5 = £25", "**Ali £20, Ben £25**"] } },
    { h: "Ratios in words" },
    { p: "'Five times as many red as blue' means blue : red = 1 : 5." },
    { ex: { q: "A jar has 48 marbles. They are red or blue. There are five times as many red marbles as blue marbles. How many red marbles are there?", svg: bars([["Blue", 1], ["Red", 5]], { val: "8" }), w: ["blue : red = 1 : 5, so 6 parts", "One part = 48 ÷ 6 = 8", "Red: 5 × 8 **= 40**"] } },
    { h: "Recipes" },
    { ex: { q: "A smoothie is made by mixing yoghurt and fruit in the ratio 3 : 7. How much fruit is in 800 ml of smoothie?", w: ["3 + 7 = 10 parts", "One part = 800 ÷ 10 = 80 ml", "Fruit: 7 × 80 **= 560 ml**"] } },
    { ex: { q: "Trail mix is made from nuts, raisins and chocolate in the ratio 5 : 3 : 2. How much of each do you need for 600 g?", w: ["5 + 3 + 2 = 10 parts", "One part = 600 ÷ 10 = 60 g", "**Nuts 300 g, raisins 180 g, chocolate 120 g**", "Check: 300 + 180 + 120 = 600"] } },
    { h: "Problems with three-part ratios" },
    { ex: { q: "Ali, Ben and Cat share 90 stickers in the ratio 5 : 3 : 1. How many more stickers does Ali get than Cat?", svg: bars([["Ali", 5], ["Ben", 3], ["Cat", 1]], { val: "10" }), w: ["9 parts, so one part = 90 ÷ 9 = 10", "Ali has 5 − 1 = 4 more parts than Cat", "4 × 10 **= 40 more**"] } },
    { h: "When you know one share or the difference" },
    { ex: { q: "Boys : girls = 4 : 5. There are 28 boys. How many girls are there?", svg: bars([["Boys", 4, "28"], ["Girls", 5, "?"]], { val: "7" }), w: ["4 parts = 28, so one part = 7", "Girls = 5 × 7 **= 35**"] } },
    { tip: "Divide by the total number of parts, not by one of the numbers in the ratio. Check your shares add up to the total." }
  ],
  sheet: {
    title: "Sharing in a Ratio",
    intro: "Draw a bar model if it helps.",
    toolkit: ["Total parts → one part → multiply", "Check: the shares add up to the total"],
    sections: [
      { name: "Section A – Fluency", note: "Share:", cols: 2, qs: [
        { q: "£40 in the ratio 3 : 5", a: "£15 and £25", w: ["8 parts, 1 part = £5"] }, { q: "96 in the ratio 5 : 7", a: "40 and 56", w: ["12 parts, 1 part = 8"] }, { q: "72 in the ratio 1 : 3", a: "18 and 54", w: ["4 parts, 1 part = 18"] },
        { q: "£200 in the ratio 7 : 3", a: "£140 and £60", w: ["10 parts, 1 part = £20"] }, { q: "450 g in the ratio 2 : 7", a: "100 g and 350 g", w: ["9 parts, 1 part = 50 g"] }, { q: "£120 in the ratio 1 : 2 : 3", a: "£20, £40 and £60", w: ["6 parts, 1 part = £20"] },
        { q: "£5.60 in the ratio 3 : 4", a: "£2.40 and £3.20", w: ["7 parts, 1 part = 80p"] }, { q: "84 in the ratio 2 : 5 : 7", a: "12, 30 and 42", w: ["14 parts, 1 part = 6"] }
      ] },
      { name: "Section B – Ratios in words", qs: [
        { q: "A choir has 45 singers. There are four times as many girls as boys. How many girls are there?", a: "36", w: ["boys : girls = 1 : 4, so 5 parts", "1 part = 45 ÷ 5 = 9", "4 × 9"] },
        { q: "A bag has 56 counters. They are red or blue. There are six times as many blue counters as red counters. How many blue counters are there?", a: "48", w: ["red : blue = 1 : 6, so 7 parts", "1 part = 56 ÷ 7 = 8", "6 × 8"] },
        { q: "Tom has twice as many stamps as Jo. Together they have 39 stamps. How many stamps does Tom have?", a: "26", w: ["Jo : Tom = 1 : 2, so 3 parts", "1 part = 39 ÷ 3 = 13", "2 × 13"] }
      ] },
      { name: "Section C – Recipes", note: "Work out the amount of each ingredient.", table: { head: ["Mixture", "Ratio", "Amount made", "Each amount"], rows: [
        { cells: ["Oil : vinegar", "3 : 1", "400 ml", null], ans: [null, null, null, "300 ml, 100 ml"] },
        { cells: ["Squash : water", "1 : 4", "750 ml", null], ans: [null, null, null, "150 ml, 600 ml"] },
        { cells: ["Flour : butter : sugar", "4 : 2 : 1", "350 g", null], ans: [null, null, null, "200 g, 100 g, 50 g"] },
        { cells: ["Orange : apple : lemonade", "3 : 5 : 2", "1.5 litres", null], ans: [null, null, null, "450 ml, 750 ml, 300 ml"] }
      ] } },
      { name: "Section D – Problems", qs: [
        { q: "The angles in this triangle are in the ratio 2 : 3 : 4. Find each angle.", svg: triLab([[30, 170], [300, 170], [212, 17]], ["2 parts", "3 parts", "4 parts"], "A triangle with its angles marked 2 parts, 3 parts and 4 parts.", { angles: true }), a: "40°, 60° and 80°", w: ["2 + 3 + 4 = 9 parts", "9 parts = 180°, so 1 part = 20°", "2 × 20, 3 × 20, 4 × 20"] },
        { q: "Kim, Lee and Max share 96 cards in the ratio 7 : 4 : 1. How many more cards does Kim get than Max?", a: "48", w: ["12 parts, so 1 part = 96 ÷ 12 = 8", "Kim has 7 − 1 = 6 more parts", "6 × 8"] },
        { q: "A recipe uses flour, sugar and butter in the ratio 5 : 2 : 3. It uses 150 g of butter. What is the total mass of the three ingredients?", a: "500 g", w: ["3 parts = 150 g, so 1 part = 50 g", "10 parts = 500 g"] },
        { q: "Amy and Jo share sweets in the ratio 4 : 3. Amy gets 12 more sweets than Jo. How many sweets are there altogether?", svg: bars([["Amy", 4], ["Jo", 3]], { label: "Bar model: Amy has 4 parts, Jo has 3 parts." }), a: "84", w: ["The difference is 4 − 3 = 1 part = 12", "7 parts = 7 × 12"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Share £60 in the ratio 1 : 4.", lines: ["60 ÷ 4 = 15", "£15 and £45"], a: "£12 and £48", w: ["There are 1 + 4 = 5 parts, so divide by 5", "1 part = £12, so £12 and 4 × £12"] },
        { q: "Two shares are in the ratio 3 : 5. The first share is 12. Find the second share.", lines: ["3 + 5 = 8", "12 ÷ 8 = 1.5", "5 × 1.5 = 7.5"], a: "20", w: ["12 is the first share (3 parts), not the total", "1 part = 12 ÷ 3 = 4, so 5 × 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "Ann and Bo share some money in the ratio 3 : 5. Bo then gives Ann £10, and now they have the same amount. How much money was shared?", svg: bars([["Ann", 3], ["Bo", 5]], { label: "Bar model: Ann has 3 parts, Bo has 5 parts." }), a: "£80", w: ["Equal shares means 4 parts each", "So Bo gave Ann 1 part = £10", "8 parts = £80"] },
      { q: "The sides of this triangle are in the ratio 3 : 4 : 5. Its perimeter is 60 cm. Find the length of each side, then find its area.", svg: triLab([[40, 170], [240, 170], [40, 20]], ["4 parts", "5 parts", "3 parts"], "A right-angled triangle with sides marked 3 parts, 4 parts and 5 parts.", { w: 320, h: 200 }), a: "15 cm, 20 cm, 25 cm; area 150 cm²", w: ["12 parts = 60 cm, so 1 part = 5 cm", "Sides: 15 cm, 20 cm and 25 cm", "15² + 20² = 225 + 400 = 625 = 25², so it is right-angled", "Area = {1/2} × 15 × 20"] },
      { q: "A bag has red and blue counters in the ratio 3 : 4. Six red counters are added, and now the ratio is 1 : 1. How many blue counters are there?", svg: bars([["Red", 3], ["Blue", 4]], { label: "Bar model: red has 3 parts, blue has 4 parts." }), a: "24", w: ["For 1 : 1, red needs 1 more part", "1 part = 6 counters", "Blue = 4 × 6"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9R = { bars, triLab };
const RT = l => ({ label: `Ratio (like ${l})` });
NOTES.U687.t = [
  ["A shelf has 36 books and 60 magazines. Write the ratio of books to magazines in its simplest form.", "3 : 5", "The HCF of 36 and 60 is 12.", ["36 : 60", "÷ 12: 3 : 5"], RT("2 : 3")],
  ["A zoo has 80 animals. 24 are birds, 32 are mammals and the rest are reptiles. Write birds : mammals : reptiles in its simplest form.", "3 : 4 : 3", "Reptiles = 80 − 24 − 32.", ["Reptiles: 80 − 24 − 32 = 24", "24 : 32 : 24", "÷ 8: 3 : 4 : 3"], RT("2 : 3 : 4")],
  ["Write the ratio orange : apple : water in its simplest form.", "2 : 5 : 3", "× 10 to remove the decimals, then simplify.", ["0.6 : 1.5 : 0.9", "× 10: 6 : 15 : 9", "÷ 3: 2 : 5 : 3"], { svg: juice, ...RT("2 : 3 : 4") }],
  ["A cake uses 1.5 kg of flour and 200 g of butter. Write the ratio flour : butter in its simplest form.", "15 : 2", "Change kg to g first.", ["1.5 kg = 1500 g", "1500 : 200", "÷ 100: 15 : 2"], RT("2 : 3")],
  ["Write 8 : 28 in the form 1 : n.", "1 : 3.5", "Divide both parts by 8.", ["8 ÷ 8 : 28 ÷ 8 = 1 : 3.5"], RT("1 : 4")],
  ["A café sold 60 teas and 87 coffees. Write teas : coffees in the form 1 : n.", "1 : 1.45", "Divide both parts by 60.", ["60 : 87", "÷ 60: 1 : 1.45"], RT("1 : 4")],
  ["Write 217 : 36 in the form n : 1. Give n to 2 decimal places.", "6.03 : 1", "Divide both parts by 36.", ["217 ÷ 36 = 6.027…", "6.03 : 1"], RT("2.5 : 1")],
  ["Write 7 : 16 : 30 in the form 1 : m : n. Give m and n to 2 d.p.", "1 : 2.29 : 4.29", "Divide every part by 7.", ["16 ÷ 7 = 2.285… and 30 ÷ 7 = 4.285…", "1 : 2.29 : 4.29"], RT("1 : 2 : 3")],
  ["Put the schools in order of the proportion of students to staff, smallest first.", "Q, P, R|QPR|Q P R", "Write each as 1 : n.", ["P: 12 : 210 = 1 : 17.5", "Q: 15 : 240 = 1 : 16", "R: 9 : 171 = 1 : 19", "Q, P, R"], { svg: schools, label: "Order (like P, Q, R)" }]
];
NOTES.U687.g = [["To simplify a ratio, divide every part by the [?highest common factor|HCF].", "Before simplifying, make sure both parts are in the same [?units]."], ["highest common factor", "units", "lowest common multiple"]];
NOTES.U577.t = [
  ["Cara and Dev share £56 in the ratio 3 : 5. How much do they each get?", [["Cara", 21, { u: "£" }], ["Dev", 35, { u: "£" }]], "There are 8 parts.", ["3 + 5 = 8 parts", "One part = 56 ÷ 8 = £7", "Cara: 3 × 7 = £21. Dev: 5 × 7 = £35"], { svg: bars([["Cara", 3], ["Dev", 5]]) }],
  ["A box has 60 pens. They are black or blue. There are three times as many black pens as blue pens. How many black pens are there?", 45, "blue : black = 1 : 3.", ["blue : black = 1 : 3, so 4 parts", "One part = 60 ÷ 4 = 15", "Black: 3 × 15 = 45"], { svg: bars([["Blue", 1], ["Black", 3]]), u: "pens" }],
  ["Squash is made by mixing cordial and water in the ratio 2 : 9. How much water is in 1320 ml of squash?", 1080, "There are 11 parts.", ["2 + 9 = 11 parts", "One part = 1320 ÷ 11 = 120 ml", "Water: 9 × 120 = 1080 ml"], { u: "ml" }],
  ["A fruit salad is apple, melon and grapes in the ratio 4 : 5 : 3. How much of each do you need for 900 g?", [["Apple", 300, { u: "g" }], ["Melon", 375, { u: "g" }], ["Grapes", 225, { u: "g" }]], "12 parts.", ["4 + 5 + 3 = 12 parts", "One part = 900 ÷ 12 = 75 g", "Apple 300 g, melon 375 g, grapes 225 g"]],
  ["Dan, Eve and Fin share 120 cards in the ratio 7 : 4 : 1. How many more cards does Dan get than Fin?", 60, "Dan has 6 more parts than Fin.", ["12 parts, so one part = 10", "Dan has 7 − 1 = 6 more parts than Fin", "6 × 10 = 60 more"], { svg: bars([["Dan", 7], ["Eve", 4], ["Fin", 1]]), u: "cards" }],
  ["Cats : dogs = 3 : 7. There are 21 cats. How many dogs are there?", 49, "3 parts = 21.", ["3 parts = 21, so one part = 7", "Dogs = 7 × 7 = 49"], { svg: bars([["Cats", 3, "21"], ["Dogs", 7, "?"]]), u: "dogs" }]
];
NOTES.U577.g = [["To share in a ratio, first add the parts to find the [?total] number of parts.", "Then divide the amount by the total to find [?one] part."], ["total", "one"]];
})();
