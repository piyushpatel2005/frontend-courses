---
title: "Read UTC date parts"
slug: date-basics
order: 17
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Create a Date from a fixed timestamp and read its UTC calendar components."
seo_title: "Read UTC date parts | Introduction to JavaScript"
seo_description: "Create a Date from a fixed timestamp and read its UTC calendar components."
seo_keywords: "javascript, read utc date parts, coding practice"
hints:
  - "Create `new Date(timestamp)` inside the helper."
  - "Use `getUTCMonth() + 1`, not `getMonth()`."
---

A `Date` represents an instant in time. `new Date(timestamp)` creates one from an explicit timestamp such as `"2025-11-03T00:00:00Z"`: `T` separates the date and time, and `Z` means UTC. UTC gives a shared reference independent of the computer's local timezone.

`getUTCFullYear()` reads the year. `getUTCMonth()` returns a zero-based month, from January `0` to December `11`; add one for a calendar month. `getUTCDate()` returns the day of the month, starting at `1`. It is not the day-of-week getter.

Use the UTC getters together. Local getters such as `getFullYear()` can describe a different date near midnight. `new Date()` with no argument reads the current time, so it would not produce a stable exercise result. The exercise supplies valid UTC timestamps and asks for numbers, not locale-dependent formatted text.

```javascript run
const delivery = new Date("2025-11-03T00:00:00Z");
console.log(delivery.getUTCFullYear());
console.log(delivery.getUTCMonth() + 1, delivery.getUTCDate());
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `utcParts(timestamp)` to return `[year, month, day]` using UTC getters, with a one-based calendar month.
