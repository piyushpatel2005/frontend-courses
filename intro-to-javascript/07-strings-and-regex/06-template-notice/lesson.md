---
title: "Format a reminder"
slug: template-notice
order: 6
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Return a message built from cleaned and unchanged input values."
seo_title: "Format a reminder | Introduction to JavaScript"
seo_description: "Return a message built from cleaned and unchanged input values."
seo_keywords: "javascript, format a reminder, coding practice"
hints:
  - "Use `${reader.trim()}` but insert `book` and `deadline` unchanged."
---

A reminder combines a recipient, an item title, and a deadline. Only the recipient needs edge cleanup; the other values should retain their supplied text. This is a transfer exercise using trim and interpolation, not another introduction to template syntax.

The helper returns the message. The caller decides whether to log it or use it in a list. Keeping that boundary makes the formatter reusable and avoids accidental extra output.

Follow the exact wording in the task. The example uses a different message so you can compare the shape without copying the exercise answer.

```javascript run
function collectionNotice(name, title) {
  return `${name.trim()}: ${title} is available.`;
}
console.log(collectionNotice(" Eva ", "Field Notes"));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `holdReminder(reader, book, deadline)` to return `Hi READER, BOOK is ready. Pick it up by DEADLINE.` Trim only the reader.
