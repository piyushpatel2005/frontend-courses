---
title: "Keep distinct values with Set"
slug: set-uniqueness
order: 7
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Build a Set and add values without counting duplicates twice."
seo_title: "Keep distinct values with Set | Introduction to JavaScript"
seo_description: "Build a Set and add values without counting duplicates twice."
seo_keywords: "javascript, keep distinct values with set, coding practice"
hints:
  - "Construct the collection with `new Set(values)`."
  - "Use `labels.add(label)` and return the `labels.size` property."
---

A Map associates each key with a value. A `Set` only records which values are present. This fits a roster of distinct labels when there is no separate value to look up.

`new Set(values)` accepts an array and keeps each distinct value once. `new Set()` starts empty. `add(value)` changes the Set, `has(value)` checks membership, and `size` counts distinct values. Repeating `add()` for an existing value does not increase its size. Strings are case-sensitive, and `2` differs from `"2"`.

The example adds a new label and then repeats it. Set iteration follows first-insertion order; you can use the familiar `for...of` loop to visit its values. Objects are compared by identity, not by matching their fields. This exercise uses primitive values.

```javascript run
const labels = new Set(["urgent", "normal", "urgent"]);
labels.add("later");
labels.add("later");
console.log(labels.size, labels.has("urgent"));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `distinctValues(values)` to return a new Set containing the supplied values.
2. Complete `addLabel(labels, label)` to add the label to the supplied Set and return its size.
