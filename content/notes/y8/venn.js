// Year 8 Spring: Venn diagrams. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t } = window.D;

const lines = (x, y, v, size) => (Array.isArray(v) ? v : [v]).filter(l => l !== "" && l != null).map((l, i, arr) => t(x, y + (i - (arr.length - 1) / 2) * (size + 5), l, { size, b: true })).join("");
const ring = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#17223b" stroke-width="2"/>`;

// Two-set Venn diagram. v = {a, ab, b, out}: each a string or an array of lines. names = [left, right].
function venn2(v, names, label, o = {}) {
  const size = o.size || 16;
  let s = `<rect x="8" y="8" width="404" height="${v.out != null && [].concat(v.out).join(", ").length > 4 ? 246 : 224}" rx="6" fill="#fff" stroke="#17223b" stroke-width="2"/>` + t(26, 30, "ξ", { size: 18, b: true });
  s += ring(160, 128, 90) + ring(260, 128, 90);
  s += t(104, 26, names[0], { size: 17, b: true }) + t(316, 26, names[1], { size: 17, b: true });
  s += lines(116, 128, v.a, size) + lines(210, 128, v.ab, size) + lines(304, 128, v.b, size);
  if (v.out != null) { const out = [].concat(v.out).join(", "); s += out.length > 4 ? lines(210, 240, out, size) : lines(376, 212, out, size); }
  return svg(420, v.out != null && [].concat(v.out).join(", ").length > 4 ? 262 : 240, s, label, 420).replace('class="dg"', 'class="dg big"');
}

// Three-set Venn diagram. v = {a, b, c, ab, ac, bc, abc, out}.
function venn3(v, names, label, o = {}) {
  const size = o.size || 16;
  let s = `<rect x="8" y="8" width="404" height="324" rx="6" fill="#fff" stroke="#17223b" stroke-width="2"/>` + t(26, 30, "ξ", { size: 18, b: true });
  s += ring(165, 130, 88) + ring(255, 130, 88) + ring(210, 210, 88);
  s += t(96, 40, names[0], { size: 17, b: true }) + t(324, 40, names[1], { size: 17, b: true }) + t(316, 296, names[2], { size: 17, b: true });
  s += lines(130, 108, v.a, size) + lines(290, 108, v.b, size) + lines(210, 262, v.c, size);
  s += lines(210, 96, v.ab, size) + lines(158, 192, v.ac, size) + lines(262, 192, v.bc, size) + lines(210, 160, v.abc, size);
  if (v.out != null) s += lines(50, 306, v.out, size);
  return svg(420, 340, s, label, 420).replace('class="dg"', 'class="dg big"');
}
window.Y8V = { venn2, venn3 };

// Diagrams used below.
const numVenn = venn2({ a: ["2, 4", "8, 10"], ab: ["6", "12"], b: ["3, 9"], out: "1, 5, 7, 11" }, ["A", "B"], "Venn diagram. A only: 2, 4, 8, 10. A and B: 6, 12. B only: 3, 9. Outside: 1, 5, 7, 11.", { outX: 330 });
const sqVenn = venn2({ a: ["1, 9"], ab: ["4", "16"], b: ["2, 6, 8", "10, 12", "14"], out: "3, 5, 7, 11, 13, 15" }, ["A", "B"], "Venn diagram. A only: 1, 9. A and B: 4, 16. B only: 2, 6, 8, 10, 12, 14. Outside: 3, 5, 7, 11, 13, 15.", { outX: 300 });
const blankVenn = venn2({}, ["A", "B"], "An empty Venn diagram with sets A and B.");

