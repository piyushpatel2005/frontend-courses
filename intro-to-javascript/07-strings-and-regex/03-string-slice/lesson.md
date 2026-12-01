---
title: "Extract a string range with slice"
slug: string-slice
order: 3
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use zero-based string positions and an exclusive end index with slice."
seo_title: "Extract a string range with slice | Introduction to JavaScript"
seo_description: "Use zero-based string positions and an exclusive end index with slice."
seo_keywords: "javascript, extract part of a string, coding practice"
hints:
  - "Return `text.slice(start, end)`."
---

A string has positions starting at zero. `text[0]` reads its first position, and `text.length` counts positions. For a range, use `text.slice(start, end)`: it includes `start` and stops before `end`, like the array method you already know.

`"STARLINE".slice(1, 5)` selects positions 1 through 4. Omitting `end` continues to the end of the string. If the selected start is not before the end, the result is empty. Slicing does not change the original text.

![Select Positions 1 Through 4](string-slice-positions.svg)

The bracket selects the four positions returned by `slice(1, 5)`; position 5 is not selected.

JavaScript string positions count UTF-16 code units, not always visible characters. Some emoji occupy more than one position. The examples and exercise use ordinary Latin text and nonnegative integer positions, so each displayed character occupies one position.

```javascript run
const label = "STARLINE";
console.log(label.slice(1, 5));
console.log(label.slice(4));
console.log(label);
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

Count the selected positions before writing the call. Positions 1, 2, 3 and 4 make four characters, so the stopping index is 5, not 4.

The two slices and the unchanged original print:

```text
TARL
LINE
STARLINE
```

In the task probe, `textRange("abcdef", 1, 4)` should return `"bcd"`; equal start and end positions should return `""`. Return these strings rather than logging them inside the helper.

## Your Tasks

1. Complete `textRange(text, start, end)` to return the selected substring with an exclusive end position.
