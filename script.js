// ==========================================
// Step 2: Implement Variables
// ==========================================

// Subtask 2.1: Declare Variables
var oldSchool = "Using var";          // Function-scoped
let studentName = "Jae";              // Block-scoped, can change
const birthYear = 2004;               // Block-scoped, cannot change

// Subtask 2.2: Display Variable Values
console.log("--- Step 2: Variables ---");
console.log("Var example:", oldSchool);
console.log("Student Name:", studentName);
console.log("Birth Year:", birthYear);


// ==========================================
// Step 3: Work with Data Types
// ==========================================

// Subtask 3.1: Use Different Data Types
let score = 95;                       // Number
let message = "JavaScript is fun!";   // String
let isGraduated = false;              // Boolean
let colors = ["Red", "Green", "Blue"]; // Array
let user = { id: 1, role: "Admin" };  // Object

// Subtask 3.2: Check Data Types using typeof
console.log("\n--- Step 3: Data Types ---");
console.log("score is a:", typeof score);
console.log("message is a:", typeof message);
console.log("isGraduated is a:", typeof isGraduated);
console.log("colors is an:", typeof colors); // Arrays are a type of object in JS
console.log("user is an:", typeof user);


// ==========================================
// Step 4: Apply Operators
// ==========================================

// Subtask 4.1: Arithmetic Operators
console.log("\n--- Step 4.1: Arithmetic ---");
let x = 20;
let y = 10;
console.log("Addition (20 + 10):", x + y);
console.log("Subtraction (20 - 10):", x - y);
console.log("Multiplication (20 * 10):", x * y);
console.log("Division (20 / 10):", x / y);

// Subtask 4.2: Comparison and Logical Operators
console.log("\n--- Step 4.2: Logical & Comparison ---");
let highSchoolAge = 16;

// Comparison
console.log("Is x greater than y?", x > y); // true
console.log("Is x equal to 20?", x === 20); // true (strict equality)

// Logical
let hasLicense = true;
let canDrive = (highSchoolAge >= 18) && hasLicense; // Logical AND
console.log("Can the student drive?", canDrive); // false (because age is < 18)

let isWeekend = true;
let canRelax = isWeekend || canDrive; // Logical OR
console.log("Can the student relax?", canRelax); // true (because it is the weekend)