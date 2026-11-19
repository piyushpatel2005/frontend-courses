---
title: "Expense Precedence"
slug: expense-precedence
order: 5
language: javascript
runtime: pyodide
lesson_type: coding
hints:
  - "Group the repeated charges with parentheses before multiplying by `nights`."
summary: "Convert text prices and separate repeated charges from a one-time fee."
seo_title: Group and Convert Expense Inputs | JavaScript Console Practice
seo_description: "Convert text prices and separate repeated charges from a one-time fee."
seo_keywords: javascript expense total, Number conversion, operator precedence
---


The travel desk sends prices as strings. Adding raw text can join digits rather than calculate a bill. Run the faulty version first:

```javascript run
const nightlyRate = "40";
const cleaningPerNight = "5";
console.log("raw add:", nightlyRate + cleaningPerNight);
```

`405` is concatenated text, not a price. Convert **each** input, then group the per-night charges before multiplying. Add the one-time booking fee afterwards:

```javascript run
const nightlyRate = Number("40");
const cleaningPerNight = Number("5");
const nights = 2;
const bookingFee = Number("3");
const total = (nightlyRate + cleaningPerNight) * nights + bookingFee;
console.log("nightly:", nightlyRate + cleaningPerNight);
console.log("total:", total);
```

The parentheses make the two per-night charges a single amount before multiplication. Without them, only cleaning is multiplied. The booking fee stays outside the grouped product because it is paid once.

## Your Task

The editor contains a different booking: three nights at 32 per night, cleaning at 4 per night, and one booking fee of 5. All conversions are supplied.

1. In `script.js`, replace the `total` calculation with a grouped expression that multiplies both per-night charges by `nights`, then adds `bookingFee` once. Keep the supplied log; it should print `total: 113`.

Run to inspect the total, then Submit. The output check cannot enforce the use of parentheses. The next exercise applies the same cost model to an event.