NOTES.M829 = {
  notes: [
    { h: "What is a Venn diagram?" },
    { p: "A Venn diagram sorts things into groups called **sets**. The rectangle, ξ, holds everything. Things in both sets go in the **overlap**. Things in neither set go **outside** the circles." },
    { h: "Placing elements" },
    { ex: { q: "ξ = {1, 2, 3, ..., 12}. A = even numbers. B = multiples of 3. Complete the Venn diagram.", w: ["Both even and a multiple of 3: 6, 12 (in the overlap)", "Even only: 2, 4, 8, 10", "Multiple of 3 only: 3, 9", "Neither: 1, 5, 7, 11 (outside)"] } },
    { svg: numVenn, cap: "Fill in the overlap first." },
    { h: "Reading the regions" },
    { list: ["**In A**: everything inside circle A, including the overlap: 2, 4, 6, 8, 10, 12.", "**In A and B**: only the overlap: 6, 12.", "**In A but not B**: A without the overlap: 2, 4, 8, 10.", "**In neither**: outside both circles: 1, 5, 7, 11."] },
    { ex: { q: "Use the Venn diagram. How many numbers are in B? How many are in A but not B?", w: ["B: 3, 6, 9, 12, so **4 numbers**", "A but not B: 2, 4, 8, 10, so **4 numbers**"] } },
    { h: "Frequencies" },
    { p: "Often a Venn diagram shows **how many** are in each region, not the items themselves." },
    { svg: venn2({ a: "14", ab: "6", b: "9", out: "5" }, ["Football", "Tennis"], "Venn diagram. Football only 14, both 6, tennis only 9, neither 5."), cap: "14 play only football, 6 play both, 9 play only tennis, 5 play neither." },
    { ex: { q: "How many play football? How many people are there altogether?", w: ["Football: 14 + 6 = **20**", "Total: 14 + 6 + 9 + 5 = **34**"] } },
    { h: "Three sets" },
    { p: "With three circles, the middle region is in all three sets." },
    { svg: venn3({ a: "7", b: "5", c: "8", ab: "3", ac: "2", bc: "4", abc: "1", out: "6" }, ["Art", "Music", "Drama"], "Three-set Venn diagram. Art only 7, music only 5, drama only 8, art and music only 3, art and drama only 2, music and drama only 4, all three 1, none 6."), cap: "Each number is how many students are in that region." },
    { ex: { q: "How many students do art? How many do exactly two subjects?", w: ["Art: 7 + 3 + 2 + 1 = **13**", "Exactly two: 3 + 2 + 4 = **9**"] } },
    { h: "Worded problems" },
    { steps: ["Start with the overlap.", "Take the overlap away from each set to get the 'only' regions.", "Use the total to find the region outside."] },
    { ex: { q: "40 students were asked if they own a bike or a scooter. 15 own a bike, 6 own both and 3 own neither. How many own a scooter only?", w: ["Bike only: 15 − 6 = 9", "Scooter only: 40 − 3 − 9 − 6 = **22**"] } },
    { tip: "When a question says '18 play football', that includes the people who play both. Take the overlap away before you write it in the circle." }
  ],
  sheet: {
    title: "Venn Diagrams",
    intro: "Fill in the overlap first, then the rest of each circle, then the outside.",
    toolkit: ["Overlap = in both sets     Outside the circles = in neither set", "'Only' regions = the set total − the overlap"],
    sections: [
      { name: "Section A – Fluency", note: "ξ = {1, 2, 3, ..., 16}. A = square numbers. B = even numbers.", svg: sqVenn, cols: 2, qs: [
        { q: "List the numbers in A only.", a: "1, 9" },
        { q: "List the numbers in A and B.", a: "4, 16" },
        { q: "List the numbers in B.", a: "2, 4, 6, 8, 10, 12, 14, 16" },
        { q: "List the numbers in neither set.", a: "3, 5, 7, 11, 13, 15" },
        { q: "How many numbers are in A?", a: "4" },
        { q: "How many are in B but not A?", a: "6" },
        { q: "How many are not in B?", a: "8" },
        { q: "How many are in ξ?", a: "16" }
      ] },
      { name: "Section B – Complete the table", note: "Each row is a Venn diagram showing who plays football and who plays tennis.", table: { head: ["Football only", "Both", "Tennis only", "Neither", "Total"], rows: [
        { cells: ["12", "5", "8", null, "30"], ans: [null, null, null, "5", null] },
        { cells: [null, "7", "10", "4", "35"], ans: ["14", null, null, null, null] },
        { cells: ["9", null, "11", "6", "30"], ans: [null, "4", null, null, null] },
        { cells: ["15", "3", null, "0", "25"], ans: [null, null, "7", null, null] },
        { cells: ["20", "8", "13", "9", null], ans: [null, null, null, null, "50"] }
      ] } },
      { name: "Section C – Frequencies", note: "The Venn diagram shows the pets owned by a group of people.", svg: venn2({ a: "14", ab: "5", b: "11", out: "10" }, ["Cat", "Dog"], "Venn diagram. Cat only 14, both 5, dog only 11, neither 10."), qs: [
        { q: "How many people have a cat?", a: "19", w: ["14 + 5"] },
        { q: "How many people have a dog?", a: "16", w: ["11 + 5"] },
        { q: "How many people are there altogether?", a: "40", w: ["14 + 5 + 11 + 10"] },
        { q: "How many people have only one type of pet?", a: "25", w: ["14 + 11"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "ξ = {1, 2, 3, ..., 20}. A = factors of 20. B = even numbers. Complete the Venn diagram.", svg: blankVenn, a: "A only: 1, 5. Both: 2, 4, 10, 20. B only: 6, 8, 12, 14, 16, 18. Outside: 3, 7, 9, 11, 13, 15, 17, 19", w: ["Factors of 20: 1, 2, 4, 5, 10, 20"] },
        { q: "40 students were asked if they own a bike or a scooter. 15 own a bike, 6 own both and 3 own neither. How many own a scooter only?", a: "22", w: ["Bike only: 15 − 6 = 9", "40 − 3 − 9 − 6 = 22"] },
        { q: "The Venn diagram shows the languages studied by some students. (a) How many study all three? (b) How many study French? (c) How many study exactly two languages? (d) How many students are there altogether?", svg: venn3({ a: "8", b: "5", c: "7", ab: "3", ac: "4", bc: "2", abc: "1", out: "10" }, ["French", "German", "Spanish"], "Three-set Venn diagram. French only 8, German only 5, Spanish only 7, French and German only 3, French and Spanish only 4, German and Spanish only 2, all three 1, none 10."), a: "(a) 1 (b) 16 (c) 9 (d) 40", w: ["(b) 8 + 3 + 4 + 1", "(c) 3 + 4 + 2", "(d) 8 + 5 + 7 + 3 + 4 + 2 + 1 + 10"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "12 people play only football, 4 play football and tennis, and 7 play only tennis. How many play football?", lines: ["12 people play football"], a: "16", w: ["The 4 who play both also play football", "12 + 4 = 16"] },
        { q: "30 people were asked about drinks. 18 drink tea, 14 drink coffee and 5 drink both. How many drink neither?", lines: ["18 + 14 = 32", "32 is more than 30, so the question is wrong"], a: "3", w: ["The 5 who drink both have been counted twice", "Tea only 13, coffee only 9, both 5: 27", "30 − 27 = 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "50 people were asked about food. 28 like pizza, 25 like burgers and 7 like neither. How many like both?", a: "10", w: ["People in a circle: 50 − 7 = 43", "28 + 25 = 53", "53 − 43 = 10 people counted twice"] },
      { q: "60 students were asked which sports they do. Use the Venn diagram. 25 students go running. Find the number who go running only, and the number who do none of the sports.", svg: venn3({ a: "?", b: "10", c: "8", ab: "6", ac: "3", bc: "5", abc: "4", out: "?" }, ["Running", "Swimming", "Cycling"], "Three-set Venn diagram. Running only unknown, swimming only 10, cycling only 8, running and swimming only 6, running and cycling only 3, swimming and cycling only 5, all three 4, none unknown."), a: "Running only 12, none 12", w: ["Running only: 25 − 6 − 3 − 4 = 12", "In circles: 12 + 10 + 8 + 6 + 3 + 5 + 4 = 48", "None: 60 − 48 = 12"] },
      { q: "ξ = {1, 2, 3, ..., 30}. A = multiples of 4. B = multiples of 6. How many numbers are in both sets? How many are in neither?", a: "2 in both, 20 in neither", w: ["A: 4, 8, 12, 16, 20, 24, 28 (7 numbers)", "B: 6, 12, 18, 24, 30 (5 numbers)", "Both: 12 and 24", "In a circle: 7 + 5 − 2 = 10, so neither: 30 − 10 = 20"] },
      { q: "In a Venn diagram, set A has 12 elements, set B has 9 elements and ξ has 25 elements. Find the smallest and the largest possible number of elements outside both circles.", a: "Smallest 4, largest 13", w: ["If B is all inside A: 12 in the circles, 25 − 12 = 13 outside", "If there is no overlap: 21 in the circles, 25 − 21 = 4 outside"] }
    ] }
  }
};

const carVenn = venn2({ a: "18", ab: "7", b: "11", out: "14" }, ["Car", "Bike"], "Venn diagram. Car only 18, both 7, bike only 11, neither 14.");
const mVenn = venn2({ a: ["5, 15"], ab: ["10", "20"], b: ["2, 4, 6, 8", "12, 14", "16, 18"], out: ["1, 3, 7, 9, 11", "13, 17, 19"] }, ["A", "B"], "Venn diagram. A only: 5, 15. A and B: 10, 20. B only: 2, 4, 6, 8, 12, 14, 16, 18. Outside: 1, 3, 7, 9, 11, 13, 17, 19.", { outX: 352 });

NOTES.M419 = {
  notes: [
    { h: "Probability from a Venn diagram" },
    { key: ["Probability = number in the region you want ÷ total number"] },
    { h: "From elements" },
    { svg: venn2({ a: "2", ab: ["3, 5", "7"], b: ["1, 9"], out: "4, 6, 8, 10" }, ["Prime", "Odd"], "Venn diagram. ξ is 1 to 10. Prime only: 2. Prime and odd: 3, 5, 7. Odd only: 1, 9. Outside: 4, 6, 8, 10.", { outX: 340 }), cap: "ξ = {1, 2, ..., 10}. A number is picked at random." },
    { ex: { q: "Find the probability that the number is prime and odd.", w: ["Overlap: 3, 5, 7, so 3 numbers out of 10", "**{3/10}**"] } },
    { ex: { q: "Find the probability that the number is prime.", w: ["2, 3, 5, 7, so 4 numbers out of 10", "{4/10} = **{2/5}**"] } },
    { h: "From frequencies" },
    { svg: venn2({ a: "8", ab: "4", b: "10", out: "8" }, ["Dog", "Cat"], "Venn diagram. Dog only 8, both 4, cat only 10, neither 8."), cap: "The pets owned by 30 students." },
    { ex: { q: "A student is picked at random. Find the probability that they have a dog.", w: ["Dog: 8 + 4 = 12", "{12/30} = **{2/5}**"] } },
    { h: "'Not' probabilities" },
    { ex: { q: "Find the probability that the student does not have a cat.", w: ["Not a cat: 8 + 8 = 16 (dog only and neither)", "{16/30} = **{8/15}**"] } },
    { h: "When the total is not given" },
    { p: "Add up **every** region, including the one outside the circles." },
    { h: "Exactly one set" },
    { ex: { q: "Find the probability that a student has exactly one type of pet.", w: ["Dog only or cat only: 8 + 10 = 18", "{18/30} = **{3/5}**"] } },
    { h: "Three sets" },
    { svg: venn3({ a: "5", b: "6", c: "4", ab: "2", ac: "3", bc: "1", abc: "3", out: "6" }, ["Tea", "Coffee", "Juice"], "Three-set Venn diagram. Tea only 5, coffee only 6, juice only 4, tea and coffee only 2, tea and juice only 3, coffee and juice only 1, all three 3, none 6."), cap: "Drinks chosen by 30 people." },
    { ex: { q: "A person is picked at random. Find the probability they chose all three drinks.", w: ["Total: 5 + 6 + 4 + 2 + 3 + 1 + 3 + 6 = 30", "{3/30} = **{1/10}**"] } },
    { tip: "Always check the total first. Simplify the fraction at the end." }
  ],
  sheet: {
    title: "Probability from Venn Diagrams",
    intro: "Count the region you want, then divide by the total.",
    toolkit: ["Probability = number in the region ÷ total", "Total = add every region, including outside the circles"],
    sections: [
      { name: "Section A – Fluency", note: "ξ = {1, 2, 3, ..., 20}. A = multiples of 5. B = even numbers. A number is picked at random. Find each probability.", svg: mVenn, cols: 2, qs: [
        { q: "P(in A)", a: "{4/20} = {1/5}" },
        { q: "P(in A and B)", a: "{2/20} = {1/10}" },
        { q: "P(in B only)", a: "{8/20} = {2/5}" },
        { q: "P(in neither)", a: "{8/20} = {2/5}" },
        { q: "P(not in A)", a: "{16/20} = {4/5}" },
        { q: "P(in exactly one set)", a: "{10/20} = {1/2}" }
      ] },
      { name: "Section B – Complete the table", note: "The Venn diagram shows who has a car and who has a bike. A person is picked at random.", svg: carVenn, table: { head: ["Event", "Number of people", "Probability"], rows: [
        { cells: ["Has a car", null, null], ans: [null, "25", "{25/50} = {1/2}"] },
        { cells: ["Has a bike", null, null], ans: [null, "18", "{18/50} = {9/25}"] },
        { cells: ["Has both", null, null], ans: [null, "7", "{7/50}"] },
        { cells: ["Has neither", null, null], ans: [null, "14", "{14/50} = {7/25}"] },
        { cells: ["Does not have a bike", null, null], ans: [null, "32", "{32/50} = {16/25}"] }
      ] } },
      { name: "Section C – Three sets", note: "The Venn diagram shows the pets owned by some people. A person is picked at random.", svg: venn3({ a: "6", b: "9", c: "3", ab: "4", ac: "1", bc: "2", abc: "2", out: "5" }, ["Cat", "Dog", "Fish"], "Three-set Venn diagram. Cat only 6, dog only 9, fish only 3, cat and dog only 4, cat and fish only 1, dog and fish only 2, all three 2, none 5."), qs: [
        { q: "How many people are there altogether?", a: "32", w: ["6 + 9 + 3 + 4 + 1 + 2 + 2 + 5"] },
        { q: "Find P(has all three pets).", a: "{2/32} = {1/16}" },
        { q: "Find P(has a dog).", a: "{17/32}", w: ["9 + 4 + 2 + 2 = 17"] },
        { q: "Find P(has exactly one type of pet).", a: "{18/32} = {9/16}", w: ["6 + 9 + 3 = 18"] },
        { q: "Find P(has no pets).", a: "{5/32}" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "The Venn diagram shows who plays football and who plays rugby. Find P(plays rugby) and P(does not play football).", svg: venn2({ a: "13", ab: "5", b: "9", out: "3" }, ["Football", "Rugby"], "Venn diagram. Football only 13, both 5, rugby only 9, neither 3."), a: "P(rugby) = {14/30} = {7/15}, P(not football) = {12/30} = {2/5}", w: ["Total: 13 + 5 + 9 + 3 = 30", "Rugby: 9 + 5 = 14", "Not football: 9 + 3 = 12"] },
        { q: "40 students were asked about two subjects. 22 like maths, 18 like science and 8 like both. A student is picked at random. Find the probability they like neither subject.", a: "{8/40} = {1/5}", w: ["Maths only 14, science only 10, both 8: 32", "Neither: 40 − 32 = 8"] },
        { q: "Using the students in question 18, find the probability that a student likes exactly one subject.", a: "{24/40} = {3/5}", w: ["14 + 10 = 24"] }
      ] },
      { name: "Section E – Spot the mistake", note: "A Venn diagram shows: A only 6, A and B 3, B only 5, neither 6. Explain the mistake, then write the correct answer.", qs: [
        { q: "Find P(A).", lines: ["P(A) = {6/20}"], a: "{9/20}", w: ["The overlap is in A too", "6 + 3 = 9"] },
        { q: "Find P(not B).", lines: ["P(not B) = 1 − {5/20} = {15/20}"], a: "{12/20} = {3/5}", w: ["B is 5 + 3 = 8, not 5", "1 − {8/20} = {12/20}"] }
      ] }
    ],
    ext: { qs: [
      { q: "There are 30 people in this Venn diagram. Find x, then find P(B).", svg: venn2({ a: "x", ab: "4", b: "2x", out: "5" }, ["A", "B"], "Venn diagram. A only x, both 4, B only 2x, neither 5. Total 30."), a: "x = 7, P(B) = {18/30} = {3/5}", w: ["x + 4 + 2x + 5 = 30", "3x = 21", "B: 14 + 4 = 18"] },
      { q: "In a group of 40 people, P(has a sister) = {1/2}, P(has a brother) = {3/8} and P(has neither) = {1/4}. Find P(has a brother and a sister).", a: "{5/40} = {1/8}", w: ["Sister: 20, brother: 15, neither: 10", "In a circle: 40 − 10 = 30", "Both: 20 + 15 − 30 = 5"] },
      { q: "ξ = {1, 2, 3, ..., 24}. A = factors of 24. B = multiples of 4. A number is picked at random. Find P(in A and B) and P(in neither).", a: "P(both) = {4/24} = {1/6}, P(neither) = {14/24} = {7/12}", w: ["A: 1, 2, 3, 4, 6, 8, 12, 24", "B: 4, 8, 12, 16, 20, 24", "Both: 4, 8, 12, 24", "In a circle: 8 + 6 − 4 = 10, neither: 14"] },
      { q: "Use the pets Venn diagram in Section C. A person who has a dog is picked at random. Find the probability that they also have a cat.", a: "{6/17}", w: ["People with a dog: 17", "Dog and cat: 4 + 2 = 6"] }
    ] }
  }
};
NOTES.M829.t = [
  ["ξ = {1, 2, 3, ..., 15}. A = odd numbers. B = multiples of 5. Which numbers go in the overlap of A and B?", { set: "5, 15" }, "Odd numbers that are also multiples of 5.", ["Odd and a multiple of 5: 5, 15"], { label: "Numbers (like 2, 4)" }],
  ["ξ = {1, 2, ..., 16}. A = square numbers. B = even numbers. How many numbers are in B? How many are in A but not B?", [["In B", 8], ["In A but not B", 2]], "B includes the overlap.", ["B: 4, 16, 2, 6, 8, 10, 12, 14, so 8 numbers", "A but not B: 1, 9, so 2 numbers"], { svg: sqVenn }],
  ["How many have a car? How many people are there altogether?", [["Car", 25], ["Altogether", 50]], "Car includes the overlap.", ["Car: 18 + 7 = 25", "Total: 18 + 7 + 11 + 14 = 50"], { svg: carVenn }],
  ["How many students do music? How many do exactly two subjects?", [["Music", 13], ["Exactly two", 8]], "Add every number inside the Music circle.", ["Music: 5 + 2 + 4 + 2 = 13", "Exactly two: 2 + 3 + 3 = 8"], { svg: venn3({ a: "6", b: "5", c: "7", ab: "2", ac: "3", bc: "3", abc: "2", out: "4" }, ["Art", "Music", "Drama"], "Three-set Venn diagram. Art only 6, music only 5, drama only 7, art and music only 2, art and drama only 3, music and drama only 3, all three 2, none 4.") }],
  ["50 people were asked if they own a cat or a dog. 22 own a cat, 8 own both and 5 own neither. How many own a dog only?", 23, "Cat only = 22 − 8.", ["Cat only: 22 − 8 = 14", "Dog only: 50 − 5 − 14 − 8 = 23"]]
];
NOTES.M829.g = [["The [?overlap] of the circles shows things that are in both sets.", "Things in neither set go [?outside] the circles."], ["overlap", "outside", "inside"]];
const petVenn = venn2({ a: "10", ab: "6", b: "9", out: "5" }, ["Dog", "Cat"], "Venn diagram. Dog only 10, both 6, cat only 9, neither 5.");
NOTES.M419.t = [
  ["ξ = {1, 2, ..., 20}. A = multiples of 5, B = even numbers. A number is picked at random. Find the probability that it is a multiple of 5 and even.", "1/10", "Count the numbers in the overlap. There are 20 numbers altogether.", ["Overlap: 10, 20, so 2 out of 20", "{2/20} = {1/10}"], { svg: mVenn }],
  ["Using the same Venn diagram, find the probability that the number is even.", "1/2", "Count every number in B.", ["B: 10, 20, 2, 4, 6, 8, 12, 14, 16, 18: 10 out of 20", "{10/20} = {1/2}"], { svg: mVenn }],
  ["A student is picked at random. Find the probability that they have a cat.", "1/2", "Cat: cat only + both.", ["Cat: 9 + 6 = 15", "{15/30} = {1/2}"], { svg: petVenn }],
  ["Find the probability that the student does not have a dog.", "7/15", "Not a dog: cat only and neither.", ["Not a dog: 9 + 5 = 14", "{14/30} = {7/15}"], { svg: petVenn }],
  ["Find the probability that a student has exactly one type of pet.", "19/30", "Dog only or cat only.", ["Dog only or cat only: 10 + 9 = 19", "{19/30}"], { svg: petVenn }],
  ["A person is picked at random. Find the probability they chose exactly two drinks.", "1/5", "Add the three regions where exactly two circles overlap.", ["Total: 30", "Exactly two: 2 + 3 + 1 = 6", "{6/30} = {1/5}"], { svg: venn3({ a: "5", b: "6", c: "4", ab: "2", ac: "3", bc: "1", abc: "3", out: "6" }, ["Tea", "Coffee", "Juice"], "Three-set Venn diagram. Tea only 5, coffee only 6, juice only 4, tea and coffee only 2, tea and juice only 3, coffee and juice only 1, all three 3, none 6.") }]
];
NOTES.M419.g = [["Probability = number in the region you want ÷ the [?total]."], null, "Check the total first."];
})();
