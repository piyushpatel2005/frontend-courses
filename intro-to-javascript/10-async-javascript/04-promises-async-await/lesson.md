---
title: "Create timed Promises and await their results"
slug: promises-async-await
order: 4
language: javascript
runtime: srcdoc
lesson_type: coding
hints:
  - 'Call `resolve(value)` inside the timer, not before it.'
  - 'Place the zero-divisor guard before `return a / b`.'
  - 'Use `await` on the helper calls before logging their values.'
summary: Create a delayed Promise, await an uppercase message, and reject division by zero.
seo_title: 'Create timed Promises and await their results | Introduction to JavaScript'
seo_description: Create a delayed Promise, await an uppercase message, and reject division by zero.
seo_keywords: javascript, promises, async, await, asynchronous programming
---


Build a delayed broadcast message, then add a division helper that can reject invalid input. The previous exercise used both a fulfilled cue and a rejected empty-cue case.

`delay(ms, value)` must return a Promise. Inside its executor, register a timer whose callback calls `resolve(value)`. Treat `ms` as a nonnegative number in this exercise. The delay is a minimum wait, not an exact appointment.

Use `await` inside an `async` function to obtain a fulfilled value. If the Promise rejects, `await` throws that reason where it appears; a surrounding `try`/`catch` can handle it. Throwing inside `safeDivide` rejects the Promise returned by that async function. It does not throw synchronously to the caller.

The supplied `globalThis` assignments make each helper available to the preview checks. Keep them. Use `globalThis.delay`, `globalThis.loadMessage`, and `globalThis.safeDivide` for the calls shown in the task contracts so the checks can provide controlled inputs independently.

This separate helper reports both paths through Promises:

```javascript
async function half(value) {
  if (value === 0) throw new Error("No value");
  return value / 2;
}
half(8).then((value) => console.log(value));
half(0).catch((error) => console.log(error.message));
```

```text
4
No value
```

To run the example, save your draft and replace the browser-preview editor temporarily. Reset restores the starter and discards that experiment.

The two division checks are separate milestones. Returning a quotient does not handle zero, while a zero guard alone does not provide nonzero results. Both branches belong in the same async function.

## Your Tasks

1. Implement `delay(ms, value)` to fulfill with `value` only when its `ms` timer runs.
2. Implement async `loadMessage()` to await `globalThis.delay(10, "Hello Async")` and return the received text in uppercase.
3. In async `safeDivide(a, b)`, return the quotient for a nonzero divisor.
4. In the same function, reject zero divisors with `Error("Division by zero")`.
5. Implement `reportBroadcast()` to await `globalThis.loadMessage()` and `globalThis.safeDivide(10, 2)`, then log their results as `HELLO ASYNC | 10/2 = 5`.

Edit `script.js`, **Run** to inspect the Console, then **Submit**. The startup call is supplied and catches errors while you work. Earlier helpers can pass without the final reporting function. Try `safeDivide(9, 0).catch(error => console.log(error.message))` after finishing to observe the rejected path without an unhandled rejection.

## Hints

- The Promise executor receives `resolve`; use `new Promise(resolve => { ... })` and call `resolve(value)` inside your timer callback.
- The zero-divisor guard belongs before `return a / b`, even though you implement the ordinary quotient first.
- `globalThis` is the object exposing globals in this preview. The supplied assignments let checks replace one helper temporarily without completing your other tasks.
- Use `await` for each helper result in `reportBroadcast()`; logging a Promise does not log its fulfilled value.
