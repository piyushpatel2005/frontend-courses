---
title: "Read a computed object key"
slug: dynamic-object-audit
order: 18
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use bracket notation and Object.hasOwn to distinguish a missing property from zero."
seo_title: "Read a computed object key | Introduction to JavaScript"
seo_description: "Use bracket notation and Object.hasOwn to distinguish a missing property from zero."
seo_keywords: "javascript, read a computed object key, coding practice"
hints:
  - "Use `Object.hasOwn(record, key)` as the condition."
  - "Read the value with `record[key]`."
---

Dot notation reads a fixed property name: `bins.adapter` always asks for `adapter`. When a variable holds the requested name, use brackets: `bins[requested]` evaluates `requested` and uses its value as the property key. `bins.requested` would instead ask for a property literally named `requested`.

`Object.hasOwn(object, key)` checks whether a property belongs to that object itself. Do not test the value's truthiness: zero, false and an empty string can all be present values. A plain object also inherits some properties, such as `toString`; those are not its own data fields.

The helper should return `null` only for an absent own property. If a present own property contains `undefined`, return that actual value. The supplied tests check these cases independently of the later object-entry scan.

```javascript run
const bins = { cable: 0, adapter: 7 };
const requested = "cable";
console.log(Object.hasOwn(bins, requested), bins[requested]);
console.log(Object.hasOwn(bins, "toString"));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `readOwn(record, key)` to return the own property value, or `null` when that own property is absent.
