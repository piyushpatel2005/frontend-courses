---
title: "Copy records before updating properties"
slug: "register-pipeline"
order: 4
language: "javascript"
runtime: "pyodide"
lesson_type: "coding"
summary: "Return updated student records without changing the input array or the objects it contains."
seo_title: "Copy records before updating properties | Introduction to JavaScript"
seo_description: "Return updated student records without changing the input array or the objects it contains."
seo_keywords: "javascript, transform records without mutation, coding practice"
hints: ["Use `map` to create the new array and `{ ...student, active: true }` to create each record.", "Put `active: true` after the spread so the original flag does not overwrite it."]
---

A pipeline can return a new array and still change its input objects. `map` creates the array, but it does not copy each record for you. If its callback assigns to `student.active`, the original student changes too.

Use the object spread syntax you learned earlier to create a new record, then put the changed property after the spread. In `{ ...student, active: true }`, the later `active` value replaces the copied value. Wrapping that object literal in parentheses lets an arrow callback return it directly.

The example returns new seat records while leaving the original `reserved` flags alone. The result is a shallow copy: nested arrays or objects would still be shared. The student records in this exercise contain only primitive fields.

A function with no changes to outside state and the same result values for the same inputs is called **pure**. Updating a caller's record or logging from inside the transformation would be a side effect. Keep the transformation separate from the supplied console probes.

```javascript run
const seats = [{ label: "A1", reserved: false }];
const reserved = seats.map((seat) => ({ ...seat, reserved: true }));
console.log(seats[0].reserved);
console.log(reserved[0].reserved);
console.log(seats[0] === reserved[0]);
```

Edit the numbered TODOs in `script.js`. Keep the supplied probes in place. Run to inspect their results, then Submit. These output checks provide behavioral feedback; they cannot prove which technique you used.

A new outer array is not enough. Check a record reference too: the updated record should be a different object even when its original flag was already true.

The example compares the old flag, new flag and record identity:

```text
false
true
false
```

The probe changes a returned name after your helper finishes. The original name must stay unchanged, and the already-active student's extra `level` field must survive the copy.

## Your Tasks

1. Complete `activateStudents(students)` to return a new array of new records, preserving every property but setting `active` to `true`. Leave the original array and records unchanged, including when a record is already active.
