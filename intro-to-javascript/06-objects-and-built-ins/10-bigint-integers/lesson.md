---
title: "Keep large integers exact"
slug: bigint-integers
order: 10
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Create and increment BigInt identifiers without Number precision loss."
seo_title: "Keep large integers exact | Introduction to JavaScript"
seo_description: "Create and increment BigInt identifiers without Number precision loss."
seo_keywords: "javascript, keep large integers exact, coding practice"
hints:
  - "Use `BigInt(integerText)`, not `BigInt(Number(integerText))`."
  - "The increment must be `1n`."
---

Finite does not mean exact. Number uses floating-point storage: it cannot represent every decimal fraction exactly, and beyond `Number.MAX_SAFE_INTEGER` (`9007199254740991`) it cannot distinguish every adjacent integer. The safe range extends down to `Number.MIN_SAFE_INTEGER`.

A BigInt represents a whole integer without that fixed safe-integer boundary. Append `n` to an integer literal, or use `BigInt(integerText)` to convert text directly. Do not convert a large identifier to Number first: lost digits cannot be recovered afterward.

BigInt arithmetic needs BigInt operands: use `1n`, not `1`, when incrementing. BigInt does not represent fractions. Converting a large BigInt back to Number may lose precision. Template interpolation and `String()` display the digits without the source `n` suffix. Inputs here are valid integer strings, so conversion-error handling is not needed yet.

```javascript run
const recordId = BigInt("9007199254740995");
console.log(typeof recordId);
console.log(String(recordId + 1n));
```

The lines are `bigint` and `9007199254740996`. That second line displays digits, not the source-code `n` suffix. Keep the large, zero and negative identifier probes; edit only `nextId`, Run, then Submit. The supplied type check also distinguishes returning a BigInt from returning its display string.

The exercise line should be `Next IDs: bigint|9007199254740994|9007199254740995|1|-1`. Its first field is the return type; the remaining fields are incremented values. Returning `String(result)` would keep the digits but fail the required BigInt type.

## Your Tasks

1. Complete `nextId(integerText)` to convert the string directly to BigInt, add `1n`, and return the BigInt result.
