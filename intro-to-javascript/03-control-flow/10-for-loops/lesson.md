---
title: "Repeating with a for loop"
slug: for-loops
order: 10
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Trace a loop counter and accumulate a total across repeated steps."
seo_title: "JavaScript for loop basics | Introduction to JavaScript"
seo_description: "Read the setup, condition and update in a for loop and return a sum after the loop finishes."
seo_keywords: javascript, for loop, counter, accumulator
hints:
  - "Start `total` before the loop and return it after the loop."
  - "`i += 1` advances the counter by one after each iteration."
---

A loop repeats code without making a separate copy for each value. A `for` loop puts its counter setup, condition, and update in one header, separated by semicolons.

```javascript run
for (let i = 1; i <= 3; i += 1) {
  console.log(i);
}
```

Run prints `1`, `2`, then `3`. `let i = 1` runs once. Before each pass, JavaScript checks `i <= 3`. If it is true, the body runs; then `i += 1` updates the counter. When the condition becomes false, execution continues after the loop. One pass through the body is an **iteration**. A false initial condition means zero iterations.

Change `i <= 3` to `i < 3` in the example. It prints only `1` and `2`: the strict comparison excludes the endpoint. Use the problem's wording, such as "through the limit", to decide whether that endpoint belongs in the loop.

You may also see `i++` for adding one or `i--` for subtracting one. In this course, use them as standalone updates, not as part of another calculation.

To build a running total, declare it before the loop and add each counter value inside the body. Returning inside the loop ends the entire function on its first pass. Return after the loop to include every value. Make sure the update moves toward a false condition, or the loop may never finish.

![Add the Counter Values](loop-running-total.svg)

This is the completed loop structure for `sumTo`; with `limit` set to 4, the total reaches 10. The return is outside the repeat path.

## Your Task

The supplied `sumTo(limit)` function receives a nonnegative whole number.

1. Replace the TODO and temporary return in `script.js`. Start a total at `0`, use a `for` loop to add the integers from `1` through `limit`, and return the total after the loop. Keep the probes; they should print `sums: 0,1,10` for limits 0, 1, and 4.

Run to inspect the zero-iteration and repeated cases, then Submit. Output checks verify results, not the use of a loop. The next lesson introduces lists before you loop over their values.
