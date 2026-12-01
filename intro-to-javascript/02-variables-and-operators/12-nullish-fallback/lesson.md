---
title: "Nullish coalescing and fallback values"
slug: nullish-fallback
order: 12
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use nullish coalescing to replace missing values without replacing zero."
seo_title: "JavaScript nullish coalescing | Introduction to JavaScript"
seo_description: "Use the ?? operator to provide a fallback for null and undefined while preserving valid zero values."
seo_keywords: javascript, nullish coalescing, fallback, null, undefined
hints:
  - "`value ?? fallback` uses the fallback only for `null` or `undefined`."
---

`null` and `undefined` represent missing values. Zero, `false`, and empty text can be deliberate values, even though Boolean conversion treats them as falsy.

The **nullish coalescing operator**, `??`, selects a fallback only when the value on its left is `null` or `undefined`. Otherwise, it produces that left-hand value. It does not change the original value. The two values an operator works with are called its **operands**.

```javascript run
const savedCount = null;
const displayedCount = savedCount ?? 4;
console.log("missing:", displayedCount);
console.log("zero:", 0 ?? 4);
console.log("false:", false ?? true);
```

Run prints `missing: 4`, `zero: 0`, and `false: false`. The missing count uses the fallback. The zero and false values survive unchanged. The right-hand expression is evaluated only when the fallback is needed. For now, use simple values on both sides so the choice is easy to trace.

Change `savedCount` to `undefined` and Run: the first line is still `missing: 4`. Change it to `0` instead, and that line becomes `missing: 0`; the label is unchanged, but the chosen value is now the supplied zero. `??` makes its choice from the value, not from the label you print beside it.

## Your Tasks

Keep the supplied inputs and logs in `script.js`. Replace each temporary `null` result with a `??` expression.

1. Set `missingResult` from `missingCount`, using `10` as the fallback. The checkpoint should print `missing: 10`.
2. Set `zeroResult` from `zeroCount`, also using `10` as the fallback. The checkpoint should print `zero: 0`.

The tasks are independent. Run to compare a missing count with an actual zero, then Submit. The checks verify output, not the operator used. Take the module quiz before moving on to comparisons and decisions.
