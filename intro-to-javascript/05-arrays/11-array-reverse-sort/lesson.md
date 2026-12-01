---
title: Sort numbers with a comparator
slug: array-reverse-sort
order: 11
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "Use `numbers.slice()` to copy before sorting."
  - "Pass `(a, b) => a - b` to `sort` for ascending numeric order."
summary: "Sort a copy numerically by passing a comparator callback to sort."
seo_title: "Numeric array sorting in JavaScript | Introduction to JavaScript"
seo_description: "Use a numeric sort comparator and preserve the original array with slice, including negative numbers and repeated values."
seo_keywords: javascript, numeric sort, comparator, array sort
---

A list of scores may need numeric order without losing its original order. `sort` changes the array you call it on, so copy with `slice()` first.

A **comparator** is a callback that tells `sort` which of two values should come first. Passing `(a, b) => a - b` requests ascending numeric order; leaving it out compares string spellings instead.

```javascript run
const raceTimes = [8, 42, 15];
const textOrder = raceTimes.slice().sort();
const numericOrder = raceTimes.slice().sort((a, b) => a - b);
console.log(textOrder.join(","));
console.log(numericOrder.join(","));
console.log(raceTimes.join(","));
```

The first result is `15,42,8`: it is not numeric order. The numeric comparator gives `8,15,42`, and the final source line is still `8,42,15`.

For `(a, b) => a - b`, a negative result puts `a` before `b`, zero treats them as tied, and a positive result puts `b` before `a`. This gives ascending order, smallest first. Return a number, not the boolean from `a > b`.

For example, comparing 8 with 15 returns a negative result, so 8 belongs first. Changing the expression to `b - a` requests descending numeric order instead; it does not change which array is being sorted.

The expression `raceTimes.slice().sort(...)` calls `slice` first and then calls `sort` on its returned copy. The original array is untouched. The callback can be called more than once per item; do not rely on a particular comparison sequence.

## Your Tasks

1. Complete `sortNumbers(numbers)` in `script.js`: return a numerically ascending copy using `slice()` and `sort((a, b) => a - b)`. Do not mutate the input.

Keep the supplied probes. They include multi-digit values, negative values, ties, and an empty list. Run to inspect the sorted results and preserved inputs, then Submit.
