---
title: "Reassigning with let"
slug: declaring-variables
order: 1
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Declare a changing value with let and trace its value before and after assignment."
seo_title: "Reassigning with let | Introduction to JavaScript"
seo_description: "Declare a changing value with let and trace its value before and after assignment."
seo_keywords: "javascript, reassigning with let, beginner programming"
hints:
  - "An assignment uses `favoriteNumber = 8;`, without `let`."
---

The introduction used `const` for values that stayed fixed. Use `let` when the same name needs a new value later in the program.

A declaration introduces the name once. An assignment replaces its value without repeating `let`:

```javascript run
const sectionLabel = "History";
let returnedBooks = 4;
console.log(sectionLabel, returnedBooks);
returnedBooks = 9;
console.log(sectionLabel, returnedBooks);
```

Run prints `History 4`, then `History 9`. The declaration gives `returnedBooks` its starting value. The later `returnedBooks = 9` replaces that value; it does not add 9 to it. `sectionLabel` still holds `"History"` for both logs.

The first log records the earlier value. An assignment changes what later statements read, not what has already appeared in the Console. Each Run starts the program again.

Try moving `returnedBooks = 9;` above the first log. Both lines now show `History 9`, because both reads happen after the assignment. Restore the original order before starting the task. Where an update appears matters as much as the value it assigns.

Your starter supplies a fixed food label. Complete a number declaration and then change that number. Keep the assignment between the `initial number:` and `updated number:` logs so each checkpoint reads the intended value.

Edit `script.js`. Keep the supplied checkpoints, use Run to inspect the values, then Submit. The checks compare output; they do not prove which syntax you used.

## Your Tasks

1. Replace the initial `0` in `let favoriteNumber` with `5`.
2. Assign `8` to `favoriteNumber` below the initial log. Do not declare the name again.

After task 1 alone, both number checkpoints show `5`. Task 2 then changes only the later reads: `updated number: 8` and the supplied final line `tacos 8`. The earlier checkpoint should remain `initial number: 5`.
