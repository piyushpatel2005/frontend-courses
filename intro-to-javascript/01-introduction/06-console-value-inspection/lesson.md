---
title: "Print Labels beside Values"
slug: console-value-inspection
order: 6
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Print a label, a value, and its type with one console.log call."
seo_title: "Inspect JavaScript Values with Labeled Console Output"
seo_description: "Pass several arguments to console.log to label a value and inspect its type without changing it."
seo_keywords: javascript, console.log, arguments, debugging, typeof
hints:
  - 'Separate the label, value, and type expression with commas inside `console.log(...)`.'
  - 'Quote `"count:"`, but read `scannedCount` without quotes.'
---

A Console full of unlabeled values is difficult to read. You can put a short label beside each value instead of remembering which statement printed it.

```javascript run
const seats = 12;
console.log("seats:", seats, typeof seats);
```

Each value passed between the parentheses is an **argument**. Commas separate the three arguments here: the label, the value, and the type label. This course's Console puts a space between them and finishes the call with a new line.

The colon belongs inside the quoted label. It is ordinary text, not JavaScript punctuation in this position. The commas outside the quotes separate arguments; they do not appear in the output.

Change `seats` from `12` to `"12"` in the example and Run. The visible digits stay the same, but the type label changes. Printing a type helps you notice that difference before trying a calculation. The log does not change the original value.

## Your task

The supplied `scannedCount` contains text. Replace the empty log below it; do not change the supplied value.

1. Print `count: 7 string` on one line by passing `"count:"`, `scannedCount`, and `typeof scannedCount` as three arguments to `console.log`.
