---
title: Destructure object properties
slug: object-methods
order: 3
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Read named object properties into local variables with object destructuring and aliases."
seo_title: Destructure object properties | Introduction to JavaScript
seo_description: "Read named object properties into local variables with object destructuring and aliases."
seo_keywords: javascript, object destructuring, aliases, properties
hints:
  - "Inside `fullName`, use `const { firstName, lastName } = record`."
  - "For an alias, `const { course: subject } = record` creates the local variable `subject`."
---

Array destructuring selects positions. Object destructuring selects property names. It is useful when a function reads several facts from the same record.

In `const { title, author } = book`, the braces on the left unpack the existing record; they do not construct another one. To choose a different local variable name, use `propertyName: localName` inside that pattern.

```javascript run
const book = { author: "Herbert", title: "Dune" };
const { title, author } = book;
const { title: bookTitle } = book;
console.log(title, author);
console.log(bookTitle, book.title);
```

The lines are `Dune Herbert` and `Dune Dune`. JavaScript reads named properties from `book` and creates local variables. Their order in the pattern does not need to match the object's property order.

In `{ title: bookTitle }`, `title` is the property to read and `bookTitle` is the new local variable. This does not rename or change the property on `book`. Destructuring a missing property gives `undefined`, just as dot notation does. Reassigning a destructured primitive variable would not write back into the original object.

The direction matters: `{ course: subject }` reads `course` and creates `subject`, not the other way around. You would still read `record.course` afterward; the record does not gain a `subject` property.

## Your tasks

1. Complete `fullName(record)` by destructuring `firstName` and `lastName` inside the function and returning them separated by one space.
2. Complete `courseName(record)` by destructuring `course` into a local variable named `subject`, then returning `subject`.

Both helpers receive records with the required string properties. Replace the temporary returns in `script.js`; do not read a particular outer record instead of the function argument. Keep the probes, Run, then Submit. Each helper is tested independently. Output checks confirm the result but cannot distinguish destructuring from direct property access.

The name and course probes use separate records. Their `Name source` and `Course source` lines should both remain `Jordan | Lee | JavaScript`. An accidental mutation in one helper must not invalidate the other helper's checkpoint.
