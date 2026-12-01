---
title: "Filter and map an active register"
slug: "student-register"
order: 5
language: "javascript"
runtime: "pyodide"
lesson_type: "coding"
summary: "Practice a reusable, nonmutating filter-and-map pipeline that returns labels for active students."
seo_title: "Filter and map an active register | Introduction to JavaScript"
seo_description: "Practice a reusable, nonmutating filter-and-map pipeline that returns labels for active students."
seo_keywords: "javascript, build an active student register, coding practice"
hints: ["Select with `student.active`, then format each selected record.", "Return the array from `map`; the supplied probes handle display."]
---

Apply the pipeline and nonmutation rules to a student register. Each record has a `name`, a `course`, and a boolean `active` flag. Keep active students in their original order and return one `"Name: Course"` string per student.

The caller supplies the records, so use the function parameter rather than a fixed outer array. Return the labels, not their joined display text. That keeps the transformation useful when a caller needs the array for another operation.

The book example shows the same separation: select and transform first, then let the caller choose how to display the result. For an empty list or a list with no active students, the register should be an empty array. This is transfer practice; you do not need a new array method.

```javascript run
const books = [
  { title: "Atlas", ready: true },
  { title: "Drift", ready: false },
];
const readyTitles = books
  .filter((book) => book.ready)
  .map((book) => book.title);
console.log(readyTitles.join(", "));
```

Edit the numbered TODOs in `script.js`. Keep the supplied probes in place. Run to inspect their results, then Submit. These output checks provide behavioral feedback; they cannot prove which technique you used.

Returning an array preserves a useful choice for the caller: it can display one label, join all labels, or keep processing them. Joining inside the helper would remove that choice.

The selected book title in the example prints:

```text
Atlas
```

The supplied active records should yield `["Ari: JavaScript", "Chen: JavaScript"]`. Bea is excluded because her flag is false, not because her course differs.

## Your Tasks

1. Complete `activeRegister(records)` using `filter` followed by `map`. Return active students as `"Name: Course"` strings in input order, without modifying any records.
