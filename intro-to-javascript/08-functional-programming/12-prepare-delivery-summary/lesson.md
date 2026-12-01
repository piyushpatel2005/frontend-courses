---
title: "Compose a delivery count and weight summary"
slug: "prepare-delivery-summary"
order: 12
language: "javascript"
runtime: "pyodide"
lesson_type: "coding"
summary: "Compose supplied transformations into a reusable parcel count and weight summary."
seo_title: "Compose a delivery count and weight summary | Introduction to JavaScript"
seo_description: "Compose supplied transformations into a reusable parcel count and weight summary."
seo_keywords: "javascript, prepare a delivery summary, coding practice"
hints: ["Pass function values such as `deliveredOnly`, not calls such as `deliveredOnly()`.", "The steps must accept records, then records, then an array of kilogram numbers."]
---

Use the previous lesson's `pipeSteps` to assemble a delivery report. The helper is supplied, along with three transformations, so you can concentrate on their order rather than rewriting familiar array methods.

Each input record has a `status` string and a nonnegative numeric `weightGrams`. `deliveredOnly` keeps exactly `"delivered"` records. `weightsInKg` turns records into numbers by dividing grams by 1000. `summarizeWeights` turns those numbers into `{ count, totalKg }`. Its count is the number of parcels, not their combined weight.

Follow the types: records → delivered records → kilogram values → summary object. If you summarize too early, a later array transformation cannot use that object. The example below has a different chain, a trimmed string followed by its length, but uses the same function-composition helper.

An empty delivery list, or one with no delivered records, must produce zero count and zero weight. The supplied helpers preserve the input. Return the summary object so another caller can format it; the probes handle display here. After this exercise, take the module quiz before moving to object methods and classes.

```javascript run
function pipeSteps(value, steps) {
  return steps.reduce((current, step) => step(current), value);
}
const result = pipeSteps(" parcel ", [
  (text) => text.trim(),
  (text) => text.length,
]);
console.log(result);
```

Edit the numbered TODOs in `script.js`. Keep the supplied probes in place. Run to inspect their results, then Submit. These output checks provide behavioral feedback; they cannot prove which technique you used.

A zero-weight delivered parcel still counts as one parcel. Count selected records separately from summing their kilogram values.

The separate string-to-length pipeline prints:

```text
6
```

The supplied delivery list should return `{ count: 2, totalKg: 3.5 }`. The in-transit parcel's 5000 grams must contribute neither a parcel nor any weight to this delivered-only summary.

## Your Tasks

1. Complete `summaryFor(deliveries)` by calling `pipeSteps` with the supplied `deliveredOnly`, `weightsInKg`, and `summarizeWeights` functions in the correct order. Return the resulting `{ count, totalKg }` object.
