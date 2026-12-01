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

The lines are `true 6` and `false`. The second result is a Boolean read from JSON, not a signal that parsing failed. Keep all supplied valid-text probes, replace the temporary return, and Run before Submit. Your result must be the parsed value, not another text representation of it.

The `Parsed values` fields should be `true|0|2,3|42|false|true`. They include object fields, array contents, primitive values, and a final comparison confirming that JSON `null` became JavaScript `null`.

## Your Tasks

1. Complete `parseValue(text)` to return the value represented by the valid JSON text.
