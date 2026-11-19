---
title: "Running once before checking"
slug: do-while
order: 15
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use do...while when the body must run before its first condition check."
seo_title: "JavaScript do...while loops | Introduction to JavaScript"
seo_description: "Compare pre-check and post-check loops and practice a body that runs at least once."
seo_keywords: javascript, do while, loop condition
hints:
  - "The form is `do { ... } while (condition);`, including the final semicolon."
---

A `while` loop can skip its body entirely. A **do...while** loop runs its body first, then checks whether to repeat it.

```javascript run
let count = 5;
do {
  console.log(count);
  count += 1;
} while (count < 3);
```

Even though the condition is false at its first check, the body has already printed once. The condition goes after the closing brace, followed by a semicolon. On later repetitions, the same rule applies: run the body, then decide whether another pass is needed.

Use this form only when one initial pass is intended. It still needs an update or another way for its condition to become false.

## Your Task

1. Complete `countAttempts(limit)` in `script.js`: start `attempts` at `0`, use `do...while` to add one on each pass, repeat while `attempts < limit`, and return `attempts`. Keep the supplied probes; they should print `attempts: 1,1,3` for limits 0, 1, and 3.

The zero case distinguishes this behavior from a pre-check loop. Run to inspect all cases, then Submit. The output check cannot prove which syntax produced the result.
