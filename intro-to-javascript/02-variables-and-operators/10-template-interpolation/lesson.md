---
title: "Template literals and interpolation"
slug: template-interpolation
order: 10
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Build one string with a template literal and interpolation."
seo_title: "JavaScript template literals and interpolation | Introduction to JavaScript"
seo_description: "Use backticks and ${expression} to insert calculated values into a message."
seo_keywords: javascript, template literal, interpolation, backticks
hints:
  - "Use backticks around the entire message and `${name}` around an inserted variable."
---

Logging a label and a value separately is useful for inspection. Sometimes you need one string that contains both. A **template literal** uses backticks instead of single or double quotes. Inside it, `${expression}` evaluates an expression and inserts its value as text. This insertion is called **interpolation**.

```javascript run
const item = "Notebook";
const count = 3;
const message = `${item}: ${count} available`;
console.log(message);
```

Run prints `Notebook: 3 available`. The text outside `${...}` stays exactly as written, including the colon and spaces. Inside the braces, `item` and `count` are unquoted variable reads. Their values become part of one string; the variables themselves do not change.

Ordinary quotes do not perform interpolation: `"${count}"` is the literal text `${count}`. You can also insert an arithmetic expression, such as `${count + 1}`, without first creating another variable.

Try changing only `${count}` in the example to `${count + 1}`. The message becomes `Notebook: 4 available`, while `count` itself remains `3`. Interpolation reads the result of an expression; it does not assign that result back to the variable.

## Your Task

1. In `script.js`, replace the empty string assigned to `message` with a template literal using `item` and `count`. The supplied log should print `Folder: 7 available`.

Keep the supplied declarations and log. Run to check spacing, then Submit. Output checks cannot distinguish a template literal from other ways to produce the same message.
