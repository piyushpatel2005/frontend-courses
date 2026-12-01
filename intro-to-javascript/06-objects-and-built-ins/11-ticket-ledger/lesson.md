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

The output is `9007199254740995 15`. Only the count is converted; the displayed identifier remains exact. Keep the probes for a fractional price, zero count and zero price. Replace the temporary return in `calculateTotal`, Run, then Submit.

The `Totals` fields should be `58.5|15|0|0|number`. The final field checks the returned type. Do not convert the price to BigInt: the exercise deliberately allows fractional prices, while BigInt represents integers only.

## Your Tasks

1. Complete `calculateTotal(ticketCount, price)` to convert the small BigInt count to Number and multiply it by the supplied Number price.
