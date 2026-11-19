---
title: "Calculate Event Expenses"
slug: calculate-event-expenses
order: 6
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Calculate an event bill from converted per-guest costs and a service fee."
seo_title: Calculate the Event Expense Total | JavaScript Coding Exercise
seo_description: "Calculate an event bill from converted per-guest costs and a service fee."
seo_keywords: javascript expense exercise, Number strings, arithmetic precedence
hints:
  - Inspect the intermediate values in the Console before changing the final line.
---


The preceding expense demo converted text prices and separated per-night costs from a one-time fee. Now an event team must price three guests: admission is `"18"` per guest, refreshments are `"4"` per guest, and a one-time service fee is `"6"`. The total should be 72.

A different supply order follows the same shape:

```javascript run
const pens = Number("3");
const folders = Number("2");
const kits = 4;
const delivery = Number("5");
console.log((pens + folders) * kits + delivery);
```

All raw inputs and the guest count are supplied. Keep them unchanged and replace the numeric placeholders below them. Convert one field at a time; each probe reports both the value and `number`, so a quoted answer will not look like a completed conversion.

The per-guest line is a subtotal, not the full invoice. Check it before including the guest count and service fee. The fee belongs outside the multiplication.

Edit `script.js`, Run to inspect each checkpoint, then Submit to check the completed tasks. The supplied probes do not need rewriting.

## Your Tasks

1. Convert `admissionText` with `Number()` into `admission`; the provided probe will log `admission: 18 number`.
2. Convert `refreshmentText` with `Number()` into `refreshment`; the provided probe will log `refreshment: 4 number`.
3. Convert `feeText` with `Number()` into `fee`; the provided probe will log `fee: 6 number`.
4. Log the per-guest sum of `admission` and `refreshment` as `per guest: 22`, using a label and a second `console.log` argument.
5. Calculate numeric `totalExpense` by multiplying the grouped per-guest sum by `guests`, then adding `fee`; the provided probe will log `expense total: 72`.

The subtotal needs tasks 1 and 2; the total needs all three conversions. The conversions themselves can be checked separately. Submit checks Console output rather than enforcing a particular implementation.
