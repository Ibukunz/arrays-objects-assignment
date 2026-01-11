// arrays-objects-assignment.js

// QUESTION 1: Create Student Objects
const students = [
  { id: 1, name: "Alice Johnson", age: 20, grades: [85, 92, 78] },
  { id: 2, name: "Bob Martinez", age: 19, grades: [65, 72, 68] },
  { id: 3, name: "Clara Kim", age: 21, grades: [94, 88, 96] },
  { id: 4, name: "David Okoye", age: 20, grades: [55, 48, 62] },
  { id: 5, name: "Emma Rossi", age: 19, grades: [78, 85, 81] },
  { id: 6, name: "Fatima Al-Sayed", age: 22, grades: [90, 87, 93] },
];

console.log("=== QUESTION 1: Students Array ===");
console.log(students);

// QUESTION 2: Calculate Averages + Add average property using map

function calculateAverage(grades) {
  if (!grades || grades.length === 0) return 0;

  const sum = grades.reduce((acc, grade) => acc + grade, 0);
  const average = sum / grades.length;
  // Round to 2 decimal places
  return Number(average.toFixed(2));
}

const studentsWithAverage = students.map((student) => {
  const average = calculateAverage(student.grades);
  // Using spread operator to create new object (immutable)
  return { ...student, average };
});

console.log("\n=== QUESTION 2: Students with Average ===");
console.log(studentsWithAverage);

// QUESTION 3: Filter Passing Students (average >= 60)

function getPassingStudents(studentsArray) {
  return studentsArray.filter((student) => student.average >= 60);
}

const passingStudents = getPassingStudents(studentsWithAverage);

console.log("\n=== QUESTION 3: Passing Students (avg >= 60) ===");
console.log(passingStudents);

// QUESTION 4: Calculate Class Average (average of all student averages)

function calculateClassAverage(studentsArray) {
  if (studentsArray.length === 0) return 0;

  const total = studentsArray.reduce(
    (sum, student) => sum + student.average,
    0
  );
  const classAverage = total / studentsArray.length;

  return Number(classAverage.toFixed(2));
}

const classAverage = calculateClassAverage(studentsWithAverage);

console.log("\n=== QUESTION 4: Class Average ===");
console.log("Class average:", classAverage);

// QUESTION 5: Find Student by ID

function findStudentById(studentsArray, id) {
  const student = studentsArray.find((student) => student.id === id);
  return student || null; // explicitly return null if not found
}

// Testing findStudentById
console.log("\n=== QUESTION 5: Find Student by ID ===");
console.log("Student with ID 3:", findStudentById(studentsWithAverage, 3));
console.log(
  "Student with ID 7 (does not exist):",
  findStudentById(studentsWithAverage, 7)
);
console.log("Student with ID 6:", findStudentById(studentsWithAverage, 6));

// Bonus: Quick summary
console.log("\n=== SUMMARY ===");
console.log(`Total students: ${students.length}`);
console.log(`Passing students: ${passingStudents.length}`);
console.log(`Class average: ${classAverage}`);
