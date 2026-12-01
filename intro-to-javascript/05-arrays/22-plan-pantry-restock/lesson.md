---
title: "Compose filter, sort, map and reduce"
slug: plan-pantry-restock
order: 22
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Compose array filtering, numeric sorting, mapping, and reduction into a nonmutating restock plan."
seo_title: "Compose JavaScript Array Transformations Without Mutating Inputs"
seo_description: "Compose array filtering, numeric sorting, mapping, and reduction into a nonmutating restock plan."
seo_keywords: javascript, array composition, filter sort map reduce, stock planning
hints:
  - "Each pair is `[name, count]`; compare `pair[1]` with `target`."
  - "Sort a `slice()` copy with `(a, b) => a[1] - b[1]`."
  - "Use `map` for names and `reduce` with initial value `0` for missing units."
  - "Task 5 uses the four helpers completed in tasks 1\u20134."
---

A stock list can store each item as `[name, count]`. Filtering by the count keeps the whole pair, so its name remains available for the report. You can then sort the selected pairs, extract their names, and add their shortages.

Each pair describes one kind of item: index 0 is its name, and index 1 is the current number of units. `target` is the desired count for each kind, not a total for the whole list. A count equal to the target needs no refill.

```javascript run
const tubes = [
  ["quarters", 3],
  ["dimes", 9],
];
const target = 5;
const low = tubes.filter((pair) => pair[1] < target);
console.log(low[0][0], target - low[0][1]);
```

The output is `quarters 2`. The filter callback reads index 1, but the result still contains a pair. `low[0][0]` reads the first selected pair's name. Subtracting its count from the target gives the number to add: 5 minus 3, or 2. The full tube with 9 does not enter this selection.

Your pantry plan will return `[names, missingTotal]`: an outer array containing a name list and one number. Names should be ordered by current count, smallest first. Keep the source list and its pairs unchanged. Sorting a `slice()` copy protects outer order; reading rather than modifying each inner pair protects its values.

The name list no longer contains counts, but mapping it does not remove counts from `ordered`. Keep the ordered pairs for calculating shortages and build the names as a separate result. Neither calculation needs to mutate a pair.

The starter divides this transformation into four helpers and one combining function. Each helper has its own supplied inputs, so you can test it before connecting the whole plan. The final plan depends on all four helpers. Counts are nonnegative numbers, the target is positive, and counts are distinct in the sorting checks.

## Your tasks

1. Complete `lowStock(stock, target)` using `filter` to retain pairs whose count is strictly below the target, preserving their order.
2. Complete `orderLowStock(low)` to return a copy sorted by ascending numeric count, leaving `low` unchanged.
3. Complete `refillNames(ordered)` using `map` to return the names in the same order. An empty input returns `[]`.
4. Complete `missingUnits(ordered, target)` using `reduce` to total `target - count`, starting from 0. Its input already contains only low-stock pairs; an empty input totals 0.
5. Complete `planRefills(stock, target)` by combining the four helpers into `[names, missingTotal]`. Full or empty stock returns `[[], 0]`. Leave the input unchanged.

Replace each temporary return in `script.js`. Keep the supplied probes, which use `JSON.stringify` to display nested arrays. Run after each helper, then Submit. The checks compare output and cannot prove which methods you used. Task 5 cannot pass until its helper prerequisites work.

You can now turn a stock list into a refill plan. Take the arrays quiz next; objects will then give related facts names instead of numbered positions.
