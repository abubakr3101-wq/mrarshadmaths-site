// Year 8 Accelerated (top set): Mr Arshad's accelerated Year 8 curriculum, term by term.
// Each topic page brings together what the site already has on it, then adds a new Stretch and challenge sheet:
//   learn:  KS3 lessons to read first, as [year, lesson id] (notes, worksheets, tests and practice live there)
//   igcse:  IGCSE grade practice topic ids (each has grade 5 to 9 questions and real past paper questions)
//   subs:   Mr Arshad's subtopics, in his order: [title, ...[year, lesson id, subtopic index]]. Section letters on the
//           stretch sheet match this order (A, B, C, ...). Each link opens that KS3 subtopic's notes.
//   Stretch and challenge sheets live in content/stretch/*.js as STRETCH["<id>"], in the worksheet style.
window.Y8A = [
  // Autumn
  { term: "Autumn", id: "quadratics", title: "Quadratics", learn: [[8, "double-brackets"], [9, "quadratic-equations"], [9, "quadratic-graphs"]], igcse: ["expand", "quadratics"],
    subs: [["Factorising when a = 1", [9, "quadratic-equations", 0], [9, "quadratic-equations", 2]], ["Factorising when a is bigger than 1"], ["Completing the square and finding the turning point", [9, "quadratic-graphs", 1]], ["Quadratic formula"], ["Sketching quadratics", [9, "quadratic-graphs", 2]]] },
  { term: "Autumn", id: "proportion", title: "Proportion", learn: [[7, "proportion-y7"], [8, "ratio-y8"], [9, "proportion"]], igcse: ["proportion"],
    subs: [["Direct and inverse proportion: worded problems", [7, "proportion-y7", 0], [9, "proportion", 0], [9, "proportion", 1]], ["Proportion in equations"], ["Increase and decrease"], ["Graphs of direct and inverse proportion"]] },
  { term: "Autumn", id: "similarity-congruence", title: "Similarity and congruence", learn: [[9, "similarity"], [9, "congruence"]], igcse: ["congruence", "similarity"],
    subs: [["Congruent shapes: what they are and how to spot them", [9, "congruence", 0], [9, "congruence", 1]], ["Length scale factors", [9, "similarity", 0], [9, "similarity", 1]], ["Area and volume scale factors"], ["Length problems with parallel lines"], ["Difference of volumes"]] },
  { term: "Autumn", id: "sequences", title: "Sequences", learn: [[8, "term-to-term"], [8, "position-to-term"]], igcse: ["sequences"],
    subs: [["Linear sequences", [8, "term-to-term", 0], [8, "term-to-term", 1]], ["The nth term and using it", [8, "position-to-term", 0], [8, "position-to-term", 1], [8, "position-to-term", 2]], ["Quadratic sequences"]] },
  { term: "Autumn", id: "equation-of-a-line", title: "Equation of a line", learn: [[8, "midpoints"], [8, "linear-graphs-y8"], [9, "linear-graphs"]], igcse: ["lines", "coords"],
    subs: [["Linear graphs", [8, "linear-graphs-y8", 0], [8, "linear-graphs-y8", 1], [9, "linear-graphs", 2]], ["Finding the gradient", [8, "linear-graphs-y8", 2]], ["Finding the equation of a line from a graph", [9, "linear-graphs", 1]], ["Finding the equation from a point and the gradient"], ["Finding the equation from two points"], ["Parallel lines"], ["Perpendicular lines"], ["Perpendicular bisectors", [8, "midpoints", 0], [8, "midpoints", 1], [9, "constructions", 1]]] },
  { term: "Autumn", id: "averages", title: "Averages and range", learn: [[7, "averages-range"], [7, "collecting-data-y7"], [8, "statistical-diagrams"], [9, "grouped-data"]], igcse: ["averages"],
    subs: [["Mean, median, mode and range from a list", [7, "averages-range", 0], [7, "averages-range", 1], [7, "averages-range", 2], [7, "averages-range", 3]], ["Averages from discrete frequency tables", [7, "collecting-data-y7", 1]], ["Changing means"], ["Finding the values from the mean, median, mode and range"]] },
  // Spring
  { term: "Spring", id: "solving-equations", title: "Solving equations", learn: [], igcse: ["linear"],
    subs: [["Multi-step linear equations"], ["Equations with unknowns on both sides"], ["Equations involving fractions"]] },
  { term: "Spring", id: "algebraic-fractions", title: "Algebraic fractions", learn: [], igcse: ["algfrac"],
    subs: [["Simplifying algebraic fractions"], ["Simplifying by factorising"], ["Adding and subtracting algebraic fractions"], ["Multiplying algebraic fractions"], ["Dividing algebraic fractions"], ["Combined operations with brackets"], ["Solving equations involving algebraic fractions"]] },
  { term: "Spring", id: "probability", title: "Probability", learn: [], igcse: ["probability", "sets", "trees", "conditional"],
    subs: [["Probability of a single event"], ["Probability from Venn diagrams"], ["Sample space diagrams for combined events"], ["Combined events: the AND and OR rules"], ["Tree diagrams with and without replacement"], ["Advanced tree diagrams and conditional probability"]] },
  { term: "Spring", id: "pythagoras", title: "Pythagoras' theorem", learn: [], igcse: ["pythagoras"],
    subs: [["Finding the hypotenuse"], ["Finding a shorter side"], ["Applications and problem solving"], ["Pythagoras' theorem in three dimensions"]] },
  { term: "Spring", id: "trigonometry", title: "Right-angled trigonometry", learn: [], igcse: ["trig"],
    subs: [["Calculating an unknown side"], ["Calculating an unknown angle"], ["Angles of elevation and depression and applied problems"], ["Trigonometry in three dimensions"]] },
  { term: "Spring", id: "sine-rule", title: "The sine rule", learn: [], igcse: ["sinecos"],
    subs: [["Using the sine rule to find a side"], ["Using the sine rule to find an angle"]] },
  { term: "Spring", id: "cosine-rule", title: "The cosine rule", learn: [], igcse: ["sinecos"],
    subs: [["Using the cosine rule to find a side"], ["Using the cosine rule to find an angle"], ["Mixed problems: selecting the appropriate method"]] },

  { term: "Summer", id: "angles", title: "Angles", learn: [[8, "unknown-angles-y8"], [9, "angles"], [9, "bearings"]], igcse: ["angles", "bearings", "circles"] },
  { term: "Summer", id: "surds", title: "Surds", learn: [[8, "index-laws"]], igcse: ["surds", "indices"] },
  { term: "Summer", id: "surface-area-volume", title: "Surface area and volume", learn: [[8, "surface-area-y8"], [8, "volume-y8"], [9, "circles-cylinders"]], igcse: ["mensuration", "sectors"] },
  { term: "Summer", id: "inequalities", title: "Inequalities", learn: [[8, "inequalities-y8"], [9, "inequalities"]], igcse: ["inequalities"] },
  { term: "Summer", id: "transformations", title: "Transformations", learn: [[8, "transformations-y8"], [9, "transformations"]], igcse: ["transformations"] }
];
window.STRETCH = window.STRETCH || {};
