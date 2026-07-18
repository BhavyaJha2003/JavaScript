// studentPerformanceAnalyzer.js

let students = [
  { name: "Aman", marks: 45, subject: "Maths" },
  { name: "Priya", marks: 88, subject: "Science" },
  { name: "Rahul", marks: 32, subject: "Maths" },
  { name: "Sneha", marks: 76, subject: "English" },
  { name: "Kabir", marks: 91, subject: "Science" },
  { name: "Meera", marks: 58, subject: "English" },
  { name: "Rohan", marks: 39, subject: "Maths" }
];

// 1. PASS/FAIL split using filter
let passed = students.filter(s => s.marks >= 40);
let failed = students.filter(s => s.marks < 40);

console.log("--- Passed Students ---");
console.log(passed.map(s => s.name)); // just names, using map

console.log("--- Failed Students ---");
console.log(failed.map(s => s.name));

// 2. Add a "grade" to each student using map (transform, doesn't mutate original)
let graded = students.map(s => {
  let grade;
  if (s.marks >= 90) grade = "A+";
  else if (s.marks >= 75) grade = "A";
  else if (s.marks >= 60) grade = "B";
  else if (s.marks >= 40) grade = "C";
  else grade = "Fail";
  return { ...s, grade }; // spread copies existing fields, adds grade
});

console.log("--- Graded List ---");
console.log(graded);

// 3. Class average using reduce
let totalMarks = students.reduce((acc, s) => acc + s.marks, 0);
let average = totalMarks / students.length;
console.log("--- Class Average ---");
console.log(average.toFixed(2));

// 4. Topper using find (after sorting descending)
let sortedByMarks = [...students].sort((a, b) => b.marks - a.marks); // copy, doesn't mutate original
let topper = sortedByMarks[0];
console.log("--- Topper ---");
console.log(topper.name, topper.marks);

// 5. Check conditions using some / every
let anyoneFailed = students.some(s => s.marks < 40);
let everyonePassed = students.every(s => s.marks >= 40);
console.log("--- Class Status Checks ---");
console.log("Did anyone fail?", anyoneFailed);
console.log("Did everyone pass?", everyonePassed);

// 6. Subject-wise count using reduce (building an object, like Q10)
let subjectCounts = students.reduce((acc, s) => {
  acc[s.subject] = (acc[s.subject] || 0) + 1;
  return acc;
}, {});
console.log("--- Students per Subject ---");
console.log(subjectCounts);

// 7. Print a formatted report using forEach (side effects, no return needed)
console.log("--- Final Report ---");
graded.forEach(s => {
  console.log(`${s.name} | ${s.subject} | ${s.marks} marks | Grade: ${s.grade}`);
});