---
title: "Guard closure state before updating it"
slug: seat-ledger-walkthrough
order: 9
language: javascript
runtime: pyodide
lesson_type: coding
hints:
  - "Place the `remaining === 0` guard before subtraction."
summary: "The concert desk must remember its remaining seats and refuse a reservation when none are left. A guard at the beginning of the returned function checks that limit before changing the count."
seo_title: "JavaScript Closure Guards: Refuse an Update Before Mutation"
seo_description: "The concert desk must remember its remaining seats and refuse a reservation when none are left. A guard at the beginning of the returned function checks that limit before changing the count."
seo_keywords: [javascript, closure, guard, remaining seats]
---


The concert desk must remember its remaining seats and refuse a reservation when none are left. A guard at the beginning of the returned function checks that limit before changing the count.

```javascript run
function makeSeatDesk(capacity) {
  let remaining = capacity;
  return function reserve() {
    if (remaining === 0) return "Sold out";
    remaining -= 1;
    return `Seats left: ${remaining}`;
  };
}
const eastDesk = makeSeatDesk(2);
const westDesk = makeSeatDesk(1);
console.log(eastDesk());
console.log(westDesk());
console.log(eastDesk());
console.log(eastDesk());
```

Run prints `Seats left: 1`, `Seats left: 0`, `Seats left: 0`, then `Sold out`. Trace only `eastDesk`: its remaining count goes from 2 to 1 to 0, then stays at 0. The intervening west-desk call changes a different variable created by a different call to `makeSeatDesk`.

The `return "Sold out"` exits before subtraction. That early check is a **guard**: it prevents an update when the requested action is not allowed. If you subtracted first and only then checked the count, the attempted reservation would already have changed the state.

## Your Task

The editor supplies a seat desk with a nonnegative whole-number capacity. Its returned function currently subtracts even after the last seat is taken.

1. Replace TODO 1 in `script.js` with an early return of `"Sold out"` when `remaining === 0`, before subtraction. Keep the rest unchanged. A one-seat desk should produce `Seats left: 0 | Sold out | Sold out`; a zero-seat desk should immediately produce `Sold out`.

Run to inspect repeated refusal, then Submit. Output checks cannot prove the internal state or guard syntax. The next lesson uses this pattern to reject an expense without reducing a budget.
