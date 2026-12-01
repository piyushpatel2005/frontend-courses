---
title: "Print labels and values with console.log"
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

Each value passed between the parentheses is an **argument**. Commas separate the three arguments in the example below: the label, the value, and the type label. This course's Console puts a space between them and finishes the call with a new line.

```javascript run
const seats = 12;
console.log("seats:", seats, typeof seats);
```

Run prints `seats: 12 number` on one line. These are three arguments in one call, not three separate log statements.

The colon belongs inside the quoted label. It is ordinary text, not JavaScript punctuation in this position. The commas outside the quotes separate arguments; they do not appear in the output.

Change `seats` from `12` to `"12"` in the example and Run. The line becomes `seats: 12 string`: the visible digits stay the same, but the type label changes. Printing a type helps you notice that difference before trying a calculation. The log does not change the original value.

## Your task

The supplied `scannedCount` contains text. Replace the `""` inside the supplied `console.log("")` with the three arguments below; do not change the declaration above it.

1. Print `count: 7 string` on one line by passing `"count:"`, `scannedCount`, and `typeof scannedCount` as three arguments to `console.log`.
