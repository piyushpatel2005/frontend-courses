---
title: "Convert numbers to text with String"
slug: converting-to-text
order: 9
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use String to create text without changing the original number."
seo_title: "JavaScript String conversion | Introduction to JavaScript"
seo_description: "Convert a number to text with String and inspect the original and converted types."
seo_keywords: javascript, String, text conversion
hints:
  - "Call `String(amount)` and store its returned value."
---

`Number()` turns numeric text into a number for calculation. `String()` converts a value to text for display or storage as text. Pass the original value inside the parentheses and store the result under a new name; the conversion does not change the original value.

```javascript run
const count = 12;
const countText = String(count);
console.log(countText, typeof countText);
console.log(count, typeof count);
```

Run prints `12 string`, then `12 number`. Both lines show the same digits, but their type labels differ. The converted string can be stored in a `const` just like any other value. Finish numeric calculations before converting their results to text, or a later `+` may join text instead of adding.

Try logging `countText + 1`, then `count + 1`. The first result is `121`; the second is `13`. You changed neither original value, but their types made the same `+` operator do different work.

## Your Task

1. In `script.js`, replace the temporary empty string assigned to `amountText` with `String(amount)`. Keep the supplied logs. They should show `text: 47 string` and `original: 47 number`.

Run to inspect the types, then Submit. The check verifies output rather than enforcing the conversion call.
