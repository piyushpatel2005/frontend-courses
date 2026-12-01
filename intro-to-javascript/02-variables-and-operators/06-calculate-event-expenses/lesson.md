---
title: "Convert numeric text and calculate a total"
slug: calculate-event-expenses
order: 6
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Calculate an event bill from converted per-guest costs and a service fee."
seo_title: "Practice JavaScript Number Conversion and Grouped Totals"
seo_description: "Calculate an event bill from converted per-guest costs and a service fee."
seo_keywords: javascript expense exercise, Number strings, arithmetic precedence
hints:
  - 'Convert each supplied text field separately with `Number(...)`; keep the raw strings unchanged.'
  - 'Add admission and refreshment before multiplying by the guest count. Add the service fee only once.'
---


You have separated repeated charges from a one-time fee. Now use that cost model with raw text inputs. An event team must price three guests: admission is `"18"` per guest, refreshments are `"4"` per guest, and a one-time service fee is `"6"`. The total should be 72.

A different supply order follows the same shape:

```javascript run
const pens = Number("3");
const folders = Number("2");
const kits = 4;
const delivery = Number("5");
console.log((pens + folders) * kits + delivery);
```

Run prints `25`: each kit costs the sum of a pen and a folder, four kits repeat that cost, and delivery is charged once. The event uses different inputs, but the same grouping rule.

All raw inputs and the guest count are supplied. Keep them unchanged and replace the numeric placeholders below them. Convert one field at a time; each supplied log reports both the value and its type, so a quoted answer will not look like a completed conversion.

The per-guest line is a **subtotal**, the cost of one guest before the full invoice is calculated. Check it before including the guest count and service fee. The fee belongs outside the multiplication.

In the tasks below, a "probe" is just one of the supplied Console logs that lets you inspect a checkpoint.

In `script.js`, tasks 1–3 and 5 replace the `0` placeholders in declarations. Task 4 is different: add a new log at its TODO comment. The supplied logs stay unchanged, and the new subtotal line goes before the final calculation.

## Your Tasks

1. Convert `admissionText` with `Number()` into `admission`; the provided probe will log `admission: 18 number`.
2. Convert `refreshmentText` with `Number()` into `refreshment`; the provided probe will log `refreshment: 4 number`.
3. Convert `feeText` with `Number()` into `fee`; the provided probe will log `fee: 6 number`.
4. Log the per-guest sum of `admission` and `refreshment` as `per guest: 22`, using a label and a second `console.log` argument.
5. Calculate numeric `totalExpense` by multiplying the grouped per-guest sum by `guests`, then adding `fee`; the provided probe will log `expense total: 72`.

The subtotal needs tasks 1 and 2; the total needs all three conversions. The conversions themselves can be checked separately. Submit checks Console output rather than enforcing a particular implementation.
