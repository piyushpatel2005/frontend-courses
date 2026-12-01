---
title: Fill an array range
slug: array-fill
order: 13
language: javascript
lesson_type: coding
runtime: pyodide
hints:
  - "Use `slice()` to copy `values`, then call `fill(value, start, end)` on the copy."
  - "Return the filled copy; the `end` index is excluded."
summary: "Replace a range of array values with fill while preserving the original array."
seo_title: Fill an array range | Introduction to JavaScript
seo_description: "Use JavaScript fill with start and end indices, and copy an array before changing its values."
seo_keywords: javascript, array fill, array ranges, mutation
---

`reverse()` changes item order. Sometimes the order should stay put while several values change. `fill(value, start, end)` replaces existing entries from the start index up to, but not including, the end index.

```javascript run
const weeklySlots = ["open", "open", "open", "open", "open"];
const updated = weeklySlots.slice();
updated.fill("closed", 3);
console.log(updated.join(", "));
console.log(weeklySlots.join(", "));
```

When the end is omitted, filling continues to the array's end. Omitting both indices fills the whole array. `fill()` changes the array it is called on and returns that same array, so copy first to preserve the source.

The first line is `open, open, open, closed, closed`; the second still has five `open` values. Indices 3 and 4 changed only in the copy. Change the start index to 2 and run again: three positions will be closed. The array keeps its length; filling replaces entries rather than inserting them. If start and end are equal, there are no positions to replace.

Use a string for the replacement here. Filling with an array would place the same nested array reference in every filled position, not create separate nested copies.

## Your task

1. Complete `filledCopy(values, value, start, end)` in `script.js`. Return a new array with the requested range replaced using `fill`, leaving `values` unchanged. The supplied inputs use strings and nonnegative indices within the array's bounds. Also handle an empty range and an empty array.

Replace the temporary return. The supplied probes use `join` only to display array values; leave them in place. Run to inspect the results, then Submit. Checks compare these outputs and cannot prove which method you used.
