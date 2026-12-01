---
title: Store named values in an object
slug: object-key-value-pairs
order: 1
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Create JavaScript objects with explicit key-value pairs and read their properties with dot notation."
seo_title: Store named values in an object | Introduction to JavaScript
seo_description: "Create JavaScript objects with explicit key-value pairs and read their properties with dot notation."
seo_keywords: javascript, objects, key value pairs, dot notation
hints:
  - "Put property keys before `:` and their values after it."
  - "Use the function parameters as property values, such as `name: name`."
---

Your pantry pairs used index 0 for a name and index 1 for a count. An object gives each value a named property, so you do not have to remember its position.

Braces enclose an **object literal**. Put a property name before `:`, its value after it, and commas between properties. Unlike an array's numbered positions, these property names describe what each value means.

Read a named property with dot notation: `book.title` asks for the property named `title` on `book`. You can read its value without knowing where that property appears in the literal.

```javascript run
const book = {
  title: "Field guide",
  pages: 120,
  available: true,
};
console.log(book.title, book.pages, book.available);
console.log(book.publisher);
```

The output is `Field guide 120 true`, then `undefined`. These properties hold different types: a string, a number, and a Boolean. The missing publisher does not change the other fields.

`book.title` uses dot notation to read the property named `title`. A missing property such as `book.publisher` evaluates to `undefined`. Arrays can also be property values, as can other objects.

A property value may come from a variable. In `{ pages: pageCount }`, `pages` is the key and the current value of `pageCount` becomes its value. If both names happen to match, write `{ pages: pages }` for now so the two roles remain visible. Each evaluation of an object literal creates a new object.

In the exercise, `name: name` uses the fixed key `name` and the function parameter's current value. Do not quote the parameter name as `"name"`; that would store those four letters instead of the caller's input.

## Your task

1. Complete `createStudent(name, course, score)` in `script.js`. Return a new object with the keys `name`, `course`, and `score`, using the corresponding parameter values. Write the explicit key-value pairs.

Replace the empty object in the return statement. Keep the supplied probes, which read the properties from two different records. Run before Submit. Checks compare printed values, not whether you used explicit rather than shorthand properties.
