---
title: "Bound sequential retries and preserve final errors"
slug: deliver-scores-with-retries
order: 10
language: javascript
runtime: srcdoc
lesson_type: coding
hints:
  - 'Put `return await api(score)` inside the retry loop and its `try` block.'
  - 'Rethrow the caught error only when the current attempt reaches `maxAttempts`.'
  - 'Check `Number.isInteger(maxAttempts)` and positivity before the first API call.'
summary: Retry offline score uploads and surface persistent errors without endless attempts.
seo_title: 'Bound sequential retries and preserve final errors | Introduction to JavaScript'
seo_description: Retry offline score uploads and surface persistent errors without endless attempts.
seo_keywords:
- javascript
- exercise-retry-delivery
- async programming
---


Save a score through a local service that may reject several attempts. `createScoreApi(failures)` returns a fresh offline fixture: it rejects the chosen number of calls, then fulfills with `{ score, attempts }`. Its `calls()` method lets you inspect how often it ran. It never sends a request.

Reuse the previous exercise's sequential loop. `maxAttempts` counts every call, including the first. Return immediately after success. Use `return await api(score)` inside `try` so a rejection reaches your `catch` before you decide whether another attempt is allowed.

Keep the supplied `globalThis` assignments. The reporter calls `globalThis.deliverScore` so its check can provide a result without depending on earlier tasks.

Check the budget before making the first call. After success, return immediately; a spare allowed attempt is permission to recover from failure, not a reason to send the score again.

This smaller example has a fixed two-attempt budget:

```javascript
async function tryTwice(operation) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      return await operation();
    } catch (error) {
      if (attempt === 2) throw error;
    }
  }
}
let calls = 0;
tryTwice(async () => {
  calls++;
  if (calls === 1) throw new Error("Again");
  return "saved";
}).then((value) => console.log(value, calls));
```

```text
saved 2
```

The exercise makes that budget an argument and validates it. To try this complete example, save your draft and replace the browser-preview editor temporarily; Reset restores the starter.

With a budget of one, there must be exactly one opportunity to succeed. At exhaustion, rethrow the last Error object itself, not a new Error with similar text; callers may need its other information too.

## Your Tasks

1. In async `deliverScore(api, score, maxAttempts)`, return the API's fulfilled result unchanged on the first successful call.
2. Retry rejected calls one at a time, stopping as soon as a call succeeds and never exceeding `maxAttempts` calls.
3. If every allowed call fails, reject with the last original error object.
4. Reject an invalid budget with `Error("No attempts allowed")` before calling the API. A valid budget is a positive integer; use `Number.isInteger(maxAttempts)` and a positive-value check.
5. Implement `reportDelivery()` using `createScoreApi(2)`, score `87`, and three total attempts. Await `globalThis.deliverScore(...)`, then log the returned fields as `Score 87 saved after 3 attempts`.

Edit `script.js`, **Run**, then **Submit**. The supplied startup call handles a rejection while you work. For task 2 you can temporarily leave the exhausted path without a final throw; task 3 adds that behavior. The tests check each milestone separately.

## Hints

- For task 1, `return await api(score)` is enough. For task 2, move that statement inside a `try` inside your loop; an empty `catch` can temporarily allow another attempt.
- Task 3 adds a condition inside that catch: rethrow when the attempt number reaches `maxAttempts`. It depends on the loop from task 2.
- `Number.isInteger` returns `false` for fractions, `NaN`, `Infinity`, and strings. Combine it with `maxAttempts <= 0` to reject invalid budgets.
- Task 4's guard goes before the loop even though you implement it later. The final reporter is tested independently with supplied delivery results.

## From values to browser interaction

You have scheduled delayed work, awaited dependent results, kept partial successes, and limited retries. All services in this section were offline fixtures. The quiz asks when to choose each pattern.

The next course applies JavaScript to the browser's document: selecting elements, responding to events, and updating visible content with native DOM APIs. Keep functions, arrays, objects and callback timing in mind. This course has not yet taught DOM selection or event listeners, and these offline exercises have not taught real HTTP requests.
