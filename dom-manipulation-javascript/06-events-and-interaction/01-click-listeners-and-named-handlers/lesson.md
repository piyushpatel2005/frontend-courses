---
title: "Click Listeners And Named Handlers"
slug: click-listeners-and-named-handlers
order: 1
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Register a named click handler and update a status when a button is activated.
seo_title: Listen for Clicks with a Named Handler | DOM Manipulation with JavaScript
seo_description: Learn addEventListener click handling with a named function and a native button in a JavaScript
  DOM demo.
seo_keywords:
- addEventListener click
- named event handler
- button interaction
hints:
- 'Pass `showStatus`, not `showStatus()`, as the second argument to `addEventListener`.'
---

Earlier lessons supplied event connections while you changed their responses. Now you will write the connection. The trail status begins as Not checked and should wait until the visitor activates its button.

`button.addEventListener("click", showStatus)` registers a function for a later event. Pass `showStatus`, without parentheses. Writing `showStatus()` would call it immediately and pass its return value instead.

```javascript
function showStatus() {
  document.querySelector("#status").textContent =
    "Trail is open";
}
document.querySelector("#check")
  .addEventListener("click", showStatus);
```

The browser calls this function when it delivers a click. A native `<button type="button">` already supports mouse, touch, Enter, and Space. Do not add a second keyboard handler to imitate its click behavior: one activation could then run your response twice. The supplied status region announces updated text without moving focus.

![Registration waits for a later activation](listener-registration-flow.svg)

## Your Tasks

1. In `script.js`, register the supplied `showStatus` function for clicks on `#check`, without calling it during setup.

Run and check that Not checked remains until activation. Click Check trail. Run again, focus the button with Tab, and try Enter or Space. Each route should show Trail is open. Clicking the heading should not change the status. Leave the supplied handler body unchanged for Submit; the next exercise asks you to write that response too.
