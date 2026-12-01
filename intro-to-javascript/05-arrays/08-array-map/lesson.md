---
title: Transform each item with map
slug: array-map
order: 8
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use map to collect one callback result for each item in a new array."
seo_title: "Transform arrays with map | Introduction to JavaScript"
seo_description: "Practice JavaScript Array.map with returned callback values, an unchanged source, and empty-array behavior."
seo_keywords: javascript, map, array transformation, callback return
hints:
  - "Return `numbers.map(...)` from the helper."
  - "An arrow with a braced body needs an explicit `return`."
---

`forEach` performs actions but does not collect callback results. When every item needs a corresponding new value, `map` collects those results for you.

```javascript run
const prices = [3, 7, 10];
const increased = prices.map((price) => price + 1);
console.log(increased.join(","));
console.log(prices.join(","));
```

Each callback result becomes an item in the new array: `4`, then `8`, then `11`. The source prices stay unchanged. For the ordinary lists in this course, the new array has the same number of items, in the same order. Mapping an empty array returns an empty array.

The lines are `4,8,11` and `3,7,10`. A new result array is not permission to mutate the source from inside the callback. Here the callback only calculates and returns a number.

The expression arrow above returns `price + 1`. With braces, use `price => { return price + 1; }`. Without that explicit return, the new array contains `undefined` values. Use the callback result rather than pushing into a separate list. The return inside the callback supplies one item; returning the result of `map` from your helper supplies the whole new array to its caller.

## Your Tasks

1. Complete `doubleNumbers(numbers)` in `script.js`. Use `map` to return a new array containing twice each input number, leaving the input unchanged.

Keep the supplied probes and their formatting. They check order, negative values, zero, and an empty array. Run to inspect the results, then Submit. Output checks verify the result, not the chosen iteration method.
