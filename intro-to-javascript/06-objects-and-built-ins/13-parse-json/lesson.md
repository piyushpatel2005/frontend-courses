---
title: "Read values from JSON text"
slug: parse-json
order: 13
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Parse valid JSON text into JavaScript objects, arrays and primitive values."
seo_title: "Read values from JSON text | Introduction to JavaScript"
seo_description: "Parse valid JSON text into JavaScript objects, arrays and primitive values."
seo_keywords: "javascript, read values from json text, coding practice"
hints:
  - "Return `JSON.parse(text)` without wrapping it in another string."
---

`JSON.stringify()` turns a value into text. `JSON.parse(text)` goes in the other direction: it reads JSON syntax and returns the represented JavaScript value.

The outer single quotes in the example delimit a JavaScript string; the double quotes inside are part of its JSON contents. After parsing, ordinary property access works on the result. Parsing can also return an array, number, boolean or `null`, not only an object.

JSON does not allow comments, single-quoted strings, or trailing commas. Invalid JSON throws an error. This exercise supplies valid JSON; the error-handling lesson will introduce a fallback for invalid input. Parsing succeeds based on syntax, not on whether a record has the fields your application needs.

```javascript run
const responseText = '{"ready":true,"count":6}';
const response = JSON.parse(responseText);
console.log(response.ready, response.count);
console.log(JSON.parse("false"));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `parseValue(text)` to return the value represented by the valid JSON text.
