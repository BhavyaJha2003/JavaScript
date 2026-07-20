// employeePerformanceAnalyzer.js

let employees = [
  { name: "Aman", salesTarget: 100, salesDone: 45, dept: "Sales" },
  { name: "Priya", salesTarget: 100, salesDone: 88, dept: "Marketing" },
  { name: "Rahul", salesTarget: 100, salesDone: 32, dept: "Sales" },
  { name: "Sneha", salesTarget: 100, salesDone: 76, dept: "Support" },
  { name: "Kabir", salesTarget: 100, salesDone: 91, dept: "Marketing" },
  { name: "Meera", salesTarget: 100, salesDone: 58, dept: "Support" },
  { name: "Rohan", salesTarget: 100, salesDone: 39, dept: "Sales" }
];

// 1. Achieved target vs missed target — filter
let achieved = employees.filter(e => e.salesDone >= e.salesTarget * 0.6);
let missed = employees.filter(e => e.salesDone < e.salesTarget * 0.6);

console.log("--- Achieved Target (60%+) ---");
console.log(achieved.map(e => e.name));

console.log("--- Missed Target ---");
console.log(missed.map(e => e.name));

// 2. Add "performanceRating" using map
let rated = employees.map(e => {
  let pct = (e.salesDone / e.salesTarget) * 100;
  let rating;
  if (pct >= 90) rating = "Outstanding";
  else if (pct >= 75) rating = "Exceeds Expectations";
  else if (pct >= 60) rating = "Meets Expectations";
  else if (pct >= 40) rating = "Needs Improvement";
  else rating = "Underperforming";
  return { ...e, pct, rating };
});

console.log("--- Rated List ---");
console.log(rated);

// 3. Company-wide average performance — reduce
let totalPct = rated.reduce((acc, e) => acc + e.pct, 0);
let avgPct = totalPct / rated.length;
console.log("--- Average Performance % ---");
console.log(avgPct.toFixed(2));

// 4. Top performer — sort + index
let sortedByPct = [...rated].sort((a, b) => b.pct - a.pct);
let topPerformer = sortedByPct[0];
console.log("--- Top Performer ---");
console.log(topPerformer.name, topPerformer.pct.toFixed(2) + "%");

// 5. Bottom performer — same sorted array, last index (new addition)
let bottomPerformer = sortedByPct[sortedByPct.length - 1];
console.log("--- Needs Most Support ---");
console.log(bottomPerformer.name, bottomPerformer.pct.toFixed(2) + "%");

// 6. Status checks — some / every
let anyoneUnderperforming = employees.some(e => e.salesDone < e.salesTarget * 0.4);
let everyoneAchievedMinimum = employees.every(e => e.salesDone >= e.salesTarget * 0.3);
console.log("--- Company Status Checks ---");
console.log("Anyone underperforming badly?", anyoneUnderperforming);
console.log("Did everyone clear the bare minimum?", everyoneAchievedMinimum);

// 7. Department headcount — reduce building an object
let deptCounts = employees.reduce((acc, e) => {
  acc[e.dept] = (acc[e.dept] || 0) + 1;
  return acc;
}, {});
console.log("--- Employees per Department ---");
console.log(deptCounts);

// 8. Department-wise total sales — reduce building an object (new addition)
let deptSalesTotals = employees.reduce((acc, e) => {
  acc[e.dept] = (acc[e.dept] || 0) + e.salesDone;
  return acc;
}, {});
console.log("--- Total Sales per Department ---");
console.log(deptSalesTotals);

// 9. Final report — forEach
console.log("--- Final Performance Report ---");
rated.forEach(e => {
  console.log(`${e.name} | ${e.dept} | ${e.pct.toFixed(1)}% | ${e.rating}`);
});