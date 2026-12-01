---
title: "Truthy and falsy values with Boolean"
slug: boolean-conversion
order: 11
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Distinguish falsy values from nonempty text with Boolean conversion."
seo_title: "JavaScript Boolean conversion | Introduction to JavaScript"
seo_description: "Use Boolean to inspect truthy and falsy values, including zero and nonempty text."
seo_keywords: javascript, Boolean, truthy, falsy
hints:
  - "`Boolean(value)` returns `true` or `false`; it does not read a word as an instruction."
---

A boolean is either `true` or `false`. `Boolean(value)` converts another value to one of those two results. A value that converts to `false` is called **falsy**; one that converts to `true` is called **truthy**.

Among the values you have used, `false`, `0`, `""`, `null`, `undefined`, and `NaN` are falsy. Other numbers and nonempty strings are truthy. A negative number is truthy too; this is not a test for being positive.

```javascript run
console.log(Boolean(0));
console.log(Boolean(-2));
console.log(Boolean(""));
console.log(Boolean("no"));
```

Run prints `false`, `true`, `false`, and `true` on four lines. Zero and empty text are falsy; the negative number and nonempty text are truthy.

Conversion checks the value, not what a word means. Even `"false"` is a nonempty string and converts to `true`. A string containing a space is nonempty as well. Boolean conversion also does not tell you whether data is missing: zero can be a valid count even though it is falsy.

Change the first call from `Boolean(0)` to `Boolean("0")`. The result becomes `true`, because a string containing a zero digit still contains a character. Restore the number before comparing the four original results again.

## Your Tasks

Replace the temporary `null` values in `script.js`; keep the supplied input values and logs.

1. Set `countFlag` to `Boolean(count)`. The first checkpoint should print `count flag: false boolean`.
2. Set `textFlag` to `Boolean(text)`. The second checkpoint should print `text flag: true boolean`.

These conversions are independent. Run to inspect them, then Submit. The output checks do not enforce the conversion syntax.
