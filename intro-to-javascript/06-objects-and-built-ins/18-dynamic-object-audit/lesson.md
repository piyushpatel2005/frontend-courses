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

Here, **own** means a field defined directly on the record, such as one you wrote in its object literal. An inherited name is supplied through shared object behavior rather than stored as that record's data. `hasOwn` keeps those two cases apart.

The helper should return `null` only for an absent own property. If a present own property contains `undefined`, return that actual value. The supplied tests check these cases independently of the later object-entry scan.

```javascript run
const bins = { cable: 0, adapter: 7 };
const requested = "cable";
console.log(Object.hasOwn(bins, requested), bins[requested]);
console.log(Object.hasOwn(bins, "toString"));
```

The output is `true 0`, then `false`. The zero belongs to `bins`; the inherited name does not. Keep the supplied own/missing/falsy cases. Edit only the temporary return in `readOwn`, then Run and Submit; matching output does not prove the particular source expression you used.

The expected fields are `0|false|empty:|null|null|undefined`. The last value belongs to a present own property containing `undefined`; that is different from a missing property, for which this helper returns `null`.

## Your Tasks

1. Complete `readOwn(record, key)` to return the own property value, or `null` when that own property is absent.
