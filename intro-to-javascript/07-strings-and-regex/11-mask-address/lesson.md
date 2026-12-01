---
title: "Repeat characters for display masking"
slug: mask-address
order: 11
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use repeat to replace all but the first character of an address local part."
seo_title: "Repeat characters for display masking | Introduction to JavaScript"
seo_description: "Use repeat to replace all but the first character of an address local part."
seo_keywords: "javascript, repeat a masking character, coding practice"
hints:
  - "Use `\"*\".repeat(local.length - 1)`."
---

`text.repeat(count)` returns that text repeated `count` times. Repeating zero times returns `""`. For this exercise the count is a nonnegative integer; negative counts are invalid.

To partially hide a local part, keep its first position and replace the remaining positions with asterisks. `local.length - 1` gives the number of hidden positions. A one-letter local part needs zero asterisks.

Use the `split("@")` and array-destructuring pattern from the preceding lesson to keep the domain unchanged. Inputs contain exactly one `@`, a nonempty local part, and ordinary Latin characters. This is display masking, not encryption or a guarantee that an address cannot be identified.

```javascript run
const word = "desk";
console.log(word[0] + "*".repeat(word.length - 1));
console.log("[" + "*".repeat(0) + "]");
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

For a one-letter local part there is nothing left to hide after its first character. Zero repetitions are a valid result, not an error to replace with an asterisk.

The example hides three positions, then repeats zero times:

```text
d***
[]
```

The probe expects `"alice@example.test"` to become `"a****@example.test"`. An address with the one-letter local part `"a"` remains `"a@b.test"`; the domain is never masked.

## Your Tasks

1. Complete `maskEmail(email)` to keep the first local-part character, replace its remaining characters with `*`, and preserve `@` plus the domain.
