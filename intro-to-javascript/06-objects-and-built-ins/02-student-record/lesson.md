---
title: Update object properties
slug: student-record
order: 2
language: javascript
lesson_type: coding
runtime: pyodide
summary: "Replace an existing object property and add a new property without replacing the object."
seo_title: Update object properties | Introduction to JavaScript
seo_description: "Replace an existing object property and add a new property without replacing the object."
seo_keywords: javascript, object mutation, property assignment, const objects
hints:
  - "Assign `newScore` to `record.score` to update the supplied record."
  - "Assign `\"enrolled\"` to `record.status` to add that property."
---

You can create a record with named properties. To change one fact without creating another record, assign a new value to that property.

The form is `object.property = newValue`. The expression on the right supplies the replacement; the name after the dot selects which property to update.

```javascript run
const exhibit = { title: "Fossils", visitors: 6 };
exhibit.visitors = 7;
exhibit.open = true;
console.log(exhibit.title, exhibit.visitors, exhibit.open);
```

An assignment to an existing key replaces its value. An assignment to a missing key adds a property. Neither assignment replaces the whole object. `const` prevents rebinding `exhibit`; it does not freeze the object's properties.

The line is `Fossils 7 true`: the title survives, the existing visitor count changes, and the new `open` property appears. This is the same ownership distinction you used when updating an array item.

Passing an object to a function does not create a separate object. A parameter such as `record` can refer to the caller's object, and `record.score = newScore` changes that same record. Reassigning the parameter to a new object would not update the caller's original record.

These helpers are actions on an existing record. A correct assignment still works without returning the record; the supplied logs read the caller's original object after the action finishes.

## Your tasks

1. Complete `updateScore(record, newScore)` so it changes the supplied record's `score` property to `newScore`, preserving the other properties.
2. Complete `enroll(record)` so it adds or replaces the supplied record's `status` property with `"enrolled"`, preserving the other properties.

Insert each assignment at its TODO in `script.js`. These helpers change their argument; they do not need to return a value. Their probes use separate records, so each task can pass independently. Keep the probes, Run, then Submit. Checks inspect printed record values rather than the source technique.
