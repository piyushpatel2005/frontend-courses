---
title: "Trace a Calculation"
slug: trace-a-calculation
order: 8
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Use evaluation order to charge a fixed fee once rather than once per item."
seo_title: "Trace JavaScript Arithmetic and Parentheses"
seo_description: "Read addition and multiplication expressions, compare their grouping, and calculate an item total with one fixed fee."
seo_keywords: javascript, arithmetic, evaluation order, parentheses
hints:
  - 'Multiply `sessionCost` by `sessions` before adding `setupFee`.'
  - 'Use `*` for multiplication and `+` for addition.'
---

A declaration can store the result of a calculation, not just a fixed value. JavaScript uses `+` for addition and `*` for multiplication. For example, `3 * 4` is an expression whose value is a number.

A total sometimes combines a repeated cost with a one-time fee. The grouping matters: charging a fee once differs from adding it to every item.

```javascript run
const sessionCost = 15;
const setupFee = 4;
const sessions = 2;
console.log("fee per session:", (sessionCost + setupFee) * sessions);
console.log("fee once:", sessionCost * sessions + setupFee);
```

In the first expression, parentheses make JavaScript add the fee to the session cost first. It then multiplies that combined value by the session count, so the fee is repeated too.

In the second expression, multiplication happens before addition. JavaScript calculates the session cost for all sessions, then adds one fee. Here parentheses around the multiplication would make the grouping explicit without changing the result: `(sessionCost * sessions) + setupFee`.

![Compare the Grouping](calculation-order.svg)


These grouping parentheses are inside the expression. They have a different job from the outer parentheses in `console.log(...)`, which enclose the arguments to print.

## Your task

`script.js` supplies a different price, session count, and fixed setup fee. Replace the placeholder `0` assigned to `total`. Keep the inputs and the supplied log unchanged.

1. Calculate `total` from `sessionCost`, `sessions`, and `setupFee`, charging the setup fee only once. The log should print `total: 41`.

Before Submit, Run and check the calculation in parts. You can temporarily log the multiplied session cost on a separate line, then remove that extra log before submitting the requested final output.
