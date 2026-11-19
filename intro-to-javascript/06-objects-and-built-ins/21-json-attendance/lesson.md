---
title: "Count records by key"
slug: json-attendance
order: 21
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Accumulate repeated record counts in a Map using a nullish starting value."
seo_title: "Count records by key | Introduction to JavaScript"
seo_description: "Accumulate repeated record counts in a Map using a nullish starting value."
seo_keywords: "javascript, count records by key, coding practice"
hints:
  - "Start `const counts = new Map()`."
  - "Update with `(counts.get(visit.topic) ?? 0) + 1`."
---

A Map can store a count that changes as you read records. Each visit below has a `topic` field. Repeated visits should increase that topic's count, rather than merely record whether the topic exists.

Start with an empty Map. For each visit, read the old count with `get(visit.topic)`. A new topic returns `undefined`; `?? 0` supplies the starting zero. Add one, then write the count back with `set()`. A `for...of` loop over an empty array naturally leaves the Map empty.

The example begins with valid JSON text, then applies the counting loop to the parsed records. The exercise helper receives the array directly. Count records, not distinct people: two visits from the same person are still two visits. Do not change the supplied records.

```javascript run
const visits = JSON.parse('[{"topic":"Audio"},{"topic":"Lights"},{"topic":"Audio"}]');
const counts = new Map();
for (const visit of visits) {
  counts.set(visit.topic, (counts.get(visit.topic) ?? 0) + 1);
}
console.log(counts.get("Audio"), counts.get("Lights"));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `countTopics(visits)` to return a new Map of topic counts, including an empty Map for an empty array.
