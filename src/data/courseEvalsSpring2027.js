// Student evaluation data for Spring 2027 electives.
// Source: EC_Spring_2027_-_Course_Evaluations.xlsx ("All Evaluations" + "Summary" notes), added 12.2.26.
// Keyed by the Spring 2027 4-digit course number. Evals filed under a prior course
// number are mapped to the current one (see `note`). Same shape as COURSE_EVALS:
// quality / instr / prepHrs on the course object are response-weighted averages
// across every evaluated section. Scale: quality + instr are 1-7; prepHrs = avg
// prep hours per class session.

export const SPRING_2027_EVALS = {
  '1105': { code: "ENERGY 1105", quality: 5.7, instr: 6.2, prepHrs: 1.0, responses: 53, evals: [
    { term: "Spring '26", section: "1105-00", faculty: "Tingley, Dustin", prepHrs: 1.0, prepSD: 0.7, quality: 5.7, qualitySD: 1.4, instr: 6.2, instrSD: 1.2, responses: 53 },
  ] },
  '1122': { code: "CMC 1122", quality: 6.8, instr: 6.9, prepHrs: 1.3, responses: 245, evals: [
    { term: "Spring '25", section: "1122-01", faculty: "Nicholas, Tom", prepHrs: 1.3, prepSD: 0.9, quality: 6.8, qualitySD: 0.6, instr: 6.9, instrSD: 0.5, responses: 59 },
    { term: "Spring '25", section: "1122-02", faculty: "Nicholas, Tom", prepHrs: 1.3, prepSD: 1.0, quality: 6.6, qualitySD: 1.0, instr: 6.7, instrSD: 0.8, responses: 61 },
    { term: "Spring '26", section: "1122-01", faculty: "Nicholas, Tom", prepHrs: 1.3, prepSD: 0.8, quality: 6.7, qualitySD: 0.7, instr: 6.9, instrSD: 0.6, responses: 59 },
    { term: "Spring '26", section: "1122-02", faculty: "Nicholas, Tom", prepHrs: 1.3, prepSD: 1.0, quality: 6.9, qualitySD: 0.5, instr: 6.9, instrSD: 0.4, responses: 66 },
  ] },
  '1146': { code: "CEO Journ 1146", newCourse: true, evals: [] },
  '1151': { code: "GEM 1151", newCourse: true, evals: [] },
  '1160': { code: "CMFS 1160", quality: 6.8, instr: 6.9, prepHrs: 1.7, responses: 151, evals: [
    { term: "Spring '25", section: "1160-00", faculty: "Moss, David", prepHrs: 1.7, prepSD: 1.2, quality: 6.8, qualitySD: 0.5, instr: 6.9, instrSD: 0.5, responses: 80 },
    { term: "Spring '26", section: "1160-00", faculty: "Moss, David", prepHrs: 1.6, prepSD: 1.1, quality: 6.8, qualitySD: 0.4, instr: 6.9, instrSD: 0.3, responses: 71 },
  ] },
  '1162': { code: "BOI 1162", quality: 5.8, instr: 6.5, prepHrs: 1.1, responses: 41, note: "Eval history under prior number 1161", evals: [
    { term: "Fall '25", section: "1161-00", faculty: "Elkins, Caroline", prepHrs: 1.1, prepSD: 0.9, quality: 5.8, qualitySD: 1.2, instr: 6.5, instrSD: 0.7, responses: 41 },
  ] },
  '1169': { code: "MACRO 1169", newCourse: true, evals: [] },
  '1177': { code: "RoGME 1177", newCourse: true, evals: [] },
  '1218': { code: "SEI 1218", newCourse: true, evals: [] },
  '1235': { code: "OWN 1235", quality: 6.2, instr: 6.6, prepHrs: 1.1, responses: 87, evals: [
    { term: "Spring '25", section: "1235-00", faculty: "Baron, Josh", prepHrs: 1.1, prepSD: 0.9, quality: 5.8, qualitySD: 1.1, instr: 6.4, instrSD: 1.0, responses: 43 },
    { term: "Spring '26", section: "1235-00", faculty: "Baron, Josh", prepHrs: 1.1, prepSD: 1.0, quality: 6.5, qualitySD: 0.6, instr: 6.8, instrSD: 0.4, responses: 44 },
  ] },
  '1286': { code: "STR TECH 1286", quality: 6.7, instr: 6.8, prepHrs: 1.4, responses: 161, evals: [
    { term: "Spring '25", section: "1286-00", faculty: "Wu, Andy", prepHrs: 1.3, prepSD: 1.0, quality: 6.8, qualitySD: 0.6, instr: 6.9, instrSD: 0.4, responses: 70 },
    { term: "Spring '26", section: "1286-00", faculty: "Wu, Andy", prepHrs: 1.4, prepSD: 0.8, quality: 6.7, qualitySD: 0.7, instr: 6.8, instrSD: 0.6, responses: 91 },
  ] },
  '1305': { code: "CHANGING 1305", quality: 6.2, instr: 6.4, prepHrs: 1.1, responses: 53, note: "Eval history under prior number 1350", evals: [
    { term: "Fall '25", section: "1350-00", faculty: "Simons, Robert", prepHrs: 1.1, prepSD: 0.7, quality: 6.2, qualitySD: 0.9, instr: 6.4, instrSD: 0.7, responses: 53 },
  ] },
  '1306': { code: "BAV 1306", quality: 6.4, instr: 6.8, prepHrs: 1.5, responses: 60, note: "Some Spring '27 faculty not in 26/SP EC evals", evals: [
    { term: "Spring '26", section: "1306-00", faculty: "Zou, Yuan", prepHrs: 1.5, prepSD: 1.0, quality: 6.4, qualitySD: 0.8, instr: 6.8, instrSD: 0.4, responses: 60 },
  ] },
  '1417': { code: "SVC 1417", quality: 6.8, instr: 6.9, prepHrs: 1.3, responses: 170, evals: [
    { term: "Spring '25", section: "1417-01", faculty: "Esty, Ben", prepHrs: 1.3, prepSD: 0.8, quality: 6.8, qualitySD: 0.4, instr: 6.9, instrSD: 0.3, responses: 87 },
    { term: "Spring '25", section: "1417-02", faculty: "Esty, Ben", prepHrs: 1.4, prepSD: 0.8, quality: 6.8, qualitySD: 0.5, instr: 6.8, instrSD: 0.7, responses: 83 },
  ] },
  '1418': { code: "VBM 1418", quality: 5.7, instr: 5.9, prepHrs: 1.2, responses: 200, evals: [
    { term: "Spring '25", section: "1418-00", faculty: "Mayfield, E. Scott", prepHrs: 1.3, prepSD: 0.7, quality: 6.0, qualitySD: 1.0, instr: 6.1, instrSD: 1.1, responses: 77 },
    { term: "Spring '26", section: "1418-01", faculty: "Mayfield, E. Scott", prepHrs: 1.2, prepSD: 0.8, quality: 5.8, qualitySD: 1.2, instr: 6.1, instrSD: 1.2, responses: 50 },
    { term: "Spring '26", section: "1418-02", faculty: "Mayfield, E. Scott", prepHrs: 1.2, prepSD: 0.8, quality: 5.3, qualitySD: 1.4, instr: 5.6, instrSD: 1.3, responses: 73 },
  ] },
  '1420': { code: "CVCR 1420", quality: 6.9, instr: 6.9, prepHrs: 1.8, responses: 307, evals: [
    { term: "Spring '25", section: "1420-01", faculty: "Gilson, Stuart", prepHrs: 1.9, prepSD: 1.3, quality: 6.9, qualitySD: 0.3, instr: 6.9, instrSD: 0.3, responses: 78 },
    { term: "Spring '25", section: "1420-02", faculty: "Gilson, Stuart", prepHrs: 1.9, prepSD: 1.2, quality: 6.8, qualitySD: 0.5, instr: 6.9, instrSD: 0.3, responses: 74 },
    { term: "Spring '26", section: "1420-01", faculty: "Gilson, Stuart", prepHrs: 1.8, prepSD: 1.3, quality: 6.9, qualitySD: 0.3, instr: 7.0, instrSD: 0.1, responses: 82 },
    { term: "Spring '26", section: "1420-02", faculty: "Gilson, Stuart", prepHrs: 1.8, prepSD: 1.1, quality: 6.9, qualitySD: 0.4, instr: 6.9, instrSD: 0.2, responses: 73 },
  ] },
  '1475': { code: "REI 1475", quality: 6.1, instr: 6.5, prepHrs: 1.1, responses: 111, evals: [
    { term: "Spring '25", section: "1475-00", faculty: "Angelini, Dwight; Kelly, W. Matt", prepHrs: 1.1, prepSD: 0.8, quality: 5.9, qualitySD: 1.2, instr: 6.4, instrSD: 0.8, responses: 72 },
    { term: "Spring '26", section: "1475-00", faculty: "Angelini, Dwight; Kelly, W. Matt", prepHrs: 1.1, prepSD: 0.8, quality: 6.4, qualitySD: 0.9, instr: 6.7, instrSD: 0.6, responses: 39 },
  ] },
  '1484': { code: "REPE 1484", quality: 6.5, instr: 6.7, prepHrs: 1.7, responses: 143, evals: [
    { term: "Spring '25", section: "1484-00", faculty: "Gerardo Lietz, Nori", prepHrs: 1.9, prepSD: 1.2, quality: 6.6, qualitySD: 0.8, instr: 6.7, instrSD: 0.8, responses: 71 },
    { term: "Spring '26", section: "1484-00", faculty: "Gerardo Lietz, Nori", prepHrs: 1.5, prepSD: 1.1, quality: 6.5, qualitySD: 1.0, instr: 6.7, instrSD: 0.8, responses: 72 },
  ] },
  '1485': { code: "Infra 1485", newCourse: true, evals: [] },
  '1486': { code: "RC: I&E 1486", newCourse: true, evals: [] },
  '1490': { code: "INV STR 1490", quality: 5.9, instr: 6.3, prepHrs: 1.6, responses: 42, note: "Eval history under prior number 1425; Some Spring '27 faculty not in 26/SP EC evals", evals: [
    { term: "Spring '26", section: "1425-01", faculty: "Vrattos, William", prepHrs: 1.6, prepSD: 1.2, quality: 5.9, qualitySD: 1.3, instr: 6.3, instrSD: 1.0, responses: 42 },
  ] },
  '1540': { code: "LME 1540", quality: 6.6, instr: 6.7, prepHrs: 1.2, responses: 216, evals: [
    { term: "Spring '25", section: "1540-00", faculty: "Batter, John", prepHrs: 1.3, prepSD: 1.0, quality: 6.8, qualitySD: 0.5, instr: 6.8, instrSD: 0.4, responses: 74 },
    { term: "Fall '25", section: "1540-00", faculty: "Batter, John", prepHrs: 1.1, prepSD: 0.7, quality: 6.5, qualitySD: 0.8, instr: 6.8, instrSD: 0.5, responses: 68 },
    { term: "Spring '26", section: "1540-00", faculty: "Batter, John", prepHrs: 1.3, prepSD: 0.9, quality: 6.4, qualitySD: 1.0, instr: 6.4, instrSD: 1.1, responses: 74 },
  ] },
  '1553': { code: "ROatW 1553", quality: 5.0, instr: 5.4, prepHrs: 2.2, responses: 18, evals: [
    { term: "Spring '25", section: "1553-00", faculty: "Henderson, Rebecca", prepHrs: 2.2, prepSD: 1.2, quality: 4.3, qualitySD: 1.8, instr: 4.8, instrSD: 1.8, responses: 12 },
    { term: "Spring '26", section: "1553-00", faculty: "Henderson, Rebecca", prepHrs: 2.1, prepSD: 1.6, quality: 6.5, qualitySD: 0.5, instr: 6.7, instrSD: 0.8, responses: 6 },
  ] },
  '1555': { code: "UNDRSTD AF 1555", quality: 5.5, instr: 6.0, prepHrs: 1.1, responses: 100, note: "Some Spring '27 faculty not in 26/SP EC evals", evals: [
    { term: "Spring '25", section: "1555-00", faculty: "Belo-Osagie, Hakeem", prepHrs: 1.0, prepSD: 1.2, quality: 6.1, qualitySD: 1.3, instr: 6.3, instrSD: 1.1, responses: 59 },
    { term: "Spring '26", section: "1555-00", faculty: "Macomber, John", prepHrs: 1.2, prepSD: 1.2, quality: 4.7, qualitySD: 1.5, instr: 5.5, instrSD: 1.3, responses: 41 },
  ] },
  '1556': { code: "MDD 1556", quality: 5.8, instr: 6.4, prepHrs: 1.1, responses: 240, evals: [
    { term: "Spring '25", section: "1556-01", faculty: "Edmondson, Amy", prepHrs: 1.1, prepSD: 0.7, quality: 5.7, qualitySD: 1.1, instr: 6.5, instrSD: 0.9, responses: 66 },
    { term: "Spring '25", section: "1556-02", faculty: "Zuzul, Tiona", prepHrs: 1.2, prepSD: 1.0, quality: 5.8, qualitySD: 1.0, instr: 6.3, instrSD: 0.7, responses: 41 },
    { term: "Spring '26", section: "1556-01", faculty: "Edmondson, Amy", prepHrs: 1.1, prepSD: 0.6, quality: 5.7, qualitySD: 1.5, instr: 6.3, instrSD: 1.2, responses: 81 },
    { term: "Spring '26", section: "1556-02", faculty: "Zuzul, Tiona", prepHrs: 1.2, prepSD: 1.1, quality: 6.1, qualitySD: 1.6, instr: 6.4, instrSD: 1.3, responses: 52 },
  ] },
  '1564': { code: "CORI 1564", quality: 5.9, instr: 6.0, prepHrs: 1.1, responses: 157, note: "Some Spring '27 faculty not in 26/SP EC evals", evals: [
    { term: "Spring '25", section: "1564-00", faculty: "Kaufman, Michael; Pforzheimer, Carl (Andy)", prepHrs: 1.1, prepSD: 0.8, quality: 6.0, qualitySD: 1.0, instr: 5.9, instrSD: 1.1, responses: 76 },
    { term: "Spring '26", section: "1564-00", faculty: "Kaufman, Michael", prepHrs: 1.1, prepSD: 0.8, quality: 5.8, qualitySD: 1.2, instr: 6.0, instrSD: 1.1, responses: 81 },
  ] },
  '1588': { code: "BSGP 1588", quality: 5.5, instr: 6.1, prepHrs: 1.8, responses: 22, evals: [
    { term: "Fall '25", section: "1588-00", faculty: "Rangan, V. Kasturi; Rigol, Natalia; Roth, Benjamin", prepHrs: 1.8, prepSD: 1.3, quality: 5.5, qualitySD: 1.5, instr: 6.1, instrSD: 1.4, responses: 22 },
  ] },
  '1607': { code: "FL 1607", quality: 6.4, instr: 6.5, prepHrs: 2.7, responses: 84, evals: [
    { term: "Spring '25", section: "1607-00", faculty: "Bernstein, Shai; Satchu, Reza", prepHrs: 2.5, prepSD: 2.3, quality: 6.3, qualitySD: 0.9, instr: 6.5, instrSD: 0.9, responses: 30 },
    { term: "Spring '26", section: "1607-01", faculty: "Agrawal, Ajay; Satchu, Reza", prepHrs: 2.8, prepSD: 2.0, quality: 6.4, qualitySD: 1.4, instr: 6.5, instrSD: 1.4, responses: 29 },
    { term: "Spring '26", section: "1607-02", faculty: "Agrawal, Ajay; Satchu, Reza", prepHrs: 2.7, prepSD: 2.2, quality: 6.4, qualitySD: 1.3, instr: 6.5, instrSD: 1.3, responses: 25 },
  ] },
  '1624': { code: "ENT FIN 1624", quality: 5.8, instr: 6.1, prepHrs: 1.4, responses: 40, evals: [
    { term: "Spring '25", section: "1624-00", faculty: "Kluender, Ray", prepHrs: 1.4, prepSD: 1.0, quality: 5.8, qualitySD: 1.0, instr: 6.1, instrSD: 1.1, responses: 40 },
  ] },
  '1631': { code: "GE 1631", quality: 6.0, instr: 6.3, prepHrs: 1.5, responses: 57, evals: [
    { term: "Spring '25", section: "1631-00", faculty: "Gompers, Paul", prepHrs: 1.5, prepSD: 1.4, quality: 5.8, qualitySD: 1.2, instr: 6.2, instrSD: 1.2, responses: 43 },
    { term: "Spring '26", section: "1631-00", faculty: "Gompers, Paul", prepHrs: 1.6, prepSD: 1.5, quality: 6.5, qualitySD: 0.8, instr: 6.7, instrSD: 0.5, responses: 14 },
  ] },
  '1636': { code: "T&T 1636", quality: 5.5, instr: 5.8, prepHrs: 1.2, responses: 108, evals: [
    { term: "Spring '25", section: "1636-01", faculty: "Gulati, Ranjay", prepHrs: 1.1, prepSD: 0.8, quality: 5.8, qualitySD: 1.4, instr: 6.0, instrSD: 1.3, responses: 54 },
    { term: "Spring '26", section: "1636-00", faculty: "Gulati, Ranjay", prepHrs: 1.2, prepSD: 0.8, quality: 5.3, qualitySD: 1.4, instr: 5.7, instrSD: 1.4, responses: 54 },
  ] },
  '1655': { code: "ES 101 1655", quality: 6.5, instr: 6.7, prepHrs: 1.7, responses: 525, evals: [
    { term: "Spring '25", section: "1655-01", faculty: "Roberge, Mark; Shipley, N. Louis", prepHrs: 1.7, prepSD: 1.2, quality: 6.5, qualitySD: 0.8, instr: 6.7, instrSD: 0.5, responses: 88 },
    { term: "Spring '25", section: "1655-02", faculty: "Roberge, Mark; Shipley, N. Louis", prepHrs: 1.7, prepSD: 1.2, quality: 6.5, qualitySD: 0.7, instr: 6.7, instrSD: 0.5, responses: 83 },
    { term: "Fall '25", section: "1655-01", faculty: "Roberge, Mark; Shipley, N. Louis", prepHrs: 1.6, prepSD: 1.2, quality: 6.6, qualitySD: 0.7, instr: 6.7, instrSD: 0.5, responses: 80 },
    { term: "Fall '25", section: "1655-02", faculty: "Roberge, Mark; Shipley, N. Louis", prepHrs: 1.7, prepSD: 1.3, quality: 6.6, qualitySD: 0.8, instr: 6.8, instrSD: 0.5, responses: 75 },
    { term: "Spring '26", section: "1655-01", faculty: "Boyajian, Edward; DiDonna, DJ", prepHrs: 1.6, prepSD: 1.4, quality: 6.1, qualitySD: 0.8, instr: 6.1, instrSD: 1.0, responses: 37 },
    { term: "Spring '26", section: "1655-02", faculty: "Roberge, Mark; Shipley, N. Louis", prepHrs: 1.7, prepSD: 1.1, quality: 6.6, qualitySD: 0.6, instr: 6.8, instrSD: 0.4, responses: 84 },
    { term: "Spring '26", section: "1655-03", faculty: "Roberge, Mark; Shipley, N. Louis", prepHrs: 1.7, prepSD: 1.2, quality: 6.6, qualitySD: 0.6, instr: 6.8, instrSD: 0.4, responses: 78 },
  ] },
  '1695': { code: "ES 102 1695", quality: 6.3, instr: 6.5, prepHrs: 1.0, responses: 114, evals: [
    { term: "Spring '25", section: "1695-00", faculty: "Shipley, N. Louis", prepHrs: 1.1, prepSD: 0.9, quality: 6.5, qualitySD: 0.7, instr: 6.6, instrSD: 0.6, responses: 51 },
    { term: "Spring '26", section: "1695-00", faculty: "Shipley, N. Louis", prepHrs: 0.9, prepSD: 0.8, quality: 6.1, qualitySD: 1.1, instr: 6.5, instrSD: 0.7, responses: 63 },
  ] },
  '1727': { code: "TT 1727", quality: 6.1, instr: 6.5, prepHrs: 1.3, responses: 221, evals: [
    { term: "Spring '25", section: "1727-01", faculty: "Krieger, Joshua; Matheson, Jim", prepHrs: 1.3, prepSD: 1.1, quality: 6.1, qualitySD: 0.9, instr: 6.5, instrSD: 0.6, responses: 62 },
    { term: "Spring '25", section: "1727-02", faculty: "Krieger, Joshua; Matheson, Jim", prepHrs: 1.4, prepSD: 1.3, quality: 6.2, qualitySD: 1.1, instr: 6.6, instrSD: 0.7, responses: 50 },
    { term: "Spring '26", section: "1727-01", faculty: "Krieger, Joshua; Matheson, Jim", prepHrs: 1.3, prepSD: 0.9, quality: 6.3, qualitySD: 0.9, instr: 6.6, instrSD: 0.7, responses: 61 },
    { term: "Spring '26", section: "1727-02", faculty: "Krieger, Joshua; Matheson, Jim", prepHrs: 1.2, prepSD: 1.0, quality: 5.9, qualitySD: 1.3, instr: 6.3, instrSD: 1.1, responses: 48 },
  ] },
  '1731': { code: "NYW 1731", quality: 5.4, instr: 5.9, prepHrs: 1.5, responses: 38, evals: [
    { term: "Spring '26", section: "1731-00", faculty: "Cullen, Zoe; Ghosh, Shikhar", prepHrs: 1.5, prepSD: 1.1, quality: 5.4, qualitySD: 1.4, instr: 5.9, instrSD: 1.1, responses: 38 },
  ] },
  '1735': { code: "SPARC 1735", newCourse: true, evals: [] },
  '1788': { code: "STV 1788", quality: 6.1, instr: 6.5, prepHrs: 1.1, responses: 254, evals: [
    { term: "Spring '25", section: "1788-01", faculty: "Rayport, Jeffrey", prepHrs: 1.1, prepSD: 0.9, quality: 6.2, qualitySD: 1.0, instr: 6.5, instrSD: 0.8, responses: 61 },
    { term: "Spring '25", section: "1788-02", faculty: "Rayport, Jeffrey", prepHrs: 1.0, prepSD: 0.8, quality: 5.8, qualitySD: 1.1, instr: 6.4, instrSD: 0.9, responses: 61 },
    { term: "Spring '26", section: "1788-01", faculty: "Rayport, Jeffrey", prepHrs: 1.1, prepSD: 0.8, quality: 6.3, qualitySD: 0.9, instr: 6.7, instrSD: 0.5, responses: 68 },
    { term: "Spring '26", section: "1788-02", faculty: "Rayport, Jeffrey", prepHrs: 1.1, prepSD: 0.7, quality: 5.9, qualitySD: 1.1, instr: 6.5, instrSD: 0.7, responses: 64 },
  ] },
  '1895': { code: "LFB 1895", quality: 6.1, instr: 6.6, prepHrs: 1.2, responses: 86, evals: [
    { term: "Spring '25", section: "1895-00", faculty: "Baron, Josh", prepHrs: 1.3, prepSD: 1.2, quality: 6.2, qualitySD: 1.0, instr: 6.6, instrSD: 0.6, responses: 37 },
    { term: "Spring '26", section: "1895-00", faculty: "Baron, Josh", prepHrs: 1.2, prepSD: 1.2, quality: 6.1, qualitySD: 1.0, instr: 6.6, instrSD: 0.6, responses: 49 },
  ] },
  '1955': { code: "Innov&Ren 1955", quality: 5.0, instr: 5.6, prepHrs: 1.1, responses: 22, evals: [
    { term: "Spring '26", section: "1955-00", faculty: "Amano, Tomomichi", prepHrs: 1.1, prepSD: 0.9, quality: 5.0, qualitySD: 1.5, instr: 5.6, instrSD: 1.4, responses: 22 },
  ] },
  '2031': { code: "LEAP 2031", newCourse: true, evals: [] },
  '2090': { code: "ALD 2090", quality: 6.4, instr: 6.6, prepHrs: 1.3, responses: 65, note: "Some Spring '27 faculty not in 26/SP EC evals", evals: [
    { term: "Spring '25", section: "2090-02", faculty: "Thompson, Monique Burns", prepHrs: 1.6, prepSD: 1.3, quality: 6.5, qualitySD: 0.9, instr: 6.6, instrSD: 0.7, responses: 13 },
    { term: "Spring '26", section: "2090-02", faculty: "Thompson, Monique Burns", prepHrs: 1.2, prepSD: 1.0, quality: 6.4, qualitySD: 0.8, instr: 6.6, instrSD: 0.6, responses: 52 },
  ] },
  '2105': { code: "USHS 2105", quality: 5.3, instr: 5.8, prepHrs: 1.4, responses: 52, note: "Eval history under prior number 2157", evals: [
    { term: "Fall '25", section: "2157-00", faculty: "Dafny, Leemore", prepHrs: 1.4, prepSD: 1.1, quality: 5.3, qualitySD: 1.3, instr: 5.8, instrSD: 1.3, responses: 52 },
  ] },
  '2108': { code: "SCM 2108", quality: 6.1, instr: 6.7, prepHrs: 1.1, responses: 22, evals: [
    { term: "Spring '26", section: "2108-00", faculty: "Raman, Ananth", prepHrs: 1.1, prepSD: 0.6, quality: 6.1, qualitySD: 0.9, instr: 6.7, instrSD: 0.5, responses: 22 },
  ] },
  '2111': { code: "Dig Ops 2111", quality: 5.6, instr: 6.2, prepHrs: 1.2, responses: 45, note: "Eval history under prior number 2113", evals: [
    { term: "Spring '26", section: "2113-00", faculty: "Moreno, Antonio", prepHrs: 1.2, prepSD: 1.5, quality: 5.6, qualitySD: 1.3, instr: 6.2, instrSD: 1.0, responses: 45 },
  ] },
  '2195': { code: "THCD 2195", quality: 5.4, instr: 6.1, prepHrs: 0.9, responses: 80, evals: [
    { term: "Spring '25", section: "2195-00", faculty: "Gallani, Susanna; Huckman, Robert", prepHrs: 1.0, prepSD: 0.7, quality: 5.5, qualitySD: 1.1, instr: 6.2, instrSD: 0.8, responses: 38 },
    { term: "Spring '26", section: "2195-00", faculty: "Gallani, Susanna; Huckman, Robert", prepHrs: 0.9, prepSD: 0.6, quality: 5.3, qualitySD: 1.5, instr: 6.0, instrSD: 1.2, responses: 42 },
  ] },
  '2240': { code: "NEG 2240", quality: 6.1, instr: 6.3, prepHrs: 1.0, responses: 512, note: "Some Spring '27 faculty not in 26/SP EC evals", evals: [
    { term: "Spring '25", section: "2240-01", faculty: "Alfonsi, Livia", prepHrs: 1.0, prepSD: 0.9, quality: 6.1, qualitySD: 0.9, instr: 6.4, instrSD: 0.9, responses: 58 },
    { term: "Spring '25", section: "2240-02", faculty: "Chan, Alex", prepHrs: 1.0, prepSD: 0.7, quality: 6.1, qualitySD: 1.0, instr: 6.5, instrSD: 0.9, responses: 50 },
    { term: "Spring '25", section: "2240-03", faculty: "Jordan, Jillian", prepHrs: 0.9, prepSD: 0.8, quality: 5.7, qualitySD: 1.4, instr: 5.5, instrSD: 1.6, responses: 52 },
    { term: "Spring '25", section: "2240-04", faculty: "Bazerman, Max", prepHrs: 1.1, prepSD: 0.8, quality: 6.3, qualitySD: 1.1, instr: 6.5, instrSD: 0.9, responses: 55 },
    { term: "Spring '25", section: "2240-05", faculty: "Bazerman, Max", prepHrs: 1.0, prepSD: 0.9, quality: 6.6, qualitySD: 0.7, instr: 6.7, instrSD: 0.6, responses: 52 },
    { term: "Fall '25", section: "2240-03", faculty: "Bazerman, Max", prepHrs: 0.9, prepSD: 0.8, quality: 6.1, qualitySD: 1.1, instr: 6.5, instrSD: 0.6, responses: 53 },
    { term: "Fall '25", section: "2240-04", faculty: "Bazerman, Max", prepHrs: 0.9, prepSD: 0.9, quality: 5.9, qualitySD: 1.0, instr: 6.1, instrSD: 1.1, responses: 49 },
    { term: "Spring '26", section: "2240-01", faculty: "Alfonsi, Livia", prepHrs: 1.0, prepSD: 0.8, quality: 6.1, qualitySD: 1.0, instr: 6.5, instrSD: 0.7, responses: 57 },
    { term: "Spring '26", section: "2240-02", faculty: "Jordan, Jillian", prepHrs: 1.1, prepSD: 0.8, quality: 5.9, qualitySD: 0.9, instr: 6.2, instrSD: 0.8, responses: 47 },
    { term: "Spring '26", section: "2240-03", faculty: "Noray, Kadeem", prepHrs: 1.0, prepSD: 1.0, quality: 5.8, qualitySD: 1.2, instr: 5.8, instrSD: 1.5, responses: 39 },
  ] },
  '2267': { code: "DEALS 2267", quality: 6.5, instr: 6.7, prepHrs: 1.3, responses: 71, evals: [
    { term: "Spring '25", section: "2267-00", faculty: "Subramanian, Guhan", prepHrs: 1.4, prepSD: 0.8, quality: 6.3, qualitySD: 0.9, instr: 6.5, instrSD: 0.9, responses: 35 },
    { term: "Spring '26", section: "2267-00", faculty: "Subramanian, Guhan", prepHrs: 1.3, prepSD: 0.8, quality: 6.6, qualitySD: 0.7, instr: 6.8, instrSD: 0.4, responses: 36 },
  ] },
  '5242': { code: "Launch 2 5242", newCourse: true, evals: [] },
  '5293': { code: "Capstone 5293", newCourse: true, evals: [] },
  '6334': { code: "FIELD Y 6334", quality: 5.7, instr: 6.4, prepHrs: 1.5, responses: 139, evals: [
    { term: "Spring '25", section: "6334-00", faculty: "Cohen, Randolph; Green, Daniel", prepHrs: 1.6, prepSD: 2.2, quality: 5.5, qualitySD: 1.5, instr: 6.2, instrSD: 1.1, responses: 66 },
    { term: "Spring '26", section: "6334-00", faculty: "Cohen, Randolph", prepHrs: 1.4, prepSD: 1.9, quality: 5.9, qualitySD: 1.1, instr: 6.5, instrSD: 0.8, responses: 73 },
  ] },
  '6340': { code: "FC: ABPIHC 6340", quality: 6.7, instr: 6.8, prepHrs: 2.1, responses: 31, evals: [
    { term: "Spring '25", section: "6340-00", faculty: "Creo, Benjamin (Ben)", prepHrs: 2.2, prepSD: 2.1, quality: 6.4, qualitySD: 0.9, instr: 6.6, instrSD: 0.6, responses: 14 },
    { term: "Spring '26", section: "6340-00", faculty: "Creo, Benjamin (Ben); Herzlinger, Regina", prepHrs: 2.1, prepSD: 2.2, quality: 6.9, qualitySD: 0.3, instr: 6.9, instrSD: 0.3, responses: 17 },
  ] },
  '6440': { code: "FC: PEPE 6440", quality: 5.9, instr: 6.5, prepHrs: 1.2, responses: 79, evals: [
    { term: "Spring '25", section: "6440-00", faculty: "Dionne, John", prepHrs: 1.2, prepSD: 1.5, quality: 6.2, qualitySD: 1.0, instr: 6.6, instrSD: 0.5, responses: 41 },
    { term: "Spring '26", section: "6440-00", faculty: "Dionne, John", prepHrs: 1.2, prepSD: 1.7, quality: 5.5, qualitySD: 1.7, instr: 6.4, instrSD: 1.2, responses: 38 },
  ] },
  '6452': { code: "FC: EtA 6452", quality: 5.9, instr: 6.3, prepHrs: 1.2, responses: 135, evals: [
    { term: "Spring '25", section: "6452-00", faculty: "Ruback, Richard; Yudkoff, Royce", prepHrs: 1.2, prepSD: 1.0, quality: 5.9, qualitySD: 1.1, instr: 6.3, instrSD: 0.9, responses: 73 },
    { term: "Spring '26", section: "6452-00", faculty: "Ruback, Richard; Yudkoff, Royce", prepHrs: 1.1, prepSD: 1.2, quality: 5.9, qualitySD: 1.2, instr: 6.2, instrSD: 1.0, responses: 62 },
  ] },
  '6453': { code: "FC: VCSMF 6453", quality: 5.5, instr: 6.1, prepHrs: 1.1, responses: 142, evals: [
    { term: "Spring '25", section: "6453-00", faculty: "Pananos, Jason", prepHrs: 1.0, prepSD: 0.8, quality: 5.3, qualitySD: 1.5, instr: 5.9, instrSD: 1.4, responses: 68 },
    { term: "Spring '26", section: "6453-00", faculty: "Pananos, Jason", prepHrs: 1.1, prepSD: 1.0, quality: 5.6, qualitySD: 1.2, instr: 6.2, instrSD: 1.1, responses: 74 },
  ] },
  '6665': { code: "FC: ES 103 6665", quality: 5.6, instr: 6.0, prepHrs: 1.0, responses: 35, evals: [
    { term: "Spring '25", section: "6665-00", faculty: "Shipley, N. Louis", prepHrs: 0.8, prepSD: 0.6, quality: 5.2, qualitySD: 1.4, instr: 5.9, instrSD: 0.9, responses: 17 },
    { term: "Spring '26", section: "6665-00", faculty: "Shipley, N. Louis", prepHrs: 1.1, prepSD: 1.6, quality: 5.9, qualitySD: 1.5, instr: 6.1, instrSD: 0.8, responses: 18 },
  ] },
  '6673': { code: "FC: StrtOp 6673", quality: 4.3, instr: 5.1, prepHrs: 1.5, responses: 45, evals: [
    { term: "Fall '25", section: "6673-00", faculty: "Wallace, Christina", prepHrs: 1.5, prepSD: 1.7, quality: 4.3, qualitySD: 1.7, instr: 5.1, instrSD: 1.7, responses: 45 },
  ] },
  '6728': { code: "FC: VCJ 6728", quality: 6.6, instr: 6.8, prepHrs: 1.8, responses: 40, evals: [
    { term: "Fall '25", section: "6728-00", faculty: "Bussgang, Jeffrey", prepHrs: 1.8, prepSD: 1.6, quality: 6.6, qualitySD: 0.8, instr: 6.8, instrSD: 0.6, responses: 40 },
  ] },
  '6913': { code: "FC: BOTA 6913", quality: 5.6, instr: 5.9, prepHrs: 1.1, responses: 47, evals: [
    { term: "Spring '25", section: "6913-00", faculty: "Deshpande, Rohit; McGee, Henry", prepHrs: 1.2, prepSD: 0.8, quality: 5.6, qualitySD: 1.4, instr: 5.8, instrSD: 1.4, responses: 20 },
    { term: "Spring '26", section: "6913-00", faculty: "Deshpande, Rohit; McGee, Henry", prepHrs: 1.1, prepSD: 1.2, quality: 5.6, qualitySD: 1.5, instr: 5.9, instrSD: 1.2, responses: 27 },
  ] },
}
