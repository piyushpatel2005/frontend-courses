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

```javascript run
const stock = new Map([["adapter", 4]]);
stock.set("adapter", 6);
console.log(stock.get("adapter"), stock.size);
console.log(stock.has("cable"), stock.get("cable"));
```

![Updating a Map Entry](map-set-roles.svg)

Updating the existing `adapter` key replaces its value without adding an entry.

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `makeLookup(pairs)` to return a new Map from the supplied entry pairs.
2. Complete `updateLookup(lookup, key, value)` to store the value in the supplied Map and return that key's current value.
