---
title: "Array indexing, mutation and type checks"
slug: arrays
order: 1
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "Pass the value to `Array.isArray(value)`."
  - "Return the boolean directly; an empty array is still an array."
  - 'The last index is `values.length - 1`; do not use the item count as an index.'
  - 'Assign to `values[0]`, then return `values`, so the caller keeps the same array.'
summary: "Check for arrays, read items by index, and update an existing item without replacing the array."
seo_title: "JavaScript Array Indexing, Mutation and Array.isArray"
seo_description: "Learn zero-based indexing, array length, shared array references and const mutation before using array callbacks."
seo_keywords: javascript, arrays, Array.isArray, array type check
---

You read items by index in [Read array values by index and length](/learn/intro-to-javascript/control-flow/reading-list-values). Here you will reuse that idea, handle an empty list, and change an existing array item before working with callbacks.

An **array** keeps items in a particular order, written between square brackets: `["Harbor", "Museum", "Library"]`. An empty array is `[]`. An array is one value, even though it contains several items.

Before processing an unfamiliar value as a list, check that it really is an array.

`Array.isArray(value)` returns `true` for an array and `false` for anything else. The capital `A` matters. Call this function on `Array`, not on the value being checked.

```javascript run
console.log(Array.isArray(["Harbor", "Museum"]));
console.log(Array.isArray([]));
console.log(Array.isArray("Harbor"));
console.log(Array.isArray(null));
```

The first two results are `true`. An empty array contains no items, but it is still an array. A string may have a `length`, yet it is not an array. `Array.isArray` also safely accepts `null` and `undefined`; it returns `false` rather than trying to read a property from them.

`typeof` is not enough for this check: `typeof []` gives `"object"`. Use `Array.isArray` when your question is specifically whether a value is an array.

## Read and update a position

An **index** is an item's position, counted from zero. For a three-item array, the valid indices are `0`, `1`, and `2`. `stops[0]` reads its first item. The `length` property counts items, so `stops.length` is `3`, not the last index. Read the last item with `stops[stops.length - 1]`.

Writing `stops[1] = "Garden"` replaces the item at index 1. It changes the existing array rather than creating a new one. That change is **mutation**. `const` prevents assigning a different array to `stops`; it does not prevent changing an item in its array.

An assignment such as `const sameStops = stops` keeps a second name for the same array, not a copy. An update through either name is visible through both. Comparing these two names with `===` returns `true` because they refer to the same array.

A **method** is a function you call through a value. For display, `stops.join(",")` returns the items joined into one comma-separated string; it does not change the array. By contrast, `stops.length` reads a property and has no call parentheses.

```javascript run
const stops = ["Harbor", "Museum", "Library"];
console.log(stops[0], stops[stops.length - 1], stops.length);
const sameStops = stops;
stops[1] = "Garden";
console.log(sameStops.join(","));
console.log(stops[3]);
```

Run prints `Harbor Library 3`, then `Harbor,Garden,Library`, then `undefined`. Index 3 is outside this array. Reading a missing position returns `undefined`; it does not wrap around to the beginning. An empty array has no last item, so the last-item expression also gives `undefined` for it.

To try a different stop, use the example's Copy button, replace the exercise editor's contents, and Run there. Reset restores the starter and discards those experimental edits, so do that before starting the tasks. The inline Run button executes the displayed example as written.

## Your Tasks

1. In `script.js`, replace the temporary return in `isList(value)` so it returns whether `value` is an array. Use `Array.isArray` rather than checking whether the list is nonempty.
2. Complete `lastValue(values)` to return the item at `values.length - 1`. The inputs are arrays; an empty one should return `undefined`.
3. Complete `replaceFirst(values, replacement)` to replace index `0` in the supplied nonempty array, then return that same array. The replacement can be zero; do not skip it because it is falsy.

Keep the supplied calls. The first group checks populated and empty arrays against ordinary values. The later groups show the last item and an update visible through an alias. The three functions are independent, so Run and Submit after each change. The checks compare behavior; they cannot prove which expression produced it.

The last-item line should be `Last: 8,0,undefined`. After the first update, both names should show `blue,amber`, and the returned array should compare equal to the input. The second update should show `0,4`, also with `Same: true`. Replacing an item must not turn it into an extra item or a new array.
