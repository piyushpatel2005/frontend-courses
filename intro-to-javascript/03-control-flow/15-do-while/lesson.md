---
title: "Run once before checking with do...while"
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

Run prints `5` once. The update then changes `count` to 6, so the first condition check is false. The body has already run before that check. The condition goes after the closing brace, followed by a semicolon. On later repetitions, the same rule applies: run the body, then decide whether another pass is needed.

Use this form only when one initial pass is intended. It still needs an update or another way for its condition to become false.

## Your Task

The supplied limits are nonnegative whole numbers. A limit of zero deliberately means one initial attempt here, not zero attempts; that is this function's rule.

1. Complete `countAttempts(limit)` in `script.js`: start `attempts` at `0`, use `do...while` to add one on each pass, repeat while `attempts < limit`, and return `attempts`. Keep the supplied probes; they should print `attempts: 1,1,3` for limits 0, 1, and 3.

The zero case distinguishes this behavior from a pre-check loop. Run to inspect all cases, then Submit. The output check cannot prove which syntax produced the result.
