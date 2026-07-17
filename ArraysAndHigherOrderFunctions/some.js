let students = [{name: "Aman", marks: 45}, {name: "Priya", marks: 78}, {name: "Rahul", marks: 32}];
let average = students.some(function(students){
    return students.marks > 75;
})
console.log(average)