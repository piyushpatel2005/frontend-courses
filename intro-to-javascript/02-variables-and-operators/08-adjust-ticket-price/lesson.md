---
title: "Adjust a Ticket Price"
slug: adjust-ticket-price
order: 8
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Adjust a ticket price while keeping its original base unchanged."
seo_title: Adjust a Ticket Price | JavaScript Coding Exercise
seo_description: "Adjust a ticket price while keeping its original base unchanged."
seo_keywords: javascript ticket price, const let exercise, compound assignment
hints:
  - Inspect the intermediate values in the Console before changing the final line.
---


The preceding tally demo held the award constant while updating a running balance. The ticket desk needs the same distinction: keep `basePrice` fixed at 24, then update `ticketPrice` with a 5-unit facility charge and a 3-unit credit. The final ticket price should be 26.

For a different budget, the update pattern looks like this:

```javascript run
const grant = 50;
let balance = grant;
balance += 8;
balance -= 6;
console.log(balance);
```

The starter copies the number in `basePrice` into `ticketPrice`. It does not create a permanent link between them: updating `ticketPrice` leaves `basePrice` at 24. Keep the charge and credit values supplied above the update comments.

Run after the charge to see `charged: 29`. Then add the credit update below that probe, so the first line still records the price before the credit. Your final two logs compare the unchanged base with the adjusted price.

Edit `script.js`, Run to inspect each checkpoint, then Submit to check the completed tasks. The supplied probes do not need rewriting.

![The Base Stays Unchanged](independent-number-bindings.svg)

This snapshot stops after the charge, before the later credit.


## Your Tasks

1. Increase `ticketPrice` by `facilityCharge` with `+=`; the provided probe will log `charged: 29`.
2. Decrease `ticketPrice` by `credit` with `-=`; the provided probe will log `credited: 26`.
3. Log the unchanged `basePrice` as `base: 24`.
4. Log the adjusted `ticketPrice` as `ticket: 26`.

Replace the numbered TODO comments in `script.js`. Use a label and a second `console.log` argument for the last two tasks. The credit and final-price checkpoints depend on the earlier updates; the base-price log does not. Submit checks the output, not the assignment syntax.

You can now calculate and update numeric values. Next, prepare values for display and handle missing data before moving on to decisions.
