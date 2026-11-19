---
title: "Passing a function as a value"
slug: defining-functions
order: 1
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Pass a function without calling it, then call it through a parameter."
seo_title: "Pass JavaScript functions as values | Introduction to JavaScript"
seo_description: "Distinguish a function reference from a function call and use a supplied function through a parameter."
seo_keywords: javascript, function value, callback, parameters
hints:
  - "`format` is the supplied function; `format(value)` calls it."
---

The previous module used functions to calculate and select results. A function itself is also a value: you can assign it to another name or pass it as an argument.

```javascript run
function makeBadge(name) {
  return `Visitor: ${name}`;
}
const format = makeBadge;
console.log(format("Ari"));
```

`makeBadge` without parentheses is the function value. `makeBadge("Ari")` calls it and produces a string. Assigning the function to `format` does not run it; calling `format("Ari")` runs the same function.

![Assign First, Call Later](function-call-return.svg)

The assignment keeps a function value. Only the later call produces the badge string.

A function parameter can receive a function value too. If a parameter named `format` holds a function, `format(value)` calls it with `value` as its argument. A function passed to another function for that function to call is often called a **callback**. It need not run later or asynchronously; it can run immediately inside the receiving function.

## Your Task

The starter supplies two formatting functions and calls `applyLabel` with each one. Keep those functions and probes unchanged.

1. Complete `applyLabel(format, value)` by replacing its temporary return with `return format(value);`. The supplied log should print `labels: Hello, Mira! | Item: Folder`.

The same receiving function works with two different rules. Do not add parentheses when passing `greet` or `itemLabel`; those calls belong inside `applyLabel`. Run, then Submit. Output checks verify results rather than proving that the callback was used.
