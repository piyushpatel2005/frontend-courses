---
title: "Scan an object with Object.entries"
slug: object-entries
order: 19
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Convert own enumerable string-keyed properties into key-value pairs for array processing."
seo_title: "Scan an object with Object.entries | Introduction to JavaScript"
seo_description: "Convert own enumerable string-keyed properties into key-value pairs for array processing."
seo_keywords: "javascript, scan an object with object.entries, coding practice"
hints:
  - "Use `Object.entries(record).filter(...).map(...)`."
  - "The filter condition is `value < minimum`, not `<=`."
---

Bracket notation reads one requested property. `Object.entries(record)` makes an array of `[key, value]` pairs so you can inspect a record's properties with familiar array methods.

The example filters pairs by count, then maps the retained pairs to their keys. The parameter `[code, count]` is the array destructuring you already know. `Object.entries()` includes own enumerable string-keyed properties, not inherited properties. For ordinary non-integer keys, entries follow insertion order; integer-index keys are listed in ascending numeric order first. This exercise asks you to preserve the order returned by `Object.entries()`.

Creating the entry array does not modify the record. Object-valued entries still refer to the same nested objects; entries are not a deep copy. Here each value is a number.

An enumerable property is visible to this kind of property listing. The ordinary fields you wrote in these object literals have that setting already. No property configuration is part of the task.

```javascript run
const bins = { cable: 2, adapter: 7, clip: 1 };
const lowCodes = Object.entries(bins)
  .filter(([code, count]) => count < 3)
  .map(([code]) => code);
console.log(lowCodes.join(", "));
```

The selected names print as `cable, clip`; the adapter count is not below 3. Keep the supplied record snapshots and integer-key ordering case. Replace the helper's temporary return, Run, then Submit. Preserve entry order rather than introducing a separate alphabetical sort.

The expected fields are `morning,night|b|0|true|2,10,a`: selected keys for two records, an empty result length, an unchanged source, and numeric-key ordering. Keys written as `10` and `2` in an object literal still become property-name strings in its entry pairs.

## Your Tasks

1. Complete `belowMinimum(record, minimum)` to return the keys whose numeric values are strictly below the minimum, in entry order, without changing the record.
