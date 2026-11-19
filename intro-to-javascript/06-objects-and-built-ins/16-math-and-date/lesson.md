---
title: "Round numbers with Math"
slug: math-and-date
order: 16
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Choose nearest, upward and downward integer rounding with Math methods."
seo_title: "Round numbers with Math | Introduction to JavaScript"
seo_description: "Choose nearest, upward and downward integer rounding with Math methods."
seo_keywords: "javascript, round numbers with math, coding practice"
hints:
  - "Return `[Math.ceil(value), Math.floor(value), Math.round(value)]`."
---

A calculation can produce a fractional quantity when the result must be a whole number. The built-in `Math` object provides rounding methods; you do not construct it with `new`.

`Math.ceil(value)` moves toward positive infinity. `Math.floor(value)` moves toward negative infinity. `Math.round(value)` chooses the nearest integer, with exact halfway values going toward positive infinity. Thus `Math.round(2.5)` is `3` and `Math.round(-2.5)` is `-2`.

For negative values, upward does not mean farther from zero: `Math.ceil(-4.2)` is `-4`, while `Math.floor(-4.2)` is `-5`. An integer is already rounded. This exercise returns all three choices for finite inputs, without changing the input.

```javascript run
console.log(Math.ceil(6.3), Math.floor(6.3), Math.round(6.3));
console.log(Math.ceil(-6.3), Math.floor(-6.3), Math.round(-6.3));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `roundingChoices(value)` to return an array containing its ceiling, floor and nearest integer, in that order.
