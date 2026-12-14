// ============================================================
// STUDENT INFORMATION MANAGEMENT - JavaScript Fundamentals
// Open the browser console (F12) to see every demonstration.
// ============================================================

const output = document.getElementById("output");
const studentInfo = document.getElementById("studentInfo");
const logLines = [];

function show(title, value) {
  const line = `${title}: ${typeof value === "string" ? value : JSON.stringify(value)}`;
  console.log(line);
  logLines.push(line);
}

// 1. INTRODUCTION & TOKENS
// Identifier: studentName | Keyword: const | Literal: "Aarav"
// Operator: = | Separators: ( ) { } , ; | Comment: this line
const studentName = "Aarav";
const studentAge = 20;
const course = "B.Tech";
const isEnrolled = true;
show("Student name (identifier and string literal)", studentName);
show("Student age (number literal)", studentAge);
show("Course", course);
show("Enrollment status", isEnrolled);

// 2. VARIABLES: var, let and const
console.log("\\n--- 2. VARIABLES ---");
var college = "ABC Engineering College";
var college = "ABC Institute of Technology"; // var can be redeclared
college = "ABC College";                      // var can be reassigned

let semester = 5;
semester = 6;                                 // let can be reassigned
// let semester = 7;                          // Uncommenting causes SyntaxError in same scope.

const rollNumber = "22CSE101";
// rollNumber = "22CSE102";                   // Uncommenting causes TypeError.
show("var college after redeclaration/reassignment", college);
show("let semester after reassignment", semester);
show("const roll number (not reassigned)", rollNumber);

// Block scope: var is not block-scoped; let and const are.
if (true) {
  var varScopeExample = "var is function-scoped";
  let letScopeExample = "let is block-scoped";
  const constScopeExample = "const is block-scoped";
}
show("var declared inside block is accessible", varScopeExample);
console.log("let/const declared inside the block are not accessible outside it.");

// 3. HOISTING
console.log("\\n--- 3. HOISTING ---");
// var declarations are hoisted and initialized with undefined.
console.log("var before declaration:", hoistedVar);
var hoistedVar = "Now initialized";

// let is hoisted but remains in the Temporal Dead Zone until declaration.
try {
  console.log(hoistedLet);
} catch (error) {
  console.log("let before declaration:", error.name, "- ReferenceError (Temporal Dead Zone)");
}
let hoistedLet = "Initialized after declaration";

// const behaves like let regarding the Temporal Dead Zone.
try {
  console.log(hoistedConst);
} catch (error) {
  console.log("const before declaration:", error.name, "- ReferenceError (Temporal Dead Zone)");
}
const hoistedConst = "Initialized after declaration";

// 4. DATA TYPES
console.log("\\n--- 4. DATA TYPES ---");
const dataNumber = 95.5;
const dataString = "Computer Science";
const dataBoolean = true;
let dataUndefined;
const dataNull = null;
const dataBigInt = 12345678901234567890n;
const dataSymbol = Symbol("studentId");
const dataObject = { id: 101, name: "Aarav", course: "B.Tech" };

const dataTypes = {
  Number: dataNumber,
  String: dataString,
  Boolean: dataBoolean,
  Undefined: dataUndefined,
  Null: dataNull,
  BigInt: dataBigInt,
  Symbol: dataSymbol,
  Object: dataObject
};

for (const [typeName, value] of Object.entries(dataTypes)) {
  // JavaScript's typeof null is "object" due to a historical language behavior.
  console.log(`${typeName}:`, value, "| typeof:", typeof value);
}

// 5. ARRAYS - at least 10 student names
console.log("\\n--- 5. ARRAY BUILT-IN METHODS ---");
const students = [
  "Aarav", "Diya", "Rahul", "Ananya", "Kiran",
  "Meera", "Arjun", "Priya", "Rohan", "Sneha"
];
show("Original student array", students);

// push(): adds item(s) to the end; changes original array.
let list = [...students];
list.push("Vikram");
show("push('Vikram')", list);

// pop(): removes last item; changes original array.
list = [...students];
const popped = list.pop();
show(`pop() removed ${popped}`, list);

// shift(): removes first item; changes original array.
list = [...students];
const shifted = list.shift();
show(`shift() removed ${shifted}`, list);

// unshift(): adds item(s) to the beginning; changes original array.
list = [...students];
list.unshift("Ishita");
show("unshift('Ishita')", list);

// slice(): returns a selected portion; does not change original array.
show("slice(2, 5) - selected names", students.slice(2, 5));
show("Original after slice()", students);

// splice(): adds/removes items at a position; changes original array.
list = [...students];
const removedBySplice = list.splice(2, 1, "Kabir");
show(`splice(2, 1, 'Kabir') removed ${removedBySplice}`, list);

// indexOf(): returns first index, or -1 if not found.
show("indexOf('Meera')", students.indexOf("Meera"));

// includes(): checks whether an item exists.
show("includes('Priya')", students.includes("Priya"));

// join(): creates a string from array elements.
show("join(' | ')", students.join(" | "));

// concat(): combines arrays and returns a new array.
const newStudents = ["Tara", "Dev"];
show("concat(newStudents)", students.concat(newStudents));

// reverse(): reverses order; changes the array.
list = [...students];
list.reverse();
show("reverse()", list);

// sort(): sorts elements as strings by default; changes the array.
list = [...students];
list.sort();
show("sort()", list);

// forEach(): runs a callback for each element; does not create a new array.
const attendance = [];
students.forEach((name, index) => attendance.push(`${index + 1}. ${name} - Present`));
show("forEach() attendance list", attendance);

// map(): transforms every element and returns a new array.
const upperCaseNames = students.map(name => name.toUpperCase());
show("map(name => name.toUpperCase())", upperCaseNames);

// filter(): returns elements that pass a condition.
const namesWithFiveOrMoreLetters = students.filter(name => name.length >= 5);
show("filter(name.length >= 5)", namesWithFiveOrMoreLetters);

// find(): returns the first element that passes a condition.
const firstLongName = students.find(name => name.length > 5);
show("find(name.length > 5)", firstLongName);

// Display student details in the HTML page.
const details = [
  ["Name", studentName],
  ["Age", studentAge],
  ["Course", course],
  ["College", college],
  ["Semester", semester],
  ["Roll Number", rollNumber],
  ["Enrolled", isEnrolled ? "Yes" : "No"],
  ["Total sample students", students.length]
];

studentInfo.innerHTML = details
  .map(([label, value]) => `<div><strong>${label}</strong><br>${value}</div>`)
  .join("");

output.textContent = logLines.join("\\n") +
  "\\n\\nNote: Additional detailed results are available in the browser console (F12).";
