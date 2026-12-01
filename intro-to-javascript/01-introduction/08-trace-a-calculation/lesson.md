---
title: "Arithmetic grouping and evaluation order"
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

The first line is `fee per session: 38`. Parentheses make JavaScript add the fee to the session cost first: `15 + 4` gives `19`. It then multiplies that combined value by `2`, so the fee is repeated too.

The second line is `fee once: 34`. Multiplication happens before addition: `15 * 2` gives `30`, then JavaScript adds one fee of `4`. Here parentheses around the multiplication would make the grouping explicit without changing the result: `(sessionCost * sessions) + setupFee`.

![Parentheses repeat the fee; multiplication first charges it once](calculation-order.svg)


These grouping parentheses are inside the expression. They have a different job from the outer parentheses in `console.log(...)`, which enclose the arguments to print.

Try changing `sessions` to `1`. Both lines then show `19`, even though the expressions still represent different rules. Testing only one session would hide the repeated-fee mistake. Restore `2` to see the difference again.

## Your task

`script.js` supplies a different price, session count, and fixed setup fee. Replace the placeholder `0` assigned to `total`. Keep the inputs and the supplied log unchanged.

1. Calculate `total` from `sessionCost`, `sessions`, and `setupFee`, charging the setup fee only once. The log should print `total: 41`.

Before Submit, Run and check the calculation in parts. You can temporarily log `sessionCost * sessions` on a separate line to inspect the repeated cost. Remove that extra log before Submit: this exercise expects only the final `total:` line.
