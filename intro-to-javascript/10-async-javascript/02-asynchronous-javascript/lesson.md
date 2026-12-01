---
title: 'Record execution order around a timer'
slug: asynchronous-javascript
order: 2
language: javascript
runtime: srcdoc
lesson_type: coding
hints:
  - 'Append the delayed entry and call `finish()` inside the same timer callback.'
  - 'Use `order.join(" | ")` before logging.'
summary: Schedule a callback that records broadcast cues in actual execution order.
seo_title: 'Record execution order around a timer | Introduction to JavaScript'
seo_description: Schedule a callback that records broadcast cues in actual execution order.
seo_keywords: javascript, callbacks, timers, asynchronous programming
---


The previous exercise deferred one callback. Now record the statements around a timer so you can see which work finishes first. The array should contain the opening and closing entries before the delayed announcement.

The starter supplies a `Promise`, a completion value that callers can wait for. Its `resolve(messageOrder)` line hands back the finished array. Keep that wrapper for now; the next lesson explains Promise states. Your changes belong in `scheduleDelayed` and `logBroadcast`, not in the supplied runner.

`scheduleDelayed(messageOrder, finish)` receives an array and a callback. Register a zero-delay timer. Inside the timer, append `Delayed` to the array, then call `finish()`. The supplied runner appends `End` as soon as your scheduling function returns.

In this separate example, the array changes after registration but before the timer reads it:

```javascript
const events = ["Open"];
setTimeout(() => console.log(events.join(" / ")), 0);
events.push("Close");
```

```text
Open / Close
```

This is a complete browser-preview example, not a synchronous inline exercise. Save your draft before replacing the editor to try it; Reset discards the experiment and restores the starter.

The logger check can pass with a supplied array even while the timer helper is unfinished. A quiet Run is therefore not the same as failing every Submit check.

## Your Tasks

1. Implement `scheduleDelayed(messageOrder, finish)` so it appends `Delayed` in a zero-delay timer, then calls `finish()` exactly once.
2. Implement `logBroadcast(order)` to log the supplied array using the separator `" | "` (a pipe with a space on each side).

Edit `script.js`, press **Run**, then **Submit**. The unfinished starter stays quiet. After task 1 it still stays quiet; after task 2 the Console shows `Start | End | Delayed`. The checks can assess the timer and the logger separately.

## Hints

- Put both `messageOrder.push("Delayed")` and `finish()` inside the timer callback, in that order.
- Use `order.join(" | ")` to turn the supplied array into one string before logging it.
