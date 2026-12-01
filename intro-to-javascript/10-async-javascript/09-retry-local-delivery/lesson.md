---
title: "Await rejection inside a retry catch"
slug: retry-local-delivery
order: 9
language: javascript
runtime: srcdoc
lesson_type: coding
hints:
  - 'Use `return await sendCue()` so the local `catch` can observe a later rejection.'
summary: Retry a deterministic offline delivery until it succeeds or its budget runs
  out.
seo_title: 'Await rejection inside a retry catch | Introduction to JavaScript'
seo_description: Retry a deterministic offline delivery until it succeeds or its budget
  runs out.
seo_keywords:
- javascript
- retry-local-delivery
- async programming
---


The supplied delivery function rejects its first call and fulfills its second. `makeCueCourier()` returns a fresh offline function with its own attempt counter; it sends no request.

The limit `2` means two attempts in total: the first call plus at most one retry. In this exercise, `maxAttempts` is always a positive integer. The starter has a timing mistake: it returns the pending Promise without waiting inside its `try`. Run it to see `Delivery failed: Temporary courier outage` instead of a retry.

![Attempt, Then Decide](bounded-retry.svg)


Inside the loop, `return await sendCue()` does two jobs. Success returns immediately and ends the loop. Rejection throws inside this `try`, where `catch` can decide whether to retry. Writing only `return sendCue()` would hand the Promise to the caller before its later rejection could be caught here.

The next attempt starts only after the previous one rejects. No calls overlap. On the last failure, `throw error` preserves the original error instead of hiding it behind an empty result.

First isolate the catch behavior without a retry loop:

```javascript
async function attempt() {
  try {
    return await Promise.reject(new Error("late"));
  } catch (error) {
    return error.message;
  }
}
attempt().then((message) => console.log(message));
```

```text
late
```

This catch deliberately turns the rejection into returned text. The exercise catch instead decides whether to retry or rethrow. Try the example in the preview editor after saving your draft; Reset restores the starter.

A pending attempt has not failed yet. Starting another call before it rejects would turn a sequential retry into overlapping deliveries, even if one eventually succeeds.

## Your task

1. Fix the return inside `retryCue` so it awaits `sendCue()` inside the supplied `try`. Keep the loop and catch: a rejected attempt should reach that catch before the helper decides whether to retry.

Run the repaired function and look for `Delivered: rehearsal cue | attempts: 2`. Submit checks pending attempts, success, and exhausted limits. This small repair prepares you to write the retry loop yourself in the next exercise.

Change the last call's limit from `2` to `1`. Run and read `Delivery failed: Temporary courier outage`, then restore `2`. Our local fixture is safe to repeat. Real services may need delays and a way to prevent duplicate submissions; a rejected response alone does not prove that the server did no work.

## Hint

- Use `return await sendCue()` so the local `catch` can observe a later rejection.
