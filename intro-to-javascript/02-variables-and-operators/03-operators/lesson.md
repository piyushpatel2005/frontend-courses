---
title: "Subtracting and dividing numbers"
slug: operators
order: 3
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "Use `total - used` for a remaining amount."
  - "Use `remaining / groups` to divide the remaining amount equally."
summary: "Calculate a remaining amount and divide it into equal shares."
seo_title: "JavaScript subtraction and division | Introduction to JavaScript"
seo_description: "Use subtraction and division to calculate a remaining amount and equal shares with named intermediate values."
seo_keywords: javascript, subtraction, division, arithmetic operators
---

You have added and multiplied numbers. Subtraction (`-`) finds the difference between two numbers; division (`/`) splits one amount into equal shares.

```javascript run
const total = 30;
const used = 6;
const remaining = total - used;
const perBox = remaining / 4;
console.log("Remaining:", remaining);
console.log("Per box:", perBox);
```

Run prints `Remaining: 24`, then `Per box: 6`. The first calculation subtracts the used amount from the total. The second reads that result and divides it among four boxes. The order matters because `remaining` must exist before the next statement reads it.

Division can produce a fraction: `5 / 2` is `2.5`, not `2`. Do not use a zero divisor for equal shares. These calculations create new values; they do not change `total` or `used`.

Try changing the example to divide `remaining` by `5` instead of `4`. The share becomes `4.8`. JavaScript does not round it down to a whole item; deciding how to handle indivisible items is a separate rule your program would need.

## Your Task

Edit the two temporary values in `script.js`. The supplied numbers describe 45 items, 9 already used, and 6 equal groups. Keep the Console checkpoints.

1. Replace the `0` assigned to `remaining` with a subtraction using `total` and `used`. Its checkpoint should print `remaining: 36`.
2. Replace the `0` assigned to `perGroup` with a division using `remaining` and `groups`. Its checkpoint should print `per group: 6`.

Task 2 uses task 1's result. Run to trace the intermediate value before checking the share. Submit checks the output, not the operators you typed.
