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

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `serialize(value)` to return JSON text for the supplied JSON-safe value.
