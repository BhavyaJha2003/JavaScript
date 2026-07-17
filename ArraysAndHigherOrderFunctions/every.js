let students = [{name: "Aman", marks: 45}, {name: "Priya", marks: 78}, {name: "Rahul", marks: 32}];
let passed = students.every(function(students){
    return students.marks>= 40;
})
console.log(passed)