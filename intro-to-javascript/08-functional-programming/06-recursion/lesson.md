---
title: "Trace recursive calls"
slug: "recursion"
order: 6
language: "javascript"
runtime: "pyodide"
lesson_type: "coding"
summary: "Use a base case and a smaller recursive call to compute a power for nonnegative integer exponents."
seo_title: "Trace recursive calls | Introduction to JavaScript"
seo_description: "Use a base case and a smaller recursive call to compute a power for nonnegative integer exponents."
seo_keywords: "javascript, trace recursive calls, coding practice"
hints: ["Put `if (exp === 0) return 1;` before the recursive call.", "The smaller problem is `power(base, exp - 1)`."]
---

A pipeline processes a collection through callbacks. Recursion uses a different pattern: a function calls itself with a smaller problem and uses the returned result.

In the example, `sum([2, 3])` waits for `2 + sum([3])`. That call waits for `3 + sum([])`. The empty array is the **base case**: it returns `0` without another call. The waiting calls then return `3` and `5`. Their unfinished work occupies the call stack.

![Calls and Returned Values](recursive-sum-call-stack.svg)


Every recursive path must reach a base case. A missing stopping rule, or a call with an unchanged input, can overflow the stack. Even a correct recursive function can overflow it on a sufficiently large input.

The example uses `slice(1)` to copy the remaining entries. Across all calls, that copying grows quadratically with the list length. A loop avoids these copies and deep recursion; this short example is for tracing calls.

Your exercise reduces an exponent instead. For a nonnegative integer exponent, any base to exponent zero returns `1` in this exercise, including base zero. Otherwise, multiply the base by the power with an exponent one smaller. Use small exponents; negative or fractional exponents are outside this function's contract. Nested-array recursion comes next.

```javascript run
function sum(arr) {
  if (arr.length === 0) return 0;
  return arr[0] + sum(arr.slice(1));
}
console.log(sum([2, 3]));
```

Edit the numbered TODOs in `script.js`. Keep the supplied probes in place. Run to inspect their results, then Submit. These output checks provide behavioral feedback; they cannot prove which technique you used.

## Your Tasks

1. Implement recursive `power(base, exp)` for nonnegative integer exponents: return `1` at exponent zero, otherwise multiply `base` by the result for `exp - 1`.
