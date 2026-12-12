// Year 8 Autumn: Ratio. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, segBar, cards, tbl, pieLab, poly } = window.D;
const SH = "rgba(29,78,216,0.28)", INK = "#17223b";

// Counters: f filled (shaded) and e empty, in rows of 10.
function counters(f, e, label) {
  let s = ""; const per = 10, u = 28;
  for (let i = 0; i < f + e; i++) { const x = 18 + (i % per) * u, y = 18 + Math.floor(i / per) * u;
    s += `<circle cx="${x}" cy="${y}" r="10" fill="${i < f ? SH : "#fff"}" stroke="${INK}" stroke-width="2"/>`; }
  const W = Math.min(f + e, per) * u + 8;
  return svg(W, Math.ceil((f + e) / per) * u + 8, s, label, W);
}
// A grid of squares with k shaded.
function shaded(rows, cols, k, label) {
  const u = 30; let s = "";
  for (let i = 0; i < rows * cols; i++) s += `<rect x="${2 + (i % cols) * u}" y="${2 + Math.floor(i / cols) * u}" width="${u}" height="${u}" fill="${i < k ? SH : "#fff"}" stroke="${INK}" stroke-width="1.6"/>`;
  return svg(cols * u + 4, rows * u + 4, s, label, cols * u + 4);
}
// A bar model: parts = [[name, n]], each row of n boxes. o.val labels inside boxes. o.note text after rows.
function bars(rows, o = {}) {
  const bw = o.bw || 40, bh = 32, x0 = 90, gap = 12; let s = "";
  rows.forEach(([name, n, note], i) => {
    const y = 6 + i * (bh + gap);
    s += t(x0 - 10, y + bh / 2, name, { size: 15, a: "end", b: true });
    for (let k = 0; k < n; k++) s += `<rect x="${x0 + k * bw}" y="${y}" width="${bw}" height="${bh}" fill="${i === 0 ? SH : "#fff"}" stroke="${INK}" stroke-width="1.8"/>` + (o.val ? t(x0 + k * bw + bw / 2, y + bh / 2, o.val, { size: 13 }) : "");
    if (note) s += t(x0 + n * bw + 10, y + bh / 2, note, { size: 15, a: "start", b: true });
  });
  const W = x0 + Math.max(...rows.map(r => r[1])) * bw + (o.noteW || 120);
  return svg(W, rows.length * (bh + gap) + 4, s, o.label || "Bar model.", Math.min(W, 470)).replace('class="dg"', 'class="dg big"');
}
// Triangle with side labels.
function tri(labs, label) {
  const P = [[40, 160], [270, 160], [110, 30]];
  let s = poly(P, { fill: "#fff" }) + t(155, 180, labs[0], { size: 16 }) + t(200, 88, labs[1], { size: 16, a: "start" }) + t(66, 92, labs[2], { size: 16, a: "end" });
  return svg(320, 195, s, label, 320);
}

