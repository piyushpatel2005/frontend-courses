---
title: "Reject changes without losing closure state"
slug: build-budget-ledger
order: 10
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Make a spending desk that remembers its remaining budget. `makeBudget(startingBalance)` returns a function you can call with an expense. Affordable spending returns the new balance. An expense larger than that balance returns `null` and leaves the money untouched."
seo_title: "JavaScript Closures: Preserve State When Rejecting a Change"
seo_description: "Make a spending desk that remembers its remaining budget. `makeBudget(startingBalance)` returns a function you can call with an expense. Affordable spending returns the new balance. An expense larger than that balance returns `null` and leaves the money untouched."
seo_keywords: [javascript, "exercise budget ledger", programming exercise]
hints:
  - 'Keep `balance` in the outer function, so repeated calls to one returned function share it.'
  - 'Return `null` for an amount greater than the current balance before subtracting anything.'
---


Make a spending desk that remembers its remaining budget. `makeBudget(startingBalance)` returns a function you can call with an expense. Affordable spending returns the new balance. An expense larger than that balance returns `null` and leaves the money untouched.

Use positive expenses and nonnegative starting balances here. Spending exactly the remaining balance is allowed and returns zero. You are not building a currency or account system; this exercise uses whole-number amounts to practice remembered state.

This smaller closure remembers text rather than a changing balance:

```javascript run
function makeTag(prefix) {
  return function (word) {
    return `${prefix}: ${word}`;
  };
}
const label = makeTag("Review");
console.log(label("ready"));
console.log(label("revised"));
```

Run prints `Review: ready`, then `Review: revised`. Both calls use the prefix remembered from the outer call, but each supplies a new word. A closure can remember an unchanged value as well as one that is updated.

The starter supplies `let balance` in the outer function and the returned `spend` function. The inner function changes that same variable on repeated calls. First make affordable spending work; then insert the rejection guard before subtraction. The supplied probes use separate budgets so one checkpoint cannot spend another checkpoint's money.

TODO 2 appears above TODO 1 because the rejection check must run before the update. Complete the affordable-spending code at TODO 1 first. When you add the guard, an attempt to spend 11 from a balance of 10 should return `null`; the next affordable expense must still start from 10, not from a reduced or negative balance.

## Your Tasks

1. At TODO 1 inside the supplied `spend(amount)` function, replace the temporary return with subtraction of `amount` from `balance`, followed by returning `balance`. Handle affordable expenses first.
2. Add a guard before subtraction: if `amount > balance`, return `null` without changing `balance`.
3. Create budgets starting at 10 and 20; log `Independent: 8,19` after spending 2 from the first and 1 from the second.

Edit `script.js`, then Run after each step. Keep the supplied probes. Tasks 2 and 3 need the spending update from task 1; the independent-budget message does not need the rejection guard. Submit checks output, not how the closure is implemented.


## Functions complete

Your helpers can now combine results, supply defaults, and keep private state. Take the section quiz before moving to arrays.
