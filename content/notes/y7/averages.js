// Year 7 Summer: Averages and range. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;

// ---------- M328 Range ----------
NOTES.M328 = {
  notes: [
    { h: "What is the range?" },
    { p: "The **range** tells you how spread out a set of values is." },
    { key: ["Range = largest value − smallest value"] },
    { ex: { q: "Here is a list: 8, 14, 5, 19, 11. Find a) the maximum b) the minimum c) the range.", w: ["a) maximum **19**", "b) minimum **5**", "c) 19 − 5 = **14**"] } },
    { h: "Decimals and negative numbers" },
    { ex: { q: "The heights of some plants are 5.6 m, 7.9 m, 9.4 m, 6.1 m and 8.3 m. Work out the range.", w: ["9.4 − 5.6", "**3.8 m**"] } },
    { ex: { q: "Work out the range of these temperatures: ~3°C, −4°C, 0°C, 5°C, −2°C, 1°C~", w: ["Highest 5°C, lowest −4°C", "5 − (−4) = 5 + 4", "**9°C**"] } },
    { h: "Working backwards" },
    { ex: { q: "The range of a set of numbers is 18. The minimum is 25. What is the maximum?", w: ["Maximum = minimum + range", "25 + 18 = **43**"] } },
    { tip: "The range is a single number. Write 14, not 5 to 19." }
  ],
  sheet: {
    title: "The Range",
    toolkit: ["Range = largest − smallest", "With negatives: 5 − (−4) = 5 + 4 = 9", "Maximum = minimum + range"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the range of each list.", cols: 2, qs: [
        { q: "4, 9, 2, 7, 6", a: "7", w: ["9 − 2"] },
        { q: "15, 23, 8, 19, 12", a: "15", w: ["23 − 8"] },
        { q: "31, 47, 26, 52, 38, 44", a: "26", w: ["52 − 26"] },
        { q: "105, 98, 120, 87, 111", a: "33", w: ["120 − 87"] },
        { q: "6, 6, 6, 6", a: "0", w: ["6 − 6"] },
        { q: "64, 17, 39, 70, 25, 58, 41", a: "53", w: ["70 − 17"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["List", "Maximum", "Minimum", "Range"], rows: [
        { cells: ["12, 5, 18, 9", null, null, null], ans: [null, "18", "5", "13"] },
        { cells: ["3.4, 2.8, 5.1, 4.6", null, null, null], ans: [null, "5.1", "2.8", "2.3"] },
        { cells: ["−3, 4, −1, 6", null, null, null], ans: [null, "6", "−3", "9"] },
        { cells: ["Not given", null, "20", "13"], ans: [null, "33", null, null] },
        { cells: ["Not given", "50", null, "18"], ans: [null, null, "32", null] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "The heights of five plants are 12.5 cm, 9.8 cm, 14.2 cm, 11.0 cm and 10.6 cm. Work out the range.", a: "4.4 cm", w: ["14.2 − 9.8"] },
        { q: "The midnight temperatures one week were ~−5°C, 2°C, −1°C, 4°C, −3°C, 0°C, 1°C~. Work out the range.", a: "9°C", w: ["4 − (−5) = 4 + 5"] },
        { q: "Four runners took 13.4 s, 12.8 s, 14.1 s and 13.0 s. Work out the range of the times.", a: "1.3 s", w: ["14.1 − 12.8"] },
        { q: "Class A scored 45, 62, 58, 71 and 50 in a test. Class B scored 55, 60, 58, 63 and 57. Which class had the more consistent scores? Use the range.", a: "Class B", w: ["A: 71 − 45 = 26", "B: 63 − 55 = 8", "A smaller range means the scores are closer together"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "The range of a set of numbers is 13. The minimum value is 20. What is the maximum value?", a: "33", w: ["20 + 13"] },
        { q: "The range of a set of numbers is 25. The maximum value is 61. What is the minimum value?", a: "36", w: ["61 − 25"] },
        { q: "Here are four numbers: 7, 12, 9, x. The range is 10 and x is the largest number. Work out x.", a: "x = 17", w: ["Smallest is 7", "7 + 10"] },
        { q: "Here are four numbers: 15, 22, 18, y. The range is 11. Find two possible values of y.", a: "y = 11 or y = 26", w: ["If y is the largest: 15 + 11 = 26", "If y is the smallest: 22 − 11 = 11"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out the range of 8, 3, 12, 5.", lines: ["Range = 8 − 5 = 3"], a: "9", w: ["Use the largest and smallest values, not the first and last", "12 − 3"] },
        { q: "Work out the range of ~−4°C, 2°C, 5°C, −1°C~.", lines: ["Range = 5 − 4 = 1°C"], a: "9°C", w: ["The lowest is −4, so subtract −4", "5 − (−4) = 9"] }
      ] }
    ],
    ext: { qs: [
      { q: "Five different whole numbers have a range of 4. The smallest is 10. Write down the five numbers.", a: "10, 11, 12, 13, 14", w: ["They must fit between 10 and 14"] },
      { q: "In one year, the coldest day in a town was −12°C and the range of the temperatures was 41°C. What was the hottest temperature?", a: "29°C", w: ["−12 + 41"] },
      { q: "The whole numbers 1 to 50 are written down. One more number is added and the range becomes 60. What could the new number be?", a: "61 or −10", w: ["New largest: 1 + 60 = 61", "New smallest: 50 − 60 = −10"] },
      { q: "Jo says the range of a set of numbers can never be negative. Is she right? Explain.", a: "Yes", w: ["The largest value is never smaller than the smallest value"] }
    ] }
  }
};

// ---------- M934 Median ----------
NOTES.M934 = {
  notes: [
    { h: "What is the median?" },
    { p: "The **median** is the middle value when the values are written in order." },
    { key: ["Write the values in order, smallest first", "Cross off from both ends until you reach the middle", "If two values are left in the middle, the median is halfway between them"] },
    { ex: { q: "Find the median of 2, 5, 6, 9, 11.", w: ["Already in order", "The middle value is **6**"] } },
    { ex: { q: "Find the median of 8, 3, 6, 10, 3, 7, 9.", w: ["In order: 3, 3, 6, 7, 8, 9, 10", "Seven values, so the 4th is the middle", "Median = **7**"] } },
    { ex: { q: "Find the median temperature: ~−2°C, 4°C, −7°C, 1°C, −5°C~", w: ["In order: −7, −5, −2, 1, 4", "Median = **−2°C**"] } },
    { h: "An even number of values" },
    { ex: { q: "Find the median of 14, 9, 14, 17, 11, 20.", w: ["In order: 9, 11, 14, 14, 17, 20", "The middle pair are 14 and 14", "Median = **14**"] } },
    { ex: { q: "Find the median of 4, 13, 7, 10, 2, 11, 15, 9.", w: ["In order: 2, 4, 7, 9, 10, 11, 13, 15", "The middle pair are 9 and 10", "Halfway between them: **9.5**"] } },
    { ex: { q: "The masses of six dogs are 8 kg, 21 kg, 30 kg, 14 kg, 25 kg and 17 kg. Find the median.", w: ["In order: 8, 14, 17, 21, 25, 30", "Middle pair: 17 and 21", "(17 + 21) ÷ 2 = 38 ÷ 2", "**19 kg**"] } },
    { ex: { q: "Find the median of 7.2, 9.6, 4.8, 5.4.", w: ["In order: 4.8, 5.4, 7.2, 9.6", "(5.4 + 7.2) ÷ 2 = 12.6 ÷ 2", "**6.3**"] } },
    { tip: "Count the values before and after you put them in order, so none go missing." }
  ],
  sheet: {
    title: "The Median",
    toolkit: ["Put the values in order first", "Odd number of values: the middle one", "Even number of values: halfway between the middle two, (a + b) ÷ 2"],
    sections: [
      { name: "Section A – Fluency", note: "Find the median of each list.", cols: 2, qs: [
        { q: "3, 5, 8, 10, 12", a: "8" },
        { q: "11, 4, 9, 2, 7", a: "7", w: ["2, 4, 7, 9, 11"] },
        { q: "6, 1, 9, 6, 4, 8, 3", a: "6", w: ["1, 3, 4, 6, 6, 8, 9"] },
        { q: "15, 22, 18, 30, 12, 25, 19", a: "19", w: ["12, 15, 18, 19, 22, 25, 30"] },
        { q: "8, 12, 5, 12, 20, 3", a: "10", w: ["3, 5, 8, 12, 12, 20", "(8 + 12) ÷ 2"] },
        { q: "7, 14, 10, 14, 9, 16", a: "12", w: ["7, 9, 10, 14, 14, 16", "(10 + 14) ÷ 2"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["List", "In order", "Median"], rows: [
        { cells: ["20, 13, 16, 20, 18, 13", null, null], ans: [null, "13, 13, 16, 18, 20, 20", "17"] },
        { cells: ["−3, 5, −8, 0, 2", null, null], ans: [null, "−8, −3, 0, 2, 5", "0"] },
        { cells: ["9, 4, 11, 6, 13, 2, 8, 10", null, null], ans: [null, "2, 4, 6, 8, 9, 10, 11, 13", "8.5"] },
        { cells: ["2.5, 3.1, 1.8, 4.0", null, null], ans: [null, "1.8, 2.5, 3.1, 4.0", "2.8"] },
        { cells: ["40, 25, 33, 36, 28, 31", null, null], ans: [null, "25, 28, 31, 33, 36, 40", "32"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Find the median of these temperatures: ~−1°C, −6°C, 3°C, −4°C, 2°C~", a: "−1°C", w: ["−6, −4, −1, 2, 3"] },
        { q: "The heights of six plants are 24 cm, 31 cm, 18 cm, 40 cm, 27 cm and 35 cm. Find the median height.", a: "29 cm", w: ["18, 24, 27, 31, 35, 40", "(27 + 31) ÷ 2"] },
        { q: "The shoe sizes of eight pupils are 5, 6, 4, 7, 6, 5, 8, 6. Find the median shoe size.", a: "6", w: ["4, 5, 5, 6, 6, 6, 7, 8", "Middle pair: 6 and 6"] },
        { q: "Four swimmers took 12.4 s, 10.9 s, 11.6 s and 13.2 s. Find the median time.", a: "12.0 s", w: ["10.9, 11.6, 12.4, 13.2", "(11.6 + 12.4) ÷ 2 = 24 ÷ 2"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "The numbers 2, 5, x, 11 are in order. Their median is 7. Work out x.", a: "x = 9", w: ["(5 + x) ÷ 2 = 7", "5 + x = 14"] },
        { q: "There are 15 values in order. Which value is the median?", a: "The 8th value", w: ["7 values below it and 7 above it"] },
        { q: "There are 20 values in order. Where is the median?", a: "Halfway between the 10th and 11th values" },
        { q: "Write down five different whole numbers with a median of 10 and a range of 12.", a: "For example 4, 7, 10, 12, 16", w: ["Middle number 10", "Largest − smallest = 12"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the median of 9, 2, 7, 4, 5.", lines: ["The middle number is 7"], a: "5", w: ["The list was not put in order first", "2, 4, 5, 7, 9"] },
        { q: "Find the median of 3, 6, 8, 10, 12, 15.", lines: ["The median is 8 and 10"], a: "9", w: ["The median is one value, halfway between the middle pair", "(8 + 10) ÷ 2"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find the median of the first ten square numbers.", a: "30.5", w: ["1, 4, 9, 16, 25, 36, 49, 64, 81, 100", "(25 + 36) ÷ 2"] },
      { q: "One number is added to the list 4, 6, 9, 13. The median of the new list is 9. What could the new number be?", a: "Any number that is 9 or more", w: ["Five values: the 3rd must be 9", "The new number must not go below 9"] },
      { q: "The temperatures ~−5°C, −2°C, x°C, 4°C~ are in order. The median is 0°C. Work out x.", a: "x = 2", w: ["(−2 + x) ÷ 2 = 0", "−2 + x = 0"] },
      { q: "Seven friends have a median age of 30. An eighth friend aged 50 joins them. Can the median go down? Explain.", a: "No", w: ["The new value goes at the top of the list, so the middle can only stay the same or move up"] }
    ] }
  }
};

// ---------- M841 Mode ----------
NOTES.M841 = {
  notes: [
    { h: "What is the mode?" },
    { p: "The **mode** is the value that appears most often. It can be a word, not just a number." },
    { ex: { q: "Find the mode: Red, Blue, Green, Blue, Red, Blue, Yellow", w: ["Blue appears 3 times", "Mode = **Blue**"] } },
    { ex: { q: "Find the mode of 4, 7, 2, 7, 9, 3.", w: ["7 appears twice", "Mode = **7**"] } },
    { ex: { q: "The masses of some apples are 250 g, 300 g, 250 g, 400 g, 300 g, 300 g. Find the mode.", w: ["250 g appears twice, 300 g appears 3 times", "Mode = **300 g**"] } },
    { h: "More than one mode" },
    { ex: { q: "Find the mode of 5, 8, 3, 8, 5, 6.", w: ["5 and 8 both appear twice", "Modes are **5 and 8**"] } },
    { p: "If every value appears the same number of times, there is **no mode**." },
    { tip: "The mode is the value, not how many times it appears." }
  ],
  sheet: {
    title: "The Mode",
    toolkit: ["Mode = the value that appears most often", "There can be two modes, or no mode", "The mode can be a word"],
    sections: [
      { name: "Section A – Fluency", note: "Find the mode of each list.", cols: 2, qs: [
        { q: "3, 5, 3, 8, 2", a: "3" },
        { q: "12, 15, 11, 15, 12, 15", a: "15" },
        { q: "Cat, Dog, Fish, Dog, Cat, Dog", a: "Dog" },
        { q: "6, 9, 4, 9, 6, 2, 9", a: "9" },
        { q: "Red, Blue, Red, Green, Blue, Red, Pink", a: "Red" },
        { q: "21, 18, 21, 19, 18, 20", a: "18 and 21" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["List", "Mode"], rows: [
        { cells: ["2, 2, 5, 7, 7, 7", null], ans: [null, "7"] },
        { cells: ["Tea, Coffee, Tea, Water, Coffee, Tea", null], ans: [null, "Tea"] },
        { cells: ["1.5, 2.0, 1.5, 3.5, 2.0", null], ans: [null, "1.5 and 2.0"] },
        { cells: ["4, 8, 1, 6", null], ans: [null, "No mode"] },
        { cells: ["−2, 3, −2, 0, 3, −2", null], ans: [null, "−2"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "The shoe sizes of eight pupils are 5, 6, 4, 6, 7, 5, 6, 8. What is the modal shoe size?", a: "6" },
        { q: "The lengths of some worms are 12.5 cm, 13.0 cm, 12.5 cm, 14.0 cm, 13.0 cm, 13.0 cm and 12.0 cm. Find the mode.", a: "13.0 cm", w: ["12.5 appears twice, 13.0 appears 3 times"] },
        { q: "Nine pupils said how they travel to school: Bus, Car, Walk, Bus, Bike, Car, Bus, Walk, Car. Find the mode.", a: "Bus and Car", w: ["Bus 3, Car 3, Walk 2, Bike 1"] },
        { q: "Pupils chose their favourite colour. Explain why you can find the mode of their answers but not the median.", a: "Colours are words. You can count the most common one, but you cannot put them in order of size" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Write a list of five numbers with a mode of 4 and a range of 6.", a: "For example 2, 4, 4, 5, 8", w: ["4 must appear most often", "Largest − smallest = 6"] },
        { q: "Here is a list: 4, 9, 6, 9, x. The list has two modes. What could x be?", a: "x = 4 or x = 6", w: ["x = 4 gives modes 4 and 9", "x = 6 gives modes 6 and 9"] },
        { q: "Five cards have a mode of 8, a median of 6 and the smallest card is 2. Write down a possible set of cards.", a: "For example 2, 4, 6, 8, 8" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the mode of 5, 9, 5, 12, 9, 9.", lines: ["The mode is 3 because 9 appears 3 times"], a: "9", w: ["The mode is the value itself, not how many times it appears"] },
        { q: "Find the mode of 2, 6, 8, 11.", lines: ["The mode is 0"], a: "No mode", w: ["Every value appears once, so there is no mode. 0 is not in the list"] }
      ] }
    ],
    ext: { qs: [
      { q: "A football team scored 0 goals in 4 matches, 1 goal in 7 matches, 2 goals in 5 matches and 3 goals in 2 matches. What is the modal number of goals?", a: "1 goal", w: ["1 goal happened most often (7 times). The mode is 1, not 7"] },
      { q: "What is the modal letter in the word MISSISSIPPI?", a: "I and S", w: ["I: 4, S: 4, P: 2, M: 1"] },
      { q: "Add one number to 3, 5, 5, 8, 8 so that there is only one mode.", a: "5 or 8" },
      { q: "Write down six numbers where the mode, the median and the range are all 5.", a: "For example 2, 5, 5, 5, 6, 7", w: ["Mode 5", "Median (5 + 5) ÷ 2 = 5", "Range 7 − 2 = 5"] }
    ] }
  }
};

// ---------- M940 Mean ----------
NOTES.M940 = {
  notes: [
    { h: "What is the mean?" },
    { key: ["Mean = total of the values ÷ how many values there are"] },
    { ex: { q: "Find the mean of 3, 5, 8, 4.", w: ["Total: 3 + 5 + 8 + 4 = 20", "4 values", "20 ÷ 4 = **5**"] } },
    { ex: { q: "Find the mean of 6, 0, 4, 2.", w: ["Total: 12", "0 is still a value, so there are 4 values", "12 ÷ 4 = **3**"] } },
    { ex: { q: "Five books cost £4, £6, £4, £4 and £7. Find the mean cost.", w: ["Total: £25", "25 ÷ 5 = **£5**"] } },
    { ex: { q: "Find the mean of 1.2, 2.5, 3.1, 1.6.", w: ["Total: 8.4", "8.4 ÷ 4 = **2.1**"] } },
    { h: "Working backwards" },
    { ex: { q: "Six children have a mean age of 11. What is the total of their ages?", w: ["Total = mean × how many", "11 × 6 = **66**"] } },
    { ex: { q: "Five numbers have a mean of 7. Four of them are 4, 9, 6 and 8. Find the fifth number.", w: ["Total of all five: 7 × 5 = 35", "Total of the four: 4 + 9 + 6 + 8 = 27", "35 − 27 = **8**"] } },
    { tip: "Check your mean sits between the smallest and largest values." }
  ],
  sheet: {
    title: "The Mean",
    toolkit: ["Mean = total ÷ how many", "Zeros count as values", "Total = mean × how many"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the mean of each list.", cols: 2, qs: [
        { q: "2, 4, 6", a: "4", w: ["12 ÷ 3"] },
        { q: "3, 7, 5, 9", a: "6", w: ["24 ÷ 4"] },
        { q: "8, 0, 5, 3", a: "4", w: ["16 ÷ 4"] },
        { q: "1, 9, 4, 6, 5", a: "5", w: ["25 ÷ 5"] },
        { q: "12, 15, 18", a: "15", w: ["45 ÷ 3"] },
        { q: "0, 7, 3, 0, 5", a: "3", w: ["15 ÷ 5"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["List", "Total", "How many", "Mean"], rows: [
        { cells: ["4, 6, 8, 10", null, null, null], ans: [null, "28", "4", "7"] },
        { cells: ["5, 5, 5, 9", null, null, null], ans: [null, "24", "4", "6"] },
        { cells: ["1.5, 2.5, 3.5", null, null, null], ans: [null, "7.5", "3", "2.5"] },
        { cells: ["Not given", null, "5", "6"], ans: [null, "30", null, null] },
        { cells: ["Not given", null, "4", "4.5"], ans: [null, "18", null, null] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Five sandwiches cost £3, £5, £3, £3 and £6. Work out the mean cost.", a: "£4", w: ["20 ÷ 5"] },
        { q: "The heights of four children are 1.4 m, 1.6 m, 1.5 m and 1.3 m. Work out the mean height.", a: "1.45 m", w: ["5.8 ÷ 4"] },
        { q: "A team scored 2, 0, 3, 1, 0 and 3 goals in six matches. Work out the mean number of goals.", a: "1.5", w: ["9 ÷ 6"] },
        { q: "Eight pupils have a mean score of 15 in a quiz. What is the total of their scores?", a: "120", w: ["15 × 8"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "Four numbers have a mean of 6. Three of them are 5, 8 and 4. Find the fourth.", a: "7", w: ["6 × 4 = 24", "5 + 8 + 4 = 17", "24 − 17"] },
        { q: "Five numbers have a mean of 10. Four of them are 12, 7, 9 and 15. Find the fifth.", a: "7", w: ["10 × 5 = 50", "12 + 7 + 9 + 15 = 43", "50 − 43"] },
        { q: "Three numbers have a mean of 8. A fourth number is added and the mean becomes 9. What number was added?", a: "12", w: ["Old total 8 × 3 = 24", "New total 9 × 4 = 36", "36 − 24"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the mean of 4, 0, 6, 2.", lines: ["4 + 6 + 2 = 12", "12 ÷ 3 = 4"], a: "3", w: ["0 is a value, so there are 4 values", "12 ÷ 4"] },
        { q: "Find the mean of 3, 5, 10.", lines: ["The middle value is 5, so the mean is 5"], a: "6", w: ["That is the median. Mean = total ÷ how many", "18 ÷ 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "Write down five different whole numbers with a mean of 4.", a: "For example 1, 2, 4, 5, 8", w: ["They must add up to 20"] },
      { q: "Four friends have a mean age of 12. A fifth friend joins and the mean age becomes 13. How old is the fifth friend?", a: "17", w: ["4 × 12 = 48", "5 × 13 = 65", "65 − 48"] },
      { q: "Mia has a mean score of 70 after 5 tests. What must she score in the 6th test to raise her mean to 72?", a: "82", w: ["5 × 70 = 350", "6 × 72 = 432", "432 − 350"] },
      { q: "The mean of x, x + 2 and x + 4 is 10. Work out x.", a: "x = 8", w: ["Total = 3x + 6 = 30", "3x = 24"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M328.t = [
  ["Here is a list: 12, 6, 21, 9, 15. Find:", [["a) the maximum", 21], ["b) the minimum", 6], ["c) the range", 15]], "Range = largest − smallest.", ["a) **21**", "b) **6**", "c) 21 − 6 = **15**"]],
  ["The lengths of some snakes are 1.8 m, 3.2 m, 2.5 m, 0.9 m and 2.1 m. Work out the range.", 2.3, "Largest − smallest.", ["3.2 − 0.9", "2.3 m"], { u: "m" }],
  ["Work out the range of these temperatures: ~2°C, −6°C, 4°C, −1°C, 7°C~", 13, "Highest − lowest: 7 − (−6).", ["Highest 7°C, lowest −6°C", "7 − (−6) = 7 + 6", "13°C"], { u: "°C" }],
  ["The range of a set of numbers is 14. The minimum is 37. What is the maximum?", 51, "Maximum = minimum + range.", ["37 + 14 = 51"]]
];
NOTES.M328.g = [["Range = largest value [?−|-|minus|subtract] smallest value.", "The range of 3, 10, 7 is [?7]."], null, "The range shows how spread out the data is."];
NOTES.M934.t = [
  ["Find the median of 3, 4, 8, 12, 15.", 8, "They are in order already. Find the middle one.", ["The middle value is 8"]],
  ["Find the median of 9, 2, 7, 11, 2, 5, 10.", 7, "Put them in order first.", ["In order: 2, 2, 5, 7, 9, 10, 11", "The 4th value is the middle", "7"]],
  ["Find the median temperature: ~−3°C, 2°C, −8°C, 5°C, −1°C~", -1, "Put them in order, smallest first.", ["In order: −8, −3, −1, 2, 5", "−1°C"], { u: "°C" }],
  ["Find the median of 16, 12, 18, 16, 10, 21.", 16, "Six values: the median is halfway between the 3rd and 4th.", ["In order: 10, 12, 16, 16, 18, 21", "Middle pair: 16 and 16", "16"]],
  ["Find the median of 5, 14, 8, 11, 3, 12, 16, 10.", 10.5, "Eight values: find the middle pair and go halfway.", ["In order: 3, 5, 8, 10, 11, 12, 14, 16", "Middle pair: 10 and 11", "10.5"]],
  ["The heights of six plants are 12 cm, 25 cm, 31 cm, 18 cm, 28 cm and 20 cm. Find the median.", 22.5, "In order, then halfway between the middle two.", ["In order: 12, 18, 20, 25, 28, 31", "(20 + 25) ÷ 2 = 22.5 cm"], { u: "cm" }],
  ["Find the median of 6.4, 8.2, 3.6, 5.8.", 6.1, "In order: 3.6, 5.8, 6.4, 8.2.", ["(5.8 + 6.4) ÷ 2 = 12.2 ÷ 2", "6.1"]]
];
NOTES.M934.g = [["To find the median, first put the values in [?order].", "The median of 1, 4, 6, 9 is [?5]."], ["order", "middle"]];
NOTES.M841.t = [
  ["Find the mode: Cat, Dog, Fish, Dog, Cat, Dog, Bird", "Dog", "Which one appears most often?", ["Dog appears 3 times", "Dog"]],
  ["Find the mode of 6, 2, 9, 2, 5, 8.", 2, "Which number appears most often?", ["2 appears twice", "2"]],
  ["The shoe sizes of some pupils are 5, 6, 4, 6, 5, 6, 7. Find the mode.", 6, "Count how many times each size appears.", ["5 appears twice, 6 appears 3 times", "6"]],
  ["Find the modes of 3, 9, 4, 9, 3, 7.", { set: "3, 9" }, "Two numbers appear twice each.", ["3 and 9 both appear twice", "3 and 9"]]
];
NOTES.M841.g = [["The mode is the value that appears [?most] often.", "The mode of 2, 5, 5, 8 is [?5]."], ["most", "least", "5", "2"]];
NOTES.M940.t = [
  ["Find the mean of 4, 7, 9, 8.", 7, "Add them up, then divide by 4.", ["Total: 28", "28 ÷ 4 = 7"]],
  ["Find the mean of 5, 0, 3, 8.", 4, "0 is still a value, so there are 4 values.", ["Total: 16", "16 ÷ 4 = 4"]],
  ["Four games cost £8, £5, £8 and £11. Find the mean cost.", 8, "Total ÷ 4.", ["Total: £32", "32 ÷ 4 = £8"], { pre: "£" }],
  ["Find the mean of 2.4, 1.5, 3.3, 2.8.", 2.5, "Add them, then divide by 4.", ["Total: 10", "10 ÷ 4 = 2.5"]],
  ["Eight dogs have a mean mass of 9 kg. What is their total mass?", 72, "Total = mean × how many.", ["9 × 8 = 72 kg"], { u: "kg" }],
  ["Four numbers have a mean of 6. Three of them are 3, 8 and 5. Find the fourth number.", 8, "Total of all four: 6 × 4.", ["6 × 4 = 24", "3 + 8 + 5 = 16", "24 − 16 = 8"]]
];
NOTES.M940.g = [["Mean = total of the values [?÷|divided by] how many values there are.", "The mean of 2, 4, 6 is [?4]."], ["÷", "×", "4", "12"]];
})();
