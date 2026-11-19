---
title: "Split text into parts"
slug: split-text
order: 10
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use a string separator to turn text into an array of parts."
seo_title: "Split text into parts | Introduction to JavaScript"
seo_description: "Use a string separator to turn text into an array of parts."
seo_keywords: "javascript, split text into parts, coding practice"
hints:
  - "Use `const [local, domain] = email.split(\"@\");`."
  - "Return the two named fields explicitly."
---

`join()` combines an array into text. `text.split(separator)` divides text into an array wherever the separator occurs. The separator itself is not included in the parts.

If the separator is absent, the result contains the whole string as one item. Adjacent separators produce empty parts. Leading and trailing separators also leave empty parts. Splitting an empty string on a nonempty separator returns an array containing one empty string, not an empty array.

The example uses commas. The exercise splits an address at `"@"`, then uses familiar array destructuring to name the two parts. Its input contract supplies exactly one `@` and nonempty local and domain parts; splitting is not validation.

```javascript run
console.log(JSON.stringify("red,blue".split(",")));
console.log(JSON.stringify("red,,blue,".split(",")));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `addressParts(email)` to split at `"@"` and return `{ local, domain }` with the two parts.
