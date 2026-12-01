---
title: "Inspect multiple value types with typeof"
slug: inspect-queue-report
order: 7
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Apply typeof to supplied queue, seat, and gate values without changing them."
seo_title: "Practice JavaScript typeof with Strings, Numbers, and Booleans"
seo_description: "Practice reading the types of supplied string, number, and boolean fields and reporting each in the Console."
seo_keywords: javascript, typeof, console inspection, data types
hints:
  - 'Replace the empty string assigned to `queueType` with `typeof queueCount`.'
  - 'Use the same `typeof` pattern with `openSeats` and `gateOpen`.'
---

You can name values, inspect their types, and print labeled results. Combine those skills to inspect a small queue report.

The supplied fields represent a queue count received as text, a number of open seats, and a boolean indicating whether a gate is open. The counts look numeric, but only one is stored as a number. Inspect the fields as they are; converting them is a separate job.

Here is the inspection pattern with a different field:

```javascript run
const lightsOn = false;
const lightsType = typeof lightsOn;
console.log("lights:", lightsOn, lightsType);
```

Run prints `lights: false boolean`. The declaration stores a type label, and the log pairs it with the original value. Reading the type has not changed `false` into text. If you quote it as `"false"` instead, the line becomes `lights: false string`. The visible word alone cannot tell you which value was supplied.

## Your tasks

In `script.js`, leave `queueCount`, `openSeats`, and `gateOpen` unchanged. Replace the empty string at each numbered edit site with a `typeof` expression. The supplied logs already print each field and its type label.

1. Derive `queueType` from `queueCount`; the queue line should be `queue: 18 string`.
2. Derive `seatsType` from `openSeats`; the seats line should be `seats: 6 number`.
3. Derive `gateType` from `gateOpen`; the gate line should be `gate: true boolean`.

Run after the first change: only the queue line should have a type label. The other two lines still print their original values, followed by the empty placeholders. Submit can check each field before you finish the others.
