---
title: 'Defer a callback with setTimeout'
slug: callback-timing
order: 1
language: javascript
runtime: srcdoc
lesson_type: coding
hints:
  - 'Pass `() => callback(label)` to `setTimeout` with a delay of `0`.'
summary: Schedule a callback after the current script finishes with setTimeout.
seo_title: 'Defer a callback with setTimeout | Introduction to JavaScript'
seo_description: Practice setTimeout callbacks and distinguish immediate statements from later browser timer work.
seo_keywords: javascript, callback, setTimeout, asynchronous timing
---

You already know how to pass a function as a callback. A callback does not have to run immediately: the browser can call it later. This lesson adds that timing difference to the functions you have been writing.

`setTimeout` is a browser-provided timer API, not a core language statement. Other JavaScript environments can provide timers too. `setTimeout(callback, 0)` registers a callback and returns immediately. Zero means no requested delay, not "run this before the next line." The current script finishes before the timer callback can run. A busy browser may run the callback later than the requested delay.

```javascript
const order = [];
order.push("Lights");
setTimeout(() => {
  order.push("Cue: curtain");
  console.log(order.join(" | "));
}, 0);
order.push("Music");
```

The timer prints `Lights | Music | Cue: curtain`. The array records the order in which the statements really ran; it does not predict a duration.

![The Script Finishes First](callback-order.svg)


These exercises run in a browser preview so later callbacks can finish. Use its **Console** to read the output; the preview has no page content to edit. They make no network requests. The inline example above is for reading, not the synchronous inline runner.

Registering work is not completing it. The line after the scheduling call can update the same array before the timer callback reads that array.

To try the complete example, save your draft, replace `script.js` with the example and use the editor's Run button. Reset restores the starter and discards the experiment. Keep timer examples in this browser preview rather than the synchronous inline runner.

The check supplies different labels from the startup call. Forward the received label when the timer fires; displaying the sample word `doors` every time would hide a broken callback contract.

## Your task

1. In `script.js`, complete `scheduleCue(label, callback)` so a zero-delay timer calls `callback(label)` once, after the current script finishes. Pass a function to `setTimeout`; do not call the callback while registering the timer.

The supplied probe logs `Start | Registered | Cue: doors` once your timer runs. The unfinished starter logs nothing. Change the label and run again to check that your function forwards its argument rather than a fixed message. Submit checks both the deferred call and the value it receives, without requiring an exact elapsed time.

## Hints

- Wrap the call in an arrow function: `() => callback(label)`.
- The second argument to `setTimeout` is the requested delay in milliseconds.
