---
title: "Assemble a shift availability report"
slug: audit-volunteer-shifts
order: 20
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Combine own-property lookup and an entry scan without changing the schedule."
seo_title: "Assemble a shift availability report | Introduction to JavaScript"
seo_description: "Combine own-property lookup and an entry scan without changing the schedule."
seo_keywords: "javascript, assemble a shift availability report, coding practice"
hints:
  - "Return an object whose values call `readAvailability(slots, requested)` and `lowShiftNames(slots, minimum)`."
---

The preceding helpers answered two questions separately: what value belongs to a requested key, and which keys have values below a minimum. A report can hold both answers in one object.

The starter supplies `readAvailability()` and `lowShiftNames()` using those earlier techniques. Read them before completing the new report helper. Return an object with explicit `available` and `needsHelp` properties. Use the helper parameters, not the outer sample schedule, so another schedule works too.

A missing shift returns `null`; a present zero stays zero. A count equal to the minimum is not low. Reporting should leave the schedule unchanged. The example demonstrates the object shape with ordinary supplied values.

```javascript run
const available = 0;
const needsHelp = ["morning"];
const report = { available: available, needsHelp: needsHelp };
console.log(report.available, report.needsHelp.join(", "));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `auditShifts(slots, requested, minimum)` to return `{ available, needsHelp }` using the two supplied helpers, without modifying `slots`.
