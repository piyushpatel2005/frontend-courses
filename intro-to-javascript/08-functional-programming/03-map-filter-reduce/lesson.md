---
title: "Compose a filtered average pipeline"
slug: "map-filter-reduce"
order: 3
language: "javascript"
runtime: "pyodide"
lesson_type: "coding"
summary: "Chain familiar array methods while tracking the value passed between stages and handling an empty selection."
seo_title: "Compose a filtered average pipeline | Introduction to JavaScript"
seo_description: "Chain familiar array methods while tracking the value passed between stages and handling an empty selection."
seo_keywords: "javascript, compose an array pipeline, coding practice"
hints: ["Save the filtered salaries before reducing so you still have their `length`.", "Check `salaries.length === 0` before dividing."]
---

Callbacks also connect the stages of an array pipeline. You already know `filter`, `map`, and `reduce`; the new concern is what each stage passes to the next.

Read the example from top to bottom. `filter` keeps order objects with more than one unit. `map` turns those objects into line totals, `[24, 10]`. `reduce` adds numbers, not order objects. Its initial `0` also makes an empty selection total zero. Once the result is a number, you cannot continue calling array methods on it.

![Values Through a Pipeline](order-transformation-pipeline.svg)


An average needs both a total and a count. Save the selected records or salaries before reducing them. An empty group has no average: return `null` before dividing, rather than dividing zero by zero. In this exercise, each employee has a `dept` string and a numeric `salary`. Match the department exactly, round the average with `Math.round`, and leave the records unchanged. Callbacks that assign to record properties would still mutate those objects even inside a new array.

```javascript run
const orders = [
  { product: "Book", price: 12, qty: 2 },
  { product: "Pen", price: 1, qty: 10 },
  { product: "Bag", price: 35, qty: 1 },
];
const total = orders
  .filter((order) => order.qty > 1)
  .map((order) => order.price * order.qty)
  .reduce((sum, lineTotal) => sum + lineTotal, 0);
console.log(total);
```

Edit the numbered TODOs in `script.js`. Keep the supplied probes in place. Run to inspect their results, then Submit. These output checks provide behavioral feedback; they cannot prove which technique you used.

The divisor belongs to the selected group. Dividing its total by the length of the original employee list would include people whose salaries you deliberately left out.

The example adds the selected line totals, 24 and 10:

```text
34
```

The supplied Engineering group should average to `107667` after rounding. A missing department returns `null`, while a real matching salary of zero returns `0`; those results must remain distinct.

## Your Tasks

1. Complete `averageSalary(employees, department)` using a selection-and-reduction pipeline. Return the rounded matching salary average, or `null` when none match. Do not modify the input records.
