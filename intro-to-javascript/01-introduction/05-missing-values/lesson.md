---
title: "Missing Values"
slug: missing-values
order: 5
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Distinguish an absent value from a deliberately empty selection."
seo_title: "JavaScript Missing Values: undefined and null"
seo_description: "Recognize undefined and null, distinguish them from text, and represent an empty selection."
seo_keywords: [javascript, undefined, "null", missing values]
hints:
  - 'Use `null` without quotes for the empty selection.'
  - 'The string `"null"` contains text; it is not the value `null`.'
---

A value can be missing without being zero or empty text. JavaScript has two values you will encounter for this situation: `undefined` and `null`.

`undefined` commonly means no value was supplied. `null` is a value you deliberately choose to represent no selection or no result. Neither is a string.

```javascript run
const missingNote = undefined;
const selectedLocker = null;
console.log(missingNote);
console.log(selectedLocker);
console.log(typeof missingNote);
console.log(typeof selectedLocker);
```

Here the note is absent and no locker is selected. The first two logs print those values. The last two inspect their types. `typeof undefined` gives the string `"undefined"`. For historical reasons, `typeof null` gives `"object"`. This is a quirk of `typeof`, not a sign that `null` contains an object you can use.

Do not substitute `0`, `false`, or `""` automatically. Those can be real data: zero remaining places, a false yes-or-no answer, or text with no characters. Your program decides what a missing value means for the particular field.

## Your task

The starter has a placeholder for a seat selection. Its supplied check uses `===`, which asks whether two values are strictly equal, without changing their types. It prints `true` only when the value is actually `null`, rather than the string `"null"`. You will write comparisons yourself in the operators module.

1. In `script.js`, replace `"pending"` with `null` as the value of `noSeat`. Keep the supplied check unchanged.
