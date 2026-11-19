---
title: "Collecting values in a new list"
slug: collecting-list-values
order: 13
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Append values to a new array while visiting an input list backward."
seo_title: "Collect JavaScript array values with push | Introduction to JavaScript"
seo_description: "Use push to build a new array and a backward loop to return values in reverse order."
seo_keywords: javascript, array push, backward loop, reverse
hints:
  - "Start at `arr.length - 1` and continue while the index is at least `0`."
  - "`result.push(arr[i])` appends the current value to the new list."
---

A running total keeps one number. To keep several results, start with an empty array and append each value with `push`.

```javascript run
const result = [];
result.push(7);
result.push(3);
console.log(`Collected: ${result}`);
console.log(result.length);
```

`result.push(7)` calls the array's `push` method with the value to append. It changes the contents of that array. A `const` prevents assigning a different array to `result`; it does not freeze the existing contents. In a template literal, a simple array of numbers displays as comma-separated values, which is why the first log shows both entries on one line.

You can build a reversed list without changing the input. Start a counter at `arr.length - 1`, read `arr[i]`, and append it to a separate result. Subtract one from the index after each iteration. Stop once the index is below zero. An empty input starts at index `-1`, so it needs no iterations.

## Your Task

1. In `script.js`, replace the TODO and temporary return in `reverseArray(arr)`. Create an empty result array, use a backward `for` loop to append each input value with `push`, and return the result after the loop. Keep the supplied probes. They should print `reversed: 3,2,1 | c,b,a | []` and `original: 1,2,3`.

The brackets around the empty result are supplied display text, making that case visible. Run to check order and the unchanged input, then Submit. These are output checks; they cannot enforce the loop or prevent a fabricated log.
