---
title: "Debug calculations with intermediate values"
slug: repair-score-calculation
order: 9
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Trace and repair a subtotal, then use it in a final calculation."
seo_title: "Debug JavaScript Calculations with Intermediate Values"
seo_description: "Use labeled Console output to repair a point subtotal and apply a multiplier to the complete result."
seo_keywords: javascript, debugging, arithmetic, intermediate values
hints:
  - 'Use `+` to combine `basePoints` and `bonusPoints` in `subtotal`.'
  - 'Read the repaired `subtotal` when calculating `finalScore`.'
---

The last calculation charged a fee once, after multiplication. This score has a different rule: add the bonus to the base points first, then multiply the whole subtotal. The correct grouping depends on the rule you are implementing.

You can store an intermediate result under a name instead of writing one long expression:

```javascript run
const completedPoints = 4;
const finishBonus = 2;
const subtotal = completedPoints + finishBonus;
const doubled = subtotal * 2;
console.log("before doubling:", subtotal);
console.log("after doubling:", doubled);
```

Run prints `before doubling: 6`, then `after doubling: 12`. The statements run in order, so the last calculation reads the subtotal already computed above it. Printing both results lets you find the first point at which a calculation differs from the intended rule. This is **debugging**: locating and correcting a problem in a program.

If a final result is wrong, check the intermediate result first. A correct multiplication cannot repair a subtotal that was calculated incorrectly. In the example, change `finishBonus` to `0` and Run: both logs should change because `doubled` reads the subtotal, rather than repeating the original numbers.

## Your tasks

The supplied program runs without a JavaScript error, but both expressions use the wrong calculation. Valid syntax does not guarantee a correct result. Keep the inputs and logs. Replace the expression after `=` at each numbered edit site.

1. Repair `subtotal` by adding `basePoints` and `bonusPoints`; its line should print `subtotal: 15`.
2. Repair `finalScore` by multiplying the repaired `subtotal` by `multiplier`; its line should print `final: 30`.

Task 2 uses the result of task 1. Complete the subtotal first. After that change, Run should show a correct subtotal while the final score still needs repair. Submit reports the two results separately.

## Introduction complete

You can print and name values, inspect their types, and trace a calculation. The quiz checks those ideas. In the next module, you will learn how values can change while a program runs.
