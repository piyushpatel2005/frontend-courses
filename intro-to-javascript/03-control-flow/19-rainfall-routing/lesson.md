---
title: "Count values that meet a threshold"
slug: rainfall-routing
order: 19
language: javascript
runtime: pyodide
lesson_type: coding
hints:
  - "Use `>=` so a reading exactly at the threshold counts."
summary: "Compare two rainfall thresholds while keeping the readings unchanged."
seo_title: "Count JavaScript Array Values with a Loop and Condition"
seo_description: "Compare two rainfall thresholds while keeping the readings unchanged."
seo_keywords: [javascript, rainfall threshold, loop, count]
---


A weather desk receives daily rainfall readings. Trace a **loop plus a branch**: every reading is visited once, but only days at or above the warning threshold add to the alert count.

```javascript run
const rainMm = [4, 18, 0, 23, 12];
let alertDays = 0;

for (const mm of rainMm) {
  if (mm >= 15) {
    alertDays += 1;
    console.log(`Alert: ${mm} mm`);
  } else {
    console.log(`Normal: ${mm} mm`);
  }
}
console.log(`Alert days: ${alertDays}`);
```

The first block prints one line for each reading and finishes with `Alert days: 2`. Only 18 and 23 meet the threshold. This second example raises the threshold to 20; predict which reading changes category:

```javascript run
const rainMm = [4, 18, 0, 23, 12];
let alertDays = 0;
for (const mm of rainMm) {
  if (mm >= 20) {
    alertDays += 1;
    console.log(`Alert: ${mm} mm`);
  } else {
    console.log(`Normal: ${mm} mm`);
  }
}
console.log(`Alert days: ${alertDays}`);
```

The second block finishes with `Alert days: 1`. The 18 mm reading changes from Alert to Normal; 23 mm still qualifies. `alertDays` starts outside the loop so its value survives each iteration; the `if` chooses which message to log.

## Your Task

The editor supplies a loop and a counter inside `countAlerts(readings, threshold)`. Readings are nonnegative millimeter amounts. Each call gets its own counter.

1. Replace TODO 1 with an `if` statement that adds one to `count` only when `mm >= threshold`. Keep the supplied return and probes. They should print `alerts: 2,1,0` for two thresholds and an empty list.

Run to check the boundary and empty cases, then Submit. Output checks do not enforce the branch syntax. The next lesson applies the same counting pattern to scores.