NOTES.M885 = {
  notes: [
    { h: "What a ratio is" },
    { p: "A **ratio** compares the sizes of two or more amounts. The order matters: the ratio of filled to empty is written filled : empty." },
    { svg: counters(4, 3, "4 filled counters and 3 empty counters."), cap: "The ratio of filled to empty counters is 4 : 3. Empty to filled is 3 : 4." },
    { ex: { q: "A menu has 5 starters, 12 mains and 8 desserts. What is the ratio of starters to desserts?", w: ["Starters first: **5 : 8**"] } },
    { h: "Simplifying" },
    { p: "Divide every part by the **highest common factor**. A ratio is in its simplest form when the parts are whole numbers with no common factor." },
    { ex: { q: "Fully simplify 6 : 24 and 18 : 27.", w: ["÷ 6: **1 : 4**", "÷ 9: **2 : 3**"] } },
    { ex: { q: "A pencil case has 35 pens and 21 pencils. Write the ratio of pens to pencils in its simplest form.", w: ["35 : 21", "÷ 7: **5 : 3**"] } },
    { ex: { q: "A bag has 24 red, 40 blue and 32 green counters. Write the ratio red : blue : green in its simplest form.", w: ["24 : 40 : 32", "÷ 8: **3 : 5 : 4**"] } },
    { ex: { q: "A park has 72 trees: 40 oak, 20 pine and the rest beech. Write the ratio oak : pine : beech in its simplest form.", w: ["Beech: 72 − 40 − 20 = 12", "40 : 20 : 12", "÷ 4: **10 : 5 : 3**"] } },
    { h: "Decimals" },
    { ex: { q: "Paint is mixed from 1.5 litres of red, 2.5 litres of white and 0.5 litres of black. Write the ratio in its simplest form.", w: ["× 2 to remove the decimals: 3 : 5 : 1", "**3 : 5 : 1**"] } },
    { tip: "Keep the order of the question. Keep dividing until there is no common factor left: 12 : 18 is 2 : 3, not 6 : 9." }
  ],
  sheet: {
    title: "Writing and Simplifying Ratios",
    intro: "Write each ratio in the order asked, then simplify fully.",
    toolkit: ["Divide all parts by the highest common factor", "Decimals: multiply all parts by 10 (or 2, 4, …) first"],
    sections: [
      { name: "Section A – Fluency", note: "Fully simplify.", cols: true, qs: [
        { q: "4 : 12", a: "1 : 3" },
        { q: "10 : 25", a: "2 : 5" },
        { q: "18 : 24", a: "3 : 4" },
        { q: "32 : 20", a: "8 : 5" },
        { q: "14 : 35", a: "2 : 5" },
        { q: "6 : 9 : 15", a: "2 : 3 : 5" },
        { q: "2.5 : 4", a: "5 : 8", w: ["× 2: 5 : 8"] },
        { q: "0.6 : 1.5", a: "2 : 5", w: ["× 10: 6 : 15"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Ratio", "Highest common factor", "Simplest form"], rows: [
        { cells: ["45 : 30", null, null], ans: [null, "15", "3 : 2"] },
        { cells: ["28 : 42", null, null], ans: [null, "14", "2 : 3"] },
        { cells: ["36 : 60", null, null], ans: [null, "12", "3 : 5"] },
        { cells: ["24 : 16 : 40", null, null], ans: [null, "8", "3 : 2 : 5"] },
        { cells: ["50 : 75 : 25", null, null], ans: [null, "25", "2 : 3 : 1"] }
      ] } },
      { name: "Section C – Writing ratios", qs: [
        { q: "Write the ratio of filled to empty counters in its simplest form.", svg: counters(6, 9, "6 filled counters and 9 empty counters."), a: "2 : 3", w: ["6 : 9"] },
        { q: "Write the ratio of shaded to unshaded squares in its simplest form.", svg: shaded(4, 5, 6, "A 4 by 5 grid with 6 squares shaded."), a: "3 : 7", w: ["6 : 14"] },
        { q: "A class has 12 boys and 18 girls. Write the ratio of girls to boys in its simplest form.", a: "3 : 2", w: ["18 : 12"] },
        { q: "A bag has 28 blue, 42 green and 35 red sweets. Write blue : green : red in its simplest form.", a: "4 : 6 : 5", w: ["÷ 7"] }
      ] },
      { name: "Section D – Harder ratios", qs: [
        { q: "A garden has 60 flowers: 24 tulips, 15 roses and the rest daisies. Write tulips : roses : daisies in its simplest form.", a: "8 : 5 : 7", w: ["Daisies: 60 − 24 − 15 = 21", "24 : 15 : 21, ÷ 3"] },
        { q: "A recipe uses 1.2 kg of flour, 0.8 kg of sugar and 0.4 kg of butter. Write flour : sugar : butter in its simplest form.", a: "3 : 2 : 1", w: ["× 10: 12 : 8 : 4", "÷ 4"] },
        { q: "Write 50 cm : 2 m in its simplest form.", a: "1 : 4", w: ["Same units: 50 cm : 200 cm"] },
        { q: "Write a ratio equivalent to 2 : 5 where the first number is 14.", a: "14 : 35", w: ["× 7"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Simplify 12 : 18.", lines: ["÷ 2: 6 : 9"], a: "2 : 3", w: ["6 and 9 still have a common factor of 3", "Divide by 6 (the HCF)"] },
        { q: "There are 5 red and 8 blue pens. Write the ratio of red to blue.", lines: ["8 : 5"], a: "5 : 8", w: ["The order must match the question: red first"] }
      ] }
    ],
    ext: { qs: [
      { q: "The angles of this triangle are 40°, 60° and 80°. Write the ratio of the angles in its simplest form.", svg: (() => { const P = [[40, 160], [270, 160], [110, 30]]; return svg(320, 180, poly(P, { fill: "#fff" }) + t(78, 146, "40°", { size: 15 }) + t(225, 148, "60°", { size: 15 }) + t(112, 58, "80°", { size: 15 }), "A triangle with angles 40, 60 and 80 degrees.", 320); })(), a: "2 : 3 : 4", w: ["40 : 60 : 80, ÷ 20"] },
      { q: "A rectangle is 12 cm long and 8 cm wide. Write the ratio length : width : perimeter in its simplest form.", a: "3 : 2 : 10", w: ["Perimeter = 12 + 8 + 12 + 8 = 40 cm", "12 : 8 : 40, ÷ 4"] },
      { q: "Write 0.75 : 1.25 : 2 in its simplest form.", a: "3 : 5 : 8", w: ["× 4: 3 : 5 : 8"] },
      { q: "Bag A has 15 red and 25 blue beads. Bag B has 12 red and 20 blue beads. Show that the ratio of red to blue is the same in both bags.", svg: cards([{ title: "Bag A", lines: ["15 red", "25 blue"] }, { title: "Bag B", lines: ["12 red", "20 blue"] }], {}, "Bag A: 15 red, 25 blue. Bag B: 12 red, 20 blue."), a: "Both are 3 : 5", w: ["A: 15 : 25, ÷ 5", "B: 12 : 20, ÷ 4"] }
    ] }
  }
};

NOTES.M543 = {
  notes: [
    { h: "The form 1 : n" },
    { p: "To write a ratio in the form **1 : n**, divide both parts by the **first** part. n can be a decimal." },
    { ex: { q: "Write 5 : 30, 8 : 12 and 25 : 20 in the form 1 : n.", w: ["÷ 5: **1 : 6**", "÷ 8: **1 : 1.5**", "÷ 25: **1 : 0.8**"] } },
    { ex: { q: "A shop sold 64 apples and 40 pears. Write the ratio of apples to pears in the form 1 : n.", w: ["64 : 40", "÷ 64: **1 : 0.625**"] } },
    { h: "The form n : 1" },
    { p: "For **n : 1**, divide both parts by the **second** part." },
    { ex: { q: "The ratio of silver to red cars is 157 : 42. Write it in the form n : 1, to 2 d.p.", w: ["157 ÷ 42 = 3.738…", "**3.74 : 1**"] } },
    { ex: { q: "Write 9 : 17 : 25 in the form 1 : m : n, to 2 d.p.", w: ["17 ÷ 9 = 1.888…, 25 ÷ 9 = 2.777…", "**1 : 1.89 : 2.78**"] } },
    { h: "Comparing ratios" },
    { p: "Writing ratios in the form 1 : n makes them easy to compare." },
    { svg: tbl([["Shelf", "A", "B", "C"], ["Fiction", "12", "20", "15"], ["Non-fiction", "18", "26", "24"]], "Books on three shelves. A: 12 fiction, 18 non-fiction. B: 20 fiction, 26 non-fiction. C: 15 fiction, 24 non-fiction.", 80) },
    { ex: { q: "Put the shelves in order of the proportion of non-fiction books, smallest first.", w: ["A: 12 : 18 = 1 : 1.5", "B: 20 : 26 = 1 : 1.3", "C: 15 : 24 = 1 : 1.6", "**B, A, C**"] } },
    { tip: "Divide by the part that must become 1. For 15 : 6 in the form 1 : n, divide by 15 to get 1 : 0.4." }
  ],
  sheet: {
    title: "Ratios in the Form 1 : n",
    intro: "Divide by the part that must become 1.",
    toolkit: ["1 : n: divide both parts by the first part", "n : 1: divide both parts by the second part"],
    sections: [
      { name: "Section A – Fluency", note: "Write in the form 1 : n.", cols: true, qs: [
        { q: "4 : 12", a: "1 : 3" },
        { q: "6 : 42", a: "1 : 7" },
        { q: "10 : 15", a: "1 : 1.5" },
        { q: "4 : 10", a: "1 : 2.5" },
        { q: "20 : 16", a: "1 : 0.8" },
        { q: "8 : 2", a: "1 : 0.25" },
        { q: "25 : 30", a: "1 : 1.2" },
        { q: "40 : 26", a: "1 : 0.65" }
      ] },
      { name: "Section B – Complete the table", note: "Give decimals to 2 d.p.", table: { head: ["Ratio", "Write in the form", "Answer"], rows: [
        { cells: ["23 : 9", "n : 1", null], ans: [null, null, "2.56 : 1"] },
        { cells: ["7 : 19", "1 : n", null], ans: [null, null, "1 : 2.71"] },
        { cells: ["48 : 13", "n : 1", null], ans: [null, null, "3.69 : 1"] },
        { cells: ["6 : 11 : 20", "1 : m : n", null], ans: [null, null, "1 : 1.83 : 3.33"] },
        { cells: ["12 : 5 : 31", "1 : m : n", null], ans: [null, null, "1 : 0.42 : 2.58"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "A bakery sold 80 cakes and 52 pies. Write the ratio of cakes to pies in the form 1 : n.", a: "1 : 0.65" },
        { q: "A school has 360 students and 24 teachers. Write the ratio of students to teachers in the form n : 1.", a: "15 : 1" },
        { q: "A recipe uses 250 g of flour and 175 g of sugar. Write flour : sugar in the form 1 : n.", a: "1 : 0.7" },
        { q: "Mortar is made from 3 buckets of cement and 7.5 buckets of sand. Write cement : sand in the form 1 : n.", a: "1 : 2.5" }
      ] },
      { name: "Section D – Comparing", qs: [
        { q: "The table shows the boys and girls in three classes. Which class has the greatest proportion of girls?", svg: tbl([["Class", "A", "B", "C"], ["Boys", "12", "14", "10"], ["Girls", "15", "16", "14"]], "Class A: 12 boys, 15 girls. Class B: 14 boys, 16 girls. Class C: 10 boys, 14 girls.", 80), a: "Class C", w: ["A: 1 : 1.25", "B: 1 : 1.14", "C: 1 : 1.4"] },
        { q: "Drink A is 50 ml of squash to 400 ml of water. Drink B is 35 ml of squash to 245 ml of water. Which drink is stronger?", a: "Drink B", w: ["A: 1 : 8", "B: 1 : 7, so less water for each ml of squash"] },
        { q: "Write 1 : 0.4 in the form n : 1.", a: "2.5 : 1", w: ["÷ 0.4"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 8 : 20 in the form 1 : n.", lines: ["8 − 7 = 1 and 20 − 7 = 13", "1 : 13"], a: "1 : 2.5", w: ["Subtracting does not keep the ratio the same", "Divide both parts by 8"] },
        { q: "Write 15 : 6 in the form 1 : n.", lines: ["15 ÷ 6 = 2.5", "1 : 2.5"], a: "1 : 0.4", w: ["Both parts must be divided by 15: 6 ÷ 15 = 0.4"] }
      ] }
    ],
    ext: { qs: [
      { q: "Three paint mixes use blue and white paint. The mix with the most blue for each litre of white is the darkest. Which mix is darkest?", svg: cards([{ title: "Mix A", lines: ["3 l blue", "5 l white"] }, { title: "Mix B", lines: ["2 l blue", "3.5 l white"] }, { title: "Mix C", lines: ["4 l blue", "6.6 l white"] }], { bw: 140 }, "Mix A: 3 litres blue, 5 litres white. Mix B: 2 litres blue, 3.5 litres white. Mix C: 4 litres blue, 6.6 litres white."), a: "Mix C", w: ["A: 1 : 1.67", "B: 1 : 1.75", "C: 1 : 1.65, the least white for each litre of blue"] },
      { q: "Write the ratio of the sides of this triangle in the form 1 : m : n, to 2 d.p.", svg: tri(["12.9 cm", "9.6 cm", "6 cm"], "A triangle with sides 6 cm, 9.6 cm and 12.9 cm."), a: "1 : 1.6 : 2.15", w: ["÷ 6: 6 : 9.6 : 12.9"] },
      { q: "Sam says 7 : 4 is the same as 1 : 0.6. Is he right? Explain.", a: "No, it is 1 : 0.57", w: ["4 ÷ 7 = 0.571…", "1 : 0.6 would be 7 : 4.2"] },
      { q: "A map uses 2.5 cm for every 10 km. Write this as cm : km in the form 1 : n, then find how many km 7 cm represents.", a: "1 : 4; 28 km", w: ["÷ 2.5: 1 cm : 4 km", "7 × 4"] }
    ] }
  }
};

NOTES.M267 = {
  notes: [
    { h: "Ratios and fractions" },
    { svg: shaded(2, 6, 7, "A 2 by 6 grid with 7 squares shaded."), cap: "7 out of 12 squares are shaded: {7/12}. Shaded : unshaded = 7 : 5." },
    { p: "A ratio compares **part to part**. A fraction compares **part to whole**. Add the parts of the ratio to get the whole." },
    { ex: { q: "The ratio of hardback to paperback books is 4 : 9. What fraction of the books are hardback?", w: ["Total parts: 4 + 9 = 13", "**{4/13}**"] } },
    { ex: { q: "{3/8} of the animals in a shop are cats and the rest are dogs. What is the ratio of cats to dogs?", w: ["Cats 3 parts, dogs 8 − 3 = 5 parts", "**3 : 5**"] } },
    { h: "Ratios and percentages" },
    { ex: { q: "Ana and Ben share some sweets in the ratio 3 : 2. What percentage does Ana get?", w: ["Ana gets {3/5}", "{3/5} = **60%**"] } },
    { ex: { q: "15% of a drink is lime juice and the rest is lemonade. Write lime : lemonade in its simplest form.", w: ["15 : 85", "÷ 5: **3 : 17**"] } },
    { ex: { q: "Students chose football, tennis or swimming in the ratio 2 : 5 : 13. What percentage chose tennis?", w: ["Total parts: 20", "{5/20} = {1/4} = **25%**"] } },
    { ex: { q: "{3/10} of the cars are red, 45% are blue and the rest are green. Write red : blue : green in its simplest form.", w: ["Red 30%, blue 45%, green 100 − 30 − 45 = 25%", "30 : 45 : 25", "÷ 5: **6 : 9 : 5**"] } },
    { tip: "For 3 : 5 the fraction is {3/8}, not {3/5}. Always add the parts to find the whole." }
  ],
  sheet: {
    title: "Ratios, Fractions and Percentages",
    intro: "Add the parts of the ratio to find the whole.",
    toolkit: ["a : b: the first part is {a/a + b} of the whole", "Percentage to ratio: write as % : (100 − %) and simplify"],
    sections: [
      { name: "Section A – Fluency", qs: [
        { q: "The ratio A : B is 2 : 3. What fraction is A?", a: "{2/5}" },
        { q: "The ratio A : B is 7 : 4. What fraction is B?", a: "{4/11}" },
        { q: "{1/4} of a class are boys and the rest are girls. Write boys : girls.", a: "1 : 3" },
        { q: "{5/9} of the cars are white and the rest are black. Write white : black.", a: "5 : 4" },
        { q: "The ratio A : B is 1 : 4. What percentage is A?", a: "20%" },
        { q: "40% of the sweets are red and the rest are green. Write red : green in its simplest form.", a: "2 : 3", w: ["40 : 60"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Ratio A : B", "Fraction that is A", "Percentage that is A"], rows: [
        { cells: ["1 : 1", null, null], ans: [null, "{1/2}", "50%"] },
        { cells: ["3 : 1", null, null], ans: [null, "{3/4}", "75%"] },
        { cells: ["2 : 3", null, null], ans: [null, "{2/5}", "40%"] },
        { cells: ["9 : 11", null, null], ans: [null, "{9/20}", "45%"] },
        { cells: [null, "{7/10}", null], ans: ["7 : 3", null, "70%"] },
        { cells: [null, null, "35%"], ans: ["7 : 13", "{7/20}", null] }
      ] } },
      { name: "Section C – Applying it", qs: [
        { q: "a) What fraction of the shape is shaded? b) Write the ratio of shaded to unshaded squares.", svg: shaded(3, 4, 5, "A 3 by 4 grid with 5 squares shaded."), a: "a) {5/12}   b) 5 : 7" },
        { q: "{2/7} of the animals in a pet shop are hamsters. The rest are gerbils. Write the ratio of hamsters to gerbils.", a: "2 : 5" },
        { q: "Ali and Ben share some pencils in the ratio 7 : 13. What percentage does Ali get?", a: "35%", w: ["{7/20} = {35/100}"] },
        { q: "64% of a drink is orange juice. The rest is lemonade. Write orange : lemonade in its simplest form.", a: "16 : 9", w: ["64 : 36, ÷ 4"] }
      ] },
      { name: "Section D – Three-part ratios", qs: [
        { q: "Students chose football, tennis or swimming in the ratio 9 : 4 : 7. What percentage chose tennis?", a: "20%", w: ["Total parts: 20", "{4/20} = {1/5}"] },
        { q: "{1/4} of the cars in a car park are red, 35% are blue and the rest are green. Write red : blue : green in its simplest form.", a: "5 : 7 : 8", w: ["25 : 35 : 40, ÷ 5"] },
        { q: "The bar is split in the ratio A : B : C. What percentage is C?", svg: segBar([{ v: 3, lab: "A", fill: SH }, { v: 5, lab: "B" }, { v: 2, lab: "C" }].flatMap(p => Array.from({ length: p.v }, (_, i) => ({ v: 1, lab: i === 0 ? p.lab : "", fill: p.fill }))), { w: 400 }, "A bar of 10 equal parts: 3 parts A, 5 parts B, 2 parts C."), a: "20%", w: ["Ratio 3 : 5 : 2, total 10 parts", "{2/10}"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Red : blue = 3 : 5. What fraction is red?", lines: ["{3/5}"], a: "{3/8}", w: ["The whole is 3 + 5 = 8 parts, not 5"] },
        { q: "40% are boys. Write boys : girls.", lines: ["40 : 100 = 2 : 5"], a: "2 : 3", w: ["100 is everyone, not the girls. Girls are 60%", "40 : 60"] }
      ] }
    ],
    ext: { qs: [
      { q: "The pie chart shows how students travel to school. Write bus : car : walk in its simplest form. What percentage walk? Give your answer to 1 d.p.", svg: pieLab([{ deg: 90, lab: "Bus\n90°" }, { deg: 150, lab: "Walk\n150°" }, { deg: 120, lab: "Car\n120°" }], {}, "A pie chart: bus 90 degrees, walk 150 degrees, car 120 degrees."), a: "3 : 4 : 5; 41.7%", w: ["90 : 120 : 150, ÷ 30", "{150/360} = 0.4166…"] },
      { q: "{2/5} of the cars in a car park are red, 46% are blue and the rest are green. Write red : blue : green in its simplest form.", a: "20 : 23 : 7", w: ["40 : 46 : 14, ÷ 2"] },
      { q: "Show that the ratio 3 : 5 means the first part is 37.5% of the whole.", a: "{3/8} = 37.5%", w: ["3 + 5 = 8 parts", "3 ÷ 8 = 0.375"] },
      { q: "In bag A the ratio of red to blue beads is 2 : 3. In bag B, 45% of the beads are red. Which bag has the greater proportion of red beads?", a: "Bag B", w: ["Bag A: {2/5} = 40% red", "Bag B: 45% red"] }
    ] }
  }
};

NOTES.M801 = {
  notes: [
    { h: "Using equivalent ratios" },
    { p: "Multiply (or divide) every part of the ratio by the same number to match the amount you know." },
    { ex: { q: "The ratio of rulers to pens is 1 : 5. There are 4 rulers. How many pens are there?", w: ["1 : 5 × 4 = 4 : 20", "**20 pens**"] } },
    { svg: bars([["T-shirts", 7, "56"], ["Jumpers", 4, "?"]], { label: "Bar model: T-shirts 7 parts totalling 56, jumpers 4 parts." }), cap: "7 parts = 56, so 1 part = 8. Jumpers: 4 × 8 = 32." },
    { ex: { q: "The ratio of T-shirts to jumpers is 7 : 4. There are 56 T-shirts. How many jumpers are there?", w: ["7 parts = 56, so 1 part = 56 ÷ 7 = 8", "4 parts = 4 × 8 = **32 jumpers**"] } },
    { ex: { q: "There are 9 swans on a lake. The rest of the birds are ducks. Swans : ducks = 1 : 6. How many birds are there in total?", w: ["Ducks: 9 × 6 = 54", "Total: 9 + 54 = **63**"] } },
    { ex: { q: "Fish : frogs : eels = 5 : 2 : 6. There are 18 frogs. How many fish and eels are there?", w: ["2 parts = 18, so 1 part = 9", "Fish: 5 × 9 = **45**, eels: 6 × 9 = **54**"] } },
    { ex: { q: "The sides of a triangle are in the ratio 3 : 4 : 5. The shortest side is 12 cm. Find the perimeter.", w: ["3 parts = 12, so 1 part = 4", "Sides 12, 16 and 20 cm", "Perimeter = **48 cm**"] } },
    { tip: "Find one part first by dividing by the matching number in the ratio. Do not add the same number to every part." }
  ],
  sheet: {
    title: "Using Equivalent Ratios",
    intro: "Find the value of one part, then multiply.",
    toolkit: ["1 part = known amount ÷ its number in the ratio", "Then multiply by the other numbers in the ratio"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "Cats : dogs = 1 : 3. There are 5 cats. How many dogs?", a: "15" },
        { q: "Red : blue = 2 : 5. There are 8 red. How many blue?", a: "20", w: ["1 part = 4"] },
        { q: "Boys : girls = 4 : 3. There are 12 girls. How many boys?", a: "16", w: ["1 part = 4"] },
        { q: "Sugar : flour = 3 : 8. There is 24 g of sugar. How much flour?", a: "64 g", w: ["1 part = 8 g"] },
        { q: "Squash : water = 1 : 6. There is 300 ml of water. How much squash?", a: "50 ml" },
        { q: "Adults : children = 5 : 9. There are 45 children. How many adults?", a: "25", w: ["1 part = 5"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Ratio A : B", "A", "B", "Total"], rows: [
        { cells: ["2 : 3", "10", null, null], ans: [null, null, "15", "25"] },
        { cells: ["5 : 4", null, "28", null], ans: [null, "35", null, "63"] },
        { cells: ["3 : 8", "21", null, null], ans: [null, null, "56", "77"] },
        { cells: ["1 : 7", null, null, "48"], ans: [null, "6", "42", null] },
        { cells: ["4 : 1", null, "13", null], ans: [null, "52", null, "65"] }
      ] } },
      { name: "Section C – Applying it", qs: [
        { q: "Apples : oranges = 3 : 5. There are 24 apples. How many oranges are there? How many pieces of fruit altogether?", svg: bars([["Apples", 3, "24"], ["Oranges", 5, "?"]], { label: "Bar model: apples 3 parts totalling 24, oranges 5 parts." }), a: "40 oranges, 64 altogether", w: ["1 part = 8"] },
        { q: "There are 6 swans on a lake. The rest of the birds are ducks. Swans : ducks = 1 : 5. How many birds are there in total?", a: "36", w: ["Ducks: 30"] },
        { q: "Rabbits : mice : sheep = 4 : 7 : 2. There are 14 sheep. How many rabbits and how many mice are there?", a: "28 rabbits, 49 mice", w: ["1 part = 7"] },
        { q: "Flour : butter : sugar = 6 : 3 : 2. A baker uses 150 g of butter. How much flour and sugar are needed?", a: "300 g flour, 100 g sugar", w: ["1 part = 50 g"] }
      ] },
      { name: "Section D – Shapes and harder problems", qs: [
        { q: "The sides of this triangle are in the ratio 2 : 3 : 4. The longest side is 36 cm. Find the perimeter.", svg: tri(["4 parts", "3 parts", "2 parts"], "A triangle with sides in the ratio 2 to 3 to 4."), a: "81 cm", w: ["4 parts = 36, 1 part = 9", "18 + 27 + 36"] },
        { q: "A rectangle has length : width = 5 : 2. Its width is 14 cm. Find its perimeter.", a: "98 cm", w: ["1 part = 7, length = 35 cm", "35 + 14 + 35 + 14"] },
        { q: "Boys : girls = 3 : 5. There are 18 more girls than boys. How many students are there altogether?", a: "72", w: ["Difference: 2 parts = 18, so 1 part = 9", "8 parts = 72"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Cats : dogs = 2 : 5. There are 10 cats. How many dogs?", lines: ["2 + 8 = 10, so 5 + 8 = 13 dogs"], a: "25", w: ["Ratios scale by multiplying, not adding", "2 × 5 = 10, so 5 × 5 = 25"] },
        { q: "A triangle's sides are in the ratio 2 : 3 : 4. The shortest side is 10 cm. Find the perimeter.", lines: ["2 + 3 + 4 = 9", "10 × 9 = 90 cm"], a: "45 cm", w: ["10 cm is 2 parts, so 1 part = 5 cm", "9 × 5"] }
      ] }
    ],
    ext: { qs: [
      { q: "A rectangle has length : width = 7 : 3. Its width is 12 cm. Find its area.", a: "336 cm²", w: ["1 part = 4, length = 28 cm", "28 × 12"] },
      { q: "Sam and Tom have money in the ratio 5 : 3. Sam gives Tom £10, and now they have the same amount. How much did Sam have at the start?", a: "£50", w: ["Difference: 2 parts = £20, so 1 part = £10", "Sam: 5 × 10"] },
      { q: "A : B : C = 2 : 5 : 8. C is 42 more than A. Find the total.", a: "105", w: ["8 − 2 = 6 parts = 42, so 1 part = 7", "15 parts × 7"] },
      { q: "a : b = 2 : 3 and b : c = 4 : 5. Write a : b : c in its simplest form.", a: "8 : 12 : 15", w: ["Make b the same: a : b = 8 : 12 and b : c = 12 : 15"] }
    ] }
  }
};

NOTES.M525 = {
  notes: [
    { h: "Sharing in a ratio" },
    { steps: ["Add the parts of the ratio to find the total number of parts.", "Divide the amount by the total parts to find 1 part.", "Multiply 1 part by each number in the ratio."] },
    { svg: bars([["Ella", 5, "£20"], ["Finn", 4, "£16"]], { val: "£4", label: "Bar model: Ella 5 parts, Finn 4 parts, each part £4." }), cap: "£36 shared 5 : 4: 9 parts, so each part is £4." },
    { ex: { q: "Ella and Finn share £36 in the ratio 5 : 4. How much do they each get?", w: ["5 + 4 = 9 parts", "1 part = 36 ÷ 9 = £4", "Ella: 5 × 4 = **£20**, Finn: 4 × 4 = **£16**"] } },
    { ex: { q: "Salad dressing is vinegar and oil in the ratio 3 : 7. How much vinegar is in 800 ml of dressing?", w: ["10 parts = 800 ml, 1 part = 80 ml", "Vinegar: 3 × 80 = **240 ml**"] } },
    { ex: { q: "Granola is oats, raisins and nuts in the ratio 5 : 2 : 3. How much of each is needed for 400 g?", w: ["10 parts, 1 part = 40 g", "Oats **200 g**, raisins **80 g**, nuts **120 g**"] } },
    { ex: { q: "Ava, Ben and Cal share 90 stickers in the ratio 5 : 3 : 2. How many more stickers does Ava get than Cal?", w: ["10 parts, 1 part = 9", "Ava has 3 more parts than Cal: 3 × 9 = **27**"] } },
    { tip: "Check the shares add up to the total: £20 + £16 = £36." }
  ],
  sheet: {
    title: "Sharing in a Ratio",
    intro: "Add the parts, find one part, then multiply.",
    toolkit: ["1 part = total ÷ (sum of the parts)", "Each share = 1 part × its number in the ratio"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "Share £20 in the ratio 3 : 2", a: "£12 and £8" },
        { q: "Share £45 in the ratio 4 : 5", a: "£20 and £25" },
        { q: "Share 60 sweets in the ratio 1 : 5", a: "10 and 50" },
        { q: "Share £72 in the ratio 5 : 3", a: "£45 and £27" },
        { q: "Share 84 in the ratio 2 : 5", a: "24 and 60" },
        { q: "Share £100 in the ratio 3 : 1 : 1", a: "£60, £20 and £20" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Amount", "Ratio", "Value of 1 part", "Each share"], rows: [
        { cells: ["£56", "3 : 4", null, null], ans: [null, null, "£8", "£24 and £32"] },
        { cells: ["£90", "7 : 2", null, null], ans: [null, null, "£10", "£70 and £20"] },
        { cells: ["600 ml", "1 : 2 : 3", null, null], ans: [null, null, "100 ml", "100, 200 and 300 ml"] },
        { cells: ["£1.20", "1 : 3", null, null], ans: [null, null, "30p", "30p and 90p"] },
        { cells: ["450 g", "4 : 5 : 6", null, null], ans: [null, null, "30 g", "120, 150 and 180 g"] }
      ] } },
      { name: "Section C – Recipes and mixtures", qs: [
        { q: "Squash and water are mixed in the ratio 1 : 4. How much squash is in 1500 ml of drink?", a: "300 ml", w: ["5 parts = 1500 ml"] },
        { q: "Dressing is oil and lemon juice in the ratio 7 : 3. How much lemon juice is in 750 ml of dressing?", a: "225 ml", w: ["1 part = 75 ml"] },
        { q: "Granola is oats, raisins and seeds in the ratio 6 : 3 : 1. How much of each is in 500 g?", a: "300 g oats, 150 g raisins, 50 g seeds", w: ["1 part = 50 g"] },
        { q: "Concrete is cement, sand and gravel in the ratio 1 : 2 : 4. How much of each is in 140 kg of concrete?", svg: cards([{ title: "Concrete", lines: ["cement : sand : gravel", "1 : 2 : 4"] }], { bw: 230 }, "Concrete: cement to sand to gravel is 1 to 2 to 4."), a: "20 kg, 40 kg and 80 kg", w: ["7 parts, 1 part = 20 kg"] }
      ] },
      { name: "Section D – Problem solving", qs: [
        { q: "Amy, Ben and Cal share 96 games in the ratio 5 : 2 : 1. How many more games does Amy get than Cal?", a: "48", w: ["1 part = 12", "4 more parts: 4 × 12"] },
        { q: "The angles in a triangle are in the ratio 1 : 2 : 3. Find each angle.", a: "30°, 60° and 90°", w: ["Angles add up to 180°: 6 parts, 1 part = 30°"] },
        { q: "Ali, Ben and Cara share £60 in the ratio 2 : 3 : 5. Cara gives half of her share to Ali. How much does Ali have now?", a: "£27", w: ["1 part = £6: Ali £12, Ben £18, Cara £30", "12 + 15"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Share £40 in the ratio 3 : 5.", lines: ["40 ÷ 3 = 13.33", "40 ÷ 5 = 8"], a: "£15 and £25", w: ["Add the parts first: 8 parts, so 1 part = £5"] },
        { q: "Share £30 in the ratio 2 : 1.", lines: ["2 + 1 = 3 parts", "30 ÷ 3 = 10", "They both get £10"], a: "£20 and £10", w: ["£10 is one part. Multiply by 2 and by 1"] }
      ] }
    ],
    ext: { qs: [
      { q: "The perimeter of this rectangle is 48 cm. Length : width = 5 : 3. Find its area.", svg: (() => { const s = `<rect x="40" y="20" width="200" height="120" fill="#fff" stroke="${INK}" stroke-width="2"/>` + t(140, 10, "5 parts", { size: 15 }) + t(32, 80, "3 parts", { size: 15, a: "end" }); return svg(270, 150, s, "A rectangle with length 5 parts and width 3 parts.", 270); })(), a: "135 cm²", w: ["Length + width = 24 cm, 8 parts", "1 part = 3: 15 cm by 9 cm", "15 × 9"] },
      { q: "The angles in a quadrilateral are in the ratio 2 : 3 : 4 : 6. Find the largest angle.", a: "144°", w: ["Angles add up to 360°: 15 parts, 1 part = 24°", "6 × 24"] },
      { q: "Green paint is blue and yellow in the ratio 2 : 3. Jo has 6 litres of blue and 6 litres of yellow. What is the most green paint she can make?", a: "10 litres", w: ["All 6 l of yellow is 3 parts: 1 part = 2 l", "Blue needed: 4 l (she has enough)", "4 + 6"] },
      { q: "Kim and Lee share some money in the ratio 4 : 7. Lee gets £27 more than Kim. How much money was shared?", a: "£99", w: ["3 parts = £27, 1 part = £9", "11 parts × 9"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8R = { counters, shaded, bars, tri };
NOTES.M885.t = [
  ["A class has 13 boys, 9 girls and 4 teachers. What is the ratio of girls to teachers?", "9 : 4", "Write girls first.", ["Girls : teachers = 9 : 4"], { label: "Ratio (like 2 : 3)" }],
  ["Fully simplify 8 : 28.", "2 : 7", "Divide both parts by 4.", ["÷ 4: 2 : 7"], { label: "Ratio (like 2 : 3)" }],
  ["A box has 45 dark chocolates and 30 milk chocolates. Write the ratio of dark to milk in its simplest form.", "3 : 2", "The HCF of 45 and 30 is 15.", ["45 : 30", "÷ 15: 3 : 2"], { label: "Ratio (like 2 : 3)" }],
  ["A tin has 18 red, 30 yellow and 42 green sweets. Write red : yellow : green in its simplest form.", "3 : 5 : 7", "Divide all three by 6.", ["18 : 30 : 42", "÷ 6: 3 : 5 : 7"], { label: "Ratio (like 2 : 3 : 4)" }],
  ["A garden has 60 flowers: 25 roses, 15 tulips and the rest daisies. Write roses : tulips : daisies in its simplest form.", "5 : 3 : 4", "Work out the number of daisies first.", ["Daisies: 60 − 25 − 15 = 20", "25 : 15 : 20", "÷ 5: 5 : 3 : 4"], { label: "Ratio (like 2 : 3 : 4)" }],
  ["A drink is made from 0.5 litres of orange, 1.5 litres of apple and 2 litres of water. Write the ratio in its simplest form.", "1 : 3 : 4", "Multiply by 2 to remove the decimals.", ["× 2: 1 : 3 : 4"], { label: "Ratio (like 2 : 3 : 4)" }]
];
NOTES.M885.g = [["To simplify 12 : 18, divide both parts by their [?highest common factor|HCF], which is [?6].", "12 : 18 in its simplest form is [?2 : 3|2:3]."], null, "6 goes into 12 and 18."];
NOTES.M543.t = [
  ["Write 4 : 10 in the form 1 : n.", "1 : 2.5", "Divide both parts by 4.", ["÷ 4: 1 : 2.5"], { label: "Ratio (like 1 : 3)" }],
  ["A farm has 40 sheep and 26 cows. Write the ratio of sheep to cows in the form 1 : n.", "1 : 0.65", "Divide both parts by 40.", ["40 : 26", "÷ 40: 1 : 0.65"], { label: "Ratio (like 1 : 3)" }],
  ["The ratio of boys to girls in a school is 263 : 79. Write it in the form n : 1, to 2 d.p.", "3.33 : 1", "Divide both parts by 79.", ["263 ÷ 79 = 3.329…", "3.33 : 1"], { label: "Ratio (like 2.5 : 1)" }],
  ["Write 7 : 12 : 20 in the form 1 : m : n, to 2 d.p.", "1 : 1.71 : 2.86", "Divide all three parts by 7.", ["12 ÷ 7 = 1.714…, 20 ÷ 7 = 2.857…", "1 : 1.71 : 2.86"], { label: "Ratio (like 1 : 2 : 3)" }],
  ["The table shows fiction and non-fiction books. Put the shelves in order of the proportion of non-fiction books, smallest first.", "C, A, B|CAB|C A B", "Write each as fiction : non-fiction in the form 1 : n.", ["A: 10 : 14 = 1 : 1.4", "B: 16 : 28 = 1 : 1.75", "C: 20 : 24 = 1 : 1.2", "C, A, B"], { svg: tbl([["Shelf", "A", "B", "C"], ["Fiction", "10", "16", "20"], ["Non-fiction", "14", "28", "24"]], "Books on three shelves. A: 10 fiction, 14 non-fiction. B: 16 fiction, 28 non-fiction. C: 20 fiction, 24 non-fiction.", 80), label: "Order (like A, B, C)" }]
];
NOTES.M543.g = [["To write 6 : 15 in the form 1 : n, divide both parts by [?6].", "6 : 15 = 1 : [?2.5]"], null, "The part that becomes 1 is the one you divide by."];
NOTES.M267.t = [
  ["The ratio of red to blue pens is 5 : 6. What fraction of the pens are red?", "5/11", "Add the parts to find the total.", ["Total parts: 5 + 6 = 11", "5/11"]],
  ["{2/7} of the fruit in a bowl are apples and the rest are pears. What is the ratio of apples to pears?", "2 : 5", "Pears are 7 − 2 parts.", ["Apples 2 parts, pears 7 − 2 = 5 parts", "2 : 5"], { label: "Ratio (like 2 : 3)" }],
  ["Jo and Ali share some money in the ratio 7 : 3. What percentage does Jo get?", 70, "Jo gets 7 out of 10 parts.", ["Jo gets {7/10}", "{7/10} = 70%"], { u: "%" }],
  ["35% of a class walk to school and the rest do not. Write walk : do not walk in its simplest form.", "7 : 13", "35 : 65, then simplify.", ["35 : 65", "÷ 5: 7 : 13"], { label: "Ratio (like 2 : 3)" }],
  ["Pets are cats, dogs or fish in the ratio 9 : 7 : 4. What percentage are dogs?", 35, "Total parts: 20.", ["Total parts: 9 + 7 + 4 = 20", "{7/20} = 35%"], { u: "%" }],
  ["{1/5} of the sweets are red, 35% are yellow and the rest are orange. Write red : yellow : orange in its simplest form.", "4 : 7 : 9", "Change {1/5} into a percentage first.", ["Red 20%, yellow 35%, orange 100 − 20 − 35 = 45%", "20 : 35 : 45", "÷ 5: 4 : 7 : 9"], { label: "Ratio (like 2 : 3 : 4)" }]
];
NOTES.M267.g = [["In the ratio 3 : 5 there are [?8] parts altogether.", "So the first part is the fraction [?3/8] of the whole."], null, "Add the parts to find the whole."];
NOTES.M801.t = [
  ["The ratio of cups to plates is 1 : 3. There are 7 cups. How many plates are there?", 21, "Multiply both parts by 7.", ["1 : 3 × 7 = 7 : 21", "21 plates"], { u: "plates" }],
  ["The ratio of cats to dogs is 5 : 3. There are 45 cats. How many dogs are there?", 27, "Find 1 part: 45 ÷ 5.", ["5 parts = 45, so 1 part = 9", "3 parts = 3 × 9 = 27 dogs"], { u: "dogs" }],
  ["There are 8 teachers on a trip. Teachers : students = 1 : 9. How many people are on the trip in total?", 80, "Work out the number of students first.", ["Students: 8 × 9 = 72", "Total: 8 + 72 = 80"], { u: "people" }],
  ["Red : blue : green = 4 : 3 : 7. There are 21 blue beads. How many red and green beads are there?", [["Red", 28], ["Green", 49]], "3 parts = 21, so 1 part = 7.", ["3 parts = 21, so 1 part = 7", "Red: 4 × 7 = 28, green: 7 × 7 = 49"]],
  ["The sides of a triangle are in the ratio 2 : 3 : 4. The longest side is 20 cm. Find the perimeter.", 45, "4 parts = 20 cm.", ["4 parts = 20, so 1 part = 5", "Sides 10, 15 and 20 cm", "Perimeter = 45 cm"], { u: "cm" }]
];
NOTES.M801.g = [["If 4 parts = 28, then 1 part = [?7].", "So 3 parts = [?21]."], null, "Divide by the number of parts."];
NOTES.M525.t = [
  ["Sam and Tia share £42 in the ratio 4 : 3. How much do they each get?", [["Sam", 24, { u: "£" }], ["Tia", 18, { u: "£" }]], "There are 7 parts. Find 1 part.", ["4 + 3 = 7 parts", "1 part = 42 ÷ 7 = £6", "Sam: 4 × 6 = £24, Tia: 3 × 6 = £18"]],
  ["Squash is concentrate and water in the ratio 1 : 4. How much concentrate is in 750 ml of squash?", 150, "5 parts = 750 ml.", ["5 parts = 750 ml, 1 part = 150 ml", "Concentrate: 1 × 150 = 150 ml"], { u: "ml" }],
  ["Cement, sand and gravel are mixed in the ratio 1 : 3 : 4. How much of each is needed for 240 kg?", [["Cement", 30, { u: "kg" }], ["Sand", 90, { u: "kg" }], ["Gravel", 120, { u: "kg" }]], "8 parts = 240 kg.", ["8 parts, 1 part = 30 kg", "Cement 30 kg, sand 90 kg, gravel 120 kg"]],
  ["Dan, Eve and Fay share 72 cards in the ratio 4 : 3 : 1. How many more cards does Dan get than Fay?", 27, "Dan has 3 more parts than Fay.", ["8 parts, 1 part = 9", "Dan has 3 more parts than Fay: 3 × 9 = 27"], { u: "cards" }]
];
NOTES.M525.g = [["To share £30 in the ratio 2 : 3, first add the parts: there are [?5] parts.", "1 part is £[?6], so the shares are £12 and £[?18]."], null, "Divide the total by the number of parts."];
})();
