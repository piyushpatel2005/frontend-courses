---
title: "Normalize text before range validation"
slug: check-shelf-labels
order: 14
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Normalize case and edge whitespace before checking row and bay ranges."
seo_title: "Normalize text before range validation | Introduction to JavaScript"
seo_description: "Normalize case and edge whitespace before checking row and bay ranges."
seo_keywords: "javascript, check shelf labels, coding practice"
hints:
  - "Normalize with `input.trim().toUpperCase()`."
  - "Test `/^[A-C]-(0[1-9]|1[0-2])$/` against the helper result."
---

A shelf label has row `A`, `B` or `C`, a hyphen, and bay `01` through `12`. Input may arrive in lowercase with spaces at its edges. Normalize first, then test the resulting string.

`input.trim().toUpperCase()` applies the second method to the first method's result. It does not remove internal spaces: `"B -07"` should still fail. Surrounding line breaks are whitespace too and are intentionally removed by normalization.

Use `[A-C]` for the row and `(0[1-9]|1[0-2])` for the two bay alternatives. Keep anchors to reject extra characters. Do not use `g` for repeated yes/no tests. This is format checking, not a lookup of which shelves exist.

The first task assesses normalization independently. The validation task depends on that helper and must test its returned value. After the quiz, the next module applies functions to data-processing pipelines.

```javascript run
const ticket = /^[A-Z]{2}-[0-9]{2}$/;
console.log(ticket.test("AB-07"));
console.log(ticket.test("xAB-07"));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

Normalization and validation answer different questions. First return the cleaned text; then decide whether that entire result belongs to the allowed row-and-bay range.

The separate ticket example prints:

```text
true
false
```

With only normalization complete, the first check can pass. For validation, `" b-07 "` should pass after cleanup, but `"B -07"` must still fail. Removing internal spaces would accidentally accept a malformed label.

## Your Tasks

1. Complete `normalizeShelfLabel(input)` to trim the edges and uppercase the input string.
2. Complete `isValidShelfLabel(input)` to test the normalized whole string for rows A–C and bays 01–12. This depends on task 1.
