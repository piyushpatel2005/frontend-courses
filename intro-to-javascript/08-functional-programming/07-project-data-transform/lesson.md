---
title: "Recursively flatten nested arrays"
slug: "project-data-transform"
order: 7
language: "javascript"
runtime: "pyodide"
lesson_type: "coding"
summary: "Apply recursion to nested arrays while preserving left-to-right values and leaving the input unchanged."
seo_title: "Recursively flatten nested arrays | Introduction to JavaScript"
seo_description: "Apply recursion to nested arrays while preserving left-to-right values and leaving the input unchanged."
seo_keywords: "javascript, flatten nested arrays recursively, coding practice"
hints: ["Inside the loop, branch on `Array.isArray(item)`.", "Use `result = result.concat(flatten(item))` for a nested array and `result.push(item)` otherwise."]
---

The power function made one smaller call at each step. Nested arrays can require a smaller call for each nested item. Use `Array.isArray(item)` to decide which items need that recursive treatment.

The example counts ordinary values rather than flattening them. For `[4, [5, 6], []]`, the first item contributes one, the nested pair contributes two, and the empty array contributes zero. An empty array ends that branch naturally because its loop has no iterations.

Your transformation should instead return the ordinary values in left-to-right order. Start a new result array for each call. For a nested array, recursively get its flattened values and append them with `concat`. For an ordinary value, append it with `push`. Reassign the result of `concat`: it does not modify the array on which you call it.

The supported inputs are finite nested arrays without circular references. Keep non-array values, including `null`, `false`, zero, and strings. Do not use `flat` for this exercise: the goal is to practice recursive traversal, although output-only checks cannot enforce that technique.

This copies array containers, not any objects stored inside them. Repeated `concat` operations can copy many accumulated entries, so this version prioritizes a readable recursive structure over optimal copying cost. Deep nesting can also exhaust the call stack.

```javascript run
function countValues(items) {
  let count = 0;
  for (const item of items) {
    count += Array.isArray(item) ? countValues(item) : 1;
  }
  return count;
}
console.log(countValues([4, [5, 6], []]));
```

Edit the numbered TODOs in `script.js`. Keep the supplied probes in place. Run to inspect their results, then Submit. These output checks provide behavioral feedback; they cannot prove which technique you used.

An empty array is a branch with no ordinary values. By contrast, zero, false and null are values to keep; a truthiness filter would silently lose them.

The example counts values rather than returning them:

```text
3
```

The supplied mixed nested input should yield `[1,2,3,0,false,null,"x"]`. Changing that returned array afterward must not append anything to the input's nested arrays.

## Your Tasks

1. Implement recursive `flatten(items)` to return a new flat array of all non-array values in order. Keep the input and its nested arrays unchanged; empty arrays contribute no values.
