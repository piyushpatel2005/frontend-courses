---
title: Find the first matching value
slug: array-find-includes
order: 14
language: javascript
lesson_type: coding
runtime: pyodide
hints:
  - "Pass `find` an arrow callback that compares each value with `limit`."
  - "Use `>` for strictly above; return the result of `find` directly."
summary: "Find the first array item that passes a condition, or return undefined when none does."
seo_title: Find the first matching value | Introduction to JavaScript
seo_description: "Use JavaScript Array.find with a condition callback and distinguish a matching value from its index."
seo_keywords: javascript, array find, callbacks, undefined
---

Filling a range changes an array. A search instead reads values until it finds the one you need. `find(callback)` returns the first item whose callback returns a truthy value. Use a comparison to produce `true` or `false`, just as you did in an `if` condition.

```javascript run
const waits = [4, 18, 12, 25];
console.log(waits.find((minutes) => minutes > 10));
console.log(waits.find((minutes) => minutes > 30));
console.log(waits.join(", "));
```

The lines are `18`, `undefined`, and `4, 18, 12, 25`. The callback checks 4, then 18. It stops at that first match; it does not select the largest number or collect later matches. If nothing passes, `find` returns `undefined`. An empty array also has no match. The original list stays unchanged.

The result is the value, not its position or a Boolean. A result of `0` can be a genuine match, so do not use its truthiness to decide whether the search succeeded. Compare it with `undefined` when the array contains only numbers.

Changing the first comparison to `minutes > 20` would select 25. Changing it to `minutes >= 18` would still select 18. Choose the condition deliberately; `find` does not add a strict or inclusive boundary for you.

## Your task

1. Complete `firstAbove(values, limit)` in `script.js` using `find`. Return the first number strictly above `limit`, or `undefined` if there is no match. Leave the input unchanged.

Replace the temporary return and keep the supplied probes. Run to compare first-match, boundary, zero, and empty cases, then Submit. The checks use printed results; they do not inspect your method choice.
