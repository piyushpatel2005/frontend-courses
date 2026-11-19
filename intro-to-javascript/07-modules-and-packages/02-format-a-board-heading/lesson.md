---
title: Format a board heading
slug: format-a-board-heading
order: 2
language: javascript
lesson_type: coding
runtime: esm
esm:
  entry: src/main.js
  html: index.html
  test_entry: src/main.test.js
summary: "Use a default function export alongside a named value."
seo_title: "Format a board heading | Introduction to JavaScript"
seo_description: "Use a default function export alongside a named value."
seo_keywords: [javascript default exports, named imports, module functions]
hints:
  - "Use a template literal in the returned string."
  - "The default import is `formatHeading` without braces."
---

The named label export now works. A module can also have one default export. Named imports keep braces and match export names; a default import has no braces and may use a local name of your choice.

Define a default function with `export default function formatHeading(label) { ... }`. Import it alongside the existing named label:

```javascript
import formatHeading, { eventLabel } from "./labels.js";
```

The function receives a label and returns text, just like the functions you already know. Its location in a separate file does not change how parameters or return values work. In another module, a default function might return `Notice: ${label}`; this exercise uses `Upcoming: ${label}`.

The starter preserves the named export and the previous visible `Next: Garden meetup` result. Its default function currently returns the input unchanged. Replace that body, then use the function in the entry file. The supplied `display()` function is unchanged preview wiring, not a new DOM requirement. Task 2 depends on the formatter from task 1.

## Your Tasks

1. Complete the default-exported `formatHeading(label)` in `src/labels.js` to return `Upcoming: ${label}`.
2. Import the default formatter in `src/main.js` alongside `eventLabel`, then pass `formatHeading(eventLabel)` to `display()`. This depends on task 1.
