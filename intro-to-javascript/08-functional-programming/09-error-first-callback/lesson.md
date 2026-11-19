---
title: "Report errors through a callback"
slug: "error-first-callback"
order: 9
language: "javascript"
runtime: "pyodide"
lesson_type: "coding"
summary: "Implement an error-first callback contract that reports success or failure exactly once."
seo_title: "Report errors through a callback | Introduction to JavaScript"
seo_description: "Implement an error-first callback contract that reports success or failure exactly once."
seo_keywords: "javascript, report errors through a callback, coding practice"
hints: ["Use `Object.hasOwn(items, code)` to distinguish missing and inherited keys.", "After the failure callback, use `return` to avoid falling through to success."]
---

So far, your callbacks have received a value or index. A callback can also receive an error and a result. Their positions form an **error-first contract**: use `callback(null, result)` for success and `callback(error, null)` for failure in this exercise.

`new Error("Unknown route")` creates an error object; it does not throw it. Passing it to a callback lets the caller decide what to do. The callback can read `.message`. After reporting failure, return from the operation so execution cannot reach a second callback.

The example checks an own property before reporting a route. A missing route must not resolve to an inherited property such as `constructor`. Both calls finish synchronously. Merely accepting a callback does not make a function asynchronous.

In the exercise, look up a supplied item code. The callback is the operation's result channel: do not replace it with a returned label or a thrown exception. Call it exactly once for both known and unknown codes.

```javascript run
function lookupRoute(code, callback) {
  const routes = { R1: "Market", R2: "Depot" };
  if (!Object.hasOwn(routes, code)) {
    callback(new Error("Unknown route"), null);
    return;
  }
  callback(null, routes[code]);
}
function showRoute(error, destination) {
  console.log(error ? error.message : `Deliver to ${destination}`);
}
lookupRoute("R1", showRoute);
lookupRoute("R9", showRoute);
```

Edit the numbered TODOs in `script.js`. Keep the supplied probes in place. Run to inspect their results, then Submit. These output checks provide behavioral feedback; they cannot prove which technique you used.

## Your Tasks

1. Complete `lookupItem(code, callback)`. For an own key in `items`, call `callback(null, items[code])`. Otherwise call `callback(new Error("Unknown item"), null)`. Make exactly one synchronous callback call and do not throw.
