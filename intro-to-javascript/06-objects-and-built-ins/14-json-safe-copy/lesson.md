---
title: "Copy JSON-safe nested data"
slug: json-safe-copy
order: 14
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use a JSON round trip to produce independent nested records within an explicit data contract."
seo_title: "Copy JSON-safe nested data | Introduction to JavaScript"
seo_description: "Use a JSON round trip to produce independent nested records within an explicit data contract."
seo_keywords: "javascript, copy json-safe nested data, coding practice"
hints:
  - "Use `JSON.parse(JSON.stringify(value))`."
  - "An object spread alone still shares the nested object and array."
---

Object spread creates a new outer object but shares nested objects. For data restricted to JSON-safe values, serializing and parsing creates separate nested objects and arrays too.

Read the nested calls from the inside out: `JSON.stringify(source)` produces text, then `JSON.parse(...)` reads a new value from that text. Changing the result does not change the original. The example changes only the copied settings.

This is a limited copying technique, not a universal clone. It loses unsupported properties, converts Date objects to strings, and fails on BigInts or circular references. Use it here only for the supplied JSON-safe records and arrays. Object identity also cannot survive a JSON round trip.

```javascript run
const source = { settings: { volume: 3 } };
const copy = JSON.parse(JSON.stringify(source));
copy.settings.volume = 8;
console.log(source.settings.volume, copy.settings.volume);
```

![Copy JSON-Safe Nested Data](json-copy-boundary.svg)

The final box includes the later assignment to 8. Parsing first creates a copy with volume 3; changing that copy leaves the original at 3.

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `copyData(value)` to return a separate nested copy of JSON-safe data using a JSON round trip.
