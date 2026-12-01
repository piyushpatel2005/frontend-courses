---
title: "Stop and skip iterations with break and continue"
slug: break-continue
order: 16
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "Use `break` to exit the loop immediately when the condition is met."
  - "Use `continue` to skip the current iteration and move to the next."
  - "`continue` is useful for filtering values while looping."
summary: "Stop a search with break and skip non-positive values with continue."
seo_title: Break and Continue | Introduction to JavaScript
seo_description: "Stop a search with break and skip non-positive values with continue."
seo_keywords: javascript, break and continue, beginner javascript, programming practice
---


A list scan can stop at the first match or skip entries that should not be collected.

Two statements change a loop while it runs: `break` exits the loop, while `continue` skips only the current iteration. The task uses an array as an input list and a new array as output; use `result.push(value)` to collect accepted numbers. When none is found, return `null` rather than a made-up number.

## `break` — exit the loop early

```javascript run
for (let i = 0; i < 10; i++) {
  if (i === 5) break;
  console.log(i);
}
```

Run prints `0` through `4`, each on its own line. When `i` becomes 5, `break` exits before the log. This is useful when you have found what you need and should not inspect later values.

## `continue` — skip to the next iteration

```javascript run
for (let i = 0; i < 5; i++) {
  if (i === 2) continue;
  console.log(i);
}
```

The second example prints `0`, `1`, `3`, then `4`. At 2, `continue` skips the log but still reaches the `for` header's counter update. The loop then visits 3 rather than ending.

For the search, start a result variable at `null`, meaning “no result.” When you find a negative value, save it and break. Return the saved result after the loop. Without the break, a later negative could replace the first one.

For the filter, start with an empty result array. Place the `continue` check before `push`, so skipped values never enter the result. Zero is not positive: use a condition that excludes it along with negative numbers.

These actions leave the function at different points. `break` ends only the loop, so the return below it still runs. `continue` skips the rest of one iteration, then the loop moves to its next value.

In a `while` loop, take care if the update is a statement near the end of the body: a `continue` above it would skip that update too. The `for` examples avoid that trap because their counter update is in the header. Always trace how the next condition will eventually become false.

Edit the function bodies and final TODO in `script.js`. Run to inspect the supplied probes, and Submit to check the tasks. The first two functions are independent; the combined report needs both. These output checks cannot enforce `break` or `continue`.

## Your Tasks

1. Implement `firstNegative(numbers)` with `break`, returning the first negative value or `null` if there is none. The supplied `First cases` line should show `-2,null,null`.
2. Implement `positiveOnly(numbers)` with `continue` to skip zero and negative values. Return a new list; the supplied `Positive cases` line should show `3,8 | [] | []`.
3. Log `First negative: -5 | Positives: 3,8` by calling both functions on `[-5,3,-2,8,-1]`.
