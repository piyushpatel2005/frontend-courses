---
title: "Set a page-ready data attribute"
slug: ready-the-seed-library
order: 7
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Update the body's data-ready attribute through dataset."
seo_title: "Set data attributes with dataset | JavaScript DOM"
seo_description: "Write a supplied ready-state value to the body's data-ready attribute and let existing CSS display the result."
seo_keywords:
  - JavaScript dataset
  - data-ready attribute
  - DOM state
hints:
  - "Assign the `value` parameter to `document.body.dataset.ready` inside `setReady(value)`."
---

The script's loading setup is now supplied with `defer`. Your change concerns the value the script writes after the body exists.

The earlier badges used **custom data attributes** as supplied wiring. An HTML attribute beginning with `data-` stores a value chosen by the page author. JavaScript accesses it through the element's `dataset` object. For example:

```javascript
document.body.dataset.status = "open";
```

That writes `data-status="open"` on `<body>`. It does not replace the body's text. Data attribute values are strings; CSS can match them with a selector such as `body[data-status="open"]`.

Here the supplied stylesheet watches `data-ready="yes"` to display **Seed library ready**. The function `setReady(value)` should write whichever string its caller supplies to that attribute. Assigning `"no"` later replaces the old value, so the ready badge no longer appears.

Edit only `script.js`. The supplied call uses `"yes"` for the first Run. After completing the task, you can temporarily change the call to `"no"` and Run to inspect the reverse state, then restore `"yes"`. The tests call the function with both values repeatedly.

## Your task

1. Inside `setReady(value)`, assign `value` to `document.body.dataset.ready`. Keep the supplied call so Run shows the ready badge.
