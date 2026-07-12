/**
 * MODULE 3 — Hoisting Deep Dive
 * Function Declarations vs Function Expressions vs Arrow Functions
 *
 * Core rule:
 * - Function DECLARATIONS are fully hoisted (name + entire body).
 * - Function EXPRESSIONS (var/let/const = function(){}) only hoist the
 *   variable itself, following normal var/let/const hoisting rules.
 *   The function body is NOT attached until that line actually runs.
 */

// ---------------------------------------------------------------
// 1. Function Declaration — fully hoisted, safe to call before its
//    written position in the file.
// ---------------------------------------------------------------
sayA(); // ✅ Works — prints "A"

function sayA() {
  console.log("A");
}

// ---------------------------------------------------------------
// 2. Function Expression with const/let — variable is hoisted but
//    stuck in the Temporal Dead Zone (TDZ) until this line executes.
// ---------------------------------------------------------------
try {
  sayB(); // ❌ ReferenceError: Cannot access 'sayB' before initialization
} catch (err) {
  console.log(err.message);
}

const sayB = function () {
  console.log("B");
};

// ---------------------------------------------------------------
// 3. Function Expression with var — variable IS hoisted and
//    initialized to `undefined` (no TDZ for var). Calling it before
//    assignment tries to call `undefined()`, which is not a function.
// ---------------------------------------------------------------
try {
  sayC(); // ❌ TypeError: sayC is not a function
} catch (err) {
  console.log(err.message);
}

var sayC = function () {
  console.log("C");
};

// ---------------------------------------------------------------
// SUMMARY TABLE
// ---------------------------------------------------------------
/**
 * | Type                          | Hoisted?     | Call before declaration line |
 * |--------------------------------|--------------|-------------------------------|
 * | function foo(){}               | Fully        | ✅ Works                      |
 * | var foo = function(){}         | Partially    | ❌ TypeError (not a function) |
 * | let/const foo = function(){}   | Partially    | ❌ ReferenceError (TDZ)       |
 * | Arrow functions                | Same as expr | Same as expression rules      |
 *
 * Edge case: function declarations INSIDE a block ({ }, if, for) are
 * block-scoped in modern JS — they don't leak outside the block.
 */

if (true) {
  function greet() {
    console.log("Hi from if-block");
  }
}
try {
  greet(); // ❌ ReferenceError: greet is not defined (block-scoped in modern JS)
} catch (err) {
  console.log(err.message);
}