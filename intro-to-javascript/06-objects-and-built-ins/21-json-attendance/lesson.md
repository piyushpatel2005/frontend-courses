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
const visits = JSON.parse(
  '[{"topic":"Audio"},{"topic":"Lights"},{"topic":"Audio"}]',
);
const counts = new Map();
for (const visit of visits) {
  counts.set(visit.topic, (counts.get(visit.topic) ?? 0) + 1);
}
console.log(counts.get("Audio"), counts.get("Lights"));
```

The output is `2 1`: two Audio visits and one Lights visit. A Set alone would only tell you which topics occurred, not how many visits each received. Keep the supplied input snapshots and empty-list check. Complete the counting helper, Run, then Submit.

The `Topic counts` fields should be `true|2|1|2|true|0|true`: a Map, counts for A and B, two keys, an empty Map for no visits, and preserved input. A repeated topic updates its count without creating another Map key.

## Your Tasks

1. Complete `countTopics(visits)` to return a new Map of topic counts, including an empty Map for an empty array.
