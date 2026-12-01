---
title: "Pipe a value through ordered functions"
slug: "summary-pipeline"
order: 11
language: "javascript"
runtime: "pyodide"
lesson_type: "coding"
summary: "Pass a value through an ordered array of functions using each returned value as the next input."
seo_title: "Pipe a value through ordered functions | Introduction to JavaScript"
seo_description: "Pass a value through an ordered array of functions using each returned value as the next input."
seo_keywords: "javascript, compose reusable transformation steps, coding practice"
hints: ["The accumulator is the current value; the current item is a function named `step`.", "Return `step(current)` from the reducer and pass `value` as its initial accumulator."]
---

Earlier you wrapped one callback and applied it twice. You can also arrange different callbacks into a pipeline. Each step receives the previous step's return value.

In the example, `trim` produces `"study"`, then `toUpperCase` produces `"STUDY"`. The functions are stored in an array without calling them yet. The `reduce` accumulator is the current value, and each array item is a function to call. Here the initial accumulator is a string, not a number or a map.

Every adjacent pair must agree on a value type. If one step returns a number, the next must accept a number. Reversing the steps can change the result, even when both orders are valid.

Write a reusable `pipeSteps(value, steps)` function. It should call each step once, from left to right. With no steps, return the initial value unchanged. This is a synchronous pipeline: it does not wait for promises. The function does not promise to prevent side effects inside a callback; callers must supply nonmutating steps when they need that behavior.

```javascript run
const steps = [(text) => text.trim(), (text) => text.toUpperCase()];
const result = steps.reduce((value, step) => step(value), " study ");
console.log(result);
```

Edit the numbered TODOs in `script.js`. Keep the supplied probes in place. Run to inspect their results, then Submit. These output checks provide behavioral feedback; they cannot prove which technique you used.

For the numeric probe, follow 2 to 5 to 10 before turning it into text. Passing the original 2 to every step would not be a pipeline.

The string pipeline prints:

```text
STUDY
```

The numeric probe ends with the string `"Total 10"`. Its empty-pipeline probe supplies an object and expects that same object back, not a copy or a new empty object.

## Your Tasks

1. Complete `pipeSteps(value, steps)` to pass `value` through every function in `steps`, once and in array order. Return the last result, or the original value for an empty pipeline.
