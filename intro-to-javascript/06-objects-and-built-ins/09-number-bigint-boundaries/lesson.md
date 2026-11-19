---
title: "Validate converted numbers"
slug: number-bigint-boundaries
order: 9
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Distinguish failed Number conversion from finite numeric results."
seo_title: "Validate converted numbers | Introduction to JavaScript"
seo_description: "Distinguish failed Number conversion from finite numeric results."
seo_keywords: "javascript, validate converted numbers, coding practice"
hints:
  - "Store `Number(text)` before checking it."
  - "`Number.isFinite(value)` returns a boolean; return the value itself on success."
---

You already use `Number(text)` for conversion. Some results cannot be used as ordinary finite quantities: `Number("north")` produces `NaN`, while `Number("Infinity")` produces positive infinity.

`Number.isNaN(value)` detects the special failed-number value without converting its argument. `NaN === NaN` is false, so equality is not the right test. `Number.isFinite(value)` accepts numbers that are neither infinity nor `NaN`; it also does not convert text for you.

Convert first, then inspect the result. Conversion is not complete input validation: `Number("")` and whitespace-only text become zero. The helper in this lesson deliberately accepts that conversion. A form that treats blank text as missing would need a separate rule. Large-integer precision is a different limit, covered next.

```javascript run
const invalid = Number("north");
console.log(Number.isNaN(invalid));
console.log(Number.isFinite(Number("12.5")));
console.log(Number.isFinite("12.5"));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `finiteOrNull(text)` to convert with `Number()` and return the converted number when finite, otherwise `null`.
