---
title: Check whether a value is an array
slug: arrays
order: 1
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "Pass the value to `Array.isArray(value)`."
  - "Return the boolean directly; an empty array is still an array."
summary: "Use Array.isArray to distinguish arrays from strings, numbers, and missing values."
seo_title: "Check arrays with Array.isArray | Introduction to JavaScript"
seo_description: "Practice Array.isArray in JavaScript with empty arrays, ordinary values, and null before processing a list."
seo_keywords: javascript, arrays, Array.isArray, array type check
---

You have already read array items, looped over them with `for...of`, and collected values with `push`. Before using those operations on an unfamiliar value, check that it really is an array.

`Array.isArray(value)` returns `true` for an array and `false` for anything else. The capital `A` matters. Call this function on `Array`, not on the value being checked.

```javascript run
console.log(Array.isArray(["Harbor", "Museum"]));
console.log(Array.isArray([]));
console.log(Array.isArray("Harbor"));
console.log(Array.isArray(null));
```

The first two results are `true`. An empty array contains no items, but it is still an array. A string may have a `length`, yet it is not an array. `Array.isArray` also safely accepts `null` and `undefined`; it returns `false` rather than trying to read a property from them.

`typeof` is not enough for this check: `typeof []` gives `"object"`. Use `Array.isArray` when your question is specifically whether a value is an array.

## Your Tasks

1. In `script.js`, replace the temporary return in `isList(value)` so it returns whether `value` is an array. Use `Array.isArray` rather than checking whether the list is nonempty.

The supplied calls try a populated array, an empty array, a string, a number, `null`, and `undefined`. Leave those calls in place. Run to see the results, then Submit. The checks compare behavior; they cannot prove which expression produced it.
