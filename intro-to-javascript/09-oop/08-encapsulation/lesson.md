---
title: "Encapsulate a stack behind getters and methods"
slug: encapsulation
order: 8
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "Private class fields use `#`: `#balance = 0;`"
  - "Private fields cannot be accessed from outside the class."
  - "Provide public getters/setters or methods to read/write private data."
summary: "Build a stack: the last item pushed is the first item popped. Pushing 10 then 20 makes 20 the top. `peek()` reads that top without removing it; `pop()` removes it."
seo_title: "Encapsulate a stack behind getters and methods | Introduction to JavaScript"
seo_description: "Build a stack: the last item pushed is the first item popped. Pushing 10 then 20 makes 20 the top. `peek()` reads that top without removing it; `pop()` removes it."
seo_keywords: javascript, encapsulation, beginner javascript, programming practice
---


Build a stack: the last item pushed is the first item popped. Pushing 10 then 20 makes 20 the top. `peek()` reads that top without removing it; `pop()` removes it.

Store the items in a private array so callers cannot change it behind your methods. The supplied `initialized` getter reports only whether the array exists. `size` and `isEmpty` are also getters, so callers read `stack.size` and `stack.isEmpty` without parentheses. `push`, `pop`, and `peek` are methods and do use parentheses.

Array `push` appends an item. Array `pop` already returns `undefined` for an empty array, so a stack can delegate that rule instead of inventing a special empty value. Read the last item at index `length - 1` to peek; on an empty array this lookup is `undefined`.

## Private fields with `#`

```javascript run
class Counter {
  #count = 0; // private — not accessible outside

  increment() {
    this.#count++;
  }
  decrement() {
    this.#count--;
  }
  get value() {
    return this.#count;
  }
  reset() {
    this.#count = 0;
  }
}

const c = new Counter();
c.increment();
c.increment();
console.log(c.value);
// c.#count outside Counter would be a SyntaxError; leave it commented out.
```

## Validation in setters

A setter runs when you assign a property, such as `temperature.celsius = 25`. Its parameter receives the assigned value. Here the constructor uses that setter too, so initialization follows the same validation rule. `throw new Error(...)` stops the operation on invalid input; unlike the earlier callback example, the error is thrown rather than passed to another function.

```javascript run
class Temperature {
  #celsius;

  constructor(celsius) {
    this.celsius = celsius;
  } // uses setter

  get celsius() {
    return this.#celsius;
  }
  set celsius(value) {
    if (value < -273.15) throw new Error("Below absolute zero!");
    this.#celsius = value;
  }
  get fahrenheit() {
    return (this.#celsius * 9) / 5 + 32;
  }
}
const temperature = new Temperature(20);
temperature.celsius = 25;
console.log(temperature.fahrenheit);
```

Edit the numbered TODOs in `script.js`, then Run and Submit. Keep the supplied probes. Initialize the private array first: all later operations need it. Push, pop and peek checks use the completed `size` getter; pop, peek and empty-state checks also need `push`. The summary needs size, push and peek. The supplied `try`/`catch` displays an unfinished-operation error instead of hiding it. Output checks cannot prove the array is private.

Reading the top is not removing it. After `peek`, the size must stay the same; after `pop`, it must decrease when an item was present.

The Counter example prints `2` through a getter. The Temperature example prints `77` after assigning 25 through a setter. Neither output requires exposing a private field.

An empty stack's `peek()` and `pop()` both return `undefined`, but only `pop()` removes a present value. Keep those return rules separate from the boolean `isEmpty` getter.

## Your Tasks

1. Initialize private `#items` to an empty array.
2. Return the number of stored items from the `size` getter.
3. Append the supplied item in `push(item)`.
4. Remove and return the last item in `pop()`; return `undefined` on an empty stack.
5. Return the last item without removing it from `peek()`.
6. Return whether the stack has zero items from the `isEmpty` getter.
7. Log the supplied stack state as `Stack size: 2 | top: 20`.
