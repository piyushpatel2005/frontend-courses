---
title: "Private State"
slug: private-state
order: 7
language: javascript
runtime: pyodide
lesson_type: coding
hints:
  - "Inside the getter, return `this.#remaining`."
  - "Read a getter as `counter.remaining`, without parentheses."
summary: "A seat counter needs to reject reservations after its seats run out. Keeping `#available` private prevents outside code from bypassing that rule with a direct assignment."
seo_title: "A private seat counter | Introduction to JavaScript"
seo_description: "A seat counter needs to reject reservations after its seats run out. Keeping `#available` private prevents outside code from bypassing that rule with a direct assignment."
seo_keywords: javascript, encapsulation, private fields, getter
---


A seat counter needs to reject reservations after its seats run out. Keeping `#available` private prevents outside code from bypassing that rule with a direct assignment.

Declare a private field in the class body before using it. Each instance gets its own field. Methods in that declaring class read it as `this.#available`. The public getter `get available()` runs when you read `counter.available`, without parentheses. It returns a value without exposing a way to assign the private field.

The reservation method returns `false` before changing state when the count is zero. Otherwise it subtracts one and returns `true`. This example assumes a nonnegative integer starting count.

```javascript run
class SeatCounter {
  #available;
  constructor(seats) { this.#available = seats; }
  reserve() {
    if (this.#available === 0) return false;
    this.#available -= 1;
    return true;
  }
  get available() { return this.#available; }
}
const counter = new SeatCounter(1);
console.log(counter.reserve());
console.log(counter.reserve());
console.log(counter.available);
```


![One Successful Reservation](seat-counter-private-state.svg)


## What to notice

With two starting seats, both reservations would succeed and the final count would still be zero. Writing `counter.#available` outside the class would be a syntax error; do not put it in runnable code.

## Your Tasks

In `script.js`, `TokenCounter` supplies a private field, constructor and consumption method. Finish the getter at TODO 1, then Run and Submit. Keep the probes so you can see the value change without changing the other instance. Output checks verify those values, not whether an implementation truly keeps them private.

1. Replace the temporary return in `get remaining()` so reading `counter.remaining` returns that instance's current `#remaining` value.

Next, build a stack with a private array.
