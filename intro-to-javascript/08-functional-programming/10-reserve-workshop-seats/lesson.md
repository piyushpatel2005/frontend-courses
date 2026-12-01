---
title: "Validate and report a seat reservation"
slug: "reserve-workshop-seats"
order: 10
language: "javascript"
runtime: "pyodide"
lesson_type: "coding"
summary: "Apply an error-first callback contract to whole-number seat requests and available capacity."
seo_title: "Validate and report a seat reservation | Introduction to JavaScript"
seo_description: "Apply an error-first callback contract to whole-number seat requests and available capacity."
seo_keywords: "javascript, validate a seat request, coding practice"
hints: ["Use `isValidRequest(requested, available)` to choose the callback arguments.", "Return after the error callback so the success callback cannot also run."]
---

The item lookup used a missing key to decide between success and failure. A seat request instead has a validation rule: the requested count must be a positive whole number and no greater than the available count.

`Number.isInteger(value)` returns `true` only for a Number value with no fractional part. It does not convert strings: `"2"` is not accepted. It also rejects `NaN` and infinities. The supplied `isValidRequest` helper combines that check with the positive and capacity comparisons. Assume `available` is a nonnegative integer.

Use the error-first contract you just practiced. A valid request reports `null` and `{ reserved: requested, remaining: available - requested }`. An invalid request reports `new Error("Invalid seat request")` and `null`. Make exactly one synchronous call in either case.

Reserving every available seat is valid and leaves zero. This exercise reports a calculation; it does not keep a shared seat balance between calls. Keep validation separate from reporting, and do not return a result object in place of calling the callback.

```javascript run
console.log(Number.isInteger(2));
console.log(Number.isInteger(2.5));
console.log(Number.isInteger("2"));
console.log(Number.isInteger(Infinity));
```

Edit the numbered TODOs in `script.js`. Keep the supplied probes in place. Run to inspect their results, then Submit. These output checks provide behavioral feedback; they cannot prove which technique you used.

Exactly filling capacity is a success. Preserve a remaining count of zero instead of treating it as a missing result.

The integer checks in the example print:

```text
true
false
false
false
```

Requesting five of five available seats reports `{ reserved: 5, remaining: 0 }` with no error. The string `"2"` takes the error path even though it resembles a count.

## Your Tasks

1. Complete `reserveSeats(requested, available, callback)` using the supplied validator. Report either the specified error and `null`, or `null` and the reservation object, exactly once.
