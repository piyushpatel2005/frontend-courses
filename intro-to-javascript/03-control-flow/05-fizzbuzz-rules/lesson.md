---
title: "Remainders and divisibility"
slug: fizzbuzz-rules
order: 5
language: javascript
runtime: pyodide
lesson_type: coding
hints:
  - "`count % 6 === 0` checks for complete groups of six."
summary: "Test a combined divisibility rule before its individual cases."
seo_title: "JavaScript Remainder Operator and Divisibility Checks"
seo_description: "Test a combined divisibility rule before its individual cases."
seo_keywords: javascript, remainder operator, divisibility, combined conditions
---


Before you classify many numbers, classify one shipment count. `%` gives the remainder after division: `12 % 4` is `0`, so 12 is divisible by 4. Here `%` does not mean a percentage. `=== 0` checks whether that remainder is exactly zero. Check the combined case before either single case; otherwise a number divisible by both would stop at the first matching branch.

```javascript run
const cartons = 12;
if (cartons % 12 === 0) {
  console.log("Pack in fours and threes");
} else if (cartons % 4 === 0) {
  console.log("Pack in fours");
} else if (cartons % 3 === 0) {
  console.log("Pack in threes");
} else {
  console.log("Pack individually");
}
```

The first block prints `Pack in fours and threes`. Twelve can be divided into complete groups of either four or three, so the combined rule must be checked first. Predict the result for 8 cartons, then run this separate comparison:

```javascript run
const cartons = 8;
if (cartons % 12 === 0) {
  console.log("Pack in fours and threes");
} else if (cartons % 4 === 0) {
  console.log("Pack in fours");
} else if (cartons % 3 === 0) {
  console.log("Pack in threes");
} else {
  console.log("Pack individually");
}
```

The second block prints `Pack in fours`. Eight is not divisible by twelve, but it is divisible by four; the later branches are skipped after that match.

## Your Task

The editor supplies a function and two calls: 18 items fill groups of six exactly, while 20 leave two items over. The inputs are positive whole numbers.

1. In `script.js`, replace the temporary `undefined` return in `hasCompleteGroups(count)` with a remainder comparison that returns whether `count` is divisible by 6. Keep the supplied logs; they should print `groups: true,false`.

Run to compare the exact and leftover cases, then Submit. The check verifies output rather than the operator used. In the next lesson, apply the combined-case-first rule to FizzBuzz; no loop is required yet.
