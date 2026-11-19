---
title: "Reading values from a list"
slug: reading-list-values
order: 11
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Read an array entry by its zero-based index and inspect the list length."
seo_title: "Read JavaScript array values | Introduction to JavaScript"
seo_description: "Use square brackets and length to read an ordered list before writing loops over arrays."
seo_keywords: javascript, array, index, length
hints:
  - "The first entry has index `0`; the second has index `1`."
---

A loop can process a list of values. JavaScript represents an ordered list with an **array**: square brackets enclose the entries, and commas separate them.

```javascript run
const sizes = [4, 8, 12];
console.log(sizes[0]);
console.log(sizes[2]);
console.log(sizes.length);
```

An **index** is an entry's position, starting at zero. `sizes[0]` reads the first value; `sizes[2]` reads the third. The dot in `sizes.length` reads the array's `length` property, the number of positions in this list. There are three entries, but the final index is two.

![Array Positions](array-index-map.svg)

These positions belong to the `sizes` example, not the exercise's `counts` array.

An empty array is `[]` and has length `0`. Reading a position that is not present gives `undefined`. For the ordinary lists in these exercises, valid indexes run from `0` through `length - 1`.

This is enough array vocabulary for the upcoming loops. The Arrays module later covers creating, changing, and transforming lists in more detail.

## Your Tasks

Keep the supplied `counts` array and logs in `script.js`. Replace the temporary `undefined` values.

1. Set `second` by reading the second entry of `counts`. Its checkpoint should print `second: 9`.
2. Set `size` by reading `counts.length`. Its checkpoint should print `size: 3`.

The tasks are independent. Run to compare position and count, then Submit. Checks inspect output rather than enforcing how the values were read.
