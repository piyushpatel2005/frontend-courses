---
title: "Return a higher-order callback wrapper"
slug: "higher-order-functions"
order: 1
language: "javascript"
runtime: "pyodide"
lesson_type: "coding"
summary: "Build a reusable wrapper that applies a supplied transformation twice, keeping each returned function independent."
seo_title: "Return a higher-order callback wrapper | Introduction to JavaScript"
seo_description: "Build a reusable wrapper that applies a supplied transformation twice, keeping each returned function independent."
seo_keywords: "javascript, wrap a callback in a new function, coding practice"
hints: ["Return a function with a `value` parameter.", "Use `transform(value)` as the input to the second `transform` call."]
---

You have passed callbacks to array methods and returned closures from functions. Now combine those ideas: accept a callback and return a new function that uses it. This lets a caller choose the operation while the wrapper controls how it runs.

A **higher-order function** accepts a function, returns one, or both. In this example, `withOffset` does both. Calling it stores a callback and an offset in a closure. Calling the returned function first transforms the input, then adds the offset.

The original callback is not called while the wrapper is being created. Pass `double`, not `double(4)`: the latter would pass a number instead of a callable function. Each call to `withOffset` creates its own closure.

For the exercise, make a different wrapper: run the same callback twice in sequence. The second call must receive the first call's result. This is not the same as doubling the result of one call.

```javascript run
function withOffset(transform, offset) {
  return function (value) {
    return transform(value) + offset;
  };
}
const double = (value) => value * 2;
const adjusted = withOffset(double, 3);
console.log(adjusted(4));
console.log(adjusted(7));
```

Edit the numbered TODOs in `script.js`. Keep the supplied probes in place. Run to inspect their results, then Submit. These output checks provide behavioral feedback; they cannot prove which technique you used.

Trace an addition callback twice: starting at 2, adding 3 gives 5, and the next call receives 5 to produce 8. Multiplying the first result by two would produce a different answer.

The separate offset example prints:

```text
11
17
```

The exercise probe also wraps text: applying the bracket callback twice to `"x"` must return `"[[x]]"`. Its `CHECK 1: true` is a summary of those assertions, not the value every returned function should produce.

## Your Tasks

1. Complete `repeatTransform(transform)` so it returns a function that applies `transform` twice to its input, in order. Do not call `transform` until the returned function is called.
