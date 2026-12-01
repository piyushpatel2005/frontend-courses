---
title: "Read array values by index and length"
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

An **index** is an entry's position, starting at zero. In the example, `sizes[0]` reads the first value and `sizes[2]` reads the third. The dot in `sizes.length` reads a **property**, a named piece of information belonging to the array. Here, `length` gives the number of positions in the list.

```javascript run
const sizes = [4, 8, 12];
console.log(sizes[0]);
console.log(sizes[2]);
console.log(sizes.length);
```

Run prints `4`, `12`, then `3`. There are three entries, but the final index is two. The count of entries and the position of the last entry are different numbers.

![Array Positions](array-index-map.svg)

These positions belong to the `sizes` example, not the exercise's `counts` array.

An empty array is `[]` and has length `0`. Reading a position that is not present gives `undefined`. For the ordinary lists in these exercises, valid indexes run from `0` through `length - 1`.

Try logging `sizes[sizes.length]`. It gives `undefined`, not the last value: `sizes.length` is 3, but the last present index is 2. Reading the entry at the count is one position too far.

This is enough array vocabulary for the upcoming loops. The Arrays module later covers creating, changing, and transforming lists in more detail.

## Your Tasks

Keep the supplied `counts` array and logs in `script.js`. Replace the temporary `undefined` values.

1. Set `second` by reading the second entry of `counts`. Its checkpoint should print `second: 9`.
2. Set `size` by reading `counts.length`. Its checkpoint should print `size: 3`.

The tasks are independent. Run to compare position and count, then Submit. Checks inspect output rather than enforcing how the values were read.
