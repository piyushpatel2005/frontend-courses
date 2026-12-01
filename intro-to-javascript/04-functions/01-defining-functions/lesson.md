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

You already defined a function body and called it with arguments in [Function parameters, arguments, and return values](/learn/intro-to-javascript/control-flow/function-inputs-and-results). A declaration such as `function makeBadge(name) { ... }` creates the function; a call such as `makeBadge("Ari")` runs it and produces its returned value.

Now keep the function itself instead of its result. `makeBadge` without parentheses is a **function value**, also called a function reference. You can assign that value to another name or pass it as an argument without running the body.

```javascript run
function makeBadge(name) {
  return `Visitor: ${name}`;
}
const format = makeBadge;
console.log(format("Ari"));
```

Run prints `Visitor: Ari`. Assigning `makeBadge` to `format` does not run the function; calling `format("Ari")` runs that same function through the new name. Both names can still be used to call it.

![Assign First, Call Later](function-call-return.svg)

The assignment keeps a function value. Only the later call produces the badge string.

A function parameter can receive a function value too. If a parameter named `format` holds a function, `format(value)` calls it with `value` as its argument. A function passed to another function for that function to call is often called a **callback**. It need not run later or asynchronously; it can run immediately inside the receiving function.

Keep the distinction between the two values: `makeBadge` is a function you can call, while `makeBadge("Ari")` is the string that one call returns. If you stored that string in `format`, it would no longer be a function you could call with a different name.

## Your Task

The starter supplies two formatting functions and calls `applyLabel` with each one. Keep those functions and probes unchanged.

1. Complete `applyLabel(format, value)` by replacing its temporary return with `return format(value);`. The supplied log should print `labels: Hello, Mira! | Item: Folder`.

The same receiving function works with two different rules. Do not add parentheses when passing `greet` or `itemLabel`; those calls belong inside `applyLabel`. Run, then Submit. Output checks verify results rather than proving that the callback was used.
