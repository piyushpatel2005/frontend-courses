---
title: Find the highest score
slug: student-course-scoreboard
order: 3
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Find a list's maximum by remembering the largest value seen so far."
seo_title: "Find an array maximum with a loop | Introduction to JavaScript"
seo_description: "Build a JavaScript maximum helper that handles negative numbers, repeated values, and one-item arrays."
seo_keywords: javascript, array maximum, loop, highest score
hints:
  - "Initialize `top` with `values[0]`, not `0`."
  - "Replace `top` only when the current value is greater."
---

The average uses every score in a total. To find the highest score, keep just the largest value seen so far.

For a nonempty array, index `0` gives a real starting candidate. Initializing from an item avoids assuming that every list contains a positive number.

```javascript run
const miles = [2, 6, 4];
let longest = miles[0];
for (const mile of miles) {
  if (mile > longest) longest = mile;
}
console.log(longest);
```

`longest` starts at `2`. The loop leaves it at `2`, replaces it with `6`, then leaves it at `6` because `4` is smaller. Starting from the first item matters: a list of negative values must return one of those values, not an invented maximum of zero.

The final print is `6`. Try a list whose values are all negative: the same comparisons should choose the least negative value. Return only after the loop, not as soon as one larger item appears; a later item might be larger still.

The editor includes the average helper from the previous lesson and a score list. They are setup, not tasks to repeat. Your new helper receives a nonempty array of numbers, so `values[0]` always exists. It must use that parameter rather than the outer `scores` list.

The supplied average can display a long fractional part. That is the numeric result, not a request to round it. Leave the report formatting unchanged while you work on the maximum.

## Your Tasks

1. Complete `topScore(values)` in `script.js`. Start from the first value, loop over the array, and return the largest value found.

Leave the supplied average helper and probes in place. Run to see the combined report plus negative, repeated, and single-value cases. Submit checks this maximum calculation as one outcome.
