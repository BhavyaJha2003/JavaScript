let students = [{name: "Aman", marks: 45}, {name: "Priya", marks: 78}, {name: "Rahul", marks: 32}];
let failed = students.find(function(students){
    return students.marks < 40;
})
console.log(failed)