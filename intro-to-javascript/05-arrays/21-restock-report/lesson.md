---
title: Keep every matching array item
slug: restock-report
order: 21
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Use filter to collect every matching array item into a new list while preserving its order."
seo_title: Keep every matching array item | Introduction to JavaScript
seo_description: "Use filter to collect every matching array item into a new list while preserving its order."
seo_keywords: javascript, array filter, selection, callbacks
hints:
  - "Pass `filter` a callback comparing each `value` with `limit`."
  - "Return the new array from `filter`; an empty result needs no special branch."
---

`some` and `every` answer yes-or-no questions. `find` returns one matching value. When you need all the matching values, use `filter(callback)`.

```javascript run
const counts = [8, 2, 6, 1];
const lowCounts = counts.filter((count) => count < 5);
console.log(lowCounts.join(", "));
console.log(counts.join(", "));
```

For each item, the callback decides whether to keep it. A true result keeps the original item; a false result leaves it out. `filter` does not replace the item with the callback's result as `map` does. It preserves the relative order of the matches.

The selected line is `2, 1`, followed by the source `8, 2, 6, 1`. The matches keep their original order; filtering did not sort them.

The result is a new outer array, including when no items match or the input is empty. The source stays unchanged unless your callback changes it. Nested items are shared, just as with `slice`; selecting a nested pair does not copy that pair.

Run the example, then change the comparison from `count < 5` to `count < 1`. No count is strictly below 1, so the first output line is empty, while the second still shows the source. In the next lesson, you will select whole `[name, count]` pairs using the count at index 1.

## Your task

1. Complete `belowLimit(values, limit)` in `script.js` using `filter`. Return all numbers strictly below `limit`, in their original order. Leave `values` unchanged, and return a new empty array when nothing matches.

Replace the temporary return and keep the probes. Run, then Submit. The output checks exercise behavior, not the choice of method.
