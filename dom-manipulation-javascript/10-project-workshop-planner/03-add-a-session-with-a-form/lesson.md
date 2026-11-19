---
title: "Add A Session With A Form"
slug: add-a-session-with-a-form
order: 3
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Inspect a safe DOM-creation form with validation and live feedback.
seo_title: Add a validated item through a form | DOM Workshop Planner
seo_description: "Display a validated form value as literal text in a new row. Practice with native browser APIs and a focused coding task."
seo_keywords:
  - JavaScript DOM workshop planner
  - add a session with a form
  - accessible itinerary
hints:
  - "The `name` variable already holds validated text. Assign it to `item.textContent`, not `innerHTML`."
---

The itinerary needs new entries. Before editing it, try a smaller tool-checkout page that creates rows from a form.

## Follow the submission

A labelled text field lets a visitor type or use speech input; pressing Enter submits the form just like clicking the button. The `submit` listener calls `preventDefault()` so the page stays put, trims the value, and focuses the empty field when validation fails. `novalidate` lets this example display its own message rather than the browser blocking the event. The status paragraph is tied to the field through `aria-describedby` and has `role="status"` so updates are announced. A nonblank value becomes a new `<li>` through `createElement`, `textContent`, and `append`. The form resets only on success.

The validation, listener, row creation and reset are supplied review from the form lessons. Your edit fills the new row safely. For a different field, `message.textContent = input.value.trim()` would display trimmed input without parsing tags.

Run the starter: a valid submission adds an empty row. After the task, submit spaces, then enter `<b>Wrench</b>` and submit with Enter. The new row should display literal angle brackets, not bold text. A blank submission must not add a row. The next exercise applies this form pattern to a titled and timed session.

## Your Tasks

1. In `script.js`, replace TODO 1 by assigning the trimmed `name` to the new item's `textContent` before it is appended.


A form reset restores the fields to their initial values; it does not delete the tool rows already added. Duplicate names are allowed. Add the same tool twice, then rerun the preview to return to the original fixture.
