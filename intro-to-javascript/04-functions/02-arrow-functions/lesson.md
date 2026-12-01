---
title: "Writing arrow functions"
slug: arrow-functions
order: 2
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Assign arrow functions and return a value from an expression body."
seo_title: "JavaScript arrow functions | Introduction to JavaScript"
seo_description: "Write arrow functions with expression bodies and understand when braces require an explicit return."
seo_keywords: javascript, arrow function, expression body, return
hints:
  - "The form `const square = (n) => n * n;` stores a function value."
  - "With braces after `=>`, write an explicit `return`."
---

You can store an existing function value in a variable. An **arrow function** creates a function value directly where you need one.

Its parameters go before `=>`. With an **expression body**, the expression after the arrow supplies the returned value. For example, `(n) => n * 3` takes one input and returns that input multiplied by three.

```javascript run
const triple = (n) => n * 3;
const ticketTotal = (price, count) => price * count;
console.log(triple(4));
console.log(ticketTotal(7, 2));
```

Run prints `12`, then `14`. The first function uses one argument; the second multiplies its two arguments. Parentheses are optional for one parameter, but required for zero or several. For example, `n => n * 3` has the same result as `(n) => n * 3`. Define the variable before calling it.

Braces change the rule: `(n) => { return n * 3; }` needs an explicit `return`. Writing `(n) => { n * 3; }` returns `undefined`. Use an expression body for a short calculation and a braced body when you need several statements.

Try changing only `triple` to use braces without a return. The first log becomes `undefined`, while the second still prints `14`. Add the explicit return and the first result becomes `12` again. Braces can contain valid instructions without sending their result back.

## Your Tasks

The starter supplies `pending`, an empty function that returns `undefined`. It lets the unfinished calls run. Replace the two assignments that currently use `pending`; do not edit that helper or the probes.

The supplied parity inputs are whole numbers, including zero and a negative even number. Being negative does not prevent a number from being divisible by two.

1. Assign `square` an arrow function that returns its input multiplied by itself.
2. Assign `isEven` an arrow function that returns whether its input has remainder zero when divided by two.
3. Replace the last TODO with a log of `Square: 25 | Even: true`, using calls to `square(5)` and `isEven(4)` in a template literal.

The supplied probe lines should become `Squares: 25,9,0` and `Parity: true,true,false,true`. These check the helpers separately before the final message combines them.

The helpers are independent; the final message needs both. Run after each edit, then Submit. Output checks cannot distinguish arrow functions from other implementations. Rounding and the `Math` tools are covered later with built-in objects.
