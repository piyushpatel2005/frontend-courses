---
title: "Copy a number and update it independently"
slug: adjust-ticket-price
order: 8
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Adjust a ticket price while keeping its original base unchanged."
seo_title: "JavaScript Number Copies: Update One Value, Keep the Original"
seo_description: "Adjust a ticket price while keeping its original base unchanged."
seo_keywords: javascript ticket price, const let exercise, compound assignment
hints:
  - 'Place each update before its matching supplied log: charge first, then credit.'
  - 'The last two tasks need new `console.log` calls; read `basePrice` for the base and `ticketPrice` for the adjusted amount.'
---


The tally exercise kept a fixed award separate from a changing balance. Here the changing value starts as a copy of another number. Keep `basePrice` fixed at 24, then update `ticketPrice` with a 5-unit facility charge and a 3-unit credit. The final ticket price should be 26.

For a different budget, the update pattern looks like this:

```javascript run
const grant = 50;
let balance = grant;
balance += 8;
balance -= 6;
console.log(balance);
```

Run prints `52`. `balance` starts with the number `50`, increases by `8`, then decreases by `6`. The original `grant` is still `50`; the updates change only the value associated with `balance`.

To inspect both names, temporarily add `console.log("grant:", grant)` after the updates. It prints `grant: 50`. This example is about copying a number; later, objects will need a different explanation of what two names can share.

The starter copies the number in `basePrice` into `ticketPrice`. It does not create a permanent link between them: updating `ticketPrice` leaves `basePrice` at 24. Keep the charge and credit values supplied above the update comments.

Run after the charge to see `charged: 29`. Then add the credit update below that probe, so the first line still records the price before the credit. Your final two logs compare the unchanged base with the adjusted price.

In `script.js`, add each statement at its numbered TODO comment. The first two tasks supply updates; the last two supply new logs. Keep the existing charge and credit logs in place.

![The Base Stays Unchanged](independent-number-bindings.svg)

This snapshot stops after the charge, before the later credit.


## Your Tasks

1. Increase `ticketPrice` by `facilityCharge` with `+=`; the provided probe will log `charged: 29`.
2. Decrease `ticketPrice` by `credit` with `-=`; the provided probe will log `credited: 26`.
3. Log the unchanged `basePrice` as `base: 24`.
4. Log the adjusted `ticketPrice` as `ticket: 26`.

Replace the numbered TODO comments in `script.js`. Use a label and a second `console.log` argument for the last two tasks. The credit and final-price checkpoints depend on the earlier updates; the base-price log does not. Submit checks the output, not the assignment syntax.

You can now calculate and update numeric values. Next, prepare values for display and handle missing data before moving on to decisions.
