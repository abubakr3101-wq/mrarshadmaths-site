// Year 8 Spring: Factors, multiples and primes. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { venn2 } = window.Y8V;
const pv = (a, ab, b, n1, n2) => venn2({ a, ab, b }, [n1, n2], `Prime factor Venn diagram for ${n1} and ${n2}. ${n1} only: ${[].concat(a).join(", ")}. Both: ${[].concat(ab).join(", ")}. ${n2} only: ${[].concat(b).join(", ")}.`, { size: 18 });

NOTES.M365 = {
  notes: [
    { h: "HCF and LCM" },
    { list: ["The **HCF** (highest common factor) is the biggest number that divides into both numbers.", "The **LCM** (lowest common multiple) is the smallest number that both numbers divide into."] },
    { p: "For bigger numbers, write each number as a **product of prime factors** first." },
    { key: ["HCF = multiply the primes the numbers share", "LCM = multiply every prime in the Venn diagram"] },
    { h: "One shared prime" },
    { ex: { q: "Find the HCF of 15 and 21.", w: ["15 = 3 × 5", "21 = 3 × 7", "They share 3, so HCF = **3**"] } },
    { ex: { q: "Find the LCM of 15 and 21.", w: ["Use 3 once, and the leftover 5 and 7", "LCM = 3 × 5 × 7 = **105**"] } },
    { h: "From prime factor form" },
    { ex: { q: "A = 2 × 3 × 7 and B = 2 × 5 × 7. Find the HCF and the LCM of A and B.", w: ["Shared: 2 and 7, so HCF = 2 × 7 = **14**", "LCM = 2 × 7 × 3 × 5 = **210**"] } },
    { h: "Using a Venn diagram" },
    { p: "Put the shared primes in the overlap and the others in each circle." },
    { svg: pv("5", ["2, 3"], "7", "30", "42"), cap: "30 = 2 × 3 × 5 and 42 = 2 × 3 × 7." },
    { ex: { q: "Find the HCF and LCM of 30 and 42.", w: ["HCF = overlap: 2 × 3 = **6**", "LCM = everything: 5 × 2 × 3 × 7 = **210**"] } },
    { h: "Repeated primes" },
    { ex: { q: "Find the HCF and LCM of 12 and 20.", w: ["12 = 2 × 2 × 3", "20 = 2 × 2 × 5", "They share 2 × 2, so HCF = **4**", "LCM = 2 × 2 × 3 × 5 = **60**"] } },
    { p: "If a prime appears a different number of times, only share as many as **both** have." },
    { svg: pv("2", ["2, 2", "3"], "3", "24", "36"), cap: "24 = 2 × 2 × 2 × 3 and 36 = 2 × 2 × 3 × 3." },
    { ex: { q: "Find the HCF and LCM of 24 and 36.", w: ["Shared: 2, 2, 3, so HCF = 2 × 2 × 3 = **12**", "LCM = 2 × 2 × 2 × 3 × 3 = **72**"] } },
    { h: "Index form" },
    { p: "For the HCF, take the **lowest** power of each shared prime. For the LCM, take the **highest** power of every prime." },
    { ex: { q: "A = 2³ × 3 × 5² and B = 2² × 3² × 5. Find the HCF and LCM, in index form.", w: ["HCF = 2² × 3 × 5 = **60**", "LCM = 2³ × 3² × 5² = **1800**"] } },
    { tip: "Check: the HCF must divide into both numbers, and both numbers must divide into the LCM." }
  ],
  sheet: {
    title: "HCF and LCM using Prime Factors",
    intro: "Write each number as a product of primes, then compare.",
    toolkit: ["HCF = product of the shared primes (the overlap)", "LCM = product of every prime in the Venn diagram", "Index form: HCF uses the lowest powers, LCM uses the highest powers"],
    sections: [
      { name: "Section A – Fluency", note: "Find the HCF and the LCM of each pair.", cols: true, qs: [
        { q: "10 and 15", a: "HCF 5, LCM 30" },
        { q: "14 and 21", a: "HCF 7, LCM 42" },
        { q: "6 and 15", a: "HCF 3, LCM 30" },
        { q: "22 and 33", a: "HCF 11, LCM 66" },
        { q: "18 and 30", a: "HCF 6, LCM 90" },
        { q: "12 and 18", a: "HCF 6, LCM 36" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Numbers", "First as primes", "Second as primes", "HCF", "LCM"], rows: [
        { cells: ["20 and 30", null, null, null, null], ans: [null, "2 × 2 × 5", "2 × 3 × 5", "10", "60"] },
        { cells: ["28 and 42", null, null, null, null], ans: [null, "2 × 2 × 7", "2 × 3 × 7", "14", "84"] },
        { cells: ["45 and 75", null, null, null, null], ans: [null, "3 × 3 × 5", "3 × 5 × 5", "15", "225"] },
        { cells: ["36 and 48", null, null, null, null], ans: [null, "2 × 2 × 3 × 3", "2 × 2 × 2 × 2 × 3", "12", "144"] }
      ] } },
      { name: "Section C – Venn diagrams", qs: [
        { q: "The Venn diagram shows the prime factors of 60 and 84. Find the HCF and the LCM of 60 and 84.", svg: pv("5", ["2, 2", "3"], "7", "60", "84"), a: "HCF 12, LCM 420", w: ["HCF: 2 × 2 × 3", "LCM: 5 × 2 × 2 × 3 × 7"] },
        { q: "90 = 2 × 3 × 3 × 5 and 126 = 2 × 3 × 3 × 7. Draw a Venn diagram of their prime factors.", a: "90 only: 5. Both: 2, 3, 3. 126 only: 7" },
        { q: "Use your Venn diagram to find the HCF of 90 and 126.", a: "18", w: ["2 × 3 × 3"] },
        { q: "Use your Venn diagram to find the LCM of 90 and 126.", a: "630", w: ["5 × 2 × 3 × 3 × 7"] }
      ] },
      { name: "Section D – Index form and problems", qs: [
        { q: "A = 2³ × 5 and B = 2 × 5². Find the HCF and LCM of A and B.", a: "HCF 10, LCM 200", w: ["HCF: 2 × 5", "LCM: 2³ × 5² = 8 × 25"] },
        { q: "A = 2² × 3³ and B = 2³ × 3 × 7. Find the HCF and LCM of A and B.", a: "HCF 12, LCM 1512", w: ["HCF: 2² × 3", "LCM: 2³ × 3³ × 7 = 8 × 27 × 7"] },
        { q: "A = 3² × 5 × 11 and B = 3 × 5². Find the HCF and LCM of A and B.", a: "HCF 15, LCM 2475", w: ["HCF: 3 × 5", "LCM: 3² × 5² × 11 = 9 × 25 × 11"] },
        { q: "One bus leaves every 12 minutes. Another leaves every 18 minutes. They both leave at 9:00 am. When do they next leave together?", a: "9:36 am", w: ["12 = 2² × 3 and 18 = 2 × 3²", "LCM = 2² × 3² = 36 minutes"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the HCF of 24 and 36.", lines: ["24 = 2 × 2 × 2 × 3", "36 = 2 × 2 × 3 × 3", "They share 2 and 3, so HCF = 6"], a: "12", w: ["They share two 2s, not one", "HCF = 2 × 2 × 3 = 12"] },
        { q: "Find the LCM of 12 and 18.", lines: ["12 × 18 = 216"], a: "36", w: ["216 is a common multiple, but not the lowest", "12 = 2 × 2 × 3, 18 = 2 × 3 × 3", "LCM = 2 × 2 × 3 × 3 = 36"] }
      ] }
    ],
    ext: { qs: [
      { q: "The HCF of two numbers is 6 and their LCM is 72. One of the numbers is 18. Find the other number.", a: "24", w: ["18 = 2 × 3²", "The LCM 72 = 2³ × 3², so the other number needs 2³", "The HCF 6 = 2 × 3, so it has just one 3", "2³ × 3 = 24"] },
      { q: "A floor is 84 cm by 120 cm. It is covered with the largest possible square tiles, with no cutting. How big is each tile, and how many tiles are needed?", a: "12 cm tiles, 70 tiles", w: ["84 = 2² × 3 × 7, 120 = 2³ × 3 × 5", "HCF = 2² × 3 = 12", "84 ÷ 12 = 7 and 120 ÷ 12 = 10", "7 × 10 = 70"] },
      { q: "Find the HCF and LCM of 12, 18 and 30.", a: "HCF 6, LCM 180", w: ["12 = 2² × 3, 18 = 2 × 3², 30 = 2 × 3 × 5", "HCF: 2 × 3", "LCM: 2² × 3² × 5"] },
      { q: "A = 2ⁿ × 3 × 5 and B = 2³ × 3ᵐ. The HCF of A and B is 12 and the LCM is 360. Find n and m.", a: "n = 2, m = 2", w: ["HCF 12 = 2² × 3, so the lower power of 2 is 2, so n = 2", "LCM 360 = 2³ × 3² × 5, so the higher power of 3 is 2, so m = 2"] }
    ] }
  }
};
const HL = (h, l) => [["HCF", h], ["LCM", l]];
NOTES.M365.t = [
  ["Find the HCF of 14 and 35.", 7, "Write each number as a product of primes.", ["14 = 2 × 7", "35 = 5 × 7", "They share 7, so HCF = 7"]],
  ["Find the LCM of 14 and 35.", 70, "Use the shared 7 once, and the leftover 2 and 5.", ["14 = 2 × 7, 35 = 5 × 7", "LCM = 7 × 2 × 5 = 70"]],
  ["A = 2 × 3 × 5 and B = 3 × 5 × 7. Find the HCF and the LCM of A and B.", HL(15, 210), "They share 3 and 5.", ["Shared: 3 and 5, so HCF = 3 × 5 = 15", "LCM = 3 × 5 × 2 × 7 = 210"]],
  ["Find the HCF and LCM of 18 and 30.", HL(6, 90), "18 = 2 × 3 × 3 and 30 = 2 × 3 × 5.", ["HCF = overlap: 2 × 3 = 6", "LCM = everything: 3 × 2 × 3 × 5 = 90"]],
  ["Find the HCF and LCM of 28 and 42.", HL(14, 84), "28 = 2 × 2 × 7 and 42 = 2 × 3 × 7.", ["They share 2 × 7, so HCF = 14", "LCM = 2 × 2 × 3 × 7 = 84"]],
  ["Find the HCF and LCM of 40 and 60.", HL(20, 120), "40 = 2 × 2 × 2 × 5 and 60 = 2 × 2 × 3 × 5.", ["Shared: 2, 2, 5, so HCF = 20", "LCM = 2 × 2 × 2 × 3 × 5 = 120"]],
  ["A = 2² × 3³ × 5 and B = 2³ × 3 × 7. Find the HCF and LCM.", [["HCF", 12, { keys: ["pow"] }], ["LCM", 7560, { keys: ["pow"] }]], "HCF: the lowest power of each shared prime. LCM: the highest power of every prime.", ["HCF = 2² × 3 = 12", "LCM = 2³ × 3³ × 5 × 7 = 7560"]]
];
NOTES.M365.g = [["The HCF is the product of the primes in the [?overlap] of the Venn diagram.", "The LCM is the product of [?every|all the] primes in the Venn diagram."], ["overlap", "every", "outside"]];
})();
