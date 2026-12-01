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

Run prints `Missing record`, then `Check finished`. The thrown error skips normal work in `try`; `catch` handles it, and `finally` still runs. In your helper, preserve successful values such as zero or `false` rather than treating them as failure. Keep the probes, Run, then Submit.

The supplied fields should be `true|true|42|false|true|true|0`. The first two comparisons confirm fallbacks for malformed and empty text; the remaining fields check successful number, Boolean, object, null and array inputs. Do not return `null` for every call merely because some inputs fail.

## Your Tasks

1. Complete `parseOrNull(text)` with `try`/`catch`: return parsed JSON on success and `null` only when parsing throws.
