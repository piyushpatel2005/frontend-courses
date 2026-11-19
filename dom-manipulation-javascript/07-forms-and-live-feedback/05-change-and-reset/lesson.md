---
title: "Change And Reset"
slug: change-and-reset
order: 5
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Keep a pickup-window summary synchronized with change events and the form reset.
seo_title: Keep a selection in sync on change and reset | Beginner DOM Manipulation with JavaScript
seo_description: Understand JavaScript change and reset events by updating a select summary and restoring the default after Reset.
seo_keywords:
- JavaScript change event
- form reset event
- select summary DOM
hints:
- 'Inside the reset callback, schedule `renderPickup` with `setTimeout(renderPickup, 0)`; do not call it immediately.'
---

The market pickup card shows Morning or Evening next to its select. Choosing a value and restoring the default are two different event paths to the same display function.

For a select, `change` reports a committed choice. Text inputs also have `change`, usually when an edited value is committed by leaving the field; use `input` when you need each edit instead. The select's `.value` gives the chosen option's value.

A form's `reset` event happens **before** its controls return to their defaults. The `selected` attribute in this markup defines Morning as the initial choice. Resetting a form does not automatically update a separate paragraph or fire `change` for each control.

```javascript
windowChoice.addEventListener("change", renderPickup);
pickupForm.addEventListener("reset", () => {
  setTimeout(renderPickup, 0);
});
```

`setTimeout(callback, 0)` schedules a later task; it does not run the callback immediately or guarantee an exact delay. Here that gives the browser time to finish its native reset before `renderPickup` reads the select. Pass the function reference without parentheses.

![Native reset finishes before the scheduled read](change-reset-state-flow.svg)

The selection's `change` listener is supplied. Its summary already follows a committed choice. The reset callback is empty, so a native reset can restore the select while leaving the separate summary stale.

## Your Tasks

1. Complete the reset callback in `script.js` so it schedules `renderPickup` after the browser restores the select's default.

Run, choose Evening, then activate Reset choice. Both the control and summary should return to Morning. Repeat with keyboard focus on the reset button. The display should not remain Evening. Submit also varies the default option: read the actual restored control rather than hardcoding Morning.
