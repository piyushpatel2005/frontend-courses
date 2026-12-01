---
title: "Compose arithmetic helpers in a dispatcher"
slug: project-calculator
order: 5
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "Each operation is a separate function: `add`, `subtract`, `multiply`, `divide`."
  - "The `calculate(a, op, b)` function calls the right operation using an if/else or switch."
  - "Guard against division by zero: return `null` when `b` is `0`."
summary: "Build a calculator that delegates arithmetic to small helpers. Each helper returns a number; `calculate` chooses which helper to call."
seo_title: "JavaScript Function Composition and Calculator Dispatch"
seo_description: "Build a calculator that delegates arithmetic to small helpers. Each helper returns a number; `calculate` chooses which helper to call."
seo_keywords: javascript, project - calculator, beginner javascript, programming practice
---


Build a calculator that delegates arithmetic to small helpers. Each helper returns a number; `calculate` chooses which helper to call.

This postage example uses the same pattern with different rules:

```javascript run
function basePostage(weight) {
  return weight * 2;
}
function postage(weight, express) {
  if (express) return basePostage(weight) + 5;
  return basePostage(weight);
}
console.log(postage(3, true));
console.log(postage(3, false));
```

Run prints `11`, then `6`. Both calls obtain a base of `6` from the same helper; only the express call adds `5`. When `postage` calls `basePostage`, the returned number becomes part of the surrounding expression. `calculate` will do the same with your arithmetic helpers.

Use `null` to mean "no valid calculation" for division by zero or an unknown operator. Zero itself can be a valid result, so check `result === null` rather than `if (!result)` when choosing an error message. Return `null` consistently; the display code supplies the words.

For example, `calculate(0, "/", 2)` should return `0`, not `null`. The invalid part of division by zero is the divisor, the value on the right of `/`, not a zero result or a zero value on the left.

The starter includes empty declarations and supplied probes. Work on one helper at a time; a later unfinished helper will not prevent an earlier checkpoint from running. This exercise supplies finite numbers. Returning `null` for a zero divisor is the calculator's chosen policy, rather than JavaScript's built-in division behavior.

The **dispatcher** is the function that chooses which helper to call. Here that is `calculate`: it reads the operator and returns the selected helper's result. The string `"+"` is data passed to this function; it does not perform arithmetic by itself. Compare the operator strings to choose a helper. Keep printing and error messages outside this function.

## Your Tasks

1. Implement `add(a, b)` to return their sum.
2. Implement `subtract(a, b)` to return `a - b`.
3. Implement `multiply(a, b)` to return their product.
4. Implement `divide(a, b)` to return `a / b`, or `null` when `b` is zero.
5. Complete `calculate(a, op, b)` by calling the matching helper for `+`, `-`, `*`, or `/`; return `null` for another operator.
6. Log `10 + 5 = 15` using the result of `calculate(10, "+", 5)`.
7. Log `8 / 0 = Error: Division by zero`, choosing the error text when `calculate(8, "/", 0)` returns `null`.

Edit `script.js`, then Run after each step. Keep the supplied probes. The dispatcher in task 5 needs all four arithmetic helpers. The final addition message needs tasks 1 and 5; the division-error message needs tasks 4 and 5. Submit checks outputs, not whether you delegated to helpers.
