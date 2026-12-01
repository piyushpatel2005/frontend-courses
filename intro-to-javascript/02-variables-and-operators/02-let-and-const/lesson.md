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

An assignment can use the value already stored in a variable. If `visitors` holds `3`, then `visitors = visitors + 2` reads that `3`, adds `2`, and stores the result back in `visitors`.

The shorter form is `visitors += 2`. This is **compound assignment**: addition and assignment in one operation. It adds to the previous value; it does not replace that value with `2`. Use a number here. Adding to a string joins text instead.

```javascript run
const label = "Visitors:";
let visitors = 3;
visitors += 2;
console.log(label, visitors);
```

Run prints `Visitors: 5`. The update reads `3`, adds `2`, and stores `5` under the same name. This time the addition uses the old value, unlike an assignment such as `visitors = 2`, which would replace it with `2`.

The `const` label stays fixed while `let` allows the number to change. A compound assignment cannot reassign a name declared with `const`. Each fresh Run starts the script from its declaration again.

Change the example's starting visitor count to `8`. The same update now produces `10`. That difference shows why adding to the current value is more useful than replacing it with a precomputed answer.

## Your Task

In `script.js`, the starting score and Console checkpoints are supplied. Keep them unchanged.

1. Replace the TODO comment with a compound assignment that adds `10` to `score`. Keep the update between the logs: the first should still print `initial score: 4`, and the final checkpoint should print `score: 14`.

Run to compare the initial and final values, then Submit. The check verifies the output; it cannot prove which assignment syntax produced it.
