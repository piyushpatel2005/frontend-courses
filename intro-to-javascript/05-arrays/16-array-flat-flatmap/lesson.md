---
title: Flatten one array level
slug: array-flat-flatmap
order: 16
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Combine nested groups with Array.flat while preserving order and the original arrays."
seo_title: Flatten one array level | Introduction to JavaScript
seo_description: "Combine nested groups with Array.flat while preserving order and the original arrays."
seo_keywords: javascript, array flat, nested arrays, shallow copy
hints:
  - "Call `flat()` with no argument to remove one nesting level."
  - "Return the result; do not change the input groups."
---

You can search a single list, but data sometimes comes as several lists inside an outer array. `flat()` collects their items into a new outer array, in order. By default, it removes one level of nesting.

```javascript run
const bins = [["paper", "pens"], [], ["tape"]];
const supplies = bins.flat();
console.log(supplies.join(", "));
console.log(bins.length, bins[0].length);
```

The first line is `paper, pens, tape`; the second is `3 2`. The empty bin contributes no items. The other bins contribute paper and pens, then tape. The source still has three bins, with two items in its first bin. Neither the original outer array nor the bin arrays are changed.

One level matters: `[[1, [2, 3]]].flat()` produces `[1, [2, 3]]`, not `[1, 2, 3]`. A remaining nested array is still shared with the input. `flat(2)` requests two levels, but this lesson's task uses the default depth. It does not make a deep copy.

## Your task

1. Complete `flattenGroups(groups)` in `script.js` using `flat()` to remove exactly one nesting level. Return a new outer array, preserve item order, and leave the source unchanged. Handle empty groups and an empty outer array.

Replace the temporary return. Supplied `JSON.stringify` calls display brackets so you can see nesting; you do not need to implement serialization. Run the probes, then Submit. Output checks give behavioral feedback rather than proof of method choice.
