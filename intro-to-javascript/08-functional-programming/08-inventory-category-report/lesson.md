---
title: "Group records with a Map accumulator"
slug: "inventory-category-report"
order: 8
language: "javascript"
runtime: "pyodide"
lesson_type: "coding"
summary: "Use reduce with a Map accumulator to group inventory records without changing the input."
seo_title: "Group records with a Map accumulator | Introduction to JavaScript"
seo_description: "Use reduce with a Map accumulator to group inventory records without changing the input."
seo_keywords: "javascript, group records with an accumulator, coding practice"
hints: ["Create a group only when `groups.has(item.category)` is false.", "Return `groups` after adding the record to its array."]
---

The nested-array exercise needed recursion because its input had branches. A flat inventory needs only one pass. This time, let `reduce` accumulate a collection rather than a number.

The example builds a `Map` of category counts. The callback receives the same map on every step and must return it for the next step. The initial `new Map()` belongs to this call, so updating it does not change the input records. An empty input returns that empty map.

For your exercise, store an array of records at each key instead of a count. If a category has no group yet, add an empty array with `set`. Then push the current record into the array returned by `get`. Return the map from the callback.

Use the record's `category` string as the exact key. A `Map` keeps first-seen category order and supports keys such as `"constructor"` without colliding with inherited object properties. Every record belongs in a group, including out-of-stock items. Preserve order within each group.

The map and group arrays should be new, but the records inside them are the original objects. This is grouping, not deep copying. You must not alter those records. The supplied `categoryLabels` helper turns groups into a report; your task is only to create the groups.

```javascript run
const items = [{ category: "Art" }, { category: "Music" }, { category: "Art" }];
const counts = items.reduce((result, item) => {
  result.set(item.category, (result.get(item.category) ?? 0) + 1);
  return result;
}, new Map());
console.log(counts.get("Art"));
console.log(counts.get("Music"));
```

Edit the numbered TODOs in `script.js`. Keep the supplied probes in place. Run to inspect their results, then Submit. These output checks provide behavioral feedback; they cannot prove which technique you used.

A group's length counts records, not stock units. Keep a zero-stock record in its category so an inventory report does not quietly become an availability filter.

The example's category counts print:

```text
2
1
```

The report helper should display `Garden: 2 | Tools: 1`. Each group contains the original records in order; making copies of those records is unnecessary and violates this grouping contract.

## Your Tasks

1. Complete `byCategory(items)` using `reduce` with a `Map` accumulator. Map each category to a new array of its original records, preserving first-seen categories and record order without modifying the input.
