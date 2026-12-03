# KS3 notes and worksheet style guide

Approved by Mr Arshad on 28 November 2026 (sample: Year 9, Arc length of sectors, Sparx U221).
Every KS3 subtopic (one per Sparx code) gets **Notes**, a **Worksheet** and an **Answers** sheet.
Content lives in `content/notes/y<year>-<term>.js`, keyed by Sparx code (`NOTES.U221 = { notes, sheet }`).

## Notes (keep exactly as approved)
- Site colours: blue section headings, blue highlighted arcs and lines in diagrams, yellow key-fact boxes.
- Blocks: `{h}` heading, `{p}` paragraph, `{key}` key fact box, `{list}`, `{steps}` method,
  `{table}`, `{svg, cap}` diagram, `{ex: {q, svg, w}}` worked example, `{tip}` "Watch out" box.
- Order: what the words mean (with a diagram) → key fact → method → 3 to 5 worked examples, easy to hard →
  a "Watch out" box with the common mistakes.
- Draw a diagram whenever the topic is visual (geometry, graphs, number lines, trees, constructions).

## Worksheet
- All black text and black diagrams (diagram shading light grey). Comic Sans.
- Printed: identical frame 6 mm from every page edge, header with **Name** and **Date** only,
  centred title, one-line instruction, boxed **Toolkit** with the key formulas.
- Sections that get harder, each with a short instruction after the title:
  - **Section A – Fluency**: short direct questions, often labelled diagrams in a 2-column grid.
  - **Section B**: a fill-in table, or "rewrite/convert" practice.
  - **Section C**: applying it to shapes and real contexts (diagrams where they help).
  - **Section D**: working backwards / multi-step.
  - **Section E – Spot the mistake**: a student's working shown in a side-ruled box; explain and correct.
- **Extension** box at the end with 3 to 5 harder problems (E1, E2, ...), including a "show that".
  The box never splits across pages.
- Maths expressions never wrap: wrap them in `~...~`.
- Questions must be varied and diagram-led, never a list of near-identical word questions.

## Answers
- Title "<Title> – Answers", same section letters.
- Working lines in black for anything beyond one step; final answer in bold RED. Filled-in table answers are red too.
- Every answer is checked by calculation before publishing.

## End of topic tests
- One per lesson (Sparx "topic", e.g. Year 7 Number sense), in `content/tests/<year>-<lesson id>.js` as `TESTS["y7-number-sense"]`.
  Add the file to index.html. The lesson page then shows an "End of topic test" link under the quick quiz.
- Same printed style as worksheets (frame, Name + Date, black, answers in red), no Toolkit.
- Sections by subtopic group (A, B, C) then Section D problem solving with spot the mistake, then a boxed
  **Stretch and challenge** (`ext.prefix: "S"`) built from the Sparx "Deepen" ideas, with our own numbers.
- Every Sparx learning point for every code in the lesson is tested at least once.
- `m` = marks, shown as (2) on the right. `parts: [...]` = (a), (b) on their own lines (`cols: 2` for columns).
  `line: "..."` = a list of numbers on its own line (three spaces = a wide gap).
- PDFs: `pdf/test-<id>-worksheet.pdf` and `-answers.pdf`, made by `node tools/make-pdfs.js`.

## Self-marking practice
- One file per lesson: `content/practice/<year>/<lesson id>.js` sets `PRACTICE["y7-<lesson id>"] = { M763: [gen, ...], ... }`
  (the key is the lesson's page id, e.g. `y7-adding-subtracting`). Add it to index.html after `content/practice/helpers.js` and `check.js`.
- Marking lives in `content/practice/check.js` (`PRC.mark`). Typed kinds: `num`, `expr` (algebra, any equivalent order),
  `time`, `frac`, `pair`, `ratio`, `word`, `date`, `primes`, `pow` (index form), `pi` (answer in terms of π),
  `stdf` (standard form, ans `[a, n]`), `eqn` (an equation such as y = 2x + 1; `alt` for words like "x-axis"),
  `ineq` (an inequality, either way round), `afrac` (algebraic fraction, ans `[top, bottom]`).
  `roots` (solutions like x = 3 or x = −5, in any order; ans a list, `v` the letter), `formula` (rearranged formula: `v` is the
  subject, `ans` an expression string such as "(c-b)/a", checked by substituting numbers; `show` for the display).
  `tol` on `num` or `roots` accepts readings from a graph within that distance. Multi parts can each have their own kind.
  `dpMsg` overrides the rounding "nearly" message. Near misses get a "nearly" message (wrong rounding, not simplified, am/pm...).
- Wrong answer: try again, then "Reveal a hint" (`hint`), then "Reveal answer" (worked solution `w`).
- Lessons with practice no longer show the Quick quiz.
- One generator per Sparx learning point, in the Sparx "Example pairs" order. Each call returns a fresh random question:
  `{ q, line, svg, kind, ans, dp, w, wsvg }`. Kinds: `num` (typed number; `dp` = exact decimal places for rounding;
  `neg: true` when the answer can be negative), `multi` (several typed parts), `pick` (tap the answer, `pickN` for two),
  `order` (tap the numbers in order). `w` is the worked solution shown when the answer is wrong; the last line is the answer in `**bold**`.
- Shows as "Practice" on the lesson page (all topics, with a topic picker) and as a Practice tab on each topic page.
- Check every generator with a script that runs it a few thousand times (answers valid, no undefined/NaN, worked answer matches).

## Year 8 Accelerated (top set)
- Section map: `content/y8a.js` (`window.Y8A`): term, topic id, title, KS3 lessons to learn from, IGCSE practice topic ids.
- Stretch and challenge sheets: `content/stretch/<term>.js` as `STRETCH["<topic id>"]`, same format and print style as a worksheet
  (Toolkit, Sections A–E, Extension). Pitched above KS3 (IGCSE grades 6 to 8). Diagram helpers: `content/stretch/helpers.js` (`window.SD`).
- PDFs: `pdf/y8a-<topic id>-worksheet.pdf` and `-answers.pdf`, made by `node tools/make-pdfs.js`.
- This group follows its own scheme of work: no Sparx codes. KS3 lessons opened from an accelerated topic hide them (`html[data-acc]`).
