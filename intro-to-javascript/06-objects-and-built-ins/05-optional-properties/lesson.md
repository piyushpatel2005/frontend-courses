---
title: Read optional nested properties
slug: optional-properties
order: 5
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Use optional chaining to read missing nested data and nullish coalescing to supply a default."
seo_title: Read optional nested properties | Introduction to JavaScript
seo_description: "Use optional chaining to read missing nested data and nullish coalescing to supply a default."
seo_keywords: javascript, optional chaining, nullish coalescing, nested properties
hints:
  - "Use `record.contact?.city` to stop when `contact` is null or missing."
  - "Follow the optional read with `?? \"Unknown\"`; do not use `||`, which would replace an empty string."
---

A shallow copy can retain a nested object, but not every record has that nested data. Reading `record.contact.city` fails if `contact` is `null` or `undefined`. Optional chaining, written `?.`, lets that missing part end the read safely.

```javascript run
const book = { title: "Atlas" };
console.log(book.publisher?.city);
console.log(book.publisher?.city ?? "City unknown");
const local = { publisher: { city: "Oslo" } };
console.log(local.publisher?.city ?? "City unknown");
```

`book.publisher?.city` first reads `publisher`. If it is `null` or `undefined`, the expression produces `undefined` without trying to read `city`. If a publisher object exists, it reads that object's `city` normally. It does not create any missing properties.

The earlier `??` operator supplies a fallback only for `null` or `undefined`. An empty string, zero, or `false` is not missing. Keep that distinction when reading optional values.

The example prints `undefined`, `City unknown`, then `Oslo`. Optional chaining produces the first missing result; the separate `??` operation turns that result into the fallback text in the second call.

Place the optional operator at the part that may be missing. In this lesson, `record` itself always exists; only its `contact` or the contact's `city` may be missing. Optional chaining is not a general error handler or a check that the whole record has the right shape.

## Your task

1. Complete `contactCity(record)` using optional chaining and `??`. Return `record.contact.city` when it is present, or `"Unknown"` when the contact or city is null or missing. Preserve a present empty string and do not modify the record.

Replace the temporary return in `script.js`. Keep the probes, Run, then Submit. The bracketed empty-string output distinguishes a present empty value from the fallback. Checks compare outputs rather than enforcing syntax.
