---
title: "Trim surrounding whitespace"
slug: trim-whitespace
order: 4
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use trim to clean the edges of a string while preserving internal spaces."
seo_title: "Trim surrounding whitespace | Introduction to JavaScript"
seo_description: "Use trim to clean the edges of a string while preserving internal spaces."
seo_keywords: "javascript, remove surrounding whitespace, coding practice"
hints:
  - "Return `name.trim()`."
---

Case conversion changes letters; it does not remove accidental whitespace. `text.trim()` returns text with whitespace removed from both ends. It leaves spaces inside the text unchanged.

Whitespace includes ordinary spaces, tabs and line breaks. In a JavaScript quoted string, `\n` represents a line break and `\t` represents a tab. Trimming an all-whitespace string produces `""`. The original string remains unchanged.

The example wraps the returned text in brackets so you can see where it starts and ends. In the next lesson, a cleaned value will be inserted into a multiline message.

```javascript run
const name = "  Jo Lee \n";
console.log(`[${name.trim()}]`);
console.log(name.length > name.trim().length);
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

Compare the spaces at the edges with the space between Jo and Lee. Only the edges are cleanup targets; deleting all spaces would change the name itself.

The brackets make the cleaned edges visible:

```text
[Jo Lee]
true
```

The probe expects `cleanName("A  B")` to keep both internal spaces, while an input made entirely of whitespace becomes `""`. These are two different outcomes of the same edge-cleanup rule.

## Your Tasks

1. Complete `cleanName(name)` to return the name without surrounding whitespace, preserving spaces between its words.
