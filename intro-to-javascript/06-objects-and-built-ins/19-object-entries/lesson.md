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

```javascript run
const bins = { cable: 2, adapter: 7, clip: 1 };
const lowCodes = Object.entries(bins)
  .filter(([code, count]) => count < 3)
  .map(([code]) => code);
console.log(lowCodes.join(", "));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `belowMinimum(record, minimum)` to return the keys whose numeric values are strictly below the minimum, in entry order, without changing the record.
