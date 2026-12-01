---
title: Check array membership
slug: array-includes
order: 15
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Check whether an array contains a value with includes, without changing the list."
seo_title: Check array membership | Introduction to JavaScript
seo_description: "Check whether an array contains a value with includes, without changing the list."
seo_keywords: javascript, array includes, membership, booleans
hints:
  - "Pass the requested `value` to `values.includes(value)`."
  - "Return the Boolean result directly, including when it is `false`."
---

`find` selects a value using a condition. If you already know the exact value to look for and only need a yes-or-no answer, use `includes(value)`.

```javascript run
const sizes = ["small", "medium", "large"];
console.log(sizes.includes("medium"));
console.log(sizes.includes("Medium"));
console.log(sizes.includes("extra large"));
```

The results are `true`, `false`, then `false`. `includes` takes the value itself, not a callback. It returns `true` for a match and `false` otherwise. Strings are case-sensitive, and a number does not match a string containing the same digits. Searching an empty array returns `false`. The search does not change the array.

This differs from asking whether a sentence contains a word: here you are comparing complete array items. Run the example, then replace the missing size with `"large"` to check another match.

## Your task

1. Complete `containsValue(values, value)` in `script.js` using `includes`. Return whether the array contains the requested value. Keep the array unchanged.

Replace the temporary return, keep the probes, and Run before Submit. Checks compare output from strings, numbers, and empty lists; they cannot verify the method you selected.
