---
title: Check whether any item matches
slug: array-some
order: 19
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Use Array.some to test whether at least one array item meets a condition."
seo_title: Check whether any item matches | Introduction to JavaScript
seo_description: "Use Array.some to test whether at least one array item meets a condition."
seo_keywords: javascript, array some, condition callback, boolean
hints:
  - "Pass `some` a callback that compares an age with `18`."
  - "Include `18` itself with `>=`, and return the Boolean result."
---

A total combines all numbers. A yes-or-no question may need only one matching item. `some(callback)` returns `true` as soon as an item passes the callback's condition.

```javascript run
const readings = [18, 22, 15];
console.log(readings.some((value) => value < 16));
console.log(readings.some((value) => value < 10));
console.log([].some((value) => value < 16));
```

The results are `true`, `false`, then `false`. The first search finds a value below 16. The second finds none. An empty array has no matching item, so `some` returns `false`. The method reads the list without changing it; your callback should only test the value.

Like `find`, `some` takes a callback and stops at the first match. Unlike `find`, it returns a Boolean rather than the matching value. Unlike `includes`, it can check a condition such as a range instead of looking for one exact value.

## Your task

1. Complete `hasAdult(ages)` using `some`. Return `true` if at least one age is 18 or older, otherwise `false`. Do not change `ages`.

The inputs are arrays of nonnegative whole-number ages. Replace the temporary return, keep the supplied probes, and Run before Submit. Printed checks cover mixed lists, the boundary at 18, no matches, and empty input; they cannot enforce method choice.
