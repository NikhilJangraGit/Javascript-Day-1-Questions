// ------------------ DAY 1 JAVASCRIPT NOTES ------------------

// 1. == vs ===
console.log("1. == vs ===");
console.log(5 == "5");   // true (only checks value, does type conversion)
console.log(5 === "5");  // false (checks value + type)
console.log("\n");

// 2. var, let, const
console.log("2. var, let, const");
var a = 10;   // function-scoped, can redeclare
let b = 20;   // block-scoped, cannot redeclare
const c = 30; // block-scoped, constant
a = 15; b = 25;
// c = 35; ❌ not allowed
console.log("var:", a, "let:", b, "const:", c);
console.log("\n");

// 3. Execution Context
console.log("3. Execution Context");
function add(x, y) {
  return x + y; // runs inside function execution context (FEC)
}
console.log("add(2,3):", add(2, 3));
console.log("\n");

// 4. Creation vs Execution Phase
console.log("4. Creation vs Execution Phase");
console.log(myVar); // undefined (var is hoisted)
// console.log(myLet); // ❌ ReferenceError (TDZ)
var myVar = 100;
let myLet = 200;
console.log("After initialization:", myVar, myLet);
console.log("\n");

// 5. Hoisting
console.log("5. Hoisting");
sayHello(); // ✅ works (function declarations are hoisted)
function sayHello() {
  console.log("Hello, I am hoisted!");
}
console.log("\n");

// 6. undefined vs not defined vs NaN
console.log("6. undefined vs not defined vs NaN");
let x;
console.log("undefined:", x); // declared but not assigned
// console.log(y); // ❌ ReferenceError (not defined)
console.log("NaN:", "abc" / 2); // invalid number operation
console.log("\n");

// 7. JS Operators
console.log("7. JavaScript Operators");
let num = 5;
console.log("Arithmetic:", num + 2, num % 2, num ** 2);
console.log("Comparison:", num == "5", num === 5);
console.log("Logical:", true && false, true || false, !false);
console.log("Ternary:", num > 3 ? "Yes" : "No");
console.log("Typeof:", typeof num, typeof "hi");
console.log("Nullish Coalescing:", null ?? "default");
console.log("\n");

// 8. Scopes & Scope Chain
console.log("8. Scopes & Scope Chain");
let globalVar = "Global";
function outer() {
  let outerVar = "Outer";
  function inner() {
    let innerVar = "Inner";
    console.log(globalVar, ">", outerVar, ">", innerVar);
  }
  inner();
}
outer();

// ------------------ END OF DAY 1 ------------------
