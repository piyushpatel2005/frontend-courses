---
title: Copy an object with spread
slug: copying-and-optional-properties
order: 4
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Create a shallow object copy with spread and override a property without changing the source."
seo_title: Copy an object with spread | Introduction to JavaScript
seo_description: "Create a shallow object copy with spread and override a property without changing the source."
seo_keywords: javascript, object spread, shallow copy, object identity
hints:
  - "Spread `source` into a new object before writing `label: label`."
  - "Later properties replace earlier ones, so put the new `label` after `...source`."
---

Updating a property changes the original object. To prepare a revised record while keeping the original, create a new object and copy its properties. Object spread uses `...` inside an object literal.

```javascript run
const original = { title: "Atlas", details: { shelf: "A2" } };
const revised = { ...original, title: "Field Atlas" };
console.log(original.title, revised.title);
console.log(original === revised);
console.log(original.details === revised.details);
```

`...original` copies the ordinary data properties written in this object literal into the new object. The later `title` replaces the copied title in the new object. Reversing the order to `{ title: "Field Atlas", ...original }` would let the original title win. You do not need to configure special property settings for this exercise.

Assignment alone, `const revised = original`, would share the original object instead of copying it. Spread creates a new outer object, but nested values remain shared. The example's `details` object belongs to both records: changing `revised.details.shelf` would also change what `original.details.shelf` reads. This is a **shallow copy**, not a recursive copy.

For this task, only change a top-level string. Leave nested properties alone.

The three lines are `Atlas Field Atlas`, `false`, and `true`. The outer objects are different; the nested `details` object is still the same one. Copying and fully separating nested data are different requirements.

## Your task

1. Complete `withLabel(source, label)` using object spread. Return a new object containing the source properties, but with its `label` set to the supplied value. Preserve the source, including its original label and any other properties.

Replace the temporary return in `script.js`. The supplied probes check properties immediately after the call, then change the returned label to confirm that it is separate. Keep them in place, Run, then Submit. Output tests do not prove that spread was used.
