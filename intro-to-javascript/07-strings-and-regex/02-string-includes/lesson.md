---
title: "Find substrings with includes"
slug: string-includes
order: 2
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use string includes to test for a case-sensitive substring."
seo_title: "Find substrings with includes | Introduction to JavaScript"
seo_description: "Use string includes to test for a case-sensitive substring."
seo_keywords: "javascript, find a substring, coding practice"
hints:
  - "Return `text.includes(search)`."
---

Array `includes()` checks for an item. String `includes(search)` instead asks whether a sequence of characters appears anywhere inside text. Its result is a boolean.

The search is case-sensitive. It does not recognize word boundaries: `"bookcase".includes("case")` is true even though `case` is only part of a word. An empty search string matches, including inside empty text. A search longer than the text cannot match.

The example keeps its original case. If a requirement calls for case-insensitive matching, normalize both strings before searching; this exercise deliberately asks for exact case.

```javascript run
const notice = "Pickup at noon";
console.log(notice.includes("noon"));
console.log(notice.includes("Noon"));
console.log(notice.includes("up"));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

Read a substring result literally: finding `case` inside `bookcase` says nothing about whether it is a separate word. Do not lowercase either argument when the task asks for exact case.

The three searches in the example print:

```text
true
false
true
```

The supplied probe includes an empty search: `containsText("abc", "")` should return `true`. Do not add a rule that rejects an empty search just because it looks unhelpful.

## Your Tasks

1. Complete `containsText(text, search)` to return whether `text` includes the exact substring `search`.
