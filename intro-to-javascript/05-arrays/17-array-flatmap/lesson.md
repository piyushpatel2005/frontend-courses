---
title: Map items into a flat list
slug: array-flatmap
order: 17
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Use flatMap when each array item produces a small array of results."
seo_title: Map items into a flat list | Introduction to JavaScript
seo_description: "Use flatMap when each array item produces a small array of results."
seo_keywords: javascript, array flatMap, map, flatten
hints:
  - "Return an array containing `value` and `value * 2` from the callback."
  - "Pass the callback to `flatMap`; a braced callback needs `return`."
---

`map` creates one output entry per input item. When each entry is itself an array, `flat()` can remove that extra level. `flatMap(callback)` combines those operations: transform each item, then flatten the returned arrays by one level.

```javascript run
const numbers = [3, 7];
const grouped = numbers.map((number) => [number, number + 1]);
const adjacent = numbers.flatMap((number) => [number, number + 1]);
console.log(JSON.stringify(grouped));
console.log(JSON.stringify(adjacent));
```

The lines are `[[3,4],[7,8]]` and `[3,4,7,8]`. The callback produces a two-item array for each number. `map` keeps those arrays as entries. `flatMap` places their contents into one list, keeping each pair together and preserving input order. The supplied `JSON.stringify` calls show the brackets clearly.

Returning `[]` from a callback contributes no items; returning a two-item array contributes two. The final length therefore need not match the input length. Only one nesting level is removed, and the method does not change the original outer array. Avoid changing the input from inside your callback as well.

## Your task

1. Complete `withDoubles(values)` using `flatMap`. For each number, include the original number followed by its double in one flat result array. For example, an input containing only `5` should produce `[5, 10]`. Leave `values` unchanged and return `[]` for an empty input.

Replace the temporary return in `script.js`. Keep the supplied probes and Run before Submit. Output checks cannot distinguish `flatMap` from another implementation that produces the same results.
