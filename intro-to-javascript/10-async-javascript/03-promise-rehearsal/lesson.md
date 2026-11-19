---
title: 'Promise Rehearsal'
slug: promise-rehearsal
order: 3
language: javascript
runtime: srcdoc
lesson_type: coding
hints:
  - 'Await `waitForCue(5, cueText)` before calling `.toUpperCase()` on its result.'
summary: Await a supplied Promise before transforming its value and let rejection reach the caller.
seo_title: 'Await a Promise Result | Introduction to JavaScript'
seo_description: Practice async functions, await, Promise fulfillment and rejection using an offline timer fixture.
seo_keywords: javascript, promise, rehearsal, async programming
---


A rehearsal cue is not ready when the script starts. A Promise lets the caller describe what to do with the cue when it arrives.

A Promise begins **pending**. It settles once: **fulfilled** with a value, or **rejected** with a reason. In `waitForCue`, `new Promise` immediately runs the function that registers the timer. Later, the timer calls `resolve(cue)` or `reject(new Error(...))`. Settling a Promise does not run its `.then()` callback in the middle of the current line of code.

![A Promise Settles Once](promise-settlement.svg)


An `async` function always returns a Promise. `await` pauses that function until the cue settles; the calling script continues. It does not create a new JavaScript thread or make slow synchronous calculations stop blocking. If the awaited Promise rejects, `await` throws that reason inside the function. Without a local `catch`, the function's returned Promise rejects too.

For example, `const value = await waitForCue(5, "doors open")` gives `value` the text `doors open` after the supplied timer fulfills. The `5` requests a delay in milliseconds; it does not guarantee an exact finishing time.

![Await Pauses readCue](await-timeline.svg)

This is the completed `sound check` path: the calling script logs `Rehearsal requested` while `readCue` waits.


The `.then()` handler receives the returned uppercase text. `.catch()` handles a rejection, including an error thrown in an earlier handler. Returning an ordinary value from a handler fulfills the next Promise with that value; throwing rejects it. When a handler starts another asynchronous operation, return its Promise so the chain waits for it.

## Your task

1. Complete `readCue(cueText)` in `script.js`: await `waitForCue(5, cueText)`, then return the fulfilled text in uppercase. Let rejection reach the caller rather than replacing it with a successful value.

The timer fixture and the `.then()`/`.catch()` reporting chain are supplied. Run the starter: it prints `Rehearsal requested` and then `Rehearsal: undefined`. After your edit, it prints `Rehearsal requested` first, then `Rehearsal: SOUND CHECK`.

Change the supplied call's `sound check` argument to `doors open` and run again. Then try an empty string: the fixture rejects and the Console should show `Rehearsal failed: Missing cue`. Restore the original argument before submitting. The checks also hold the operation pending before releasing it, so returning text without waiting does not pass.

## Hints

- Store the result of `await waitForCue(5, cueText)` in a local variable.
- Return that variable's `.toUpperCase()` result. You do not need a `try`/`catch` inside this helper.
