---
title: "Inspect a value with typeof"
slug: type-checking
order: 4
language: javascript
lesson_type: coding
runtime: pyodide
validationRules: []
hints:
  - 'Put `typeof` before the supplied variable name: `typeof message`.'
  - 'Do not quote the whole expression: `"typeof message"` is just text.'
summary: "Use typeof to read a value's type as a string."
seo_title: "Check JavaScript Value Types with typeof"
seo_description: "Use the typeof operator to distinguish strings, numbers, and booleans and store a type label."
seo_keywords: javascript, typeof, type checking, strings, numbers
---

The previous starter printed type labels for you. Now you will produce a label yourself with `typeof`.

An **operator** performs an operation on a value. Write `typeof` before the value or variable you want to inspect. The result is a string naming its type.

An **expression** is code that produces a value. `typeof quantity` is an expression: it reads `quantity` without changing it and produces a type label. You can store that label after `=` just like a literal string.

```javascript run
const quantity = 6;
const quantityType = typeof quantity;
console.log(quantityType);
console.log(typeof "6");
```

The first log prints `number`: it reads the type of the number stored in `quantity`. The second prints `string` because quoted digits are text. Change `quantity` to `false`, predict its type label, and Run again.

Do not quote the expression itself: `"typeof quantity"` would store those words without inspecting anything.

For the types you have used so far, `typeof` produces `"string"`, `"number"`, or `"boolean"`. Later you will meet values for which it gives a less specific answer; it is not a complete description of every kind of data.

The Console prints these string results without their surrounding source-code quotes. Seeing `number` in the output does not mean the type label is itself a number.

## Your task

`message` is supplied in `script.js`. Replace the empty placeholder assigned to `messageType`, and keep the log unchanged.

1. Set `messageType` to `typeof message` so the Console prints `string`.

After passing, try changing the supplied message to a number and Run. The type label should change without editing your expression. Restore the original message before Submit.
