---
title: "Collect pattern matches"
slug: extract-digit-sequences
order: 9
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use match with a global regular expression and handle its null result."
seo_title: "Collect pattern matches | Introduction to JavaScript"
seo_description: "Use match with a global regular expression and handle its null result."
seo_keywords: "javascript, collect pattern matches, coding practice"
hints:
  - "Use `text.match(/\\d+/g) ?? []`."
---

`test()` answers yes or no. `text.match(pattern)` can return the matching text. With the `g` flag, it returns an array containing every match, or `null` if there are none.

The pattern `/\d+/g` finds digit sequences. `\d` means one digit and `+` means one or more of the preceding item. The global `g` flag asks for all matches instead of stopping after the first. Since no matches means `null`, the already-familiar `?? []` can return an empty array instead.

The results are strings, not converted numbers: leading zeros stay intact. Signs and decimal points are not part of this pattern, so `"-2.5"` contains the separate matches `"2"` and `"5"`. This helper extracts digit sequences; it is not a general numeric parser.

```javascript run
const text = "Shelf A007, box 42";
console.log(text.match(/\d+/g).join(","));
console.log("none".match(/\d+/g));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `extractNumbers(text)` to return all digit-sequence strings using `/\d+/g`, or an empty array when none occur.
