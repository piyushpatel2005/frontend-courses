---
title: "Visit array values with for...of"
slug: loop-over-values
order: 12
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use for...of to visit array values and return their sum."
seo_title: "JavaScript for...of array loops | Introduction to JavaScript"
seo_description: "Visit each array value with for...of and accumulate a total, including for an empty list."
seo_keywords: javascript, for of, array loop, sum
hints:
  - "`for (const value of numbers)` gives you each value in order."
  - "Keep the total outside the loop and the return after it."
---

You can combine a counter loop with array indexes: start at `0`, continue while the index is less than `length`, and read the entry with square brackets. When you only need each value, **for...of** avoids managing an index.

Read `for (const count of counts)` as "take each value from `counts`, naming the current value `count` for this pass". Each iteration creates its own `const count`, so a later pass can receive a different value without reassigning the previous pass's name.

```javascript run
const counts = [2, 4, 6];
let total = 0;
for (const count of counts) {
  total += count;
  console.log("running:", total);
}
```

Run prints `running: 2`, `running: 6`, then `running: 12`. `count` receives each array value in order, but the log prints the accumulated total, not just the current entry.

The body runs once for each entry. An empty array causes zero iterations.

`total` is declared before the loop so it keeps its accumulated value across iterations. Inside a function, declare that total inside the function but before its loop: each call then starts with a fresh zero.

With `counts` changed to `[]`, the example prints no running-total lines because the body never runs. The exercise still needs to return `0` for an empty array. Its return belongs after the loop, where it is reached even when the body is skipped.

## Your Task

1. In `script.js`, replace the TODO and temporary return in `sumArray(numbers)`. Start a total at zero, visit the numbers with `for...of`, add each number, and return the total after the loop. Keep the supplied probes; they should print `sums: 2,15,10,0`.

The probes include a single value, several values, a negative value, and an empty list. Run before Submit. Output checks cannot prove which loop syntax you used.
