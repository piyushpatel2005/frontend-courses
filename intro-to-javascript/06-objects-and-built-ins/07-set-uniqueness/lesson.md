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

Run prints `3 true`: three distinct labels remain, including `urgent`. The supplied `instanceof Set` probe checks the collection type just as `instanceof Map` did in the last lesson. Construction and adding a label use separate Sets, so either task can pass first. Edit only the marked helper bodies, then Run and Submit; the checks observe the supplied output.

`add` returns the Set itself; read `size` after adding when you need a count. The `Distinct values` line should contain `true|4|true|true|true|true|0`: a Set with four distinct values, all four memberships, and zero entries for empty input. `Added label: 2|2|true` shows that adding the same label twice does not count it twice.

## Your Tasks

1. Complete `distinctValues(values)` to return a new Set containing the supplied values.
2. Complete `addLabel(labels, label)` to add the label to the supplied Set and return its size.
