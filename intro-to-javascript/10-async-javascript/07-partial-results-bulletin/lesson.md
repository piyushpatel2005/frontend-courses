---
title: "Preserve ordered outcomes with allSettled"
slug: partial-results-bulletin
order: 7
language: javascript
runtime: srcdoc
lesson_type: coding
hints:
  - 'Return `Promise.allSettled(promises)` to preserve one outcome for every input.'
summary: Keep successful offline dispatches when one concurrent Promise rejects.
seo_title: 'Preserve ordered outcomes with allSettled | Introduction to JavaScript'
seo_description: Keep successful offline dispatches when one concurrent Promise rejects.
seo_keywords:
- javascript
- partial-results-bulletin
- async programming
---


Three local Promise fixtures represent sound, lights and signage updates. Sound and lights can still appear in the bulletin when signage fails. Using `Promise.all` would reject the combined result; `Promise.allSettled` waits for every input and fulfills with an array of outcome objects instead.

The starter uses `Promise.all`, so Run prints `Bulletin failed: signage offline`. A supplied `.catch()` reports that rejection. Your edit will retain each outcome instead of losing the successes when signage fails.

`Promise.resolve(value)` is a quick way to make a fulfilled Promise; `Promise.reject(reason)` makes a rejected one. These fixtures are already settled, but the code after `await` still resumes asynchronously. The next exercise uses timers so its providers can remain pending.

Each fulfilled outcome has `status: "fulfilled"` and a `value`. Each rejected outcome has `status: "rejected"` and a `reason`. Check the status before reading the corresponding field. The outcome array preserves input order, not completion order.

![Outcomes Stay in Input Order](settled-outcomes.svg)


Follow the supplied `filter` and `map`: they select successful outcomes, then take their values. The reporter counts missed desks; the next exercise will record failed provider names using the same indexes as the input array.

Put the failure first in a smaller example:

```javascript
Promise.allSettled([
  Promise.reject(new Error("offline")),
  Promise.resolve("ready"),
]).then((outcomes) => {
  console.log(outcomes.map((item) => item.status).join(","));
});
```

```text
rejected,fulfilled
```

The successful second input keeps its second position. This complete example belongs in the browser-preview editor; save your draft before trying it and Reset afterward to restore the starter.

One rejected input does not mean collection is finished: another input may still be pending. Keep waiting for that input so its eventual success is not lost.

## Your task

1. In `collectOutcomes(promises)`, replace the `Promise.all` return with a returned `Promise.allSettled` result. Preserve all outcomes in input order, including rejected ones.

Run and check for `Ready: sound, lights | missed: 1`, then Submit. The checks reject an implementation that finishes after the first failure while another input is still pending.

Change `Promise.reject(new Error("signage offline"))` to `Promise.resolve("signage")`, Run, and check that the bulletin includes signage with `missed: 0`. Restore the rejected fixture before submitting. These are local Promises, not live services.

## Hints

- Pass the existing `promises` array to `Promise.allSettled`.
- Return the combined Promise. Returning it from an `async` function makes the caller wait for its outcome too.
