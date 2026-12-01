---
title: Run an action for each array item
slug: array-iteration-methods
order: 7
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "Pass an arrow callback to `numbers.forEach`."
  - "Inside the callback, use `labels.push` to collect each label."
summary: "Use forEach to run a callback once for each item in a list."
seo_title: "Array callbacks with forEach | Introduction to JavaScript"
seo_description: "Use JavaScript forEach with an arrow callback to append formatted labels while preserving the input array."
seo_keywords: javascript, forEach, array callbacks, side effects
---

You have passed functions to other functions. Arrays offer methods that call your function for each item. `forEach` is useful when each call needs to perform an action, such as adding a label to an existing list.

In `books.forEach(book => { ... })`, `book` is a parameter name you choose. The array method supplies one item to that parameter on each call. The braces contain the action for that item, not a new loop you must call yourself.

```javascript run
const books = ["Dune", "Kindred"];
const notes = [];
books.forEach((book) => {
  notes.push(`Read: ${book}`);
});
console.log(notes.join(" | "));
```

The callback receives `"Dune"`, then `"Kindred"`, in array order. Each call pushes one note. As in the function-value lesson, pass the callback itself; do not call it and pass its result.

`forEach` returns `undefined`. It does not collect callback return values into a new array. Here the useful result comes from changing `notes` inside the callback. The source `books` stays unchanged because the callback does not modify it. An empty array makes no callback calls.

The output is `Read: Dune | Read: Kindred`. All callbacks finish before the following log runs; this is immediate function calling, not a timer. In the exercise, the supplied `return labels` returns your output container after those actions finish.

## Your Tasks

1. Inside `addLabels(numbers, labels)`, use `numbers.forEach` to append `Number: <value>` to the supplied `labels` array for each number, in order.

Edit the TODO in `script.js`. Do not reset `labels`; the first probe starts with an existing label that must remain. Keep the function's supplied `return labels` and all probes. Run to check positive, zero, negative, and empty inputs, then Submit.
