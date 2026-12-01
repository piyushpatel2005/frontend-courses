---
title: Remove the last array item
slug: array-mutation-methods
order: 4
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "Call `values.pop()` without an argument."
  - "Return the removed value, not the array's new length."
summary: "Use pop to remove and return the last item from an array."
seo_title: "Remove array items with pop | Introduction to JavaScript"
seo_description: "Practice JavaScript Array.pop, including the changed array, its returned value, and empty-array behavior."
seo_keywords: javascript, array pop, array mutation, remove last item
---

You used `push` to add values at the end of an array. `pop()` works at the same end: it removes the last item and returns that item.

Unlike replacing an existing item by index, removing the last item also reduces the array's length by one. Keep the returned item and the changed array separate in your trace.

```javascript run
const plants = ["fern", "ivy"];
plants.push("orchid");
const removed = plants.pop();
console.log(removed);
console.log(plants.length);
console.log(plants[plants.length - 1]);
```

The removed value is `"orchid"`. The same array now contains two items and ends with `"ivy"`. This change to an existing value is called **mutation**. A `const` declaration prevents reassignment of the variable, not changes to its array.

`pop()` takes no item or index argument. On an empty array, it returns `undefined` and leaves the array empty. Unlike `pop`, `push` returns the new length rather than an item.

The three lines are `orchid`, `2`, and `ivy`. Removing again would return `ivy` and leave only `fern`; each call acts on the array's current state, not its original contents.

## Your Tasks

1. Complete `removeLast(values)` in `script.js`: remove the last item using `pop()` and return the removed item.

Keep the supplied arrays and calls. The probes show both the return value and the array after removal; returning the last item without removing it is not enough. In those probes, the supplied `join(",")` formatting converts array items to comma-separated text without changing them. You do not need to edit it.

Run to inspect ordinary, single-item, and empty arrays, then Submit.
