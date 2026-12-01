---
title: "Serialize data as JSON"
slug: json
order: 12
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Turn JSON-safe JavaScript values into text with JSON.stringify."
seo_title: "Serialize data as JSON | Introduction to JavaScript"
seo_description: "Turn JSON-safe JavaScript values into text with JSON.stringify."
seo_keywords: "javascript, serialize data as json, coding practice"
hints:
  - "Return `JSON.stringify(value)`."
---

An object in a running program is not the same as a text message containing its data. JSON (JavaScript Object Notation) is a text format for exchanging structured values. You have seen `JSON.stringify()` in supplied display probes; now you will use it yourself.

JSON object keys and string values use double quotes. JSON values can be strings, finite numbers, booleans, `null`, arrays, or objects containing those values. `JSON.stringify(value)` returns the text representation. The result is a string, not a live object.

This exercise supplies only JSON-safe data. Functions and `undefined` do not have ordinary JSON representations; object properties with those values are omitted. BigInts and circular references cause errors by default. Do not use serialization as a promise that every JavaScript value can be saved unchanged. The next lesson reads valid JSON text back into values.

```javascript run
const recipe = { dish: "Soup", servings: 4 };
const recipeText = JSON.stringify(recipe);
console.log(typeof recipeText);
console.log(recipeText);
```

The first line is `string`; the second is `{"dish":"Soup","servings":4}`. Property names and string values inside the JSON text are quoted. The supplied checks use `JSON.parse` to read your text back into a value and inspect its contents; you will practice that reverse operation next. Edit only `serialize`, then Run and Submit.

The checked fields are `string|Sam|true|0,4|null|[]`: your return type, three values recovered from the text, then the serialized forms of `null` and an empty array. A string built with `String(object)` is not equivalent JSON text.

## Your Tasks

1. Complete `serialize(value)` to return JSON text for the supplied JSON-safe value.
