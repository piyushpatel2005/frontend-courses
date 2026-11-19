---
title: "Stop a callback-driven loop"
slug: "callbacks"
order: 2
language: "javascript"
runtime: "pyodide"
lesson_type: "coding"
summary: "Use a callback return value to stop a synchronous loop after the current item."
seo_title: "Stop a callback-driven loop | Introduction to JavaScript"
seo_description: "Use a callback return value to stop a synchronous loop after the current item."
seo_keywords: "javascript, stop a callback-driven loop, coding practice"
hints: ["Use a `for` loop with `index < limit`.", "Compare the returned value with `=== false` before using `break`."]
---

The wrapper in the previous lesson decided how often a callback ran. A callback can also return information that changes that decision. Here, let the callback ask a loop to stop.

Define the agreement before writing either function: call the callback with the current item; if it returns exactly `false`, stop after that item. Other return values mean continue. This convention belongs to your function. It does not change built-in methods such as `forEach`.

The example visits labels in order. The callback sees `"closed"` before returning `false`, so that label is logged but `"later"` is not. `break` exits the loop. All calls are synchronous: the loop finishes before the next statement after `visitUntil` runs.

In the exercise, use the same stopping agreement with numbered attempts. The callback receives indexes starting at zero. The limit is a nonnegative integer; a limit of zero makes no calls. Return values such as `0` and `undefined` must not stop the loop.

```javascript run
function visitUntil(items, callback) {
  for (const item of items) {
    if (callback(item) === false) break;
  }
}
visitUntil(["open", "closed", "later"], label => {
  console.log(label);
  return label !== "closed";
});
```

Edit the numbered TODOs in `script.js`. Keep the supplied probes in place. Run to inspect their results, then Submit. These output checks provide behavioral feedback; they cannot prove which technique you used.

## Your Tasks

1. Complete `repeatAction(limit, callback)` to call `callback(index)` from index `0` up to `limit - 1`, stopping immediately after a call returns exactly `false`.
