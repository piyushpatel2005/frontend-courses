---
title: "Change string case"
slug: string-methods
order: 1
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Return uppercase or lowercase text without changing the original string."
seo_title: "Change string case | Introduction to JavaScript"
seo_description: "Return uppercase or lowercase text without changing the original string."
seo_keywords: "javascript, change string case, coding practice"
hints:
  - "Return `[text.toUpperCase(), text.toLowerCase()]`."
---

Modules let you organize code across files. This section returns to small single-file helpers and examines the text those helpers process.

A string method returns a result; it does not edit the original string. `toUpperCase()` returns uppercase text and `toLowerCase()` returns lowercase text. Both methods take no arguments. Store or return their result when you need it.

The example prints the new text and then the unchanged original. These methods follow Unicode case mappings; not every character has a case, and a conversion need not preserve the original length. The exercise uses ordinary Latin letters, spaces and digits.

```javascript run
const trail = "River Loop 2";
console.log(trail.toUpperCase());
console.log(trail.toLowerCase());
console.log(trail);
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `caseVersions(text)` to return `[uppercaseText, lowercaseText]` using the two case-conversion methods.
