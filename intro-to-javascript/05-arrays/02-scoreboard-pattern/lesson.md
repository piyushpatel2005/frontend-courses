---
title: Average a list of scores
slug: scoreboard-pattern
order: 2
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Combine a running total with array length to calculate an average."
seo_title: "Calculate an array average | Introduction to JavaScript"
seo_description: "Use a for...of loop and array length to average a changing list of scores, with an explicit empty-list result."
seo_keywords: javascript, arrays, average, for of, length
hints:
  - "Start `total` at zero and add each score with `+=`."
  - "Divide the completed total by `scores.length`."
---

A running total tells you how much is in a list. An **average** divides that total by the number of items. This is a new use for the loop and accumulator you already know.

Use the array's `length` as that count. The last index is one less than the length, so it is not the divisor for an average.

```javascript run
const practiceScores = [72, 88, 80];
let total = 0;
for (const score of practiceScores) {
  total += score;
}
console.log(`Average: ${total / practiceScores.length}`);
```

The total is `240` and the length is `3`, so the average is `80`. Add `100` to the list and Run again: the same loop handles the extra item without another addition statement.

An empty list has length zero, so it has no score average. The supplied function returns `null` for that case before doing any division. This choice keeps “no scores” different from an average of zero. For this exercise every input is an array of numbers; checking each item's type is outside the task.

Keep the division after the loop. Returning from inside the loop would stop at the first score rather than finish the total. Each function call also needs its own `total`, starting at zero.

## Your Tasks

1. Complete the nonempty path in `averageScore(scores)`: sum the scores with `for...of`, then return the total divided by `scores.length`.

Replace the marked temporary return in `script.js`. Keep the supplied empty-list guard and calls. Run and inspect averages for lists of different lengths, including a score of zero. Submit checks the completed calculation as one outcome.
