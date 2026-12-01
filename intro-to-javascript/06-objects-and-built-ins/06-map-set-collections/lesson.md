---
title: "Look up values with Map"
slug: map-set-collections
order: 6
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Create and update a Map, then read values by key."
seo_title: "Look up values with Map | Introduction to JavaScript"
seo_description: "Create and update a Map, then read values by key."
seo_keywords: "javascript, look up values with map, coding practice"
hints:
  - "Use `new Map(pairs)` for the entry array."
  - "Call `lookup.set(key, value)` before `lookup.get(key)`."
---

An object names properties of a record. A `Map` stores key-value entries for a lookup table. Unlike ordinary object property names, Map keys can also be numbers or objects.

`new Map()` creates an empty Map. You can instead pass an array of `[key, value]` pairs. Each inner array is one entry. `set(key, value)` adds an entry or replaces the value for an existing key; it changes the Map itself. `get(key)` reads a value and returns `undefined` when the key is missing. `has(key)` tests whether a key exists, and the `size` property counts entries.

In this example, updating `"adapter"` keeps one entry for that key. The number `7` and the string `"7"` would be different keys. Maps retain insertion order. The next lesson introduces Set, which stores values without associated lookup values.

The `new` expression creates a collection instance. Capitalized `Map` is not the array method `map`: one constructs a key-value collection; the other transforms array items with a callback.

```javascript run
const stock = new Map([["adapter", 4]]);
stock.set("adapter", 6);
console.log(stock.get("adapter"), stock.size);
console.log(stock.has("cable"), stock.get("cable"));
```

![Updating a Map Entry](map-set-roles.svg)

Updating the existing `adapter` key replaces its value without adding an entry.

Run prints `6 1`, then `false undefined`. The count stays at one after an update. The second line shows both a missing-key test and a missing-key read.

The supplied probes use `value instanceof Map` to check that a helper really returned a Map. Their `try` block runs the checks; if unfinished code causes an error, `catch` prints `pending` followed by the actual error text so another task can still run. This is probe scaffolding, not your helper's required return. Leave these guards alone. You will write your own error handler in the parsing-error lesson.

`set` returns the Map, not the value you stored. For task 2, update first and then return `get(key)`. The completed `Lookup` fields should be `true|3|5|9|11|0`: correct collection type, three distinct keys, the replacement value for `a`, separate numeric/text-key values, and an empty Map size. `Updated lookup` should show `0|8|0|8|2`; storing zero is a real update.

Edit only the two helper bodies in `script.js`. They use separate Maps, so construction and updating can earn credit independently. Keep the supplied calls, Run after each change, then Submit. The output demonstrates results but cannot prove your internal implementation.

## Your Tasks

1. Complete `makeLookup(pairs)` to return a new Map from the supplied entry pairs.
2. Complete `updateLookup(lookup, key, value)` to store the value in the supplied Map and return that key's current value.
