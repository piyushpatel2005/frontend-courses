---
title: "Choosing a value with a conditional expression"
slug: conditional-expressions
order: 21
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use the conditional operator to select one of two returned values."
seo_title: "JavaScript conditional expressions | Introduction to JavaScript"
seo_description: "Read condition ? yesValue : noValue and use it to return a short label."
seo_keywords: javascript, conditional expression, ternary operator
hints:
  - "Put the true-case value after `?` and the false-case value after `:`."
---

An `if / else` statement chooses code to run. When you only need to choose one value, a **conditional expression** can keep that choice inside an assignment or return.

Its form is `condition ? yesValue : noValue`. JavaScript evaluates the condition, then evaluates only the selected value: the first when the condition is truthy, the second when it is falsy. This is also called the **ternary operator** because it has three operands.

```javascript run
const seats = 0;
const label = seats > 0 ? "Available" : "Full";
console.log(label);
```

Run prints `Full`. The comparison is false, so the expression produces the second string. The question mark and colon belong together; they are not an `if` statement with different punctuation. Prefer `if / else` when either branch needs several statements, and avoid nested choices while learning to read this form.

Change `seats` to `3` in the example. The comparison becomes true, so the same expression now produces `Available`. The selection reads `seats`; it does not change the number stored there.

## Your Task

1. In `script.js`, replace the temporary return in `entryLabel(canEnter)` with a conditional expression that returns `"Enter"` when `canEnter` is true and `"Wait"` otherwise. Keep the supplied calls; they should print `labels: Enter,Wait`.

Run to check both choices, then Submit. The output check cannot enforce the conditional operator. Take the module quiz before moving on to more function patterns.
