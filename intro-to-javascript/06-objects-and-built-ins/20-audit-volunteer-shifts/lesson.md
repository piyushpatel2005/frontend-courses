---
title: "Combine object lookup and filtering"
slug: audit-volunteer-shifts
order: 20
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Combine own-property lookup and an entry scan without changing the schedule."
seo_title: "JavaScript Objects: Combine Own-Key Lookup and Entry Filtering"
seo_description: "Combine own-property lookup and an entry scan without changing the schedule."
seo_keywords: "javascript, Object.hasOwn, Object.entries, filtering keys, object report"
hints:
  - "Return an object whose values call `readAvailability(slots, requested)` and `lowShiftNames(slots, minimum)`."
---

The preceding helpers answered two questions separately: what value belongs to a requested key, and which keys have values below a minimum. A report can hold both answers in one object.

Each schedule property names a shift; its numeric value is the number of available volunteers for that shift. `minimum` is the desired count per shift, not a total for the schedule. `available` is a number or `null`, while `needsHelp` is an array of shift-name strings.

The starter supplies `readAvailability()` and `lowShiftNames()` using those earlier techniques. Read them before completing the new report helper. Return an object with explicit `available` and `needsHelp` properties. Use the helper parameters, not the outer sample schedule, so another schedule works too.

A missing shift returns `null`; a present zero stays zero. A count equal to the minimum is not low. Reporting should leave the schedule unchanged. The example demonstrates the object shape with ordinary supplied values.

```javascript run
const available = 0;
const needsHelp = ["morning"];
const report = { available: available, needsHelp: needsHelp };
console.log(report.available, report.needsHelp.join(", "));
```

The example prints `0 morning`. Zero is still an available count, not a missing request. The two earlier helpers are supplied setup, not tasks to redo. Complete only the report function, keep the supplied schedules, Run, then Submit. Output checks cannot prove that you called the helpers.

The checked fields are `0|morning,night|null|morning|null|0|true`. They cover a present zero, two different minimums, an absent or inherited request, an empty report list, and an unchanged schedule. The requested shift and the low-count scan answer independent questions.

## Your Tasks

1. Complete `auditShifts(slots, requested, minimum)` to return an object with `available` and `needsHelp` properties using the two supplied helpers, without modifying `slots`. Write explicit key-value pairs in that object.
