---
title: Closures
slug: closures
order: 4
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "Return an inner function that updates `count` each time it runs."
  - "Call the returned function three times and join the results with ` | `."
summary: "A ticket counter must remember how many tickets it has issued. A function can return another function as its result, just as it can return a string."
seo_title: Closures | Introduction to JavaScript
seo_description: "A ticket counter must remember how many tickets it has issued. A function can return another function as its result, just as it can return a string."
seo_keywords: javascript, closures, beginner javascript, programming practice
---


A ticket counter must remember how many tickets it has issued. A function can return another function as its result, just as it can return a string.

In this example, `return () => { ... };` creates an arrow function value and gives that value to the caller. The **outer** function runs once when you create the dispenser. The **inner** function runs whenever you take a ticket.

```javascript run
function makeTicketDispenser() {
  let nextTicket = 10;
  return () => {
    const issued = nextTicket;
    nextTicket += 1;
    return issued;
  };
}
const takeTicket = makeTicketDispenser();
console.log(takeTicket(), takeTicket());
const otherDesk = makeTicketDispenser();
console.log(otherDesk());
```

The returned function keeps access to `nextTicket` after the outer call finishes. This connection between a function and its surrounding variables is a **closure**. Each call to the outer function creates separate state. That is why the other desk starts at 10 rather than 12.

![Two makeCounter() Calls](closure-private-state.svg)

This diagram uses the exercise's zero-based `makeCounter`, not the ticket example above. Calling `first` twice changes only its count; calling `second` once changes its separate count.


Keep your count declaration outside the returned function. Putting it inside would reset it on every call. Your exercise starts each counter at zero and increments before returning, so its first result is 1.

## Your Tasks

1. Complete `makeCounter()` so each call creates a private count starting at zero and returns a function that increments and returns that count.
2. Create a fresh counter and log `1 | 2 | 3` by calling that same counter three times.

The starter returns an arrow that produces `undefined`, so unfinished calls can still run. Replace that temporary implementation at TODO 1. Task 2 depends on task 1; keep the independent probe counters unchanged. Run, then Submit. The output checks can detect ordinary reset/shared-state mistakes but cannot prove that a closure produced the results.
