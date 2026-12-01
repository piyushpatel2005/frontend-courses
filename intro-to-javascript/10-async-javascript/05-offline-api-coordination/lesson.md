---
title: "Await a dependency before concurrent lookups"
slug: offline-api-coordination
order: 5
language: javascript
runtime: srcdoc
lesson_type: coding
hints:
  - 'Pass both lookup calls to `Promise.all` in an array, then await the combined Promise.'
summary: Run dependent and concurrent offline fixture calls with a Promise.all fallback.
seo_title: 'Await a dependency before concurrent lookups | Introduction to JavaScript'
seo_description: Run dependent and concurrent offline fixture calls with a Promise.all fallback.
seo_keywords: javascript, offline, api, coordination, async programming
---


A rehearsal schedule needs an event ID before it can look up acts and seats. These are offline fixture functions: they return Promises containing local data, not HTTP responses. No request leaves the preview.

The supplied `getRehearsalSummary()` first uses `await getEvent()` to obtain the ID. Your edit will start both independent lookups before awaiting their combined result. `Promise.all` combines Promises; it does not start functions for you. For example, `await Promise.all([loadNames(), loadTimes()])` calls both functions immediately and waits for both results.

![Dependent, Then Concurrent](dependent-concurrency.svg)


`const [acts, seats] = ...` unpacks the result array in input order, even if seats finish first. Concurrent means the waiting periods can overlap. It does not mean JavaScript executes both function bodies on separate threads.

If either lookup rejects, `await Promise.all(...)` throws and the `catch` returns the fallback summary. The other lookup is not automatically cancelled. Use this pattern when the result needs both pieces; a later lesson keeps individual successes instead.

A smaller complete example makes the result positions visible:

```javascript
Promise.all([Promise.resolve("North"), Promise.resolve(2)]).then(
  ([name, count]) => console.log(name, count),
);
```

```text
North 2
```

The first input supplies the name and the second supplies the count. Try it in the browser-preview editor after saving your draft; Reset restores the starter.

The checks control which lookup settles first. They assess dependency and completion order, not how quickly your computer runs the sample timers.

## Your task

1. Replace the placeholder assignment in `getRehearsalSummary()`: call `getActs(event.id)` and `getSeats(event.id)` concurrently, await both with `Promise.all`, and unpack their results into `acts` and `seats` in that order.

The event lookup, summary object and fallback are supplied. Run the starter to see `Rehearsal | acts: 0 | seats: 0`. After your edit, the native timer fixtures produce `Rehearsal | acts: 2 | seats: 4`. Submit checks that both lookups start while still pending and that a single completed lookup is not enough to finish the summary.

Change the ID returned by `getEvent` from `7` to `8` and run: the counts become zero. To inspect failure, temporarily replace `getActs`'s return with `throw new Error("Acts offline")`; Run shows `Unavailable | acts: 0 | seats: 0`. Restore both edits before submitting.

## Hints

- Pass an array of two function calls to `Promise.all`.
- Put `await` before `Promise.all(...)`, not before each call inside its array.
