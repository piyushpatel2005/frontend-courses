---
title: Check whether every item matches
slug: array-every
order: 20
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Use Array.every to test all array items and understand why an empty array passes."
seo_title: Check whether every item matches | Introduction to JavaScript
seo_description: "Use Array.every to test all array items and understand why an empty array passes."
seo_keywords: javascript, array every, validation, empty arrays
hints:
  - "Compare each `value` with zero inside the `every` callback."
  - "Use `>` rather than `>=`; zero is not positive."
---

`some` asks whether at least one item passes. To require every item to pass, use `every(callback)`. It returns `false` as soon as an item fails the condition.

```javascript run
const counts = [4, 0, 7];
console.log(counts.every((count) => count >= 0));
console.log(counts.every((count) => count > 0));
console.log([].every((count) => count > 0));
```

The results are `true`, `false`, then `true`. All three counts are nonnegative, but zero is not positive. That distinction changes the second result. The last result is `true`: an empty list contains no item that fails the condition. If a real rule also requires a nonempty list, check `length > 0` separately and combine the two conditions with `&&`.

`every` returns a Boolean, not the list of passing items. It does not change the array, and the condition callback should not change it either. Compare its empty-array result with `some`: no item matches, but no item fails.

## Your task

1. Complete `allPositive(values)` using `every`. Return whether every number is strictly above zero, without changing the input. Follow `every`'s empty-array rule: an empty input returns `true`.

Replace the temporary return in `script.js`. Keep the probes and Run before Submit. They compare printed results for positive, zero, negative, and empty cases rather than inspecting the implementation.
