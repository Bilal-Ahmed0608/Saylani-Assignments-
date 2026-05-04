let myname = "bilal";
console.log(name);

// JavaScript Basics

// 1. What is JavaScript?
// JavaScript is a high-level programming language used to make web pages interactive and dynamic.
// It adds features like animations, form validation, and real-time updates.

// 2. Where is JavaScript used?
// - Web Development
// - Mobile App Development

// 3. How does a browser run JavaScript?
// A browser uses a built-in JavaScript engine (like V8 in Chrome)
// to read, interpret, and execute JavaScript code.

// 4. Is JavaScript compiled or interpreted?
// JavaScript is primarily an interpreted language.
// Modern engines also use Just-In-Time (JIT) compilation for better performance.

// 5. Hello World Program
console.log("Hello, World!");




// Section 2: Interpreter vs Compiler


// 6. What is an Interpreter?
// An interpreter is a program that translates and executes code
// line by line at runtime.

// 7. What is a Compiler?
// A compiler is a program that translates the entire source code
// into machine code before execution.

// 8. Why is JavaScript called an interpreted language?
// JavaScript is called an interpreted language because it is executed
// line by line by the browser's JavaScript engine.
// Modern engines also use JIT (Just-In-Time) compilation for speed.

// 9. Two Differences Between Interpreter and Compiler:
// Interpreter:
// - Translates code line by line.
// - Stops immediately when an error is found.
//
// Compiler:
// - Translates the whole program at once.
// - Reports all errors after compilation.

// 10. Which language uses a compiler?
// Example: C, C++, and Java (Java first compiles to bytecode).






// Section 3: Variables (var, let, const)

// 11. What is a Variable?
// A variable is a container used to store data values.

// 12. Difference between var, let, and const
// var   -> Function-scoped, can be redeclared and updated.
// let   -> Block-scoped, can be updated but cannot be redeclared in the same scope.
// const -> Block-scoped, cannot be updated or redeclared.

// 13. Scope of var
// var has function scope.
// It is accessible throughout the function where it is declared.

// 14. Scope of let
// let has block scope.
// It is only accessible inside the block { } where it is declared.

// 15. When do we use const?
// We use const when the value should remain constant and should not change.

// 16. Can a const variable be reassigned?
// No, a const variable cannot be reassigned after initialization.


// 17. Output of var example
var x = 10;
var x = 20;
console.log(x); // Output: 20


// 18. Output of let example
let y = 10;
y = 15;
console.log(y); // Output: 15



// 19. Error in const example
const z = 5;
z = 10; // Error: Assignment to constant variable.





// Section 4: Data Types

// 21. How many types of data types are there in JavaScript?
// JavaScript has two main categories of data types:
// 1. Primitive Data Types
// 2. Non-Primitive (Reference) Data Types

// 22. Names of Primitive Data Types
// - String
// - Number
// - Boolean
// - Undefined
// - Null
// - BigInt
// - Symbol

// 23. What is a String?
// A string is a sequence of characters enclosed in quotes.

let name = "Ali";
console.log(name); // Output: Ali

// 24. What is the Number data type?
// Number is used to store numeric values, including integers and decimals.

let age = 21;
let price = 99.99;

// 25. What is a Boolean?
// A boolean repgresents one of two values: true or false.

let isStudent = true;
let isLoggedIn = false;

// 26. Difference between null and undefined
// undefined -> A variable has been declared but not assigned a value.
// null      -> A variable is intentionally assigned an empty value.

let a;
let b = null;

// 27. What is an Object?
// An object stores data in key-value pairs.

let person = {
    name: "Ali",
    age: 21
};

// 28. What is an Array?
// An array is a special object used to store multiple values in a single variable.

let fruits = ["Apple", "Banana", "Mango"];
console.log(fruits); // Output: ["Apple", "Banana", "Mango"]





// Section 5: typeof Operator

// 29. What does the typeof operator do?
// The typeof operator is used to determine the data type of a variable or value.

// 30. Output of:
console.log(typeof "Hello"); // Output: string

// 31. Output of:
console.log(typeof 123); // Output: number

// 32. Output of:
console.log(typeof null); // Output: object

// Note:
// This is a well-known historical bug in JavaScript.
// Although null represents an empty value, typeof null returns "object".







// Section 6: Truthy and Falsy Values

// 33. What is a Truthy Value?
// A truthy value is any value that is considered true
// when evaluated in a Boolean context.

// 34. Common Falsy Values in JavaScript
// - false
// - 0
// - "" (empty string)
// - null
// - undefined
// - NaN

// 35. Output of:
if (0) {
    console.log("Yes");
} else {
    console.log("No");
}
// Output: No

// Explanation:
// 0 is a falsy value.


// 36. Output of:
if ("Hello") {
    console.log("True");
}
// Output: True

// Explanation:
// A non-empty string is a truthy value.


// 37. Are false, 0, and "" truthy or falsy?
// false -> Falsy
// 0     -> Falsy
// ""    -> Falsy






// Section 7: Operators

// 38. Names of Arithmetic Operators
// +  Addition
// -  Subtraction
// *  Multiplication
// /  Division
// %  Modulus (Remainder)
// ** Exponentiation
// ++ Increment
// -- Decrement

// 39. Output of:
let a = 5 + 3 * 2;
console.log(a); // Output: 11

// Explanation:
// Multiplication has higher precedence than addition.
// So: 3 * 2 = 6
// Then: 5 + 6 = 11

// 40. Difference between = and ==
// =  -> Assignment operator (assigns a value)
// == -> Comparison operator (compares values only)

let x = 10; // Assignment

console.log(5 == "5"); // true

// 41. Why do we use === ?
// === is the strict equality operator.
// It compares both value and data type.

console.log(5 === "5"); // false

// 42. Output of:
console.log(5 == "5"); // Output: true

// Explanation:
// == compares only the values, not the data types.









// Section 8: Comparison Operators

// 43. Names of Comparison Operators
// ==   Equal to
// ===  Strict equal to
// !=   Not equal to
// !==  Strict not equal to
// >    Greater than
// <    Less than
// >=   Greater than or equal to
// <=   Less than or equal to

// 44. Output of:
console.log(10 > 5); // Output: true

// 45. Output of:
console.log(10 === "10"); // Output: false

// Explanation:
// The value is the same, but the data types are different.
// 10 is a number, while "10" is a string.








// Section 9: Logical Operators

// 46. Names of Logical Operators
// &&  AND operator
// ||  OR operator
// !   NOT operator

// 47. Output of:
console.log(true && false); // Output: false

// Explanation:
// AND (&&) returns true only if both values are true.


// 48. Output of:
console.log(true || false); // Output: true

// Explanation:
// OR (||) returns true if at least one value is true.








// Section 10: Increment / Decrement

// 49. Output of:
let x = 5;
x++;
console.log(x); // Output: 6

// Explanation:
// x++ is post-increment.
// It increases the value by 1 after execution.


// 50. Output of:
let y = 5;
console.log(++y); // Output: 6

// Explanation:
// ++y is pre-increment.
// It increases the value before printing.