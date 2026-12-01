---
title: "Return multiline template literals"
slug: template-literals
order: 5
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Keep a line break inside a template literal when formatting two lines."
seo_title: "Return multiline template literals | Introduction to JavaScript"
seo_description: "Keep a line break inside a template literal when formatting two lines."
seo_keywords: "javascript, build a multiline template, coding practice"
hints:
  - "Use backticks with a real line break between the two labels."
  - "Insert `${name.trim()}` on the first line."
---

You already use template literals and `${expression}` to insert values. Backticks can also contain a real line break: that break becomes part of the returned string. Ordinary quoted strings can use `\n` for the same character.

The example returns two lines, then logs the returned string once. Its indentation matters: spaces inside the backticks are part of the output. Put the second line at its intended starting column.

For the exercise, trim the name before inserting it. Keep the seat text as provided. The supplied check uses JSON display formatting so the line break is visible as `\n` in one check line; your helper must return a real newline, not the two literal characters backslash and n.

```javascript run
function trailSign(place, distance) {
  return `Trail: ${place}
Distance: ${distance} km`;
}
console.log(trailSign("Cove", 3));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

A newline is part of a string value, not a second return. The caller can print the whole returned message with one console call.

The single console call in the example prints two lines:

```text
Trail: Cove
Distance: 3 km
```

For `guestSign(" Lee ", "C4")`, return two lines: `Guest: Lee` and `Seat: C4`. The supplied JSON probe shows the newline as `\n` on one check line; that display is not asking you to return a backslash character.

## Your Tasks

1. Complete `guestSign(name, seat)` to return `Guest: NAME`, a newline, then `Seat: SEAT`, with the name trimmed.
