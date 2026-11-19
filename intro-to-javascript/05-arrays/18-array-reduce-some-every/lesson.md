---
title: Accumulate a result with reduce
slug: array-reduce-some-every
order: 18
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Combine array values into a running result with a reduce callback and an explicit initial value."
seo_title: Accumulate a result with reduce | Introduction to JavaScript
seo_description: "Combine array values into a running result with a reduce callback and an explicit initial value."
seo_keywords: javascript, array reduce, accumulator, initial value
hints:
  - "The callback receives the accumulated `sum` and the next `value`."
  - "Pass `initial` as the second argument to `reduce`, after the callback."
---

You have totaled numbers with a loop. `reduce` expresses the same running calculation with a callback. Instead of collecting callback results into a new array, it carries one result forward.

```javascript run
const waterUse = [18, 22, 15];
const total = waterUse.reduce((sum, value) => sum + value, 0);
console.log(total);
console.log([].reduce((sum, value) => sum + value, 0));
```

In `reduce(callback, initial)`, the initial value is the first accumulated result. Here it starts at 0. The callback receives that result and the next array item; its return becomes the accumulated result for the next call. The running sum becomes 18, then 40, then 55.

The method returns the final accumulated result. With an empty array and an initial value, it returns that initial value without calling the callback. Always supply it for this task. Without one, an empty array would throw an error, and a nonempty array would use its first item as the starting result instead.

The initial value need not be zero. Starting with an existing balance lets the same addition callback apply a list of changes to that balance.

## Your task

1. Complete `totalFrom(values, initial)` using `reduce`. Add each number to the supplied initial total and return the final number without changing `values`. An empty list must return `initial`.

Replace the temporary return in `script.js`. Keep the probes, Run, then Submit. The signed values represent additions and deductions. Checks compare outputs, not the method used.
