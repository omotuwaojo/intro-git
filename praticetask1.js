// Build a data-processing script: given a list of student or products, filter, sort and summarize it.

let students = [
    { name: "Rahmon", class:"A" , grade: 85 },
    { name: "adeola", class:"B", grade: 90 },
    { name: "Jamiu", class:"C", grade: 78 }
];

// Filter students with a grade above 80
let filteredStudents = students.filter(student => student.grade > 80);

// Sort students by grade in descending order
let sortedStudents = filteredStudents.sort((a, b) => b.grade - a.grade);

// Summarize the results
let summary = {
    count: sortedStudents.length,
    averageGrade: sortedStudents.reduce((sum, student) => sum + student.grade, 0) / sortedStudents.length
};

console.log("Filtered and Sorted Students:", sortedStudents);
console.log("Summary:", summary);

