---
title: "Calculate totals from small BigInt counts"
slug: ticket-ledger
order: 11
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Convert a small BigInt count deliberately before multiplying by a Number price."
seo_title: "Calculate totals from small BigInt counts | Introduction to JavaScript"
seo_description: "Convert a small BigInt count deliberately before multiplying by a Number price."
seo_keywords: "javascript, calculate totals from small bigint counts, coding practice"
hints:
  - "Use `Number(ticketCount) * price`."
---

A large identifier and a small count can both be BigInts, but they serve different purposes. Keep the identifier exact. Convert only the small count when multiplying by a Number unit price.

`Number(count)` is safe for the small nonnegative whole counts supplied here. Do not generalize it to an arbitrarily large BigInt. The chosen prices make a simple arithmetic exercise; Number arithmetic is not a general method for exact financial calculations. The new capability is choosing the numeric boundary deliberately, rather than mixing types in one multiplication.

```javascript run
const crateId = 9007199254740995n;
const count = 2n;
console.log(String(crateId), Number(count) * 7.5);
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `calculateTotal(ticketCount, price)` to convert the small BigInt count to Number and multiply it by the supplied Number price.
