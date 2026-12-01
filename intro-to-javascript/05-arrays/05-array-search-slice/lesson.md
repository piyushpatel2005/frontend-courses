---
title: Copy an array range with slice
slug: array-search-slice
order: 5
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "`slice(1, 4)` includes indices `1`, `2`, and `3`."
  - "Call `slice()` with no arguments to copy the whole array."
summary: "Use slice to copy part or all of an array without changing its source."
seo_title: "Copy array ranges with slice | Introduction to JavaScript"
seo_description: "Practice JavaScript Array.slice with an exclusive end index and a whole-array copy that can be changed independently."
seo_keywords: javascript, slice, array copy, exclusive end index
---

`pop` changes the original array. When you want a selection without removing anything, use `slice(start, end)`. It returns a new array, including the start index but stopping before the end index.

The arguments are positions, not the first value and number of items to copy. For `slice(2, 5)`, walk through indices 2, 3 and 4, then stop before 5.

```javascript run
const temperatures = [12, 14, 15, 17, 16, 13];
const warmStretch = temperatures.slice(2, 5);
console.log(warmStretch.join(","));
console.log(temperatures.join(","));
```

Indices `2`, `3`, and `4` give `15,17,16`. Index `5` is excluded. The source still has every original item. The supplied `join(",")` calls format each array as comma-separated text.

Calling `slice()` without arguments copies the whole array. This differs from `const copy = original`, which makes a second name for the same array. With `slice()`, popping an item from the copy does not remove it from the source.

![Shared Array or New Array?](shared-array-copy.svg)

This separate three-number example compares `alias = original` with `copy = original.slice()`. Both names at the top refer to one array; the lower array is a new allocation.

This is a **shallow copy**: the outer array is new, but `slice` does not make independent copies of arrays stored inside it. You will inspect nested arrays later. Here every item is a number.

Copying before a change protects only the copied container. Calling `pop` on an alias would still remove from the original, because an alias did not create a container of its own.

## Your Tasks

1. Replace `middleNumbers`' empty array with a slice of `baseNumbers` containing indices `1` through `3` (`2,3,4`). Leave the source unchanged.
2. Replace `copiedNumbers`' empty array with a full slice of `baseNumbers`. The supplied probe removes its last item and checks that `baseNumbers` still has all five values.

Edit only the marked declarations in `script.js`. These tasks both use the supplied source and do not depend on each other's result. Run after each change, then Submit.
