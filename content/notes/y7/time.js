// Year 7 Autumn: Time. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { clock, clocks, cal } = window.Y7D;
const { tbl } = window.D;
const blank = () => clock({ h: 0, m: 0, hands: "none" }, "A blank clock face with no hands.");
const cl = (h, m, label) => clock({ h, m }, label);

// ---------- M515 Converting units of time ----------
NOTES.M515 = {
  notes: [
    { h: "Units of time" },
    { key: ["60 seconds = 1 minute", "60 minutes = 1 hour", "24 hours = 1 day", "7 days = 1 week"] },
    { p: "To change to a **smaller** unit, multiply. To change to a **bigger** unit, divide." },
    { ex: { q: "What is 5 hours in minutes? What is 420 minutes in hours?", w: ["5 × 60 = **300 minutes**", "420 ÷ 60 = **7 hours**"] } },
    { h: "Mixed units" },
    { ex: { q: "Convert 4 hours and 23 minutes into minutes.", w: ["4 hours = 4 × 60 = 240 minutes", "240 + 23 = **263 minutes**"] } },
    { ex: { q: "Convert 7 minutes and 12 seconds into seconds.", w: ["7 × 60 = 420 seconds", "420 + 12 = **432 seconds**"] } },
    { ex: { q: "Convert 230 seconds into minutes and seconds.", w: ["3 minutes = 180 seconds (4 minutes = 240 is too many)", "230 − 180 = 50", "**3 minutes 50 seconds**"] } },
    { ex: { q: "Convert 135 minutes into hours and minutes.", w: ["2 hours = 120 minutes", "135 − 120 = 15", "**2 hours 15 minutes**"] } },
    { h: "Days, weeks and fractions of time" },
    { ex: { q: "How many days are there in 9 weeks?", w: ["9 × 7 = **63 days**"] } },
    { ex: { q: "How many hours are there in three and a half days?", w: ["3 days = 3 × 24 = 72 hours", "Half a day = 12 hours", "72 + 12 = **84 hours**"] } },
    { ex: { q: "How many minutes are there in an hour and a quarter?", w: ["A quarter of an hour = 60 ÷ 4 = 15 minutes", "60 + 15 = **75 minutes**"] } },
    { ex: { q: "How many seconds are there in 2 hours and 5 minutes?", w: ["2 hours 5 minutes = 125 minutes", "125 × 60 = **7500 seconds**"] } },
    { tip: "Time is not a decimal system: 1.5 hours is 1 hour 30 minutes, not 1 hour 50 minutes." }
  ],
  sheet: {
    title: "Converting Units of Time",
    intro: "Multiply to change to a smaller unit. Divide to change to a bigger unit.",
    toolkit: ["60 seconds = 1 minute      60 minutes = 1 hour", "24 hours = 1 day      7 days = 1 week"],
    sections: [
      { name: "Section A – Fluency", note: "Convert:", cols: true, qs: [
        { q: "6 hours into minutes", a: "360 minutes" },
        { q: "180 minutes into hours", a: "3 hours" },
        { q: "4 weeks into days", a: "28 days" },
        { q: "2 days into hours", a: "48 hours" },
        { q: "5 minutes into seconds", a: "300 seconds" },
        { q: "540 seconds into minutes", a: "9 minutes" },
        { q: "1 hour 45 minutes into minutes", a: "105 minutes" },
        { q: "3 minutes 20 seconds into seconds", a: "200 seconds" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Hours and minutes", "Minutes"], rows: [
        { cells: ["2 hours 10 minutes", null], ans: [null, "130"] },
        { cells: ["5 hours 35 minutes", null], ans: [null, "335"] },
        { cells: [null, "95"], ans: ["1 hour 35 minutes", null] },
        { cells: [null, "200"], ans: ["3 hours 20 minutes", null] },
        { cells: [null, "128"], ans: ["2 hours 8 minutes", null] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A film lasts 2 hours and 18 minutes. How many minutes is this?", a: "138 minutes", w: ["2 × 60 = 120", "120 + 18"] },
        { q: "Amir ran for 650 seconds. Write this in minutes and seconds.", a: "10 minutes 50 seconds", w: ["10 minutes = 600 seconds", "650 − 600 = 50"] },
        { q: "How many hours are there in two and a quarter days?", a: "54 hours", w: ["2 × 24 = 48", "A quarter of 24 = 6", "48 + 6"] },
        { q: "How many minutes are there in three quarters of an hour?", a: "45 minutes", w: ["60 ÷ 4 = 15", "3 × 15"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "How many seconds are there in 1 hour and 15 minutes?", a: "4500 seconds", w: ["1 hour 15 minutes = 75 minutes", "75 × 60"] },
        { q: "A school holiday lasts 3 weeks and 4 days. How many days is this?", a: "25 days", w: ["3 × 7 = 21", "21 + 4"] },
        { q: "Put these in order, shortest first: 2.5 hours, 145 minutes, 2 hours 20 minutes, 8000 seconds.", a: "8000 seconds, 2 hours 20 minutes, 145 minutes, 2.5 hours", w: ["2.5 hours = 150 minutes", "2 hours 20 minutes = 140 minutes", "8000 seconds = 133 minutes 20 seconds"] },
        { q: "How many hours are there in one and a half weeks?", a: "252 hours", w: ["1.5 weeks = 7 + 3.5 = 10.5 days", "10.5 × 24"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 2.5 hours in hours and minutes.", lines: ["2.5 hours = 2 hours 50 minutes"], a: "2 hours 30 minutes", w: ["0.5 of an hour is half of 60 minutes, which is 30 minutes"] },
        { q: "Convert 260 seconds into minutes and seconds.", lines: ["260 ÷ 60 = 4.33, so 4 minutes 33 seconds"], a: "4 minutes 20 seconds", w: ["4 × 60 = 240", "260 − 240 = 20 seconds left over"] }
      ] }
    ],
    ext: { qs: [
      { q: "A train journey takes 3 hours and 40 minutes. A bus journey takes 230 minutes. Which is quicker, and by how many minutes?", a: "The train, by 10 minutes", w: ["Train: 3 × 60 + 40 = 220 minutes", "230 − 220 = 10"] },
      { q: "How many seconds are there in one day?", a: "86 400 seconds", w: ["24 × 60 = 1440 minutes", "1440 × 60"] },
      { q: "Sam sleeps for 9 hours every night. How long does Sam sleep in 2 weeks? Give your answer in days and hours.", a: "5 days 6 hours", w: ["14 × 9 = 126 hours", "126 ÷ 24 = 5 remainder 6"] },
      { q: "A song lasts 3 minutes 45 seconds. A playlist has 8 of these songs. How long is the playlist in minutes?", a: "30 minutes", w: ["3 minutes 45 seconds = 225 seconds", "225 × 8 = 1800 seconds", "1800 ÷ 60"] }
    ] }
  }
};

// ---------- M892 Using clocks ----------
NOTES.M892 = {
  notes: [
    { h: "Reading a clock" },
    { p: "The **short** hand shows the hour. The **long** hand shows the minutes. Each number is 5 minutes for the long hand." },
    { ex: { q: "Draw hands on a clock to show four o'clock.", svg: cl(4, 0, "Clock showing 4 o'clock."), w: ["Long hand on 12", "Short hand on **4**"] } },
    { ex: { q: "Draw hands on a clock to show half past ten.", svg: cl(10, 30, "Clock showing half past ten."), w: ["Long hand on 6", "Short hand **halfway between 10 and 11**"] } },
    { h: "Quarter past and quarter to" },
    { ex: { q: "Write down the times shown on these clocks.", svg: clocks([{ h: 7, m: 15, cap: "a" }, { h: 5, m: 45, cap: "b" }], "Clock a shows quarter past seven. Clock b shows quarter to six."), w: ["a) Long hand on 3: **quarter past seven**", "b) Long hand on 9, short hand nearly at 6: **quarter to six**"] } },
    { h: "Minutes in fives" },
    { ex: { q: "How many minutes past 3 o'clock is shown on this clock?", svg: cl(3, 25, "Clock showing 25 minutes past 3."), w: ["The long hand is on 5", "5 × 5 = **25 minutes**"] } },
    { ex: { q: "Where does the long hand go to show ten to four?", w: ["10 minutes before the 12", "The long hand points to **10**, and the short hand is nearly at 4"] } },
    { h: "12-hour and 24-hour clock" },
    { key: ["am: from midnight to midday     pm: from midday to midnight", "24-hour clock: add 12 to the hour for pm times (but 12 pm stays 12)", "Always write four digits: 7.05 am = 07:05"] },
    { table: { head: ["12-hour clock", "24-hour clock"], rows: [["2.45 am", "02:45"], ["2.45 pm", "14:45"], ["12.10 am", "00:10"], ["12.30 pm", "12:30"]] } },
    { ex: { q: "Write 19:35 using the 12-hour clock.", w: ["19 is more than 12, so it is pm", "19 − 12 = 7", "**7.35 pm**"] } },
    { ex: { q: "This clock shows a time in the evening. Write it using the 24-hour clock.", svg: cl(8, 14, "Clock showing 14 minutes past 8."), w: ["Short hand just past 8, long hand 4 marks past the 2: 8.14", "Evening, so pm: 8 + 12 = 20", "**20:14**"] } },
    { tip: "Midnight is 00:00 on a 24-hour clock, and midday is 12:00." }
  ],
  sheet: {
    title: "Using Clocks",
    intro: "Read the long hand for the minutes and the short hand for the hour.",
    toolkit: ["Short hand: hours      Long hand: minutes", "pm times: add 12 to the hour      3.20 pm = 15:20"],
    sections: [
      { name: "Section A – Fluency", note: "Write down the time shown on each clock.", cols: true, qs: [
        { q: "", svg: cl(9, 0, "Clock showing 9 o'clock."), a: "9 o'clock" },
        { q: "", svg: cl(2, 30, "Clock showing half past two."), a: "Half past two" },
        { q: "", svg: cl(11, 15, "Clock showing quarter past eleven."), a: "Quarter past eleven" },
        { q: "", svg: cl(6, 45, "Clock showing quarter to seven."), a: "Quarter to seven" },
        { q: "", svg: cl(4, 20, "Clock showing 20 past 4."), a: "20 minutes past 4" },
        { q: "", svg: cl(12, 35, "Clock showing 25 to 1."), a: "25 minutes to 1 (12.35)" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["12-hour clock", "24-hour clock"], rows: [
        { cells: ["4.15 am", null], ans: [null, "04:15"] },
        { cells: ["4.15 pm", null], ans: [null, "16:15"] },
        { cells: [null, "21:40"], ans: ["9.40 pm", null] },
        { cells: ["11.05 am", null], ans: [null, "11:05"] },
        { cells: [null, "00:25"], ans: ["12.25 am", null] },
        { cells: [null, "13:50"], ans: ["1.50 pm", null] }
      ] } },
      { name: "Section C – Applied", cols: 2, qs: [
        { q: "Draw hands on the clock to show half past three.", svg: blank(), a: "Long hand on 6, short hand halfway between 3 and 4", asvg: cl(3, 30, "Clock showing half past three.") },
        { q: "Draw hands on the clock to show twenty to nine.", svg: blank(), a: "Long hand on 8, short hand nearly at 9", asvg: cl(8, 40, "Clock showing twenty to nine.") },
        { q: "Lara's lesson starts at 1.25 pm. Write this using the 24-hour clock.", a: "13:25" },
        { q: "A train leaves at 22:05. Write this using the 12-hour clock.", a: "10.05 pm" }
      ] },
      { name: "Section D – Harder", cols: 2, qs: [
        { q: "This clock shows a time in the morning. Write it using the 24-hour clock.", svg: cl(10, 23, "Clock showing 23 minutes past 10."), a: "10:23" },
        { q: "This clock shows a time in the afternoon. Write it using the 24-hour clock.", svg: cl(5, 38, "Clock showing 38 minutes past 5."), a: "17:38" },
        { q: "This clock shows a time just after midnight. Write it using the 24-hour clock.", svg: cl(2, 52, "Clock showing 52 minutes past 2."), a: "02:52" },
        { q: "Draw hands on the clock to show 15:10.", svg: blank(), a: "Long hand on 2, short hand just past 3", asvg: cl(3, 10, "Clock showing ten past three.") }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 7.30 pm using the 24-hour clock.", lines: ["7.30 pm = 07:30"], a: "19:30", w: ["07:30 is the morning. For pm, add 12 to the hour: 7 + 12 = 19"] },
        { q: "Write down the time shown on the clock.", svg: cl(4, 45, "Clock showing quarter to five."), lines: ["Quarter to four"], a: "Quarter to five", w: ["The short hand is nearly at 5, so it is 15 minutes before 5 o'clock"] }
      ] }
    ],
    ext: { qs: [
      { q: "The clock shows a time in the morning. How many minutes is it until midday?", svg: cl(10, 45, "Clock showing quarter to eleven."), a: "75 minutes", w: ["10.45 to 11.00 is 15 minutes", "11.00 to 12.00 is 60 minutes"] },
      { q: "How many degrees does the long hand turn through in 20 minutes?", a: "120°", w: ["60 minutes is a full turn of 360°", "20 minutes is a third of a turn: 360 ÷ 3"] },
      { q: "Write 12.05 am and 12.05 pm using the 24-hour clock.", a: "00:05 and 12:05", w: ["12.05 am is just after midnight", "12.05 pm is just after midday"] },
      { q: "A clock shows 23:48. What time will it be 30 minutes later? Give your answer using the 12-hour clock.", a: "12.18 am", w: ["23:48 + 12 minutes = 00:00", "18 more minutes: 00:18"] }
    ] }
  }
};

// ---------- M627 Calculating with time ----------
NOTES.M627 = {
  notes: [
    { h: "Adding and subtracting hours and minutes" },
    { p: "Add or subtract the **hours** first, then the **minutes**." },
    { ex: { q: "What time is 3 hours and 15 minutes later than 5.30 pm?", w: ["5.30 pm + 3 hours = 8.30 pm", "8.30 pm + 15 minutes = **8.45 pm**"] } },
    { ex: { q: "The clock shows a time in the morning. What time was it 2 hours and 20 minutes earlier?", svg: cl(9, 50, "Clock showing ten to ten."), w: ["The clock shows 9.50 am", "9.50 − 2 hours = 7.50", "7.50 − 20 minutes = **7.30 am**"] } },
    { h: "Going past the hour" },
    { p: "Count to the hour first, then carry on." },
    { ex: { q: "What time is 35 minutes later than 4.40 pm?", w: ["20 minutes takes you to 5.00 pm", "35 − 20 = 15 more minutes", "**5.15 pm**"] } },
    { ex: { q: "What time was it 45 minutes before 08:20? Use the 24-hour clock.", w: ["20 minutes back takes you to 08:00", "45 − 20 = 25 more minutes back", "**07:35**"] } },
    { h: "How long?" },
    { p: "Count on: to the next hour, then whole hours, then the minutes left." },
    { ex: { q: "A film started at 14:35 and finished at 17:10. How long was it?", w: ["14:35 to 15:00 is 25 minutes", "15:00 to 17:00 is 2 hours", "17:00 to 17:10 is 10 minutes", "**2 hours 35 minutes**"] } },
    { ex: { q: "The clocks show the start and finish of a journey in the afternoon. How long did it take?", svg: clocks([{ h: 1, m: 20, cap: "Start" }, { h: 6, m: 5, cap: "Finish" }], "Start clock shows 1.20. Finish clock shows 6.05."), w: ["1.20 to 2.00 is 40 minutes", "2.00 to 6.00 is 4 hours", "6.00 to 6.05 is 5 minutes", "**4 hours 45 minutes**"] } },
    { tip: "Do not subtract times like decimals. There are 60 minutes in an hour, not 100." }
  ],
  sheet: {
    title: "Calculating with Time",
    intro: "Count to the next hour, then whole hours, then the minutes left.",
    toolkit: ["Count on to the next hour, then whole hours, then the minutes left", "60 minutes = 1 hour"],
    sections: [
      { name: "Section A – Fluency", cols: 2, qs: [
        { q: "What time is 2 hours 15 minutes after 3.10 pm?", a: "5.25 pm" },
        { q: "What time is 4 hours 30 minutes after 07:05?", a: "11:35" },
        { q: "What time was it 1 hour 20 minutes before 9.45 am?", a: "8.25 am" },
        { q: "What time was it 3 hours 5 minutes before 18:50?", a: "15:45" },
        { q: "What time is 25 minutes after 6.50 pm?", a: "7.15 pm" },
        { q: "What time is 40 minutes after 11:35?", a: "12:15" },
        { q: "What time was it 30 minutes before 4.10 pm?", a: "3.40 pm" },
        { q: "What time was it 50 minutes before 13:25?", a: "12:35" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Start", "Finish", "Time taken"], rows: [
        { cells: ["09:15", "10:40", null], ans: [null, null, "1 h 25 min"] },
        { cells: ["13:50", "15:20", null], ans: [null, null, "1 h 30 min"] },
        { cells: ["08:35", null, "2 h 40 min"], ans: [null, "11:15", null] },
        { cells: [null, "17:05", "45 min"], ans: ["16:20", null, null] },
        { cells: ["22:30", "01:15", null], ans: [null, null, "2 h 45 min"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A cake goes in the oven at 2.45 pm. It needs 1 hour and 25 minutes. When should it come out?", a: "4.10 pm", w: ["2.45 + 1 hour = 3.45", "15 minutes to 4.00, then 10 more"] },
        { q: "Maya started a walk at 10:40 and finished at 13:15. How long was she walking for?", a: "2 hours 35 minutes", w: ["20 minutes to 11:00", "2 hours to 13:00", "15 minutes to 13:15"] },
        { q: "The clocks show when a football match started and finished in the afternoon. How long did it last?", svg: clocks([{ h: 2, m: 55, cap: "Start" }, { h: 4, m: 50, cap: "Finish" }], "Start clock shows 2.55. Finish clock shows 4.50."), a: "1 hour 55 minutes", w: ["2.55 to 3.00 is 5 minutes", "3.00 to 4.00 is 1 hour", "4.00 to 4.50 is 50 minutes"] },
        { q: "A bus arrived at 16:05. The journey took 50 minutes. What time did it leave?", a: "15:15", w: ["5 minutes back to 16:00", "45 more minutes back"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "A film lasting 2 hours 40 minutes finished at 21:10. What time did it start?", a: "18:30", w: ["21:10 − 2 hours = 19:10", "19:10 − 40 minutes"] },
        { q: "Lessons are 55 minutes long. School starts at 08:40 with 3 lessons in a row. When does the third lesson end?", a: "11:25", w: ["3 × 55 = 165 minutes = 2 hours 45 minutes", "08:40 + 2 hours 45 minutes"] },
        { q: "The clocks show the start (morning) and finish (afternoon) of a school trip. How long did it last?", svg: clocks([{ h: 8, m: 35, cap: "Start" }, { h: 3, m: 20, cap: "Finish" }], "Start clock shows 8.35. Finish clock shows 3.20."), a: "6 hours 45 minutes", w: ["8.35 to 9.00 is 25 minutes", "9.00 am to 3.00 pm is 6 hours", "3.00 to 3.20 is 20 minutes"] },
        { q: "Ali leaves at 07:48. His journey takes 1 hour 27 minutes. When does he arrive?", a: "09:15", w: ["07:48 + 1 hour = 08:48", "12 minutes to 09:00, then 15 more"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "How long is it from 09:45 to 11:20?", lines: ["11.20 − 9.45 = 1.75, so 1 hour 75 minutes"], a: "1 hour 35 minutes", w: ["Time is not a decimal", "15 minutes to 10:00, 1 hour to 11:00, 20 minutes to 11:20"] },
        { q: "What time is 40 minutes after 3.30 pm?", lines: ["3.30 + 40 minutes = 3.70 pm"], a: "4.10 pm", w: ["30 minutes takes you to 4.00 pm, then 10 more minutes"] }
      ] }
    ],
    ext: { qs: [
      { q: "A plane leaves at 22:40. The flight takes 3 hours 35 minutes. What time does it land?", a: "02:15", w: ["22:40 + 3 hours = 01:40", "20 minutes to 02:00, then 15 more"] },
      { q: "Zara's bus took 1 hour 10 minutes. Then she walked for 25 minutes. She arrived at 09:05. When did she set off?", a: "07:30", w: ["Total: 1 hour 35 minutes", "09:05 − 1 hour = 08:05", "08:05 − 35 minutes"] },
      { q: "A lesson started at the time on the clock, in the morning. It lasted 1 hour 15 minutes. When did it end?", svg: cl(10, 50, "Clock showing ten to eleven."), a: "12.05 pm", w: ["10.50 + 1 hour = 11.50", "10 minutes to 12.00, then 5 more"] },
      { q: "A train runs from 08:52 to 11:17. A coach runs from 13:40 to 16:00. Which journey is longer, and by how much?", a: "The train, by 5 minutes", w: ["Train: 8 minutes + 2 hours + 17 minutes = 2 hours 25 minutes", "Coach: 20 minutes + 2 hours = 2 hours 20 minutes"] }
    ] }
  }
};

// ---------- M963 Using timetables ----------
const busA = tbl([["Station Road", "07:15", "08:05", "09:20"], ["Market Square", "07:32", "08:22", "09:37"], ["Park Lane", "07:50", "08:40", "09:55"], ["Hospital", "08:06", "08:56", "10:11"]], "Bus timetable. Station Road 07:15, 08:05, 09:20. Market Square 07:32, 08:22, 09:37. Park Lane 07:50, 08:40, 09:55. Hospital 08:06, 08:56, 10:11.", 80);
const films = tbl([["Film", "Starts", "Ends"], ["Space Race", "17:30", "19:05"], ["Dino Days", "19:15", "21:00"], ["Night Owl", "21:10", "23:25"]], "Cinema times. Space Race 17:30 to 19:05. Dino Days 19:15 to 21:00. Night Owl 21:10 to 23:25.", 80);
const busB = tbl([["Hill Top", "06:50", "08:15", "10:40"], ["Library", "07:04", "08:29", "10:54"], ["High Street", "07:21", "08:46", "11:11"], ["Station", "07:35", "09:00", "11:25"]], "Bus timetable. Hill Top 06:50, 08:15, 10:40. Library 07:04, 08:29, 10:54. High Street 07:21, 08:46, 11:11. Station 07:35, 09:00, 11:25.", 80);
const films2 = tbl([["Film", "Starts", "Ends"], ["Robot Run", "16:45", "18:20"], ["Lost Island", "18:35", "20:50"], ["Moon Base", "21:05", "23:15"]], "Cinema times. Robot Run 16:45 to 18:20. Lost Island 18:35 to 20:50. Moon Base 21:05 to 23:15.", 80);
const busC = tbl([["Oak Road", "07:12", "07:42", "08:12"], ["Mill Lane", "07:26", "07:56", "08:26"], ["College", "07:45", "08:15", "08:45"]], "Bus timetable. Oak Road 07:12, 07:42, 08:12. Mill Lane 07:26, 07:56, 08:26. College 07:45, 08:15, 08:45.", 80);
NOTES.M963 = {
  notes: [
    { h: "Reading a timetable" },
    { p: "Each **column** is one journey. Read down the column to see when it reaches each stop." },
    { ex: { q: "How long does the 08:05 bus take to get from Station Road to Hospital?", svg: busA, w: ["Read down the 08:05 column: it reaches Hospital at 08:56", "08:05 to 08:56 is **51 minutes**"] } },
    { h: "What is happening now?" },
    { ex: { q: "Jo arrives at the cinema at 8.10 pm. Which film is showing? How many minutes of it are left?", svg: films, w: ["8.10 pm = 20:10", "Dino Days runs from 19:15 to 21:00: **Dino Days**", "20:10 to 21:00 is **50 minutes**"] } },
    { h: "Journeys that take the same time" },
    { ex: { q: "Every train takes the same time from Exeter to Bristol. Find the missing time.", svg: tbl([["Exeter", "06:48", "09:12", "11:05"], ["Bristol", "07:59", "10:23", "?"]], "Train timetable. Exeter 06:48, 09:12, 11:05. Bristol 07:59, 10:23, missing.", 80), w: ["06:48 to 07:59 is 1 hour 11 minutes", "11:05 + 1 hour 11 minutes = **12:16**"] } },
    { ex: { q: "Every train takes the same time from Leeds to York. Find the missing time.", svg: tbl([["Leeds", "07:10", "?", "13:25"], ["York", "07:38", "10:02", "13:53"]], "Train timetable. Leeds 07:10, missing, 13:25. York 07:38, 10:02, 13:53.", 80), w: ["07:10 to 07:38 is 28 minutes", "10:02 − 28 minutes = **09:34**"] } },
    { h: "Two kinds of transport" },
    { ex: { q: "Dan must be at the Hospital by 10:00. He walks 8 minutes to Station Road. Use the bus timetable at the top. What is the latest time he can leave home?", w: ["The 10:11 bus is too late. The bus that arrives at 08:56 leaves Station Road at 08:05", "08:05 − 8 minutes = **07:57**"] } },
    { tip: "Work backwards from the arrival time when you need to find when to set off." }
  ],
  sheet: {
    title: "Using Timetables",
    intro: "Each column is one journey. Read down the column.",
    toolkit: ["Each column is one journey", "Same journey time: find it from a full column, then use it on the gap"],
    sections: [
      { name: "Section A – Fluency", note: "Use the bus timetable.", svg: busB, qs: [
        { q: "How long does the 06:50 bus take from Hill Top to High Street?", a: "31 minutes" },
        { q: "When does the 08:15 bus from Hill Top reach the Station?", a: "09:00" },
        { q: "How long does the journey from the Library to the Station take?", a: "31 minutes", w: ["07:04 to 07:35"] },
        { q: "Ella must be at the Station by 11:00. Which bus from Hill Top should she catch?", a: "The 08:15 bus", w: ["The 10:40 bus arrives at 11:25, which is too late"] },
        { q: "Ben arrives at the Library at 08:35. How long does he wait for the next bus?", a: "2 hours 19 minutes", w: ["The next bus is at 10:54", "08:35 to 10:54"] }
      ] },
      { name: "Section B – Complete the timetable", note: "Every train takes the same time between the same stations.", table: { head: ["Station", "Train 1", "Train 2", "Train 3"], rows: [
        { cells: ["Ashford", "07:20", "09:45", null], ans: [null, null, null, "12:10"] },
        { cells: ["Dover", "07:55", null, "12:45"], ans: [null, null, "10:20", null] },
        { cells: ["Ramsgate", null, "11:08", "13:33"], ans: [null, "08:43", null, null] }
      ] } },
      { name: "Section C – Applied", note: "Use the cinema times.", svg: films2, qs: [
        { q: "Kai arrives at 7.40 pm. Which film is showing?", a: "Lost Island", w: ["7.40 pm = 19:40"] },
        { q: "How many minutes of that film are left when Kai arrives?", a: "70 minutes", w: ["19:40 to 20:50"] },
        { q: "How long is Robot Run?", a: "1 hour 35 minutes", w: ["16:45 to 18:20"] },
        { q: "How long is the gap between Lost Island ending and Moon Base starting?", a: "15 minutes" }
      ] },
      { name: "Section D – Working backwards", note: "Use the bus timetable.", svg: busC, qs: [
        { q: "Priya must be at College by 08:20. She walks 6 minutes to Oak Road. What is the latest time she can leave home?", a: "07:36", w: ["The bus reaching College at 08:15 leaves Oak Road at 07:42", "07:42 − 6 minutes"] },
        { q: "Tom leaves home at 07:30 and walks 9 minutes to Mill Lane. When does he get to College?", a: "08:15", w: ["He reaches Mill Lane at 07:39", "The next bus is at 07:56, which reaches College at 08:15"] },
        { q: "Every bus takes the same time. Another bus leaves Oak Road at 08:57. When does it reach College?", a: "09:30", w: ["07:12 to 07:45 is 33 minutes", "08:57 + 33 minutes"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A train leaves at 10:48 and arrives at 12:15. How long is the journey?", lines: ["12.15 − 10.48 = 1.67, so 1 hour 67 minutes"], a: "1 hour 27 minutes", w: ["Time is not a decimal", "12 minutes to 11:00, 1 hour to 12:00, 15 minutes to 12:15"] },
        { q: "A journey always takes 25 minutes. A bus arrives at 09:10. When did it leave?", lines: ["09:10 − 25 minutes = 08:85"], a: "08:45", w: ["10 minutes back takes you to 09:00, then 15 more"] }
      ] }
    ],
    ext: { qs: [
      { q: "A ferry leaves every 40 minutes, starting at 08:20. Kim gets to the port at 11:05. How long does she wait for the next ferry?", a: "35 minutes", w: ["Ferries: 08:20, 09:00, 09:40, 10:20, 11:00, 11:40", "11:05 to 11:40"] },
      { q: "A coach journey takes 2 hours 50 minutes. Coaches leave on the hour and at half past. Rosa must arrive by 13:15. What is the latest coach she can catch?", a: "10:00", w: ["13:15 − 2 hours 50 minutes = 10:25", "The 10:30 coach is too late"] },
      { q: "Lena takes a train for 1 hour 25 minutes, waits 10 minutes, then takes a bus for 35 minutes. She arrives at 16:00. When did her train leave?", a: "13:50", w: ["Total: 1 hour 25 + 10 + 35 = 2 hours 10 minutes", "16:00 − 2 hours 10 minutes"] },
      { q: "Buses keep leaving Oak Road every 30 minutes, and each takes 33 minutes to reach College. How many of these buses reach College before 10:00?", svg: busC, a: "5 buses", w: ["Buses leave at 07:12, 07:42, 08:12, 08:42, 09:12, 09:42", "The 09:12 bus arrives at 09:45. The 09:42 bus arrives at 10:15"] }
    ] }
  }
};

// ---------- M747 Using calendars ----------
NOTES.M747 = {
  notes: [
    { h: "Days in each month" },
    { key: ["30 days: April, June, September, November", "February: 28 days, or 29 in a leap year", "All the other months: 31 days"] },
    { ex: { q: "How many days are in the month shown? What day of the week is the date circled?", svg: cal({ title: "February 2027", start: 0, days: 28, circle: [19] }, "Calendar for February 2027, starting on a Monday. The 19th is circled."), w: ["The last date is 28: **28 days**", "Read up the column: **Friday**"] } },
    { h: "Writing dates" },
    { p: "dd/mm/yyyy means two digits for the day, two for the month, four for the year." },
    { ex: { q: "Write the 7th of June 2028 in the form dd/mm/yyyy. Write 23/11/2030 in words.", w: ["June is month 6: **07/06/2028**", "Month 11 is November: **23rd November 2030**"] } },
    { h: "Counting on and back" },
    { ex: { q: "A seed was planted on the date circled. It sprouted 9 days later. What date did it sprout?", svg: cal({ title: "March 2027", start: 0, days: 31, circle: [26] }, "Calendar for March 2027, starting on a Monday. The 26th is circled."), w: ["5 days takes you to 31st March", "4 more days: 4th April", "**04/04/2027**"] } },
    { ex: { q: "Invites were sent on 3rd May. The party is on 21st May. How many days before the party were the invites sent?", w: ["21 − 3 = **18 days**"] } },
    { ex: { q: "Ruby got home from holiday on 15/07/2027. The holiday started 1 week and 5 days earlier. When did it start?", w: ["1 week and 5 days = 12 days", "15 − 12 = 3", "**03/07/2027**"] } },
    { ex: { q: "A project was due on 09/10/2027. Kian handed it in 3 weeks early. What date did he hand it in?", w: ["3 weeks = 21 days", "9 days back takes you to 30th September", "12 more days back: 30 − 12 = 18", "**18/09/2027**"] } },
    { tip: "Count the knuckles on your fists: a knuckle is a 31-day month, a gap is a shorter month." }
  ],
  sheet: {
    title: "Using Calendars",
    intro: "Remember how many days are in each month.",
    toolkit: ["30 days: April, June, September, November", "February: 28 days (29 in a leap year)      All the rest: 31 days"],
    sections: [
      { name: "Section A – Fluency", note: "Use the calendar.", svg: cal({ title: "April 2027", start: 3, days: 30 }, "Calendar for April 2027, starting on a Thursday."), cols: 2, qs: [
        { q: "How many days are in April?", a: "30" },
        { q: "What day of the week is 1st April 2027?", a: "Thursday" },
        { q: "What day of the week is 20th April 2027?", a: "Tuesday" },
        { q: "What is the date of the last Monday in April 2027?", a: "26th April" },
        { q: "How many Saturdays are there in April 2027?", a: "4" },
        { q: "What day of the week is 1st May 2027?", a: "Saturday", w: ["30th April is a Friday"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Written date", "dd/mm/yyyy"], rows: [
        { cells: ["4th July 2027", null], ans: [null, "04/07/2027"] },
        { cells: ["19th December 2031", null], ans: [null, "19/12/2031"] },
        { cells: [null, "08/03/2029"], ans: ["8th March 2029", null] },
        { cells: [null, "30/10/2026"], ans: ["30th October 2026", null] },
        { cells: ["1st February 2030", null], ans: [null, "01/02/2030"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A parcel was posted on 24/06/2027. It arrived 9 days later. What date did it arrive?", a: "03/07/2027", w: ["June has 30 days: 6 days takes you to 30th June", "3 more days: 3rd July"] },
        { q: "Ola's birthday is on 28th September. Today is 13th September. How many days until her birthday?", a: "15 days", w: ["28 − 13"] },
        { q: "A school trip was on 12/05/2027. The letters went home 23 days before. On what date did they go home?", a: "19/04/2027", w: ["12 days back takes you to 30th April", "11 more days back: 30 − 11 = 19"] },
        { q: "How many days are there from 20th March to 6th April?", a: "17 days", w: ["20th to 31st March is 11 days", "11 + 6"] }
      ] },
      { name: "Section D – Working backwards", note: "Do not use a calendar.", qs: [
        { q: "Josh got home on 22/08/2027. His holiday started 1 week and 6 days earlier. What date did it start?", a: "09/08/2027", w: ["1 week and 6 days = 13 days", "22 − 13 = 9"] },
        { q: "A project was due on 05/11/2027. Mia handed it in 2 weeks early. What date did she hand it in?", a: "22/10/2027", w: ["14 days back", "5 days back takes you to 31st October", "9 more days back: 31 − 9 = 22"] },
        { q: "What date is exactly 3 weeks after 17/02/2027?", a: "10/03/2027", w: ["February 2027 has 28 days", "17 + 21 = 38", "38 − 28 = 10th March"] },
        { q: "1st March 2027 is a Monday. 2028 is a leap year. What day of the week is 1st March 2028?", a: "Wednesday", w: ["There are 366 days between them, because of 29th February 2028", "366 = 52 weeks and 2 days", "Monday + 2 days"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write 9th May 2027 in the form dd/mm/yyyy.", lines: ["05/09/2027"], a: "09/05/2027", w: ["The day comes first, then the month"] },
        { q: "What date is 10 days after 25th April?", lines: ["25 + 10 = 35, and 35 − 31 = 4, so 4th May"], a: "5th May", w: ["April has 30 days, not 31", "35 − 30 = 5"] }
      ] }
    ],
    ext: { qs: [
      { q: "2027 is not a leap year. What date is 100 days after 1st January 2027?", a: "11th April 2027", w: ["30 days to 31st January, 28 more to 28th February, 31 more to 31st March: 89 days", "100 − 89 = 11"] },
      { q: "Toby was born on 14/03/2015. How old was he on 10/03/2027?", a: "11", w: ["His 12th birthday is on 14/03/2027, which has not happened yet"] },
      { q: "How many weeks and days are there from 3rd June to 1st August?", a: "8 weeks 3 days", w: ["3rd to 30th June: 27 days", "27 + 31 + 1 = 59 days", "59 = 8 × 7 + 3"] },
      { q: "A club meets every 14 days. It meets on Tuesday 6th April 2027. Write the dates of the next three meetings.", a: "20th April, 4th May, 18th May", w: ["6 + 14 = 20", "20 + 14 = 34, and 34 − 30 = 4th May", "4 + 14 = 18"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M515.t = [
  ["Convert:", [["a) 7 hours into minutes", 420, { unit: "minutes" }], ["b) 300 minutes into hours", 5, { unit: "hours" }]], "There are 60 minutes in an hour.", ["7 × 60 = **420 minutes**", "300 ÷ 60 = **5 hours**"]],
  ["Convert 3 hours and 17 minutes into minutes.", 197, "3 hours = 3 × 60 minutes. Then add 17.", ["3 × 60 = 180", "180 + 17 = 197 minutes"], { u: "minutes" }],
  ["Convert 5 minutes and 24 seconds into seconds.", 324, "5 minutes = 5 × 60 seconds. Then add 24.", ["5 × 60 = 300", "300 + 24 = 324 seconds"], { u: "seconds" }],
  ["Convert 200 seconds into minutes and seconds.", [["Minutes", 3], ["Seconds", 20]], "3 minutes = 180 seconds. 4 minutes = 240 is too many.", ["3 minutes = 180 seconds", "200 − 180 = 20", "**3 minutes 20 seconds**"]],
  ["Convert 170 minutes into hours and minutes.", [["Hours", 2], ["Minutes", 50]], "2 hours = 120 minutes.", ["2 hours = 120 minutes", "170 − 120 = 50", "**2 hours 50 minutes**"]],
  ["How many days are there in 6 weeks?", 42, "There are 7 days in a week.", ["6 × 7 = 42 days"], { u: "days" }],
  ["How many hours are there in two and a half days?", 60, "2 days = 48 hours. Half a day = 12 hours.", ["2 × 24 = 48", "48 + 12 = 60 hours"], { u: "hours" }],
  ["How many minutes are there in an hour and three quarters?", 105, "Three quarters of an hour is 45 minutes.", ["60 ÷ 4 × 3 = 45", "60 + 45 = 105 minutes"], { u: "minutes" }],
  ["How many seconds are there in 1 hour and 10 minutes?", 4200, "1 hour 10 minutes = 70 minutes.", ["70 minutes", "70 × 60 = 4200 seconds"], { u: "seconds" }]
];
NOTES.M515.g = [["There are [?60] minutes in an hour and [?24] hours in a day.", "1.5 hours is 1 hour and [?30] minutes.", "There are [?7] days in a week."], ["60", "24", "30", "50", "7"]];
NOTES.M892.t = [
  ["To show seven o'clock, where do the hands point?", [["Long hand points to", { pick: ["12", "7"], i: 0 }], ["Short hand points to", { pick: ["12", "7"], i: 1 }]], "At an o'clock time the long hand is on 12.", ["Long hand on **12**", "Short hand on **7**"]],
  ["To show half past two, where does the short hand point?", { pick: ["On the 2", "Halfway between 2 and 3", "On the 6"], i: 1 }, "At half past, the short hand has moved halfway to the next hour.", ["Long hand on 6", "Short hand halfway between 2 and 3"]],
  ["What time does this clock show?", { pick: ["quarter past nine", "quarter to nine", "quarter to ten"], i: 2 }, "The long hand is on 9: that is quarter to. Which hour is the short hand nearly at?", ["Long hand on 9: quarter to", "Short hand nearly at 10: quarter to ten"], { svg: clock({ h: 9, m: 45 }, "Clock showing quarter to ten.") }],
  ["How many minutes past 8 o'clock does this clock show?", 40, "Each number on the clock is 5 minutes for the long hand.", ["The long hand is on 8", "8 × 5 = 40 minutes"], { svg: clock({ h: 8, m: 40 }, "Clock showing 40 minutes past 8."), u: "minutes" }],
  ["To show twenty to six, which number does the long hand point to?", 8, "Twenty minutes before the 12 is 4 numbers back.", ["20 minutes before 12: 4 numbers back", "The long hand points to 8"]],
  ["Write 16:45 using the 12-hour clock.", "4.45 pm|4:45 pm|4.45pm|4:45pm", "16 is more than 12, so it is pm. 16 − 12 = 4.", ["16 − 12 = 4", "4.45 pm"]],
  ["This clock shows a time in the evening. Write it using the 24-hour clock.", "21:25|2125|21.25", "Read the 12-hour time, then add 12 to the hour.", ["The clock shows 9.25", "Evening: 9 + 12 = 21", "21:25"], { svg: clock({ h: 9, m: 25 }, "Clock showing 25 minutes past 9.") }]
];
NOTES.M892.g = [["At half past, the long hand points to [?6].", "On the 24-hour clock, 3.20 pm is [?15:20|1520|15.20].", "Midnight is [?00:00|0000] on the 24-hour clock."], ["6", "12", "15:20", "00:00"]];
NOTES.M627.t = [
  ["What time is 2 hours and 25 minutes later than 6.20 pm?", "8.45 pm|8:45 pm|8.45pm|8:45pm|8.45|8:45", "Add the hours first, then the minutes.", ["6.20 pm + 2 hours = 8.20 pm", "8.20 pm + 25 minutes = 8.45 pm"]],
  ["The clock shows a time in the morning. What time was it 3 hours and 15 minutes earlier?", "8.05 am|8:05 am|8.05am|8:05am|8.05|8:05", "The clock shows 11.20 am. Take off the hours first.", ["The clock shows 11.20 am", "11.20 − 3 hours = 8.20", "8.20 − 15 minutes = 8.05 am"], { svg: clock({ h: 11, m: 20 }, "Clock showing twenty past eleven.") }],
  ["What time is 45 minutes later than 3.35 pm?", "4.20 pm|4:20 pm|4.20pm|4:20pm|4.20|4:20", "25 minutes takes you to 4.00 pm.", ["3.35 + 25 minutes = 4.00 pm", "45 − 25 = 20 more minutes", "4.20 pm"]],
  ["What time was it 50 minutes before 10:15? Use the 24-hour clock.", "09:25|9:25|0925", "15 minutes back takes you to 10:00.", ["15 minutes back: 10:00", "50 − 15 = 35 more minutes back", "09:25"]],
  ["A match started at 13:40 and finished at 16:15. How long was it?", [["Hours", 2], ["Minutes", 35]], "13:40 to 14:00 is 20 minutes. Then count the hours.", ["13:40 to 14:00: 20 minutes", "14:00 to 16:00: 2 hours", "16:00 to 16:15: 15 minutes", "**2 hours 35 minutes**"]],
  ["A journey started at 2.45 pm and finished at 7.10 pm. How long did it take?", [["Hours", 4], ["Minutes", 25]], "2.45 to 3.00 is 15 minutes.", ["2.45 to 3.00: 15 minutes", "3.00 to 7.00: 4 hours", "7.00 to 7.10: 10 minutes", "**4 hours 25 minutes**"]]
];
NOTES.M627.g = [["To find the time 40 minutes after 9.30, go 30 minutes to [?10.00|10:00|10] then 10 more minutes.", "There are [?60] minutes in an hour, not 100.", "From 11:50 to 12:20 is [?30] minutes."], ["10.00", "60", "100", "30"]];
NOTES.M963.t = [
  ["Use the bus timetable above. How long does the 09:20 bus take to get from Station Road to Hospital?", 51, "Read down the 09:20 column to Hospital.", ["The 09:20 bus reaches Hospital at 10:11", "09:20 to 10:11 is 51 minutes"], { u: "minutes" }],
  ["Use the cinema times above. Mo arrives at 9.40 pm. Which film is showing, and how many minutes of it are left?", [["Film", { pick: ["Space Race", "Dino Days", "Night Owl"], i: 2 }], ["Minutes left", 105]], "9.40 pm = 21:40. Night Owl runs from 21:10 to 23:25.", ["9.40 pm = 21:40, during **Night Owl**", "21:40 to 23:25 = 1 hour 45 minutes = **105 minutes**"]],
  ["Every train takes the same time from Leeds to Hull. The 07:20 train arrives at 08:35. When does the 10:50 train arrive?", "12:05|1205", "Find the journey time first: 07:20 to 08:35.", ["07:20 to 08:35 is 1 hour 15 minutes", "10:50 + 1 hour 15 minutes = 12:05"]],
  ["Every train takes the same time from Bath to Bristol: 07:05 to 07:31. A train reaches Bristol at 12:10. When did it leave Bath?", "11:44|1144", "Journey time: 07:05 to 07:31 is 26 minutes. Count back 26 minutes from 12:10.", ["07:05 to 07:31 is 26 minutes", "12:10 − 26 minutes = 11:44"]],
  ["Use the bus timetable above. Ella must be at Park Lane by 09:00. She walks 6 minutes to Station Road. What is the latest time she can leave home?", "07:59|7:59|0759", "Which bus reaches Park Lane before 09:00? It leaves Station Road at 08:05.", ["The 08:05 bus reaches Park Lane at 08:40", "08:05 − 6 minutes = 07:59"]]
];
NOTES.M963.g = [["To read a timetable, find the bus [?column] and read down it.", "To find the latest time to leave, work [?backwards] from the arrival time."], ["column", "row", "backwards", "forwards"]];
NOTES.M747.t = [
  ["How many days are in this month? What day of the week is the date circled?", [["Days", 30], ["Day", { pick: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], i: 5 }]], "Find the last date. Then read up the column of the circled date.", ["The last date is 30: **30 days**", "The 17th is in the Saturday column: **Saturday**"], { svg: cal({ title: "April 2027", start: 3, days: 30, circle: [17] }, "Calendar for April 2027, starting on a Thursday. The 17th is circled.") }],
  ["Write the 4th of September 2029 in the form dd/mm/yyyy.", "04/09/2029|4/9/2029", "September is month 9. Use two digits for the day and the month.", ["September is month 9", "04/09/2029"]],
  ["A parcel was sent on 26th April. It arrived 8 days later. What date did it arrive?", "4th May|4 May|04/05|4/5|May 4th|May 4", "April has 30 days. 4 days takes you to 30th April.", ["4 days: 30th April", "4 more days: 4th May"]],
  ["Tickets were bought on 6th August. The concert is on 29th August. How many days before the concert were they bought?", 23, "Subtract the dates.", ["29 − 6 = 23 days"], { u: "days" }],
  ["A trip ended on 24/03/2027. It started 1 week and 4 days earlier. On what date in March did it start?", 13, "1 week and 4 days = 11 days.", ["1 week and 4 days = 11 days", "24 − 11 = 13", "13th March: 13/03/2027"], { pre: "Date:" }],
  ["Homework was due on 05/12/2027. Isla handed it in 2 weeks early. What date did she hand it in?", "21/11/2027|21st November|21 November|21/11", "2 weeks = 14 days. 5 days back takes you to 30th November.", ["2 weeks = 14 days", "5 days back: 30th November", "9 more days back: 21st November", "21/11/2027"]]
];
NOTES.M747.g = [["April, June, September and November have [?30] days.", "February has [?28] days, or 29 in a leap year.", "The 3rd of May 2028 is written [?03/05/2028|3/5/2028]."], ["30", "31", "28"]];
})();
