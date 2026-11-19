---
title: "Updating a value with +="
slug: let-and-const
order: 2
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "`score += 10` adds 10 to the current value of `score`."
summary: "Add to an existing number with the compound assignment operator."
seo_title: "JavaScript compound assignment with += | Introduction to JavaScript"
seo_description: "Use += to increase a let variable and trace how its previous value affects the result."
seo_keywords: javascript, compound assignment, let, numeric addition
---

An assignment can use the value already stored in a variable. If `score` holds `4`, then `score = score + 10` reads that `4`, adds `10`, and stores the result back in `score`.

The shorter form is `score += 10`. This is **compound assignment**: addition and assignment in one operation. It adds to the previous value; it does not replace that value with `10`. Use a number here. Adding to a string joins text instead.

```javascript run
const label = "Visitors:";
let visitors = 3;
visitors += 2;
console.log(label, visitors);
```

The `const` label stays fixed while `let` allows the number to change. A compound assignment cannot reassign a `const` binding. Each fresh Run starts the script from its declaration again.

## Your Task

In `script.js`, the starting score and Console checkpoints are supplied. Keep them unchanged.

1. Replace the TODO comment with a compound assignment that adds `10` to `score`. The final checkpoint should print `score: 14`.

Run to compare the initial and final values, then Submit. The check verifies the output; it cannot prove which assignment syntax produced it.
