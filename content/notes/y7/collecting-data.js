// Year 7 Summer: Collecting and using data. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order. All data sets are made up for practice.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const tb = window.D.tbl;
const ft = (head, vals, freqs, label, cw = 64) => tb([[head, ...vals], ["Frequency", ...freqs]], label, cw);

// ---------- M945 Collecting and recording data ----------
const WEATHER = "Sun, Rain, Cloud, Sun, Sun, Rain, Snow, Cloud, Sun, Rain, Cloud, Cloud, Sun, Rain, Sun, Cloud, Sun, Rain, Sun, Cloud";
const SIBS = "1, 0, 2, 1, 3, 1, 0, 2, 1, 4, 2, 1, 0, 1, 2, 3, 1, 2";
const MARKS = "12, 7, 15, 18, 3, 9, 14, 11, 16, 5, 13, 19, 8, 10, 17, 6, 12, 14, 20, 11";
NOTES.M945 = {
  notes: [
    { h: "Recording data in a tally chart" },
    { ex: { q: "Some pupils chose a drink: Milk, Juice, Water, Juice, Juice, Milk, Water, Juice, Juice, Milk. Complete the tally chart.", table: { head: ["Drink", "Tally", "Frequency"], rows: [["Milk", "[tally:3]", "3"], ["Juice", "[tally:5]", "5"], ["Water", "[tally:2]", "2"], ["Total", "", "10"]] }, w: ["Go through the list in order and make one mark each time", "Check the total matches the number of pupils: **10**"] } },
    { h: "Numbers as data" },
    { ex: { q: "Some people said how many pets they have: 2, 0, 1, 1, 3, 0, 1, 2, 1, 4, 1, 0. Draw a tally chart.", table: { head: ["Number of pets", "Tally", "Frequency"], rows: [["0", "[tally:3]", "3"], ["1", "[tally:5]", "5"], ["2", "[tally:2]", "2"], ["3", "[tally:1]", "1"], ["4", "[tally:1]", "1"]] }, w: ["List every value from the smallest (0) to the largest (4), even if one has no data", "Total: 12 people"] } },
    { h: "Grouped tally charts" },
    { p: "When there are lots of different values, put them into **groups** (classes). Groups must not overlap." },
    { ex: { q: "Swimmers said how many lengths they swam: 4, 12, 7, 18, 9, 3, 15, 11, 6, 13, 8, 16. Complete the grouped tally chart.", table: { head: ["Lengths", "Tally", "Frequency"], rows: [["1–5", "[tally:2]", "2"], ["6–10", "[tally:4]", "4"], ["11–15", "[tally:4]", "4"], ["16–20", "[tally:2]", "2"]] }, w: ["6, 7, 8 and 9 all go in the 6–10 group", "Total: 12 swimmers"] } },
    { tip: "Always add up the frequency column and check it equals the number of results." }
  ],
  sheet: {
    title: "Collecting and Recording Data",
    toolkit: ["One tally mark for each result, gates of five", "Check: total frequency = number of results", "Grouped data: groups must not overlap"],
    sections: [
      { name: "Section A – Fluency", note: "The weather on 20 days: " + WEATHER + ".", table: { head: ["Weather", "Tally", "Frequency"], rows: [
        { cells: ["Sun", null, null], ans: [null, "[tally:8]", "8"] },
        { cells: ["Cloud", null, null], ans: [null, "[tally:6]", "6"] },
        { cells: ["Rain", null, null], ans: [null, "[tally:5]", "5"] },
        { cells: ["Snow", null, null], ans: [null, "[tally:1]", "1"] },
        { cells: ["Total", "", null], ans: [null, null, "20"] }
      ] } },
      { name: "Section B – Numbers as data", note: "18 pupils said how many brothers and sisters they have: " + SIBS + ".", table: { head: ["Brothers and sisters", "Tally", "Frequency"], rows: [
        { cells: ["0", null, null], ans: [null, "[tally:3]", "3"] },
        { cells: ["1", null, null], ans: [null, "[tally:7]", "7"] },
        { cells: ["2", null, null], ans: [null, "[tally:5]", "5"] },
        { cells: ["3", null, null], ans: [null, "[tally:2]", "2"] },
        { cells: ["4", null, null], ans: [null, "[tally:1]", "1"] }
      ] } },
      { name: "Section C – Grouped data", note: "Test marks out of 20: " + MARKS + ".", table: { head: ["Mark", "Tally", "Frequency"], rows: [
        { cells: ["1–5", null, null], ans: [null, "[tally:2]", "2"] },
        { cells: ["6–10", null, null], ans: [null, "[tally:5]", "5"] },
        { cells: ["11–15", null, null], ans: [null, "[tally:8]", "8"] },
        { cells: ["16–20", null, null], ans: [null, "[tally:5]", "5"] }
      ] } },
      { name: "Section D – Using your tables", qs: [
        { q: "Section A: what was the most common weather?", a: "Sun" },
        { q: "Section B: how many pupils have at least 2 brothers and sisters?", a: "8", w: ["5 + 2 + 1"] },
        { q: "Section C: which group has the most marks in it?", a: "11–15" },
        { q: "Section C: how many pupils scored more than 10?", a: "13", w: ["8 + 5"] },
        { q: "Section C: can you tell from the grouped table how many pupils scored exactly 12? Explain.", a: "No. The grouped table only shows that 8 marks were between 11 and 15" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake.", qs: [
        { q: "Ben made these groups for test marks: 0–5, 5–10, 10–15, 15–20.", lines: ["A mark of 10 goes in 5–10"], a: "The groups overlap. 5, 10 and 15 could each go in two groups. Use 0–4, 5–9, 10–14, 15–20" },
        { q: "Sara recorded 20 results in a tally chart. Her frequencies are 6, 4, 5 and 4.", lines: ["My tally chart is finished"], a: "6 + 4 + 5 + 4 = 19, so one result is missing. She should check her tallies again" }
      ] }
    ],
    ext: { qs: [
      { q: "Design a data collection sheet to find out how long pupils in your class spend on homework each night.", a: "Answers will vary. Use groups such as 0–29 minutes, 30–59 minutes and so on, with tally and frequency columns" },
      { q: "Heights of 30 plants range from 12 cm to 47 cm. Suggest groups of equal width for a grouped tally chart.", a: "For example 10–19, 20–29, 30–39, 40–49" },
      { q: "Why might it be a bad idea to use only two groups, 1–10 and 11–20, for the test marks?", a: "You lose too much detail. Most of the information about the marks is hidden" },
      { q: "Use the brothers and sisters data. How many brothers and sisters do the 18 pupils have altogether?", a: "27", w: ["0 × 3 + 1 × 7 + 2 × 5 + 3 × 2 + 4 × 1", "0 + 7 + 10 + 6 + 4"] }
    ] }
  }
};

// ---------- M127 Averages from frequency tables ----------
const GOALS = ft("Goals", ["0", "1", "2", "3", "4"], ["4", "6", "5", "3", "2"], "Frequency table of goals: 0 goals 4 matches, 1 goal 6, 2 goals 5, 3 goals 3, 4 goals 2.");
NOTES.M127 = {
  notes: [
    { h: "The mode" },
    { p: "The mode is the value with the **highest frequency**." },
    { ex: { q: "Find the modal instrument.", table: { head: ["Instrument", "Piano", "Guitar", "Drums", "Violin"], rows: [["Frequency", "6", "9", "4", "5"]] }, w: ["The highest frequency is 9", "Mode = **Guitar**"] } },
    { ex: { q: "Find the modal number of bicycles owned.", table: { head: ["Bicycles", "0", "1", "2", "3", "4"], rows: [["Frequency", "2", "5", "7", "8", "3"]] }, w: ["The highest frequency is 8", "Mode = **3 bicycles** (not 8)"] } },
    { h: "The median" },
    { ex: { q: "Find the median number of slides.", table: { head: ["Slides", "1", "2", "3", "4"], rows: [["Frequency", "3", "6", "4", "2"]] }, w: ["Total: 3 + 6 + 4 + 2 = 15 playgrounds", "The median is the 8th value", "Count along: values 1 to 3 are 1 slide, values 4 to 9 are 2 slides", "Median = **2**"] } },
    { ex: { q: "Find the median number of pieces of fruit.", table: { head: ["Fruit", "3", "4", "5", "6"], rows: [["Frequency", "2", "5", "6", "3"]] }, w: ["Total: 16, so the median is between the 8th and 9th values", "Values 1 to 2 are 3, 3 to 7 are 4, 8 to 13 are 5", "The 8th and 9th are both 5. Median = **5**"] } },
    { h: "The mean" },
    { p: "Multiply each value by its frequency, add these up, then divide by the total frequency." },
    { ex: { q: "Find the mean number of TV subscriptions.", table: { head: ["Subscriptions", "Frequency", "Subscriptions × frequency"], rows: [["1", "2", "2"], ["2", "5", "10"], ["3", "8", "24"], ["4", "5", "20"], ["Total", "20", "56"]] }, w: ["56 ÷ 20 = **2.8**"] } },
    { ex: { q: "Find the mean number of piglets in a litter.", table: { head: ["Piglets", "8", "9", "10", "11"], rows: [["Frequency", "3", "0", "4", "3"]] }, w: ["8 × 3 + 9 × 0 + 10 × 4 + 11 × 3 = 24 + 0 + 40 + 33 = 97", "Total frequency: 10", "97 ÷ 10 = **9.7**"] } },
    { h: "The range" },
    { ex: { q: "Find the range of the number of nights.", table: { head: ["Nights", "1", "2", "3", "4", "5", "6"], rows: [["Frequency", "4", "7", "3", "0", "2", "0"]] }, w: ["Nobody stayed 6 nights, so the largest value is 5", "5 − 1 = **4**"] } },
    { tip: "The frequencies say how many. The values are the data. Averages and range are always values." }
  ],
  sheet: {
    title: "Averages from Frequency Tables",
    toolkit: ["Mode: the value with the highest frequency", "Median: total frequency + 1, then ÷ 2 to find its position", "Mean = total of (value × frequency) ÷ total frequency", "Range: largest value with a frequency − smallest"],
    sections: [
      { name: "Section A – Fluency", note: "The table shows the goals a team scored in 20 matches.", svg: GOALS, cols: 2, qs: [
        { q: "What is the modal number of goals?", a: "1" },
        { q: "What is the range?", a: "4", w: ["4 − 0"] },
        { q: "How many goals were scored altogether?", a: "33", w: ["0 + 6 + 10 + 9 + 8"] },
        { q: "Work out the mean.", a: "1.65", w: ["33 ÷ 20"] },
        { q: "Work out the median.", a: "1.5", w: ["Between the 10th and 11th values", "10th is 1, 11th is 2"] }
      ] },
      { name: "Section B – Complete the table", note: "Use the table to find the mean number of pets.", table: { head: ["Pets", "Frequency", "Pets × frequency"], rows: [
        { cells: ["1", "3", null], ans: [null, null, "3"] },
        { cells: ["2", "5", null], ans: [null, null, "10"] },
        { cells: ["3", "8", null], ans: [null, null, "24"] },
        { cells: ["4", "4", null], ans: [null, null, "16"] },
        { cells: ["Total", null, null], ans: [null, "20", "53"] },
        { cells: ["Mean", "", null], ans: [null, null, "53 ÷ 20 = 2.65"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Find the modal colour.", svg: tb([["Colour", "Red", "Blue", "Green", "Yellow"], ["Frequency", "7", "11", "4", "6"]], "Favourite colours: red 7, blue 11, green 4, yellow 6.", 70), a: "Blue" },
        { q: "Find the median shoe size.", svg: ft("Shoe size", ["3", "4", "5", "6", "7"], ["2", "4", "6", "5", "2"], "Shoe sizes 3 to 7 with frequencies 2, 4, 6, 5, 2."), a: "5", w: ["Total 19, so the 10th value", "Sizes 3 and 4 make 6 values, size 5 makes values 7 to 12"] },
        { q: "Find the range of the shoe sizes.", a: "4", w: ["7 − 3"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Find the mean number of children per family.", svg: ft("Children", ["0", "1", "2", "3", "4"], ["4", "5", "0", "7", "4"], "Children per family: 0 children 4 families, 1 child 5, 2 children 0, 3 children 7, 4 children 4."), a: "2.1", w: ["0 + 5 + 0 + 21 + 16 = 42", "Total frequency 20", "42 ÷ 20"] },
        { q: "Find the range of these scores.", svg: ft("Score", ["1", "2", "3", "4", "5", "6"], ["3", "5", "6", "4", "2", "0"], "Scores 1 to 6 with frequencies 3, 5, 6, 4, 2 and 0."), a: "4", w: ["Nobody scored 6", "5 − 1"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the modal number of bicycles owned.", svg: ft("Bicycles", ["0", "1", "2", "3", "4"], ["2", "5", "7", "8", "3"], "Bicycles 0 to 4 with frequencies 2, 5, 7, 8 and 3."), lines: ["The mode is 8"], a: "3 bicycles", w: ["8 is the highest frequency. The mode is the value that has it"] },
        { q: "Find the mean number of TV subscriptions.", svg: ft("Subscriptions", ["1", "2", "3", "4"], ["2", "5", "8", "5"], "Subscriptions 1 to 4 with frequencies 2, 5, 8 and 5."), lines: ["2 + 10 + 24 + 20 = 56", "56 ÷ 4 = 14"], a: "2.8", w: ["Divide by the total frequency (20), not the number of rows", "Also, a mean of 14 cannot be right when the values only go up to 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "The mean of this table is 2.2. Work out x.", svg: ft("Value", ["1", "2", "3"], ["2", "x", "4"], "Values 1, 2, 3 with frequencies 2, x and 4."), a: "x = 4", w: ["(2 + 2x + 12) ÷ (6 + x) = 2.2", "14 + 2x = 13.2 + 2.2x", "0.8 = 0.2x"] },
      { q: "In Section A, one more match is played and the team scores 1 goal. What is the new median?", a: "1", w: ["21 values: the 11th is now 1"] },
      { q: "Explain why the mean in Section A (1.65) is not a possible number of goals in one match, but is still useful.", a: "It is a total shared out equally. It lets you compare with other teams" },
      { q: "Make up a frequency table of 10 values with a mode of 2 and a mean of 3.", a: "For example values 1, 2, 3, 5 with frequencies 1, 4, 2, 3", w: ["Total frequency 1 + 4 + 2 + 3 = 10", "1 + 8 + 6 + 15 = 30, and 30 ÷ 10 = 3", "2 has the highest frequency"] }
    ] }
  }
};

// ---------- M440 Choosing averages and solving problems ----------
NOTES.M440 = {
  notes: [
    { h: "Which averages can you use?" },
    { table: { head: ["Type of data", "Mean", "Median", "Mode"], rows: [["Numbers (quantitative), e.g. heights, scores", "Yes", "Yes", "Yes"], ["Words (qualitative), e.g. colours, pets", "No", "No", "Yes"]] } },
    { ex: { q: "Can you find the mean of pupils' favourite fruit?", w: ["No. Fruit names are words, you cannot add them up", "You can only find the **mode**"] } },
    { h: "Comparing with the range" },
    { p: "A smaller range means the data is more **consistent** (closer together)." },
    { ex: { q: "Player A scored 7, 8, 7, 9, 8. Player B scored 10, 4, 9, 5, 10. Who is more consistent?", w: ["A: range 9 − 7 = 2", "B: range 10 − 4 = 6", "**Player A** has the smaller range"] } },
    { h: "Outliers" },
    { p: "An **outlier** is a value much bigger or smaller than the rest. It drags the mean towards it, but hardly changes the median." },
    { ex: { q: "Five people earn £20, £22, £24, £25 and £150 an hour. Find the mean and the median. Which average is better here?", w: ["Mean: 241 ÷ 5 = £48.20", "Median: £24", "The **median** is better. Four of the five people earn far less than £48.20"] } },
    { tip: "If there is an outlier, the median usually describes the data better than the mean." }
  ],
  sheet: {
    title: "Choosing Averages",
    toolkit: ["Words: mode only. Numbers: mean, median and mode", "Smaller range = more consistent", "Outliers change the mean a lot, the median a little"],
    sections: [
      { name: "Section A – Fluency", note: "For each set of data, can you find the mean? Can you find the mode?", cols: 2, qs: [
        { q: "Eye colours of a class", a: "Mode only" },
        { q: "Shoe sizes of a class", a: "Mean and mode" },
        { q: "Favourite flavours of crisps", a: "Mode only" },
        { q: "Heights of some plants", a: "Mean and mode" },
        { q: "Makes of cars in a car park", a: "Mode only" },
        { q: "Scores in a spelling test", a: "Mean and mode" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Data", "Mean", "Median", "Mode", "Range"], rows: [
        { cells: ["2, 4, 4, 5, 10", null, null, null, null], ans: [null, "5", "4", "4", "8"] },
        { cells: ["3, 3, 6, 8", null, null, null, null], ans: [null, "5", "4.5", "3", "5"] },
        { cells: ["1, 2, 3, 4, 50", null, null, null, null], ans: [null, "12", "3", "No mode", "49"] }
      ] } },
      { name: "Section C – Comparing", qs: [
        { q: "Archer A scored 7, 8, 7, 9, 8. Archer B scored 10, 4, 9, 5, 10. a) Find the mean and range for each. b) Who is more consistent?", a: "a) A: mean 7.8, range 2. B: mean 7.6, range 6. b) Archer A", w: ["A: 39 ÷ 5, 9 − 7", "B: 38 ÷ 5, 10 − 4"] },
        { q: "Midday temperatures for 5 days: Town P: 18, 19, 18, 20, 19 °C. Town Q: 12, 25, 16, 22, 19 °C. Which town has more consistent temperatures?", a: "Town P", w: ["P: range 2", "Q: range 13"] }
      ] },
      { name: "Section D – Outliers", qs: [
        { q: "The ages of people at a party are 8, 9, 9, 10, 9 and 45. a) Find the mean. b) Find the median. c) Which value is an outlier?", a: "a) 15 b) 9 c) 45", w: ["90 ÷ 6 = 15", "8, 9, 9, 9, 10, 45: median 9"] },
        { q: "Which average best describes a typical age at the party? Explain.", a: "The median (or mode), 9. The mean is pulled up by the outlier 45" },
        { q: "Find the mean age without the outlier.", a: "9", w: ["45 ÷ 5"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake.", qs: [
        { q: "Pupils' favourite colours were recorded.", lines: ["I will add up the colours and divide by the number of pupils to find the mean"], a: "Colours are not numbers, so there is no mean. Use the mode" },
        { q: "Archer A: mean 7.8, range 2. Archer B: mean 7.6, range 6.", lines: ["Archer B is more consistent because the range is bigger"], a: "A bigger range means less consistent. Archer A is more consistent" }
      ] }
    ],
    ext: { qs: [
      { q: "Five numbers have a mean of 6 and a median of 4. Write down a possible set.", a: "For example 1, 2, 4, 6, 17", w: ["Total 30, middle number 4"] },
      { q: "Add one outlier to 5, 6, 6, 7, 6 so that the mean becomes 10.", a: "30", w: ["6 values with mean 10: total 60", "60 − 30"] },
      { q: "A shop says \"Our mean price is £5\". Why might this be misleading?", a: "One very expensive item could raise the mean, so most prices might be much lower" },
      { q: "Write a set of five numbers where the mean, median and mode are all 6, and the range is 4.", a: "For example 4, 6, 6, 6, 8", w: ["Total 30, middle 6, 6 most common, 8 − 4 = 4"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M945.t = [
  ["Some pupils chose a snack: Crisps, Fruit, Crisps, Bar, Fruit, Crisps, Fruit, Fruit, Crisps, Fruit, Bar. Find the frequency of each snack.", [["Crisps", 4], ["Fruit", 5], ["Bar", 2], ["Total", 11]], "Make one tally mark each time, then count.", ["Crisps **4**, Fruit **5**, Bar **2**", "Total **11**"]],
  ["Some people said how many cars they own: 1, 0, 2, 1, 1, 3, 0, 1, 2, 1. Find the frequency for each number.", [["0 cars", 2], ["1 car", 5], ["2 cars", 2], ["3 cars", 1]], "Go through the list once, in order.", ["0: **2**, 1: **5**, 2: **2**, 3: **1**", "Total: 10 people"]],
  ["Runners said how many laps they ran: 3, 8, 12, 6, 14, 2, 9, 11, 7, 15. How many go in each group?", [["1–5", 2], ["6–10", 4], ["11–15", 4]], "6, 7, 8 and 9 go in the 6–10 group.", ["1–5: 3, 2: **2**", "6–10: 8, 6, 9, 7: **4**", "11–15: 12, 14, 11, 15: **4**"]]
];
NOTES.M945.g = [["Add up the frequency column to check it equals the number of [?results|people|values].", "In a grouped tally chart, 7 goes in the [?6–10|6-10] group."], ["results", "6–10", "1–5"]];
NOTES.M127.t = [
  ["Find the modal pet.", "Cat", "Which has the highest frequency?", ["The highest frequency is 11", "Cat"], { svg: ft("Pet", ["Dog", "Cat", "Fish", "Rabbit"], ["8", "11", "3", "5"], "Frequency table of pets: dog 8, cat 11, fish 3, rabbit 5.", 74) }],
  ["Find the modal number of brothers.", 1, "The mode is the value with the highest frequency, not the frequency.", ["The highest frequency is 9", "Mode = 1 brother"], { svg: ft("Brothers", ["0", "1", "2", "3"], ["6", "9", "4", "1"], "Frequency table of brothers: 0 brothers 6, 1 brother 9, 2 brothers 4, 3 brothers 1.") }],
  ["Find the median number of goals.", 1.5, "Total: 4 + 6 + 5 + 3 + 2 = 20. The median is halfway between the 10th and 11th values.", ["20 values: the 10th and 11th", "Values 1 to 4 are 0, values 5 to 10 are 1, values 11 to 15 are 2", "The 10th is 1 and the 11th is 2", "Median = 1.5"], { svg: GOALS }],
  ["Find the median number of pets.", 2, "Total: 3 + 4 + 5 + 1 = 13. The median is the 7th value.", ["13 values: the 7th is the middle", "Values 1 to 3 are 1, values 4 to 7 are 2", "Median = 2"], { svg: ft("Pets", ["1", "2", "3", "4"], ["3", "4", "5", "1"], "Frequency table of pets: 1 pet 3 people, 2 pets 4, 3 pets 5, 4 pets 1.") }],
  ["Find the mean number of goals in the goals table.", 1.65, "Multiply each number of goals by its frequency and add them up.", ["0 × 4 + 1 × 6 + 2 × 5 + 3 × 3 + 4 × 2 = 0 + 6 + 10 + 9 + 8 = 33", "Total frequency: 20", "33 ÷ 20 = 1.65"], { svg: GOALS }],
  ["Find the mean number of eggs in a nest.", 3.6, "Eggs × frequency, add, then divide by the total frequency.", ["2 × 1 + 3 × 4 + 4 × 3 + 5 × 2 = 2 + 12 + 12 + 10 = 36", "Total frequency: 10", "36 ÷ 10 = 3.6"], { svg: ft("Eggs", ["2", "3", "4", "5"], ["1", "4", "3", "2"], "Frequency table of eggs: 2 eggs 1 nest, 3 eggs 4, 4 eggs 3, 5 eggs 2.") }],
  ["Find the range of the number of rooms.", 3, "Ignore values with a frequency of 0.", ["Smallest value with people: 2. Largest: 5", "5 − 2 = 3"], { svg: ft("Rooms", ["1", "2", "3", "4", "5", "6"], ["0", "3", "6", "4", "1", "0"], "Frequency table of rooms: 1 room 0, 2 rooms 3, 3 rooms 6, 4 rooms 4, 5 rooms 1, 6 rooms 0.") }]
];
NOTES.M127.g = [["In a frequency table, the mode is the value with the highest [?frequency].", "To find the mean, divide the total of value × frequency by the total [?frequency]."], ["frequency", "value"]];
NOTES.M440.t = [
  ["Which average can you find for pupils' favourite colours?", { pick: ["Mean", "Median", "Mode"], i: 2 }, "Colours are words. You can't add them or put them in number order.", ["Only the mode"]],
  ["Team A scored 3, 5, 4, 4, 5. Team B scored 1, 8, 2, 7, 6. Who is more consistent?", [["Range A", 2], ["Range B", 7], ["More consistent", { pick: ["Team A", "Team B"], i: 0 }]], "Find each range. The smaller range is more consistent.", ["A: 5 − 3 = **2**", "B: 8 − 1 = **7**", "**Team A** has the smaller range"]],
  ["Five houses cost £200k, £210k, £220k, £230k and £990k. Find the mean and the median. Which average is better here?", [["Mean (£k)", 370], ["Median (£k)", 220], ["Better average", { pick: ["Mean", "Median"], i: 1 }]], "£990k is an outlier.", ["Mean: 1850 ÷ 5 = **370**", "Median: **220**", "The **median** is better: the outlier pulls the mean up"]]
];
NOTES.M440.g = [["An [?outlier] is a value much bigger or smaller than the rest.", "With an outlier, the [?median] usually describes the data better than the mean.", "A smaller range means the data is more [?consistent]."], ["outlier", "median", "mean", "consistent"]];
})();
