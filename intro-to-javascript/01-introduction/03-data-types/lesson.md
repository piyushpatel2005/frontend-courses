---
title: "Strings, Numbers, and Booleans"
slug: data-types
order: 3
language: javascript
lesson_type: coding
runtime: pyodide
validationRules: []
hints:
  - 'Use quotes for `"Mia"`, but not for the number `14`.'
  - 'The boolean `true` has no quotes; `"true"` is text.'
summary: "Represent text, quantities, and yes-or-no facts with different value types."
seo_title: "JavaScript Strings, Numbers, and Booleans"
seo_description: "Choose string, number, and boolean values for a small record and see why quotes change the type."
seo_keywords: javascript, data types, string, number, boolean
---

A named value can hold more than text. A person's name, their age, and whether they are a student represent different kinds of information. The kind of a value is its **type**.

- A **string** holds text between matching quotes: `"Nori"`.
- A **number** represents a numeric value without quotes: `2` or `2.5`.
- A **boolean** represents a yes-or-no fact using exactly `true` or `false`, without quotes.

```javascript run
const petName = "Nori";
const petAge = 2;
const isAdopted = false;
console.log(petName);
console.log(petAge);
console.log(isAdopted);
```

Each print statement adds a line in program order. `false` is a value, not an error or a missing answer. Here it records that the pet is not adopted.

Quotes change what a value means. `14` is a number, while `"14"` is a string containing two digits. Likewise, `true` is a boolean and `"true"` is text. Their printed characters can look identical, so the starter includes a type label with each value.

The supplied logs use `typeof` to obtain that label and commas to print several pieces on one line. You will write a `typeof` expression in the next lesson. For now, keep these logs and focus on the values in the declarations.

## Your tasks

Replace the placeholder after `=` for each named value in `script.js`. Each task checks one field, so you can Run and Submit after each change.

1. Set `studentName` to the string `"Mia"`.
2. Set `studentAge` to the number `14`.
3. Set `isStudent` to the boolean `true`.
