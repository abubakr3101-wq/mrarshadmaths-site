// IGCSE sample lesson, in the same format as the Year 9 lessons.
window.IGCSE = [
{
  id: "quadratics", term: "", unit: "Equations, formulae and identities", strand: "Algebra",
  title: "Solving quadratic equations",
  intro: "A quadratic equation can be written as ax² + bx + c = 0. It usually has two solutions, and there are three ways to find them.",
  topics: [
    { code: "", name: "Factorising",
      text: "Find two numbers that multiply to c and add to b. Use this first when the numbers are friendly.",
      ex: ["x² + 5x + 6 = 0", "(x + 2)(x + 3) = 0", "x = −2 or x = −3"] },
    { code: "", name: "The quadratic formula",
      text: "This works every time, even when the equation won't factorise. It's on the formula sheet, but learn it anyway.",
      ex: ["x = {−b ± √(b² − 4ac)/2a}"] },
    { code: "", name: "Completing the square",
      text: "Halve the number in front of x, square it, and adjust. This also gives you the turning point of the graph.",
      ex: ["x² + 6x + 2 = 0", "(x + 3)² − 9 + 2 = 0", "(x + 3)² = 7", "x = −3 ± √7"] },
    { code: "", name: "Exam tip",
      text: "If the question says 'give your answers to 3 significant figures', it won't factorise. Go straight to the formula.",
      ex: ["Solve x² + 4x − 1 = 0 to 3 s.f.", "Use the formula with a = 1, b = 4, c = −1"] }
  ],
  practice: [
    { q: "Solve x² − 7x + 12 = 0", a: "(x − 3)(x − 4) = 0, so x = 3 or x = 4" },
    { q: "Solve 2x² + x − 6 = 0", a: "(2x − 3)(x + 2) = 0, so x = 1.5 or x = −2" },
    { q: "Solve x² + 4x − 1 = 0. Give your answers to 3 significant figures.", a: "x = (−4 ± √20) ÷ 2 = −2 ± √5, so x = 0.236 or x = −4.24" },
    { q: "Write x² − 8x + 5 in the form (x − a)² − b.", a: "(x − 4)² − 16 + 5 = (x − 4)² − 11" },
    { q: "A rectangle is x cm wide and (x + 3) cm long. Its area is 40 cm². Find x.", a: "x² + 3x − 40 = 0, so (x + 8)(x − 5) = 0. A length can't be negative, so x = 5" }
  ]
}
];
