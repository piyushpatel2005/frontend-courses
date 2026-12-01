---
title: Reverse an array's current order
slug: array-reverse
order: 12
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Reverse a copied array without sorting its values or changing its source."
seo_title: "Reverse an array without mutation | Introduction to JavaScript"
seo_description: "Practice JavaScript Array.reverse on a copy, and distinguish reversing existing order from sorting values."
seo_keywords: javascript, reverse, array order, copy arrays
hints:
  - "Copy with `slice()` before calling `reverse()`."
  - "Reverse the existing order; do not sort first."
---

Sorting decides an order by comparing values. `reverse()` simply flips the current order: the last item becomes the first, and the first becomes the last.

```javascript run
const stops = ["Harbor", "Museum", "Library"];
const returnRoute = stops.slice().reverse();
console.log(returnRoute.join(","));
console.log(stops.join(","));
```

Like `sort`, `reverse` mutates its array and returns that same array. Calling it on a `slice()` copy protects the source. If the original list happens to be sorted ascending, reversing it gives descending order. For an unsorted list, reversing does not sort anything.

The two lines are `Library,Museum,Harbor` and `Harbor,Museum,Library`. The second line matters: it shows that only the copy changed order.

An empty list remains empty, and a one-item list keeps its only item.

## Your Tasks

1. Complete `reverseCopy(values)` in `script.js`: use `slice()` and `reverse()` to return a reversed copy while preserving the source.

Keep the supplied probes. The numeric list is deliberately unsorted, so sorting descending would produce the wrong result. Run to inspect both outputs, then Submit.
