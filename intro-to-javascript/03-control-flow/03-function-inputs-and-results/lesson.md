---
title: "Function parameters, arguments, and return values"
slug: function-inputs-and-results
order: 3
language: javascript
runtime: pyodide
lesson_type: coding
summary: Write a small reusable calculation before adding branches to supplied functions.
seo_title: Function inputs and results | Introduction to JavaScript
seo_description: Write a small reusable calculation before adding branches to supplied functions.
seo_keywords: [javascript, function inputs and results, beginner programming]
hints:
  - 'Return the repeated item cost plus one delivery fee; keep printing outside the function.'
  - 'Call the existing function with the three requested arguments when setting `orderCost`.'
---


The next lesson puts decisions inside reusable functions. Write a small calculation first so its punctuation does not compete with the branch rules.

`function` declares a named group of instructions. In the example below, `totalMinutes` is its name. The parentheses name two **parameters**, `sessions` and `minutesEach`; commas separate them. The braces contain its **body**, the instructions to run for a call.

A call such as `totalMinutes(3, 20)` supplies **arguments** in matching order. For that call, `sessions` is `3` and `minutesEach` is `20`. `return` sends the result back to the calling code and ends the call. It does not print; a separate `console.log` can display the result.

```javascript run
function totalMinutes(sessions, minutesEach) {
  return sessions * minutesEach;
}
const duration = totalMinutes(3, 20);
console.log(duration);
console.log(totalMinutes(2, 15));
```

Run prints `60`, then `30`. Declaring the function does not run its body; each call does. The first result is stored in `duration` before it is printed. The second call supplies different arguments and sends its result straight to `console.log`.

Keep the return expression on the same line as `return`; a newline immediately after the keyword can return `undefined` instead.

For the exercise, all quantities and fees are nonnegative numbers. Use the supplied function declaration rather than adding another function with the same name. The later Functions section explores scope, alternate function syntax, and remembered state.

In `script.js`, put a `return` statement inside the supplied empty function body, then replace the temporary `0` in `orderCost`. Keep the probes unchanged. A function without a return value produces `undefined`, so the unfinished starter can run. Task 2 depends on task 1. Run after each change and Submit to check the results; output checks cannot enforce the function implementation.

## Your Tasks

1. Complete `supplyCost(count, unitCost, delivery)` to return `count` multiplied by `unitCost`, plus one `delivery` fee.
2. Set `orderCost` by calling `supplyCost(4, 5, 2)`.

The supplied first log calls your function three times and should print `Step 1: 17,3,12`. The zero-count case still pays its delivery fee. Once task 2 calls the completed function, its line should be `Step 2: 22`. Leave the logs outside the function; printing inside it is not a substitute for returning a value.
