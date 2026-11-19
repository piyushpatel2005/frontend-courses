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

`returnedBooks = 9` means store 9 under that existing name. It does not add 9. The first log still records the earlier value; later assignments do not rewrite Console history. Each Run starts the program again.

Your starter supplies a fixed food label. Complete a number declaration and then change that number. Keep the update below the initial checkpoint.

Edit `script.js`. Keep the supplied checkpoints, use Run to inspect the values, then Submit. The checks compare output; they do not prove which syntax you used.

## Your Tasks

1. Replace the initial `0` in `let favoriteNumber` with `5`.
2. Assign `8` to `favoriteNumber` below the initial log. Do not declare the name again.
