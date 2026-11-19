---
title: "Handle a parsing error"
slug: handling-errors
order: 15
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use try and catch to return a deliberate fallback for malformed JSON."
seo_title: "Handle a parsing error | Introduction to JavaScript"
seo_description: "Use try and catch to return a deliberate fallback for malformed JSON."
seo_keywords: "javascript, handle a parsing error, coding practice"
hints:
  - "Put `return JSON.parse(text)` in the `try` block."
  - "Return `null` from `catch (error)`."
---

Valid JSON text can be parsed directly. Malformed text makes `JSON.parse()` throw: it interrupts normal execution and passes an error back through callers until a `catch` handles it. Without a handler, the run stops.

Put the operation that might fail inside `try { ... }`. If it throws, `catch (error) { ... }` runs instead. The parameter receives the error object; its `message` property describes the problem. `finally { ... }`, when present, runs after either success or failure and can perform cleanup. Avoid returning from `finally`, which can replace an earlier result or error.

You can also signal an invalid operation yourself with `throw new Error("explanation")`. The example throws deliberately, so its message does not depend on a browser's JSON-error wording.

The exercise chooses `null` as its parse-failure fallback. Valid JSON `null` has the same result, so this helper cannot distinguish the two cases. Catching a syntax error is not validation of a record's fields.

```javascript run
try {
  throw new Error("Missing record");
} catch (error) {
  console.log(error.message);
} finally {
  console.log("Check finished");
}
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `parseOrNull(text)` with `try`/`catch`: return parsed JSON on success and `null` only when parsing throws.
